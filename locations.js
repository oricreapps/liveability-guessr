const locationsData = [
  {
    name: "Copenhagen, Denmark (Rank #1)",
    actualScore: 98,
    clues: [
      "This coastal capital sits across the islands of Zealand and Amager.",
      "The Øresund strait separates its region from southern Sweden.",
      "Low-lying shorelines and harbor channels shape much of its urban geography.",
      "A temperate maritime climate brings mild winters and changeable weather.",
      "Bridges and cycle routes connect neighborhoods across water and reclaimed land."
    ],
    explanation: "Its table scores are especially strong in stability, education, and infrastructure (100 each), with healthcare (96) and culture and environment (95) also high. The coastal setting makes climate resilience and rising water important geographic challenges."
  },
  {
    name: "Vienna, Austria (Rank #2)",
    actualScore: 97,
    clues: [
      "This inland capital lies in northeastern Austria near the country's borders with Slovakia and Hungary.",
      "The Danube flows through the metropolitan region.",
      "The city occupies a basin at the transition between the Alps and the Pannonian lowlands.",
      "Vineyards and wooded hills rise along its western edge.",
      "Its continental climate brings warmer summers and colder winters than nearby coastal regions."
    ],
    explanation: "Healthcare, education, and infrastructure each score 100, complemented by stability (95) and culture and environment (94). Its Danube basin location and expanding urban edge make river management and regional growth relevant geographic considerations."
  },
  {
    name: "Melbourne, Australia (Rank #3)",
    actualScore: 97,
    clues: [
      "This southeastern Australian metropolis spreads around the northern shore of Port Phillip Bay.",
      "The Yarra River runs from the inland ranges through the metropolitan area to the bay.",
      "The city sits on a broad plain shaped in part by ancient volcanic activity.",
      "The Great Dividing Range lies to the east and northeast.",
      "Its temperate climate is known for changeable conditions across the day."
    ],
    explanation: "Healthcare and education score 100, while culture and environment (96), infrastructure (96), and stability (95) are also strong. Growth across the bay-side plain and the surrounding ranges creates transport and urban-expansion challenges."
  },
  {
    name: "Sydney, Australia (Rank #4)",
    actualScore: 97,
    clues: [
      "This southeastern coastal metropolis is centered on a deep natural harbor opening to the Tasman Sea.",
      "Its shoreline is indented by coves, bays, and long estuaries.",
      "Sandstone plateaus and escarpments form much of the surrounding terrain.",
      "The Blue Mountains rise west of the urban basin.",
      "A humid subtropical climate brings warm summers and rainfall through much of the year."
    ],
    explanation: "Healthcare and education score 100, with stability (95), culture and environment (94), and infrastructure (96) also ranking highly. Its harbor and steep sandstone terrain constrain some transport routes and concentrate development in coastal and valley corridors."
  },
  {
    name: "Zurich, Switzerland (Rank #5)",
    actualScore: 96,
    clues: [
      "This northern Swiss city sits at the northwestern end of a long Alpine lake.",
      "The Limmat River flows out of the lake through the urban center.",
      "The Swiss Plateau surrounds the basin between the Jura and Alps.",
      "The Alps are visible to the south on clear days.",
      "Its inland climate has four distinct seasons, with lake and mountain influences."
    ],
    explanation: "Healthcare and education score 100, while stability (95), culture and environment (94), and infrastructure (96) are also high. The lake-and-river setting benefits the region but makes watershed protection and careful development along the shore important."
  },
  {
    name: "Geneva, Switzerland (Rank #6)",
    actualScore: 96,
    clues: [
      "This western Swiss city lies at the southwestern end of Lake Geneva.",
      "The Rhône River leaves the lake and flows west toward France.",
      "The Jura Mountains rise to the northwest, while the Alps frame the distant southeast.",
      "The city is close to the French border and surrounded by a cross-border urban region.",
      "Its temperate climate is moderated by the lake and nearby mountains."
    ],
    explanation: "Healthcare and education score 100, with stability (95), culture and environment (92), and infrastructure (96) also strong. Its lakefront and cross-border basin create shared planning needs around transport, land use, and water quality."
  },
  {
    name: "Osaka, Japan (Rank #7)",
    actualScore: 96,
    clues: [
      "This western Japanese metropolis faces Osaka Bay on the island of Honshu.",
      "The Yodo River enters the bay through a broad, densely settled plain.",
      "The urban region forms part of the larger Kansai lowland around an inland sea.",
      "Low-lying reclaimed waterfront areas meet hills toward the east.",
      "A humid subtropical climate brings hot summers, seasonal rain, and occasional typhoons."
    ],
    explanation: "Stability, healthcare, and education each score 100, and infrastructure scores 96; culture and environment (87) is comparatively lower. Its low-lying bay plain is exposed to flooding and storm surge, making coastal and river defenses significant geographic concerns."
  },
  {
    name: "Adelaide, Australia (Rank #8)",
    actualScore: 96,
    clues: [
      "This southern Australian capital lies on the Adelaide Plains beside Gulf St Vincent.",
      "The Mount Lofty Ranges form a steep eastern backdrop to the metropolitan area.",
      "Several short creeks descend from the ranges toward the coast.",
      "The city lies near the boundary between Mediterranean and semi-arid landscapes.",
      "Hot, dry summers and cooler wetter winters characterize the local climate."
    ],
    explanation: "Healthcare and education score 100, alongside stability (95), infrastructure (96), and culture and environment (91). The dry climate and limited water resources, combined with bushfire-prone hills nearby, shape important planning challenges."
  },
  {
    name: "Vancouver, Canada (Rank #9)",
    actualScore: 96,
    clues: [
      "This Pacific coastal city sits between the Strait of Georgia and the Coast Mountains.",
      "Burrard Inlet and English Bay cut into its northern shoreline.",
      "The Fraser River reaches the sea through a broad delta to the south.",
      "A network of islands and peninsulas shapes the wider metropolitan region.",
      "The marine climate is mild and wet, with heavy mountain snow nearby."
    ],
    explanation: "Education (100), culture and environment (97), healthcare (96), stability (95), and infrastructure (93) are all strong. Mountainous terrain, a major river delta, and a narrow coastal corridor constrain growth and increase exposure to flood and earthquake hazards."
  },
  {
    name: "Tokyo, Japan (Rank #10)",
    actualScore: 96,
    clues: [
      "This Japanese capital sprawls across the Kanto Plain beside Tokyo Bay.",
      "The Sumida and Tama rivers cross different parts of its metropolitan region.",
      "The Pacific coast here lies within a seismically active island arc.",
      "Lowlands near the bay contrast with uplands toward the west.",
      "A humid subtropical climate brings hot summers, rainy seasons, and typhoon risk."
    ],
    explanation: "Stability, healthcare, and education each score 100, while culture and environment (89) and infrastructure (93) are comparatively lower. Its coastal plain and active tectonic setting expose the region to earthquakes, storm surges, and river flooding."
  },
  {
    name: "Tehran, Iran (Rank #164)",
    actualScore: 45,
    clues: [
      "This inland capital spreads across a high basin on the southern slopes of the Alborz Mountains.",
      "The Caspian Sea lies beyond the mountain range to the north.",
      "The land generally descends from the northern foothills toward arid plains in the south.",
      "Seasonal streams descend from nearby mountains into the urban basin.",
      "A dry climate, elevation, and surrounding mountains contribute to temperature inversions."
    ],
    explanation: "Healthcare (63) and education (58) are stronger than stability (40), culture and environment (37), and infrastructure (39). The enclosed, arid basin and mountain-framed urban growth can worsen air quality and put pressure on water supplies."
  },
  {
    name: "Harare, Zimbabwe (Rank #165)",
    actualScore: 45,
    clues: [
      "This inland capital sits on the central Zimbabwean plateau at roughly 1,500 meters elevation.",
      "The surrounding landscape is part of the broad Highveld.",
      "Granite hills and rounded rocky outcrops punctuate parts of the regional terrain.",
      "Seasonal streams drain the plateau toward the Zambezi and Limpopo river systems.",
      "A subtropical highland climate brings a rainy summer and a cooler, drier winter."
    ],
    explanation: "Education (67) and culture and environment (57) are stronger than healthcare (33), infrastructure (36), and stability (40). Plateau water systems and pronounced wet-dry seasons make reliable services and drought resilience important geographic challenges."
  },
  {
    name: "Kyiv, Ukraine (Rank #166)",
    actualScore: 45,
    clues: [
      "This north-central European capital is built along both banks of the Dnipro River.",
      "The river widens into reservoirs upstream and divides the regional landscape.",
      "The surrounding terrain transitions between forest and forest-steppe zones.",
      "Glacially shaped plains and ravines add variation to the local topography.",
      "A humid continental climate brings cold winters and warm summers."
    ],
    explanation: "Education (75) and culture and environment (53) are the strongest listed categories, while infrastructure (27), stability (40), and healthcare (42) are challenges. The Dnipro corridor is a key geographic asset, but the river and seasonal climate require resilient transport and utilities."
  },
  {
    name: "Port Moresby, Papua New Guinea (Rank #167)",
    actualScore: 44,
    clues: [
      "This coastal capital lies on the Gulf of Papua along the southwestern shore of New Guinea.",
      "The Coral Sea borders the wider region to the southeast.",
      "Coastal hills rise behind a narrow, partly sheltered shoreline.",
      "The Owen Stanley Range lies inland to the east.",
      "A tropical savanna climate brings a marked wet season and a drier period."
    ],
    explanation: "Infrastructure (46), healthcare (42), and culture and environment (53) are stronger than stability (30), while education scores 58. Steep terrain, seasonal rainfall, and coastal exposure complicate connections between the shoreline settlement and inland communities."
  },
  {
    name: "Lagos, Nigeria (Rank #168)",
    actualScore: 44,
    clues: [
      "This southwestern Nigerian metropolis lies along the Gulf of Guinea.",
      "A chain of lagoons and creeks separates parts of the mainland from the Atlantic coast.",
      "The Niger Delta lies to the east along the same low-lying coastline.",
      "Much of the urban area is flat, with extensive neighborhoods on islands and reclaimed land.",
      "A tropical climate brings a rainy season and periodic intense downpours."
    ],
    explanation: "Infrastructure (54) and culture and environment (54) are stronger than stability (30), healthcare (38), and education (42). Low elevation, lagoon geography, and heavy seasonal rain make flooding and transportation across waterways persistent challenges."
  },
  {
    name: "Algiers, Algeria (Rank #169)",
    actualScore: 43,
    clues: [
      "This North African capital faces the Mediterranean Sea on a broad coastal bay.",
      "Its urban area climbs from the waterfront onto steep hills.",
      "The Tell Atlas mountain chain runs inland from the coast.",
      "A narrow coastal plain separates parts of the city from higher terrain.",
      "The Mediterranean climate brings hot, dry summers and milder, wetter winters."
    ],
    explanation: "Healthcare (54) and education (58) are stronger than culture and environment (45), stability (35), and infrastructure (30). Steep slopes and limited coastal flatland constrain expansion, while dry summers increase pressure on water resources."
  },
  {
    name: "Karachi, Pakistan (Rank #170)",
    actualScore: 43,
    clues: [
      "This southern Pakistani port lies on the Arabian Sea near the Indus River delta.",
      "The coastline includes sandy beaches, rocky headlands, and sheltered coves.",
      "The dry Indus Plain stretches inland to the northeast.",
      "Seasonal monsoon winds bring most of the region's limited rainfall.",
      "Hot temperatures and arid conditions dominate much of the year."
    ],
    explanation: "Education (75), healthcare (54), and infrastructure (52) are stronger than stability (20) and culture and environment (36). Rapid growth in an arid coastal region puts pressure on water supplies, drainage, and services during intense monsoon downpours."
  },
  {
    name: "Dhaka, Bangladesh (Rank #171)",
    actualScore: 42,
    clues: [
      "This capital sits on the low-lying Ganges-Brahmaputra-Meghna delta.",
      "The Buriganga River runs along the southern edge of its historic core.",
      "A dense network of distributaries and floodplains surrounds the metropolitan region.",
      "The Bay of Bengal lies downstream to the south.",
      "A monsoon climate brings intense seasonal rainfall and recurring flood risk."
    ],
    explanation: "Education (67) and stability (45) are stronger than healthcare (42), culture and environment (41), and infrastructure (27). Delta floodplains and monsoon rainfall create substantial drainage and flood-management challenges in a densely settled region."
  },
  {
    name: "Tripoli, Libya (Rank #172)",
    actualScore: 41,
    clues: [
      "This northwestern Libyan capital lies on the Mediterranean coast.",
      "A narrow coastal plain separates the sea from the arid interior.",
      "The Sahara begins south of the settled coastal belt.",
      "Seasonal wadis carry runoff from inland high ground toward the coast.",
      "The climate is dry, with hot summers and most rainfall in the cooler months."
    ],
    explanation: "Healthcare (50), education (58), and infrastructure (41) are stronger than stability (30) and culture and environment (38). Aridity and reliance on limited water sources make water security and heat management significant geographic challenges."
  },
  {
    name: "Damascus, Syria (Rank #173)",
    actualScore: 32,
    clues: [
      "This inland capital lies on a plateau near the foothills of the Anti-Lebanon Mountains.",
      "The Barada River descends from the mountains and historically fed a surrounding oasis.",
      "The city occupies an arid basin east of the mountain chain.",
      "The Mediterranean coast lies to the west beyond several ranges.",
      "Hot, dry summers and limited rainfall characterize the regional climate."
    ],
    explanation: "Culture and environment (41) is the strongest listed category, while stability (20), education (33), healthcare (33), and infrastructure (32) are major challenges. The mountain-fed oasis depends on scarce water, making drought and pressure on the Barada basin especially consequential."
  },
  {
    name: "Muscat, Oman (Rank #123)",
    actualScore: 68,
    clues: [
      "This coastal settlement stretches along the Gulf of Oman.",
      "The Hajar Mountains rise sharply just inland from the shore.",
      "Rocky headlands and small bays divide the coastal strip.",
      "The Arabian Sea lies to the southeast.",
      "A hot desert climate brings very low rainfall and intense summer heat."
    ],
    explanation: "The narrow coastal plain between the sea and mountains limits where development can spread. Water scarcity and extreme heat are major geographic challenges in this arid setting."
  },
  {
    name: "Kuwait City, Kuwait (Rank #105)",
    actualScore: 72,
    clues: [
      "This capital lies on the southern shore of the Persian Gulf.",
      "Kuwait Bay forms a broad inlet along the urban waterfront.",
      "The surrounding landscape is a flat, low-lying desert plain.",
      "Several offshore islands sit near the coast.",
      "A hyper-arid climate brings scorching summers and very little rain."
    ],
    explanation: "Its gulf coast provides a major maritime setting, but the flat desert terrain offers little natural freshwater. Extreme heat, dust, and coastal exposure are significant geographic challenges."
  },
  {
    name: "Amman, Jordan (Rank #143)",
    actualScore: 60,
    clues: [
      "This inland capital occupies a series of hills on the Jordan Plateau.",
      "The Jordan Valley and Dead Sea lie to the west.",
      "The surrounding highlands descend eastward toward arid desert.",
      "The city is far from the country's limited coastline on the Red Sea.",
      "A semi-arid climate brings hot, dry summers and cool, wetter winters."
    ],
    explanation: "The elevated plateau provides cooler conditions than the low desert, but the region has very limited water resources. Hilly terrain and rapid growth across ridges complicate urban connections."
  },
  {
    name: "Manama, Bahrain (Rank #116)",
    actualScore: 70,
    clues: [
      "This island capital sits in the Persian Gulf near the coast of eastern Arabia.",
      "Bahrain is an archipelago connected to the mainland by a long causeway.",
      "Low coastal plains and reclaimed shorelines characterize much of the main island.",
      "Shallow gulf waters and coral formations surround parts of the islands.",
      "A hot, arid climate brings high summer temperatures and scarce rainfall."
    ],
    explanation: "The island setting creates close access to the gulf but also limits land and freshwater. Coastal reclamation, heat, and vulnerability to sea-level rise are important geographic challenges."
  },
  {
    name: "Doha, Qatar (Rank #108)",
    actualScore: 71,
    clues: [
      "This coastal capital faces the Persian Gulf from the eastern side of the Qatar Peninsula.",
      "Its shoreline curves around a shallow bay.",
      "The surrounding peninsula is mostly flat limestone and desert.",
      "The nearest land borders lie to the south, across a broad arid interior.",
      "A hot desert climate brings intense summer heat and scarce natural freshwater."
    ],
    explanation: "The peninsula's flat terrain has enabled outward growth, while the gulf provides a prominent coastal edge. Aridity, heat, and dependence on desalinated water remain substantial geographic challenges."
  },
  {
    name: "Auckland, New Zealand (Rank #12)",
    actualScore: 95,
    clues: [
      "This northern New Zealand metropolis lies between two major harbors.",
      "The Tasman Sea is to the west and the Pacific Ocean is to the east.",
      "A field of dormant volcanic cones and craters punctuates the urban landscape.",
      "The Hauraki Gulf contains many islands offshore.",
      "A mild maritime climate brings frequent rainfall throughout the year."
    ],
    explanation: "Harbors, islands, and volcanic green spaces create a distinctive natural setting. The same geography brings earthquake and volcanic risks, while water-separated neighborhoods depend on a limited number of transport links."
  },
  {
    name: "Luxembourg, Luxembourg (Rank #15)",
    actualScore: 95,
    clues: [
      "This small landlocked country lies between Belgium, France, and Germany.",
      "Its capital is built across deep river valleys and a rocky plateau.",
      "The Alzette and Pétrusse rivers meet within the urban area.",
      "The northern region rises into the wooded Ardennes uplands.",
      "A temperate climate brings mild summers and cool, damp winters."
    ],
    explanation: "The river valleys and plateau give the capital a compact, scenic landscape. Steep terrain and cross-border commuting place pressure on transport corridors and developable land."
  },
  {
    name: "Budapest, Hungary (Rank #36)",
    actualScore: 91,
    clues: [
      "This capital straddles the Danube in the center of the Carpathian Basin.",
      "Hills rise on the western bank, while broad lowlands extend eastward.",
      "The Danube bends through the city and divides its historic halves.",
      "Thermal springs emerge along a major geological fault zone.",
      "A continental climate brings hot summers and cold winters."
    ],
    explanation: "The river, hills, and thermal springs give the region strong geographic character. Flood management along the Danube and the contrast between steep western terrain and flatter eastern districts shape urban planning."
  },
  {
    name: "Portland, US (Rank #48)",
    actualScore: 90,
    clues: [
      "This northwestern US city lies near the confluence of the Willamette and Columbia rivers.",
      "The Cascade Range rises to the east, with Mount Hood visible nearby.",
      "The Pacific coast lies west beyond the Coast Range.",
      "The surrounding Willamette Valley is framed by forested hills.",
      "A temperate oceanic climate brings wet winters and relatively dry summers."
    ],
    explanation: "Rivers, forested hills, and nearby mountains provide a strong natural setting and outdoor access. River flood risk, wildfire smoke, and growth within a constrained valley are notable geographic challenges."
  },
  {
    name: "Abu Dhabi, UAE (Rank #76)",
    actualScore: 81,
    clues: [
      "This capital occupies an island and adjoining mainland on the Persian Gulf.",
      "Shallow coastal waters and offshore islands shape the surrounding shoreline.",
      "The Rub' al Khali desert extends south of the urban region.",
      "Much of the inland landscape is flat sand and gravel desert.",
      "A hot desert climate brings intense heat and very limited rainfall."
    ],
    explanation: "The gulf coast and islands define the urban landscape, while the desert hinterland limits natural freshwater. Extreme heat, coastal exposure, and reliance on desalination are important geographic challenges."
  },
  {
    name: "Dubai, UAE (Rank #79)",
    actualScore: 80,
    clues: [
      "This coastal metropolis lies on the southeastern shore of the Persian Gulf.",
      "A natural creek divides parts of the historic urban area.",
      "The Hajar Mountains rise to the east beyond the coastal plain.",
      "The inland landscape transitions quickly from gravel plain to sand desert.",
      "A hot desert climate brings very high summer temperatures and scarce rain."
    ],
    explanation: "The coastal plain has enabled rapid expansion and access to gulf trade routes. Heat, water scarcity, and exposure of reclaimed coastal areas are persistent geographic challenges."
  },
  {
    name: "Saipan, US (Rank #87)",
    actualScore: 78,
    clues: [
      "This island lies in the western Pacific within the Northern Mariana Islands.",
      "The Philippine Sea surrounds its volcanic and uplifted limestone terrain.",
      "Steep coastal cliffs contrast with a narrower western coastal plain.",
      "A coral reef fringes parts of the island.",
      "A tropical marine climate brings warm temperatures, heavy rain, and typhoon risk."
    ],
    explanation: "Island scenery and surrounding reefs are defining geographic assets. Limited land and freshwater, along with typhoons and coastal hazards, create challenges for infrastructure and resilience."
  },
  {
    name: "San Juan, Puerto Rico (Rank #83)",
    actualScore: 79,
    clues: [
      "This Caribbean capital sits on the island's northern coast facing the Atlantic Ocean.",
      "A narrow islet and lagoons shelter parts of the harbor.",
      "The Cordillera Central rises across the island's interior to the south.",
      "Coral reefs and beaches line portions of the surrounding coast.",
      "A tropical climate brings warm weather, seasonal rainfall, and hurricane exposure."
    ],
    explanation: "The sheltered harbor and coastal setting connect the region to Atlantic and Caribbean routes. Hurricanes, coastal flooding, and steep terrain inland pose geographic risks to transport and utilities."
  },
  {
    name: "Athens, Greece (Rank #88)",
    actualScore: 78,
    clues: [
      "This capital lies in the Attica basin near the Aegean Sea.",
      "Mountains enclose much of the basin, including ranges to the north and west.",
      "The Saronic Gulf lies southwest, with a coastal port nearby.",
      "Low hills and dry scrubland interrupt the densely built plain.",
      "A Mediterranean climate brings hot, dry summers and mild, wetter winters."
    ],
    explanation: "The basin's historic coastal location is an advantage, but surrounding mountains constrain outward growth. Summer heat, drought, and wildfire risk affect the wider region."
  },
  {
    name: "Fuzhou, China (Rank #93)",
    actualScore: 75,
    clues: [
      "This southeastern Chinese city lies near the coast of the Taiwan Strait.",
      "The Min River runs through the region before reaching the East China Sea.",
      "Mountains and hills surround a low basin in the coastal province of Fujian.",
      "Numerous islands and inlets shape the nearby shoreline.",
      "A humid subtropical climate brings hot summers, heavy rain, and typhoon risk."
    ],
    explanation: "The river basin and coastal access support connections between inland and maritime regions. Mountainous terrain, seasonal flooding, and typhoons are important geographic challenges."
  },
  {
    name: "Lisbon, Portugal (Rank #54)",
    actualScore: 89,
    clues: [
      "This western European capital overlooks the Tagus estuary near the Atlantic Ocean.",
      "The river widens into a broad sheltered inlet before reaching the sea.",
      "The city spreads across a series of steep hills.",
      "The Iberian Peninsula's Atlantic coast lies directly to the west.",
      "A Mediterranean climate brings sunny, dry summers and mild, wetter winters."
    ],
    explanation: "The estuary and Atlantic position give the region a major maritime advantage and distinctive landscapes. Steep hills, occasional seismic risk, and coastal flood exposure shape infrastructure needs."
  },
  {
    name: "Wuxi, China (Rank #106)",
    actualScore: 72,
    clues: [
      "This eastern Chinese city lies beside Lake Tai in the Yangtze River Delta.",
      "The lower Yangtze flows north of the region toward the East China Sea.",
      "Canals, rivers, and lakes form a dense network across the surrounding plain.",
      "Low elevation characterizes much of the local landscape.",
      "A humid subtropical climate brings a rainy summer season."
    ],
    explanation: "The lake-and-canal network connects the region to the Yangtze Delta's waterways. Low-lying land and seasonal rain make water quality and flood management important geographic concerns."
  },
  {
    name: "Nanjing, China (Rank #98)",
    actualScore: 74,
    clues: [
      "This eastern Chinese city sits along the lower Yangtze River.",
      "The river cuts through the region on its route toward the East China Sea.",
      "Low hills and plains meet around the broad river valley.",
      "Lake districts and tributaries dot the surrounding landscape.",
      "A humid subtropical climate brings hot summers and a pronounced rainy season."
    ],
    explanation: "The Yangtze corridor provides a major geographic route through eastern China. Seasonal high water and humid summer conditions require ongoing flood control and riverfront planning."
  },
  {
    name: "Zhuhai, China (Rank #105)",
    actualScore: 72,
    clues: [
      "This southern Chinese coastal city faces the Pearl River estuary and the South China Sea.",
      "The estuary's many islands and channels shape its waterfront.",
      "The city lies west of the urban core of the Pearl River Delta.",
      "Low coastal plains transition to low hills farther inland.",
      "A subtropical monsoon climate brings heavy summer rain and typhoons."
    ],
    explanation: "The estuary provides extensive coastline and links to a major river delta. Low-lying terrain, storm surges, and typhoon rainfall create significant flood and coastal-resilience challenges."
  },
  {
    name: "Qingdao, China (Rank #114)",
    actualScore: 70,
    clues: [
      "This eastern Chinese port lies on the southern coast of the Shandong Peninsula.",
      "The Yellow Sea borders its bays and headlands.",
      "Low mountains rise close to parts of the urban coastline.",
      "Offshore islands and rocky promontories break up the shore.",
      "A temperate monsoon climate brings humid summers and cool winters."
    ],
    explanation: "The peninsula's deep-water coastline supports maritime connections, while nearby hills give the region varied terrain. Coastal storms and the limited flat land between hills and shore influence development."
  },
  {
    name: "New York, US (Rank #66)",
    actualScore: 87,
    clues: [
      "This northeastern US metropolis sits where the Hudson River meets the Atlantic tidal estuary.",
      "Long Island Sound and the East River separate several of its urban districts.",
      "A natural harbor opens toward the Atlantic Ocean.",
      "The Appalachian uplands lie inland to the west and north.",
      "A humid subtropical climate brings four seasons and occasional coastal storms."
    ],
    explanation: "The deep harbor and river network have made this region a major gateway, while its dense coastal geography supports extensive transit. Sea-level rise, storm surge, and aging waterfront infrastructure are major challenges."
  },
  {
    name: "Shenyang, China (Rank #84)",
    actualScore: 79,
    clues: [
      "This northeastern Chinese city lies on the Liao River plain.",
      "The Changbai Mountains rise far to the east, while open plains extend westward.",
      "The regional landscape is part of the southern Northeast China Plain.",
      "Several tributaries cross the surrounding agricultural lowlands.",
      "A continental monsoon climate brings cold, dry winters and warm summers."
    ],
    explanation: "The broad plain provides room for urban and agricultural development. Cold winters, seasonal water variation, and the distance between river systems make climate adaptation and water management important."
  },
  {
    name: "Dalian, China (Rank #101)",
    actualScore: 74,
    clues: [
      "This northeastern Chinese port occupies the southern tip of the Liaodong Peninsula.",
      "The Yellow Sea and Bohai Sea surround opposite sides of the peninsula.",
      "A rugged coastline includes bays, coves, and rocky headlands.",
      "Low hills run through much of the urban area.",
      "A temperate monsoon climate brings windy winters and humid summers."
    ],
    explanation: "The peninsula's natural harbors provide strong maritime access. Hilly terrain limits flat land for expansion, while coastal winds and storms affect port and transport infrastructure."
  },
  {
    name: "Xi'an, China (Rank #102)",
    actualScore: 73,
    clues: [
      "This northwestern Chinese city lies in the Wei River valley.",
      "The Qinling Mountains form a high southern boundary to the region.",
      "The Wei River joins the Yellow River farther east.",
      "The surrounding Guanzhong Plain is enclosed by mountains and loess uplands.",
      "A continental climate brings hot summers, cold winters, and variable rainfall."
    ],
    explanation: "The enclosed plain has supported settlement and agriculture for millennia. Water availability, seasonal extremes, and the mountain-framed basin constrain growth and increase environmental pressures."
  },
  {
    name: "Johannesburg, South Africa (Rank #108)",
    actualScore: 71,
    clues: [
      "This inland metropolis sits on the Highveld plateau in northeastern South Africa.",
      "It stands at high elevation on the Witwatersrand ridge.",
      "The Vaal and Limpopo river basins drain away from the surrounding uplands.",
      "The nearest coastline is several hundred kilometers away.",
      "A subtropical highland climate brings summer thunderstorms and dry winters."
    ],
    explanation: "The elevated plateau gives the region a mild climate compared with lower-lying areas. Its inland position and watershed divide make water supply, stormwater management, and long-distance connections important geographic concerns."
  },
  {
    name: "Rio de Janeiro, Brazil (Rank #108)",
    actualScore: 71,
    clues: [
      "This southeastern Brazilian city faces the Atlantic Ocean on Guanabara Bay.",
      "Granite peaks rise abruptly from the coastal plain.",
      "The Tijuca massif separates parts of the urban area from inland districts.",
      "Long beaches and lagoons line sections of the coast.",
      "A tropical coastal climate brings warm temperatures and heavy seasonal rain."
    ],
    explanation: "The bay, beaches, and steep forested peaks create a dramatic natural landscape. Intense rainfall on steep slopes increases landslide and flash-flood risk in densely settled areas."
  },
  {
    name: "Chongqing, China (Rank #113)",
    actualScore: 70,
    clues: [
      "This southwestern Chinese city stands where the Yangtze and Jialing rivers meet.",
      "The urban region spreads across steep hills and river valleys.",
      "The Three Gorges lie downstream along the Yangtze.",
      "The surrounding Sichuan Basin is bounded by mountain ranges.",
      "A humid subtropical climate brings hot summers, high humidity, and seasonal rain."
    ],
    explanation: "The two major rivers provide a strong geographic and transport setting, but steep slopes make urban construction and mobility difficult. Humidity, summer heat, and river flooding are persistent environmental challenges."
  },
  {
    name: "Guangzhou, China (Rank #104)",
    actualScore: 73,
    clues: [
      "This southern Chinese city lies on the Pearl River in Guangdong Province.",
      "The Pearl River Delta spreads southward through a network of estuaries and channels.",
      "The South China Sea lies beyond the delta.",
      "Low plains near the river transition to hills toward the north.",
      "A humid subtropical monsoon climate brings hot summers, heavy rain, and typhoons."
    ],
    explanation: "The river and delta connect the region to a broad network of inland waterways and coastal ports. Low elevation, dense development, and intense monsoon rainfall create ongoing flood and typhoon risks."
  }
];

