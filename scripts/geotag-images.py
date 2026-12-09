"""
Geotag and describe the site's images (EXIF + XMP/IPTC), driven by scripts/image-metadata.json.

  python scripts/geotag-images.py            # apply the manifest to public/
  python scripts/geotag-images.py --check    # print what each file currently carries

What it writes into every listed file:
  EXIF  ImageDescription, Artist, Copyright, GPS (when the entry has one)
  XMP   dc:title/description/creator/rights/subject, photoshop:Credit/City/State/Country,
        Iptc4xmpCore:CountryCode, xmpRights:WebStatement, exif:GPS*  (Google Images reads
        the IPTC creator/credit/copyright fields and shows them in image results)

GPS rules (keep them honest: a geotag claims "this photo was taken here"):
  "gps": "keep"       keep the coordinates the phone recorded (the most genuine signal)
  "gps": "base"       business base, Alliance Mill, Willow St, Oldham OL1 3QH: for real job
                      photos whose original location was not recorded
  "gps": [lat, lon]   explicit coordinates
  "gps": null         no GPS: branded graphics, maps and banners were not photographed anywhere

Files wider than MAX_WIDTH are downscaled (the originals were 5712x4284 phone photos of
4-8 MB served straight to browsers); smaller JPEG/WebP files get their metadata swapped
in place without re-encoding, so image quality is untouched.

"rename" moves the file (e.g. away from spaces or camera names); update the code references.
"""
import io
import json
import os
import struct
import sys
from xml.sax.saxutils import escape

from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, 'public')
MANIFEST = os.path.join(ROOT, 'scripts', 'image-metadata.json')

BUSINESS = 'One Stop Mobile Tyres 24/7'
SITE = 'https://onestoptyres247.co.uk'
COPYRIGHT = f'© {BUSINESS}. All rights reserved. {SITE}'
BASE_GPS = (53.545451, -2.102354)  # Alliance Mill, Willow St, Oldham OL1 3QH
MAX_WIDTH = 1600
JPEG_QUALITY = 82

TAG_DESC, TAG_MAKE, TAG_MODEL, TAG_ORIENT, TAG_DATETIME, TAG_ARTIST, TAG_COPYRIGHT = (
    0x010E, 0x010F, 0x0110, 0x0112, 0x0132, 0x013B, 0x8298)
IFD_EXIF, IFD_GPS = 0x8769, 0x8825
TAG_DT_ORIGINAL = 0x9003
XMP_HEADER = b'http://ns.adobe.com/xap/1.0/\x00'


# ── coordinates ────────────────────────────────────────────────────────────────
def to_dms(value):
    value = abs(value)
    d = int(value)
    m = int((value - d) * 60)
    s = round((value - d - m / 60) * 3600, 2)
    return (float(d), float(m), s)


def from_dms(dms, ref):
    d, m, s = (float(x) for x in dms)
    v = d + m / 60 + s / 3600
    return -v if ref in ('S', 'W') else v


def read_gps(exif):
    g = exif.get_ifd(IFD_GPS)
    if 2 in g and 4 in g:
        return (from_dms(g[2], g.get(1, 'N')), from_dms(g[4], g.get(3, 'E')))
    return None


def xmp_gps(value, pos, neg):
    value_abs = abs(value)
    d = int(value_abs)
    minutes = (value_abs - d) * 60
    return f'{d},{minutes:.6f}{neg if value < 0 else pos}'


# ── metadata builders ──────────────────────────────────────────────────────────
def build_exif(old, entry, gps, reset_orientation):
    new = Image.Exif()
    new[TAG_DESC] = entry['description']
    new[TAG_ARTIST] = BUSINESS
    new[TAG_COPYRIGHT] = COPYRIGHT
    for tag in (TAG_MAKE, TAG_MODEL, TAG_DATETIME):
        if old and tag in old:
            new[tag] = old[tag]
    if old and TAG_ORIENT in old and not reset_orientation:
        new[TAG_ORIENT] = old[TAG_ORIENT]
    if old:
        dto = old.get_ifd(IFD_EXIF).get(TAG_DT_ORIGINAL)
        if dto:
            new.get_ifd(IFD_EXIF)[TAG_DT_ORIGINAL] = dto
    if gps:
        lat, lon = gps
        new.get_ifd(IFD_GPS).update({
            0: b'\x02\x03\x00\x00',
            1: 'N' if lat >= 0 else 'S', 2: to_dms(lat),
            3: 'E' if lon >= 0 else 'W', 4: to_dms(lon),
        })
    return new.tobytes()  # b'Exif\0\0' + TIFF


