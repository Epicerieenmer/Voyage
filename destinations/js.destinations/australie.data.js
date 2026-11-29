const DESTINATION_PAGE_DATA = {
  archipels: [
    {
      id: "qld",
      title: "État : 1. Queensland",
      mapLabel: "Queensland — Sunshine Coast, Tropiques & Grande Barrière",
      lat: -26.75,
      lng: 152.95,
      zoom: 6,
      intro: "Côte est ensoleillée, vergers tropicaux, arrière-pays (hinterland), récifs coralliens, îles et villes côtières du nord au sud.",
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
              summary: "Découverte des plantations fruitières, des vallées verdoyantes et des pistes de l'arrière-pays de la Sunshine Coast.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Mooloolah Valley / Sunshine Coast",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚗 Voiture",
              lat: -26.78,
              lng: 152.95
            },
            {
              theme: "point-de-vue",
              title: "Glass House Mountains, Noosa National Park & plages de la Sunshine Coast",
              summary: "Pics volcaniques émergeant de la forêt, sentier côtier de Noosa et longues plages de sable doré.",
              duration: "3h à Journée",
              departure: "Depuis Caloundra, Mooloolah ou Noosa",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚗 Voiture / 🚶 Randonnée",
              lat: -26.3867,
              lng: 153.1167
            }
          ]
        },
        {
          id: "qld-brisbane-gold-coast",
          label: "Brisbane, Gold Coast & Byron/Border Ranges",
          lat: -27.4698,
          lng: 153.0251,
          zoom: 10,
          activities: [
            {
              theme: "parc",
              title: "Brisbane : South Bank Parklands, CityCat sur la rivière & Mount Coot-tha",
              summary: "Balade le long de la rivière en ferry urbain, jardins botaniques, lagon en ville et panorama sur la métropole.",
              duration: "2h30 à 4h",
              departure: "Depuis le centre de Brisbane",
              price: 0,
              priceLabel: "Gratuit (hors ferry/bus)",
              transport: "⛴️ Ferry CityCat / 🚶 À pied",
              lat: -27.4756,
              lng: 153.0222
            },
            {
              theme: "rando",
              title: "Gold Coast & parcs de Lamington / Springbrook (cascades & forêt pluviale)",
              summary: "Littoral animé du sud du Queensland et sentiers de forêt tropicale humide avec cascades et points de vue.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Brisbane ou la Gold Coast",
              price: 15,
              priceLabel: "~15 €/p",
              transport: "🚗 Voiture / 🚶 Randonnée",
              lat: -28.1833,
              lng: 153.1333
            }
          ]
        },
        {
          id: "qld-whitsundays-tropiques-nord",
          label: "Whitsundays, Grande Barrière & Tropiques du Nord (Townsville à Cairns)",
          lat: -20.25,
          lng: 148.95,
          zoom: 7,
          activities: [
            {
              theme: "activite",
              title: "Grande Barrière de corail & îles Whitsundays (Whitehaven Beach, snorkeling ou voile)",
              summary: "Sortie en mer vers les récifs coralliens, plages de silice blanche et îles de l'archipel des Whitsundays.",
              duration: "Journée",
              departure: "Depuis Airlie Beach / Port Douglas / Cairns",
              price: 95,
              priceLabel: "~95 €/p",
              transport: "🚤 Bateau / Voilier",
              lat: -20.25,
              lng: 148.95
            },
            {
              theme: "parc",
              title: "Côte tropicale du Nord : Magnetic Island, Hinchinbrook, Atherton Tablelands & Daintree",
              summary: "Grandes étendues agricoles, savanes, cascades, îles granitiques et forêt tropicale humide au nord du Queensland.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Townsville, Ingham, Mareeba ou Cairns",
              price: 25,
              priceLabel: "~25 €/p",
              transport: "🚗 Voiture / ⛴️ Ferry",
              lat: -17.2659,
              lng: 145.4786
            }
          ]
        }
      ]
    },
    {
      id: "nsw",
      title: "État : 2. Nouvelle-Galles du Sud",
      mapLabel: "Nouvelle-Galles du Sud — Sydney, Blue Mountains & Intérieur",
      lat: -33.8688,
      lng: 151.2093,
      zoom: 6,
      intro: "Baie de Sydney, falaises et forêts des Blue Mountains, littoral et vastes plaines agricoles de l'intérieur.",
      islands: [
        {
          id: "nsw-sydney-blue-mountains",
          label: "Sydney & Blue Mountains",
          lat: -33.8688,
          lng: 151.2093,
          zoom: 10,
          activities: [
            {
              theme: "monument",
              title: "Baie de Sydney : Circular Quay, Opéra, Harbour Bridge & ferry vers Manly",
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
              title: "Blue Mountains (Katoomba, Three Sisters & sentiers en vallée)",
              summary: "Falaises de grès, forêts d'eucalyptus aux reflets bleutés, cascades et sentiers panoramiques à l'ouest de Sydney.",
              duration: "Journée",
              departure: "Depuis Sydney (gare Central)",
              price: 15,
              priceLabel: "~15 €/p",
              transport: "🚂 Train / 🚗 Voiture",
              lat: -33.7321,
              lng: 150.3119
            }
          ]
        },
        {
          id: "nsw-riverina-cote",
          label: "Côte NSW & Plaines de la Riverina",
          lat: -33.3944,
          lng: 145.5411,
          zoom: 7,
          activities: [
            {
              theme: "parc",
              title: "Traversée des grandes plaines agricoles & rivières de l'intérieur (Riverina)",
              summary: "Vastes horizons ruraux, cours d'eau bordés d'eucalyptus et routes panoramiques à travers les terres intérieures.",
              duration: "Demi-journée à Journée",
              departure: "Depuis les villes de la Riverina / intérieur NSW",
              price: 0,
              priceLabel: "Gratuit",
              transport: "🚗 Voiture",
              lat: -33.3944,
              lng: 145.5411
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
      lng: -144.9631,
      zoom: 6,
      intro: "Quartiers créatifs et parcs de Melbourne, falaises côtières de la Great Ocean Road, forêts et péninsules.",
      islands: [
        {
          id: "vic-melbourne-great-ocean-road",
          label: "Melbourne & Great Ocean Road",
          lat: -37.8136,
          lng: 144.9631,
          zoom: 9,
          activities: [
            {
              theme: "marche",
              title: "Melbourne : ruelles (laneways), street art, Queen Victoria Market & rives de la Yarra",
              summary: "Ambiance culturelle et vivante de Melbourne entre cafés, passages peints, marchés et parcs urbains.",
              duration: "2h30 à 4h",
              departure: "Depuis le centre de Melbourne (CBD)",
              price: 0,
              priceLabel: "Gratuit (hors achats)",
              transport: "🚋 Tram / 🚶 À pied",
              lat: -37.8136,
              lng: 144.9631
            },
            {
              theme: "point-de-vue",
              title: "Great Ocean Road : caps côtiers, forêts d'eucalyptus & Douze Apôtres",
              summary: "Route littorale spectaculaire longeant falaises calcaires, plages sauvages et forêts tempérées.",
              duration: "Journée (ou 2 jours)",
              departure: "Depuis Melbourne / Torquay",
              price: 25,
              priceLabel: "~25 €/p",
              transport: "🚗 Voiture / Excursion",
              lat: -38.6656,
              lng: 143.1047
            }
          ]
        }
      ]
    },
    {
      id: "wa",
      title: "État : 4. Australie-Occidentale",
      mapLabel: "Australie-Occidentale — Perth, Ningaloo & Kimberley",
      lat: -31.9505,
      lng: 115.8605,
      zoom: 5,
      intro: "Immense côte ouest entre océan Indien, plages sauvages, récifs accessibles depuis la plage, gorges et déserts.",
      islands: [
        {
          id: "wa-perth-ningaloo-kimberley",
          label: "Perth, Rottnest / Côte Ouest, Ningaloo & Kimberley",
          lat: -31.9505,
          lng: 115.8605,
          zoom: 6,
          activities: [
            {
              theme: "parc",
              title: "Perth : Kings Park, Swan River & plages de la côte ouest",
              summary: "Grand parc dominant la ville et le fleuve, suivi d'une balade côtière face à l'océan Indien.",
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
              title: "Ningaloo Reef & grands espaces du Nord-Ouest / Kimberley",
              summary: "Snorkeling le long du récif de Ningaloo et exploration de paysages spectaculaires et isolés.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Exmouth / Coral Bay / Broome",
              price: 85,
              priceLabel: "~85 €/p",
              transport: "🚗 Voiture / 🚤 Bateau / ✈️ Vol",
              lat: -21.9333,
              lng: 114.1167
            }
          ]
        }
      ]
    },
    {
      id: "nt",
      title: "Territoire : 5. Territoire du Nord",
      mapLabel: "Territoire du Nord — Uluru, Kakadu & Darwin",
      lat: -25.3444,
      lng: 131.0369,
      zoom: 5,
      intro: "Le Centre rouge et le Top End tropical : monolithes sacrés, gorges, zones humides, cascades et faune sauvage.",
      islands: [
        {
          id: "nt-uluru-kakadu-darwin",
          label: "Uluru / Kata Tjuta, Kakadu & Darwin",
          lat: -25.3444,
          lng: 131.0369,
          zoom: 6,
          activities: [
            {
              theme: "point-de-vue",
              title: "Uluru-Kata Tjuta au lever ou coucher du soleil & sentiers au pied du rocher",
              summary: "Monolithe emblématique du Centre rouge et dômes de Kata Tjuta dans des paysages désertiques saisissants.",
              duration: "Demi-journée à Journée",
              departure: "Depuis Yulara (Ayers Rock Resort)",
              price: 45,
              priceLabel: "~45 €/p",
              transport: "🚙 Voiture / Excursion / 🚶 Randonnée",
              lat: -25.3444,
              lng: 131.0369
            },
            {
              theme: "parc",
              title: "Parcs tropicaux du Top End (Kakadu / Litchfield) & front de mer de Darwin",
              summary: "Cascades, termitières géantes, zones humides et ambiance tropicale autour de Darwin.",
              duration: "Journée à Plusieurs jours",
              departure: "Depuis Darwin / Jabiru / Batchelor",
              price: 35,
              priceLabel: "~35 €/p",
              transport: "🚙 Voiture / Excursion",
              lat: -12.6711,
              lng: 132.8333
            }
          ]
        }
      ]
    }
  ]
};
