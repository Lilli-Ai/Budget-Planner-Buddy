export interface DestinationInfo {
  imageUrl: string;
  label: string;
}

function img(id: string) {
  return `https://images.unsplash.com/photo-${id}?w=1600&auto=format&fit=crop&q=80`;
}

const destinationMap: Record<string, DestinationInfo> = {
  // France
  paris: { imageUrl: img("1499856871958-5b9627545d1a"), label: "France" },
  france: { imageUrl: img("1499856871958-5b9627545d1a"), label: "France" },
  nice: { imageUrl: img("1533614767-84e72e8f29ac"), label: "France" },
  lyon: { imageUrl: img("1533614767-84e72e8f29ac"), label: "France" },

  // Japan
  tokyo: { imageUrl: img("1540959733332-eab4deabeeaf"), label: "Japan" },
  japan: { imageUrl: img("1540959733332-eab4deabeeaf"), label: "Japan" },
  kyoto: { imageUrl: img("1493976040374-85c8e12f0c0e"), label: "Japan" },
  osaka: { imageUrl: img("1589452271712-64b8a66c7b71"), label: "Japan" },
  hiroshima: { imageUrl: img("1576791050899-b57b1e2bf5b4"), label: "Japan" },
  nara: { imageUrl: img("1493976040374-85c8e12f0c0e"), label: "Japan" },

  // Indonesia
  bali: { imageUrl: img("1537996194471-e657df975ab4"), label: "Indonesia" },
  indonesia: { imageUrl: img("1537996194471-e657df975ab4"), label: "Indonesia" },
  jakarta: { imageUrl: img("1555899434-39729a7a3d48"), label: "Indonesia" },
  lombok: { imageUrl: img("1537996194471-e657df975ab4"), label: "Indonesia" },

  // United States
  "new york": { imageUrl: img("1496442226666-8d4d0e62e6e9"), label: "United States" },
  nyc: { imageUrl: img("1496442226666-8d4d0e62e6e9"), label: "United States" },
  manhattan: { imageUrl: img("1496442226666-8d4d0e62e6e9"), label: "United States" },
  "los angeles": { imageUrl: img("1534430480872-3498386e7856"), label: "United States" },
  la: { imageUrl: img("1534430480872-3498386e7856"), label: "United States" },
  "san francisco": { imageUrl: img("1521747116042-5a810fda9664"), label: "United States" },
  miami: { imageUrl: img("1514214246283-d8a8c30e7d05"), label: "United States" },
  chicago: { imageUrl: img("1494522855154-9297ac14b55f"), label: "United States" },
  "las vegas": { imageUrl: img("1531983412531-1f49a365ffed"), label: "United States" },
  hawaii: { imageUrl: img("1542259009477-d625272157b7"), label: "United States" },
  usa: { imageUrl: img("1496442226666-8d4d0e62e6e9"), label: "United States" },
  america: { imageUrl: img("1496442226666-8d4d0e62e6e9"), label: "United States" },
  "united states": { imageUrl: img("1496442226666-8d4d0e62e6e9"), label: "United States" },

  // Italy
  rome: { imageUrl: img("1552832230-c0197dd311b5"), label: "Italy" },
  italy: { imageUrl: img("1552832230-c0197dd311b5"), label: "Italy" },
  venice: { imageUrl: img("1514890547357-a9ee288728e0"), label: "Italy" },
  florence: { imageUrl: img("1546527868-ccb7ee7dfa6a"), label: "Italy" },
  milan: { imageUrl: img("1610016302534-6f67f1c968d8"), label: "Italy" },
  naples: { imageUrl: img("1552832230-c0197dd311b5"), label: "Italy" },
  amalfi: { imageUrl: img("1515261802375-b2d8f87c55e4"), label: "Italy" },
  positano: { imageUrl: img("1515261802375-b2d8f87c55e4"), label: "Italy" },
  sicily: { imageUrl: img("1552832230-c0197dd311b5"), label: "Italy" },

  // Spain
  barcelona: { imageUrl: img("1583422409516-2895a77efded"), label: "Spain" },
  spain: { imageUrl: img("1539037116277-4db20889f2d4"), label: "Spain" },
  madrid: { imageUrl: img("1539037116277-4db20889f2d4"), label: "Spain" },
  seville: { imageUrl: img("1539037116277-4db20889f2d4"), label: "Spain" },
  granada: { imageUrl: img("1539037116277-4db20889f2d4"), label: "Spain" },
  ibiza: { imageUrl: img("1583422409516-2895a77efded"), label: "Spain" },
  mallorca: { imageUrl: img("1583422409516-2895a77efded"), label: "Spain" },

  // United Kingdom
  london: { imageUrl: img("1533929736458-ca588d08c8be"), label: "United Kingdom" },
  uk: { imageUrl: img("1533929736458-ca588d08c8be"), label: "United Kingdom" },
  england: { imageUrl: img("1533929736458-ca588d08c8be"), label: "United Kingdom" },
  britain: { imageUrl: img("1533929736458-ca588d08c8be"), label: "United Kingdom" },
  "great britain": { imageUrl: img("1533929736458-ca588d08c8be"), label: "United Kingdom" },
  "united kingdom": { imageUrl: img("1533929736458-ca588d08c8be"), label: "United Kingdom" },
  edinburgh: { imageUrl: img("1559559763-e34d78012a59"), label: "Scotland" },
  scotland: { imageUrl: img("1559559763-e34d78012a59"), label: "Scotland" },

  // Australia
  sydney: { imageUrl: img("1506973035872-a4ec16b8e8d9"), label: "Australia" },
  australia: { imageUrl: img("1506973035872-a4ec16b8e8d9"), label: "Australia" },
  melbourne: { imageUrl: img("1506973035872-a4ec16b8e8d9"), label: "Australia" },
  "gold coast": { imageUrl: img("1506973035872-a4ec16b8e8d9"), label: "Australia" },

  // Netherlands
  amsterdam: { imageUrl: img("1534351590666-13e3e96b5017"), label: "Netherlands" },
  netherlands: { imageUrl: img("1534351590666-13e3e96b5017"), label: "Netherlands" },
  holland: { imageUrl: img("1534351590666-13e3e96b5017"), label: "Netherlands" },

  // Turkey
  istanbul: { imageUrl: img("1524231757912-21f4fe3a7200"), label: "Turkey" },
  turkey: { imageUrl: img("1524231757912-21f4fe3a7200"), label: "Turkey" },
  cappadocia: { imageUrl: img("1581814539209-e82b41c8f2bc"), label: "Turkey" },
  antalya: { imageUrl: img("1524231757912-21f4fe3a7200"), label: "Turkey" },
  bodrum: { imageUrl: img("1524231757912-21f4fe3a7200"), label: "Turkey" },

  // UAE / Middle East
  dubai: { imageUrl: img("1512453979798-5ea266f8880c"), label: "UAE" },
  uae: { imageUrl: img("1512453979798-5ea266f8880c"), label: "UAE" },
  "abu dhabi": { imageUrl: img("1512453979798-5ea266f8880c"), label: "UAE" },
  doha: { imageUrl: img("1512453979798-5ea266f8880c"), label: "Qatar" },
  qatar: { imageUrl: img("1512453979798-5ea266f8880c"), label: "Qatar" },

  // Thailand
  bangkok: { imageUrl: img("1508009603885-50cf7c579365"), label: "Thailand" },
  thailand: { imageUrl: img("1508009603885-50cf7c579365"), label: "Thailand" },
  phuket: { imageUrl: img("1552465011-b4e21bf6e79a"), label: "Thailand" },
  "chiang mai": { imageUrl: img("1508009603885-50cf7c579365"), label: "Thailand" },
  "koh samui": { imageUrl: img("1552465011-b4e21bf6e79a"), label: "Thailand" },

  // Portugal
  lisbon: { imageUrl: img("1585208798174-6cedd86e019a"), label: "Portugal" },
  portugal: { imageUrl: img("1585208798174-6cedd86e019a"), label: "Portugal" },
  porto: { imageUrl: img("1585208798174-6cedd86e019a"), label: "Portugal" },
  algarve: { imageUrl: img("1585208798174-6cedd86e019a"), label: "Portugal" },

  // Czech Republic
  prague: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Czech Republic" },
  "czech republic": { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Czech Republic" },
  czechia: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Czech Republic" },

  // Austria
  vienna: { imageUrl: img("1516550893923-42d28e5677af"), label: "Austria" },
  austria: { imageUrl: img("1516550893923-42d28e5677af"), label: "Austria" },
  salzburg: { imageUrl: img("1516550893923-42d28e5677af"), label: "Austria" },

  // Greece
  athens: { imageUrl: img("1555993539-1732b0258235"), label: "Greece" },
  greece: { imageUrl: img("1570077188670-e3a8d69ac5ff"), label: "Greece" },
  santorini: { imageUrl: img("1570077188670-e3a8d69ac5ff"), label: "Greece" },
  mykonos: { imageUrl: img("1570077188670-e3a8d69ac5ff"), label: "Greece" },
  corfu: { imageUrl: img("1555993539-1732b0258235"), label: "Greece" },
  crete: { imageUrl: img("1570077188670-e3a8d69ac5ff"), label: "Greece" },

  // Singapore
  singapore: { imageUrl: img("1525625293386-3f8f99389edd"), label: "Singapore" },

  // Hong Kong
  "hong kong": { imageUrl: img("1536599018102-9f803c140fc1"), label: "Hong Kong SAR" },

  // Mexico
  mexico: { imageUrl: img("1518638150340-f706e86654de"), label: "Mexico" },
  cancun: { imageUrl: img("1510097467424-192d713fd8b2"), label: "Mexico" },
  "mexico city": { imageUrl: img("1518638150340-f706e86654de"), label: "Mexico" },
  tulum: { imageUrl: img("1510097467424-192d713fd8b2"), label: "Mexico" },
  playa: { imageUrl: img("1510097467424-192d713fd8b2"), label: "Mexico" },

  // Germany
  berlin: { imageUrl: img("1560969184-10fe8719e047"), label: "Germany" },
  germany: { imageUrl: img("1560969184-10fe8719e047"), label: "Germany" },
  munich: { imageUrl: img("1560969184-10fe8719e047"), label: "Germany" },
  hamburg: { imageUrl: img("1560969184-10fe8719e047"), label: "Germany" },

  // South Korea
  seoul: { imageUrl: img("1538485399081-7191377e8241"), label: "South Korea" },
  korea: { imageUrl: img("1538485399081-7191377e8241"), label: "South Korea" },
  "south korea": { imageUrl: img("1538485399081-7191377e8241"), label: "South Korea" },
  busan: { imageUrl: img("1538485399081-7191377e8241"), label: "South Korea" },

  // India
  india: { imageUrl: img("1477587458883-47145ed94245"), label: "India" },
  delhi: { imageUrl: img("1477587458883-47145ed94245"), label: "India" },
  mumbai: { imageUrl: img("1562979314-bee7453e911c"), label: "India" },
  jaipur: { imageUrl: img("1477587458883-47145ed94245"), label: "India" },
  goa: { imageUrl: img("1577717903315-1691ae25ab3f"), label: "India" },
  "new delhi": { imageUrl: img("1477587458883-47145ed94245"), label: "India" },

  // Brazil
  brazil: { imageUrl: img("1483729558449-99ef09a8c325"), label: "Brazil" },
  "rio de janeiro": { imageUrl: img("1483729558449-99ef09a8c325"), label: "Brazil" },
  rio: { imageUrl: img("1483729558449-99ef09a8c325"), label: "Brazil" },
  "sao paulo": { imageUrl: img("1483729558449-99ef09a8c325"), label: "Brazil" },

  // Argentina
  argentina: { imageUrl: img("1589909202802-8f4aadce1849"), label: "Argentina" },
  "buenos aires": { imageUrl: img("1589909202802-8f4aadce1849"), label: "Argentina" },

  // Colombia
  colombia: { imageUrl: img("1598970434795-0c98826070ca"), label: "Colombia" },
  cartagena: { imageUrl: img("1598970434795-0c98826070ca"), label: "Colombia" },
  medellin: { imageUrl: img("1598970434795-0c98826070ca"), label: "Colombia" },
  bogota: { imageUrl: img("1598970434795-0c98826070ca"), label: "Colombia" },

  // Morocco
  morocco: { imageUrl: img("1539020140153-e479b8c22e70"), label: "Morocco" },
  marrakech: { imageUrl: img("1539020140153-e479b8c22e70"), label: "Morocco" },
  fez: { imageUrl: img("1539020140153-e479b8c22e70"), label: "Morocco" },
  casablanca: { imageUrl: img("1539020140153-e479b8c22e70"), label: "Morocco" },

  // Egypt
  egypt: { imageUrl: img("1572252009286-268acec5ca0a"), label: "Egypt" },
  cairo: { imageUrl: img("1572252009286-268acec5ca0a"), label: "Egypt" },
  luxor: { imageUrl: img("1572252009286-268acec5ca0a"), label: "Egypt" },
  hurghada: { imageUrl: img("1572252009286-268acec5ca0a"), label: "Egypt" },
  "sharm el sheikh": { imageUrl: img("1572252009286-268acec5ca0a"), label: "Egypt" },

  // South Africa
  "cape town": { imageUrl: img("1580060839134-75a5edca2e99"), label: "South Africa" },
  "south africa": { imageUrl: img("1580060839134-75a5edca2e99"), label: "South Africa" },
  johannesburg: { imageUrl: img("1580060839134-75a5edca2e99"), label: "South Africa" },

  // Canada
  canada: { imageUrl: img("1559511260-1f49a365ffed"), label: "Canada" },
  vancouver: { imageUrl: img("1559511260-1f49a365ffed"), label: "Canada" },
  toronto: { imageUrl: img("1507992781348-310259076fe0"), label: "Canada" },
  montreal: { imageUrl: img("1507992781348-310259076fe0"), label: "Canada" },
  banff: { imageUrl: img("1559511260-1f49a365ffed"), label: "Canada" },

  // New Zealand
  "new zealand": { imageUrl: img("1507699622322-3f547c83bc56"), label: "New Zealand" },
  auckland: { imageUrl: img("1507699622322-3f547c83bc56"), label: "New Zealand" },
  queenstown: { imageUrl: img("1507699622322-3f547c83bc56"), label: "New Zealand" },

  // Balkans
  croatia: { imageUrl: img("1555990793-da11153b1f7d"), label: "Croatia" },
  dubrovnik: { imageUrl: img("1555990793-da11153b1f7d"), label: "Croatia" },
  split: { imageUrl: img("1555990793-da11153b1f7d"), label: "Croatia" },
  hvar: { imageUrl: img("1555990793-da11153b1f7d"), label: "Croatia" },
  montenegro: { imageUrl: img("1601944179066-29786cb9d32a"), label: "Montenegro" },
  kotor: { imageUrl: img("1601944179066-29786cb9d32a"), label: "Montenegro" },
  budva: { imageUrl: img("1601944179066-29786cb9d32a"), label: "Montenegro" },
  tivat: { imageUrl: img("1601944179066-29786cb9d32a"), label: "Montenegro" },
  serbia: { imageUrl: img("1560969184-10fe8719e047"), label: "Serbia" },
  belgrade: { imageUrl: img("1560969184-10fe8719e047"), label: "Serbia" },
  hungary: { imageUrl: img("1524492412937-b28074a5d7da"), label: "Hungary" },
  budapest: { imageUrl: img("1524492412937-b28074a5d7da"), label: "Hungary" },
  poland: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Poland" },
  warsaw: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Poland" },
  krakow: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Poland" },
  romania: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Romania" },
  bucharest: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Romania" },

  // Nordics
  sweden: { imageUrl: img("1508189860359-777d945909ef"), label: "Sweden" },
  stockholm: { imageUrl: img("1508189860359-777d945909ef"), label: "Sweden" },
  norway: { imageUrl: img("1513622470522-26c3c8a854bc"), label: "Norway" },
  oslo: { imageUrl: img("1513622470522-26c3c8a854bc"), label: "Norway" },
  bergen: { imageUrl: img("1513622470522-26c3c8a854bc"), label: "Norway" },
  denmark: { imageUrl: img("1513622470522-26c3c8a854bc"), label: "Denmark" },
  copenhagen: { imageUrl: img("1513622470522-26c3c8a854bc"), label: "Denmark" },
  finland: { imageUrl: img("1508189860359-777d945909ef"), label: "Finland" },
  helsinki: { imageUrl: img("1508189860359-777d945909ef"), label: "Finland" },
  iceland: { imageUrl: img("1529963183134-61a90db47eaf"), label: "Iceland" },
  reykjavik: { imageUrl: img("1529963183134-61a90db47eaf"), label: "Iceland" },

  // Baltic states
  estonia: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Estonia" },
  tallinn: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Estonia" },
  latvia: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Latvia" },
  riga: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Latvia" },
  lithuania: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Lithuania" },
  vilnius: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Lithuania" },

  // Caucasus
  georgia: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Georgia" },
  tbilisi: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Georgia" },
  armenia: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Armenia" },
  yerevan: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Armenia" },
  azerbaijan: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Azerbaijan" },
  baku: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Azerbaijan" },

  // Southeast Asia
  vietnam: { imageUrl: img("1583417319070-4a69db38a482"), label: "Vietnam" },
  hanoi: { imageUrl: img("1583417319070-4a69db38a482"), label: "Vietnam" },
  "ho chi minh": { imageUrl: img("1583417319070-4a69db38a482"), label: "Vietnam" },
  saigon: { imageUrl: img("1583417319070-4a69db38a482"), label: "Vietnam" },
  "da nang": { imageUrl: img("1583417319070-4a69db38a482"), label: "Vietnam" },
  hoi: { imageUrl: img("1583417319070-4a69db38a482"), label: "Vietnam" },
  malaysia: { imageUrl: img("1525625293386-3f8f99389edd"), label: "Malaysia" },
  "kuala lumpur": { imageUrl: img("1525625293386-3f8f99389edd"), label: "Malaysia" },
  philippines: { imageUrl: img("1552465011-b4e21bf6e79a"), label: "Philippines" },
  manila: { imageUrl: img("1552465011-b4e21bf6e79a"), label: "Philippines" },
  cambodia: { imageUrl: img("1508009603885-50cf7c579365"), label: "Cambodia" },
  "siem reap": { imageUrl: img("1508009603885-50cf7c579365"), label: "Cambodia" },
  angkor: { imageUrl: img("1508009603885-50cf7c579365"), label: "Cambodia" },

  // China
  china: { imageUrl: img("1508804185872-d7badad00f7d"), label: "China" },
  beijing: { imageUrl: img("1508804185872-d7badad00f7d"), label: "China" },
  shanghai: { imageUrl: img("1547981609-4b6bfe67ca0b"), label: "China" },

  // Taiwan
  taiwan: { imageUrl: img("1536599018102-9f803c140fc1"), label: "Taiwan" },
  taipei: { imageUrl: img("1536599018102-9f803c140fc1"), label: "Taiwan" },

  // Maldives
  maldives: { imageUrl: img("1573843981267-be1999ff37cd"), label: "Maldives" },

  // Cuba
  cuba: { imageUrl: img("1501854140801-50d01698950b"), label: "Cuba" },
  havana: { imageUrl: img("1501854140801-50d01698950b"), label: "Cuba" },

  // Russia
  russia: { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },
  moscow: { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },
  "st petersburg": { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },
  "saint petersburg": { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },

  // Switzerland
  switzerland: { imageUrl: img("1515488764276-beab7607c1e6"), label: "Switzerland" },
  zurich: { imageUrl: img("1515488764276-beab7607c1e6"), label: "Switzerland" },
  geneva: { imageUrl: img("1515488764276-beab7607c1e6"), label: "Switzerland" },
  interlaken: { imageUrl: img("1515488764276-beab7607c1e6"), label: "Switzerland" },

  // Belgium
  belgium: { imageUrl: img("1558618666-fcd25c85cd64"), label: "Belgium" },
  brussels: { imageUrl: img("1558618666-fcd25c85cd64"), label: "Belgium" },
  bruges: { imageUrl: img("1558618666-fcd25c85cd64"), label: "Belgium" },

  // Ireland
  ireland: { imageUrl: img("1549918864-4f9d46e64b69"), label: "Ireland" },
  dublin: { imageUrl: img("1549918864-4f9d46e64b69"), label: "Ireland" },

  // Peru
  peru: { imageUrl: img("1531968455001-5c5272a41129"), label: "Peru" },
  lima: { imageUrl: img("1531968455001-5c5272a41129"), label: "Peru" },
  "machu picchu": { imageUrl: img("1531968455001-5c5272a41129"), label: "Peru" },
  cusco: { imageUrl: img("1531968455001-5c5272a41129"), label: "Peru" },

  // Kenya / East Africa
  kenya: { imageUrl: img("1535941339077-2dd1c7963098"), label: "Kenya" },
  nairobi: { imageUrl: img("1535941339077-2dd1c7963098"), label: "Kenya" },
  zanzibar: { imageUrl: img("1531761535209-83010a5cbcf3"), label: "Tanzania" },
  tanzania: { imageUrl: img("1531761535209-83010a5cbcf3"), label: "Tanzania" },
  safari: { imageUrl: img("1535941339077-2dd1c7963098"), label: "Africa" },

  // Russia – more cities
  sochi: { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },
  kazan: { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },
  yekaterinburg: { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },
  novosibirsk: { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },
  vladivostok: { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },
  murmansk: { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },
  irkutsk: { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },
  "nizhny novgorod": { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },

  // Russian-spelling aliases (transliterations users commonly type)
  tokio: { imageUrl: img("1540959733332-eab4deabeeaf"), label: "Japan" },
  moskva: { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },
  piter: { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },
  spb: { imageUrl: img("1513326738677-b964603b2c3e"), label: "Russia" },
  parizh: { imageUrl: img("1499856871958-5b9627545d1a"), label: "France" },
  rim: { imageUrl: img("1552832230-c0197dd311b5"), label: "Italy" },
  veneciya: { imageUrl: img("1514890547357-a9ee288728e0"), label: "Italy" },
  barselona: { imageUrl: img("1583422409516-2895a77efded"), label: "Spain" },
  dubay: { imageUrl: img("1512453979798-5ea266f8880c"), label: "UAE" },
  "nyu york": { imageUrl: img("1496442226666-8d4d0e62e6e9"), label: "United States" },
  "nyu-york": { imageUrl: img("1496442226666-8d4d0e62e6e9"), label: "United States" },
  gonkong: { imageUrl: img("1536599018102-9f803c140fc1"), label: "Hong Kong SAR" },
  bangok: { imageUrl: img("1508009603885-50cf7c579365"), label: "Thailand" },
  pekin: { imageUrl: img("1508804185872-d7badad00f7d"), label: "China" },
  shankhay: { imageUrl: img("1547981609-4b6bfe67ca0b"), label: "China" },
  seul: { imageUrl: img("1538485399081-7191377e8241"), label: "South Korea" },
  mumbay: { imageUrl: img("1562979314-bee7453e911c"), label: "India" },
  vena: { imageUrl: img("1516550893923-42d28e5677af"), label: "Austria" },
  praga: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Czech Republic" },
  stokgolm: { imageUrl: img("1508189860359-777d945909ef"), label: "Sweden" },
  kopengagen: { imageUrl: img("1513622470522-26c3c8a854bc"), label: "Denmark" },
  sinagpur: { imageUrl: img("1525625293386-3f8f99389edd"), label: "Singapore" },
  sidnej: { imageUrl: img("1506973035872-a4ec16b8e8d9"), label: "Australia" },
  meksika: { imageUrl: img("1518638150340-f706e86654de"), label: "Mexico" },
  lisabon: { imageUrl: img("1585208798174-6cedd86e019a"), label: "Portugal" },
  afiny: { imageUrl: img("1555993539-1732b0258235"), label: "Greece" },
  stambul: { imageUrl: img("1524231757912-21f4fe3a7200"), label: "Turkey" },

  // Ukraine
  ukraine: { imageUrl: img("1516550893923-42d28e5677af"), label: "Ukraine" },
  kyiv: { imageUrl: img("1516550893923-42d28e5677af"), label: "Ukraine" },
  kiev: { imageUrl: img("1516550893923-42d28e5677af"), label: "Ukraine" },
  odessa: { imageUrl: img("1516550893923-42d28e5677af"), label: "Ukraine" },
  odesa: { imageUrl: img("1516550893923-42d28e5677af"), label: "Ukraine" },
  lviv: { imageUrl: img("1516550893923-42d28e5677af"), label: "Ukraine" },
  kharkiv: { imageUrl: img("1516550893923-42d28e5677af"), label: "Ukraine" },

  // Belarus
  belarus: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Belarus" },
  minsk: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Belarus" },

  // Central Asia
  kazakhstan: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Kazakhstan" },
  almaty: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Kazakhstan" },
  "nur-sultan": { imageUrl: img("1578321272176-b7bbc0679853"), label: "Kazakhstan" },
  astana: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Kazakhstan" },
  uzbekistan: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Uzbekistan" },
  tashkent: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Uzbekistan" },
  samarkand: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Uzbekistan" },
  bukhara: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Uzbekistan" },
  kyrgyzstan: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Kyrgyzstan" },
  bishkek: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Kyrgyzstan" },
  tajikistan: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Tajikistan" },
  dushanbe: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Tajikistan" },
  turkmenistan: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Turkmenistan" },
  ashgabat: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Turkmenistan" },

  // Middle East – more
  "saudi arabia": { imageUrl: img("1512453979798-5ea266f8880c"), label: "Saudi Arabia" },
  riyadh: { imageUrl: img("1512453979798-5ea266f8880c"), label: "Saudi Arabia" },
  jeddah: { imageUrl: img("1512453979798-5ea266f8880c"), label: "Saudi Arabia" },
  oman: { imageUrl: img("1512453979798-5ea266f8880c"), label: "Oman" },
  muscat: { imageUrl: img("1512453979798-5ea266f8880c"), label: "Oman" },
  jordan: { imageUrl: img("1539020140153-e479b8c22e70"), label: "Jordan" },
  amman: { imageUrl: img("1539020140153-e479b8c22e70"), label: "Jordan" },
  petra: { imageUrl: img("1539020140153-e479b8c22e70"), label: "Jordan" },
  lebanon: { imageUrl: img("1524231757912-21f4fe3a7200"), label: "Lebanon" },
  beirut: { imageUrl: img("1524231757912-21f4fe3a7200"), label: "Lebanon" },
  israel: { imageUrl: img("1555993539-1732b0258235"), label: "Israel" },
  "tel aviv": { imageUrl: img("1555993539-1732b0258235"), label: "Israel" },
  jerusalem: { imageUrl: img("1555993539-1732b0258235"), label: "Israel" },
  iran: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Iran" },
  tehran: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Iran" },
  isfahan: { imageUrl: img("1578321272176-b7bbc0679853"), label: "Iran" },
  bahrain: { imageUrl: img("1512453979798-5ea266f8880c"), label: "Bahrain" },
  kuwait: { imageUrl: img("1512453979798-5ea266f8880c"), label: "Kuwait" },

  // South Asia – more
  pakistan: { imageUrl: img("1477587458883-47145ed94245"), label: "Pakistan" },
  islamabad: { imageUrl: img("1477587458883-47145ed94245"), label: "Pakistan" },
  karachi: { imageUrl: img("1477587458883-47145ed94245"), label: "Pakistan" },
  lahore: { imageUrl: img("1477587458883-47145ed94245"), label: "Pakistan" },
  bangladesh: { imageUrl: img("1477587458883-47145ed94245"), label: "Bangladesh" },
  dhaka: { imageUrl: img("1477587458883-47145ed94245"), label: "Bangladesh" },
  "sri lanka": { imageUrl: img("1552465011-b4e21bf6e79a"), label: "Sri Lanka" },
  colombo: { imageUrl: img("1552465011-b4e21bf6e79a"), label: "Sri Lanka" },
  nepal: { imageUrl: img("1477587458883-47145ed94245"), label: "Nepal" },
  kathmandu: { imageUrl: img("1477587458883-47145ed94245"), label: "Nepal" },
  myanmar: { imageUrl: img("1508009603885-50cf7c579365"), label: "Myanmar" },
  yangon: { imageUrl: img("1508009603885-50cf7c579365"), label: "Myanmar" },
  rangoon: { imageUrl: img("1508009603885-50cf7c579365"), label: "Myanmar" },

  // China – more cities
  shenzhen: { imageUrl: img("1547981609-4b6bfe67ca0b"), label: "China" },
  guangzhou: { imageUrl: img("1547981609-4b6bfe67ca0b"), label: "China" },
  chengdu: { imageUrl: img("1508804185872-d7badad00f7d"), label: "China" },
  xian: { imageUrl: img("1508804185872-d7badad00f7d"), label: "China" },
  "xi'an": { imageUrl: img("1508804185872-d7badad00f7d"), label: "China" },
  chongqing: { imageUrl: img("1547981609-4b6bfe67ca0b"), label: "China" },
  guilin: { imageUrl: img("1508804185872-d7badad00f7d"), label: "China" },

  // Africa – more
  nigeria: { imageUrl: img("1535941339077-2dd1c7963098"), label: "Nigeria" },
  lagos: { imageUrl: img("1535941339077-2dd1c7963098"), label: "Nigeria" },
  abuja: { imageUrl: img("1535941339077-2dd1c7963098"), label: "Nigeria" },
  ghana: { imageUrl: img("1535941339077-2dd1c7963098"), label: "Ghana" },
  accra: { imageUrl: img("1535941339077-2dd1c7963098"), label: "Ghana" },
  ethiopia: { imageUrl: img("1535941339077-2dd1c7963098"), label: "Ethiopia" },
  "addis ababa": { imageUrl: img("1535941339077-2dd1c7963098"), label: "Ethiopia" },
  senegal: { imageUrl: img("1535941339077-2dd1c7963098"), label: "Senegal" },
  dakar: { imageUrl: img("1535941339077-2dd1c7963098"), label: "Senegal" },
  rwanda: { imageUrl: img("1535941339077-2dd1c7963098"), label: "Rwanda" },
  kigali: { imageUrl: img("1535941339077-2dd1c7963098"), label: "Rwanda" },
  zimbabwe: { imageUrl: img("1535941339077-2dd1c7963098"), label: "Zimbabwe" },
  victoria: { imageUrl: img("1531761535209-83010a5cbcf3"), label: "Seychelles" },
  seychelles: { imageUrl: img("1531761535209-83010a5cbcf3"), label: "Seychelles" },
  mauritius: { imageUrl: img("1531761535209-83010a5cbcf3"), label: "Mauritius" },
  tunisia: { imageUrl: img("1539020140153-e479b8c22e70"), label: "Tunisia" },
  tunis: { imageUrl: img("1539020140153-e479b8c22e70"), label: "Tunisia" },
  algeria: { imageUrl: img("1539020140153-e479b8c22e70"), label: "Algeria" },
  algiers: { imageUrl: img("1539020140153-e479b8c22e70"), label: "Algeria" },

  // Americas – more
  chile: { imageUrl: img("1531968455001-5c5272a41129"), label: "Chile" },
  santiago: { imageUrl: img("1531968455001-5c5272a41129"), label: "Chile" },
  patagonia: { imageUrl: img("1531968455001-5c5272a41129"), label: "Patagonia" },
  ecuador: { imageUrl: img("1531968455001-5c5272a41129"), label: "Ecuador" },
  quito: { imageUrl: img("1531968455001-5c5272a41129"), label: "Ecuador" },
  "galapagos": { imageUrl: img("1531968455001-5c5272a41129"), label: "Ecuador" },
  bolivia: { imageUrl: img("1531968455001-5c5272a41129"), label: "Bolivia" },
  "la paz": { imageUrl: img("1531968455001-5c5272a41129"), label: "Bolivia" },
  venezuela: { imageUrl: img("1483729558449-99ef09a8c325"), label: "Venezuela" },
  caracas: { imageUrl: img("1483729558449-99ef09a8c325"), label: "Venezuela" },
  panama: { imageUrl: img("1510097467424-192d713fd8b2"), label: "Panama" },
  "costa rica": { imageUrl: img("1510097467424-192d713fd8b2"), label: "Costa Rica" },
  "san jose": { imageUrl: img("1510097467424-192d713fd8b2"), label: "Costa Rica" },
  guatemala: { imageUrl: img("1510097467424-192d713fd8b2"), label: "Guatemala" },
  belize: { imageUrl: img("1510097467424-192d713fd8b2"), label: "Belize" },
  jamaica: { imageUrl: img("1510097467424-192d713fd8b2"), label: "Jamaica" },
  kingston: { imageUrl: img("1510097467424-192d713fd8b2"), label: "Jamaica" },
  "dominican republic": { imageUrl: img("1510097467424-192d713fd8b2"), label: "Dominican Republic" },
  "punta cana": { imageUrl: img("1510097467424-192d713fd8b2"), label: "Dominican Republic" },
  bahamas: { imageUrl: img("1510097467424-192d713fd8b2"), label: "Bahamas" },
  barbados: { imageUrl: img("1510097467424-192d713fd8b2"), label: "Barbados" },
  "trinidad": { imageUrl: img("1510097467424-192d713fd8b2"), label: "Trinidad & Tobago" },
  uruguay: { imageUrl: img("1589909202802-8f4aadce1849"), label: "Uruguay" },
  montevideo: { imageUrl: img("1589909202802-8f4aadce1849"), label: "Uruguay" },
  paraguay: { imageUrl: img("1589909202802-8f4aadce1849"), label: "Paraguay" },
  "puerto rico": { imageUrl: img("1510097467424-192d713fd8b2"), label: "Puerto Rico" },
  "san juan": { imageUrl: img("1510097467424-192d713fd8b2"), label: "Puerto Rico" },

  // US – more cities
  boston: { imageUrl: img("1494522855154-9297ac14b55f"), label: "United States" },
  seattle: { imageUrl: img("1521747116042-5a810fda9664"), label: "United States" },
  denver: { imageUrl: img("1559511260-1f49a365ffed"), label: "United States" },
  "new orleans": { imageUrl: img("1494522855154-9297ac14b55f"), label: "United States" },
  nashville: { imageUrl: img("1534430480872-3498386e7856"), label: "United States" },
  "washington dc": { imageUrl: img("1494522855154-9297ac14b55f"), label: "United States" },
  washington: { imageUrl: img("1494522855154-9297ac14b55f"), label: "United States" },
  philadelphia: { imageUrl: img("1494522855154-9297ac14b55f"), label: "United States" },
  atlanta: { imageUrl: img("1534430480872-3498386e7856"), label: "United States" },
  "san diego": { imageUrl: img("1534430480872-3498386e7856"), label: "United States" },
  portland: { imageUrl: img("1521747116042-5a810fda9664"), label: "United States" },
  austin: { imageUrl: img("1534430480872-3498386e7856"), label: "United States" },
  dallas: { imageUrl: img("1534430480872-3498386e7856"), label: "United States" },
  houston: { imageUrl: img("1534430480872-3498386e7856"), label: "United States" },
  alaska: { imageUrl: img("1559511260-1f49a365ffed"), label: "United States" },
  "grand canyon": { imageUrl: img("1542259009477-d625272157b7"), label: "United States" },
  yellowstone: { imageUrl: img("1542259009477-d625272157b7"), label: "United States" },

  // More Europe
  luxembourg: { imageUrl: img("1558618666-fcd25c85cd64"), label: "Luxembourg" },
  monaco: { imageUrl: img("1533614767-84e72e8f29ac"), label: "Monaco" },
  "san marino": { imageUrl: img("1552832230-c0197dd311b5"), label: "San Marino" },
  malta: { imageUrl: img("1570077188670-e3a8d69ac5ff"), label: "Malta" },
  valletta: { imageUrl: img("1570077188670-e3a8d69ac5ff"), label: "Malta" },
  cyprus: { imageUrl: img("1570077188670-e3a8d69ac5ff"), label: "Cyprus" },
  nicosia: { imageUrl: img("1570077188670-e3a8d69ac5ff"), label: "Cyprus" },
  albania: { imageUrl: img("1601944179066-29786cb9d32a"), label: "Albania" },
  tirana: { imageUrl: img("1601944179066-29786cb9d32a"), label: "Albania" },
  "north macedonia": { imageUrl: img("1601944179066-29786cb9d32a"), label: "North Macedonia" },
  skopje: { imageUrl: img("1601944179066-29786cb9d32a"), label: "North Macedonia" },
  "bosnia": { imageUrl: img("1601944179066-29786cb9d32a"), label: "Bosnia & Herzegovina" },
  sarajevo: { imageUrl: img("1601944179066-29786cb9d32a"), label: "Bosnia & Herzegovina" },
  slovenia: { imageUrl: img("1601944179066-29786cb9d32a"), label: "Slovenia" },
  ljubljana: { imageUrl: img("1601944179066-29786cb9d32a"), label: "Slovenia" },
  slovakia: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Slovakia" },
  bratislava: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Slovakia" },
  moldova: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Moldova" },
  chisinau: { imageUrl: img("1592906209472-a36b1f3782ef"), label: "Moldova" },

  // Pacific / Oceania
  fiji: { imageUrl: img("1573843981267-be1999ff37cd"), label: "Fiji" },
  tahiti: { imageUrl: img("1573843981267-be1999ff37cd"), label: "French Polynesia" },
  "bora bora": { imageUrl: img("1573843981267-be1999ff37cd"), label: "French Polynesia" },
  guam: { imageUrl: img("1552465011-b4e21bf6e79a"), label: "Guam" },
  palau: { imageUrl: img("1552465011-b4e21bf6e79a"), label: "Palau" },
};

function capitalize(s: string) {
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function getDestinationInfo(destination: string): DestinationInfo {
  const key = destination.toLowerCase().trim();
  if (!key) return { imageUrl: "", label: "" };

  for (const [name, info] of Object.entries(destinationMap)) {
    if (key === name || key.includes(name) || name.includes(key)) {
      return info;
    }
  }

  // Dynamic fallback: fetch a relevant travel photo for any unrecognized destination
  const query = encodeURIComponent(destination.trim() + " travel landscape");
  return {
    imageUrl: `https://source.unsplash.com/1600x900/?${query}`,
    label: capitalize(destination.trim()),
  };
}