// Illustrative gameplay estimates, not official city statistics.
const statsByCity = {
  "Copenhagen, Denmark": { aqi: 22, lifeExpectancy: 82.5, greenSpace: 35, costOfLiving: 30, hazards: 2 },
  "Vienna, Austria": { aqi: 28, lifeExpectancy: 82.0, greenSpace: 120, costOfLiving: 28, hazards: 1 },
  "Melbourne, Australia": { aqi: 28, lifeExpectancy: 83.0, greenSpace: 24, costOfLiving: 29, hazards: 5 },
  "Sydney, Australia": { aqi: 32, lifeExpectancy: 83.5, greenSpace: 40, costOfLiving: 33, hazards: 6 },
  "Zurich, Switzerland": { aqi: 24, lifeExpectancy: 84.0, greenSpace: 40, costOfLiving: 31, hazards: 2 },
  "Geneva, Switzerland": { aqi: 26, lifeExpectancy: 83.5, greenSpace: 35, costOfLiving: 34, hazards: 2 },
  "Osaka, Japan": { aqi: 35, lifeExpectancy: 84.0, greenSpace: 10, costOfLiving: 35, hazards: 4 },
  "Adelaide, Australia": { aqi: 24, lifeExpectancy: 83.0, greenSpace: 19, costOfLiving: 30, hazards: 5 },
  "Vancouver, Canada": { aqi: 25, lifeExpectancy: 82.0, greenSpace: 29, costOfLiving: 39, hazards: 4 },
  "Tokyo, Japan": { aqi: 32, lifeExpectancy: 84.0, greenSpace: 7, costOfLiving: 34, hazards: 5 },
  "Tehran, Iran": { aqi: 95, lifeExpectancy: 76.5, greenSpace: 8, costOfLiving: 45, hazards: 4 },
  "Harare, Zimbabwe": { aqi: 35, lifeExpectancy: 62.0, greenSpace: 12, costOfLiving: 38, hazards: 3 },
  "Kyiv, Ukraine": { aqi: 40, lifeExpectancy: 72.0, greenSpace: 16, costOfLiving: 40, hazards: 5 },
  "Port Moresby, Papua New Guinea": { aqi: 28, lifeExpectancy: 66.0, greenSpace: 8, costOfLiving: 50, hazards: 6 },
  "Lagos, Nigeria": { aqi: 90, lifeExpectancy: 55.0, greenSpace: 5, costOfLiving: 60, hazards: 8 },
  "Algiers, Algeria": { aqi: 55, lifeExpectancy: 77.0, greenSpace: 6, costOfLiving: 42, hazards: 4 },
  "Karachi, Pakistan": { aqi: 100, lifeExpectancy: 67.0, greenSpace: 5, costOfLiving: 55, hazards: 8 },
  "Dhaka, Bangladesh": { aqi: 110, lifeExpectancy: 74.0, greenSpace: 5, costOfLiving: 58, hazards: 8 },
  "Tripoli, Libya": { aqi: 60, lifeExpectancy: 74.0, greenSpace: 5, costOfLiving: 45, hazards: 5 },
  "Damascus, Syria": { aqi: 85, lifeExpectancy: 75.0, greenSpace: 4, costOfLiving: 50, hazards: 7 },
  "Muscat, Oman": { aqi: 55, lifeExpectancy: 79.0, greenSpace: 15, costOfLiving: 35, hazards: 4 },
  "Kuwait City, Kuwait": { aqi: 80, lifeExpectancy: 79.0, greenSpace: 12, costOfLiving: 35, hazards: 3 },
  "Amman, Jordan": { aqi: 55, lifeExpectancy: 75.0, greenSpace: 12, costOfLiving: 35, hazards: 3 },
  "Manama, Bahrain": { aqi: 70, lifeExpectancy: 79.0, greenSpace: 12, costOfLiving: 38, hazards: 3 },
  "Doha, Qatar": { aqi: 75, lifeExpectancy: 80.0, greenSpace: 14, costOfLiving: 35, hazards: 3 },
  "Auckland, New Zealand": { aqi: 20, lifeExpectancy: 82.0, greenSpace: 44, costOfLiving: 31, hazards: 4 },
  "Luxembourg, Luxembourg": { aqi: 25, lifeExpectancy: 82.5, greenSpace: 80, costOfLiving: 27, hazards: 1 },
  "Budapest, Hungary": { aqi: 35, lifeExpectancy: 76.0, greenSpace: 25, costOfLiving: 33, hazards: 2 },
  "Portland, US": { aqi: 30, lifeExpectancy: 79.0, greenSpace: 40, costOfLiving: 35, hazards: 3 },
  "Abu Dhabi, UAE": { aqi: 65, lifeExpectancy: 78.0, greenSpace: 15, costOfLiving: 32, hazards: 4 },
  "Dubai, UAE": { aqi: 80, lifeExpectancy: 79.0, greenSpace: 13, costOfLiving: 40, hazards: 4 },
  "Saipan, US": { aqi: 20, lifeExpectancy: 76.0, greenSpace: 55, costOfLiving: 35, hazards: 6 },
  "San Juan, Puerto Rico": { aqi: 35, lifeExpectancy: 80.0, greenSpace: 25, costOfLiving: 36, hazards: 7 },
  "Athens, Greece": { aqi: 45, lifeExpectancy: 81.0, greenSpace: 20, costOfLiving: 34, hazards: 4 },
  "Fuzhou, China": { aqi: 40, lifeExpectancy: 80.0, greenSpace: 18, costOfLiving: 35, hazards: 4 },
  "Lisbon, Portugal": { aqi: 25, lifeExpectancy: 82.0, greenSpace: 35, costOfLiving: 32, hazards: 3 },
  "Wuxi, China": { aqi: 60, lifeExpectancy: 78.0, greenSpace: 25, costOfLiving: 35, hazards: 4 },
  "Nanjing, China": { aqi: 55, lifeExpectancy: 79.0, greenSpace: 22, costOfLiving: 36, hazards: 4 },
  "Zhuhai, China": { aqi: 35, lifeExpectancy: 80.0, greenSpace: 40, costOfLiving: 35, hazards: 4 },
  "Qingdao, China": { aqi: 45, lifeExpectancy: 79.0, greenSpace: 30, costOfLiving: 34, hazards: 4 },
  "New York, US": { aqi: 45, lifeExpectancy: 82.0, greenSpace: 25, costOfLiving: 48, hazards: 3 },
  "Shenyang, China": { aqi: 65, lifeExpectancy: 75.0, greenSpace: 15, costOfLiving: 30, hazards: 5 },
  "Dalian, China": { aqi: 45, lifeExpectancy: 78.0, greenSpace: 30, costOfLiving: 32, hazards: 4 },
  "Xi'an, China": { aqi: 75, lifeExpectancy: 77.0, greenSpace: 13, costOfLiving: 35, hazards: 4 },
  "Johannesburg, South Africa": { aqi: 55, lifeExpectancy: 66.0, greenSpace: 11, costOfLiving: 45, hazards: 5 },
  "Rio de Janeiro, Brazil": { aqi: 35, lifeExpectancy: 76.0, greenSpace: 50, costOfLiving: 35, hazards: 5 },
  "Chongqing, China": { aqi: 80, lifeExpectancy: 77.0, greenSpace: 8, costOfLiving: 35, hazards: 4 },
  "Guangzhou, China": { aqi: 55, lifeExpectancy: 80.0, greenSpace: 12, costOfLiving: 40, hazards: 5 }
};

locationsData.forEach(place => {
  const cityName = place.name.replace(/\s+\(Rank #\d+\)$/, "");
  place.stats = statsByCity[cityName];
  if (!place.stats) {
    throw new Error(`Missing illustrative statistics: ${cityName}`);
  }
});
