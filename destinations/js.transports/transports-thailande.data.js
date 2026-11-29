window.TRANSPORT_GUIDE_DATA = window.TRANSPORT_GUIDE_DATA || {};

window.TRANSPORT_GUIDE_DATA["thailande"] = {
  countryId: "thailande",
  countryTitle: "Se rendre & se déplacer en Thaïlande",
  subtitle: "Conseils pratiques de terrain : trains de nuit, bus & minivans, songthaews, BTS/MRT/bateaux fluviaux, ferries insulaires et tarifs indicatifs en THB et en €.",
  currency: {
    code: "THB",
    symbol: "THB"
  },
  generalTips: [
    {
      route: "Liaisons longue distance (Nord, Centre & Sud)",
      bestChoice: "Train de nuit (SRT), bus VIP (12Go / gares routières) ou vol intérieur",
      modes: ["Bus", "Avion"],
      howTo: "Réserver à l'avance les couchettes 1re/2e classe pour Chiang Mai ou Surat Thani (via D-Ticket / 12Go). Pour les longues distances (ex. Bangkok ↔ Chiang Mai, Phuket ou Krabi), les vols intérieurs low-cost font gagner une journée entière.",
      priceLocal: "350 à 2 500 THB (selon train, bus ou vol)",
      priceEur: "~9,50 à 68 €",
      alternatives: "Combinaisons bus + ferry (Lomprayah, Raja Ferry, Phantip) vendues en billet unique vers les îles du Golfe et de la mer d'Andaman.",
      localTip: "Dans les trains et bus climatisés de nuit, la climatisation est très forte : gardez toujours un pull et des chaussettes dans votre sac cabine."
    },
    {
      route: "Déplacements urbains, parcs & îles",
      bestChoice: "Songthaews, tuk-tuks, Grab/Bolt, location de scooter & ferries",
      modes: ["Taxi", "Ferry"],
      howTo: "Utiliser Grab ou Bolt en ville (Bangkok, Chiang Mai, Phuket) pour un tarif fixe sans négociation ; sur les îles et petites villes, privilégier les songthaews partagés ou la location de scooter.",
      priceLocal: "15 à 300 THB (trajet urbain/local)",
      priceEur: "~0,40 à 8 €",
      alternatives: "Location de scooter (200–350 THB/jour) avec permis international + mention moto obligatoire et casque systématique.",
      localTip: "Ne laissez jamais votre passeport original en caution pour un scooter ou un kayak : proposez une copie + caution en espèces."
    }
  ],
  regions: {
    "centre-plaines": {
      label: "Centre & Plaines historiques (Bangkok, Ayutthaya, Kanchanaburi, Ratchaburi & Phetchaburi)",
      islands: {
        "bangkok": [
          {
            route: "Aéroport Suvarnabhumi (BKK) ou Don Mueang (DMK) → Centre de Bangkok",
            bestChoice: "Airport Rail Link (depuis BKK) / Train SRT Red Line (depuis DMK) ou Taxi/Grab",
            modes: ["Bus", "Taxi"],
            howTo: "Depuis BKK, prendre l'Airport Rail Link jusqu'à Phaya Thai ou Makkasan (correspondance BTS/MRT) en ~30 min ; depuis DMK, prendre la ligne rouge SRT vers Bang Sue ou un taxi officiel au compteur.",
            priceLocal: "35 à 450 THB",
            priceEur: "~1 à 12 €",
            alternatives: "Bus express aéroport (A1/A2 depuis DMK, S1 vers Khao San depuis BKK).",
            localTip: "Aux heures de pointe (7h30–10h et 16h30–20h), le rail (BTS/MRT/ARL) est bien plus rapide que la route."
          },
          {
            route: "Circuler dans Bangkok (Rattanakosin, Chinatown, Siam, Sukhumvit)",
            bestChoice: "BTS Skytrain, MRT Métro & Bateaux express Chao Phraya",
            modes: ["Bateau", "À pied"],
            howTo: "Combiner MRT (notamment stations Sanam Chai et Wat Mangkon pour le vieux Bangkok et Chinatown) et les bateaux express sur le fleuve Chao Phraya (drapeau orange ou bateau touristique bleu).",
            priceLocal: "16 à 60 THB / trajet",
            priceEur: "~0,45 à 1,60 € / trajet",
            alternatives: "Grab / Bolt ou tuk-tuk (toujours fixer le prix avant de monter en tuk-tuk).",
            localTip: "Pour traverser le fleuve entre Wat Pho (Tha Tien) et Wat Arun, utilisez le petit bac traversier (5 THB)."
          }
        ],
        "ayutthaya": [
          {
            route: "Bangkok → Ayutthaya & tour des temples",
            bestChoice: "Train depuis Krung Thep Aphiwat (Bang Sue) ou Minivan depuis Mo Chit",
            modes: ["Bus", "Taxi"],
            howTo: "Trajet d'environ 1h à 1h30 en train ou minivan. Sur place, louer un vélo près de la gare ou négocier un tuk-tuk à l'heure pour enchaîner les temples.",
            priceLocal: "20 à 80 THB (train/van) + 60–300 THB/h (vélo/tuk-tuk)",
            priceEur: "~0,55 à 8 €",
            alternatives: "Excursion fluviale en fin d'après-midi autour de l'île d'Ayutthaya.",
            localTip: "Le parc historique d'Ayutthaya est très étendu et exposé au soleil : démarrez tôt le matin ou en fin d'après-midi."
          }
        ],
        "kanchanaburi": [
          {
            route: "Bangkok → Kanchanaburi, Cascades d'Erawan & Hellfire Pass",
            bestChoice: "Train depuis Thonburi ou Minivan + Bus local",
            modes: ["Bus", "Voiture"],
            howTo: "Minivans fréquents depuis Bangkok (Sai Tai Mai / Mo Chit, ~2h30) ou train pittoresque depuis Thonburi. Depuis la gare routière de Kanchanaburi, bus locaux vers Erawan (~1h30) et Nam Tok/Sai Yok.",
            priceLocal: "50 à 180 THB / trajet",
            priceEur: "~1,35 à 5 € / trajet",
            alternatives: "Voiture de location pour relier facilement Erawan, Huay Mae Khamin et Sai Yok dans la même journée.",
            localTip: "Vérifiez l'horaire du dernier bus retour depuis le parc d'Erawan (souvent autour de 16h–17h)."
          }
        ],
        "ratchaburi-phetchaburi": [
          {
            route: "Bangkok → Damnoen Saduak, Mae Klong & Phetchaburi / Kaeng Krachan",
            bestChoice: "Minivan / Train local + Songthaew",
            modes: ["Bus", "Taxi"],
            howTo: "Minivans depuis Bangkok (Sai Tai Mai / Ekkamai) vers Mae Klong, Damnoen Saduak ou Phetchaburi (~1h30 à 2h30), puis songthaews locaux vers Khao Wang ou les grottes.",
            priceLocal: "40 à 180 THB / trajet",
            priceEur: "~1,10 à 5 € / trajet",
            alternatives: "Voiture de location pour rejoindre le parc national de Kaeng Krachan.",
            localTip: "Pour voir le train traverser le marché de Mae Klong, vérifiez les horaires précis des arrivées/départs en gare."
          }
        ]
      }
    },
    "nord-culturel": {
      label: "Nord montagneux & Cités historiques (Chiang Mai, Chiang Rai, Mae Hong Son, Sukhothai)",
      islands: {
        "chiang-mai": [
          {
            route: "Bangkok → Chiang Mai & déplacements locaux (Doi Suthep, Doi Inthanon, Mae Kampong)",
            bestChoice: "Train de nuit / Vol intérieur + Songthaew rouge / Scooter / Grab",
            modes: ["Avion", "Taxi"],
            howTo: "Vol de 1h15 ou train de nuit depuis Bangkok. À Chiang Mai, les songthaews rouges partagés desservent la vieille ville et montent à Doi Suthep (départ devant le zoo ou Chang Phueak).",
            priceLocal: "30 à 150 THB (songthaew local)",
            priceEur: "~0,80 à 4 €",
            alternatives: "Chauffeur privé à la journée ou excursion partagée pour Doi Inthanon et Mae Kampong.",
            localTip: "Les routes vers Doi Suthep, Doi Inthanon et Mae Kampong sont raides et sinueuses : ne montez en scooter que si vous êtes très à l'aise."
          }
        ],
        "chiang-rai": [
          {
            route: "Chiang Mai → Chiang Rai & visites autour de la province",
            bestChoice: "Bus GreenBus + Scooter / Grab / Chauffeur",
            modes: ["Bus", "Voiture"],
            howTo: "Les bus GreenBus relient Chiang Mai à Chiang Rai en ~3h15 à 3h45 (réserver en avance). Sur place, Grab, scooter ou voiture permettent de relier le Temple Blanc, le Temple Bleu, la Maison Noire et les plantations de thé.",
            priceLocal: "200 à 380 THB (GreenBus)",
            priceEur: "~5,50 à 10,50 €",
            alternatives: "Bus locaux depuis l'ancienne gare routière de Chiang Rai vers Mae Sai ou le Triangle d'Or.",
            localTip: "Chiang Rai possède deux gares routières (Terminal 1 en centre-ville pour les bus locaux, Terminal 2 au sud pour les bus longue distance)."
          }
        ],
        "mae-hong-son": [
          {
            route: "Chiang Mai → Pai & Boucle de Mae Hong Son (Ban Rak Thai, Pang Ung)",
            bestChoice: "Minivan Prempracha (762 virages) + Scooter / Voiture",
            modes: ["Bus", "Voiture"],
            howTo: "Minivans réguliers depuis Chiang Mai (Arcade Bus Terminal) vers Pai (~3h à 3h30) puis vers Mae Hong Son (~3h30 à 4h). Sur place, scooter ou voiture pour Ban Rak Thai, Pang Ung et Tham Lod.",
            priceLocal: "150 à 350 THB (minivan)",
            priceEur: "~4 à 9,50 €",
            alternatives: "Vol court depuis Chiang Mai vers Mae Hong Son ou location de voiture pour boucler l'itinéraire.",
            localTip: "La route entre Chiang Mai et Pai compte 762 virages : prévoyez un médicament contre le mal des transports si vous y êtes sensible."
          }
        ],
        "sukhothai": [
          {
            route: "Bangkok / Chiang Mai → Sukhothai & Si Satchanalai",
            bestChoice: "Bus longue distance + Songthaew + Vélo",
            modes: ["Bus", "Vélo"],
            howTo: "Bus depuis Bangkok (~6h30) ou Chiang Mai (~5h30) jusqu'à New Sukhothai, puis songthaew bleu (~20 min) vers Old Sukhothai. Location de vélo à l'entrée du parc historique.",
            priceLocal: "30 THB (songthaew) + 30–50 THB/jour (vélo)",
            priceEur: "~0,80 à 2,20 €",
            alternatives: "Bus local entre Sukhothai et Si Satchanalai (~1h15) ou voiture de location.",
            localTip: "Louez un vélo avec panier et antivol dès l'ouverture à 6h30 pour parcourir les temples dans la fraîcheur et la belle lumière."
          }
        ]
      }
    },
    "isan-golfe-est": {
      label: "Isan & Golfe Est (Nakhon Ratchasima / Khao Yai, Chonburi, Trat & Prachuap Khiri Khan)",
      islands: {
        "nakhon-ratchasima": [
          {
            route: "Bangkok → Pak Chong / Parc national de Khao Yai & Phimai",
            bestChoice: "Train ou Minivan vers Pak Chong + Voiture / Excursion",
            modes: ["Bus", "Voiture"],
            howTo: "Train ou minivan depuis Bangkok jusqu'à Pak Chong (~2h30 à 3h). À l'intérieur du parc national de Khao Yai, il n'y a pas de transports publics : il faut louer un véhicule ou passer par un guide/excursion.",
            priceLocal: "100 à 220 THB (Bangkok–Pak Chong)",
            priceEur: "~2,70 à 6 €",
            alternatives: "Bus locaux entre Pak Chong, Korat (Nakhon Ratchasima) et Phimai.",
            localTip: "Faites le plein d'essence à Pak Chong avant d'entrer dans le parc de Khao Yai."
          }
        ],
        "chonburi": [
          {
            route: "Bangkok → Pattaya, Sanctuaire de la Vérité, Bang Saen & Koh Si Chang",
            bestChoice: "Bus depuis Ekkamai / Mo Chit + Songthaew + Ferry",
            modes: ["Bus", "Ferry"],
            howTo: "Bus fréquents depuis Bangkok Ekkamai vers Pattaya ou Si Racha (~2h). Pour Koh Si Chang, prendre le bateau depuis Koh Loy Pier à Si Racha (45 min) ; pour Koh Larn, ferry depuis Bali Hai Pier.",
            priceLocal: "120 à 160 THB (bus) + 30–60 THB (ferry)",
            priceEur: "~3,30 à 6 €",
            alternatives: "Grab / Bolt dans l'agglomération de Pattaya et Bang Saen.",
            localTip: "À Pattaya, les songthaews bleu foncé suivent des boucles fixes pour 10 à 20 THB : sonnez pour descendre."
          }
        ],
        "trat": [
          {
            route: "Bangkok → Trat (Laem Ngop / Laem Sok) → Koh Chang, Koh Mak & Koh Kood",
            bestChoice: "Bus / Vol vers Trat + Ferry ou Speedboat",
            modes: ["Bus", "Ferry"],
            howTo: "Bus depuis Bangkok Ekkamai (~5h à 5h30) ou vol Bangkok Airways vers Trat. Ferry depuis Ao Thammachat vers Koh Chang (~30 min) ; speedboat depuis Laem Sok vers Koh Mak (~45 min) et Koh Kood (~1h15).",
            priceLocal: "80 THB (ferry Koh Chang) à 600 THB (speedboat Koh Kood)",
            priceEur: "~2,20 à 16,50 €",
            alternatives: "Billets combinés bus/van + ferry depuis Bangkok ou Pattaya.",
            localTip: "Les routes de Koh Chang et Koh Kood comportent des pentes raides et virages serrés : soyez très prudent en scooter."
          }
        ],
        "prachuap-khiri-khan": [
          {
            route: "Bangkok → Hua Hin, Khao Sam Roi Yot & Prachuap Khiri Khan",
            bestChoice: "Train ou Minivan + Scooter / Voiture",
            modes: ["Bus", "Voiture"],
            howTo: "Trains et minivans réguliers depuis Bangkok vers Hua Hin (~3h à 4h) et Prachuap Khiri Khan (~4h30). Pour Sam Roi Yot (grotte de Phraya Nakhon), louer un scooter ou prendre un taxi/excursion depuis Hua Hin ou Pranburi.",
            priceLocal: "100 à 250 THB (train/minivan)",
            priceEur: "~2,70 à 6,80 €",
            alternatives: "Songthaews verts et Grab dans la zone urbaine de Hua Hin.",
            localTip: "Pour Phraya Nakhon, un court trajet en bateau depuis Bang Pu évite la première colline avant la montée vers la grotte."
          }
        ]
      }
    },
    "sud-golfe": {
      label: "Sud — Golfe de Thaïlande (Surat Thani, Khao Sok, Koh Samui, Koh Phangan & Koh Tao)",
      islands: {
        "surat-thani": [
          {
            route: "Bangkok / Phuket / Krabi → Khao Sok & Lac de Cheow Lan",
            bestChoice: "Bus / Minivan + Bateau long-tail depuis l'embarcadère Ratchaprapha",
            modes: ["Bus", "Bateau"],
            howTo: "Minivans et bus directs entre Surat Thani, Khao Lak, Phuket ou Krabi et le village de Khao Sok (~1h30 à 4h). Pour le lac de Cheow Lan, rejoindre le barrage Ratchaprapha (à ~1h du village) puis embarquer en long-tail boat.",
            priceLocal: "150 à 450 THB (bus/van)",
            priceEur: "~4 à 12 €",
            alternatives: "Transferts organisés par les hébergements flottants du lac.",
            localTip: "Prévoyez du liquide (THB) pour payer le droit d'entrée du parc national et la taxe municipale à l'embarcadère du barrage."
          },
          {
            route: "Surat Thani / Chumphon → Koh Samui, Koh Phangan & Koh Tao",
            bestChoice: "Catamaran rapide (Lomprayah) ou Ferry (Seatran / Raja Ferry)",
            modes: ["Ferry", "Avion"],
            howTo: "Depuis Donsak Pier (Surat Thani), ferries et catamarans vers Koh Samui (1h30), Koh Phangan (2h30) et Koh Tao (4h). Depuis Chumphon, catamaran Lomprayah direct vers Koh Tao (~1h45 à 2h).",
            priceLocal: "250 à 850 THB / traversée",
            priceEur: "~6,80 à 23 € / traversée",
            alternatives: "Vol direct Bangkok Airways vers Koh Samui (plus rapide mais plus onéreux que passer par Surat Thani).",
            localTip: "En mer parfois formée dans le Golfe, privilégiez les grands catamarans ou ferries et placez-vous au centre/arrière du bateau."
          }
        ]
      }
    },
    "sud-andaman": {
      label: "Sud — Mer d'Andaman (Phang Nga, Phuket, Krabi, Trang & Satun)",
      islands: {
        "phang-nga": [
          {
            route: "Phuket / Krabi → Khao Lak, Baie de Phang Nga, Koh Yao Noi & Koh Yao Yai",
            bestChoice: "Bus / Minivan + Speedboat / Long-tail depuis Bang Rong ou Thalane",
            modes: ["Bus", "Ferry"],
            howTo: "Bus et minivans depuis l'aéroport de Phuket vers Khao Lak (~1h15 à 1h30). Pour Koh Yao Noi et Koh Yao Yai, embarquer à Bang Rong Pier (Phuket, ~30–45 min) ou Thalane Pier (Krabi, ~30–40 min).",
            priceLocal: "150 à 400 THB / traversée ferry/speedboat",
            priceEur: "~4 à 11 €",
            alternatives: "Long-tail boats affrétés à la demi-journée depuis Koh Yao Noi vers Koh Hong, Koh Nok et Paradise Island.",
            localTip: "Les îles Similan et Surin (au départ de Khao Lak) sont fermées chaque année pendant la mousson (mi-mai à mi-octobre)."
          }
        ],
        "phuket": [
          {
            route: "Aéroport de Phuket (HKT) → Old Town, Patong, Kata, Karon & Rawai",
            bestChoice: "Phuket Smart Bus, Airport Bus ou Grab / Bolt / Taxi",
            modes: ["Bus", "Taxi"],
            howTo: "Le Phuket Smart Bus longe la côte ouest (Surin, Kamala, Patong, Karon, Kata, Rawai) pour un tarif fixe économique ; l'Airport Bus dessert Phuket Old Town.",
            priceLocal: "100 THB (Smart Bus) à 800 THB (taxi/VTC)",
            priceEur: "~2,70 à 22 €",
            alternatives: "Bus bleus locaux (songthaews) rayonnant depuis Phuket Town vers les plages en journée.",
            localTip: "Les taxis traditionnels à Phuket sont souvent coûteux : comparez toujours avec Bolt, Grab ou inDrive."
          }
        ],
        "krabi": [
          {
            route: "Krabi Town / Aéroport (KBV) → Ao Nang, Railay, Îles Phi Phi & Koh Lanta",
            bestChoice: "Navette bus / Songthaew + Long-tail boat / Ferry",
            modes: ["Bus", "Ferry"],
            howTo: "Bus navette depuis l'aéroport de Krabi vers Ao Nang (~45 min). Railay n'est accessible qu'en long-tail boat depuis Ao Nang ou Ao Nam Mao (10–15 min). Ferries réguliers depuis Klong Jilad Pier vers Phi Phi (~1h30–2h) et Koh Lanta (~2h).",
            priceLocal: "100 à 150 THB (long-tail Railay) | 400 à 650 THB (ferry îles)",
            priceEur: "~2,70 à 17,50 €",
            alternatives: "Minivan direct de Krabi vers Koh Lanta via le bac voiture.",
            localTip: "À marée basse à Ao Nang ou Railay Est, l'embarquement sur les long-tail boats peut nécessiter de marcher dans l'eau jusqu'aux genoux."
          }
        ],
        "trang": [
          {
            route: "Trang Ville / Aéroport (TST) → Pak Meng / Kuan Tung Ku → Koh Mook, Koh Kradan & Koh Ngai",
            bestChoice: "Minivan + Long-tail boat ou Speedboat",
            modes: ["Bus", "Ferry"],
            howTo: "Rejoindre l'embarcadère de Kuan Tung Ku (pour Koh Mook, ~30 min de bateau) ou Pak Meng Pier (pour Koh Ngai et Koh Kradan).",
            priceLocal: "150 à 550 THB (transfert bateau)",
            priceEur: "~4 à 15 €",
            alternatives: "Liaisons côtières en speedboat Tigerline / Bundhaya reliant Phuket, Phi Phi, Lanta, Trang et Koh Lipe en haute saison.",
            localTip: "Sur Koh Kradan et Koh Ngai, il n'y a ni distributeurs automatiques ni routes : retirez assez d'espèces à Trang avant d'embarquer."
          }
        ],
        "satun": [
          {
            route: "Hat Yai / Trang / Krabi → Pak Bara Pier → Koh Lipe & Parc marin de Tarutao",
            bestChoice: "Minivan + Speedboat depuis Pak Bara Pier",
            modes: ["Bus", "Ferry"],
            howTo: "Minivans depuis l'aéroport ou la gare de Hat Yai jusqu'à Pak Bara Pier (~2h), puis speedboat vers Koh Lipe (~1h30 à 2h, avec parfois un arrêt à Koh Tarutao).",
            priceLocal: "650 à 1 200 THB (pack van + speedboat)",
            priceEur: "~17,50 à 32,50 €",
            alternatives: "Bateaux-taxis (long-tail boats) à Koh Lipe pour rejoindre Koh Adang en 10 minutes.",
            localTip: "À l'arrivée à Koh Lipe en haute saison, le speedboat accoste sur un ponton flottant où un long-tail vous dépose sur la plage (prévoir 50 THB + taxe parc national)."
          }
        ]
      }
    }
  }
};
