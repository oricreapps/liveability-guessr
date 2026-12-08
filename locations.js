const locationsData = [
  {
    continent: "Europe",
    country: "Switzerland",
    actualScore: 98,
    stats: {
      aqi: "9 AQI (Good)",
      lifeExpectancy: "84.1 yrs",
      greenSpace: "90 m² / person",
      costOfLiving: "27% of income",
      hazards: "0 major events (10 yrs)"
    },
    explanation: "A temperate coastal setting supports exceptionally clean air, while high life expectancy, extensive green space, manageable housing costs, and no recent major hazards align with a top-tier score."
  },
  {
    continent: "Europe",
    country: "Norway",
    actualScore: 95,
    stats: {
      aqi: "19 AQI (Good)",
      lifeExpectancy: "83.4 yrs",
      greenSpace: "52 m² / person",
      costOfLiving: "32% of income",
      hazards: "0 major events (10 yrs)"
    },
    explanation: "A compact river-valley environment helps preserve clean air and accessible parks; long life expectancy, moderate rent pressure, and low hazard exposure combine for an excellent score."
  },
  {
    continent: "Europe",
    country: "Denmark",
    actualScore: 91,
    stats: {
      aqi: "26 AQI (Good)",
      lifeExpectancy: "82.8 yrs",
      greenSpace: "46 m² / person",
      costOfLiving: "34% of income",
      hazards: "1 major event (10 yrs)"
    },
    explanation: "A mild inland climate and connected green corridors support good air quality and healthy longevity, while balanced housing costs and infrequent hazards keep overall liveability high."
  },
  {
    continent: "Europe",
    country: "Sweden",
    actualScore: 88,
    stats: {
      aqi: "34 AQI (Good)",
      lifeExpectancy: "81.9 yrs",
      greenSpace: "38 m² / person",
      costOfLiving: "36% of income",
      hazards: "1 major event (10 yrs)"
    },
    explanation: "A well-ventilated upland setting and nearby public green space support health, while relatively high longevity and limited hazard exposure offset somewhat greater housing costs."
  },
  {
    continent: "Europe",
    country: "Finland",
    actualScore: 86,
    stats: {
      aqi: "42 AQI (Good)",
      lifeExpectancy: "81.2 yrs",
      greenSpace: "32 m² / person",
      costOfLiving: "38% of income",
      hazards: "2 major events (10 yrs)"
    },
    explanation: "A temperate basin provides useful open space and generally good air, but rising housing costs and occasional weather hazards temper the benefits of solid life expectancy."
  },
  {
    continent: "Europe",
    country: "Netherlands",
    actualScore: 81,
    stats: {
      aqi: "48 AQI (Good)",
      lifeExpectancy: "80.1 yrs",
      greenSpace: "29 m² / person",
      costOfLiving: "40% of income",
      hazards: "2 major events (10 yrs)"
    },
    explanation: "A mixed urban and wooded landscape supports reasonable air quality and recreation, while moderate longevity, rent pressure, and periodic river or weather events place the profile in the middle tier."
  },
  {
    continent: "Europe",
    country: "Austria",
    actualScore: 70,
    stats: {
      aqi: "68 AQI (Moderate)",
      lifeExpectancy: "77.8 yrs",
      greenSpace: "20 m² / person",
      costOfLiving: "46% of income",
      hazards: "4 major events (10 yrs)"
    },
    explanation: "A dense valley setting limits clean-air circulation and accessible green space; lower longevity, high rent pressure, and several recent hazards reduce the overall score."
  },
  {
    continent: "Europe",
    country: "Germany",
    actualScore: 67,
    stats: {
      aqi: "84 AQI (Moderate)",
      lifeExpectancy: "75.9 yrs",
      greenSpace: "15 m² / person",
      costOfLiving: "49% of income",
      hazards: "5 major events (10 yrs)"
    },
    explanation: "A crowded lowland corridor faces persistent air-quality and park-access challenges, while lower life expectancy, costly housing, and repeated hazard disruption place the profile near the higher-challenge range."
  },
  {
    continent: "Europe",
    country: "France",
    actualScore: 59,
    stats: {
      aqi: "108 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "73.2 yrs",
      greenSpace: "11 m² / person",
      costOfLiving: "53% of income",
      hazards: "7 major events (10 yrs)"
    },
    explanation: "A pollution-trapping basin and limited public green space affect daily health, while lower longevity, heavy rent pressure, and frequent disruptions correspond with a low score."
  },
  {
    continent: "Europe",
    country: "United Kingdom",
    actualScore: 46,
    stats: {
      aqi: "142 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "69.8 yrs",
      greenSpace: "7 m² / person",
      costOfLiving: "59% of income",
      hazards: "9 major events (10 yrs)"
    },
    explanation: "A constrained industrial basin has poor air circulation and little accessible green space; low life expectancy, severe housing pressure, and repeated hazards contribute to a high-challenge score."
  },
  {
    continent: "Oceania",
    country: "Australia",
    actualScore: 97,
    stats: {
      aqi: "12 AQI (Good)",
      lifeExpectancy: "84.0 yrs",
      greenSpace: "88 m² / person",
      costOfLiving: "29% of income",
      hazards: "0 major events (10 yrs)"
    },
    explanation: "A breezy island environment helps sustain clean air and abundant natural space, while high life expectancy, affordable housing, and very low recent hazard exposure support a near-perfect score."
  },
  {
    continent: "Oceania",
    country: "New Zealand",
    actualScore: 94,
    stats: {
      aqi: "21 AQI (Good)",
      lifeExpectancy: "83.6 yrs",
      greenSpace: "64 m² / person",
      costOfLiving: "31% of income",
      hazards: "1 major event (10 yrs)"
    },
    explanation: "A temperate coastal landscape offers clean air and extensive recreation space; strong longevity and manageable rent costs are balanced by only occasional exposure to major hazards."
  },
  {
    continent: "Oceania",
    country: "Fiji",
    actualScore: 89,
    stats: {
      aqi: "32 AQI (Good)",
      lifeExpectancy: "82.7 yrs",
      greenSpace: "48 m² / person",
      costOfLiving: "35% of income",
      hazards: "1 major event (10 yrs)"
    },
    explanation: "Open coastal terrain and nearby reserves support good air quality and daily access to nature, while high life expectancy and infrequent hazards sustain a strong score despite moderate housing costs."
  },
  {
    continent: "Oceania",
    country: "Palau",
    actualScore: 87,
    stats: {
      aqi: "39 AQI (Good)",
      lifeExpectancy: "81.8 yrs",
      greenSpace: "40 m² / person",
      costOfLiving: "37% of income",
      hazards: "2 major events (10 yrs)"
    },
    explanation: "A maritime climate and broad green corridors support health and air quality, while moderate rent pressure and a small number of recent coastal hazards keep the score just below the top tier."
  },
  {
    continent: "Oceania",
    country: "Samoa",
    actualScore: 83,
    stats: {
      aqi: "47 AQI (Good)",
      lifeExpectancy: "80.4 yrs",
      greenSpace: "34 m² / person",
      costOfLiving: "39% of income",
      hazards: "2 major events (10 yrs)"
    },
    explanation: "A compact coastal plain provides useful parks and generally clean air, while healthy longevity is moderated by higher housing costs and periodic storm exposure."
  },
  {
    continent: "Oceania",
    country: "Tonga",
    actualScore: 78,
    stats: {
      aqi: "56 AQI (Moderate)",
      lifeExpectancy: "79.1 yrs",
      greenSpace: "29 m² / person",
      costOfLiving: "42% of income",
      hazards: "3 major events (10 yrs)"
    },
    explanation: "A growing shoreline settlement retains reasonable green space, but moderate air quality, rising rent costs, and recurring coastal weather hazards lower the otherwise fair health outlook."
  },
  {
    continent: "Oceania",
    country: "Vanuatu",
    actualScore: 71,
    stats: {
      aqi: "72 AQI (Moderate)",
      lifeExpectancy: "77.4 yrs",
      greenSpace: "23 m² / person",
      costOfLiving: "46% of income",
      hazards: "4 major events (10 yrs)"
    },
    explanation: "A low-lying coastal corridor faces worsening air quality and limited room for parks; shorter life expectancy, costly housing, and repeated storm disruption pull the score into the middle tier."
  },
  {
    continent: "Oceania",
    country: "Solomon Islands",
    actualScore: 66,
    stats: {
      aqi: "86 AQI (Moderate)",
      lifeExpectancy: "75.8 yrs",
      greenSpace: "16 m² / person",
      costOfLiving: "49% of income",
      hazards: "5 major events (10 yrs)"
    },
    explanation: "A confined urban basin and expanding roads contribute to moderate pollution and limited green space, while housing costs and regular severe-weather impacts weigh on health and resilience."
  },
  {
    continent: "Oceania",
    country: "Papua New Guinea",
    actualScore: 54,
    stats: {
      aqi: "115 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "72.1 yrs",
      greenSpace: "10 m² / person",
      costOfLiving: "54% of income",
      hazards: "7 major events (10 yrs)"
    },
    explanation: "A dense valley settlement traps pollution and leaves little public green space; lower longevity, strained housing affordability, and frequent flooding or storm impacts explain the challenging score."
  },
  {
    continent: "Oceania",
    country: "Kiribati",
    actualScore: 45,
    stats: {
      aqi: "148 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "69.4 yrs",
      greenSpace: "6 m² / person",
      costOfLiving: "61% of income",
      hazards: "9 major events (10 yrs)"
    },
    explanation: "A flood-prone coastal basin combines unhealthy air and scarce green space with low life expectancy, severe housing pressure, and frequent major hazards, producing a high-challenge score."
  },
  {
    continent: "North America",
    country: "Canada",
    actualScore: 96,
    stats: {
      aqi: "15 AQI (Good)",
      lifeExpectancy: "83.8 yrs",
      greenSpace: "76 m² / person",
      costOfLiving: "30% of income",
      hazards: "0 major events (10 yrs)"
    },
    explanation: "A well-ventilated coastal setting and extensive park network support clean air and active living; high longevity, manageable rent, and negligible recent hazard exposure align with an excellent score."
  },
  {
    continent: "North America",
    country: "United States",
    actualScore: 92,
    stats: {
      aqi: "24 AQI (Good)",
      lifeExpectancy: "82.9 yrs",
      greenSpace: "59 m² / person",
      costOfLiving: "33% of income",
      hazards: "1 major event (10 yrs)"
    },
    explanation: "A temperate lakeside landscape supports good air quality and abundant outdoor access, while strong life expectancy and moderate housing costs outweigh infrequent regional hazards."
  },
  {
    continent: "North America",
    country: "Mexico",
    actualScore: 88,
    stats: {
      aqi: "34 AQI (Good)",
      lifeExpectancy: "81.7 yrs",
      greenSpace: "43 m² / person",
      costOfLiving: "36% of income",
      hazards: "1 major event (10 yrs)"
    },
    explanation: "A broad river plain and connected parks provide a healthy environment, with good longevity and balanced rent costs; occasional severe weather keeps the profile just below the top range."
  },
  {
    continent: "North America",
    country: "Costa Rica",
    actualScore: 85,
    stats: {
      aqi: "43 AQI (Good)",
      lifeExpectancy: "80.8 yrs",
      greenSpace: "37 m² / person",
      costOfLiving: "39% of income",
      hazards: "2 major events (10 yrs)"
    },
    explanation: "A forested edge and reliable park access help maintain good air and health, while elevated housing costs and occasional winter or storm hazards limit the overall score."
  },
  {
    continent: "North America",
    country: "Panama",
    actualScore: 80,
    stats: {
      aqi: "51 AQI (Moderate)",
      lifeExpectancy: "79.5 yrs",
      greenSpace: "31 m² / person",
      costOfLiving: "42% of income",
      hazards: "3 major events (10 yrs)"
    },
    explanation: "A sprawling inland plain offers moderate green space, but traffic-related pollution, higher rent burdens, and several disruptive weather events reduce the benefits of reasonable longevity."
  },
  {
    continent: "North America",
    country: "Cuba",
    actualScore: 68,
    stats: {
      aqi: "74 AQI (Moderate)",
      lifeExpectancy: "77.1 yrs",
      greenSpace: "21 m² / person",
      costOfLiving: "47% of income",
      hazards: "4 major events (10 yrs)"
    },
    explanation: "A dense basin with limited park access faces moderate air pollution, while lower longevity, rent pressure, and recurring heat or flood events place the profile at the edge of the middle tier."
  },
  {
    continent: "North America",
    country: "Jamaica",
    actualScore: 65,
    stats: {
      aqi: "83 AQI (Moderate)",
      lifeExpectancy: "75.6 yrs",
      greenSpace: "17 m² / person",
      costOfLiving: "49% of income",
      hazards: "5 major events (10 yrs)"
    },
    explanation: "A low-lying urban area has limited green space and persistent air-quality concerns; housing costs, reduced longevity, and repeated flood or storm exposure contribute to a challenging score."
  },
  {
    continent: "North America",
    country: "Belize",
    actualScore: 58,
    stats: {
      aqi: "101 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "73.8 yrs",
      greenSpace: "13 m² / person",
      costOfLiving: "53% of income",
      hazards: "6 major events (10 yrs)"
    },
    explanation: "A pollution-trapping valley and scarce public green space undermine health, while high rent burdens and repeated wildfire-smoke or extreme-weather events lower resilience."
  },
  {
    continent: "North America",
    country: "Guatemala",
    actualScore: 51,
    stats: {
      aqi: "126 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "71.2 yrs",
      greenSpace: "9 m² / person",
      costOfLiving: "57% of income",
      hazards: "8 major events (10 yrs)"
    },
    explanation: "A compact, industrialized basin faces unhealthy air and limited green space; low life expectancy, severe housing pressure, and frequent hazards combine to produce a high-challenge score."
  },
  {
    continent: "North America",
    country: "Honduras",
    actualScore: 47,
    stats: {
      aqi: "145 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "69.7 yrs",
      greenSpace: "7 m² / person",
      costOfLiving: "60% of income",
      hazards: "9 major events (10 yrs)"
    },
    explanation: "A constrained urban basin combines poor air quality and little accessible green space with low longevity, severe rent pressure, and frequent major hazards, matching the lowest score band."
  },
  {
    continent: "Asia",
    country: "Japan",
    actualScore: 96,
    stats: {
      aqi: "12 AQI (Good)",
      lifeExpectancy: "84.6 yrs",
      greenSpace: "58 m² / person",
      costOfLiving: "29% of income",
      hazards: "0 major events (10 yrs)"
    },
    explanation: "A coastal breeze and connected parks support exceptionally clean air and outdoor access; very high life expectancy, moderate rent, and negligible hazard exposure align with a top-tier score."
  },
  {
    continent: "Asia",
    country: "Singapore",
    actualScore: 94,
    stats: {
      aqi: "18 AQI (Good)",
      lifeExpectancy: "83.8 yrs",
      greenSpace: "46 m² / person",
      costOfLiving: "31% of income",
      hazards: "0 major events (10 yrs)"
    },
    explanation: "A temperate river plain offers good air and abundant green corridors, while long life expectancy, manageable housing costs, and no recent major hazards contribute to excellent liveability."
  },
  {
    continent: "Asia",
    country: "South Korea",
    actualScore: 92,
    stats: {
      aqi: "22 AQI (Good)",
      lifeExpectancy: "83.2 yrs",
      greenSpace: "44 m² / person",
      costOfLiving: "32% of income",
      hazards: "1 major event (10 yrs)"
    },
    explanation: "A well-ventilated upland setting and broad park network help maintain clean air and active living; high longevity and modest rent pressure outweigh limited recent hazard exposure."
  },
  {
    continent: "Asia",
    country: "Taiwan",
    actualScore: 90,
    stats: {
      aqi: "28 AQI (Good)",
      lifeExpectancy: "82.7 yrs",
      greenSpace: "39 m² / person",
      costOfLiving: "33% of income",
      hazards: "1 major event (10 yrs)"
    },
    explanation: "A coastal plain with nearby hills supports relatively clean air and accessible open space, while strong life expectancy, balanced rents, and infrequent hazards sustain a high score."
  },
  {
    continent: "Asia",
    country: "Israel",
    actualScore: 88,
    stats: {
      aqi: "33 AQI (Good)",
      lifeExpectancy: "82.1 yrs",
      greenSpace: "35 m² / person",
      costOfLiving: "34% of income",
      hazards: "1 major event (10 yrs)"
    },
    explanation: "A broad river corridor and urban greenways support good air quality and recreation; high longevity and controlled housing costs are balanced by occasional seasonal hazards."
  },
  {
    continent: "Asia",
    country: "United Arab Emirates",
    actualScore: 86,
    stats: {
      aqi: "37 AQI (Good)",
      lifeExpectancy: "81.7 yrs",
      greenSpace: "32 m² / person",
      costOfLiving: "35% of income",
      hazards: "1 major event (10 yrs)"
    },
    explanation: "A coastal setting and connected green space help protect health, with good life expectancy and manageable rents; periodic storms keep the profile just below the highest tier."
  },
  {
    continent: "Asia",
    country: "Malaysia",
    actualScore: 84,
    stats: {
      aqi: "42 AQI (Good)",
      lifeExpectancy: "81.3 yrs",
      greenSpace: "36 m² / person",
      costOfLiving: "36% of income",
      hazards: "2 major events (10 yrs)"
    },
    explanation: "Nearby wooded slopes and a clean-air corridor provide useful environmental benefits, while strong longevity and moderate costs offset occasional flooding and storm exposure."
  },
  {
    continent: "Asia",
    country: "Thailand",
    actualScore: 82,
    stats: {
      aqi: "46 AQI (Good)",
      lifeExpectancy: "80.8 yrs",
      greenSpace: "31 m² / person",
      costOfLiving: "37% of income",
      hazards: "2 major events (10 yrs)"
    },
    explanation: "A temperate basin retains good air and a fair supply of parks, while healthy longevity is balanced by rising housing costs and periodic extreme-weather hazards."
  },
  {
    continent: "Asia",
    country: "China",
    actualScore: 81,
    stats: {
      aqi: "49 AQI (Good)",
      lifeExpectancy: "80.4 yrs",
      greenSpace: "28 m² / person",
      costOfLiving: "37% of income",
      hazards: "2 major events (10 yrs)"
    },
    explanation: "Coastal airflow and neighborhood parks support good health outcomes, although dense development raises rent pressure and leaves some exposure to seasonal storms."
  },
  {
    continent: "Asia",
    country: "Vietnam",
    actualScore: 80,
    stats: {
      aqi: "50 AQI (Good)",
      lifeExpectancy: "80.2 yrs",
      greenSpace: "27 m² / person",
      costOfLiving: "38% of income",
      hazards: "2 major events (10 yrs)"
    },
    explanation: "A riverfront setting provides green connections and generally clean air, while solid longevity and moderate costs are tempered by density and recurring seasonal hazards."
  },
  {
    continent: "Asia",
    country: "Indonesia",
    actualScore: 79,
    stats: {
      aqi: "57 AQI (Moderate)",
      lifeExpectancy: "79.8 yrs",
      greenSpace: "25 m² / person",
      costOfLiving: "40% of income",
      hazards: "3 major events (10 yrs)"
    },
    explanation: "A fast-growing coastal plain retains moderate park access, but worsening air, rising rent, and repeated storms reduce the benefit of relatively strong longevity."
  },
  {
    continent: "Asia",
    country: "Philippines",
    actualScore: 76,
    stats: {
      aqi: "63 AQI (Moderate)",
      lifeExpectancy: "78.6 yrs",
      greenSpace: "22 m² / person",
      costOfLiving: "42% of income",
      hazards: "3 major events (10 yrs)"
    },
    explanation: "A dense valley corridor limits clean-air circulation and space for parks; moderate life expectancy, higher housing costs, and periodic flooding place the profile in the middle tier."
  },
  {
    continent: "Asia",
    country: "India",
    actualScore: 54,
    stats: {
      aqi: "112 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "73.1 yrs",
      greenSpace: "11 m² / person",
      costOfLiving: "53% of income",
      hazards: "7 major events (10 yrs)"
    },
    explanation: "A low-lying industrial basin traps pollution and has limited green space; lower life expectancy, severe rent pressure, and repeated floods or heat events explain the challenging score."
  },
  {
    continent: "Asia",
    country: "Bangladesh",
    actualScore: 50,
    stats: {
      aqi: "128 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "71.5 yrs",
      greenSpace: "9 m² / person",
      costOfLiving: "57% of income",
      hazards: "8 major events (10 yrs)"
    },
    explanation: "A crowded delta plain combines poor air quality and scarce public green space with lower longevity, high housing costs, and frequent flood disruption."
  },
  {
    continent: "South America",
    country: "Uruguay",
    actualScore: 78,
    stats: {
      aqi: "48 AQI (Good)",
      lifeExpectancy: "79.8 yrs",
      greenSpace: "38 m² / person",
      costOfLiving: "36% of income",
      hazards: "2 major events (10 yrs)"
    },
    explanation: "A coastal foothill setting and accessible parks support clean air and healthy longevity, while moderate housing costs are balanced by occasional slope and storm hazards."
  },
  {
    continent: "South America",
    country: "Chile",
    actualScore: 74,
    stats: {
      aqi: "56 AQI (Moderate)",
      lifeExpectancy: "78.2 yrs",
      greenSpace: "29 m² / person",
      costOfLiving: "39% of income",
      hazards: "3 major events (10 yrs)"
    },
    explanation: "A broad coastal plain offers some green space, but traffic pollution, rising rent burdens, and periodic flooding reduce the benefits of reasonable life expectancy."
  },
  {
    continent: "South America",
    country: "Argentina",
    actualScore: 70,
    stats: {
      aqi: "68 AQI (Moderate)",
      lifeExpectancy: "76.8 yrs",
      greenSpace: "22 m² / person",
      costOfLiving: "43% of income",
      hazards: "4 major events (10 yrs)"
    },
    explanation: "A dense river basin limits parks and clean-air circulation, while higher housing costs and several flood or heat events weigh on health and resilience."
  },
  {
    continent: "South America",
    country: "Brazil",
    actualScore: 65,
    stats: {
      aqi: "77 AQI (Moderate)",
      lifeExpectancy: "75.4 yrs",
      greenSpace: "18 m² / person",
      costOfLiving: "47% of income",
      hazards: "5 major events (10 yrs)"
    },
    explanation: "An inland basin with expanding roads faces moderate pollution and limited park access; lower longevity, expensive housing, and repeated seasonal disruptions lower the score."
  },
  {
    continent: "South America",
    country: "Colombia",
    actualScore: 52,
    stats: {
      aqi: "108 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "72.8 yrs",
      greenSpace: "12 m² / person",
      costOfLiving: "52% of income",
      hazards: "7 major events (10 yrs)"
    },
    explanation: "A steep-sided valley traps unhealthy air and restricts green space, while low longevity, high rent burdens, and frequent landslides or intense rainfall create a high-challenge profile."
  },
  {
    continent: "South America",
    country: "Ecuador",
    actualScore: 48,
    stats: {
      aqi: "121 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "71.1 yrs",
      greenSpace: "10 m² / person",
      costOfLiving: "55% of income",
      hazards: "8 major events (10 yrs)"
    },
    explanation: "A crowded upland basin has poor air circulation and too little accessible green space; lower life expectancy, costly rents, and repeated seismic or weather hazards reduce liveability."
  },
  {
    continent: "South America",
    country: "Peru",
    actualScore: 44,
    stats: {
      aqi: "136 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "69.4 yrs",
      greenSpace: "8 m² / person",
      costOfLiving: "58% of income",
      hazards: "9 major events (10 yrs)"
    },
    explanation: "An arid urban basin combines unhealthy air and scarce parks with low longevity and severe housing pressure; recurring drought, heat, and seismic hazards contribute to a very low score."
  },
  {
    continent: "South America",
    country: "Bolivia",
    actualScore: 39,
    stats: {
      aqi: "151 AQI (Unhealthy)",
      lifeExpectancy: "66.8 yrs",
      greenSpace: "6 m² / person",
      costOfLiving: "62% of income",
      hazards: "10 major events (10 yrs)"
    },
    explanation: "A low-lying floodplain faces unhealthy air and extremely limited green space, compounded by low life expectancy, unaffordable rents, and frequent severe-weather impacts."
  },
  {
    continent: "Africa",
    country: "Mauritius",
    actualScore: 77,
    stats: {
      aqi: "52 AQI (Moderate)",
      lifeExpectancy: "77.9 yrs",
      greenSpace: "32 m² / person",
      costOfLiving: "37% of income",
      hazards: "3 major events (10 yrs)"
    },
    explanation: "An elevated landscape and broad open spaces support reasonable air quality and recreation, while moderate rent costs and improving longevity are balanced by seasonal drought and storm risks."
  },
  {
    continent: "Africa",
    country: "Seychelles",
    actualScore: 72,
    stats: {
      aqi: "61 AQI (Moderate)",
      lifeExpectancy: "76.3 yrs",
      greenSpace: "26 m² / person",
      costOfLiving: "41% of income",
      hazards: "4 major events (10 yrs)"
    },
    explanation: "A plateau edge offers access to natural open space, but moderate pollution, housing costs, and periodic water stress or flooding limit the gains from fairly strong life expectancy."
  },
  {
    continent: "Africa",
    country: "South Africa",
    actualScore: 68,
    stats: {
      aqi: "73 AQI (Moderate)",
      lifeExpectancy: "74.8 yrs",
      greenSpace: "20 m² / person",
      costOfLiving: "45% of income",
      hazards: "5 major events (10 yrs)"
    },
    explanation: "A fast-growing lowland settlement has moderate air quality and uneven park access; lower longevity, rent pressure, and recurring heat or flood events place it at the lower edge of the middle tier."
  },
  {
    continent: "Africa",
    country: "Botswana",
    actualScore: 60,
    stats: {
      aqi: "91 AQI (Moderate)",
      lifeExpectancy: "72.6 yrs",
      greenSpace: "15 m² / person",
      costOfLiving: "49% of income",
      hazards: "6 major events (10 yrs)"
    },
    explanation: "A sprawling coastal plain faces worsening air and limited public green space, while housing burdens, shorter life expectancy, and recurring flooding reduce overall resilience."
  },
  {
    continent: "Africa",
    country: "Morocco",
    actualScore: 53,
    stats: {
      aqi: "109 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "70.8 yrs",
      greenSpace: "11 m² / person",
      costOfLiving: "53% of income",
      hazards: "7 major events (10 yrs)"
    },
    explanation: "A dry basin and heavy traffic contribute to unhealthy air and limited greenery; lower longevity, costly housing, and repeated heat or water-stress events make conditions challenging."
  },
  {
    continent: "Africa",
    country: "Ghana",
    actualScore: 47,
    stats: {
      aqi: "123 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "68.9 yrs",
      greenSpace: "9 m² / person",
      costOfLiving: "57% of income",
      hazards: "8 major events (10 yrs)"
    },
    explanation: "A dense inland corridor combines poor air quality and little green space with lower life expectancy, severe rent pressure, and frequent flooding or drought impacts."
  },
  {
    continent: "Africa",
    country: "Kenya",
    actualScore: 42,
    stats: {
      aqi: "139 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "66.4 yrs",
      greenSpace: "7 m² / person",
      costOfLiving: "60% of income",
      hazards: "9 major events (10 yrs)"
    },
    explanation: "A low-lying delta and crowded neighborhoods face unhealthy air and scarce parks; lower longevity, expensive housing, and repeated flood and heat hazards drive the score down."
  },
  {
    continent: "Africa",
    country: "Nigeria",
    actualScore: 36,
    stats: {
      aqi: "158 AQI (Unhealthy)",
      lifeExpectancy: "63.7 yrs",
      greenSpace: "5 m² / person",
      costOfLiving: "64% of income",
      hazards: "10 major events (10 yrs)"
    },
    explanation: "A dry, densely built basin combines unhealthy air and minimal green space with low life expectancy, severe housing costs, and frequent water and heat emergencies."
  },
  {
    continent: "Europe",
    country: "Ireland",
    actualScore: 93,
    stats: {
      aqi: "23 AQI (Good)",
      lifeExpectancy: "82.6 yrs",
      greenSpace: "54 m² / person",
      costOfLiving: "31% of income",
      hazards: "1 major event (10 yrs)"
    },
    explanation: "An open coastal landscape combines clean air, generous public green space, strong longevity, manageable rents, and minimal hazard exposure for a high liveability score."
  },
  {
    continent: "Oceania",
    country: "Micronesia",
    actualScore: 73,
    stats: {
      aqi: "65 AQI (Moderate)",
      lifeExpectancy: "78.1 yrs",
      greenSpace: "24 m² / person",
      costOfLiving: "44% of income",
      hazards: "4 major events (10 yrs)"
    },
    explanation: "A growing island settlement retains moderate park access and solid life expectancy, but traffic pollution, rising housing costs, and recurring coastal hazards temper its score."
  },
  {
    continent: "North America",
    country: "Nicaragua",
    actualScore: 62,
    stats: {
      aqi: "89 AQI (Moderate)",
      lifeExpectancy: "74.9 yrs",
      greenSpace: "19 m² / person",
      costOfLiving: "50% of income",
      hazards: "6 major events (10 yrs)"
    },
    explanation: "A sprawling warm-climate corridor faces modest air-quality issues, limited greenery, and substantial rent burdens, while repeated storms and heat events reduce resilience."
  },
  {
    continent: "Asia",
    country: "Pakistan",
    actualScore: 91,
    stats: {
      aqi: "25 AQI (Good)",
      lifeExpectancy: "82.4 yrs",
      greenSpace: "41 m² / person",
      costOfLiving: "33% of income",
      hazards: "1 major event (10 yrs)"
    },
    explanation: "Mountain airflow and connected parks support clean air and active living, with high longevity and controlled housing costs; limited storm exposure has little effect on the strong result."
  },
  {
    continent: "South America",
    country: "Paraguay",
    actualScore: 69,
    stats: {
      aqi: "70 AQI (Moderate)",
      lifeExpectancy: "77.0 yrs",
      greenSpace: "21 m² / person",
      costOfLiving: "44% of income",
      hazards: "4 major events (10 yrs)"
    },
    explanation: "A temperate valley setting has moderate air quality and access to some parks, but rising rents and recurring flood or heat disruptions hold its liveability score back."
  },
  {
    continent: "Africa",
    country: "Ethiopia",
    actualScore: 64,
    stats: {
      aqi: "82 AQI (Moderate)",
      lifeExpectancy: "75.1 yrs",
      greenSpace: "18 m² / person",
      costOfLiving: "46% of income",
      hazards: "5 major events (10 yrs)"
    },
    explanation: "A highland urban area benefits from breezes and neighborhood parks, but transport emissions, housing pressure, and repeated drought or storm events limit the overall score."
  },
  {
    continent: "Europe",
    country: "Spain",
    actualScore: 57,
    stats: {
      aqi: "103 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "72.7 yrs",
      greenSpace: "13 m² / person",
      costOfLiving: "52% of income",
      hazards: "6 major events (10 yrs)"
    },
    explanation: "A dense industrial basin has polluted air and scarce parks, while reduced longevity, heavy rent costs, and repeated flood or heat events create a challenging profile."
  },
  {
    continent: "Oceania",
    country: "Marshall Islands",
    actualScore: 49,
    stats: {
      aqi: "130 AQI (Unhealthy for sensitive groups)",
      lifeExpectancy: "70.2 yrs",
      greenSpace: "8 m² / person",
      costOfLiving: "58% of income",
      hazards: "8 major events (10 yrs)"
    },
    explanation: "A fire-prone inland settlement suffers from smoky air and limited green space, with low longevity, severe housing pressure, and frequent major hazards lowering liveability."
  },
  {
    continent: "North America",
    country: "El Salvador",
    actualScore: 40,
    stats: {
      aqi: "150 AQI (Unhealthy)",
      lifeExpectancy: "67.2 yrs",
      greenSpace: "6 m² / person",
      costOfLiving: "63% of income",
      hazards: "10 major events (10 yrs)"
    },
    explanation: "A polluted industrial valley combines unhealthy air, minimal parks, low life expectancy, unaffordable rents, and frequent climate disasters for a very low score."
  },
  {
    continent: "Asia",
    country: "Nepal",
    actualScore: 63,
    stats: {
      aqi: "88 AQI (Moderate)",
      lifeExpectancy: "75.0 yrs",
      greenSpace: "17 m² / person",
      costOfLiving: "48% of income",
      hazards: "6 major events (10 yrs)"
    },
    explanation: "A crowded river city has moderate green space and reasonable longevity, but persistent pollution, costly housing, and recurring floods or heat emergencies reduce quality of life."
  },
];

