window.TRANSPORT_GUIDE_DATA = window.TRANSPORT_GUIDE_DATA || {};

window.TRANSPORT_GUIDE_DATA["laos"] = {
  countryId: "laos",
  countryTitle: "Se rendre & se déplacer au Laos",
  subtitle: "Conseils pratiques de terrain : train à grande vitesse Laos-Chine (LCR), bus & minivans, bateaux fluviaux (Mékong & Nam Ou), tuk-tuks, scooters et tarifs indicatifs en LAK et en €.",
  currency: {
    code: "LAK",
    symbol: "₭"
  },
  generalTips: [
    {
      route: "Liaisons longue distance (Nord, Centre & Sud)",
      bestChoice: "Train Laos-Chine (LCR), bus VIP / minivans ou vols intérieurs",
      modes: ["Train", "Bus", "Avion"],
      howTo: "Le train relie efficacement Vientiane, Vang Vieng et Luang Prabang (réserver quelques jours à l'avance via LCR Ticket ou agence). Pour le grand nord ou le sud (Paksé, Champasak, 4 000 Îles), combiner bus VIP/minivans de nuit ou vols intérieurs.",
      priceLocal: "120 000 à 2 200 000 ₭ (selon train, bus ou vol)",
      priceEur: "~5 à 95 €",
      alternatives: "Bateaux lents (slow boats) sur le Mékong entre Huay Xai et Luang Prabang (souvent sur 2 jours avec nuit à Pakbeng).",
      localTip: "Les gares du train LCR sont situées à l'écart des centres-villes (notamment à Luang Prabang et Vang Vieng) : prévoyez 30 à 45 minutes d'avance et votre transfert en minivan/tuk-tuk."
    },
    {
      route: "Déplacements locaux, rivières & îles fluviales",
      bestChoice: "Tuk-tuks / songthaews, bateaux locaux, vélos & location de scooter",
      modes: ["Bateau", "Taxi", "Vélo"],
      howTo: "Dans les villes (Luang Prabang, Vientiane, Vang Vieng), négocier le tarif du tuk-tuk avant de monter ou utiliser des applications locales/chauffeurs connus ; à vélo sur les îles fluviales comme Don Det et Don Khon.",
      priceLocal: "35 000 à 350 000 ₭ (trajet local ou bateau partagé)",
      priceEur: "~1,50 à 15 €",
      alternatives: "Location de scooter ou moto (environ 150 000 à 250 000 ₭/jour) pour le plateau des Bolovens ou les boucles karstiques, en vérifiant l'état des freins et des pneus.",
      localTip: "Ayez toujours des billets de kip lao (LAK) en petites et moyennes coupures pour les petits paiements, marchés, entrées de sites et tuk-tuks."
    }
  ],
  regions: {
    "luang-prabang": {
      label: "Région : 1. Luang Prabang",
      islands: {
        "lp-cite-royale-mekong": [
          {
            route: "Aéroport (LPQ) ou Gare LCR → Centre de Luang Prabang & vieille ville",
            bestChoice: "Minivan partagé / Tuk-tuk ou location de vélo sur place",
            modes: ["Taxi", "Vélo", "À pied"],
            howTo: "L'aéroport est à quelques minutes du centre ; la gare ferroviaire est à ~12–15 km au sud. Dans la presqu'île historique, la marche à pied et le vélo sont idéaux pour relier les temples, le mont Phousi et les marchés.",
            priceLocal: "50 000 à 250 000 ₭",
            priceEur: "~2 à 10,50 €",
            alternatives: "Location de vélo à la journée ou tuk-tuk pour rejoindre les ateliers de tissage / papier Sa (Ban Xang Khong).",
            localTip: "Partez tôt le matin pour le Tak Bat et le marché matinal : les températures sont douces et les rues encore calmes."
          }
        ],
        "lp-kuang-si-mekong": [
          {
            route: "Luang Prabang → Cascades de Kuang Si, Tad Sae & Mékong / Pak Ou",
            bestChoice: "Minivan partagé / Tuk-tuk ou bateau fluvial",
            modes: ["Bus", "Bateau"],
            howTo: "Minivans ou tuk-tuks vers Kuang Si (~45 min à 1h de route sinueuse). Pour Tad Sae, court trajet en minivan/tuk-tuk jusqu'à l'embarcadère de la Nam Khan puis pirogue/bateau. Pour le Mékong et Pak Ou, embarquement sur les quais de Luang Prabang.",
            priceLocal: "120 000 à 587 500 ₭",
            priceEur: "~5 à 25 €",
            alternatives: "Scooter pour les conducteurs à l'aise sur la route de Kuang Si, ou bateau privatif au coucher du soleil sur le Mékong.",
            localTip: "Vérifiez le niveau d'eau saisonnier pour Tad Sae et le Mékong (plus bas en fin de saison sèche, plus soutenu en saison des pluies)."
          }
        ]
      }
    },
    "nord-nong-khiaw-xiangkhouang": {
      label: "Région : 2. Nord, Nong Khiaw, Luang Namtha & Xiangkhouang",
      islands: {
        "nong-khiaw-muang-ngoy": [
          {
            route: "Luang Prabang → Nong Khiaw → Muang Ngoy (rivière Nam Ou)",
            bestChoice: "Bus / Minivan vers Nong Khiaw + bateau local sur la Nam Ou",
            modes: ["Bus", "Bateau"],
            howTo: "Comptez ~3h30 à 4h30 de route montagneuse entre Luang Prabang et Nong Khiaw. De Nong Khiaw, des bateaux locaux remontent la rivière Nam Ou vers Muang Ngoy (~1h à 1h30 selon horaires et niveau d'eau).",
            priceLocal: "150 000 à 470 000 ₭",
            priceEur: "~6,50 à 20 €",
            alternatives: "Kayak sur la Nam Ou au départ de Nong Khiaw ou Muang Ngoy.",
            localTip: "Les horaires des bateaux sur la Nam Ou dépendent du remplissage et de la saison : renseignez-vous la veille à l'embarcadère."
          }
        ],
        "luang-namtha-nam-ha": [
          {
            route: "Luang Prabang / Huay Xai → Luang Namtha & Parc de Nam Ha",
            bestChoice: "Bus / Minivan + guide local / 4x4 pour les zones forestières",
            modes: ["Bus", "Voiture", "À pied"],
            howTo: "Trajets routiers de montagne dans le nord-ouest (souvent longs et sinueux). Les treks dans le parc de Nam Ha s'organisent avec des guides locaux enregistrés depuis Luang Namtha.",
            priceLocal: "350 000 à 2 232 500 ₭",
            priceEur: "~15 à 95 €",
            alternatives: "Vol intérieur ou bateau sur le Mékong vers Huay Xai selon votre itinéraire nord-ouest.",
            localTip: "Prévoyez de bonnes chaussures adhérentes, de l'eau en quantité et une lampe frontale pour les marches en forêt."
          }
        ],
        "plaine-des-jarres-xiangkhouang": [
          {
            route: "Luang Prabang / Vang Vieng → Phonsavan & Plaine des Jarres",
            bestChoice: "Bus / Minivan + voiture ou moto locale sur place",
            modes: ["Bus", "Voiture"],
            howTo: "La route vers Phonsavan traverse des reliefs d'altitude. Sur place, les sites principaux de la Plaine des Jarres (Sites 1, 2 et 3) sont dispersés : voiture avec chauffeur, moto ou excursion groupée facilitent l'enchaînement.",
            priceLocal: "250 000 à 550 000 ₭",
            priceEur: "~10,50 à 23,50 €",
            alternatives: "Location de scooter pour les trajets autour de Phonsavan.",
            localTip: "Restez strictement sur les sentiers balisés autour des sites de la Plaine des Jarres."
          }
        ]
      }
    },
    "vang-vieng": {
      label: "Région : 3. Vang Vieng",
      islands: {
        "vv-vallee-lagons": [
          {
            route: "Vientiane ou Luang Prabang → Vang Vieng & lagons / grottes de la vallée",
            bestChoice: "Train LCR ou Minivan + scooter / tuk-tuk / vélo",
            modes: ["Train", "Bus", "Vélo"],
            howTo: "Environ 1h en train LCR depuis Vientiane ou Luang Prabang (hors accès gare). Dans la vallée, la location de scooter, de vélo ou le tuk-tuk permet de rejoindre les Blue Lagoons, les grottes et les belvédères.",
            priceLocal: "120 000 à 470 000 ₭ (hors montgolfière)",
            priceEur: "~5 à 20 €",
            alternatives: "Kayak, tubing ou bateau sur la rivière Nam Song, et vols en montgolfière à l'aube avec navette incluse.",
            localTip: "Les pistes menant à certains lagons et belvédères peuvent être caillouteuses ou boueuses après la pluie : roulez prudemment."
          }
        ]
      }
    },
    "vientiane": {
      label: "Région : 4. Vientiane & Boucle de Thakhek / Kong Lor",
      islands: {
        "vientiane-centre-xieng-khouan": [
          {
            route: "Aéroport (VTE) / Gare LCR → Centre de Vientiane, Pha That Luang & Xieng Khuan",
            bestChoice: "Tuk-tuk, bus local ou voiture / taxi",
            modes: ["Taxi", "Bus", "À pied"],
            howTo: "Le centre-ville et les berges du Mékong se parcourent facilement à pied ou en tuk-tuk. Pour Xieng Khuan (Parc des Bouddhas, ~25 km), prendre un bus local (notamment vers Tha Deua), un tuk-tuk négocié ou une voiture.",
            priceLocal: "60 000 à 250 000 ₭",
            priceEur: "~2,50 à 10,50 €",
            alternatives: "Location de scooter ou de vélo pour relier Patuxai, Pha That Luang et les temples du centre.",
            localTip: "Convenez toujours du tarif aller ou aller-retour avec le chauffeur de tuk-tuk avant le départ."
          }
        ],
        "thakhek-kong-lor": [
          {
            route: "Vientiane / Savannakhet → Thakhek & Vallée / Grotte de Kong Lor",
            bestChoice: "Bus / Minivan + scooter ou voiture pour la boucle",
            modes: ["Bus", "Voiture", "Bateau"],
            howTo: "Bus de ligne ou minivans vers Thakhek, point de départ habituel de la boucle karstique. La traversée de la grotte de Kong Lor se fait en petite barque motorisée à l'arrivée sur site.",
            priceLocal: "250 000 à 1 057 500 ₭",
            priceEur: "~10,50 à 45 €",
            alternatives: "Voiture de location pour plus de confort sur les tronçons ruraux de la boucle.",
            localTip: "Pour la grotte de Kong Lor, prévoyez des vêtements pouvant être éclaboussés et des chaussures adaptées à l'eau/roche."
          }
        ]
      }
    },
    "sud-bolovens-champasak": {
      label: "Région : 5. Sud, Bolovens & Champasak",
      islands: {
        "sud-bolovens-vat-phou": [
          {
            route: "Paksé → Plateau des Bolovens (Tad Fane, Tad Yuang, Paksong) & Vat Phou (Champasak)",
            bestChoice: "Scooter / Moto ou voiture de location",
            modes: ["Voiture", "Bus"],
            howTo: "Depuis Paksé, la boucle des Bolovens se fait très bien en 1 à 3 jours en scooter, moto ou voiture. Pour Vat Phou près de Champasak, compter ~45 min à 1h de route depuis Paksé en voiture, tuk-tuk ou bus local.",
            priceLocal: "150 000 à 450 000 ₭ / jour",
            priceEur: "~6,50 à 19 € / jour",
            alternatives: "Bus/minivans locaux sur les axes principaux entre Paksé, Paksong et Champasak.",
            localTip: "Le plateau des Bolovens est plus élevé et plus frais que la vallée du Mékong : gardez une petite laine le matin ou en fin de journée."
          }
        ],
        "sud-si-phan-don": [
          {
            route: "Paksé → Nakasang / Ban Mai → Don Det & Don Khon (Si Phan Don)",
            bestChoice: "Minivan/bus jusqu'à l'embarcadère + bateau traversier + vélo à pied",
            modes: ["Bus", "Bateau", "Vélo"],
            howTo: "Trajet routier d'environ 2h30 à 3h30 depuis Paksé vers l'embarcadère (Nakasang/Ban Mai), puis courte traversée en bateau vers Don Det ou Don Khon. Sur les îles, circuler à vélo ou à pied.",
            priceLocal: "180 000 à 450 000 ₭",
            priceEur: "~7,50 à 19 €",
            alternatives: "Bateau local pour rejoindre les chutes de Khone Phapheng ou observer les dauphins au sud de Don Khon.",
            localTip: "Les chemins des 4 000 Îles sont en terre ou sable : un vélo avec de bons pneus est plus confortable qu'un vélo de ville étroit."
          }
        ]
      }
    }
  }
};
