window.TRANSPORT_GUIDE_DATA = window.TRANSPORT_GUIDE_DATA || {};

window.TRANSPORT_GUIDE_DATA["australie"] = {
  countryId: "australie",
  countryTitle: "Se rendre & se déplacer en Australie",
  subtitle: "Conseils pratiques de terrain : location de voiture/van, vols intérieurs, bus longue distance, ferries/transports urbains et tarifs indicatifs en AUD et en €.",
  currency: {
    code: "AUD",
    symbol: "AUD"
  },
  generalTips: [
    {
      route: "Relier les États & grandes distances",
      bestChoice: "Vol intérieur (Qantas, Jetstar, Virgin Australia) ou Voiture / Campervan",
      modes: ["Avion", "Voiture"],
      howTo: "Les distances entre villes ou États sont immenses (ex. Sydney ↔ Cairns ≈ 2 400 km, Perth ↔ Sydney ≈ 3 900 km) : privilégier l'avion pour gagner du temps ou la voiture/van pour explorer les côtes et l'arrière-pays à son rythme.",
      priceLocal: "80 à 350 AUD (vol intérieur) | 50 à 120 AUD/jour (location véhicule)",
      priceEur: "~48 à 210 € (vol) | ~30 à 72 €/j (location)",
      alternatives: "Bus longue distance (Greyhound Australia) sur la côte est, mais les temps de trajet sont très longs.",
      localTip: "Conduite à gauche : anticipez les distances entre stations-service hors des zones urbaines et évitez de conduire à l'aube ou au crépuscule dans les zones fréquentées par la faune (kangourous, bétail)."
    },
    {
      route: "Déplacements urbains, plages & parcs proches",
      bestChoice: "Cartes de transport urbain, ferries & voiture pour les parcs/vergers",
      modes: ["Bus", "Ferry"],
      howTo: "Utiliser les cartes ou paiements sans contact locaux dans les grandes villes (Brisbane, Sydney, Melbourne, Perth, Adélaïde, Canberra, Hobart) et prévoir un véhicule pour les vergers, plages isolées et parcs nationaux.",
      priceLocal: "2 à 15 AUD (trajet urbain/ferry)",
      priceEur: "~1,20 à 9 €",
      alternatives: "Ferries et trams gratuits ou à tarif réduit selon les villes (ex. Free Tram Zone à Melbourne, ferries sur la rivière à Brisbane).",
      localTip: "Certaines pistes non goudronnées ou parcs tropicaux/désertiques nécessitent une bonne garde au sol ou un 4x4 selon la saison."
    }
  ],
  regions: {
    "cote-est": {
      label: "Côte Est & Sud-Est (Queensland, Nouvelle-Galles du Sud, Victoria & ACT)",
      islands: {
        "qld": [
          {
            route: "Sunshine Coast / Mooloolah Valley ↔ Brisbane, Noosa & Nord du Queensland",
            bestChoice: "Voiture / Van + Bus régional ou Vol intérieur vers le Nord",
            modes: ["Voiture", "Avion"],
            howTo: "La voiture est idéale autour de la Sunshine Coast, de Mooloolah Valley et des vergers/arrière-pays ; des vols relient Brisbane ou la Sunshine Coast à Townsville ou Cairns pour remonter vers les tropiques du Nord.",
            priceLocal: "10 à 45 AUD (bus/train régional) | 90 à 260 AUD (vol nord QLD)",
            priceEur: "~6 à 27 € | ~54 à 156 €",
            alternatives: "Bus TransLink / coachs interurbains le long du littoral et ferries vers les îles (Moreton, K'gari, Magnetic, Whitsundays).",
            localTip: "En été austral (décembre–mars), la chaleur et l'humidité augmentent nettement en remontant vers le nord du Queensland."
          }
        ],
        "nsw": [
          {
            route: "Sydney (Circular Quay / Manly) ↔ Blue Mountains, Côte & Intérieur NSW",
            bestChoice: "Ferry & Train (sans contact / Opal) ou Voiture",
            modes: ["Ferry", "Voiture"],
            howTo: "Prendre les ferries et trains de banlieue à Sydney, le train direct vers Katoomba / Blue Mountains (~2h), ou la voiture pour rejoindre les côtes, parcs et plaines de l'intérieur (Riverina).",
            priceLocal: "5 à 20 AUD (ferry/train)",
            priceEur: "~3 à 12 €",
            alternatives: "Cars longue distance pour les axes ruraux et côtiers.",
            localTip: "Vérifiez les travaux ferroviaires du week-end sur le réseau de Sydney et des Blue Mountains avant de partir."
          }
        ],
        "vic": [
          {
            route: "Melbourne ↔ Great Ocean Road, Grampians & Péninsules",
            bestChoice: "Tram/Train en ville + Voiture ou Excursion",
            modes: ["Voiture", "Bus"],
            howTo: "Trams et trains dans Melbourne, puis voiture de location pour parcourir la Great Ocean Road, les Grampians ou Wilsons Promontory à votre rythme.",
            priceLocal: "0 à 10 AUD (tram/train) | 60 à 130 AUD/j (voiture)",
            priceEur: "~0 à 6 € | ~36 à 78 €/j",
            alternatives: "Excursions organisées à la journée ou sur deux jours au départ de Melbourne.",
            localTip: "La météo côtière du Victoria peut changer rapidement : gardez toujours un coupe-vent."
          }
        ],
        "act": [
          {
            route: "Sydney / Melbourne ↔ Canberra (ACT) & déplacements autour du lac",
            bestChoice: "Bus interurbain / Voiture ou Vol + Vélo/Bus/Voiture",
            modes: ["Bus", "Voiture"],
            howTo: "Environ 3h à 3h30 en bus ou voiture depuis Sydney ; sur place, la voiture, le vélo ou le bus/tram permettent de relier le lac Burley Griffin, les musées et les collines.",
            priceLocal: "0 à 15 AUD (transports locaux) | 30 à 60 AUD (bus depuis Sydney)",
            priceEur: "~0 à 9 € | ~18 à 36 €",
            alternatives: "Vol court depuis Sydney, Melbourne ou Brisbane vers l'aéroport de Canberra.",
            localTip: "De nombreux musées et institutions nationales à Canberra sont gratuits."
          }
        ]
      }
    },
    "ouest-centre-sud": {
      label: "Grand Ouest, Centre Rouge, Sud & Tasmanie (WA, NT, SA & TAS)",
      islands: {
        "wa": [
          {
            route: "Perth → Sud-Ouest, Ningaloo Reef, Karijini & Kimberley",
            bestChoice: "Vol intérieur + Voiture / 4x4 ou Campervan",
            modes: ["Avion", "Voiture"],
            howTo: "Les distances en Australie-Occidentale sont considérables : combiner des vols intérieurs (vers Exmouth/Learmonth, Karratha ou Broome) avec une location de voiture ou de 4x4 sur place permet d'optimiser le temps.",
            priceLocal: "150 à 450 AUD (vol régional) | 70 à 160 AUD/j (véhicule)",
            priceEur: "~90 à 270 € | ~42 à 96 €/j",
            alternatives: "Ferry rapide vers Rottnest Island depuis Perth/Fremantle et road-trips en van.",
            localTip: "Emportez toujours une réserve d'eau potable et vérifiez les conditions routières avant d'emprunter des pistes isolées."
          }
        ],
        "nt": [
          {
            route: "Darwin / Alice Springs / Yulara → Uluru, Kakadu, Litchfield & Top End",
            bestChoice: "Vol intérieur + Voiture / Excursion locale",
            modes: ["Avion", "Voiture"],
            howTo: "Rejoindre Yulara (pour Uluru-Kata Tjuta) ou Darwin (pour Kakadu et le Top End) en avion, puis circuler en voiture de location ou via des sorties organisées.",
            priceLocal: "140 à 380 AUD (vol) | 75 à 150 AUD/j (voiture)",
            priceEur: "~84 à 228 € | ~45 à 90 €/j",
            alternatives: "Navettes locales à Yulara pour certains points de vue d'Uluru.",
            localTip: "Prévoyez beaucoup d'eau, une protection solaire efficace et démarrez tôt les marches par forte chaleur."
          }
        ],
        "sa": [
          {
            route: "Adélaïde → Kangaroo Island, Vignobles, Flinders Ranges & Coober Pedy",
            bestChoice: "Voiture + Ferry (Cape Jervis → Penneshaw) ou Vol intérieur",
            modes: ["Voiture", "Ferry"],
            howTo: "Louer une voiture à Adélaïde pour explorer les vignobles, la péninsule de Fleurieu, les Flinders Ranges ou l'outback, et prendre le ferry depuis Cape Jervis vers Kangaroo Island (~45 min).",
            priceLocal: "50 à 110 AUD (ferry passager/véhicule) | 60 à 130 AUD/j (voiture)",
            priceEur: "~30 à 66 € | ~36 à 78 €/j",
            alternatives: "Vol court d'Adélaïde vers Kingscote (Kangaroo Island) ou Coober Pedy.",
            localTip: "Réservez le ferry pour Kangaroo Island à l'avance si vous embarquez une voiture."
          }
        ],
        "tas": [
          {
            route: "Hobart / Launceston → Freycinet, Cradle Mountain & Côte Ouest",
            bestChoice: "Voiture / Campervan ou Vol vers Hobart/Launceston + Voiture",
            modes: ["Avion", "Voiture"],
            howTo: "Rejoindre Hobart ou Launceston en avion (ou via le ferry Spirit of Tasmania depuis Melbourne), puis circuler en voiture pour relier les parcs nationaux et côtes de l'île.",
            priceLocal: "60 à 130 AUD/j (voiture) | 70 à 220 AUD (vol continental)",
            priceEur: "~36 à 78 €/j | ~42 à 132 €",
            alternatives: "Navette du parc à Cradle Mountain en haute saison (les véhicules privés sont parfois limités sur le tronçon final).",
            localTip: "Les temps de parcours en Tasmanie sont souvent plus longs que la distance ne le laisse croire en raison des routes sinueuses et montagneuses."
          }
        ]
      }
    }
  }
};