def build_xmp(entry, gps):
    e = lambda s: escape(s, {'"': '&quot;'})
    city = entry.get('city', '')
    title = entry.get('title') or entry['description']
    keywords = entry.get('keywords') or ['mobile tyre fitting', city, 'Greater Manchester']
    bag = ''.join(f'<rdf:li>{e(k)}</rdf:li>' for k in keywords if k)
    gps_attrs = ''
    if gps:
        gps_attrs = (f' exif:GPSVersionID="2.3.0.0" exif:GPSLatitude="{xmp_gps(gps[0], "N", "S")}"'
                     f' exif:GPSLongitude="{xmp_gps(gps[1], "E", "W")}"')
    loc = ''
    if city:
        loc = (f' photoshop:City="{e(city)}" photoshop:State="Greater Manchester"'
               f' photoshop:Country="United Kingdom" Iptc4xmpCore:CountryCode="GB"')
    return (
        '<?xpacket begin="﻿" id="W5M0MpCehiHzreSzNTczkc9d"?>'
        '<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">'
        '<rdf:Description rdf:about=""'
        ' xmlns:dc="http://purl.org/dc/elements/1.1/"'
        ' xmlns:photoshop="http://ns.adobe.com/photoshop/1.0/"'
        ' xmlns:xmpRights="http://ns.adobe.com/xap/1.0/rights/"'
        ' xmlns:Iptc4xmpCore="http://iptc.org/std/Iptc4xmpCore/1.0/xmlns/"'
        ' xmlns:exif="http://ns.adobe.com/exif/1.0/"'
        f' photoshop:Credit="{e(BUSINESS)}" xmpRights:Marked="True"'
        f' xmpRights:WebStatement="{e(SITE)}"{loc}{gps_attrs}>'
        f'<dc:title><rdf:Alt><rdf:li xml:lang="x-default">{e(title)}</rdf:li></rdf:Alt></dc:title>'
        f'<dc:description><rdf:Alt><rdf:li xml:lang="x-default">{e(entry["description"])}</rdf:li></rdf:Alt></dc:description>'
        f'<dc:creator><rdf:Seq><rdf:li>{e(BUSINESS)}</rdf:li></rdf:Seq></dc:creator>'
        f'<dc:rights><rdf:Alt><rdf:li xml:lang="x-default">{e(COPYRIGHT)}</rdf:li></rdf:Alt></dc:rights>'
        f'<dc:subject><rdf:Bag>{bag}</rdf:Bag></dc:subject>'
        '</rdf:Description></rdf:RDF></x:xmpmeta><?xpacket end="w"?>'
    ).encode('utf-8')


# ── container writers (no re-encode) ───────────────────────────────────────────
def jpeg_set_metadata(data, exif_bytes, xmp_bytes):
    """Drop existing APP1 (Exif/XMP), APP13 and APP2 MPF segments; insert fresh Exif + XMP."""
    assert data[:2] == b'\xff\xd8', 'not a JPEG'
    pos, kept_head, rest = 2, [], None
    while pos < len(data):
        if data[pos] != 0xFF:
            raise ValueError('bad JPEG marker')
        marker = data[pos + 1]
        if marker == 0xDA or not (0xE0 <= marker <= 0xEF or marker == 0xFE or 0xC0 <= marker <= 0xDF):
            rest = data[pos:]
            break
        length = struct.unpack('>H', data[pos + 2:pos + 4])[0]
        seg = data[pos:pos + 2 + length]
        payload = seg[4:]
        drop = (marker == 0xE1 and (payload.startswith(b'Exif') or payload.startswith(XMP_HEADER))) \
            or marker == 0xED or (marker == 0xE2 and payload.startswith(b'MPF'))
        if not drop:
            kept_head.append(seg)
        pos += 2 + length
    app0 = [s for s in kept_head if s[1] == 0xE0]
    others = [s for s in kept_head if s[1] != 0xE0]
    seg = lambda payload: b'\xff\xe1' + struct.pack('>H', len(payload) + 2) + payload
    return b'\xff\xd8' + b''.join(app0) + seg(exif_bytes) + seg(XMP_HEADER + xmp_bytes) + b''.join(others) + rest


