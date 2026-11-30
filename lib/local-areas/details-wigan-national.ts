import type { LocalDetail } from './types'

export const DETAILS_WIGAN_NATIONAL: Record<string, LocalDetail> = {
  // ── Wigan ───────────────────────────────────────────────────────────
  wigan: {
    scenarios: "Across Wigan we help shoppers at Robin Park and in the town centre, drivers on the M6 between Junctions 25 and 27, and residents from Standish to Leigh.",
    parking: "Retail parks give us plenty of space. Many town streets are terraced with kerbside parking; newer estates have drives.",
  },
  abram: {
    scenarios: "Abram call-outs include residents at home and drivers on the A573 between Wigan and Golborne.",
    parking: "Residential streets have room for kerbside work. On the A573 we move you to a side road first.",
  },
  'ashton-in-makerfield': {
    scenarios: "In Ashton-in-Makerfield we help shoppers in the town centre, drivers near the M6 and Haydock, and residents on the estates.",
    parking: "Town-centre car parks and residential drives both give us room to work.",
  },
  aspull: {
    scenarios: "Aspull call-outs are mostly at home on the high ground between Wigan and Blackrod, including New Springs.",
    parking: "Residential streets have a mix of drives and kerbside parking.",
  },
  astley: {
    scenarios: "Astley call-outs include drivers on the fast A580 East Lancs Road and residents near Astley Green Colliery Museum.",
    parking: "The A580 is too fast to work beside. We meet you in a side road or car park.",
  },
  atherton: {
    scenarios: "In Atherton we help shoppers in the town centre, commuters at the station and residents in Howe Bridge and Hag Fold.",
    parking: "Car parks and residential side streets give us safe space to work.",
  },
  bryn: {
    scenarios: "Bryn call-outs include residents at home and commuters at Bryn station, on the A49 between Wigan and Ashton.",
    parking: "Residential streets and the station area give us room to work.",
  },
  golborne: {
    scenarios: "In Golborne we help residents across the town and drivers near the A580 and the M6.",
    parking: "Residential streets have room for kerbside fitting; many homes have drives.",
  },
  'higher-end': {
    scenarios: "Billinge Higher End call-outs are mostly at home on the hill west of Wigan.",
    parking: "Some roads are steep, so we chock carefully or meet you at a flatter spot nearby.",
  },
  hindley: {
    scenarios: "Hindley call-outs include shoppers in the town centre, commuters at the station and residents on the estates.",
    parking: "Car parks and residential side streets give us safe space away from the A577 and A58.",
  },
  'ince-in-makerfield': {
    scenarios: "Ince sits just east of Wigan town centre, so we often reach residents quickly for flat tyres at home.",
    parking: "Terraced streets mean kerbside work is common.",
  },
  leigh: {
    scenarios: "In Leigh we help shoppers in the town centre, visitors to Leigh Sports Village and residents in Pennington and Westleigh.",
    parking: "Leigh Sports Village and town-centre car parks give us plenty of room to work.",
  },
  orrell: {
    scenarios: "Orrell sits at the M6 and M58 interchange, so motorway drivers with tyre damage often stop here, along with local residents.",
    parking: "Leave the motorway and stop in a quiet street or car park rather than on a slip road.",
  },
  shevington: {
    scenarios: "Shevington call-outs include residents in the village and drivers near M6 Junction 27.",
    parking: "Most homes have driveways, which makes fitting straightforward.",
  },
  standish: {
    scenarios: "In Standish we help residents on the newer estates, shoppers in the town and drivers near M6 Junction 27.",
    parking: "Estates have wide roads and drives. In the town centre we use car parks.",
  },
  tyldesley: {
    scenarios: "Tyldesley call-outs include residents in the town and Mosley Common, beside the guided busway.",
    parking: "Terraced streets and newer estates give us both kerbside and driveway options.",
  },
  winstanley: {
    scenarios: "Winstanley call-outs are mostly at home on the south-west side of Wigan.",
    parking: "Residential streets usually have drives or quiet kerbs.",
  },
  billinge: {
    scenarios: "In Billinge we help residents in the village and drivers on the roads between Wigan and St Helens.",
    parking: "Village streets have room for kerbside work; some roads are steep.",
  },
  'hindley-green': {
    scenarios: "Hindley Green call-outs include drivers on the A577 between Hindley and Atherton and residents either side.",
    parking: "Side streets give us safe space away from the main road.",
  },
  lowton: {
    scenarios: "In Lowton we help residents in the village and Lane Head and drivers on the A580 East Lancs Road.",
    parking: "Most homes have driveways. On the A580 we move you to a side road.",
  },
  pemberton: {
    scenarios: "Pemberton call-outs include residents across the area and commuters at Pemberton station.",
    parking: "Residential streets and the station area give us room to work.",
  },
  bickershaw: {
    scenarios: "Bickershaw call-outs are mostly at home along Bickershaw Lane, between Abram and Leigh.",
    parking: "Residential roads here are suitable for kerbside fitting.",
  },
  haigh: {
    scenarios: "In Haigh we help visitors to Haigh Woodland Park who return to a flat tyre, as well as residents in the village.",
    parking: "The park car parks give us safe space to work.",
  },
  newtown: {
    scenarios: "Newtown call-outs are mostly at home, between Wigan town centre and Pemberton.",
    parking: "Terraced streets mean kerbside work is common.",
  },
  'platt-bridge': {
    scenarios: "Platt Bridge sits where the A58 and A573 meet, so we help drivers at the junction and residents nearby.",
    parking: "We use side streets rather than the busy junction.",
  },
  scholes: {
    scenarios: "Scholes call-outs are mostly at home, just east of Wigan town centre.",
    parking: "Residential streets here are suitable for kerbside fitting.",
  },
  'spring-view': {
    scenarios: "In Spring View we help residents in Lower Ince and drivers on Warrington Road.",
    parking: "Residential streets give us safe space away from the main road.",
  },
  worthington: {
    scenarios: "Worthington call-outs include residents on the lanes north of Standish and visitors to Worthington Lakes.",
    parking: "Lanes are narrow, so we work on drives or in a safe lay-by.",
  },

  // ── Outside the ten boroughs ───────────────────────────────────────
  glossop: {
    scenarios: "In Glossop we help drivers on the A57 Snake Pass and A624, visitors heading into the Peak District, and residents in Hadfield and Gamesley.",
    parking: "Hill roads are exposed with few safe stopping places. We work in lay-bys, car parks or at your home.",
  },
  bristol: {
    scenarios: "In Bristol we can help drivers in the city centre and suburbs, and on the M32 and the approaches to the M4 and M5.",
    parking: "City streets are busy, so car parks and quiet side streets are usually the safest places to work.",
  },
  cardiff: {
    scenarios: "In Cardiff we can help drivers across the city and Cardiff Bay, and on the A470, A48 and M4 junctions.",
    parking: "We use car parks and quieter side streets away from the main routes.",
  },
  coventry: {
    scenarios: "In Coventry we can help drivers on and around the ring road, the A45 and A46, and near the M6.",
    parking: "The ring road has no safe stopping points, so leave at the next junction and stop in a side street or car park.",
  },
  basingstoke: {
    scenarios: "In Basingstoke we can help drivers around the Ringway, at the business parks and near M3 Junctions 6 and 7.",
    parking: "Business park car parks are ideal places to work, with permission from the site.",
  },
  edinburgh: {
    scenarios: "In Edinburgh we can help drivers across the city and on the A720 City Bypass and its junctions.",
    parking: "City-centre streets are narrow and busy, so car parks and side streets are best.",
  },
  leeds: {
    scenarios: "In Leeds we can help drivers in the city centre and suburbs, on the ring roads and near the M621.",
    parking: "We use car parks and quieter residential streets rather than busy main roads.",
  },
  huddersfield: {
    scenarios: "In Huddersfield we can help drivers in the town centre and surrounding estates, and near the M62 junctions, the A62 and A629.",
    parking: "We use car parks and quieter residential streets away from the ring road.",
  },
  bradford: {
    scenarios: "In Bradford we can help drivers across the city centre and suburbs, on the Outer Ring Road and near the M606 and M62 Junction 26.",
    parking: "City-centre streets are busy, so car parks and quieter side streets are usually the safest places to work.",
  },
  halifax: {
    scenarios: "In Halifax we can help drivers in the town centre and surrounding areas, and near M62 Junction 24, the A58 and A629.",
    parking: "We use car parks and quieter residential streets rather than the main roads into town.",
  },
  wakefield: {
    scenarios: "In Wakefield we can help drivers in the city centre and surrounding areas, on the Outer Ring Road and near M1 Junctions 39 to 42.",
    parking: "We use car parks and quieter residential streets away from the ring road.",
  },
  brighouse: {
    scenarios: "In Brighouse we can help drivers in the town centre and surrounding areas, and near M62 Junction 25, the A644 and A641.",
    parking: "We use car parks and quieter residential streets rather than the main roads into town.",
  },
  batley: {
    scenarios: "In Batley we can help drivers in the town centre and surrounding areas, and near M62 Junction 27, the A652 and A62.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  dewsbury: {
    scenarios: "In Dewsbury we can help drivers in the town centre and surrounding areas, and near M1 Junction 40, the A644 and A638.",
    parking: "We use car parks and quieter residential streets rather than the main roads into town.",
  },
  mirfield: {
    scenarios: "In Mirfield we can help drivers in the village centre and surrounding areas, and near the A644, A62 and M62 Junction 25.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  morley: {
    scenarios: "In Morley we can help drivers in the town centre and surrounding areas, and near M62 Junction 27, the A643 and A650.",
    parking: "We use car parks and quieter residential streets rather than the main roads into town.",
  },
  'hebden-bridge': {
    scenarios: "In Hebden Bridge we can help drivers in the town centre and the surrounding Calder Valley, on the A646 and A6033.",
    parking: "The valley roads are narrow, so we use a car park or a safe lay-by rather than stopping on the main road through town.",
  },
  todmorden: {
    scenarios: "In Todmorden we can help drivers in the town centre and the surrounding Calder Valley, on the A646 and A6033.",
    parking: "The valley roads are narrow, so we use a car park or a safe lay-by rather than stopping on the main road through town.",
  },
  pontefract: {
    scenarios: "In Pontefract we can help drivers in the town centre and surrounding areas, and near M62 Junction 32, the A639 and A645.",
    parking: "We use car parks and quieter residential streets rather than the main roads into town.",
  },
  castleford: {
    scenarios: "In Castleford we can help drivers in the town centre and surrounding areas, and near M62 Junctions 31 and 32, the A639 and A655.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  stocksbridge: {
    scenarios: "In Stocksbridge we can help drivers in the town centre and surrounding areas, and near the A616 and A6102.",
    parking: "We use car parks and quieter residential streets rather than the main road through town.",
  },
  barnsley: {
    scenarios: "In Barnsley we can help drivers in the town centre and surrounding areas, and near M1 Junctions 36 and 37, the A61 and A635.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  penistone: {
    scenarios: "In Penistone we can help drivers in the town centre and surrounding areas, and near the A628 and A629.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  wombwell: {
    scenarios: "In Wombwell we can help drivers in the town centre and surrounding areas, and near the A633 and M1 Junction 36.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  hoyland: {
    scenarios: "In Hoyland we can help drivers in the town centre and surrounding areas, and near the A6135.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  royston: {
    scenarios: "In Royston we can help drivers in the town centre and surrounding areas, and near the A628 and A633.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  cudworth: {
    scenarios: "In Cudworth we can help drivers in the town centre and surrounding areas, and near the A628.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  goldthorpe: {
    scenarios: "In Goldthorpe we can help drivers in the village centre and surrounding areas, and near the A635.",
    parking: "We use car parks and quieter residential streets rather than the main road through the village.",
  },
  elland: {
    scenarios: "In Elland we can help drivers in the town centre and surrounding areas, and near M62 Junction 24 and the A629.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  pudsey: {
    scenarios: "In Pudsey we can help drivers in the town centre and surrounding areas, and near M621 Junction 2 and the A647.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  keighley: {
    scenarios: "In Keighley we can help drivers in the town centre and surrounding areas, and near the A629 and A650.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  bingley: {
    scenarios: "In Bingley we can help drivers in the town centre and surrounding areas, and near the A650 and A657.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  shipley: {
    scenarios: "In Shipley we can help drivers in the town centre and surrounding areas, and near the A650, A657 and A6038.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  otley: {
    scenarios: "In Otley we can help drivers in the town centre and surrounding areas, and near the A660 and A659.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  holmfirth: {
    scenarios: "In Holmfirth we can help drivers in the town centre and surrounding villages, and near the A6024 and A635.",
    parking: "We use car parks and quieter residential streets rather than the steep main roads through town.",
  },
  meltham: {
    scenarios: "In Meltham we can help drivers in the village centre and surrounding areas, and near the A616 and A6024.",
    parking: "We use car parks and quieter residential streets rather than the main road through the village.",
  },
  marsden: {
    scenarios: "In Marsden we can help drivers in the village centre and surrounding areas, and near the A62 and M62 Junction 23.",
    parking: "We use car parks and quieter residential streets rather than the main road through the village.",
  },
  slaithwaite: {
    scenarios: "In Slaithwaite we can help drivers in the village centre and surrounding areas, and near the A62 and M62 Junction 23.",
    parking: "We use car parks and quieter residential streets rather than the main road through the village.",
  },
  skelmanthorpe: {
    scenarios: "In Skelmanthorpe we can help drivers in the village centre and surrounding areas, and near the A636 and A635.",
    parking: "We use car parks and quieter residential streets rather than the main road through the village.",
  },
  ilkley: {
    scenarios: "In Ilkley we can help drivers in the town centre and surrounding areas, and near the A65 and A660.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  haworth: {
    scenarios: "In Haworth we can help drivers in the village centre and surrounding areas, and near the A6033 and A629.",
    parking: "We use car parks and quieter residential streets rather than the steep cobbled main street.",
  },
  queensbury: {
    scenarios: "In Queensbury we can help drivers in the village centre and surrounding areas, and near the A647 and A629.",
    parking: "We use car parks and quieter residential streets rather than the main road through the village.",
  },
  baildon: {
    scenarios: "In Baildon we can help drivers in the town centre and surrounding areas, and near the A6038 and A650.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  'sowerby-bridge': {
    scenarios: "In Sowerby Bridge we can help drivers in the town centre and surrounding areas, and near the A58 and A646.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  mytholmroyd: {
    scenarios: "In Mytholmroyd we can help drivers in the village centre and surrounding areas, and near the A646.",
    parking: "We use car parks and quieter residential streets rather than the main road through the village.",
  },
  ripponden: {
    scenarios: "In Ripponden we can help drivers in the village centre and surrounding areas, and near the A58.",
    parking: "We use car parks and quieter residential streets rather than the main road through the village.",
  },
  normanton: {
    scenarios: "In Normanton we can help drivers in the town centre and surrounding areas, and near M62 Junction 31 and the A655.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  featherstone: {
    scenarios: "In Featherstone we can help drivers in the town centre and surrounding areas, and near the A645 and M62 Junction 32.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  knottingley: {
    scenarios: "In Knottingley we can help drivers in the town centre and surrounding areas, and near the A1 and M62 Junction 33.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  ossett: {
    scenarios: "In Ossett we can help drivers in the town centre and surrounding areas, and near the A638 and M1 Junction 40.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  horbury: {
    scenarios: "In Horbury we can help drivers in the town centre and surrounding areas, and near the A642 and M1 Junction 40.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  horsforth: {
    scenarios: "In Horsforth we can help drivers in the town centre and surrounding areas, and near the A65 and the Outer Ring Road.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  yeadon: {
    scenarios: "In Yeadon we can help drivers in the town centre and surrounding areas, and near the A65 and A658.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  guiseley: {
    scenarios: "In Guiseley we can help drivers in the town centre and surrounding areas, and near the A65 and A6038.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  wetherby: {
    scenarios: "In Wetherby we can help drivers in the town centre and surrounding areas, and near A1(M) Junction 46 and the A58.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  garforth: {
    scenarios: "In Garforth we can help drivers in the town centre and surrounding areas, and near the A642 and M1 Junction 46.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  rothwell: {
    scenarios: "In Rothwell we can help drivers in the town centre and surrounding areas, and near the A639 and M1 Junction 42.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  chapeltown: {
    scenarios: "In Chapeltown we can help drivers in the town centre and surrounding areas, and near the A629 and M1 Junction 35.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  hillsborough: {
    scenarios: "In Hillsborough we can help drivers in the area and surrounding streets, and near the A61 and A6102.",
    parking: "We use car parks and quieter residential streets rather than the main roads through the area.",
  },
  ecclesfield: {
    scenarios: "In Ecclesfield we can help drivers in the village centre and surrounding areas, and near the A629.",
    parking: "We use car parks and quieter residential streets rather than the main road through the village.",
  },
  dronfield: {
    scenarios: "In Dronfield we can help drivers in the town centre and surrounding areas, and near the A61 and M1 Junction 29.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  rotherham: {
    scenarios: "In Rotherham we can help drivers in the town centre and surrounding areas, and near M1 Junctions 33 and 34 and the A630.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  maltby: {
    scenarios: "In Maltby we can help drivers in the town centre and surrounding areas, and near the A631.",
    parking: "We use car parks and quieter residential streets rather than the main road through town.",
  },
  'wath-upon-dearne': {
    scenarios: "In Wath-upon-Dearne we can help drivers in the town centre and surrounding areas, and near the A633 and M1 Junction 36.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  'swinton-rotherham': {
    scenarios: "In Swinton we can help drivers in the town centre and surrounding areas, and near the A6195 and M1 Junction 36.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  dinnington: {
    scenarios: "In Dinnington we can help drivers in the town centre and surrounding areas, and near the A57 and M1 Junction 31.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  thurcroft: {
    scenarios: "In Thurcroft we can help drivers in the village centre and surrounding areas, and near the A618.",
    parking: "We use car parks and quieter residential streets rather than the main road through the village.",
  },
  doncaster: {
    scenarios: "In Doncaster we can help drivers in the town centre and surrounding areas, and near A1(M) Junctions 36 to 39 and the M18.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  mexborough: {
    scenarios: "In Mexborough we can help drivers in the town centre and surrounding areas, and near the A6023 and A633.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  conisbrough: {
    scenarios: "In Conisbrough we can help drivers in the town centre and surrounding areas, and near the A630.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  thorne: {
    scenarios: "In Thorne we can help drivers in the town centre and surrounding areas, and near M18 Junction 6 and the A614.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  armthorpe: {
    scenarios: "In Armthorpe we can help drivers in the village centre and surrounding areas, and near the A630 and M18 Junction 4.",
    parking: "We use car parks and quieter residential streets rather than the main road through the village.",
  },
  liverpool: {
    scenarios: "In Liverpool we can help drivers across the city centre and inner suburbs, and near the M62, M57 and the Mersey tunnels.",
    parking: "City-centre streets are busy, so car parks and quieter side streets are usually the safest places to work.",
  },
  anfield: {
    scenarios: "In Anfield we can help drivers around the stadium and the surrounding terraced streets.",
    parking: "On matchdays parking is restricted, so we use the quieter side streets away from the ground.",
  },
  everton: {
    scenarios: "In Everton we can help drivers in the town centre and surrounding streets, near Scotland Road.",
    parking: "We use car parks and quieter residential streets away from Scotland Road.",
  },
  toxteth: {
    scenarios: "In Toxteth we can help drivers around Princes Avenue and the surrounding streets.",
    parking: "We use car parks and quieter residential streets away from Princes Avenue.",
  },
  wavertree: {
    scenarios: "In Wavertree we can help drivers in the town centre and near Edge Lane.",
    parking: "We use car parks and quieter residential streets away from Edge Lane.",
  },
  aigburth: {
    scenarios: "In Aigburth we can help drivers along Aigburth Road and the surrounding streets.",
    parking: "We use car parks and quieter residential streets away from Aigburth Road.",
  },
  woolton: {
    scenarios: "In Woolton we can help drivers in the village centre and near Menlove Avenue.",
    parking: "We use car parks and quieter residential streets away from the village centre.",
  },
  walton: {
    scenarios: "In Walton we can help drivers around County Road and the surrounding streets.",
    parking: "We use car parks and quieter residential streets away from County Road.",
  },
  kirkdale: {
    scenarios: "In Kirkdale we can help drivers along Stanley Road and near the docks.",
    parking: "We use car parks and quieter residential streets away from Stanley Road.",
  },
  wirral: {
    scenarios: "In Wirral we can help drivers across Birkenhead, Wallasey and the peninsula towns, and near the M53 and the Mersey tunnels.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  birkenhead: {
    scenarios: "In Birkenhead we can help drivers in the town centre and surrounding areas, and near M53 Junction 1.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  wallasey: {
    scenarios: "In Wallasey we can help drivers in the town centre and surrounding areas, and near the A554.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  bebington: {
    scenarios: "In Bebington we can help drivers in the town centre and surrounding areas, and near M53 Junction 4.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  hoylake: {
    scenarios: "In Hoylake we can help drivers in the town centre and surrounding areas, and near Meols Drive.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  'west-kirby': {
    scenarios: "In West Kirby we can help drivers in the town centre and surrounding areas, and near Grange Road.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  sefton: {
    scenarios: "In Sefton we can help drivers across Southport, Bootle, Crosby, Formby and Maghull, and near the M58 and A565.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  southport: {
    scenarios: "In Southport we can help drivers in the town centre and surrounding areas, and near the A565 and A570.",
    parking: "We use car parks and quieter residential streets away from the seafront and main roads.",
  },
  bootle: {
    scenarios: "In Bootle we can help drivers in the town centre and surrounding areas, and near Stanley Road and the A5036.",
    parking: "We use car parks and quieter residential streets away from Stanley Road.",
  },
  crosby: {
    scenarios: "In Crosby we can help drivers in the town centre and surrounding areas, and near the A565 Coast Road.",
    parking: "We use car parks and quieter residential streets away from the Coast Road.",
  },
  formby: {
    scenarios: "In Formby we can help drivers in the village centre and surrounding areas, and near the A565.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  maghull: {
    scenarios: "In Maghull we can help drivers in the town centre and surrounding areas, and near the A59 and M58 Junction 1.",
    parking: "We use car parks and quieter residential streets away from the main roads.",
  },
  knowsley: {
    scenarios: "In Knowsley we can help drivers across the borough and surrounding areas, and near the M57 and M62.",
    parking: "We use car parks and quieter residential streets rather than the main roads.",
  },
  huyton: {
    scenarios: "In Huyton we can help drivers in the town centre and surrounding areas, and near M62 Junction 5 and the A5080.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  kirkby: {
    scenarios: "In Kirkby we can help drivers in the town centre and surrounding areas, and near M57 Junction 7 and the A506.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  prescot: {
    scenarios: "In Prescot we can help drivers in the town centre and surrounding areas, and near M57 Junction 2 and the A57.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  whiston: {
    scenarios: "In Whiston we can help drivers in the village centre and surrounding areas, and near M62 Junction 7 and the A57.",
    parking: "We use car parks and quieter residential streets rather than the main road through the village.",
  },
  'st-helens': {
    scenarios: "In St Helens we can help drivers across the town and surrounding areas, and near the M62 and A580.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  'newton-le-willows': {
    scenarios: "In Newton-le-Willows we can help drivers in the town centre and surrounding areas, and near M6 Junction 23 and the A49.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  rainhill: {
    scenarios: "In Rainhill we can help drivers in the village centre and surrounding areas, and near M62 Junction 7 and the A57.",
    parking: "We use car parks and quieter residential streets rather than the main road through the village.",
  },
  haydock: {
    scenarios: "In Haydock we can help drivers in the town centre and surrounding areas, and near M6 Junction 23 and the A580.",
    parking: "We use car parks and quieter residential streets rather than the main roads through town.",
  },
  leicester: {
    scenarios: "In Leicester we can help drivers across the city, on the outer ring road and near M1 Junction 21.",
    parking: "Retail and residential car parks give us safe space to work.",
  },
  'milton-keynes': {
    scenarios: "In Milton Keynes we can help drivers in Central Milton Keynes, on the grid roads and near M1 Junctions 13 and 14.",
    parking: "Grid roads are fast, so pull off into an estate road or car park before we arrive.",
  },
  solihull: {
    scenarios: "In Solihull we can help drivers in the town centre, Shirley and Knowle, and near the M42 junctions.",
    parking: "Town-centre car parks and residential drives give us room to work.",
  },
}
