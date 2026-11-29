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
      howTo: "Utiliser les cartes ou paiements sans contact locaux dans les grandes villes (Brisbane, Sydney, Melbourne, Perth) et prévoir un véhicule pour les vergers, plages isolées et parcs nationaux.",
      priceLocal: "2 à 15 AUD (trajet urbain/ferry)",
      priceEur: "~1,20 à 9 €",
      alternatives: "Ferries et trams gratuits ou à tarif réduit selon les villes (ex. Free Tram Zone à Melbourne, ferries sur la rivière à Brisbane).",
      localTip: "Certaines pistes non goudronnées ou parcs tropicaux/désertiques nécessitent une bonne garde au sol ou un 4x4 selon la saison."
    }
  ],
  regions: {
    "cote-est": {
      label: "Côte Est & Sud-Est (Queensland, Nouvelle-Galles du Sud & Victoria)",
      islands: {
        "qld": [
          {
            route: "Sunshine Coast / Mooloolah Valley ↔ Brisbane, Noosa & Nord du Queensland",
            bestChoice: "Voiture / Van + Bus régional ou Vol intérieur vers le Nord",
            modes: ["Voiture", "Avion"],
            howTo: "La voiture est idéale autour de la Sunshine Coast, de Mooloolah Valley et des vergers/arrière-pays ; des vols relient Brisbane ou la Sunshine Coast à Townsville ou Cairns pour remonter vers les tropiques du Nord.",
            priceLocal: "10 à 45 AUD (bus/train régional) | 90 à 260 AUD (vol nord QLD)",
            priceEur: "~6 à 27 € | ~54 à 156 €",
            alternatives: "Bus TransLink / coachs interurbains le long du littoral.",
            localTip: "En été austral (décembre–mars), la chaleur et l'humidité augmentent nettement en remontant vers le nord du Queensland."
          }
        ],
        "nsw": [
          {
            route: "Sydney (Circular Quay / Manly) ↔ Blue Mountains & Intérieur NSW",
            bestChoice: "Ferry & Train (Opal / sans contact) ou Voiture",
            modes: ["Ferry", "Voiture"],
            howTo: "Prendre les ferries et trains de banlieue à Sydney, le train direct vers Katoomba / Blue Mountains (~2h), ou la voiture pour rejoindre les routes de l'intérieur (Riverina) et les parcs.",
            priceLocal: "5 à 20 AUD (ferry/train)",
            priceEur: "~3 à 12 €",
            alternatives: "Cars longue distance pour les axes ruraux.",
            localTip: "Vérifiez les travaux ferroviaires du week-end sur le réseau de Sydney et des Blue Mountains avant de partir."
          }
        ],
        "vic": [
          {
            route: "Melbourne ↔ Great Ocean Road",
            bestChoice: "Tram/Train en ville + Voiture ou Excursion sur la Great Ocean Road",
            modes: ["Voiture", "Bus"],
            howTo: "Trams et trains dans Melbourne, puis voiture de location pour parcourir la Great Ocean Road à votre rythme en vous arrêtant aux caps, forêts et belvédères.",
            priceLocal: "0 à 10 AUD (tram/train) | 60 à 130 AUD/j (voiture)",
            priceEur: "~0 à 6 € | ~36 à 78 €/j",
            alternatives: "Excursions à la journée ou sur deux jours au départ de Melbourne.",
            localTip: "La météo côtière du Victoria peut changer rapidement : gardez toujours un coupe-vent."
          }
        ]
      }
    },
    "ouest-centre": {
      label: "Grand Ouest & Centre Rouge (Australie-Occidentale & Territoire du Nord)",
      islands: {
        "wa": [
          {
            route: "Perth → Côte Ouest, Ningaloo Reef & Kimberley",
            bestChoice: "Vol intérieur + Voiture / 4x4 ou Campervan",
            modes: ["Avion", "Voiture"],
            howTo: "Les distances en Australie-Occidentale sont considérables : combiner des vols intérieurs (vers Exmouth/Learmonth ou Broome) avec une location de voiture ou de 4x4 sur place permet d'optimiser le temps.",
            priceLocal: "150 à 450 AUD (vol régional) | 70 à 160 AUD/j (véhicule)",
            priceEur: "~90 à 270 € | ~42 à 96 €/j",
            alternatives: "Grands road-trips en van ou campervan si vous disposez de plusieurs semaines.",
            localTip: "Emportez toujours une réserve d'eau potable et vérifiez les conditions routières avant d'emprunter des pistes isolées."
          }
        ],
        "nt": [
          {
            route: "Darwin / Alice Springs / Yulara → Uluru, Kakadu & Top End",
            bestChoice: "Vol intérieur + Voiture / Excursion locale",
            modes: ["Avion", "Voiture"],
            howTo: "Rejoindre Yulara (pour Uluru-Kata Tjuta) ou Darwin (pour Kakadu et le Top End) en avion, puis circuler en voiture de location ou via des sorties organisées.",
            priceLocal: "140 à 380 AUD (vol) | 75 à 150 AUD/j (voiture)",
            priceEur: "~84 à 228 € | ~45 à 90 €/j",
            alternatives: "Navettes locales à Yulara pour certains points de vue d'Uluru.",
            localTip: "Prévoyez beaucoup d'eau, une protection solaire efficace et démarrez tôt les marches par forte chaleur."
          }
        ]
      }
    }
  }
};
