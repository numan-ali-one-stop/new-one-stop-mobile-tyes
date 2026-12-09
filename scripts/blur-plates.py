"""
Blur customer number plates listed in scripts/plate-boxes.json, keeping EXIF (incl. GPS).

  python scripts/blur-plates.py && python scripts/geotag-images.py

Run geotag-images.py afterwards: re-encoding drops the XMP/IPTC block, and that script
puts it back. Boxes are fractions of width/height, so they survive resizing. Running this
twice only blurs the same area again, which is harmless.
"""
import json
import os

from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC = os.path.join(ROOT, 'public')
PAD = 0.15  # grow each box by 15% on every side so plate edges are covered too


def blur_box(img, box):
    x0, y0, x1, y1 = box
    w, h = img.size
    px, py = (x1 - x0) * PAD, (y1 - y0) * PAD
    l, t = max(0, int((x0 - px) * w)), max(0, int((y0 - py) * h))
    r, b = min(w, int((x1 + px) * w)), min(h, int((y1 + py) * h))
    region = img.crop((l, t, r, b))
    block = max(4, (b - t) // 5)
    small = region.resize((max(1, (r - l) // block), max(1, (b - t) // block)), Image.BILINEAR)
    region = small.resize(region.size, Image.NEAREST).filter(ImageFilter.GaussianBlur(block * 0.8))
    img.paste(region, (l, t))


def main():
    boxes = json.load(open(os.path.join(ROOT, 'scripts', 'plate-boxes.json'), encoding='utf-8'))['boxes']
    for rel, rects in boxes.items():
        path = os.path.join(PUBLIC, rel)
        im = Image.open(path)
        exif = im.info.get('exif') or im.getexif().tobytes()
        fmt = im.format
        img = im.convert('RGB')
        for rect in rects:
            blur_box(img, rect)
        if fmt == 'WEBP':
            img.save(path, 'WEBP', quality=90, method=6, exif=exif)
        else:
            img.save(path, 'JPEG', quality=88, optimize=True, progressive=True, exif=exif)
        print(f'blurred {len(rects)} plate(s): {rel}')


if __name__ == '__main__':
    main()
