window.TRANSPORT_GUIDE_DATA = window.TRANSPORT_GUIDE_DATA || {};

window.TRANSPORT_GUIDE_DATA["mexique"] = {
  countryId: "mexique",
  countryTitle: "Se rendre & se déplacer au Mexique",
  subtitle: "Conseils pratiques de terrain : bus longue distance, colectivos, trains, métro/VTC, ferries et tarifs indicatifs en MXN et en €.",
  currency: {
    code: "MXN",
    symbol: "MXN"
  },
  generalTips: [
    {
      route: "Voyager entre régions & grandes villes",
      bestChoice: "Bus longue distance (ADO, Primera Plus, ETN / Turistar)",
      modes: ["Bus"],
      howTo: "Réserver en ligne ou en gare routière (central de autobuses). ADO domine le Sud/Yucatán/Golfe, Primera Plus et ETN le Centre, le Bajío et le Nord avec des sièges très confortables.",
      priceLocal: "250 à 1 400 MXN (selon distance)",
      priceEur: "~13 à 75 €",
      alternatives: "Vols intérieurs (Volaris, VivaAerobus, Aeroméxico) pour les très longues distances (ex. CDMX ↔ Mérida, Tijuana, Los Cabos) ou le Tren Maya dans le Sud-Est.",
      localTip: "Gardez toujours un gilet ou pull dans les bus climatisés de nuit et évitez de voyager de nuit sur certains axes secondaires."
    },
    {
      route: "Déplacements courts, villages & sites proches",
      bestChoice: "Colectivos, bus locaux ou applications VTC (Uber / DiDi)",
      modes: ["Bus", "Taxi"],
      howTo: "Les colectivos (minivans/fourgons partagés) partent souvent depuis des points fixes ou le long des grands axes ; Uber/DiDi fonctionnent bien dans les grandes villes où ils sont autorisés.",
      priceLocal: "10 à 80 MXN (trajet local/colectivo)",
      priceEur: "~0,50 à 4,50 €",
      alternatives: "Location de voiture pour les itinéraires libres (Yucatán, Basse-Californie, Sierra Gorda), en vérifiant bien l'assurance responsabilité civile incluse.",
      localTip: "Prévoyez des billets de petits montants (20, 50 et 100 MXN) : les chauffeurs de colectivo n'ont pas toujours la monnaie sur de gros billets."
    }
  ],
  regions: {
    "centre-bajio": {
      label: "Centre & Bajío (CDMX, État de Mexico, Morelos, Puebla, Tlaxcala, Hidalgo, Querétaro, Guanajuato)",
      islands: {
        "cdmx": [
          {
            route: "Aéroport Benito Juárez (MEX) ou AIFA → Ville de Mexico (CDMX)",
            bestChoice: "Métrobus / Train suburbain ou VTC / Taxi autorisé",
            modes: ["Bus", "Taxi"],
            howTo: "Depuis MEX, prendre un taxi officiel aux bornes/comptoirs ou un VTC selon les zones autorisées ; depuis l'AIFA, utiliser le bus/navette directe vers la ville.",
            priceLocal: "120 à 450 MXN",
            priceEur: "~6,50 à 24 €",
            alternatives: "Métro (très économique mais peu pratique avec de grosses valises aux heures de pointe).",
            localTip: "Achetez et rechargez une carte de mobilité intégrée (Tarjeta de Movilidad Integrada) valable sur métro, métrobus, câblebus et train léger."
          },
          {
            route: "Circuler dans Mexico (Centro, Roma/Condesa, Coyoacán, Chapultepec, Xochimilco)",
            bestChoice: "Métro, Métrobus & marche à pied",
            modes: ["Bus", "À pied"],
            howTo: "Combiner métro et métrobus pour les grands axes (Réforme, Insurgentes), et privilégier la marche ou le vélo dans Roma/Condesa et Coyoacán.",
            priceLocal: "5 à 8 MXN (métro / métrobus)",
            priceEur: "~0,25 à 0,45 €",
            alternatives: "Uber / DiDi le soir ou pour rejoindre Xochimilco et les musées excentrés.",
            localTip: "Évitez de sortir votre téléphone ostensiblement dans les foules et privilégiez les trajets en VTC la nuit."
          }
        ],
        "estado-mexico": [
          {
            route: "CDMX (Terminal del Norte) → Teotihuacán",
            bestChoice: "Bus direct depuis Terminal Central del Norte",
            modes: ["Bus"],
            howTo: "Monter dans les bus fréquents vers San Juan Teotihuacán / Pirámides (environ 1h de trajet) et descendre à l'entrée souhaitée du site.",
            priceLocal: "60 à 90 MXN / trajet",
            priceEur: "~3 à 5 € / trajet",
            alternatives: "Voiture de location ou excursion matinale combinée avec montgolfière.",
            localTip: "Arrivez tôt le matin pour éviter la chaleur et la foule sur la Chaussée des Morts."
          },
          {
            route: "Toluca ou CDMX → Valle de Bravo & Nevado de Toluca",
            bestChoice: "Voiture de location ou bus régional",
            modes: ["Voiture", "Bus"],
            howTo: "Rejoindre Toluca puis continuer en bus ou voiture vers Valle de Bravo ou les accès au Nevado de Toluca.",
            priceLocal: "120 à 250 MXN (bus)",
            priceEur: "~6,50 à 13,50 €",
            alternatives: "Navette / excursion organisée pour les lagunes d'altitude.",
            localTip: "En altitude au Nevado de Toluca, le froid, le vent et le mal d'altitude peuvent surprendre : prévoyez vêtements chauds et eau."
          }
        ],
        "morelos": [
          {
            route: "CDMX → Tepoztlán & Cuernavaca",
            bestChoice: "Bus direct (Pullman de Morelos / Cristóbal Colón)",
            modes: ["Bus", "Taxi"],
            howTo: "Départ depuis les gares routières du Sud ou de l'Est de Mexico (environ 1h15 à 1h45 de route).",
            priceLocal: "130 à 220 MXN / trajet",
            priceEur: "~7 à 12 € / trajet",
            alternatives: "Colectivos et bus locaux entre Cuernavaca, Tepoztlán et Xochicalco.",
            localTip: "Le dimanche, Tepoztlán est très fréquenté dès la matinée : partez tôt pour le sentier du Tepozteco."
          }
        ],
        "puebla": [
          {
            route: "CDMX → Puebla, Cholula & Atlixco",
            bestChoice: "Bus longue distance fréquents (ADO / Estrella Roja)",
            modes: ["Bus"],
            howTo: "Trajets d'environ 2h depuis les terminaux de Mexico vers la CAPU ou les points d'arrêt de Puebla, puis bus local/colectivo vers Cholula.",
            priceLocal: "160 à 280 MXN (CDMX–Puebla)",
            priceEur: "~8,50 à 15 €",
            alternatives: "Voiture de location pour circuler librement entre Puebla, Cholula et Atlixco.",
            localTip: "Gardez un œil sur l'activité du volcan Popocatépetl et les consignes locales avant toute sortie en altitude."
          }
        ],
        "tlaxcala": [
          {
            route: "Puebla ou CDMX → Tlaxcala, Cacaxtla & Nanacamilpa",
            bestChoice: "Bus régionaux & colectivos",
            modes: ["Bus", "Taxi"],
            howTo: "Liaisons régulières en bus vers la ville de Tlaxcala, puis colectivos locaux vers Cacaxtla/Xochitécatl ou la zone de Nanacamilpa.",
            priceLocal: "50 à 180 MXN",
            priceEur: "~2,70 à 9,50 €",
            alternatives: "Voiture ou excursion dédiée pour le sanctuaire des lucioles et La Malinche.",
            localTip: "Les accès aux sites archéologiques et forêts demandent parfois une marche ou un dernier tronçon en taxi/colectivo."
          }
        ],
        "hidalgo": [
          {
            route: "Pachuca ou CDMX → Grutas de Tolantongo, Huasca & Real del Monte",
            bestChoice: "Bus + Colectivos locaux",
            modes: ["Bus", "Voiture"],
            howTo: "Rejoindre Pachuca ou Ixmiquilpan en bus, puis prendre les colectivos/transports locaux vers Real del Monte, Huasca ou le canyon de Tolantongo.",
            priceLocal: "80 à 260 MXN (transports)",
            priceEur: "~4,50 à 14 €",
            alternatives: "Voiture de location ou tour organisé (très pratique pour l'enchaînement des étapes dans la journée).",
            localTip: "Pour Tolantongo, partez très tôt et vérifiez les conditions d'accès sur les routes de montagne."
          }
        ],
        "queretaro": [
          {
            route: "CDMX ou Guanajuato → Santiago de Querétaro, Peña de Bernal & Sierra Gorda",
            bestChoice: "Bus (ETN / Primera Plus) + Voiture pour la Sierra Gorda",
            modes: ["Bus", "Voiture"],
            howTo: "Bus très fréquents vers Querétaro (2h30 à 3h depuis CDMX) et bus locaux vers Bernal/Tequisquiapan ; la voiture est idéale pour les missions de la Sierra Gorda.",
            priceLocal: "220 à 450 MXN (bus)",
            priceEur: "~12 à 24 €",
            alternatives: "Excursions à la journée vers Peña de Bernal et la route des vins/fromages.",
            localTip: "La route vers la Sierra Gorda comporte de nombreux virages de montagne : prévoyez du temps."
          }
        ],
        "guanajuato": [
          {
            route: "Relier Guanajuato, San Miguel de Allende & Dolores Hidalgo",
            bestChoice: "Bus régionaux fréquents (Primera Plus / Unebus)",
            modes: ["Bus", "Taxi"],
            howTo: "Comptez environ 1h30 à 2h en bus entre Guanajuato et San Miguel de Allende, et environ 45 min vers Dolores Hidalgo.",
            priceLocal: "60 à 180 MXN / trajet",
            priceEur: "~3 à 9,50 € / trajet",
            alternatives: "Funiculaire pour monter au mirador du Pípila à Guanajuato et marche à pied dans les centres historiques.",
            localTip: "Dans Guanajuato, la voiture est peu pratique dans les ruelles étroites et tunnels : garez-la ou circulez à pied/bus."
          }
        ]
      }
    },
    "sud-est-yucatan": {
      label: "Sud-Est & Yucatán (Quintana Roo, Yucatán, Campeche, Chiapas, Tabasco)",
      islands: {
        "quintana-roo": [
          {
            route: "Cancún / Playa del Carmen → Tulum, Akumal, Cénotes & Bacalar",
            bestChoice: "Bus ADO & Colectivos le long de la route 307",
            modes: ["Bus", "Voiture"],
            howTo: "Les bus ADO relient les villes (Cancún, Playa del Carmen, Tulum, Bacalar) et les colectivos déposent au bord de la route près des cénotes ou d'Akumal.",
            priceLocal: "40 MXN (colectivo) à 550 MXN (ADO long)",
            priceEur: "~2 à 29 €",
            alternatives: "Tren Maya sur les gares desservies ou voiture de location pour combiner plusieurs cénotes.",
            localTip: "Pour la réserve de Sian Ka'an, la piste vers Punta Allen est longue et bosselée : passez par un tour agréé ou un véhicule adapté."
          },
          {
            route: "Chiquilá → Isla Holbox / Playa del Carmen → Cozumel / Cancún → Isla Mujeres",
            bestChoice: "Ferry maritime régulier",
            modes: ["Ferry", "Vélo"],
            howTo: "Embarquer à Chiquilá pour Holbox (20–30 min), à Playa del Carmen pour Cozumel (40–45 min), ou aux embarcadères de Cancún pour Isla Mujeres.",
            priceLocal: "150 à 350 MXN / traversée",
            priceEur: "~8 à 19 € / traversée",
            alternatives: "À Holbox, déplacements à pied, à vélo ou en voiturette de golf.",
            localTip: "Prévoyez de l'avance pour le dernier ferry retour en fin d'après-midi ou soirée."
          }
        ],
        "yucatan": [
          {
            route: "Mérida → Valladolid, Izamal, Chichén Itzá, Uxmal & Río Lagartos",
            bestChoice: "Bus ADO / Oriente, Colectivos ou Voiture de location",
            modes: ["Bus", "Voiture"],
            howTo: "Bus réguliers entre Mérida, Valladolid et Chichén Itzá ; colectivos et taxis/moto-taxis pour les cénotes (Homún/Cuzamá) et la route Puuc.",
            priceLocal: "50 à 350 MXN",
            priceEur: "~2,70 à 19 €",
            alternatives: "Tren Maya entre certaines gares du Yucatán et du Quintana Roo.",
            localTip: "Partez dès l'ouverture des sites mayas et cénotes pour éviter la chaleur et les groupes."
          }
        ],
        "campeche": [
          {
            route: "Campeche → Calakmul / Xpujil & Sud de la péninsule",
            bestChoice: "Bus ADO + Transport local / Voiture",
            modes: ["Bus", "Voiture"],
            howTo: "Rejoindre Xpujil ou Escárcega en bus, puis organiser l'accès au site de Calakmul (environ 60 km de route forestière depuis l'axe principal).",
            priceLocal: "200 à 600 MXN (hors excursions)",
            priceEur: "~11 à 32 €",
            alternatives: "Voiture de location avec plein d'essence fait avant d'entrer dans la zone de Calakmul.",
            localTip: "Il n'y a quasiment pas de services ni de réseau sur la route menant aux pyramides de Calakmul : emportez eau et encas."
          }
        ],
        "chiapas": [
          {
            route: "San Cristóbal de las Casas ↔ Palenque, Cascadas, Sumidero & Montebello",
            bestChoice: "Colectivos, navettes touristiques & Bus ADO",
            modes: ["Bus", "Bateau"],
            howTo: "Bus ADO sur les grands axes (Tuxtla, San Cristóbal, Palenque) et colectivos/navettes pour le canyon du Sumidero, Chamula, Agua Azul ou Montebello.",
            priceLocal: "40 à 380 MXN",
            priceEur: "~2 à 20 €",
            alternatives: "Excursions à la journée pour optimiser les temps de route en montagne.",
            localTip: "Certaines routes de montagne au Chiapas ont des ralentisseurs nombreux et des barrages/filtrages ponctuels : gardez de la marge sur vos horaires."
          }
        ],
        "tabasco": [
          {
            route: "Villahermosa → Comalcalco & Hacienda de cacao",
            bestChoice: "Bus / Colectivos ou Voiture",
            modes: ["Bus", "Voiture"],
            howTo: "Départs réguliers depuis Villahermosa vers Comalcalco (environ 1h15 à 1h30), puis taxi/colectivo ou voiture vers les haciendas.",
            priceLocal: "60 à 160 MXN",
            priceEur: "~3 à 8,50 €",
            alternatives: "Taxi ou location de voiture pour enchaîner site archéologique et cacao.",
            localTip: "Le climat est chaud et humide toute l'année : hydratez-vous bien et protégez-vous du soleil."
          }
        ]
      }
    },
    "pacifique-sud-golfe-centre": {
      label: "Pacifique Sud & Golfe (Oaxaca, Guerrero, Veracruz, Michoacán)",
      islands: {
        "oaxaca": [
          {
            route: "Oaxaca de Juárez → Monte Albán, Mitla, Hierve el Agua & Côte Pacifique",
            bestChoice: "Colectivos / Bus locaux + Vol court ou route vers la côte",
            modes: ["Bus", "Avion"],
            howTo: "Colectivos et bus vers Monte Albán, Mitla et Hierve el Agua ; pour Puerto Escondido / Mazunte / Zipolite, combinez vol court (Aerotucán / Aeroméxico) ou route.",
            priceLocal: "25 à 350 MXN (bus/colectivo)",
            priceEur: "~1,30 à 19 €",
            alternatives: "Excursions partagées pour Hierve el Agua et les villages de mezcal/artisanat.",
            localTip: "Sur les routes de montagne d'Oaxaca, les virages sont fréquents : anticipez les temps de trajet."
          }
        ],
        "guerrero": [
          {
            route: "CDMX → Taxco, Acapulco ou Zihuatanejo / Ixtapa",
            bestChoice: "Bus longue distance (Estrella de Oro / Futura)",
            modes: ["Bus", "Bateau"],
            howTo: "Bus directs depuis Mexico vers Taxco (environ 3h) ou vers le littoral Pacifique ; petits bateaux/pangas pour Las Gatas ou Isla Ixtapa.",
            priceLocal: "180 à 900 MXN",
            priceEur: "~9,50 à 48 €",
            alternatives: "Taxis locaux et voitures coccinelles à Taxco pour grimper les ruelles pentues.",
            localTip: "Renseignez-vous toujours sur les conditions locales de sécurité et de circulation avant de planifier vos déplacements dans l'État."
          }
        ],
        "veracruz": [
          {
            route: "Relier Port de Veracruz, Xalapa, Coatepec & El Tajín / Papantla",
            bestChoice: "Bus ADO / AU & Colectivos",
            modes: ["Bus"],
            howTo: "Réseau ADO très présent entre Veracruz, Xalapa et Poza Rica/Papantla, complété par des bus locaux/colectivos vers Coatepec ou El Tajín.",
            priceLocal: "40 à 450 MXN",
            priceEur: "~2 à 24 €",
            alternatives: "Marche à pied et bus urbains dans le centre de Veracruz et de Xalapa.",
            localTip: "Les averses tropicales peuvent être soudaines sur les contreforts vers Xalapa et Coatepec."
          }
        ],
        "michoacan": [
          {
            route: "Morelia → Pátzcuaro / Janitzio & Sanctuaires des papillons monarques",
            bestChoice: "Bus (Primera Plus / Caminante) + Bateau sur le lac",
            modes: ["Bus", "Bateau"],
            howTo: "Bus vers Pátzcuaro (environ 1h) puis barque/bateau depuis l'embarcadère vers Janitzio ; pour les monarques (en saison hivernale), bus + colectivo/excursion.",
            priceLocal: "40 à 250 MXN (hors excursions)",
            priceEur: "~2 à 13,50 €",
            alternatives: "Voiture de location pour circuler entre villages autour du lac et des montagnes.",
            localTip: "Respectez strictement les consignes de silence et de distance dans les sanctuaires des papillons monarques."
          }
        ]
      }
    },
    "occident-alpes-mexicaines": {
      label: "Occident & Sierra Madre (Jalisco, Nayarit, Colima, Aguascalientes, San Luis Potosí, Zacatecas)",
      islands: {
        "jalisco": [
          {
            route: "Guadalajara ↔ Tlaquepaque, Tonalá, Tequila & Puerto Vallarta",
            bestChoice: "Train léger/Métro/Bus local + Bus longue distance ou Avion",
            modes: ["Bus", "Avion"],
            howTo: "Métro/bus vers Tlaquepaque et Tonalá ; bus ou train touristique vers Tequila ; bus (Primera Plus / Vallarta Plus) ou vol court vers Puerto Vallarta.",
            priceLocal: "10 à 850 MXN",
            priceEur: "~0,50 à 45 €",
            alternatives: "Pangues/bateaux depuis Boca de Tomatlán ou Puerto Vallarta vers Yelapa, Las Ánimas ou Los Arcos.",
            localTip: "En mer vers les criques au sud de Puerto Vallarta, l'après-midi peut être plus agité qu'en matinée."
          }
        ],
        "nayarit": [
          {
            route: "Puerto Vallarta ou Tepic → Sayulita, San Pancho, Punta de Mita & San Blas",
            bestChoice: "Bus locaux / Pacíficos & Bateaux d'excursion",
            modes: ["Bus", "Bateau"],
            howTo: "Bus circulant sur la côte entre Puerto Vallarta, Sayulita et San Pancho ; départs en bateau depuis Punta de Mita (Îles Marietas) ou San Blas.",
            priceLocal: "35 à 180 MXN (bus)",
            priceEur: "~2 à 9,50 €",
            alternatives: "Taxis locaux et marche/vélo dans les villages côtiers.",
            localTip: "L'accès aux zones protégées des Îles Marietas est encadré : réservez à l'avance auprès d'un opérateur autorisé."
          }
        ],
        "colima": [
          {
            route: "Colima ↔ Comala, Manzanillo & Cuyutlán",
            bestChoice: "Bus régionaux & Colectivos",
            modes: ["Bus", "Voiture"],
            howTo: "Courtes liaisons en bus/colectivo entre Colima, Comala (environ 20–30 min) et le littoral vers Manzanillo et Cuyutlán (environ 1h à 1h30).",
            priceLocal: "25 à 140 MXN",
            priceEur: "~1,30 à 7,50 €",
            alternatives: "Voiture de location pour relier facilement villages, lagunes et plages.",
            localTip: "Sur les plages ouvertes du Pacifique comme Cuyutlán, la baignade peut être dangereuse à cause des courants et vagues : soyez prudent."
          }
        ],
        "aguascalientes": [
          {
            route: "Centre d'Aguascalientes → Real de Asientos & Calvillo",
            bestChoice: "Bus locaux, Voiture ou Excursion",
            modes: ["Bus", "Voiture"],
            howTo: "Bus urbains pour le centre et les quartiers historiques ; bus régionaux ou voiture pour rejoindre Real de Asientos et Calvillo.",
            priceLocal: "15 à 120 MXN",
            priceEur: "~0,80 à 6,50 €",
            alternatives: "À pied dans le centre compact d'Aguascalientes.",
            localTip: "Ville facile à parcourir à pied sur son cœur historique et ses jardins."
          }
        ],
        "san-luis-potosi": [
          {
            route: "San Luis Potosí / Ciudad Valles → Huasteca Potosina, Xilitla & Real de Catorce",
            bestChoice: "Bus + Colectivos / Willys / Excursions",
            modes: ["Bus", "Voiture"],
            howTo: "Bus vers Ciudad Valles (pour la Huasteca et Xilitla) ou vers Matehuala puis transport/Willys vers Real de Catorce.",
            priceLocal: "50 à 450 MXN (hors tours)",
            priceEur: "~2,70 à 24 €",
            alternatives: "Voiture ou tours locaux pour relier cascades, rivières et sites dispersés dans la Huasteca.",
            localTip: "Dans la Huasteca Potosina, les distances entre cascades et rivières sont longues : regroupez les visites par secteur."
          }
        ],
        "zacatecas": [
          {
            route: "Zacatecas → Cerro de la Bufa, Mine El Edén, La Quemada & Jerez",
            bestChoice: "Téléphérique / Bus / Voiture",
            modes: ["Bus", "Voiture"],
            howTo: "Téléphérique ou bus/voiture pour le Cerro de la Bufa et le centre de Zacatecas ; bus ou voiture vers Jerez et le site de La Quemada.",
            priceLocal: "15 à 150 MXN",
            priceEur: "~0,80 à 8 €",
            alternatives: "Marche à pied dans le centre historique vallonné de Zacatecas.",
            localTip: "Prévoyez de bonnes chaussures pour les rues en pente et les galeries de mine."
          }
        ]
      }
    },
    "nord-basses-californies": {
      label: "Nord & Basses-Californies (Basse-Californie, BCS, Sonora, Sinaloa, Durango, Chihuahua, Coahuila, Nuevo León, Tamaulipas)",
      islands: {
        "baja-california": [
          {
            route: "Tijuana / Ensenada → Valle de Guadalupe & La Bufadora",
            bestChoice: "Voiture de location ou Excursion / Bus",
            modes: ["Voiture", "Bus"],
            howTo: "Bus réguliers entre Tijuana, Ensenada et La Bufadora ; la voiture de location est très pratique pour circuler entre les vignobles du Valle de Guadalupe.",
            priceLocal: "60 à 250 MXN (bus)",
            priceEur: "~3 à 13,50 €",
            alternatives: "Tours œnologiques à la journée depuis Ensenada ou Tijuana.",
            localTip: "Si vous passez la frontière terrestre vers/depuis les États-Unis, prévoyez un temps d'attente très variable selon l'heure."
          }
        ],
        "baja-california-sur": [
          {
            route: "La Paz / Los Cabos / Loreto → Balandra, Espíritu Santo & Baleines",
            bestChoice: "Voiture / Bus + Bateaux d'excursion",
            modes: ["Voiture", "Bateau"],
            howTo: "Bus/voiture le long de la péninsule (La Paz, Todos Santos, Cabo San Lucas, Loreto, San Ignacio) et bateaux depuis les marinas/plages pour Espíritu Santo ou l'observation des baleines.",
            priceLocal: "40 à 400 MXN (bus)",
            priceEur: "~2 à 21 €",
            alternatives: "Vols intérieurs entre Los Cabos, La Paz et Loreto pour gagner du temps sur les grandes distances.",
            localTip: "L'accès à la plage de Balandra est réglementé par créneaux/capacité : partez tôt et emportez eau et protection solaire."
          }
        ],
        "sonora": [
          {
            route: "Puerto Peñasco / Guaymas / Navojoa → El Pinacate, San Carlos & Álamos",
            bestChoice: "Voiture de location ou Bus",
            modes: ["Bus", "Voiture"],
            howTo: "Bus longue distance entre les villes de Sonora et voiture/excursion pour rejoindre le désert d'El Pinacate, les criques de San Carlos ou Álamos.",
            priceLocal: "80 à 450 MXN (bus)",
            priceEur: "~4,50 à 24 €",
            alternatives: "Excursions guidées pour les secteurs désertiques d'El Pinacate.",
            localTip: "En été, les températures dans le désert et le nord sont très élevées : évitez les marches aux heures chaudes."
          }
        ],
        "sinaloa": [
          {
            route: "Mazatlán ↔ Isla de la Piedra / El Fuerte & Train El Chepe",
            bestChoice: "Bus / Pulmonía / Bateau & Train",
            modes: ["Bus", "Bateau"],
            howTo: "À Mazatlán, déplacements à pied, en bus ou en pulmonía (petit véhicule ouvert), et panga/bateau vers l'Isla de la Piedra ; bus ou train vers El Fuerte.",
            priceLocal: "15 à 600 MXN",
            priceEur: "~0,80 à 32 €",
            alternatives: "Réserver à l'avance les billets du train touristique El Chepe Express / Chepe Regional.",
            localTip: "Vérifiez les jours de circulation du train El Chepe avant d'organiser votre étape à El Fuerte."
          }
        ],
        "durango": [
          {
            route: "Durango → Nombre de Dios & Sierra Madre Occidentale",
            bestChoice: "Bus locaux ou Voiture de location",
            modes: ["Bus", "Voiture"],
            howTo: "Bus vers Nombre de Dios et les localités proches, et voiture ou tour pour les ponts suspendus et forêts de la sierra.",
            priceLocal: "35 à 180 MXN (bus)",
            priceEur: "~2 à 9,50 €",
            alternatives: "À pied dans le centre de Durango.",
            localTip: "Les nuits en altitude dans la sierra sont fraîches même lorsque les journées sont ensoleillées."
          }
        ],
        "chihuahua": [
          {
            route: "El Fuerte / Creel / Divisadero → Barrancas del Cobre, Arareco & Basaseachi",
            bestChoice: "Train El Chepe + Colectivos / Voiture / Tours locaux",
            modes: ["Voiture", "Bus"],
            howTo: "Utiliser le train El Chepe entre les gares (El Fuerte, Divisadero, Creel) et compléter en transport local, voiture ou excursion vers le lac d'Arareco et Basaseachi.",
            priceLocal: "150 à 2 500+ MXN (selon train/options)",
            priceEur: "~8 à 130+ €",
            alternatives: "Location de voiture pour relier les points de vue, en vérifiant l'état des pistes secondaires.",
            localTip: "Les gares et étapes de la Sierra Tarahumara sont espacées : planifiez vos hébergements à l'avance."
          }
        ],
        "coahuila": [
          {
            route: "Saltillo / Torreón → Cuatro Ciénegas, Parras de la Fuente & Arteaga",
            bestChoice: "Bus ou Voiture de location",
            modes: ["Bus", "Voiture"],
            howTo: "Bus vers Cuatro Ciénegas ou Parras, et voiture très pratique pour circuler entre la Poza Azul, les dunes de Yeso et les domaines viticoles.",
            priceLocal: "80 à 450 MXN (bus)",
            priceEur: "~4,50 à 24 €",
            alternatives: "Vélo ou transports locaux sur certains sites de Cuatro Ciénegas.",
            localTip: "Dans le désert de Coahuila, emportez toujours beaucoup d'eau et un chapeau."
          }
        ],
        "nuevo-leon": [
          {
            route: "Monterrey → Parque Fundidora, Santa Lucía, Chipinque, Huasteca & Santiago",
            bestChoice: "Métro / Bus / VTC + Voiture ou Excursion pour la montagne",
            modes: ["Bus", "Voiture"],
            howTo: "Métro, bus et VTC dans l'agglomération de Monterrey ; voiture ou excursion vers Chipinque, le cañón de La Huasteca et Santiago.",
            priceLocal: "10 à 180 MXN (transports urbains/locaux)",
            priceEur: "~0,50 à 9,50 €",
            alternatives: "Marche à pied le long du paseo Santa Lucía et du parc Fundidora.",
            localTip: "Vérifiez les horaires d'ouverture et les conditions d'accès des parcs naturels et cascades avant de partir."
          }
        ],
        "tamaulipas": [
          {
            route: "Ciudad Victoria / Tampico → Réserve El Cielo (Gómez Farías) & Miramar",
            bestChoice: "Bus + 4x4 / Transport local ou Voiture",
            modes: ["Bus", "Voiture"],
            howTo: "Bus vers Gómez Farías ou Tampico, puis véhicule adapté/4x4 pour certains secteurs d'El Cielo et bus/taxi vers la plage Miramar.",
            priceLocal: "25 à 250 MXN (bus/transports)",
            priceEur: "~1,30 à 13,50 €",
            alternatives: "Guides locaux pour l'exploration de la réserve de biosphère El Cielo.",
            localTip: "Les chemins menant aux zones d'altitude d'El Cielo peuvent être caillouteux ou boueux selon la météo."
          }
        ]
      }
    }
  }
};