def webp_set_metadata(data, exif_bytes, xmp_bytes, size, has_alpha):
    """Rebuild the RIFF container as VP8X + image chunks + EXIF + XMP, keeping the bitstream."""
    assert data[:4] == b'RIFF' and data[8:12] == b'WEBP', 'not a WebP'
    chunks, pos = [], 12
    while pos + 8 <= len(data):
        fourcc = data[pos:pos + 4]
        length = struct.unpack('<I', data[pos + 4:pos + 8])[0]
        chunks.append((fourcc, data[pos + 8:pos + 8 + length]))
        pos += 8 + length + (length & 1)
    flags = 0x08 | 0x04  # EXIF + XMP
    old_vp8x = next((c for f, c in chunks if f == b'VP8X'), None)
    if old_vp8x:
        flags |= old_vp8x[0] & 0x32  # keep ICC (0x20), alpha (0x10), animation (0x02)
    elif has_alpha:
        flags |= 0x10
    w, h = size
    vp8x = bytes([flags, 0, 0, 0]) + (w - 1).to_bytes(3, 'little') + (h - 1).to_bytes(3, 'little')
    body = [(b'VP8X', vp8x)] + [(f, c) for f, c in chunks if f not in (b'VP8X', b'EXIF', b'XMP ')]
    tiff = exif_bytes[6:] if exif_bytes.startswith(b'Exif\x00\x00') else exif_bytes
    body += [(b'EXIF', tiff), (b'XMP ', xmp_bytes)]
    out = b''.join(f + struct.pack('<I', len(c)) + c + (b'\x00' if len(c) & 1 else b'') for f, c in body)
    return b'RIFF' + struct.pack('<I', len(out) + 4) + b'WEBP' + out


# ── main ───────────────────────────────────────────────────────────────────────
def resolve_gps(entry, old_exif):
    rule = entry.get('gps')
    if rule == 'keep':
        found = read_gps(old_exif) if old_exif else None
        if not found:
            raise ValueError(f'{entry["file"]}: gps "keep" but the file has no GPS')
        return found
    if rule == 'base':
        return BASE_GPS
    if isinstance(rule, list):
        return tuple(rule)
    return None


def process(entry):
    src = os.path.join(PUBLIC, entry['file'])
    dst = os.path.join(PUBLIC, entry.get('rename') or entry['file'])
    if not os.path.exists(src) and entry.get('rename') and os.path.exists(dst):
        src = dst  # already renamed on an earlier run
    data = open(src, 'rb').read()
    im = Image.open(io.BytesIO(data))
    old_exif = im.getexif()
    gps = resolve_gps(entry, old_exif)
    xmp = build_xmp(entry, gps)
    fmt = im.format
    before = len(data)

    if fmt in ('JPEG', 'MPO') and (im.width > MAX_WIDTH or fmt == 'MPO'):
        im.seek(0)
        img = ImageOps.exif_transpose(im).convert('RGB')
        if img.width > MAX_WIDTH:
            img = img.resize((MAX_WIDTH, round(img.height * MAX_WIDTH / img.width)), Image.LANCZOS)
        buf = io.BytesIO()
        img.save(buf, 'JPEG', quality=JPEG_QUALITY, optimize=True, progressive=True)
        out = jpeg_set_metadata(buf.getvalue(), build_exif(old_exif, entry, gps, True), xmp)
        action = f'resized to {img.width}x{img.height}'
    elif fmt == 'JPEG':
        out = jpeg_set_metadata(data, build_exif(old_exif, entry, gps, False), xmp)
        action = 'metadata only'
    elif fmt == 'WEBP':
        if im.width > MAX_WIDTH:
            raise ValueError(f'{entry["file"]}: oversized WebP, resize it first')
        has_alpha = im.mode in ('RGBA', 'LA') or 'transparency' in im.info
        out = webp_set_metadata(data, build_exif(old_exif, entry, gps, False), xmp, im.size, has_alpha)
        action = 'metadata only'
    else:
        raise ValueError(f'{entry["file"]}: unsupported format {fmt}')

    Image.open(io.BytesIO(out)).load()  # fails loudly if the output is not a valid image
    with open(dst, 'wb') as fh:
        fh.write(out)
    if os.path.abspath(dst) != os.path.abspath(src):
        os.remove(src)
    where = f'{gps[0]:.5f},{gps[1]:.5f}' if gps else 'no GPS'
    print(f'{os.path.basename(dst):70} {before // 1024:>6}KB -> {len(out) // 1024:>5}KB  {where:22} {action}')


def check():
    for entry in json.load(open(MANIFEST, encoding='utf-8'))['images']:
        path = os.path.join(PUBLIC, entry.get('rename') or entry['file'])
        if not os.path.exists(path):
            print(f'MISSING {path}')
            continue
        im = Image.open(path)
        ex = im.getexif()
        gps = read_gps(ex)
        raw = open(path, 'rb').read()
        print(f'{os.path.basename(path):70} {im.width}x{im.height}  '
              f'{"%.5f,%.5f" % gps if gps else "no GPS":22} XMP={"yes" if b"x:xmpmeta" in raw else "no "}  '
              f'{ex.get(TAG_DESC, "")[:70]}')


if __name__ == '__main__':
    if '--check' in sys.argv:
        check()
    else:
        for item in json.load(open(MANIFEST, encoding='utf-8'))['images']:
            process(item)