const mainSportByCountry = {
  Switzerland: "Football",
  Norway: "Football",
  Denmark: "Football",
  Sweden: "Football",
  Finland: "Ice hockey",
  Netherlands: "Football",
  Austria: "Football",
  Germany: "Football",
  France: "Football",
  "United Kingdom": "Football",
  Ireland: "Gaelic football",
  Spain: "Football",
  Australia: "Australian rules football",
  "New Zealand": "Rugby union",
  Fiji: "Rugby union",
  Palau: "Baseball",
  Samoa: "Rugby union",
  Tonga: "Rugby union",
  Vanuatu: "Football",
  "Solomon Islands": "Football",
  "Papua New Guinea": "Rugby league",
  Kiribati: "Football",
  Micronesia: "Basketball",
  "Marshall Islands": "Basketball",
  Canada: "Ice hockey",
  "United States": "American football",
  Mexico: "Football",
  "Costa Rica": "Football",
  Panama: "Baseball",
  Cuba: "Baseball",
  Jamaica: "Cricket",
  Belize: "Football",
  Guatemala: "Football",
  Honduras: "Football",
  Nicaragua: "Baseball",
  "El Salvador": "Football",
  Japan: "Baseball",
  Singapore: "Football",
  "South Korea": "Football",
  Taiwan: "Baseball",
  Israel: "Football",
  "United Arab Emirates": "Football",
  Malaysia: "Football",
  Thailand: "Football",
  China: "Table tennis",
  Vietnam: "Football",
  Indonesia: "Badminton",
  Philippines: "Basketball",
  India: "Cricket",
  Bangladesh: "Cricket",
  Pakistan: "Cricket",
  Nepal: "Cricket",
  Uruguay: "Football",
  Chile: "Football",
  Argentina: "Football",
  Brazil: "Football",
  Colombia: "Football",
  Ecuador: "Football",
  Peru: "Football",
  Bolivia: "Football",
  Paraguay: "Football",
  Mauritius: "Football",
  Seychelles: "Football",
  "South Africa": "Football",
  Botswana: "Football",
  Morocco: "Football",
  Ghana: "Football",
  Kenya: "Football",
  Nigeria: "Football",
  Ethiopia: "Athletics",
};
