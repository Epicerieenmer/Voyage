window.TRANSPORT_GUIDE_DATA = window.TRANSPORT_GUIDE_DATA || {};

window.TRANSPORT_GUIDE_DATA["polynesie-francaise"] = {
  countryId: "polynesie-francaise",
  countryTitle: "Se rendre & se déplacer en Polynésie française",
  subtitle: "Conseils pratiques de terrain : quel moyen de transport privilégier, où prendre les bus/bateaux et tarifs indicatifs.",
  currency: {
    code: "XPF",
    symbol: "F CFP"
  },
  generalTips: [
    {
      route: "Voyager entre plusieurs archipels",
      bestChoice: "Pass multi-îles Air Tahiti",
      modes: ["Avion"],
      howTo: "Réserver un Pass Air Tahiti (Société, Tuamotu, Marquises, Australes...) plutôt que des vols secs aller-retour, beaucoup plus coûteux.",
      priceLocal: "À partir de 45 000 F CFP",
      priceEur: "À partir de 375 €",
      alternatives: "Goélettes / cargos mixtes (Aranui 5, Taporo, Tuhaa Pae) pour les voyageurs lents avec beaucoup de temps.",
      localTip: "Franchise bagage standard de 23 kg en soute (extensible à 46 kg sur présentation d'un justificatif de plongée)."
    },
    {
      route: "Rejoindre les îles très isolées (sans aéroport)",
      bestChoice: "Goélette de ravitaillement ou bateau privé",
      modes: ["Bateau", "Voilier"],
      howTo: "Se renseigner au port de Papeete (Motu Uta) ou auprès des mairies/pensions locales pour les rotations des cargos mixtes.",
      priceLocal: "Variable selon distance",
      priceEur: "Sur devis / fret",
      alternatives: "Croisière privée ou voilier-stop depuis les îles voisines.",
      localTip: "Les rotations maritimes peuvent être décalées de plusieurs jours selon la météo et le fret."
    },
    {
      route: "Anticiper les liaisons aériennes & correspondances",
      bestChoice: "Réserver tôt sur les petites pistes",
      modes: ["Avion"],
      howTo: "Vérifier les jours de rotation avant de bloquer ses hébergements : certains atolls ou îles n'ont que 1 à 3 vols par semaine, souvent avec escale.",
      priceLocal: "Variable selon escales",
      priceEur: "Inclus dans le Pass ou au segment",
      alternatives: "Bateau-taxi ou navette locale uniquement sur les liaisons courtes abritées.",
      localTip: "Évitez d'enchaîner un vol inter-îles tardif et un vol long-courrier international le même jour en cas d'aléa météo."
    },
    {
      route: "Conduite, carburant & paiements sur place",
      bestChoice: "Permis standard + liquide F CFP en réserve",
      modes: ["Voiture", "Scooter", "Vélo"],
      howTo: "Le permis de conduire français/européen suffit pour louer voiture, scooter ou 4x4. Sur les atolls et petites îles, prévoyez des espèces en francs Pacifique.",
      priceLocal: "Carburant ~160–190 F CFP / L",
      priceEur: "~1,35–1,60 € / L",
      alternatives: "Transferts pensions, vélos et déplacements à pied là où le réseau routier est limité.",
      localTip: "Les stations-service et distributeurs sont rares hors de Tahiti, Moorea, Bora Bora, Raiatea et des grands centres : faites le plein et le retrait à temps."
    }
  ],
  regions: {
    "iles-du-vent": {
      label: "Îles du Vent",
      islands: {
        "tahiti": [
          {
            route: "Aéroport de Tahiti-Faa'a → Centre de Papeete",
            bestChoice: "Bus local (Tere Tahiti)",
            modes: ["Bus", "Taxi"],
            howTo: "Sortir du terminal, traverser le parking jusqu'à l'arrêt sur la route principale (côté montagne) et monter dans un bus direction Papeete / Marché.",
            priceLocal: "200 F CFP",
            priceEur: "~1,70 €",
            alternatives: "Taxi stationné devant l'aérogare (2 000 à 3 000 F CFP / 17 à 25 € selon l'heure et les bagages).",
            localTip: "Très peu de bus après 17h30 et le dimanche : prévoir un taxi ou un transfert pension si vous atterrissez tard."
          },
          {
            route: "Explorer le tour de Tahiti & la presqu'île (Tahiti Iti)",
            bestChoice: "Voiture de location",
            modes: ["Voiture", "Bus"],
            howTo: "Louer à l'aéroport de Faa'a ou en centre-ville de Papeete pour accéder librement aux cascades (Faarumai), plages et à Teahupo'o.",
            priceLocal: "6 000 à 9 000 F CFP / jour",
            priceEur: "50 à 75 € / jour",
            alternatives: "Le réseau de bus Tere Tahiti dessert bien la côte Ouest jusqu'à Taravao, mais devient très rare sur la presqu'île.",
            localTip: "Éviter les axes d'entrée/sortie de Papeete entre 6h30–8h30 et 15h30–17h30 (gros embouteillages)."
          }
        ],
        "moorea": [
          {
            route: "Papeete (Tahiti) → Vaiare (Moorea)",
            bestChoice: "Ferry rapide (Aremiti ou Terevau)",
            modes: ["Ferry"],
            howTo: "Se rendre à la gare maritime de Papeete 30 min avant le départ. Traversée directe de 30 à 40 minutes jusqu'au quai de Vaiare.",
            priceLocal: "1 500 F CFP / trajet",
            priceEur: "~12,50 € / trajet",
            alternatives: "Vol Air Tahiti de 15 min (plus cher et moins pratique que le centre-à-centre en ferry).",
            localTip: "Billets piétons disponibles sur place sans souci, mais réservation obligatoire plusieurs jours avant si vous passez une voiture."
          },
          {
            route: "Faire le tour de Moorea (route côtière de 60 km)",
            bestChoice: "Scooter ou vélo électrique",
            modes: ["Scooter", "Vélo électrique", "Voiture"],
            howTo: "Louer directement face au quai des ferries à Vaiare ou dans les centres de Maharepa et Hauru.",
            priceLocal: "4 500 à 7 500 F CFP / jour",
            priceEur: "38 à 63 € / jour",
            alternatives: "Voiture conseillée en famille, par temps de pluie ou pour grimper la route raide du Belvédère d'Opunohu.",
            localTip: "Les bus publics ne circulent qu'en correspondance avec quelques ferries : ne comptez pas dessus pour visiter l'île."
          }
        ],
        "tetiaroa": [
          {
            route: "Tahiti ou Moorea → Atoll de Tetiaroa",
            bestChoice: "Excursion journée en catamaran",
            modes: ["Catamaran", "Bateau", "Avion privé"],
            howTo: "Départ le matin depuis la marina Taina (Punaauia, Tahiti) ou depuis Moorea avec un prestataire agréé.",
            priceLocal: "12 000 à 18 000 F CFP",
            priceEur: "100 à 150 €",
            alternatives: "Vol privé Air Tetiaroa réservé aux clients de l'hôtel The Brando.",
            localTip: "Le débarquement sur certains motu est strictement réglementé pour protéger les colonies d'oiseaux."
          }
        ],
        "maiao": [
          {
            route: "Moorea ou Tahiti → Maiao",
            bestChoice: "Bateau affrété / navette communale",
            modes: ["Bateau"],
            howTo: "Pas de ligne aérienne régulière : l'accès se fait par bateau depuis Moorea ou Tahiti sur arrangement préalable.",
            priceLocal: "Variable selon affrètement",
            priceEur: "Sur demande",
            alternatives: "Voilier privé avec mouillage autorisé.",
            localTip: "Île très préservée sans structure hôtelière classique : tout organiser avant de partir."
          }
        ],
        "mehetia": [
          {
            route: "Tahiti (côte Est) → Île volcanique de Mehetia",
            bestChoice: "Voilier hauturier ou bateau équipé",
            modes: ["Voilier", "Bateau"],
            howTo: "Traversée d'environ 110 km à l'est de Tahiti depuis Tautira ou Papeete par mer calme.",
            priceLocal: "11 000 à 20 000 F CFP",
            priceEur: "95 à 170 €",
            alternatives: "Aucun aéroport ni ferry régulier.",
            localTip: "Île inhabitée sans port abrité : débarquement uniquement par beau temps avec un marin expérimenté."
          }
        ]
      }
    },
    "iles-sous-le-vent": {
      label: "Îles Sous-le-Vent",
      islands: {
        "bora-bora": [
          {
            route: "Aéroport (Motu Mute) → Île principale (Vaitape)",
            bestChoice: "Navette bateau gratuite Air Tahiti",
            modes: ["Bateau"],
            howTo: "À la descente de l'avion, embarquer directement sur le catamaran Air Tahiti qui relie l'aéroport au quai de Vaitape en 20 min.",
            priceLocal: "Gratuit (0 F CFP)",
            priceEur: "0 €",
            alternatives: "Bateau-taxi privé des hôtels sur motu (payant et onéreux).",
            localTip: "Pour le retour, vérifiez l'horaire exact de la navette au quai de Vaitape en fonction de votre vol."
          },
          {
            route: "Circuler autour de Bora Bora (Vaitape ↔ Plage de Matira)",
            bestChoice: "Vélo ou scooter",
            modes: ["Vélo", "Scooter", "Voiture"],
            howTo: "Louer un vélo (classique ou électrique) à Vaitape ou près de Matira : la route côtière fait 32 km quasi plats.",
            priceLocal: "1 500 à 2 500 F CFP / jour (vélo)",
            priceEur: "13 à 21 € / jour",
            alternatives: "Petite voiture électrique ou taxi pour les déplacements nocturnes.",
            localTip: "Il n'y a pas de transport en commun régulier : le vélo est l'option la plus économique et pratique."
          }
        ],
        "raiatea": [
          {
            route: "Aéroport d'Uturoa → Centre-ville & pensions",
            bestChoice: "Transfert pension ou voiture de location",
            modes: ["Voiture", "Taxi"],
            howTo: "L'aéroport est à 3 km au nord d'Uturoa. Récupérer une voiture directement à l'aérogare ou demander le transfert de votre hébergement.",
            priceLocal: "1 000 à 1 500 F CFP (taxi)",
            priceEur: "8 à 13 €",
            alternatives: "À pied jusqu'au centre d'Uturoa en 30-40 minutes sans gros bagages.",
            localTip: "La voiture est quasi indispensable à Raiatea pour rejoindre le marae de Taputapuatea (35 km au sud)."
          },
          {
            route: "Raiatea (Uturoa) → Taha'a",
            bestChoice: "Bateau-taxi / navette maritime",
            modes: ["Bateau"],
            howTo: "Embarquer depuis le quai d'Uturoa sur les navettes régulières qui traversent le lagon partagé en 15 à 25 min.",
            priceLocal: "1 000 à 2 000 F CFP / trajet",
            priceEur: "8 à 17 € / trajet",
            alternatives: "Excursion journée organisée ou location de bateau sans permis.",
            localTip: "Taha'a n'a pas d'aéroport : tout passage passe obligatoirement par Raiatea."
          }
        ],
        "tahaa": [
          {
            route: "Se déplacer sur l'île de Taha'a",
            bestChoice: "Scooter, voiture ou tour guidé",
            modes: ["Scooter", "Voiture", "Bateau"],
            howTo: "Louer un véhicule auprès de votre pension ou d'un loueur local à Patio / Haamene.",
            priceLocal: "5 000 à 8 000 F CFP / jour",
            priceEur: "42 à 67 € / jour",
            alternatives: "Vélo possible sur portions côtières, mais les routes intérieures entre les baies sont vallonnées.",
            localTip: "Pensez à faire le plein d'essence dès que vous passez devant une station, elles sont peu nombreuses."
          }
        ],
        "huahine": [
          {
            route: "Aéroport → Fare & tour de Huahine (Nui & Iti)",
            bestChoice: "Scooter ou voiture de location",
            modes: ["Scooter", "Voiture", "Vélo"],
            howTo: "L'aéroport est juste à côté du village principal de Fare. Louer sur place ou à Fare pour explorer les deux parties de l'île reliées par un pont.",
            priceLocal: "4 500 à 7 500 F CFP / jour",
            priceEur: "38 à 63 € / jour",
            alternatives: "Vélo pour rester autour de Fare et Maeva (attention aux côtes vers Huahine Iti).",
            localTip: "Pas de réseau de bus public : un deux-roues ou une voiture change complètement l'expérience."
          }
        ],
        "maupiti": [
          {
            route: "Aéroport (Motu Tuanai) → Village de Vaiea",
            bestChoice: "Navette bateau de votre pension",
            modes: ["Bateau"],
            howTo: "Comme à Bora Bora, l'aéroport est sur un motu. Votre pension vient vous chercher en bateau directement au quai de l'aérodrome.",
            priceLocal: "Souvent inclus pension",
            priceEur: "0 à 10 €",
            alternatives: "Bateau-taxi local si vous logez chez l'habitant sans transfert prévu.",
            localTip: "Prévenir impérativement votre hébergeur de votre heure d'arrivée."
          },
          {
            route: "Faire le tour de l'île principale de Maupiti (10 km)",
            bestChoice: "Vélo ou marche à pied",
            modes: ["Vélo", "À pied"],
            howTo: "Louer un vélo auprès de votre pension : la route côtière fait le tour complet de l'île sur du plat.",
            priceLocal: "1 000 à 1 500 F CFP / jour",
            priceEur: "8 à 13 € / jour",
            alternatives: "Tout est accessible à pied pour les bons marcheurs.",
            localTip: "Il n'y a quasiment aucune voiture de location ni taxi sur Maupiti."
          }
        ],
        "liaisons-sous-le-vent": [
          {
            route: "Enchaîner Huahine, Raiatea, Bora Bora & Maupiti",
            bestChoice: "Vols courts Air Tahiti (15 à 25 min)",
            modes: ["Avion", "Bateau"],
            howTo: "Les rotations aériennes relient quotidiennement ces îles (parfois avec correspondance à Raiatea ou Bora Bora).",
            priceLocal: "Inclus Pass Îles / ~10 000–20 000 F CFP",
            priceEur: "~85–170 € hors Pass",
            alternatives: "Location de voilier ou catamaran avec skipper pour naviguer de lagon en lagon.",
            localTip: "Les vols sont très courts : gardez vos effets personnels essentiels en cabine."
          }
        ],
        "tupai": [
          {
            route: "Bora Bora → Atoll de Tupai",
            bestChoice: "Excursion bateau journée ou survol",
            modes: ["Bateau", "Hélicoptère"],
            howTo: "Départ en bateau rapide depuis Bora Bora (environ 45 min à 1h selon la mer).",
            priceLocal: "11 000 à 16 000 F CFP",
            priceEur: "95 à 135 €",
            alternatives: "Survol panoramique depuis Bora Bora pour voir la forme de cœur.",
            localTip: "Atoll privé/inhabité : accès uniquement encadré."
          }
        ],
        "maupihaa": [
          {
            route: "Îles Sous-le-Vent → Maupihaa (Mopelia)",
            bestChoice: "Voilier privé ou goélette",
            modes: ["Voilier", "Bateau"],
            howTo: "Navigation hauturière depuis Maupiti ou Raiatea (environ 160 km à l'ouest).",
            priceLocal: "Variable selon affrètement",
            priceEur: "Sur devis",
            alternatives: "Aucune liaison aérienne régulière.",
            localTip: "La passe d'entrée dans le lagon est étroite avec un fort courant sortant : réservé aux navigateurs aguerris."
          }
        ],
        "manuae": [
          {
            route: "Îles Sous-le-Vent → Manuae (Scilly)",
            bestChoice: "Voilier hauturier",
            modes: ["Voilier", "Bateau"],
            howTo: "Accès exclusivement par voie maritime depuis Raiatea, Bora Bora ou Maupiti.",
            priceLocal: "Variable selon affrètement",
            priceEur: "Sur devis",
            alternatives: "Aucune liaison commerciale régulière.",
            localTip: "Atoll dépourvu de passe navigable pour les gros bateaux : mouillage à l'extérieur ou accès en annexe."
          }
        ],
        "motu-one": [
          {
            route: "Îles Sous-le-Vent → Motu One (Bellinghausen)",
            bestChoice: "Voilier en navigation hauturière",
            modes: ["Voilier"],
            howTo: "Atoll le plus au nord de l'archipel de la Société, accessible uniquement en voilier privé.",
            priceLocal: "Navigation privée",
            priceEur: "Sur devis",
            alternatives: "Aucune desserte aérienne ni maritime régulière.",
            localTip: "Pas de passe dans le récif : débarquement très délicat."
          }
        ]
      }
    },
    "tuamotu": {
      label: "Archipel des Tuamotu",
      islands: {
        "rangiroa": [
          {
            route: "Aéroport → Villages d'Avatoru et Tiputa",
            bestChoice: "Vélo ou transfert pension",
            modes: ["Vélo", "Voiture", "Bateau-taxi"],
            howTo: "Le motu principal fait environ 12 km de route plate entre la passe d'Avatoru et la passe de Tiputa. Les pensions assurent l'accueil à l'aéroport.",
            priceLocal: "1 500 à 2 000 F CFP / jour (vélo)",
            priceEur: "13 à 17 € / jour",
            alternatives: "Taxi-boat indispensable pour traverser la passe de Tiputa vers le village de Tiputa (500 à 1 000 F CFP).",
            localTip: "Le vélo est roi sur Rangiroa : tout est plat et la route longe le lagon."
          }
        ],
        "fakarava": [
          {
            route: "Aéroport → Village de Rotoava (Nord) & Passe Sud (Tetamanu)",
            bestChoice: "Vélo au Nord + Bateau-taxi vers le Sud",
            modes: ["Vélo", "Bateau-taxi"],
            howTo: "Rotoava est à 4 km de l'aéroport (transfert pension + location de vélo sur place). Pour la passe Sud, compter 1h30 de bateau sur le lagon.",
            priceLocal: "5 000 à 7 000 F CFP (bateau Sud)",
            priceEur: "42 à 59 €",
            alternatives: "Scooter ou voiture électrique à Rotoava pour explorer les plages du nord.",
            localTip: "Réserver le transfert bateau vers le Sud en même temps que votre pension à Tetamanu."
          }
        ],
        "tikehau": [
          {
            route: "Aéroport → Village de Tuherahera & motu",
            bestChoice: "Vélo et bateau de transfert",
            modes: ["Vélo", "Bateau"],
            howTo: "Le village principal est juste à côté de la piste d'atterrissage. Si votre pension est sur un motu isolé, transfert en bateau inclus ou organisé.",
            priceLocal: "1 500 F CFP / jour (vélo)",
            priceEur: "~13 € / jour",
            alternatives: "Marche à pied dans le village (tout se fait en 15 minutes).",
            localTip: "Prendre une lampe frontale pour rouler à vélo le soir, l'éclairage public est minimal."
          }
        ],
        "manihi": [
          {
            route: "Aéroport → Village de Turipaoa & fermes perlières",
            bestChoice: "Bateau de pension & vélo",
            modes: ["Bateau", "Vélo"],
            howTo: "Traversée courte en bateau depuis le motu de l'aéroport vers le village principal ou les pensions.",
            priceLocal: "Inclus / 1 500 F CFP vélo",
            priceEur: "0 à 13 €",
            alternatives: "Excursions lagunaires organisées par les hébergements.",
            localTip: "Les déplacements entre motu se font uniquement en bateau."
          }
        ],
        "apataki": [
          {
            route: "Aéroport → Village de Niutao (Apataki)",
            bestChoice: "Bateau local & vélo",
            modes: ["Bateau", "Vélo"],
            howTo: "Accueil par votre hébergeur à l'aérodrome puis déplacement à pied ou à vélo dans le village.",
            priceLocal: "Inclus pension",
            priceEur: "0 €",
            alternatives: "Bateau pour les sorties vers les passes.",
            localTip: "Atoll peu touristique : toujours coordonner son arrivée avec son hôte."
          }
        ],
        "ahe": [
          {
            route: "Aéroport → Village de Tenukupara (Ahe)",
            bestChoice: "Bateau-navette & vélo",
            modes: ["Bateau", "Vélo"],
            howTo: "Transfert en bateau depuis le motu de l'aérodrome vers le village ou la pension.",
            priceLocal: "Inclus / 1 500 F CFP",
            priceEur: "0 à 13 €",
            alternatives: "Kayak mis à disposition par les pensions sur le lagon.",
            localTip: "Vols Air Tahiti quelques fois par semaine seulement."
          }
        ],
        "aratika": [
          {
            route: "Aéroport → Village de Paparara (Aratika)",
            bestChoice: "Transfert hôte & vélo",
            modes: ["Bateau", "Vélo"],
            howTo: "Organisation directe avec votre pension ou famille d'accueil avant le vol.",
            priceLocal: "Inclus pension",
            priceEur: "0 €",
            alternatives: "Marche à pied le long du lagon.",
            localTip: "Prévoir du liquide (F CFP), aucun distributeur sur l'atoll."
          }
        ],
        "niau": [
          {
            route: "Aéroport → Village de Tupana (Niau)",
            bestChoice: "Vélo ou voiture de l'hôte",
            modes: ["Vélo", "Voiture"],
            howTo: "Niau est un atoll fermé : on circule facilement par la piste circulaire à vélo.",
            priceLocal: "1 000 à 1 500 F CFP / jour",
            priceEur: "8 à 13 € / jour",
            alternatives: "À pied autour du village.",
            localTip: "Atoll sans passe maritime : accès quasi exclusivement par avion."
          }
        ],
        "raroia": [
          {
            route: "Aéroport → Village de Garumaoa (Raroia)",
            bestChoice: "Bateau & vélo",
            modes: ["Bateau", "Vélo"],
            howTo: "Transfert depuis la piste vers le village de Garumaoa assuré par les habitants ou pensions.",
            priceLocal: "Inclus pension",
            priceEur: "0 €",
            alternatives: "Bateau pour rejoindre le motu du Kon-Tiki.",
            localTip: "Bien vérifier les jours de rotation aérienne (1 à 2 vols/semaine)."
          }
        ],
        "raraka": [
          {
            route: "Aéroport → Village de Raraka",
            bestChoice: "Transfert hôte & vélo",
            modes: ["Bateau", "Vélo"],
            howTo: "Accueil à l'aérodrome par votre hébergeur et déplacements tranquilles à vélo ou en bateau sur le lagon.",
            priceLocal: "Inclus pension",
            priceEur: "0 €",
            alternatives: "À pied autour du village.",
            localTip: "Souvent desservi en combiné avec Fakarava : vérifier les horaires exacts."
          }
        ],
        "makemo": [
          {
            route: "Aéroport → Village de Pouheva (Makemo)",
            bestChoice: "Vélo ou transfert voiture",
            modes: ["Vélo", "Voiture"],
            howTo: "L'aéroport est relié par la route au village principal de Pouheva (environ 10 km).",
            priceLocal: "1 500 F CFP / jour (vélo)",
            priceEur: "~13 € / jour",
            alternatives: "Transfert organisé par votre hébergement.",
            localTip: "Atoll administratif central des Tuamotu avec quelques commerces et une infirmerie."
          }
        ],
        "anaa": [
          {
            route: "Aéroport → Village de Tukuhora (Anaa)",
            bestChoice: "Vélo ou voiture locale",
            modes: ["Vélo", "Voiture"],
            howTo: "Liaison terrestre directe entre l'aérodrome et le village principal.",
            priceLocal: "1 500 F CFP / jour",
            priceEur: "~13 € / jour",
            alternatives: "À pied dans le bourg.",
            localTip: "Pas de passe profonde : les bateaux mouillent à l'extérieur ou passent en annexe."
          }
        ],
        "kauehi": [
          {
            route: "Aéroport → Village de Tearavero (Kauehi)",
            bestChoice: "Transfert hôte & vélo",
            modes: ["Bateau", "Vélo"],
            howTo: "Accueil à l'aérodrome par votre pension et déplacements en vélo ou bateau.",
            priceLocal: "Inclus pension",
            priceEur: "0 €",
            alternatives: "Marche le long des cocoteraies.",
            localTip: "Peu de vols hebdomadaires, souvent combinés avec Fakarava ou Raraka."
          }
        ],
        "arutua": [
          {
            route: "Aéroport → Village de Rautini (Arutua)",
            bestChoice: "Bateau de transfert & vélo",
            modes: ["Bateau", "Vélo"],
            howTo: "Transfert en bateau depuis le motu de l'aérodrome jusqu'au village de Rautini.",
            priceLocal: "Inclus pension",
            priceEur: "0 €",
            alternatives: "Vélo dans le village.",
            localTip: "Prévoir espèces et réservations confirmées avant le départ."
          }
        ],
        "kaukura": [
          {
            route: "Aéroport → Village de Raitahiti (Kaukura)",
            bestChoice: "Vélo & bateau lagonaire",
            modes: ["Vélo", "Bateau"],
            howTo: "Accueil direct à l'arrivée du vol Air Tahiti par votre hébergement.",
            priceLocal: "Inclus pension",
            priceEur: "0 €",
            alternatives: "Marche à pied.",
            localTip: "Atoll voisin d'Arutua et Apataki, idéal à combiner."
          }
        ],
        "mataiva": [
          {
            route: "Aéroport → Village de Pahua (Mataiva)",
            bestChoice: "Vélo & bateau",
            modes: ["Vélo", "Bateau"],
            howTo: "Un petit pont relie les deux côtés du village près de la passe ; le vélo permet d'explorer facilement l'atoll.",
            priceLocal: "1 500 F CFP / jour",
            priceEur: "~13 € / jour",
            alternatives: "Bateau avec guide local pour traverser les bassins du lagon en damier.",
            localTip: "Très proche de Rangiroa (vol court de 20 min)."
          }
        ],
        "takapoto": [
          {
            route: "Aéroport → Village de Fakatopatere (Takapoto)",
            bestChoice: "Vélo ou voiture de pension",
            modes: ["Vélo", "Voiture"],
            howTo: "Route plate longeant le lagon entre l'aérodrome et le village.",
            priceLocal: "1 500 F CFP / jour",
            priceEur: "~13 € / jour",
            alternatives: "Bateau sur le lagon fermé.",
            localTip: "Atoll sans passe océanique."
          }
        ],
        "takaroa": [
          {
            route: "Aéroport → Village de Teavaroa (Takaroa)",
            bestChoice: "Vélo & bateau",
            modes: ["Vélo", "Bateau"],
            howTo: "Accueil à l'aérodrome situé juste à côté du village principal.",
            priceLocal: "1 500 F CFP / jour",
            priceEur: "~13 € / jour",
            alternatives: "À pied dans Teavaroa.",
            localTip: "Voisin immédiat de Takapoto."
          }
        ],
        "hikueru": [
          {
            route: "Aéroport → Village de Tupapati (Hikueru)",
            bestChoice: "Vélo ou transfert local",
            modes: ["Vélo", "Voiture"],
            howTo: "Déplacement organisé avec votre hôte à l'arrivée du vol.",
            priceLocal: "Inclus pension",
            priceEur: "0 €",
            alternatives: "À pied.",
            localTip: "Atoll très isolé : aucun distributeur automatique."
          }
        ],
        "hao": [
          {
            route: "Aéroport → Village d'Otepa (Hao)",
            bestChoice: "Voiture ou vélo",
            modes: ["Voiture", "Vélo"],
            howTo: "Hao dispose d'une longue route goudronnée héritée de son passé militaire : vélo ou voiture très pratiques.",
            priceLocal: "1 500 à 5 000 F CFP / jour",
            priceEur: "13 à 42 € / jour",
            alternatives: "Transfert pension depuis l'aéroport.",
            localTip: "Piste d'atterrissage longue desservie régulièrement depuis Tahiti."
          }
        ],
        "reao": [
          {
            route: "Aéroport → Village de Tapuarava (Reao)",
            bestChoice: "Vélo ou transfert hôte",
            modes: ["Vélo", "Voiture"],
            howTo: "Accueil par votre hébergeur à l'aérodrome situé à l'extrémité de l'atoll.",
            priceLocal: "Inclus pension",
            priceEur: "0 €",
            alternatives: "À pied.",
            localTip: "L'un des atolls les plus éloignés de Tahiti (environ 3h30 de vol avec escale)."
          }
        ],
        "puka-puka": [
          {
            route: "Aéroport → Village de Teonemahina (Puka Puka)",
            bestChoice: "Marche à pied ou vélo",
            modes: ["À pied", "Vélo"],
            howTo: "Très petit atoll : tout se rejoint rapidement depuis l'aérodrome avec l'aide des habitants.",
            priceLocal: "Inclus hôte",
            priceEur: "0 €",
            alternatives: "Goélette de ravitaillement depuis Papeete.",
            localTip: "Liaison aérienne peu fréquente : vérifier les correspondances."
          }
        ],
        "napuka": [
          {
            route: "Aéroport → Village de Tepukamaruia (Napuka)",
            bestChoice: "Vélo ou transfert local",
            modes: ["Vélo", "Bateau"],
            howTo: "Organisation préalable indispensable avec votre hébergement local.",
            priceLocal: "Inclus hôte",
            priceEur: "0 €",
            alternatives: "À pied.",
            localTip: "Atoll des Îles du Désappointement, très peu fréquenté."
          }
        ],
        "fangatau": [
          {
            route: "Aéroport → Village de Teana (Fangatau)",
            bestChoice: "Vélo ou marche",
            modes: ["Vélo", "À pied"],
            howTo: "Accueil à la piste d'atterrissage par votre pension ou famille d'accueil.",
            priceLocal: "Inclus hôte",
            priceEur: "0 €",
            alternatives: "Bateau sur le lagon.",
            localTip: "Prévoir tout le nécessaire avant le départ (petite épicerie locale limitée)."
          }
        ],
        "fakahina": [
          {
            route: "Aéroport → Village de Tarione (Fakahina)",
            bestChoice: "Vélo ou transfert hôte",
            modes: ["Vélo", "Voiture"],
            howTo: "Liaison directe entre l'aérodrome et le village assurée par les hôtes.",
            priceLocal: "Inclus hôte",
            priceEur: "0 €",
            alternatives: "À pied.",
            localTip: "Vérifier les jours de vol Air Tahiti (souvent 1 vol hebdomadaire)."
          }
        ],
        "tikei": [
          {
            route: "Tuamotu → Atoll de Tikei",
            bestChoice: "Voilier ou bateau affrété depuis Takaroa",
            modes: ["Voilier", "Bateau"],
            howTo: "Pas d'aéroport ni de village permanent : accès uniquement par bateau depuis les atolls voisins (Takaroa / Takapoto).",
            priceLocal: "Sur affrètement",
            priceEur: "Sur devis",
            alternatives: "Aucune liaison régulière.",
            localTip: "Atoll sans passe navigable : débarquement en annexe par mer calme."
          }
        ]
      }
    },
    "marquises": {
      label: "Archipel des Marquises",
      islands: {
        "nuku-hiva": [
          {
            route: "Aéroport de Terre Déserte → Village de Taiohae",
            bestChoice: "Transfert 4x4 de pension ou location 4x4",
            modes: ["4x4", "Bateau-taxi"],
            howTo: "La piste d'atterrissage est à 1h30 de route de montagne de Taiohae. Réserver impérativement un transfert 4x4 ou récupérer un 4x4 sur place.",
            priceLocal: "4 000 à 6 000 F CFP (transfert)",
            priceEur: "34 à 50 €",
            alternatives: "Bateau-taxi depuis la baie d'Anaho/Hatiheu (30 à 45 min en mer, très pratique si le temps est beau).",
            localTip: "Ne louez pas une petite citadine aux Marquises : un 4x4 ou pick-up est indispensable pour les pistes."
          }
        ],
        "hiva-oa": [
          {
            route: "Aéroport d'Atuona → Village & site de Puamau",
            bestChoice: "Location de 4x4 ou excursion guidée",
            modes: ["4x4"],
            howTo: "L'aéroport est sur les hauteurs à 15 min d'Atuona. Pour rejoindre Puamau (tiki géants) à l'est, compter 1h30 à 2h de piste escarpée.",
            priceLocal: "9 000 à 13 000 F CFP / jour (4x4)",
            priceEur: "75 à 110 € / jour",
            alternatives: "Excursion à la journée avec guide local marquisien (souvent plus rentable et sécurisant).",
            localTip: "Les routes sont très pentues et glissantes après la pluie : le vélo est déconseillé hors du bourg d'Atuona."
          }
        ],
        "ua-pou": [
          {
            route: "Aéroport d'Aneou → Village d'Hakahau",
            bestChoice: "Transfert 4x4 de pension",
            modes: ["4x4", "À pied"],
            howTo: "L'aérodrome est à environ 20-30 min de piste du bourg principal d'Hakahau.",
            priceLocal: "2 000 à 3 000 F CFP",
            priceEur: "17 à 25 €",
            alternatives: "Location de 4x4 avec chauffeur pour explorer les vallées (Hohoi, Hakamaii).",
            localTip: "Beaucoup de randonnées partent directement à pied depuis Hakahau."
          }
        ],
        "ua-huka": [
          {
            route: "Aéroport → Villages de Vaipaee, Hane & Hokatu",
            bestChoice: "4x4 avec chauffeur ou cheval",
            modes: ["4x4", "Cheval"],
            howTo: "Accueil à l'aérodrome par votre pension. Les trois villages sont reliés par une route côtière spectaculaire à flanc de falaise.",
            priceLocal: "6 000 à 10 000 F CFP (tour 4x4)",
            priceEur: "50 à 85 €",
            alternatives: "Balade à cheval pour traverser les plateaux arides.",
            localTip: "Très peu de véhicules de location sans chauffeur sur l'île : passer par votre pension."
          }
        ],
        "liaisons-marquises": [
          {
            route: "Marquises Nord (Nuku Hiva / Ua Pou / Ua Huka) ↔ Marquises Sud (Hiva Oa)",
            bestChoice: "Vol intérieur Air Tahiti (~45 à 55 min)",
            modes: ["Avion", "Bateau"],
            howTo: "Relie les îles équipées d'un aérodrome ; pour Fatu Hiva et Tahuata, poursuivre ensuite en navette maritime depuis Hiva Oa.",
            priceLocal: "Inclus Pass / ~15 000–25 000 F CFP",
            priceEur: "~125–210 € hors Pass",
            alternatives: "Cargo mixte Aranui 5 ou Taporo (rotations espacées).",
            localTip: "Les vols inter-îles aux Marquises ont des fréquences limitées : planifiez vos étapes avec souplesse."
          }
        ],
        "tahuata": [
          {
            route: "Hiva Oa → Île de Tahuata (Vaitahu)",
            bestChoice: "Navette maritime (Te Ata O Hiva) ou bateau-taxi",
            modes: ["Bateau"],
            howTo: "Tahuata n'a pas d'aéroport : prendre la navette maritime communale ou un bateau-taxi depuis le port de Tahauku (Atuona, Hiva Oa) en 20 à 30 min.",
            priceLocal: "1 500 à 3 000 F CFP / trajet",
            priceEur: "13 à 25 € / trajet",
            alternatives: "Excursion à la journée organisée depuis Hiva Oa.",
            localTip: "Vérifier les jours de rotation de la navette communale avant de réserver votre nuit sur Tahuata."
          }
        ],
        "fatu-hiva": [
          {
            route: "Hiva Oa → Fatu Hiva (Omoa ou Hanavave)",
            bestChoice: "Navette maritime ou cargo mixte Aranui 5",
            modes: ["Bateau"],
            howTo: "Aucun aéroport sur l'île : accès uniquement par bateau depuis Hiva Oa (environ 3 à 4h de traversée parfois sportive).",
            priceLocal: "4 000 à 8 000 F CFP / trajet",
            priceEur: "34 à 67 € / trajet",
            alternatives: "Voilier de passage mouillant dans la Baie des Vierges (Hanavave).",
            localTip: "Entre Omoa et Hanavave, on se déplace en petit bateau côtier ou par le célèbre sentier de randonnée de 16 km."
          }
        ],
        "fatu-huku": [
          {
            route: "Hiva Oa ou Ua Pou → Îlot de Fatu Huku",
            bestChoice: "Bateau privé / voilier",
            modes: ["Bateau", "Voilier"],
            howTo: "Île inhabitée et escarpée au nord d'Hiva Oa : observation depuis la mer uniquement.",
            priceLocal: "Sur affrètement",
            priceEur: "Sur devis",
            alternatives: "Aucune liaison régulière.",
            localTip: "Falaises verticales sans plage d'accostage."
          }
        ]
      }
    },
    "australes": {
      label: "Archipel des Australes",
      islands: {
        "rurutu": [
          {
            route: "Aéroport → Moerai, Avera & tour de l'île",
            bestChoice: "Scooter ou voiture de location",
            modes: ["Scooter", "Voiture", "Vélo"],
            howTo: "L'aéroport est tout près de Moerai. Louer un scooter ou une voiture auprès de votre pension pour faire le tour de l'île (environ 30 km).",
            priceLocal: "4 000 à 7 000 F CFP / jour",
            priceEur: "34 à 59 € / jour",
            alternatives: "Vélo possible sur la côte, mais la traversée centrale par les collines grimpe sec.",
            localTip: "En saison des baleines (juil.–oct.), les sorties bateau partent directement des ports d'Avera ou Moerai."
          }
        ],
        "tubuai": [
          {
            route: "Aéroport → Village de Mataura & tour de Tubuai",
            bestChoice: "Vélo ou voiture de location",
            modes: ["Vélo", "Voiture"],
            howTo: "Île vaste et relativement plate sur sa ceinture côtière : le vélo est très agréable pour rejoindre les plages.",
            priceLocal: "1 500 F CFP / jour (vélo)",
            priceEur: "~13 € / jour",
            alternatives: "Voiture de location pour visiter toute l'île sans effort.",
            localTip: "Chef-lieu administratif des Australes avec banques, commerces et location facile."
          }
        ],
        "raivavae": [
          {
            route: "Aéroport → Villages de Rairua / Anatonu & lagon",
            bestChoice: "Vélo & bateau-taxi vers les motu",
            modes: ["Vélo", "Bateau"],
            howTo: "La piste d'atterrissage est sur la pointe sud-ouest : accueil par votre pension puis vélo sur la route côtière plate (20 km).",
            priceLocal: "1 500 F CFP / jour (vélo)",
            priceEur: "~13 € / jour",
            alternatives: "Pirogue à moteur avec un guide local pour aller au Motu Piscine (Vaiamanu).",
            localTip: "Île très paisible sans location de voiture classique."
          }
        ],
        "rimatara": [
          {
            route: "Aéroport → Amaru, Anapoto & Mutuaura",
            bestChoice: "Vélo ou marche à pied",
            modes: ["Vélo", "À pied"],
            howTo: "Petite île circulaire de 8 km de tour : tout est accessible en 15-20 min de vélo.",
            priceLocal: "1 000 à 1 500 F CFP / jour",
            priceEur: "8 à 13 € / jour",
            alternatives: "Transfert voiture assuré par la pension à l'aéroport.",
            localTip: "Respecter les zones de protection du Lori de Rimatara (oiseau endémique)."
          }
        ],
        "liaisons-australes": [
          {
            route: "Circuler entre Tubuai, Rurutu, Raivavae & Rimatara",
            bestChoice: "Vols Air Tahiti (30 à 55 min entre îles)",
            modes: ["Avion", "Bateau"],
            howTo: "Les rotations aériennes relient les îles dotées d'un aérodrome (parfois avec escale à Tahiti ou Tubuai).",
            priceLocal: "Inclus Pass / ~12 000–22 000 F CFP",
            priceEur: "~100–185 € hors Pass",
            alternatives: "Cargo mixte Tuhaa Pae IV pour le fret et les voyageurs au long cours.",
            localTip: "Le climat est plus frais et venteux qu'aux Îles de la Société, surtout entre juin et octobre."
          }
        ],
        "rapa": [
          {
            route: "Tahiti ou Raivavae → Île de Rapa Iti",
            bestChoice: "Cargo mixte Tuhaa Pae IV",
            modes: ["Bateau"],
            howTo: "Rapa n'a pas d'aéroport : le seul moyen régulier est la goélette Tuhaa Pae IV au départ de Papeete (environ 40 à 50h de mer selon escales).",
            priceLocal: "15 000 à 35 000 F CFP",
            priceEur: "125 à 295 €",
            alternatives: "Voilier hauturier en saison australe.",
            localTip: "Sur place, aucun véhicule de location : tout se fait à pied par les sentiers ou en petit bateau dans la baie d'Ahurei."
          }
        ],
        "maria": [
          {
            route: "Rimatara → Atoll inhabité des Îles Maria",
            bestChoice: "Voilier privé ou bateau affrété",
            modes: ["Voilier", "Bateau"],
            howTo: "Atoll isolé à environ 200 km au nord-ouest de Rimatara, sans infrastructure ni vol régulier.",
            priceLocal: "Sur affrètement",
            priceEur: "Sur devis",
            alternatives: "Aucune liaison commerciale.",
            localTip: "Réserve naturelle abritant de nombreux oiseaux marins."
          }
        ]
      }
    },
    "gambier": {
      label: "Archipel des Gambier",
      islands: {
        "mangareva": [
          {
            route: "Aéroport (Motu Totegegie) → Village de Rikitea (Mangareva)",
            bestChoice: "Navette bateau jusqu'au quai de Rikitea",
            modes: ["Bateau"],
            howTo: "L'aéroport est situé sur un motu à 45 min de traversée lagonaire de Rikitea. Votre pension ou la navette maritime assure la liaison dès l'arrivée du vol.",
            priceLocal: "1 500 à 2 500 F CFP / trajet",
            priceEur: "13 à 21 € / trajet",
            alternatives: "Bateau privé de votre hébergement (souvent inclus dans le séjour).",
            localTip: "Prévenir impérativement votre pension avant le vol depuis Tahiti (environ 3h30 de vol)."
          },
          {
            route: "Se déplacer sur Mangareva",
            bestChoice: "Vélo ou marche à pied autour de Rikitea",
            modes: ["Vélo", "À pied", "Voiture"],
            howTo: "Louer un vélo à Rikitea pour explorer le littoral et les sentiers d'accès aux points de vue.",
            priceLocal: "1 500 F CFP / jour (vélo)",
            priceEur: "~13 € / jour",
            alternatives: "Location de voiture disponible en très petit nombre à Rikitea.",
            localTip: "Pensez à retirer des espèces à Tahiti avant de partir pour les Gambier."
          }
        ],
        "iles-peripheriques-gambier": [
          {
            route: "Mangareva (Rikitea) → Aukena, Akamaru & Taravai",
            bestChoice: "Bateau privé ou excursion lagonaire",
            modes: ["Bateau"],
            howTo: "Traversées courtes sur le lagon depuis Rikitea avec un batelier local ou votre pension pour visiter les chapelles et villages voisins.",
            priceLocal: "3 000 à 8 000 F CFP (selon sortie)",
            priceEur: "25 à 67 €",
            alternatives: "Sortie combinée à la journée sur le lagon des Gambier.",
            localTip: "Toujours convenir de l'heure de retour à l'avance et vérifier la météo lagonaire."
          }
        ]
      }
    }
  }
};
