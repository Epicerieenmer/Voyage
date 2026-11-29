const DESTINATION_PAGE_DATA = {
  archipels: [
    {
      id: "qld",
      title: "État : 1. Queensland",
      mapLabel: "Queensland — Sunshine Coast, Tropiques, Grande Barrière & Outback",
      lat: -22.5,
      lng: 148.5,
      zoom: 6,
      intro: "Côte est ensoleillée, vergers tropicaux, arrière-pays (hinterland), récifs coralliens, îles sablonneuses, forêts pluviales et outback.",
      islands: [
        {
          id: "qld-mooloolah-sunshine-coast",
          label: "Mooloolah Valley, Sunshine Coast & Hinterland",
          lat: -26.78,
          lng: 152.95,
          zoom: 10,
          activities: [
            {
              theme: "parc",
              title: "Explorer la région, les vergers tropicaux & les collines de la Sunshine Coast / Mooloolah Valley",
              summary: "Découverte des plantations fruitières, vergers tropicaux, vallées verdoyantes et pistes rurales de l'arrière-pays de la Sunshine Coast.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Mooloolah Valley / Sunshine Coast",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚗 Voiture",
              lat: -26.78,
              lng: 152.95
            },
            {
              theme: "rando",
              title: "Glass House Mountains (Mount Tibrogargan / Mount Ngungun) & cascades de Kondalilla / Mapleton",
              summary: "Pics volcaniques émergeant de la forêt d'eucalyptus et cascades rafraîchissantes dans l'arrière-pays de la Sunshine Coast.",
              duration: "2h30 à 4h",
              departure: "Depuis Glass House Mountains / Maleny / Montville",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚗 Voiture / 🚶 Randonnée",
              lat: -26.925,
              lng: 152.933
            },
            {
              theme: "parc",
              title: "Noosa National Park (sentier côtier, Hell's Gates, Fairy Pools & koalas) & plages de Noosa / Mooloolaba / Coolum",
              summary: "Falaises côtières, criques sauvages, observation de la faune et grandes plages dorées de la Sunshine Coast.",
              duration: "2h30 à Demi-journée",
              departure: "Depuis Noosa Heads / Maroochydore / Mooloolaba",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚶 À pied / 🚌 Bus / 🚗 Voiture",
              lat: -26.3867,
              lng: 153.1167
            },
            {
              theme: "point-de-vue",
              title: "Mary Cairncross Scenic Reserve & belvédères sur les Glass House Mountains / Maleny / Montville",
              summary: "Forêt subtropicale préservée, panoramas ouverts sur les dômes volcaniques et villages perchés de l'hinterland.",
              duration: "1h30 à 2h30",
              departure: "Depuis Maleny / Montville",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚗 Voiture / 🚶 À pied",
              lat: -26.7794,
              lng: 152.8744
            },
            {
              theme: "activite",
              title: "Kayak dans les Noosa Everglades / Noosa River, sortie mer à Mooloolaba ou surf à Coolum",
              summary: "Balade en kayak sur les eaux sombres et paisibles des Everglades de Noosa, sorties maritimes et spots de surf.",
              duration: "2h à 4h",
              departure: "Depuis Noosa / Mooloolaba / Coolum",
              price: 40,
              priceLabel: "~40 €/p",
              transport: "🛶 Kayak / 🚤 Bateau",
              lat: -26.3972,
              lng: 153.0889
            },
            {
              theme: "marche",
              title: "Eumundi Markets (mercredi & samedi), Montville / Maleny & étals de fruits tropicaux locaux",
              summary: "Grand marché artisanal, créateurs locaux, produits frais et spécialités du terroir de la Sunshine Coast.",
              duration: "2h à 3h30",
              departure: "Depuis Eumundi / Maleny / Noosa",
              price: 15,
              priceLabel: "~15 €/p",
              transport: "🚗 Voiture / 🚌 Bus",
              lat: -26.4764,
              lng: 152.9519
            }
          ]
        },
        {
          id: "qld-brisbane-gold-coast",
          label: "Brisbane, Gold Coast & Hinterland Sud (Springbrook / Lamington / Tamborine)",
          lat: -27.4698,
          lng: 153.0251,
          zoom: 10,
          activities: [
            {
              theme: "parc",
              title: "Brisbane : South Bank Parklands (GOMA / QAG), CityCat sur la Brisbane River & jardins botaniques",
              summary: "Cœur culturel et fluvial de Brisbane, lagon en plein air, promenade sur les berges et traversées en ferry CityCat.",
              duration: "2h30 à 4h",
              departure: "Depuis le centre de Brisbane",
              price: 0,
              priceLabel: "Gratuit (hors ferry/bus)",
              transport: "⛴️ Ferry CityCat / 🚶 À pied",
              lat: -27.4756,
              lng: 153.0222
            },
            {
              theme: "point-de-vue",
              title: "Mount Coot-tha Lookout, Story Bridge / Kangaroo Point Cliffs & quartiers de West End",
              summary: "Vue panoramique sur la ville et la baie, falaises au bord de la rivière et ambiance animée de West End.",
              duration: "2h à 3h30",
              departure: "Depuis Brisbane CBD / West End",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚗 Voiture / 🚌 Bus / 🚶 À pied",
              lat: -27.4847,
              lng: 152.9675
            },
            {
              theme: "parc",
              title: "Lone Pine Koala Sanctuary & excursion d'une journée sur Moreton Island (Tangalooma Wrecks)",
              summary: "Découverte de la faune australienne près de Brisbane ou traversée vers Moreton Island pour ses épaves de snorkeling et dunes.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Brisbane / Pinkenba / Holt Street",
              price: 45,
              priceLabel: "~45 €/p",
              transport: "⛴️ Ferry / 🚌 Bus / 🚗 Voiture",
              lat: -27.1833,
              lng: 153.3667
            },
            {
              theme: "rando",
              title: "Springbrook National Park (Best of All Lookout, cascades & Natural Bridge), Lamington & Tamborine Mountain",
              summary: "Forêts pluviales classées au patrimoine mondial, chutes d'eau, sentiers panoramiques et belvédères de l'arrière-pays.",
              duration: "Demi-journée à Journée",
              departure: "Depuis la Gold Coast ou Brisbane",
              price: 15,
              priceLabel: "~15 €/p",
              transport: "🚗 Voiture / 🚶 Randonnée",
              lat: -28.1833,
              lng: 153.1333
            },
            {
              theme: "activite",
              title: "Gold Coast : Burleigh Heads, Tallebudgera Creek, Mermaid Beach, Surfers Paradise & Currumbin",
              summary: "Sentier côtier de Burleigh Heads, baignade à Tallebudgera Creek, plages urbaines et spots de surf.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Gold Coast",
              price: 15,
              priceLabel: "~15 €/p",
              transport: "🚋 Tram / 🚗 Voiture / 🚶 À pied",
              lat: -28.0989,
              lng: 153.4556
            }
          ]
        },
        {
          id: "qld-fraser-whitsundays-tropiques-nord",
          label: "K'gari (Fraser), Whitsundays, Grande Barrière & Tropiques du Nord",
          lat: -19.259,
          lng: 146.8169,
          zoom: 6,
          activities: [
            {
              theme: "activite",
              title: "Grande Barrière de corail & îles Whitsundays (Whitehaven Beach, Hill Inlet Lookout, snorkeling ou voile)",
              summary: "Croisières, plongée/snorkeling sur le récif corallien, sables blancs de Whitehaven Beach et criques des Whitsundays.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Airlie Beach / Port Douglas / Cairns",
              price: 95,
              priceLabel: "~95 €/p",
              transport: "🚤 Bateau / Voilier",
              lat: -20.25,
              lng: 148.95
            },
            {
              theme: "parc",
              title: "K'gari (île Fraser) : Lake McKenzie, 75 Mile Beach, forêts sur sable & îles du sud (Heron / Lady Elliot)",
              summary: "Plus grande île de sable au monde aux lacs perchés cristallins, épaves, dunes et îles coralliennes du sud du récif.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Hervey Bay / Rainbow Beach / Gladstone",
              price: 85,
              priceLabel: "~85 €/p",
              transport: "🚙 4x4 / ⛴️ Ferry / 🚤 Bateau",
              lat: -25.25,
              lng: 153.1333
            },
            {
              theme: "point-de-vue",
              title: "Cape Hillsborough (kangourous au lever du soleil), Eungella National Park & Great Keppel Island",
              summary: "Plages sauvages du centre du Queensland, forêt d'altitude d'Eungella et îles côtières aux eaux claires.",
              duration: "Demi-journée à Plusieurs jours",
              departure: "Depuis Mackay / Airlie Beach / Yeppoon",
              price: 35,
              priceLabel: "~35 €/p",
              transport: "🚗 Voiture / ⛴️ Ferry",
              lat: -20.9167,
              lng: 149.05
            },
            {
              theme: "parc",
              title: "Townsville & Magnetic Island (Fort Walk, Alma Bay, Radical Bay) et Wallamann Falls / Hinchinbrook",
              summary: "Île granitique face à Townsville, baies tranquilles, sentiers côtiers et cascades spectaculaires du nord du Queensland.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Townsville ou Ingham",
              price: 25,
              priceLabel: "~25 €/p",
              transport: "⛴️ Ferry + 🚌 Bus / 🚗 Voiture",
              lat: -19.1333,
              lng: 146.8333
            },
            {
              theme: "rando",
              title: "Atherton Tablelands (Millaa Millaa Falls, Zillie Falls, Ellinjaa Falls & Lake Barrine), Kuranda & Cairns / Port Douglas",
              summary: "Boucle des cascades sur les plateaux tropicaux, forêts d'altitude, villes côtières du nord et accès au récif.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Cairns, Port Douglas ou Mareeba",
              price: 30,
              priceLabel: "~30 €/p",
              transport: "🚗 Voiture / 🚂 Train / 🚶 Randonnée",
              lat: -17.2659,
              lng: 145.4786
            },
            {
              theme: "parc",
              title: "Daintree Rainforest, Cape Tribulation & Mossman Gorge (là où la forêt tropicale rejoint le récif)",
              summary: "Forêt tropicale humide millénaire, rivières claires de Mossman Gorge et plages bordées de jungle au nord de Port Douglas.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Port Douglas ou Cairns",
              price: 35,
              priceLabel: "~35 €/p",
              transport: "🚗 Voiture / ⛴️ Bac Daintree",
              lat: -16.1667,
              lng: 145.4167
            }
          ]
        },
        {
          id: "qld-outback",
          label: "Outback du Queensland (Carnarvon Gorge, Longreach & Winton)",
          lat: -25.0667,
          lng: 148.2333,
          zoom: 6,
          activities: [
            {
              theme: "rando",
              title: "Carnarvon Gorge National Park (falaises de grès, art rupestre & bassins ombragés)",
              summary: "Gorges isolées et verdoyantes au cœur de l'outback du Queensland, idéales pour la randonnée et la déconnexion.",
              duration: "Plusieurs jours",
              departure: "Depuis Rolleston / Emerald / Longreach",
              price: 20,
              priceLabel: "~20 €/p",
              transport: "🚗 Voiture / 🚶 Randonnée",
              lat: -25.0667,
              lng: 148.2333
            },
            {
              theme: "monument",
              title: "Longreach (Stockman's Hall of Fame, Qantas Founders Museum) & Winton (fossiles & grands espaces)",
              summary: "Histoire pionnière, aviation australienne, vastes plaines de l'outback et sites paléontologiques de l'ouest du Queensland.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Longreach ou Winton",
              price: 30,
              priceLabel: "~30 €/p",
              transport: "🚗 Voiture / ✈️ Vol",
              lat: -23.4417,
              lng: 144.2489
            }
          ]
        }
      ]
    },
    {
      id: "nsw",
      title: "État : 2. Nouvelle-Galles du Sud",
      mapLabel: "Nouvelle-Galles du Sud — Sydney, Blue Mountains, Côtes & Intérieur",
      lat: -32.8,
      lng: 148.5,
      zoom: 6,
      intro: "Baie de Sydney, falaises et forêts des Blue Mountains, littoral nord et sud, vignobles, montagnes et plaines intérieures.",
      islands: [
        {
          id: "nsw-sydney-baie-plages",
          label: "Sydney, Baie & Sentiers côtiers (Bondi à Coogee / Spit to Manly)",
          lat: -33.8688,
          lng: 151.2093,
          zoom: 11,
          activities: [
            {
              theme: "monument",
              title: "Baie de Sydney : Circular Quay, Opéra de Sydney, Harbour Bridge & ferry vers Manly",
              summary: "Traversée emblématique en ferry sur le port de Sydney entre monuments maritimes, criques et plage de Manly.",
              duration: "3h à Demi-journée",
              departure: "Depuis Circular Quay (Sydney)",
              price: 10,
              priceLabel: "~10 €/p",
              transport: "⛴️ Ferry / 🚶 À pied",
              lat: -33.8568,
              lng: 151.2153
            },
            {
              theme: "rando",
              title: "Marche côtière de Bondi à Coogee (ou Spit Bridge to Manly) & piscines océaniques",
              summary: "Sentier au-dessus des falaises et des criques reliant les plages emblématiques de l'est de Sydney.",
              duration: "2h30 à 4h",
              departure: "Depuis Bondi Beach ou Spit Bridge",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚶 Randonnée / 🚌 Bus",
              lat: -33.8915,
              lng: 151.2767
            },
            {
              theme: "marche",
              title: "The Rocks, marchés du week-end, Barangaroo & quartiers de Newtown / Surry Hills",
              summary: "Ruelles historiques, marchés locaux, berges aménagées et ambiances de quartier à Sydney.",
              duration: "2h à 3h30",
              departure: "Depuis The Rocks / Circular Quay",
              price: 0,
              priceLabel: "Gratuit (hors achats)",
              transport: "🚶 À pied / 🚂 Train / 🚋 Tram",
              lat: -33.8599,
              lng: 151.209
            },
            {
              theme: "parc",
              title: "Royal Botanic Garden, Observatory Hill & Watsons Bay / South Head",
              summary: "Jardins face à l'Opéra, panoramas sur le port et falaises maritimes à l'entrée de la baie de Sydney.",
              duration: "2h à 3h",
              departure: "Depuis Circular Quay / Watsons Bay",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚶 À pied / ⛴️ Ferry / 🚌 Bus",
              lat: -33.8414,
              lng: 151.2806
            }
          ]
        },
        {
          id: "nsw-blue-mountains-hunter-byron",
          label: "Blue Mountains, Hunter Valley, Byron Bay & Côte NSW",
          lat: -33.7321,
          lng: 150.3119,
          zoom: 8,
          activities: [
            {
              theme: "rando",
              title: "Blue Mountains (Katoomba, Echo Point / Three Sisters, Cahill's Lookout, Katoomba Falls & sentiers en vallée)",
              summary: "Falaises de grès, forêts d'eucalyptus, cascades et belvédères panoramiques à l'ouest de Sydney.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Sydney (gare Central) ou Katoomba",
              price: 15,
              priceLabel: "~15 €/p",
              transport: "🚂 Train / 🚗 Voiture / 🚶 Randonnée",
              lat: -33.7321,
              lng: 150.3119
            },
            {
              theme: "point-de-vue",
              title: "Côte Sud : Royal National Park, Kiama (Blowhole, Cathedral Rocks & Bombo Headland) & Jervis Bay (Hyams Beach / Booderee)",
              summary: "Deuxième plus ancien parc national au monde, côtes volcaniques de Kiama et sables blancs / eaux claires de Jervis Bay.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Sydney / Kiama / Huskisson (Jervis Bay)",
              price: 15,
              priceLabel: "~15 €/p",
              transport: "🚗 Voiture / 🚂 Train",
              lat: -35.0167,
              lng: 150.7167
            },
            {
              theme: "parc",
              title: "Côte Nord : Hunter Valley, Port Stephens, Coffs Harbour & Byron Bay (Cape Byron Lighthouse Walk)",
              summary: "Vignobles de la Hunter Valley, dunes et baies de Port Stephens, surf et phare emblématique de Byron Bay.",
              duration: "Demi-journée à Plusieurs jours",
              departure: "Depuis Sydney / Newcastle / Byron Bay",
              price: 15,
              priceLabel: "~15 €/p",
              transport: "🚗 Voiture / 🚌 Bus",
              lat: -28.6408,
              lng: 153.6353
            },
            {
              theme: "rando",
              title: "Kangaroo Valley & Snowy Mountains / Mount Kosciuszko",
              summary: "Vallées verdoyantes et villages de caractère entre côte et montagnes, puis hauts sommets alpins du sud-est.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Kangaroo Valley / Jindabyne / Cooma",
              price: 20,
              priceLabel: "~20 €/p",
              transport: "🚗 Voiture / 🚶 Randonnée",
              lat: -36.4558,
              lng: 148.2636
            }
          ]
        },
        {
          id: "nsw-riverina-outback",
          label: "Plaines agricoles & rivières de l'intérieur (Riverina), Mungo & Broken Hill",
          lat: -33.3944,
          lng: 145.5411,
          zoom: 6,
          activities: [
            {
              theme: "parc",
              title: "Traversée des grandes plaines agricoles & rivières de l'intérieur (Riverina)",
              summary: "Vastes horizons ruraux, cultures, cours d'eau bordés d'eucalyptus et routes panoramiques dans les terres intérieures.",
              duration: "Demi-journée à Journée",
              departure: "Depuis les villes de la Riverina / intérieur NSW",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚗 Voiture",
              lat: -33.3944,
              lng: 145.5411
            },
            {
              theme: "point-de-vue",
              title: "Mungo National Park (Walls of China) & Broken Hill (Living Desert State Park)",
              summary: "Paysages lunaires et désertiques de l'outback de Nouvelle-Galles du Sud, sculptures rocheuses et histoire minière.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Mildura / Broken Hill / Menindee",
              price: 15,
              priceLabel: "~15 €/p",
              transport: "🚗 Voiture",
              lat: -33.7333,
              lng: 143.0167
            }
          ]
        }
      ]
    },
        {
      id: "vic",
      title: "État : 3. Victoria",
      mapLabel: "Victoria — Melbourne & Great Ocean Road",
      lat: -37.8136,
      lng: 144.9631,
      zoom: 6,
      intro: "Quartiers créatifs et parcs de Melbourne, falaises de la Great Ocean Road, montagnes des Grampians, Wilsons Promontory et péninsules.",
      islands: [
        {
          id: "vic-melbourne-peninsules",
          label: "Melbourne, Yarra Valley, Mornington Peninsula & Phillip Island",
          lat: -37.8136,
          lng: 144.9631,
          zoom: 10,
          activities: [
            {
              theme: "marche",
              title: "Melbourne : ruelles (laneways / Hosier Lane), street art, Queen Victoria Market & rives de la Yarra",
              summary: "Passages décorés, cafés, marchés couverts, jardins et promenades le long de la rivière Yarra.",
              duration: "2h30 à 4h",
              departure: "Depuis le centre de Melbourne (CBD)",
              price: 0,
              priceLabel: "Gratuit (hors achats)",
              transport: "🚋 Tram / 🚶 À pied",
              lat: -37.8136,
              lng: 144.9631
            },
            {
              theme: "parc",
              title: "Royal Botanic Gardens, Fitzroy / Brunswick & promenade / jetée de St Kilda",
              summary: "Grands jardins botaniques, quartiers alternatifs animés et front de mer de St Kilda.",
              duration: "2h à 3h30",
              departure: "Depuis Melbourne CBD / Fitzroy / St Kilda",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚋 Tram / 🚶 À pied",
              lat: -37.8304,
              lng: 144.9796
            },
            {
              theme: "activite",
              title: "Péninsule de Mornington, Yarra Valley ou Phillip Island",
              summary: "Côte balnéaire au sud de Melbourne, collines et vignobles de la Yarra Valley ou escapade insulaire sur Phillip Island.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Melbourne",
              price: 35,
              priceLabel: "~35 €/p",
              transport: "🚗 Voiture / Excursion",
              lat: -38.3667,
              lng: 144.9833
            }
          ]
        },
        {
          id: "vic-great-ocean-road-grampians",
          label: "Great Ocean Road, Grampians & Wilsons Promontory",
          lat: -38.6656,
          lng: 143.1047,
          zoom: 8,
          activities: [
            {
              theme: "point-de-vue",
              title: "Great Ocean Road : Bells Beach, forêts d'Otway, Loch Ard Gorge & Douze Apôtres",
              summary: "Route littorale spectaculaire entre falaises calcaires, criques, fougères arborescentes et formations rocheuses.",
              duration: "Journée (ou 2 jours)",
              departure: "Depuis Melbourne / Torquay / Apollo Bay",
              price: 25,
              priceLabel: "~25 €/p",
              transport: "🚗 Voiture / Excursion",
              lat: -38.6656,
              lng: 143.1047
            },
            {
              theme: "rando",
              title: "Randonnées & belvédères dans le parc national des Grampians (Halls Gap & MacKenzie Falls)",
              summary: "Crêtes rocheuses de grès, cascades et panoramas ouverts sur les vallées du Victoria.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Halls Gap ou Melbourne",
              price: 15,
              priceLabel: "~15 €/p",
              transport: "🚗 Voiture / 🚶 Randonnée",
              lat: -37.1333,
              lng: 142.4333
            },
            {
              theme: "parc",
              title: "Wilsons Promontory National Park (forêts, plages de sable blanc & sentiers côtiers)",
              summary: "Pointe méridionale du continent australien offrant plages sauvages, forêts d'eucalyptus et panoramas marins.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Melbourne / Foster / Tidal River",
              price: 15,
              priceLabel: "~15 €/p",
              transport: "🚗 Voiture / 🚶 Randonnée",
              lat: -39.0333,
              lng: 146.3333
            }
          ]
        }
      ]
    },
    {
      id: "wa",
      title: "État : 4. Australie-Occidentale",
      mapLabel: "Australie-Occidentale — Perth, Sud-Ouest, Ningaloo, Karijini & Kimberley",
      lat: -25.5,
      lng: 118.0,
      zoom: 5,
      intro: "Immense côte ouest entre océan Indien, plages sauvages, forêts du sud-ouest, Ningaloo Reef, gorges de Karijini et Kimberley.",
      islands: [
        {
          id: "wa-perth-fremantle-rottnest",
          label: "Perth, Fremantle, Rottnest Island & Pinnacles / Kalbarri",
          lat: -31.9505,
          lng: 115.8605,
          zoom: 9,
          activities: [
            {
              theme: "parc",
              title: "Perth : Kings Park, Swan River, Elizabeth Quay & plages de Cottesloe / Scarborough",
              summary: "Immense parc urbain dominant la rivière et la ville, suivi d'un coucher de soleil face à l'océan Indien.",
              duration: "2h30 à 4h",
              departure: "Depuis le centre de Perth",
              price: 0,
              priceLabel: "Gratuit",
              transport: "⛴️ Ferry / 🚌 Bus / 🚗 Voiture",
              lat: -31.9605,
              lng: 115.8325
            },
            {
              theme: "activite",
              title: "Escapade à vélo ou ferry sur Rottnest Island, Fremantle & Jurien Bay",
              summary: "Criques aux eaux claires, pistes cyclables sur Rottnest, patrimoine portuaire de Fremantle et côte de Jurien Bay.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Perth / Fremantle / Hillarys",
              price: 55,
              priceLabel: "~55 €/p",
              transport: "⛴️ Ferry + 🚲 Vélo",
              lat: -32.0061,
              lng: 115.5469
            },
            {
              theme: "point-de-vue",
              title: "Désert des Pinnacles (Nambung), Kalbarri National Park (gorges & falaises côtières) & Shark Bay / Monkey Mia",
              summary: "Colonnes calcaires du désert, gorges fluviales et falaises littorales de Kalbarri, puis baies et dauphins de Shark Bay.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Perth / Cervantes / Kalbarri / Denham",
              price: 25,
              priceLabel: "~25 €/p",
              transport: "🚗 Voiture / Excursion",
              lat: -27.7167,
              lng: 114.1667
            }
          ]
        },
        {
          id: "wa-sud-ouest-esperance",
          label: "Sud-Ouest : Margaret River, Denmark / Greens Pool, Torndirrup, Stirling Range & Esperance",
          lat: -33.95,
          lng: 115.075,
          zoom: 7,
          activities: [
            {
              theme: "point-de-vue",
              title: "Margaret River, Cap Leeuwin, Greens Pool / Elephant Rocks (Denmark) & Bald Head Trail (Torndirrup)",
              summary: "Criques aux eaux turquoise, rochers granitiques, falaises côtières et sentiers panoramiques du sud-ouest.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Perth / Margaret River / Denmark / Albany",
              price: 25,
              priceLabel: "~25 €/p",
              transport: "🚗 Voiture / 🚶 Randonnée",
              lat: -33.95,
              lng: 115.075
            },
            {
              theme: "rando",
              title: "Stirling Range National Park (Granite Skywalk à Porongurup), Fitzgerald River & Esperance (Lucky Bay / Cape Le Grand)",
              summary: "Sommets balayés par les vents, passerelle suspendue sur granit et plages de sable blanc immaculé autour d'Esperance.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Albany / Bremer Bay / Esperance",
              price: 20,
              priceLabel: "~20 €/p",
              transport: "🚗 Voiture / 🚶 Randonnée",
              lat: -33.9986,
              lng: 122.2306
            }
          ]
        },
        {
          id: "wa-ningaloo-karijini-kimberley",
          label: "Ningaloo Reef, Karijini, Kennedy Range & Kimberley",
          lat: -21.9333,
          lng: 114.1167,
          zoom: 5,
          activities: [
            {
              theme: "activite",
              title: "Snorkeling ou sortie mer sur Ningaloo Reef / Cape Range (Exmouth / Coral Bay)",
              summary: "Récif corallien bordant la côte de Cape Range, eaux limpides et sorties maritimes depuis Exmouth ou Coral Bay.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Exmouth ou Coral Bay",
              price: 85,
              priceLabel: "~85 €/p",
              transport: "🚤 Bateau / 🚗 Voiture",
              lat: -21.9333,
              lng: 114.1167
            },
            {
              theme: "rando",
              title: "Gorges de Karijini, Kennedy Range & grands espaces sauvages du Kimberley (Broome / Bungle Bungles)",
              summary: "Canyons rouges, piscines naturelles fraîchement abritées et paysages spectaculaires et isolés du grand nord-ouest.",
              duration: "Plusieurs jours",
              departure: "Depuis Tom Price / Carnarvon / Broome",
              price: 65,
              priceLabel: "~65 €/p",
              transport: "🚙 4x4 / ✈️ Vol",
              lat: -22.5,
              lng: 118.3333
            }
          ]
        }
      ]
    },
    {
      id: "nt",
      title: "Territoire : 5. Territoire du Nord",
      mapLabel: "Territoire du Nord — Uluru, Kata Tjuta, Kings Canyon, Kakadu, Litchfield & Darwin",
      lat: -19.5,
      lng: 132.5,
      zoom: 5,
      intro: "Le Centre rouge et le Top End tropical : monolithes sacrés, gorges de West MacDonnell, zones humides, cascades et faune sauvage.",
      islands: [
        {
          id: "nt-uluru-kata-tjuta-alice",
          label: "Uluru / Kata Tjuta, Kings Canyon & Alice Springs / West MacDonnell",
          lat: -25.3444,
          lng: 131.0369,
          zoom: 7,
          activities: [
            {
              theme: "point-de-vue",
              title: "Uluru-Kata Tjuta (Valley of the Winds / Walpa Gorge), Cultural Centre & Field of Light",
              summary: "Monolithe emblématique du Centre rouge, dômes de Kata Tjuta, culture Anangu et installation lumineuse au crépuscule.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Yulara (Ayers Rock Resort)",
              price: 45,
              priceLabel: "~45 €/p",
              transport: "🚙 Voiture / Excursion / 🚶 Randonnée",
              lat: -25.3444,
              lng: 131.0369
            },
            {
              theme: "rando",
              title: "Kings Canyon (Watarrka Rim Walk / Kings Creek Walk), Alice Springs & West MacDonnell Ranges (Simpsons Gap / Ormiston Gorge)",
              summary: "Falaises rouges dominant un canyon profond, gorges sculptées dans l'outback central et trous d'eau permanents.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Kings Canyon ou Alice Springs",
              price: 35,
              priceLabel: "~35 €/p",
              transport: "🚙 Voiture / 🚶 Randonnée",
              lat: -24.2569,
              lng: 131.5597
            }
          ]
        },
        {
          id: "nt-kakadu-litchfield-darwin",
          label: "Kakadu, Litchfield, Nitmiluk, Mataranka & Darwin",
          lat: -12.4634,
          lng: 130.8456,
          zoom: 7,
          activities: [
            {
              theme: "parc",
              title: "Parc national de Litchfield (Florence Falls, Wangi Falls, Buley Rockholes & Magnetic Termite Mounds)",
              summary: "Cascades accessibles, bassins naturels en saison sèche et termitières orientées au cœur du Top End.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Darwin ou Batchelor",
              price: 20,
              priceLabel: "~20 €/p",
              transport: "🚗 Voiture / Excursion",
              lat: -13.1069,
              lng: 130.7856
            },
            {
              theme: "activite",
              title: "Kakadu (Ubirr, Nourlangie, Nawurlandja, Jim Jim / Twin Falls & Yellow Water / Corroboree Billabong)",
              summary: "Art rupestre aborigène, plaines inondables, cascades spectaculaires et croisières d'observation de la faune.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Darwin ou Jabiru",
              price: 65,
              priceLabel: "~65 €/p",
              transport: "🚙 Voiture / 🚤 Bateau / Excursion",
              lat: -12.6711,
              lng: 132.8333
            },
            {
              theme: "rando",
              title: "Nitmiluk National Park (Katherine Gorge / Edith Falls) & sources thermales de Mataranka",
              summary: "Gorges de grès parcourues en bateau ou canoë, cascades rafraîchissantes et sources thermales entourées de palmiers.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Katherine ou Mataranka",
              price: 35,
              priceLabel: "~35 €/p",
              transport: "🚗 Voiture / 🚤 Bateau",
              lat: -14.3167,
              lng: 132.4333
            },
            {
              theme: "marche",
              title: "Darwin : Mindil Beach Sunset Market, Waterfront Precinct, jardins botaniques & musée",
              summary: "Marché nocturne au coucher du soleil, front de mer animé et ambiance tropicale détendue à Darwin.",
              duration: "2h à 3h30",
              departure: "Depuis le centre ou Mindil Beach (Darwin)",
              price: 0,
              priceLabel: "Gratuit (hors repas)",
              transport: "🚶 À pied / 🚌 Bus / 🚗 Voiture",
              lat: -12.4533,
              lng: 130.8289
            }
          ]
        }
      ]
    },
    {
      id: "sa",
      title: "État : 6. Australie-Méridionale",
      mapLabel: "Australie-Méridionale — Adélaïde, Kangaroo Island, Flinders Ranges & Coober Pedy",
      lat: -34.9285,
      lng: 138.6007,
      zoom: 6,
      intro: "Capitale : Adélaïde — Faune et côtes sauvages de Kangaroo Island, vignobles (Barossa / McLaren Vale), Flinders Ranges et outback.",
      islands: [
        {
          id: "sa-adelaide-vignobles",
          label: "Adélaïde, Fleurieu Peninsula, Barossa & McLaren Vale",
          lat: -34.9285,
          lng: 138.6007,
          zoom: 10,
          activities: [
            {
              theme: "marche",
              title: "Adélaïde : Central Market, parcs ceinturant le centre & plages de Glenelg / Henley",
              summary: "Ville aérée entourée d'espaces verts, marché couvert animé et accès rapide aux plages de la côte.",
              duration: "2h à 4h",
              departure: "Depuis le centre d'Adélaïde",
              price: 0,
              priceLabel: "Gratuit (hors achats)",
              transport: "🚋 Tram / 🚶 À pied / 🚌 Bus",
              lat: -34.9285,
              lng: 138.6007
            },
            {
              theme: "parc",
              title: "Barossa Valley ou McLaren Vale & falaises/baies de la péninsule de Fleurieu",
              summary: "Collines viticoles, routes côtières, plages abritées et balades autour de Victor Harbor et Second Valley.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Adélaïde",
              price: 30,
              priceLabel: "~30 €/p",
              transport: "🚗 Voiture / Excursion",
              lat: -35.2225,
              lng: 138.7114
            }
          ]
        },
        {
          id: "sa-kangaroo-flinders",
          label: "Kangaroo Island, Flinders Ranges & Coober Pedy",
          lat: -35.7752,
          lng: 137.2142,
          zoom: 7,
          activities: [
            {
              theme: "parc",
              title: "Kangaroo Island : Remarkable Rocks, Admirals Arch, Seal Bay & Flinders Chase",
              summary: "Île aux paysages variés mêlant formations granitiques sculptées, phares, côtes escarpées et faune sauvage.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Cape Jervis (ferry vers Penneshaw)",
              price: 75,
              priceLabel: "~75 €/p",
              transport: "⛴️ Ferry + 🚗 Voiture",
              lat: -35.7752,
              lng: 137.2142
            },
            {
              theme: "rando",
              title: "Flinders Ranges (Wilpena Pound) & sentiers de l'outback aride",
              summary: "Amphithéâtre montagneux spectaculaire, gorges et vastes étendues semi-arides au nord d'Adélaïde.",
              duration: "Plusieurs jours",
              departure: "Depuis Quorn / Hawker / Adélaïde",
              price: 25,
              priceLabel: "~25 €/p",
              transport: "🚗 Voiture / 🚶 Randonnée",
              lat: -31.5333,
              lng: 138.55
            },
            {
              theme: "point-de-vue",
              title: "Coober Pedy & paysages lunaires du Breakaways dans le désert d'Australie-Méridionale",
              summary: "Ville minière d'opale aux habitations troglodytes et collines colorées au cœur des terres arides.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Coober Pedy",
              price: 20,
              priceLabel: "~20 €/p",
              transport: "🚗 Voiture",
              lat: -29.0135,
              lng: 134.7544
            }
          ]
        }
      ]
    },
    {
      id: "tas",
      title: "État : 7. Tasmanie",
      mapLabel: "Tasmanie — Hobart, Freycinet, Cradle Mountain, Bay of Fires & Launceston",
      lat: -42.0,
      lng: 146.5,
      zoom: 7,
      intro: "Capitale : Hobart — Île montagneuse et préservée : montagnes glaciaires, forêts tempérées humides, baies sauvages et patrimoine historique.",
      islands: [
        {
          id: "tas-hobart-freycinet-tasman",
          label: "Hobart, Péninsule de Tasman, Freycinet & Mount Field",
          lat: -42.8821,
          lng: 147.3272,
          zoom: 8,
          activities: [
            {
              theme: "point-de-vue",
              title: "Mont Wellington (kunanyi), Salamanca Place & port de Hobart",
              summary: "Panorama dominant la rivière Derwent et la ville depuis les hauteurs de Hobart, marchés et quartier historique du port.",
              duration: "2h30 à 4h",
              departure: "Depuis le centre de Hobart",
              price: 10,
              priceLabel: "~10 €/p",
              transport: "🚗 Voiture / 🚌 Bus / 🚶 À pied",
              lat: -42.8969,
              lng: 147.2364
            },
            {
              theme: "rando",
              title: "Parc national de Freycinet (belvédère de Wineglass Bay) & falaises de la péninsule de Tasman",
              summary: "Baie en arc de cercle aux eaux claires entourée de pics de granit rose et hautes falaises maritimes au sud-est.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Coles Bay ou Hobart / Port Arthur",
              price: 25,
              priceLabel: "~25 €/p",
              transport: "🚗 Voiture / 🚶 Randonnée",
              lat: -42.1269,
              lng: 148.3056
            },
            {
              theme: "parc",
              title: "Mount Field National Park (cascades Russell Falls & forêts d'arbres géants)",
              summary: "Chutes d'eau entourées de fougères et forêts tempérées humides à environ 1h15 à l'ouest de Hobart.",
              duration: "2h à 3h30",
              departure: "Depuis Hobart / New Norfolk",
              price: 15,
              priceLabel: "~15 €/p",
              transport: "🚗 Voiture / 🚶 Randonnée",
              lat: -42.6833,
              lng: 146.7167
            }
          ]
        },
        {
          id: "tas-cradle-mountain-ouest",
          label: "Cradle Mountain - Lake St Clair, Bay of Fires & Cataract Gorge (Launceston)",
          lat: -41.6833,
          lng: 145.95,
          zoom: 8,
          activities: [
            {
              theme: "rando",
              title: "Cradle Mountain (Dove Lake circuit) & forêts tempérées de l'ouest tasmanien",
              summary: "Paysages alpins et landes d'altitude au pied de Cradle Mountain dans un parc classé au patrimoine mondial.",
              duration: "3h à Journée",
              departure: "Depuis Cradle Mountain / Lake St Clair / Strahan",
              price: 25,
              priceLabel: "~25 €/p",
              transport: "🚌 Navette parc / 🚗 Voiture / 🚶 Randonnée",
              lat: -41.6833,
              lng: 145.95
            },
            {
              theme: "parc",
              title: "Bay of Fires (côte est) & gorges de Cataract Gorge à Launceston",
              summary: "Rochers couverts de lichen orangé et plages claires au nord-est ou gorges accessibles à pied depuis Launceston.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Launceston / St Helens",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚗 Voiture / 🚶 À pied",
              lat: -41.2931,
              lng: 148.305
            }
          ]
        }
      ]
    },
    {
      id: "act",
      title: "Territoire : 8. Territoire de la capitale australienne",
      mapLabel: "Canberra (ACT) — Lac Burley Griffin, Musées & Collines",
      lat: -35.2809,
      lng: 149.13,
      zoom: 11,
      intro: "Capitale fédérale planifiée autour du lac Burley Griffin, entourée de collines boisées, réserves naturelles et grands musées nationaux.",
      islands: [
        {
          id: "act-canberra-lac-collines",
          label: "Lac Burley Griffin, Musées & Mount Ainslie",
          lat: -35.2809,
          lng: 149.13,
          zoom: 12,
          activities: [
            {
              theme: "point-de-vue",
              title: "Vue panoramique depuis Mount Ainslie & promenade autour du lac Burley Griffin",
              summary: "Perspective alignée sur les grands axes de la capitale et balade à pied ou à vélo le long du lac.",
              duration: "2h à 3h",
              departure: "Depuis le lac Burley Griffin ou Mount Ainslie",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚶 À pied / 🚲 Vélo / 🚗 Voiture",
              lat: -35.2747,
              lng: 149.1603
            },
            {
              theme: "monument",
              title: "National Museum of Australia, Australian War Memorial & Parliament House",
              summary: "Découverte culturelle, architecturale et historique de la capitale australienne dans un cadre aéré.",
              duration: "2h30 à 4h",
              departure: "Depuis le centre ou Acton (Canberra)",
              price: 0,
              priceLabel: "Gratuit (musées nationaux)",
              transport: "🚗 Voiture / 🚌 Bus / 🚋 Tram",
              lat: -35.2931,
              lng: 149.1208
            },
            {
              theme: "parc",
              title: "National Arboretum Canberra & réserves forestières autour de la ville",
              summary: "Collines plantées d'essences d'arbres variées offrant vues dégagées sur Canberra et sentiers calmes.",
              duration: "1h30 à 2h30",
              departure: "Depuis l'ouest de Canberra",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚗 Voiture / 🚲 Vélo",
              lat: -35.2936,
              lng: 149.0764
            }
          ]
        }
      ]
    }
  ]
};
