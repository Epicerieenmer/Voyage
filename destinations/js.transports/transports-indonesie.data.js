window.TRANSPORT_GUIDE_DATA = window.TRANSPORT_GUIDE_DATA || {};

window.TRANSPORT_GUIDE_DATA["indonesie"] = {
  countryId: "indonesie",
  countryTitle: "Se rendre & se déplacer en Indonésie",
  subtitle: "Conseils pratiques de terrain : trains à Java, vols intérieurs entre archipels, fast-boats et ferries, voitures avec chauffeur/scooters et tarifs indicatifs en IDR et en €.",
  currency: {
    code: "IDR",
    symbol: "Rp"
  },
  generalTips: [
    {
      route: "Circuler entre les îles de l'archipel (Java, Bali, Nusa, Lombok, Flores, Sumbawa, Sumba, Alor, Rote, Sumatra, Bornéo, Sulawesi, Raja Ampat, Papouasie, Moluques & Timor)",
      bestChoice: "Vols intérieurs pour les longues distances + Fast-boats / Ferries pour les liaisons insulaires proches",
      modes: ["Avion", "Bateau"],
      howTo: "Les vols intérieurs relient les grands hubs (Jakarta, Bandung, Yogyakarta, Surabaya, Denpasar, Makassar, Manado, Balikpapan, Ambon, Ternate, Sorong, Jayapura, Kupang) aux archipels ; fast-boats et ferries assurent les traversées entre îles voisines.",
      priceLocal: "51 600 à 1 720 000 Rp",
      priceEur: "~3 à 100 €",
      alternatives: "Croisières / bateaux affrétés à la journée ou sur plusieurs jours (Komodo, Raja Ampat, Derawan, Togian, Tanjung Puting).",
      localTip: "Les conditions maritimes (houle, vent) et les rotations aériennes régionales peuvent modifier les horaires : garde une marge avant tout vol ou étape clé."
    },
    {
      route: "Déplacements locaux, volcans, rizières, parcs & îles sans véhicules motorisés",
      bestChoice: "Voiture avec chauffeur pour les excursions / routes de montagne + Grab/Gojek en ville",
      modes: ["Voiture", "Vélo"],
      howTo: "La voiture avec chauffeur est pratique pour les temples, volcans, cascades, rizières et longues étapes ; Grab/Gojek aident en ville, tandis que les îles Gili se font à pied, à vélo ou en cidomo.",
      priceLocal: "0 à 602 000 Rp",
      priceEur: "~0 à 35 €",
      alternatives: "Location de scooter ou vélo là où la circulation le permet (permis adapté requis pour les deux-roues motorisés).",
      localTip: "Prévois des espèces en roupies indonésiennes (IDR) pour les petits warungs, billets d'entrée locaux, ports et îles isolées."
    }
  ],
  regions: {
    "java-karimunjawa": {
      label: "1. Java & Archipel de Karimunjawa (Jakarta, Bogor, Bandung, Yogyakarta, Dieng, Malang, Bromo, Tumpak Sewu, Ijen, Banyuwangi & Karimunjawa)",
      islands: {
        "java-centre-yogyakarta-dieng-karimunjawa": [
          {
            route: "Jakarta / Bandung ↔ Yogyakarta, Borobudur, Prambanan, Plateau de Dieng & Karimunjawa",
            bestChoice: "Train interurbain (KAI) vers Yogyakarta + Voiture / Moto / Ferry selon l'étape",
            modes: ["Bus", "Voiture", "Bateau"],
            howTo: "Train entre Jakarta, Bandung et Yogyakarta (~6h30 à 8h, ~378 400 Rp / ~22 €) ; voiture ou scooter pour Borobudur, Prambanan et le plateau de Dieng (~258 000 à 430 000 Rp / ~15 à 25 €) ; ferry ou bateau rapide depuis Jepara/Semarang vers Karimunjawa (~2h à 4h30, ~258 000 Rp / ~15 €).",
            priceLocal: "258 000 à 774 000 Rp",
            priceEur: "~15 à 45 €",
            alternatives: "Becak, Grab ou marche pour le Kraton, Taman Sari, Malioboro, les musées (Affandi / Wayang Kekayon), ateliers batik et food tours à Yogyakarta.",
            localTip: "Réserve à l'avance les accès encadrés aux grands temples et vérifie les horaires maritimes vers Karimunjawa."
          }
        ],
        "java-est-bromo-malang-tumpak-sewu-ijen-banyuwangi": [
          {
            route: "Yogyakarta / Malang / Probolinggo ↔ Mont Bromo, Semeru, Tumpak Sewu, Kawah Ijen, Baluran, Alas Purwo, Meru Betiri, Djawatan & Banyuwangi",
            bestChoice: "Voiture privée + Jeep 4x4 (Bromo) + Randonnée encadrée (Tumpak Sewu / Kawah Ijen)",
            modes: ["Voiture", "Bus", "Bateau"],
            howTo: "Trajets routiers de ~4h à 7h selon les étapes (Cemoro Lawang/Probolinggo pour le Bromo et les vues vers le Semeru, Malang/Lumajang pour Tumpak Sewu et la grotte de Tetes, Banyuwangi/Licin pour le Kawah Ijen, Baluran, Djawatan, Alas Purwo, Meru Betiri, Pulau Merah, Sukamade, Rajegwesi, Bangsring et Tabuhan).",
            priceLocal: "51 600 à 602 000 Rp",
            priceEur: "~3 à 35 €",
            alternatives: "Ferry public fréquent entre Ketapang (Banyuwangi, Java Est) et Gilimanuk (Bali Ouest) (~45 min à 1h hors attente, ~51 600 Rp / ~3 €).",
            localTip: "Les billets d'entrée des sites volcaniques se réservent souvent en ligne à l'avance ; prévois lampe frontale et vêtements chauds pour les départs nocturnes."
          }
        ],
        "java-ouest-jakarta-bogor-bandung": [
          {
            route: "Jakarta ↔ Bogor & Hauts Plateaux de Bandung (Kawah Putih, Tangkuban Parahu, Ciwidey, Rengganis & Lembang)",
            bestChoice: "Commuter / Grab en ville + Voiture / Moto vers Bogor et les hauts plateaux de Bandung",
            modes: ["Bus", "Voiture"],
            howTo: "Déplacements urbains à Jakarta (Kota Tua, Musée national) en train commuter, Grab ou à pied (~86 000 Rp / ~5 €) ; voiture ou moto vers Bogor et autour de Bandung pour Kawah Putih, Tangkuban Parahu, champs de thé, Ciwidey, passerelle/tyrolienne de Rengganis et marché flottant de Lembang (~430 000 Rp / ~25 €).",
            priceLocal: "86 000 à 430 000 Rp",
            priceEur: "~5 à 25 €",
            alternatives: "Train entre Jakarta et Bandung puis location de voiture/chauffeur sur place pour explorer les vallées et volcans.",
            localTip: "Évite les heures de pointe urbaines à Jakarta et Bandung pour les trajets routiers."
          }
        ]
      }
    },
    "bali-iles-nusa": {
      label: "2. Bali, Nusa Penida, Nusa Lembongan & Nusa Ceningan",
      islands: {
        "bali-sud-centre-est-nord": [
          {
            route: "Ubud, Tegallalang, Jatiluwih, Canggu, Seminyak, Jimbaran, Uluwatu, Munduk, Bedugul, Batur, Agung, Karangasem, Amed, Tulamben & Lovina",
            bestChoice: "Voiture avec chauffeur pour les journées d'excursion / temples / cascades + Scooter ou Grab selon les zones",
            modes: ["Voiture", "Vélo", "Bateau"],
            howTo: "Voiture ou scooter pour Tegallalang, Jatiluwih, Tirta Empul, Gunung Kawi, Goa Gajah, Tanah Lot, Besakih, Uluwatu, Munduk/Sekumpul/Banyumala, Ulun Danu Bratan, Buyan/Tamblingan, Tirta Gangga, Taman Ujung, Lempuyang, Amed et Lovina (~1h30 à 3h selon distances) ; jukung/bateau pour Amed/Tulamben et sorties matinales à Lovina.",
            priceLocal: "86 000 à 774 000 Rp",
            priceEur: "~5 à 45 €",
            alternatives: "À pied ou Grab dans Ubud, Canggu, Seminyak, Jimbaran et Uluwatu pour les spectacles (Kecak, Legong, Barong), massages/yoga et cours de cuisine.",
            localTip: "Le trafic est dense autour de Canggu, Seminyak, Denpasar et Ubud : prévois plus de temps aux heures chargées."
          }
        ],
        "nusa-penida-lembongan-ceningan": [
          {
            route: "Sanur / Padang Bai (Bali) ↔ Nusa Penida (Toyapakeh, Sampalan, Kelingking, Broken Beach, Angel's Billabong, Diamond Beach, Manta Point, Crystal Bay) & Nusa Lembongan / Nusa Ceningan",
            bestChoice: "Fast-boat depuis Sanur ou Padang Bai + Voiture à Nusa Penida / Scooter, Vélo ou À pied à Lembongan & Ceningan",
            modes: ["Bateau", "Voiture", "Vélo"],
            howTo: "Fast-boats en ~35 à 50 min (~258 000 Rp / ~15 €) ; voiture sur Nusa Penida (~602 000 Rp / ~35 €) pour les falaises, criques et sorties bateau vers Manta Point/Crystal Bay ; pirogue/balade à Lembongan (mangroves, Jungutbatu, Mushroom Bay) et passage par le pont jaune vers Nusa Ceningan (Blue Lagoon).",
            priceLocal: "0 à 602 000 Rp",
            priceEur: "~0 à 35 €",
            alternatives: "Excursions bateau dédiées snorkeling/plongée depuis Nusa Penida ou Sanur.",
            localTip: "L'embarquement et le débarquement sur les plages des Nusa peuvent se faire les pieds dans l'eau selon la marée."
          }
        ]
      }
    },
    "lombok-iles-gili": {
      label: "3. Lombok, Gili Trawangan, Gili Air, Gili Meno & Secret Gilis",
      islands: {
        "lombok-kuta-tetebatu-senaru-rinjani-pink-beach": [
          {
            route: "Aéroport LOP / Bangsal / Teluk Nara ↔ Kuta Lombok, Bukit Merese, Tanjung Aan, Selong Belanak, Mawun, Tetebatu, Senaru, Sembalun, Mont Rinjani, Pink Beach, Ekas & Secret Gilis",
            bestChoice: "Voiture / Scooter sur Lombok + Bateau vers Pink Beach, Ekas ou Secret Gilis + Trek encadré au Rinjani",
            modes: ["Voiture", "Bateau", "Vélo"],
            howTo: "Voiture ou scooter pour Kuta Lombok, Bukit Merese, plages du sud, Tetebatu (rizières, culture sasak, Benang Stokel / Benang Kelambu), Senaru et Sembalun (~206 400 Rp / ~12 €) ; bateau depuis Kuta Lombok ou Sekotong vers Pink Beach, Ekas ou Secret Gilis (~430 000 Rp / ~25 €) ; trek encadré de 2 à 4 jours au mont Rinjani (~1 462 000 Rp / ~85 €).",
            priceLocal: "172 000 à 1 462 000 Rp",
            priceEur: "~10 à 85 €",
            alternatives: "Vol court depuis Bali vers l'aéroport de Lombok (LOP) pour éviter la traversée maritime.",
            localTip: "Les routes de montagne autour du Rinjani sont sinueuses : prévois des temps de trajet souples."
          }
        ],
        "gili-trawangan-air-meno": [
          {
            route: "Bali (Padang Bai / Sanur / Amed) ou Lombok (Bangsal / Teluk Nara) ↔ Gili Trawangan, Gili Air & Gili Meno",
            bestChoice: "Fast-boat depuis Bali ou Bateau depuis Bangsal/Teluk Nara + Marche, Vélo ou Cidomo sur les îles",
            modes: ["Bateau", "Vélo"],
            howTo: "Fast-boat depuis Bali en ~1h30 à 2h30 (~430 000 Rp / ~25 €) ou bateau depuis Bangsal/Teluk Nara en ~15 à 30 min (~68 800 Rp / ~4 €) ; sorties snorkeling/plongée (tortues, statues sous-marines / Basket Nest) et tours des îles à vélo ou à pied.",
            priceLocal: "68 800 à 430 000 Rp",
            priceEur: "~4 à 25 €",
            alternatives: "Navettes bateaux locales entre Gili Trawangan, Gili Air et Gili Meno.",
            localTip: "La traversée en fast-boat entre Bali et les Gili peut être agitée dans le détroit de Lombok selon la houle."
          }
        ]
      }
    },
    "komodo-flores-sumbawa-sumba-alor-rote": {
      label: "4. Komodo, Rinca, Flores, Sumbawa, Sumba, Alor & Rote",
      islands: {
        "komodo-rinca-padar-kanawa-flores": [
          {
            route: "Bali / Lombok / Ende / Maumere ↔ Labuan Bajo, Îles Padar, Komodo, Rinca, Kanawa, Pink Beach, Wae Rebo, Ruteng, Bajawa & Kelimutu (Moni)",
            bestChoice: "Vol intérieur vers Labuan Bajo / Ende + Speedboat / Bateau croisière (Komodo) + Voiture / Marche (Flores)",
            modes: ["Avion", "Bateau", "Voiture"],
            howTo: "Vol intérieur (~1h15 à 1h30) vers Labuan Bajo (~1 118 000 Rp / ~65 €), puis bateau journée ou croisière vers Padar, Komodo, Rinca, Kanawa et Pink Beach (~1 634 000 Rp / ~95 €) ; voiture et randonnée vers Wae Rebo, Ruteng, Bajawa et Kelimutu (~344 000 à 774 000 Rp / ~20 à 45 €).",
            priceLocal: "344 000 à 1 634 000 Rp",
            priceEur: "~20 à 95 €",
            alternatives: "Vols régionaux vers Ende ou Maumere pour aborder l'est de Flores et Kelimutu.",
            localTip: "Prévois les droits d'entrée et taxes du parc national de Komodo ainsi que des espèces."
          }
        ],
        "sumbawa-sumba-alor-rote": [
          {
            route: "Denpasar / Kupang / Bima / Dompu / Sumbawa Besar / Tambolaka / Waingapu / Kalabahi / Ba'a ↔ Sumbawa (Lakey Peak, Moyo, Satonda), Sumba, Alor & Rote",
            bestChoice: "Vol régional + Voiture / Moto + Bateau local",
            modes: ["Avion", "Voiture", "Bateau"],
            howTo: "Vols régionaux (souvent via Denpasar ou Kupang) vers Sumbawa (~946 000 Rp / ~55 €), Sumba (~1 118 000 Rp / ~65 €) ou Alor/Rote (~1 204 000 Rp / ~70 €), complétés par voiture, moto ou bateau.",
            priceLocal: "946 000 à 1 204 000 Rp",
            priceEur: "~55 à 70 €",
            alternatives: "Bateaux locaux ou charters maritimes selon les îles et saisons.",
            localTip: "Les correspondances aériennes régionales ont des fréquences limitées : vérifie les jours de vol avant de caler ton itinéraire."
          }
        ]
      }
    },
    "sumatra-samosir": {
      label: "5. Sumatra & Île de Samosir (Lac Toba, Bukit Lawang / Leuser, Berastagi, Bukittinggi & Vallée de Harau)",
      islands: {
        "sumatra-nord-toba-samosir-ouest": [
          {
            route: "Medan (KNO) / Parapat / Padang ↔ Île de Samosir (Tuk-Tuk — Lac Toba), Bukit Lawang (Gunung Leuser), Berastagi (Sibayak / Sinabung), Bukittinggi, Gorges de Sianok & Vallée de Harau",
            bestChoice: "Voiture avec chauffeur / Bus + Ferry vers Samosir ou Vol intérieur vers Padang",
            modes: ["Voiture", "Bus", "Bateau", "Avion"],
            howTo: "Depuis Medan, compte ~3h à 5h de voiture ou bus vers Bukit Lawang, Berastagi ou Parapat (~258 000 Rp / ~15 €), puis ferry vers l'île de Samosir en ~45 à 60 min (~51 600 Rp / ~3 €) ; vol intérieur Medan/Jakarta → Padang (~946 000 Rp / ~55 €) vers Bukittinggi et la vallée de Harau (~258 000 Rp / ~15 €).",
            priceLocal: "51 600 à 946 000 Rp",
            priceEur: "~3 à 55 €",
            alternatives: "Scooter ou vélo sur l'île de Samosir et autour de Bukittinggi/Harau, et randonnée avec guide agréé à Bukit Lawang/Leuser (~774 000 Rp / ~45 €).",
            localTip: "En jungle (Gunung Leuser) comme sur les volcans de Berastagi, pars avec un guide local et des chaussures adaptées."
          }
        ]
      }
    },
    "sulawesi-borneo": {
      label: "6. Sulawesi, Bunaken, Tomohon, Wakatobi & Bornéo / Kalimantan (Tanjung Puting)",
      islands: {
        "sulawesi-tana-toraja-tempe-bira-bunaken-wakatobi": [
          {
            route: "Makassar (UPG) / Sengkang / Bulukumba / Manado (MDC) / Wanci / Hoga / Tomia / Binongko ↔ Tana Toraja (Rantepao, Makale), Lac Tempe, Pantai Bira, Île de Bunaken, Tomohon & Archipel de Wakatobi",
            bestChoice: "Vol intérieur + Voiture / Moto / Bus de nuit (Sulawesi) + Bateau (Bunaken / Wakatobi / Tempe)",
            modes: ["Avion", "Voiture", "Bus", "Bateau"],
            howTo: "Vol vers Makassar puis ~8h à 10h de route/bus de nuit vers Tana Toraja (~430 000 Rp / ~25 €) ou vers Lac Tempe et Pantai Bira (~516 000 Rp / ~30 €) ; vol vers Manado puis bateau vers Bunaken (~206 400 Rp / ~12 €) et voiture vers Tomohon (~688 000 Rp / ~40 €) ; liaisons vers Wakatobi (~1 290 000 Rp / ~75 €).",
            priceLocal: "206 400 à 1 290 000 Rp",
            priceEur: "~12 à 75 €",
            alternatives: "Vols domestiques pour relier le sud et le nord de Sulawesi sans traverser toute l'île par la route.",
            localTip: "Les routes montagneuses du sud de Sulawesi et les traversées vers Wakatobi demandent une bonne marge horaire."
          }
        ],
        "borneo-kalimantan-tanjung-puting": [
          {
            route: "Pangkalan Bun (PKN) ↔ Kumai → Rivière Sekonyer & Parc National de Tanjung Puting",
            bestChoice: "Voiture jusqu'à Kumai + Croisière fluviale en bateau klotok",
            modes: ["Avion", "Voiture", "Bateau"],
            howTo: "Vol intérieur jusqu'à Pangkalan Bun, court transfert routier vers Kumai, puis navigation de 2 à 3 jours en bateau bois aménagé avec équipage (klotok) sur la rivière Sekonyer (~1 634 000 Rp / ~95 €).",
            priceLocal: "1 634 000 Rp",
            priceEur: "~95 €",
            alternatives: "Excursions à la journée ou séjours multi-jours en klotok selon les embarcadères.",
            localTip: "Réserve le klotok et l'accompagnement à l'avance et prévois de l'anti-moustique et une protection pluie/soleil."
          }
        ]
      }
    },
    "papouasie-raja-ampat": {
      label: "7. Raja Ampat (Waigeo, Batanta, Salawati, Kri, Arborek, Piaynemo, Misool, Wayag) & Papouasie (Wamena / Vallée de Baliem)",
      islands: {
        "raja-ampat-waigeo-batanta-salawati-kri-arborek-misool-wayag": [
          {
            route: "Sorong (SOQ) ↔ Waisai, Waigeo, Batanta, Salawati, Kri, Arborek, Piaynemo, Misool & Archipel de Wayag",
            bestChoice: "Vol vers Sorong + Ferry rapide/public vers Waisai puis Speedboat / Bateau / Croisière",
            modes: ["Avion", "Bateau"],
            howTo: "Ferry rapide (~1h30 à 2h) ou ferry public (~4h) de Sorong à Waisai (~258 000 Rp / ~15 €), puis speedboat ou bateau vers Kri, Arborek, Piaynemo, Waigeo, Batanta, Salawati (~1 634 000 Rp / ~95 €) et vers Misool ou Wayag (~1 720 000 Rp / ~100 €).",
            priceLocal: "258 000 à 1 720 000 Rp",
            priceEur: "~15 à 100 €",
            alternatives: "Croisières plongée/exploration sur plusieurs jours pour les zones reculées (Misool, Wayag).",
            localTip: "Les distances en mer vers Misool et Wayag sont longues : organise tes transferts à l'avance et prévois du cash."
          }
        ],
        "papouasie-wamena-vallee-de-baliem": [
          {
            route: "Jayapura (DJJ) ↔ Wamena & Vallée de Baliem",
            bestChoice: "Vol intérieur jusqu'à Wamena + Marche et Voiture dans la vallée",
            modes: ["Avion", "Voiture"],
            howTo: "Vol intérieur d'environ 45 à 55 min entre Jayapura et Wamena (~1 118 000 Rp / ~65 €), suivi de randonnées entre villages et vallées avec voiture ou guide (~1 290 000 Rp / ~75 €).",
            priceLocal: "1 118 000 à 1 290 000 Rp",
            priceEur: "~65 à 75 €",
            alternatives: "Marches itinérantes sur plusieurs jours entre villages des hauts plateaux avec accompagnement local.",
            localTip: "Les vols de montagne vers Wamena sont sensibles à la météo d'altitude : garde une marge de sécurité sur ton retour."
          }
        ]
      }
    },
    "moluques": {
      label: "8. Moluques (Banda Neira, Pulau Hatta, Pulau Ai, Gunung Api, Ambon, Saparua, Seram, Ternate, Tidore, Halmahera, Morotai & Îles Kei)",
      islands: {
        "iles-banda-ambon-saparua-seram": [
          {
            route: "Ambon (AMQ) ↔ Banda Neira (Fort Belgica, Fort Nassau, Gunung Api), Pulau Hatta, Pulau Ai, Saparua & Seram (Manusela / Mont Binaya / Masohi / Sawai)",
            bestChoice: "Vol court ou Ferry maritime + Navette / Bateau + Voiture / Trek",
            modes: ["Avion", "Bateau", "Voiture"],
            howTo: "Vol court (~1h à 1h15) ou ferry maritime (8h à 14h) entre Ambon et Banda Neira (~774 000 Rp / ~45 €) ; navettes vers Hatta et Ai (~206 400 Rp / ~12 €) ; voiture + bateau pour Ambon/Saparua (~774 000 Rp / ~45 €) ou trek à Seram (~1 290 000 Rp / ~75 €).",
            priceLocal: "206 400 à 1 290 000 Rp",
            priceEur: "~12 à 75 €",
            alternatives: "Marche/navette locale à Banda Neira pour les forts, plantations de muscade/girofle et l'ascension du Gunung Api.",
            localTip: "Les liaisons aériennes et maritimes en mer de Banda sont dépendantes de la météo et des rotations : prévois des jours tampon."
          }
        ],
        "moluques-nord-ternate-tidore-halmahera-morotai-iles-kei": [
          {
            route: "Ternate / Sofifi / Tobelo / Morotai / Langgur / Tual ↔ Ternate, Tidore, Halmahera, Morotai & Îles Kei (Ohoidertawun, Pasir Panjang)",
            bestChoice: "Vol régional + Voiture / Bateau local",
            modes: ["Avion", "Voiture", "Bateau"],
            howTo: "Vols régionaux vers Ternate ou Langgur/Tual, complétés par voiture et bateau vers Tidore, Halmahera, Morotai (~1 118 000 Rp / ~65 €) ou les plages et îles de l'archipel de Kei (~946 000 Rp / ~55 €).",
            priceLocal: "946 000 à 1 118 000 Rp",
            priceEur: "~55 à 65 €",
            alternatives: "Bateaux locaux inter-îles selon les horaires maritimes régionaux.",
            localTip: "Vérifie les liaisons entre îles avant le départ car certaines rotations maritimes ne circulent pas tous les jours."
          }
        ]
      }
    },
    "belitung-bangka-mentawai": {
      label: "9. Îles de Sumatra (Belitung, Bangka & Archipel des Mentawai)",
      islands: {
        "belitung-bangka-mentawai": [
          {
            route: "Jakarta / Palembang / Sungailiat / Pangkal Pinang / Padang ↔ Belitung (Tanjung Pandan, Tanjung Tinggi, Île Lengkuas), Bangka & Îles Mentawai (Siberut, Sipora / Tuapejat, Pagai)",
            bestChoice: "Vol intérieur vers Belitung/Bangka ou Ferry rapide/Bateau vers les Mentawai",
            modes: ["Avion", "Bateau", "Voiture"],
            howTo: "Vol intérieur (~55 min à 1h15) vers Belitung (~774 000 Rp / ~45 €) ou Bangka (~430 000 Rp / ~25 €) puis bateau/voiture/scooter sur place ; ferry rapide ou bateau depuis Padang vers les Mentawai (~3h30 à 10h, ~602 000 Rp / ~35 €) ou bateaux de surf/pirogue à Siberut (~1 290 000 à 1 634 000 Rp / ~75 à 95 €).",
            priceLocal: "430 000 à 1 634 000 Rp",
            priceEur: "~25 à 95 €",
            alternatives: "Charters surf ou bateaux privés pour rejoindre les spots des Mentawai.",
            localTip: "Les traversées en océan Indien vers les Mentawai peuvent être agitées selon la houle."
          }
        ]
      }
    },
    "derawan-anambas-natuna": {
      label: "10. Îles Derawan, Maratua, Kakaban, Sangalaki, Togian, Anambas & Natuna",
      islands: {
        "derawan-togian-anambas-natuna": [
          {
            route: "Balikpapan / Tarakan / Tanjung Redeb / Berau / Gorontalo / Ampana / Luwuk / Batam / Tanjung Pinang ↔ Derawan, Maratua, Kakaban, Sangalaki, Îles Togian, Anambas (Tarempa) & Natuna (Ranai)",
            bestChoice: "Vol régional + Voiture + Speedboat / Ferry selon l'archipel",
            modes: ["Avion", "Voiture", "Bateau"],
            howTo: "Vol vers Berau puis voiture et speedboat vers Derawan, Maratua, Kakaban et Sangalaki (~860 000 à 1 204 000 Rp / ~50 à 70 €) ; ferry ou bateau vers les îles Togian (~430 000 à 946 000 Rp / ~25 à 55 €) ; vol régional ou bateau vers Anambas et Natuna (~1 118 000 à 1 376 000 Rp / ~65 à 80 €).",
            priceLocal: "430 000 à 1 376 000 Rp",
            priceEur: "~25 à 80 €",
            alternatives: "Transferts en bateau organisés directement par les hébergements insulaires sur les îles les plus isolées.",
            localTip: "Les fréquences de ferry vers les Togian ou les liaisons vers Anambas/Natuna sont limitées : anticipe bien tes dates."
          }
        ]
      }
    },
    "timor-moluques-suite": {
      label: "11. Timor Occidental & Îles Complémentaires des Moluques (Kupang, Soe, Obi & Bacan)",
      islands: {
        "timor-occidental-obi-bacan": [
          {
            route: "Denpasar (Bali) / Kupang (KOE) / Ternate / Ambon ↔ Kupang, Soe, Timor Occidental, Île d'Obi (Laiwui) & Île de Bacan (Labuha)",
            bestChoice: "Vol + Voiture / Moto (Timor) ou Ferry / Bateau + Voiture (Obi & Bacan)",
            modes: ["Avion", "Voiture", "Bateau"],
            howTo: "Vol vers Kupang (~1h45) puis ~2h à 3h de voiture ou moto vers Soe et l'intérieur/côtes de Timor occidental (~774 000 à 946 000 Rp / ~45 à 55 €) ; ferry ou bateau depuis Ternate ou Ambon vers Bacan et Obi (~602 000 à 1 032 000 Rp / ~35 à 60 €).",
            priceLocal: "602 000 à 1 032 000 Rp",
            priceEur: "~35 à 60 €",
            alternatives: "Transport local sur place entre villages et littoraux.",
            localTip: "Prévois des horaires souples pour les liaisons maritimes vers Obi et Bacan selon l'état de la mer."
          }
        ]
      }
    }
  }
};
