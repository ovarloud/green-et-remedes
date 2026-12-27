import type { GolfCase } from '../../types/game';

export const POTAGER_VERGER_SUD_CASES: GolfCase[] = [
  // ─────────────────────────────────────────────
  // PAR 3 — 8 CAS (1 étape chacun, 115 à 175 m)
  // ─────────────────────────────────────────────
  {
    id: 'pv-01',
    courseId: 'potager-verger-sud',
    par: 3,
    distanceMeters: 125,
    topicKey: 'basilic-montee-fleurs',
    title: 'Basilic qui monte en fleurs',
    categoryLabel: 'Aromatiques · Été',
    scenario:
      "Mi-juillet sur votre terrasse de Draguignan, les cigales chantent et votre beau basilic Grand Vert commence à dresser des épis floraux blancs au sommet des tiges. Les feuilles du bas semblent déjà plus petites.",
    steps: [
      {
        stepTitle: 'Freiner la floraison et prolonger la récolte',
        prompt: 'Quel geste simple réalisez-vous dès aujourd’hui pour garder un feuillage tendre et parfumé jusqu’en septembre ?',
        caddieHint: 'Lorsque la plante prépare ses graines, elle détourne son énergie de ses feuilles.',
        options: [
          {
            id: 'pv-01-s1-a',
            label: 'Pincer les hampes florales juste au-dessus d’une paire de feuilles',
            isCorrect: true,
            feedback:
              'Superbe approche ! En pinçant les sommités fleuries au-dessus d’un nœud foliaire, vous forcez le basilic à se ramifier et à produire de nouvelles feuilles tendres et parfumées.',
          },
          {
            id: 'pv-01-s1-b',
            label: 'Laisser toutes les fleurs s’épanouir pour fortifier la plante',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Dommage, le basilic est une annuelle : dès qu’il fleurit et graine, son cycle s’accélère, les tiges durcissent et les feuilles perdent en arôme. Gardez seulement un pied à graines si vous voulez en récolter.',
          },
          {
            id: 'pv-01-s1-c',
            label: 'Rabattre toutes les tiges à 2 cm du sol en plein soleil',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Une coupe si sévère en plein juillet prive la plante de ses réserves photosynthétiques et expose les tiges nues à une brûlure solaire immédiate.',
          },
          {
            id: 'pv-01-s1-d',
            label: 'Arroser à l’eau glacée chaque midi sur tout le feuillage',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Risque de choc thermique et de brûlures par effet loupe au soleil ! Le basilic déteste l’eau froide sur ses feuilles et préfère un arrosage doux au pied tôt le matin.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Garder un basilic généreux tout l’été dans le Sud',
      protocol:
        'Dès l’apparition des boutons floraux, pincez avec les ongles ou un petit sécateur propre juste au-dessus d’une paire de feuilles. Arrosez régulièrement au pied (sans mouiller le feuillage) et paillez la surface du pot ou du carré pour éviter le stress hydrique qui déclenche la montée en graines.',
      precaution:
        'Évitez les tailles en pleine chaleur de l’après-midi et ne coupez jamais plus du tiers de la touffe à la fois. Si vous cultivez en pot, un emplacement à mi-ombre l’après-midi (soleil du matin) prolonge nettement la production.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-02',
    courseId: 'potager-verger-sud',
    par: 3,
    distanceMeters: 132,
    topicKey: 'persil-soleil-juillet',
    title: 'Persil qui grille au soleil',
    categoryLabel: 'Aromatiques · Canicule',
    scenario:
      "En plein mois de juillet dans le Gard, votre touffe de persil plat installée en bordure plein sud jaunit, sèche sur les pointes et s’affaisse chaque après-midi malgré un sol pourtant arrosé la veille.",
    steps: [
      {
        stepTitle: 'Protéger un feuillage sensible à la réverbération',
        prompt: 'Quelle mesure corrige le mieux cette brûlure estivale du persil ?',
        caddieHint: 'Contrairement au thym ou au romarin, le persil préfère une lumière filtrée et un pied frais.',
        options: [
          {
            id: 'pv-02-s1-a',
            label: 'Ajouter une double dose d’engrais minéral azoté en surface',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Un excès d’engrais concentré en pleine chaleur brûle les radicelles par stress salin et aggrave immédiatement le flétrissement du feuillage.',
          },
          {
            id: 'pv-02-s1-b',
            label: 'Installer une mi-ombre et pailler généreusement au pied',
            isCorrect: true,
            feedback:
              'En plein dans le green ! Le persil apprécie la fraîcheur : un voile d’ombrage (ou l’ombre d’un pied de tomate voisin) combiné à un paillage de 4 cm limite l’évaporation et stoppe les brûlures.',
          },
          {
            id: 'pv-02-s1-c',
            label: 'Supprimer le paillage et laisser la terre à nu pour aérer',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'À nu sous le soleil du Gard, la terre argilo-calcaire croûte, dépasse les 45 °C en surface et dessèche les racines superficielles du persil en quelques heures.',
          },
          {
            id: 'pv-02-s1-d',
            label: 'Traiter aussitôt à la bouillie bordelaise contre la chaleur',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La bouillie bordelaise est un fongicide préventif à base de cuivre, totalement inutile contre un coup de soleil et susceptible de tacher et stresser encore plus vos aromatiques.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Cultiver un persil frais malgré la canicule méditerranéenne',
      protocol:
        'Abritez la touffe aux heures les plus chaudes (12 h–17 h) grâce à une canisse légère, un voile d’ombrage à 30–50 % ou l’ombre naturelle de légumes hauts (tomates, maïs doux, haricots à rames). Paillez de 3 à 5 cm (paillette de lin, feuilles sèches, tontes bien séchées) et arrosez régulièrement le matin au pied.',
      precaution:
        'Coupez d’abord les brins complètement grillés pour relancer le cœur. Évitez de récolter aux heures chaudes et ne mouillez pas le feuillage sous un soleil direct.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-03',
    courseId: 'potager-verger-sud',
    par: 3,
    distanceMeters: 148,
    topicKey: 'escargots-limaces-orage',
    title: 'Escargots et limaces après orage',
    categoryLabel: 'Auxiliaires · Ravageurs',
    scenario:
      "Après un violent orage d’août près d’Aubagne, vos jeunes laitues à couper et vos semis de mâche sont couverts de bave brillante et grignotés. Des escargots petits-gris et quelques limaces se cachent sous les planches.",
    steps: [
      {
        stepTitle: 'Réguler les gastéropodes sans empoisonner le jardin',
        prompt: 'Quelle combinaison naturelle protège efficacement vos salades tout en respectant la vie du sol ?',
        caddieHint: 'Pensez aux barrières sèches, aux refuges à auxiliaires et au ramassage malin à la fraîche.',
        options: [
          {
            id: 'pv-03-s1-a',
            label: 'Répandre un large cordon de sel de cuisine tout autour des rangs',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'À proscrire ! Le sel brûle les racines, détruit les vers de terre et stérilise durablement votre sol potager après la première pluie.',
          },
          {
            id: 'pv-03-s1-b',
            label: 'Épandre des granulés bleus classiques au métaldéhyde en vrac',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Très dangereux : le métaldéhyde empoisonne les hérissons, les oiseaux, les chats et les chiens, alors qu’il existe des gestes mécaniques doux et sûrs.',
          },
          {
            id: 'pv-03-s1-c',
            label: 'Ramassage sous abri humide, coquilles ou cendre sèche et refuge à hérissons',
            isCorrect: true,
            feedback:
              'Magnifique geste écolo ! Les tuiles retournées ou planches humides concentrent les limaces pour un ramassage matinal facile, les coquilles d’œufs/cendre sèche forment une barrière irritante et les hérissons sont de redoutables alliés.',
          },
          {
            id: 'pv-03-s1-d',
            label: 'Arroser les jeunes salades chaque soir à 22 h en pluie fine',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un arrosage nocturne par aspersion déroule le tapis rouge aux escargots et limaces qui sortent chasser dès que tout est humide et frais.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Limiter escargots et limaces naturellement après la pluie',
      protocol:
        'Posez des pièges-abris (planche humide, pot en terre cuite retourné, écorce de pamplemousse) près des cultures et relevez-les tôt le matin pour éloigner les gastéropodes. Doublez la protection des jeunes plants avec une barrière sèche (coquilles d’œufs broyées, cendre de bois tamisée sèche ou sciure grossière) et aménagez un tas de bois/feuilles pour accueillir hérissons, crapauds et carabes.',
      precaution:
        'La cendre de bois perd son effet dès qu’elle est mouillée : ne l’épandez qu’avec parcimonie (elle est très alcaline en sol déjà calcaire) et renouvelez-la après la pluie. En cas d’attaque extrême sur jeunes semis, seul un granulé au phosphate ferrique homologué en agriculture biologique peut dépanner à faible dose.',
      redFlag:
        'Évitez absolument le sel fin, l’eau de Javel et les anti-limaces au métaldéhyde, hautement toxiques pour les animaux domestiques, la faune sauvage et la fertilité microbienne du sol.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-04',
    courseId: 'potager-verger-sud',
    par: 3,
    distanceMeters: 155,
    topicKey: 'tomates-fendues-arrosage',
    title: 'Tomates qui se fendent',
    categoryLabel: 'Légumes-fruits · Eau',
    scenario:
      "Près de Cavaillon dans le Luberon, vous revenez après quatre jours très chauds et secs. Vous arrosez abondamment vos Cœur de Bœuf : le lendemain matin, plusieurs tomates presque mûres présentent de nettes fentes autour du pédoncule.",
    steps: [
      {
        stepTitle: 'Comprendre et corriger l’éclatement des tomates',
        prompt: 'Quelle est la cause réelle de ces fentes et que devez-vous faire ?',
        caddieHint: 'Comparez la souplesse de la peau d’une tomate mûre à la rapidité d’absorption de l’eau.',
        options: [
          {
            id: 'pv-04-s1-a',
            label: 'Un virus incurable : arracher et brûler aussitôt tous les pieds',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Heureusement non ! Vos pieds sont parfaitement sains : ces fentes ne sont pas virales, inutile de sacrifier votre récolte de l’été.',
          },
          {
            id: 'pv-04-s1-b',
            label: 'Une carence en azote : apporter du purin d’ortie pur au pied',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Un purin d’ortie pur brûle les racines et favorise les feuilles molles et les pucerons au détriment de la maturation équilibrée des fruits.',
          },
          {
            id: 'pv-04-s1-c',
            label: 'Effeuiller totalement les plants pour sécher plus vite la peau',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Sans ombrage foliaire sous le soleil du Luberon, les tomates vont attraper des coups de soleil (taches blanches parcheminées) en plus des fentes.',
          },
          {
            id: 'pv-04-s1-d',
            label: 'Un à-coup d’arrosage : cueillir les fruits fendus et régulariser l’eau',
            isCorrect: true,
            feedback:
              'Parfaitement lu ! Après la sécheresse, l’afflux brutal d’eau fait gonfler la pulpe plus vite que la peau rigidifiée. Cueillez vite les fruits ouverts (délicieux en sauce), paillez et reprenez des apports modérés et réguliers.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Éviter l’éclatement (fentes de croissance) des tomates',
      protocol:
        'Consommez rapidement les tomates fendues saines avant qu’elles ne fermentent ou n’attirent guêpes et drosophiles (en retirant simplement la cicatrice). Pour les suivantes, reprenez des arrosages réguliers, fractionnés et constants, sur un sol protégé par 7 à 10 cm de paillage afin de lisser l’humidité disponible.',
      precaution:
        'Après une absence estivale, réhydratez toujours progressivement (deux petits arrosages espacés de 24 h plutôt qu’un déluge d’un coup). Les tomates cerises et variétés anciennes à peau fine (Cœur de Bœuf, Cornue, Noire de Crimée) sont particulièrement sensibles aux à-coups.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-05',
    courseId: 'potager-verger-sud',
    par: 3,
    distanceMeters: 118,
    topicKey: 'aromatiques-med-exces-eau',
    title: 'Thym et romarin qui jaunissent en pot',
    categoryLabel: 'Aromatiques · Drainage',
    scenario:
      "Sur un balcon ensoleillé à Antibes, vos pots de thym, de romarin et d’origan ont un terreau noir détrempé et une soucoupe pleine d’eau après des arrosages quotidiens « par précaution ». Les feuilles inférieures jaunissent et noircissent.",
    steps: [
      {
        stepTitle: 'Sauver les aromatiques de la garrigue de l’asphyxie',
        prompt: 'Quel diagnostic et quelle première intervention s’imposent ?',
        caddieHint: 'Songez à l’endroit où ces plantes poussent spontanément dans le Sud : rocaille calcaire, pente sèche et vent.',
        options: [
          {
            id: 'pv-05-s1-a',
            label: 'Excès d’eau : vider la soucoupe, espacer et améliorer le drainage',
            isCorrect: true,
            feedback:
              'Bravo, lecture impeccable ! Les plantes de garrigue suffoquent dans un terreau gorgé d’eau. Videz l’eau stagnante, laissez sécher et rempotez dans un substrat drainant (terreau + sable grossier/pouzzolane).',
          },
          {
            id: 'pv-05-s1-b',
            label: 'Carence d’eau : arroser matin et soir jusqu’à débordement',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'C’est exactement l’inverse : les symptômes d’asphyxie racinaire imitent la soif, mais rajouter de l’eau provoque le pourrissement irréversible des racines.',
          },
          {
            id: 'pv-05-s1-c',
            label: 'Ajouter une épaisse couche d’engrais riche pour plantes vertes',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Thym, romarin et origan prospèrent en sol pauvre et minéral. Un engrais riche produit des tiges molles, moins parfumées et encore plus sensibles aux champignons racinaires.',
          },
          {
            id: 'pv-05-s1-d',
            label: 'Placer les pots au fond d’une pièce sombre pour reposer le feuillage',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Sans plein soleil et circulation d’air, le terreau restera mouillé encore plus longtemps et ces plantes méditerranéennes vont vite s’étioler.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Réussir thym, romarin et origan en pot dans le Sud',
      protocol:
        'Utilisez impérativement des pots en terre cuite percés (qui respirent et sèchent vite), garnis au fond d’une couche de graviers ou billes d’argile. Remplissez avec 60 % de terreau méditerranéen/jardin léger et 40 % de sable grossier non calcaire, gravillons ou pouzzolane. Videz toujours la soucoupe 15 minutes après un arrosage.',
      precaution:
        'En plein été, attendez que les 3 à 4 premiers centimètres du substrat soient parfaitement secs avant d’arroser de nouveau (souvent 1 à 2 fois par semaine suffit, voire moins en mi-saison). Coupez proprement les racines noircies et molles lors d’un rempotage de sauvetage.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-06',
    courseId: 'potager-verger-sud',
    par: 3,
    distanceMeters: 140,
    topicKey: 'associations-tomates-basilic-oeillets',
    title: 'Compagnonnage autour des tomates',
    categoryLabel: 'Biodiversité · Associations',
    scenario:
      "Fin avril près de Montpellier, vous préparez votre planche principale de tomates anciennes exposée au sud. Vous voulez renforcer naturellement la santé des pieds et attirer les pollinisateurs sans surcharger l’espace.",
    steps: [
      {
        stepTitle: 'Composer une association vraiment bénéfique',
        prompt: 'Quel duo de plantes compagnes installez-vous au pied de vos tomates en gardant un bon espacement ?',
        caddieHint: 'Pensez à la complémentarité parfumée, aux auxiliaires et aux sécrétions racinaires utiles.',
        options: [
          {
            id: 'pv-06-s1-a',
            label: 'Pommes de terre collées aux rangs de tomates pour occuper le sol',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Très mauvaise idée ! Toutes deux sont des Solanacées sensibles aux mêmes maladies (notamment le mildiou et les doryphores) qui se transmettront d’un pied à l’autre.',
          },
          {
            id: 'pv-06-s1-b',
            label: 'Basilic et œillets d’Inde espacés pour aérer et attirer les auxiliaires',
            isCorrect: true,
            feedback:
              'Joli coup droit ! Le basilic valorise l’espace sans concurrencer la tomate en profondeur, tandis que les œillets d’Inde (Tagetes) attirent pollinisateurs et syrphes et limitent certains nématodes du sol.',
          },
          {
            id: 'pv-06-s1-c',
            label: 'Fenouil bulbeux planté directement à 10 cm de chaque tuteur',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le fenouil a un fort effet allélopathique : il freine la croissance de la plupart des légumes voisins, en particulier les tomates. Plantez-le toujours dans un coin isolé !',
          },
          {
            id: 'pv-06-s1-d',
            label: 'Un tapis serré de courges coureuses recouvrant totalement les pieds',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un feuillage trop dense et plaqué aux tiges retient l’humidité, concurrence fortement l’eau et l’azote, et ouvre la porte aux champignons foliaires.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Réussir le compagnonnage tomates, basilic et œillets d’Inde',
      protocol:
        'Espacez les tomates de 60 à 80 cm (davantage sous climat chaud humide ou forte végétation). Intercalez 1 pied de basilic et 1 œillet d’Inde (Tagetes patula) en bordure de rang, sans étouffer le collet des tomates. Paillez entre les plants pour garder l’humidité tout en laissant circuler la brise.',
      precaution:
        'N’oubliez pas que les associations soutiennent l’équilibre du potager mais ne dispensent ni de l’aération, ni de la rotation des cultures sur 3 à 4 ans (évitez d’enchaîner tomates, aubergines, poivrons et pommes de terre au même endroit).',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-07',
    courseId: 'potager-verger-sud',
    par: 3,
    distanceMeters: 162,
    topicKey: 'paillage-canicule-courgettes',
    title: 'Paillage anti-canicule au potager',
    categoryLabel: 'Sol vivant · Canicule',
    scenario:
      "Fin juin dans le Vaucluse, les maximales frôlent les 35 °C et le mistral souffle trois jours par semaine. Vous venez de recevoir une botte de paille propre pour protéger vos courgettes et vos aubergines.",
    steps: [
      {
        stepTitle: 'Poser le paillage sans provoquer de pourriture',
        prompt: 'Comment installez-vous ce paillage pour qu’il protège efficacement sans nuire aux plants ?',
        caddieHint: 'Le sol doit être préparé avant d’être couvert, et le point de jonction tige-sol demande de l’air.',
        options: [
          {
            id: 'pv-07-s1-a',
            label: 'Tasser 15 cm de paille sèche contre la tige sur une terre craquelée',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Poser de la paille sur un sol sec et non biné empêche les arrosages suivants de bien pénétrer, et la tasser contre la tige entretient l’humidité directement au collet.',
          },
          {
            id: 'pv-07-s1-b',
            label: 'Utiliser uniquement une fine poussière d’écorce de pin épaisse de 1 cm',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              '1 cm s’envole dès la première rafale de mistral et n’isole pas la terre de la chaleur estivale. De plus, la fine poussière peut s’envoler et l’écorce brute est peu adaptée aux légumes annuels exigeants.',
          },
          {
            id: 'pv-07-s1-c',
            label: 'Arroser et biner d’abord, poser 8–10 cm de paille et dégager le collet de 4 cm',
            isCorrect: true,
            feedback:
              'Exécution de maître ! Un sol préalablement humecté retient la fraîcheur sous la paille claire qui renvoie la chaleur, et la couronne dégagée de 4 cm protège le collet des pourritures et des limaces.',
          },
          {
            id: 'pv-07-s1-d',
            label: 'Coller une bâche plastique noire étanche serrée autour des pieds',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Sous le soleil du Vaucluse, un plastique noir chauffe brutalement le sol jusqu’à cuire les racines superficielles et empêche la vie microbienne de respirer.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Pailler courgettes et aubergines en climat sec et venté',
      protocol:
        'Binez légèrement pour casser la croûte superficielle, désherbez puis arrosez copieusement la veille ou le matin. Déposez 7 à 10 cm de paillage organique clair (paille, foin sec non grainé, feuilles mortes sèches) en laissant impérativement une couronne libre de 3 à 5 cm autour de chaque collet. Sous fort mistral, stabilisez la paille avec quelques branches fines, des roseaux ou de petits galets.',
      precaution:
        'Vérifiez que votre paille est issue d’une filière sans herbicides persistants (type aminopyralide) pouvant déformer les jeunes légumes. N’enfouissez jamais la paille brute en cours de saison : laissée en surface, elle se dégrade lentement sans créer de faim d’azote.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-08',
    courseId: 'potager-verger-sud',
    par: 3,
    distanceMeters: 170,
    topicKey: 'arrosage-ete-sud-horaire',
    title: 'Quand et comment arroser en été',
    categoryLabel: 'Eau · Bonnes pratiques',
    scenario:
      "Fin juillet près d’Aix-en-Provence, votre voisin arrose son potager au jet à 15 h sur tout le feuillage « pour rafraîchir les feuilles ». Vous souhaitez adopter la routine d’arrosage la plus économe et la plus saine.",
    steps: [
      {
        stepTitle: 'Choisir le bon moment et le bon geste',
        prompt: 'Quelle routine d’arrosage estival est la plus adaptée aux légumes du Sud ?',
        caddieHint: 'Cherchez à limiter à la fois l’évaporation par le soleil/vent et l’humidité sur les feuilles.',
        options: [
          {
            id: 'pv-08-s1-a',
            label: 'Un petit coup de jet en pluie sur tout le potager chaque jour à midi',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La majorité de l’eau s’évapore avant d’atteindre les racines, le feuillage risque de brûler au soleil et les racines restent fragiles en surface.',
          },
          {
            id: 'pv-08-s1-b',
            label: 'Tôt le matin (ou soir tard), lentement au pied sans mouiller les feuilles',
            isCorrect: true,
            feedback:
              'Exact ! Arroser à la fraîche divise drastiquement l’évaporation ; viser exclusivement le pied limite les maladies fongiques (mildiou, oïdium) et un arrosage copieux mais espacé encourage des racines profondes.',
          },
          {
            id: 'pv-08-s1-c',
            label: 'Noyer le feuillage à l’eau très froide du forage vers 14 h',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Double sanction : choc thermique pour les plantes en plein cagnard et pertes d’eau massives par évaporation immédiate.',
          },
          {
            id: 'pv-08-s1-d',
            label: 'Ne plus arroser du tout pendant trois semaines pour endurcir les plants',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un arrêt brutal provoque chute des fleurs, tomates fendues ou cul noir et courgettes amères. Il faut espacer progressivement, pas couper brutalement.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Maîtriser l’arrosage estival sous climat méditerranéen',
      protocol:
        'Arrosez tôt le matin (idéal entre 6 h et 8 h, pour éviter la stagnation nocturne sur les feuilles sensibles) ou tard le soir (après 20 h 30, si la terre est encore brûlante laissez-la tiédir un peu). Versez lentement au pied dans une légère cuvette paillée, en apports espacés mais profonds (ex. 2 à 3 fois par semaine selon sol et chaleur) plutôt que des micro-arrosages quotidiens.',
      precaution:
        'Si vous utilisez l’eau très froide d’un puits ou forage, stockez-la quelques heures dans une cuve ombragée pour qu’elle soit à température ambiante. Respectez toujours les arrêtés préfectoraux de restriction d’eau (souvent interdiction d’arroser entre 9 h et 20 h).',
      approaches: ['Jardin naturel'],
    },
  },

  // ─────────────────────────────────────────────
  // PAR 4 — 16 CAS (2 étapes chacun, 310 à 395 m)
  // ─────────────────────────────────────────────
  {
    id: 'pv-09',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 325,
    topicKey: 'fumagine-agrumes-figuier',
    title: 'Fumagine noire sur agrumes ou figuier',
    categoryLabel: 'Verger · Maladies & parasites',
    scenario:
      "Sur une restanque près de Menton, plusieurs feuilles de votre figuier et de votre mandarinier se couvrent d’une fine couche noire collante comme de la suie qui part un peu quand vous frottez avec le doigt humide. Des fourmis montent sur le tronc.",
    steps: [
      {
        stepTitle: 'Étape 1 · Identifier la vraie origine de la suie noire',
        prompt: 'Qu’est-ce que cette pellicule noire et pourquoi s’est-elle installée ?',
        caddieHint: 'Cette suie suit toujours une présence sucrée et collante laissée par un insecte discret.',
        options: [
          {
            id: 'pv-09-s1-a',
            label: 'Un champignon lié au miellat sucré produit par cochenilles ou pucerons',
            isCorrect: true,
            feedback:
              'Bien vu ! La fumagine est un champignon saprophyte qui se nourrit du miellat collant excrété par les insectes piqueurs-suceurs (cochenilles, pucerons, aleurodes) souvent protégés par les fourmis.',
          },
          {
            id: 'pv-09-s1-b',
            label: 'De la poussière de pollution automobile incrustée définitivement',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Non, la pollution seule ne rend pas les feuilles collantes et n’attire pas une colonne de fourmis le long du tronc. Cherchez bien sous les feuilles et à l’aisselle des rameaux !',
          },
          {
            id: 'pv-09-s1-c',
            label: 'Un gel noir tardif qui a brûlé l’épiderme du figuier',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un coup de gel brunit et dessèche les tissus qui deviennent cassants : le dépôt ne se détache jamais au doigt comme la fumagine.',
          },
          {
            id: 'pv-09-s1-d',
            label: 'Une nécrose mortelle du tronc exigeant l’abattage immédiat',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Inutile d’abattre un arbre parfaitement récupérable ! La fumagine réduit la photosynthèse mais reste superficielle tant qu’on traite sa cause.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Traiter la cause et nettoyer le feuillage',
        prompt: 'Quel protocole naturel résout durablement le problème sans brûler l’arbre ?',
        caddieHint: 'Il faut supprimer les insectes producteurs de miellat et rincer délicatement la suie noire.',
        options: [
          {
            id: 'pv-09-s2-a',
            label: 'Vaporiser de l’eau de Javel diluée sur les feuilles en plein après-midi',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Catastrophique ! La Javel détruit les feuilles, tue les auxiliaires et pollue le sol au pied des arbres fruitiers.',
          },
          {
            id: 'pv-09-s2-b',
            label: 'Appliquer une double dose de bouillie bordelaise sur tout le tronc',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le cuivre n’a aucun effet sur les cochenilles ni les pucerons : tant que le miellat continue de couler, la fumagine reviendra aussitôt.',
          },
          {
            id: 'pv-09-s2-c',
            label: 'Traiter les parasites (savon noir + huile végétale le soir) puis laver doucement la suie',
            isCorrect: true,
            feedback:
              'Par sur le green ! En traitant cochenilles/pucerons au savon noir + huile végétale à la fraîche (et en coupant la route aux fourmis), la fumagine sèche et s’en va ensuite au lavage doux à l’eau savonneuse.',
          },
          {
            id: 'pv-09-s2-d',
            label: 'Couper toutes les feuilles tachées pour ne laisser que le bois nu',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Défolier un agrume ou un figuier en saison chaude épuise gravement l’arbre et expose son écorce à de sérieuses brûlures solaires.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Venir à bout de la fumagine sur agrumes et figuier',
      protocol:
        '1) Inspectez le revers des feuilles et l’insertion des rameaux pour identifier l’insecte (cochenilles farineuses ou à bouclier, pucerons, aleurodes). 2) Bloquez l’accès des fourmis (bande engluée posée sur un manchon protecteur autour du tronc). 3) Le soir à l’ombre, pulvérisez un mélange de 1 L d’eau tiède + 1 c. à s. de savon noir liquide pur + 1 c. à s. d’huile végétale (colza). 4) Quelques jours après, essuyez ou rincez doucement les feuilles très noircies à l’eau tiède légèrement savonneuse.',
      precaution:
        'Testez toujours le mélange sur deux feuilles et n’intervenez jamais par forte chaleur (>25–28 °C) ni en plein soleil ni pendant la floraison. Répétez le contrôle sous 7 à 10 jours si des parasites persistent.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-10',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 318,
    topicKey: 'pucerons-noirs-feves-artichauts',
    title: 'Pucerons noirs sur fèves et artichauts',
    categoryLabel: 'Potager · Auxiliaires',
    scenario:
      "Fin avril près d’Uzès, les sommités tendres de vos fèves et la base des capitules de vos artichauts violets sont gainées de manchons denses de pucerons noirs. Quelques coccinelles adultes se promènent déjà sur une tige voisine.",
    steps: [
      {
        stepTitle: 'Étape 1 · Premier réflexe ciblé sur les fèves',
        prompt: 'Avant même de dégainer le pulvérisateur, quel geste simple réduit massivement la colonie ?',
        caddieHint: 'Les fèves attirent d’abord les pucerons tout en haut des tiges encore tendres.',
        options: [
          {
            id: 'pv-10-s1-a',
            label: 'Pincer les sommets des tiges de fèves les plus envahis et vérifier les auxiliaires',
            isCorrect: true,
            feedback:
              'Excellent ! Une fois les étages de fleurs inférieurs formés, pincer la pointe tendre des fèves supprime d’un coup l’essentiel des pucerons sans nuire à la récolte — et préserve les larves de coccinelles.',
          },
          {
            id: 'pv-10-s1-b',
            label: 'Traiter aussitôt tout le potager avec un insecticide polyvalent fort',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Catastrophe écologique : vous tuez immédiatement les coccinelles, syrphes et chrysopes présents, et les pucerons reviendront deux fois plus vite sans prédateurs.',
          },
          {
            id: 'pv-10-s1-c',
            label: 'Brûler toutes les rangées au désherbeur thermique',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Vous détruiriez votre récolte printanière et les auxiliaires qui sont déjà en train de réguler le foyer !',
          },
          {
            id: 'pv-10-s1-d',
            label: 'Apporter un engrais azoté rapide pour faire pousser plus de pointes',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Un excès d’azote produit encore plus de sève riche et de pousses tendres, ce qui dope littéralement la reproduction des pucerons noirs.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Compléter avec un traitement respectueux',
        prompt: 'Si une colonie reste dense sur les artichauts malgré les coccinelles, comment intervenez-vous ?',
        caddieHint: 'Un savon doux agit par contact sans laisser de résidu persistant, à condition de bien choisir l’heure.',
        options: [
          {
            id: 'pv-10-s2-a',
            label: 'Pulvériser du vinaigre blanc pur à midi sur toute la plante',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Le vinaigre pur brûle brutalement les feuilles et les capitules tendres des artichauts, surtout au soleil !',
          },
          {
            id: 'pv-10-s2-b',
            label: 'Passer du savon noir pur non dilué au pinceau sur tous les capitules',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Pur, le savon noir est beaucoup trop concentré et risque de nécroser les jeunes tissus floraux des artichauts.',
          },
          {
            id: 'pv-10-s2-c',
            label: 'Ne rien faire d’autre que répandre de la cendre chaude sur les feuilles',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La cendre ne suffit pas sur une colonie établie et chaude, elle brûlerait les tissus végétaux.',
          },
          {
            id: 'pv-10-s2-d',
            label: 'Pulvériser du savon noir liquide dilué (2–3 %) le soir uniquement sur les foyers sans larves',
            isCorrect: true,
            feedback:
              'Magnifique putt ! Une dilution douce (1 à 2 c. à s. pour 1 L d’eau tiède) appliquée le soir après le vol des pollinisateurs asphyxie les pucerons ciblés tout en épargnant le reste de la biodiversité.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Gérer les pucerons noirs sur fèves et artichauts',
      protocol:
        '1) Observez la présence d’alliés (larves allongées noir et orange de coccinelles, larves de syrphes, momies dorées parasitées) : s’ils sont nombreux, laissez la nature faire. 2) Pincez et jetez loin (ou au compost chaud) les pointes de fèves saturées. 3) Sur les foyers résistants des artichauts, pulvérisez au crépuscule un jet d’eau ferme ou du savon noir liquide pur dilué à 2–3 % (1 à 2 c. à s./L d’eau tiède), en évitant d’atteindre les zones où séjournent les larves de coccinelles.',
      precaution:
        'Ne traitez jamais en plein soleil ni pendant l’activité des abeilles. Lavez soigneusement les artichauts récoltés avant cuisson. Semez quelques soucis, capucines ou phacélies à proximité pour fidéliser les auxiliaires.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-11',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 342,
    topicKey: 'oidium-courgettes-aout',
    title: 'Oïdium sur courgettes fin août',
    categoryLabel: 'Cucurbitacées · Champignons',
    scenario:
      "Fin août en Camargue, vos courgettes continuent de donner, mais les feuilles les plus anciennes se couvrent de taches rondes d’un feutrage blanc farineux typique de la fin d’été (journées chaudes suivies de nuits plus fraîches et rosées).",
    steps: [
      {
        stepTitle: 'Étape 1 · Assainir sans affaiblir le pied',
        prompt: 'Quel premier geste cultural limite la propagation des spores blanches ?',
        caddieHint: 'Ne retirez que ce qui est très atteint et évitez de disperser la poudre au compost froid.',
        options: [
          {
            id: 'pv-11-s1-a',
            label: 'Couper toutes les feuilles du pied dès la première tache blanche',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Supprimer tout le feuillage stoppe net la production des courgettes et grille les jeunes fruits restants au soleil.',
          },
          {
            id: 'pv-11-s1-b',
            label: 'Couper uniquement les feuilles les plus touchées et les évacuer hors du compost',
            isCorrect: true,
            feedback:
              'Excellente gestion ! En retirant les feuilles très blanches (sécateur désinfecté), vous aérez la touffe et réduisez la charge de spores tout en préservant la vigueur de la courgette.',
          },
          {
            id: 'pv-11-s1-c',
            label: 'Arroser les feuilles matin et soir pour rincer la poudre blanche',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’humidité sur le feuillage favorise au contraire les germinations et déclenche d’autres maladies fongiques plus graves en fin de saison.',
          },
          {
            id: 'pv-11-s1-d',
            label: 'Broyer les feuilles malades sur place pour faire un paillage gratuit',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Les spores d’oïdium hiverneraient juste sous vos futurs plants, assurant une contamination précoce l’an prochain !',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Freiner le champignon avec un remède doux',
        prompt: 'Quelle pulvérisation naturelle aide à freiner l’oïdium sur les feuilles encore saines ?',
        caddieHint: 'Pensez au lait dilué ou au bicarbonate très faiblement dosé, appliqués à la fraîche.',
        options: [
          {
            id: 'pv-11-s2-a',
            label: 'Du soufre mouillable épandu à 14 h en pleine canicule à 33 °C',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Danger de brûlure sévère ! Au-delà de 28 °C, le soufre devient phytotoxique et grille brutalement le feuillage des courgettes.',
          },
          {
            id: 'pv-11-s2-b',
            label: 'De la bouillie bordelaise concentrée deux fois par semaine',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le cuivre est surtout actif contre le mildiou et très peu efficace contre l’oïdium, tout en polluant inutilement le sol.',
          },
          {
            id: 'pv-11-s2-c',
            label: 'Du lait (10 %) dilué dans l’eau ou bicarbonate faiblement dosé + savon noir, à la fraîche',
            isCorrect: true,
            feedback:
              'Bien joué ! Les protéines du lait (ou le bicarbonate dosé à 2–5 g/L avec une pointe de savon noir) modifient l’environnement de surface de la feuille et freinent nettement l’oïdium.',
          },
          {
            id: 'pv-11-s2-d',
            label: 'Du lait entier pur en plein soleil pour former une croûte épaisse',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Pur, le lait encrasse les stomates, fermente en dégageant de mauvaises odeurs et risque de brûler les feuilles sous le soleil.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Gérer l’oïdium des courgettes en fin d’été',
      protocol:
        'Retirez délicatement les feuilles couvertes à plus de 50 % (sans laisser de débris au pied ni les mettre au compost froid). Pulvérisez finement sur et sous les feuilles restantes soit 100 mL de lait écrémé/demi-écrémé pour 900 mL d’eau (tous les 5–7 jours le matin par temps calme), soit 2 à 5 g de bicarbonate alimentaire + 1 c. à c. de savon noir liquide par litre d’eau (le soir). Arrosez strictement au pied.',
      precaution:
        'N’appliquez jamais de soufre bio lorsque la température dépasse 28 °C. En fin de saison (septembre), l’oïdium devient naturel sur de vieux pieds : continuez simplement à récolter et arrachez proprement en fin de cycle.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-12',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 356,
    topicKey: 'araignees-rouges-aubergines',
    title: 'Araignées rouges sur aubergines',
    categoryLabel: 'Ravageurs · Sécheresse',
    scenario:
      "Fin juillet dans l’arrière-pays niçois, l’air est brûlant et sec. Vos aubergines jaunissent par fins pointillés argentés, puis les feuilles bronzent ; en y regardant de près, de minuscules toiles soyeuses relient le revers des limbes.",
    steps: [
      {
        stepTitle: 'Étape 1 · Poser le bon diagnostic',
        prompt: 'À quel hôte indésirable avez-vous affaire dans ces conditions caniculaires ?',
        caddieHint: 'Ce parasite minuscule n’est pas un insecte et adore la chaleur sèche et la poussière.',
        options: [
          {
            id: 'pv-12-s1-a',
            label: 'Un manque grave de fer dû à l’eau calcaire',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La chlorose ferrique jaunit le limbe entre des nervures vertes mais ne produit jamais de petites toiles soyeuses ni de pointillés de piqûres.',
          },
          {
            id: 'pv-12-s1-b',
            label: 'Des chenilles nocturnes cachées dans la paille',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les chenilles découpent franchement les bords du feuillage ; ici les feuilles sont piquetées et recouvertes de fines toiles.',
          },
          {
            id: 'pv-12-s1-c',
            label: 'Une attaque d’araignées rouges (acariens tétranyques) favorisée par l’air sec',
            isCorrect: true,
            feedback:
              'Parfait ! Ces minuscules acariens sucent la sève des cellules, donnant un aspect moucheté-bronzé et tissant de fines toiles dès que l’air est très chaud et sec.',
          },
          {
            id: 'pv-12-s1-d',
            label: 'Le mildiou de l’aubergine provoqué par un excès de fraîcheur',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Le mildiou prospère en atmosphère humide et fraîche avec des taches brunes huileuses, tout l’opposé d’une chaleur sèche avec toiles fines.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Casser leur milieu favori',
        prompt: 'Quelle intervention naturelle dérange et freine le plus efficacement ces acariens ?',
        caddieHint: 'Ces acariens détestent l’humidité fraîche sur le feuillage… et les insecticides ordinaires ne les tuent pas !',
        options: [
          {
            id: 'pv-12-s2-a',
            label: 'Bassiner/brumiser le revers des feuilles le soir à l’eau douce et pailler frais',
            isCorrect: true,
            feedback:
              'Bravo, en plein sur le flag ! L’humidité fraîche brise le cycle des tétranyques ; retirez en plus les feuilles trop bronzées et maintenez un paillage humide au pied.',
          },
          {
            id: 'pv-12-s2-b',
            label: 'Pulvériser un insecticide standard contre pucerons en plein soleil',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Les araignées rouges sont des acariens, pas des insectes : l’insecticide épargne les tétranyques tout en décimant leurs prédateurs naturels !',
          },
          {
            id: 'pv-12-s2-c',
            label: 'Couper l’arrosage pendant dix jours pour assécher les toiles',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Plus l’aubergine souffre de sécheresse et de chaleur, plus les araignées rouges pullulent et accélèrent sa mort.',
          },
          {
            id: 'pv-12-s2-d',
            label: 'Saupoudrer de la terre très sèche et fine sur toutes les feuilles',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La poussière sèche est justement un facteur aggravant des attaques d’acariens et bouche les stomates de la feuille.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Stopper les araignées rouges sur aubergines',
      protocol:
        'Coupez et jetez (hors compost) les feuilles entièrement desséchées ou bronzées. Tous les soirs pendant 5 à 7 jours (quand il n’y a plus de soleil direct), vaporisez finement le revers des feuilles à l’eau douce tiède ou fraîche (ou avec du savon noir dilué à 1–2 % ponctuellement sur foyer dense). Maintenez un paillage épais au sol pour rafraîchir le microclimat.',
      precaution:
        'Surveillez l’apparition éventuelle d’oïdium si les nuits deviennent très humides et fraîches en fin d’été : réduisez alors la brumisation dès que l’attaque régresse. Sous serre, les acariens prédateurs (Phytoseiulus persimilis) constituent un renfort biologique redoutable.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-13',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 334,
    topicKey: 'aleurodes-tomates-choux',
    title: 'Nuage d’aleurodes sous les feuilles',
    categoryLabel: 'Ravageurs · Abri & potager',
    scenario:
      "En effleurant vos tomates cultivées sous une petite pergola vitrée abritée du vent près de Perpignan (et quelques choux voisins), un nuage de minuscules moucherons blancs s’envole avant de revenir se coller sous les feuilles.",
    steps: [
      {
        stepTitle: 'Étape 1 · Repérer les conditions favorables et réduire les adultes',
        prompt: 'Quel geste environnemental combiné à un piégeage ciblé limite d’abord la pullulation ?',
        caddieHint: 'Les mouches blanches adorent la chaleur confinée sans courant d’air et sont attirées par une couleur vive.',
        options: [
          {
            id: 'pv-13-s1-a',
            label: 'Fermer tous les côtés de l’abri pour étouffer les mouches',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un air chaud et confiné est précisément le paradis des aleurodes : leur reproduction explose en quelques jours !',
          },
          {
            id: 'pv-13-s1-b',
            label: 'Ouvrir largement pour ventiler et poser des panneaux jaunes englués sous abri',
            isCorrect: true,
            feedback:
              'Bien joué ! La ventilation perturbe fortement les vols des aleurodes, et les plaques jaunes engluées sous abri capturent les adultes attirés par la couleur (ajoutez aussi des œillets d’Inde ou basilic à proximité).',
          },
          {
            id: 'pv-13-s1-c',
            label: 'Accrocher des plaques bleues en plein champ parmi les lavandes',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Dehors près des fleurs, les pièges englués risquent surtout de piéger les pollinisateurs et les auxiliaires bénéfiques sans régler le foyer confiné.',
          },
          {
            id: 'pv-13-s1-d',
            label: 'Traiter à la poudre de bicarbonate pure sur le sol sec',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le bicarbonate ne piège pas les aleurodes adultes et risque de saliniser inutilement votre sol méditerranéen.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Atteindre les larves sous le feuillage',
        prompt: 'Comment traitez-vous efficacement le revers des feuilles où pondent les aleurodes ?',
        caddieHint: 'Une seule application laisse passer les œufs : la répétition douce fait la différence.',
        options: [
          {
            id: 'pv-13-s2-a',
            label: 'Une pulvérisation unique d’eau sur le dessus des feuilles à midi',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Larves et œufs vivent collés sous les feuilles : arroser par-dessus au soleil ne les touche pas et brûle le limbe.',
          },
          {
            id: 'pv-13-s2-b',
            label: 'Laisser les feuilles collantes de miellat sans aucun nettoyage',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le miellat des aleurodes attire très rapidement la fumagine noire qui affaiblit encore plus les tomates et les choux.',
          },
          {
            id: 'pv-13-s2-c',
            label: 'Vaporiser de l’huile essentielle pure de menthe poivrée sur chaque feuille',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Une huile essentielle pure brûle instantanément les feuilles de tomates et de choux et coûte cher pour un effet très agressif sur les auxiliaires.',
          },
          {
            id: 'pv-13-s2-d',
            label: 'Savon noir dilué (2–3 %) ciblé sous les feuilles à la fraîche, répété tous les 4–5 jours',
            isCorrect: true,
            feedback:
              'Superbe approche ! Le savon noir asphyxie adultes et jeunes larves au contact ; répéter tous les 4–5 jours pendant 2 à 3 semaines brise les vagues d’éclosion des œufs.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Maîtriser les aleurodes (mouches blanches) sur tomates et choux',
      protocol:
        'Aérez au maximum les abris et serres (courant d’air doux). Installez temporairement quelques pièges chromatiques jaunes englués à hauteur de feuillage sous abri (à retirer dès que le vol baisse). Le soir ou très tôt le matin, pulvérisez sous les feuilles un mélange d’eau tiède + savon noir liquide pur à 2–3 % (1 à 2 c. à s./L), tous les 4 à 5 jours durant 2 à 3 semaines.',
      precaution:
        'Évitez les pièges collants en extérieur près des fleurs où ils capturent abeilles et auxiliaires. Lavez les tomates et choux récoltés avant consommation. En serre fermée, les micro-guêpes parasitoïdes (Encarsia formosa) assurent un contrôle biologique très durable.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-14',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 378,
    topicKey: 'doryphores-pommes-terre-aubergines',
    title: 'Doryphores sur pommes de terre et aubergines',
    categoryLabel: 'Ravageurs · Rotation',
    scenario:
      "Fin mai près de Salon-de-Provence, vous repérez sur vos pommes de terre des coléoptères bombés rayés jaune et noir, accompagnés de grappes d’œufs orange vif et de larves rougeâtres voraces qui menacent aussi vos aubergines voisines.",
    steps: [
      {
        stepTitle: 'Étape 1 · Intervention immédiate avant la défoliation',
        prompt: 'Quelle action directe est la plus efficace et écologique à l’échelle d’un potager familial ?',
        caddieHint: 'Les doryphores sont lents, très visibles le matin et leurs œufs sont regroupés sous les feuilles.',
        options: [
          {
            id: 'pv-14-s1-a',
            label: 'Traiter toutes les planches au savon noir concentré à 15 %',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Beaucoup trop concentré (risque de brûlure) et peu efficace sur la carapace dure des doryphores adultes !',
          },
          {
            id: 'pv-14-s1-b',
            label: 'Ramasser à la main œufs, larves et adultes tôt le matin (seau d’eau savonneuse)',
            isCorrect: true,
            feedback:
              'Impeccable ! Sur un potager familial, un passage régulier de 5 minutes au frais tous les 2 jours (en écrasant les amas d’œufs orange sous les feuilles) stoppe nettement l’invasion sans chimie.',
          },
          {
            id: 'pv-14-s1-c',
            label: 'Tondre toutes les fanes dès fin mai pour priver les larves de feuilles',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Sans feuillage en mai, vos tubercules resteront minuscules et vous perdrez l’essentiel de la récolte de pommes de terre.',
          },
          {
            id: 'pv-14-s1-d',
            label: 'Répandre de l’anti-limaces autour des plants de pommes de terre',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Complètement inadapté : les granulés anti-limaces n’ont aucun effet sur les doryphores et peuvent exposer inutilement la faune du jardin.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Prévenir leur retour l’année suivante',
        prompt: 'Quelle stratégie durable empêche les adultes hivernants de décimer vos prochaines cultures ?',
        caddieHint: 'L’adulte hiberne dans le sol même de la parcelle… et cible précisément les Solanacées.',
        options: [
          {
            id: 'pv-14-s2-a',
            label: 'Replanter exactement les pommes de terre au même endroit chaque printemps',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Cela offre le couvert directement aux adultes qui émergent du sol au printemps, multipliant les populations année après année.',
          },
          {
            id: 'pv-14-s2-b',
            label: 'Pulvériser du Bacillus thuringiensis kurstaki (Btk) sur les adultes',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Attention au piège ! Le Btk cible les chenilles de papillons (lépidoptères). Pour les jeunes larves de doryphores (coléoptères), seule la souche Btt (tenebrionis) est adaptée, jamais le Btk ni sur adultes.',
          },
          {
            id: 'pv-14-s2-c',
            label: 'Rotation sur 3–4 ans loin des Solanacées + paillage épais favorisant les carabes',
            isCorrect: true,
            feedback:
              'Stratégie de champion ! Éloigner pommes de terre et aubergines sur 3–4 ans désoriente les adultes à l’émergence, et un paillage épais freine leur sortie tout en abritant des carabes prédateurs.',
          },
          {
            id: 'pv-14-s2-d',
            label: 'Retourner le sol au motoculteur chaque semaine en été',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Travailler excessivement le sol détruit les vers de terre, pulvérise la structure sous climat sec et disperse souvent les insectes sans briser la rotation.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Lutter naturellement contre le doryphore',
      protocol:
        '1) Contrôlez le revers des feuilles tous les 2 à 3 jours dès mai : ramassez les adultes et larves (dans de l’eau savonneuse) et écrasez les pontes orange vif. 2) En cas de forte pression de jeunes larves, un traitement biologique très ciblé au Bacillus thuringiensis tenebrionis (Btt) peut compléter le ramassage (sans effet sur les adultes). 3) Pratiquez impérativement une rotation de 3 à 4 ans en évitant de faire suivre pommes de terre, aubergines et tomates au même emplacement, et paillez généreusement.',
      precaution:
        'Ne confondez pas Btk (contre les chenilles de pyrale/piéride) et Btt (contre jeunes larves de coléoptères). Intercalez quelques pieds de lin, haricots verts ou capucines à proximité pour brouiller la détection olfactive et diversifier les auxiliaires.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-15',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 348,
    topicKey: 'figues-chute-stress-hydrique',
    title: 'Chute des jeunes figues en juin',
    categoryLabel: 'Verger · Figuier',
    scenario:
      "Fin juin dans le Var, votre figuier Violette de Solliès perd d’un coup une trentaine de petites figues encore vertes et dures. Les feuilles pendent légèrement en fin d’après-midi mais ne montrent aucune tache ni parasite visible.",
    steps: [
      {
        stepTitle: 'Étape 1 · Écarter les faux diagnostics',
        prompt: 'Quelle est la cause la plus probable de cette chute brutale ?',
        caddieHint: 'En période de chaleur soudaine, l’arbre choisit de sacrifier des fruits plutôt que de mourir de soif.',
        options: [
          {
            id: 'pv-15-s1-a',
            label: 'Un stress hydrique brutal (manque d’eau après un printemps frais)',
            isCorrect: true,
            feedback:
              'Très belle lecture ! Le figuier se met en autodéfense dès que le sol sèche trop vite : il laisse tomber une partie de ses jeunes figues pour économiser la sève (certaines variétés non parthénocarpiques peuvent aussi chuter faute de pollinisation).',
          },
          {
            id: 'pv-15-s1-b',
            label: 'Une attaque foudroyante d’oïdium invisible à l’œil nu',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’oïdium forme un feutrage blanc farineux parfaitement visible et n’entraîne pas de chute brutale de figues saines sans trace foliaire.',
          },
          {
            id: 'pv-15-s1-c',
            label: 'La cloque du figuier qui détruit la sève des fruits',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'La cloque touche les pêchers et nectariniers au printemps (feuilles cloquées rouges), pas les figuiers !',
          },
          {
            id: 'pv-15-s1-d',
            label: 'La nécessité absolue de traiter au soufre et au cuivre le jour même',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Inutile et contre-productif : traiter chimiquement un arbre déjà assoiffé sous la chaleur augmente son stress sans retenir une seule figue.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Sécuriser le reste de la récolte',
        prompt: 'Comment réagissez-vous au pied de l’arbre pour stopper la chute ?',
        caddieHint: 'Les racines absorbantes du figuier se trouvent sous la projection du feuillage, pas collées au tronc.',
        options: [
          {
            id: 'pv-15-s2-a',
            label: 'Apporter un engrais azoté concentré à sec contre le tronc',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’azote concentré brûle les racines superficielles déjà stressées et pousse l’arbre à faire du bois plutôt que de tenir ses figues.',
          },
          {
            id: 'pv-15-s2-b',
            label: 'Rabattre la moitié des branches portant les figues restantes',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Une taille sévère en juin affaiblit l’arbre, fait couler du latex irritant et expose les charpentières au soleil brûlant du Var.',
          },
          {
            id: 'pv-15-s2-c',
            label: 'Gratter le sol nu et arroser en pluie fine pendant deux minutes chaque soir',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Deux minutes d’arrosage superficiel n’atteignent pas les racines profondes du figuier et s’évaporent aussitôt.',
          },
          {
            id: 'pv-15-s2-d',
            label: 'Arroser abondamment mais progressivement à l’aplomb de la couronne et pailler largement',
            isCorrect: true,
            feedback:
              'Parfait ! Un arrosage lent et profond à l’aplomb du feuillage (et une couronne paillée de 8–10 cm sur plus d’1 m²) stabilise l’humidité et sauve la récolte de fin d’été.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Prévenir la chute des jeunes figues par sécheresse',
      protocol:
        'Créez une cuvette d’arrosage large à l’aplomb de la couronne (loin du collet). Apportez 30 à 50 L d’eau en deux fois lentes (à 24 h d’intervalle si la terre était très sèche) tous les 10 à 15 jours durant les épisodes secs de juin à août pour un jeune figuier ou un arbre chargé. Installez un large paillage organique (BRF mûr, paille, feuilles mortes) maintenu loin du tronc.',
      precaution:
        'Notez qu’un figuier très âgé bien enraciné en pleine terre demande beaucoup moins d’eau qu’un jeune arbre ou un sujet en pot. Si des figues tombent chaque année sur un figuier unifère/bifère non autofertile, il peut aussi s’agir d’un défaut de caprification (absence du petit insecte pollinisateur blastophage).',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-16',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 365,
    topicKey: 'cloque-du-pecher',
    title: 'Cloque du pêcher au printemps',
    categoryLabel: 'Verger · Prévention',
    scenario:
      "Fin avril près de Pertuis, les jeunes feuilles de votre pêcher de vigne se boursouflent, deviennent épaisses, frisées et rouge vif avant de brunir. Le printemps a été frais et pluvieux.",
    steps: [
      {
        stepTitle: 'Étape 1 · Gérer la crise déjà visible sur les feuilles',
        prompt: 'Une fois les feuilles boursouflées apparues, quelle est l’action la plus judicieuse ?',
        caddieHint: 'Il est trop tard pour un traitement préventif sur feuilles ouvertes, mais il faut soutenir l’arbre.',
        options: [
          {
            id: 'pv-16-s1-a',
            label: 'Pulvériser de la bouillie bordelaise forte sur les feuilles ouvertes et fleurs',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Erreur classique : une fois le champignon entré dans la feuille, le cuivre est inutile, brûle le feuillage tendre du pêcher et nuit aux abeilles sur les fleurs !',
          },
          {
            id: 'pv-16-s1-b',
            label: 'Ramasser/retirer les feuilles les plus cloquées et soutenir l’arbre (eau si sec)',
            isCorrect: true,
            feedback:
              'Excellente décision ! En retirant les feuilles très déformées (sans les composter) et en évitant le stress hydrique, le pêcher émettra vite de nouvelles feuilles saines dès que les températures dépasseront 20–25 °C.',
          },
          {
            id: 'pv-16-s1-c',
            label: 'Arracher le pêcher dès la première année de cloque',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Trop radical ! Un pêcher bien suivi récupère très bien d’une attaque printanière modérée grâce à la chaleur sèche de la fin de printemps.',
          },
          {
            id: 'pv-16-s1-d',
            label: 'Déposer toutes les feuilles rouges tombées en paillage contre le tronc',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Vous laisseriez les spores du champignon juste au pied de l’arbre pour faciliter la contamination de la saison suivante.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Réussir la vraie prévention au bon calendrier',
        prompt: 'À quel moment clé le champignon de la cloque doit-il réellement être bloqué ?',
        caddieHint: 'Les spores passent l’hiver cachées dans les écailles des bourgeons dormants.',
        options: [
          {
            id: 'pv-16-s2-a',
            label: 'En plein mois d’août sous 35 °C sur les fruits mûrs',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'En août le champignon est totalement bloqué par la chaleur estivale : traiter à ce moment-là ne sert à rien.',
          },
          {
            id: 'pv-16-s2-b',
            label: 'Au moment de la pleine floraison avec un pulvérisateur chargé',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Jamais pendant la floraison ! Cela compromet la pollinisation et peut brûler les organes floraux et exposer les abeilles.',
          },
          {
            id: 'pv-16-s2-c',
            label: 'À l’automne (chute des feuilles) et en fin d’hiver au stade bourgeon gonflé',
            isCorrect: true,
            feedback:
              'Dans le mille ! C’est au débourrement (bourgeon gonflé / pointe verte, juste avant la fleur) qu’une prévention douce (décoction de prêle en renfort, ou cuivre bio strictement dosé si forte historique) protège les jeunes pousses.',
          },
          {
            id: 'pv-16-s2-d',
            label: 'En arrosant le feuillage chaque soir de mai avec un jet puissant',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'L’humidité prolongée sur les jeunes feuilles favorise précisément la germination des spores de la cloque (Taphrina deformans).',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Prévenir la cloque du pêcher (Taphrina deformans)',
      protocol:
        'Au printemps, retirez les feuilles les plus atteintes (jetez-les en déchetterie/ordures, jamais au compost froid) avant la sporulation poudreuse et soutenez la reprise estivale par un paillage léger et un arrosage suivi si sec. La prévention se joue à l’automne (après chute de 90 % des feuilles) et en fin d’hiver juste avant le débourrement (stade bourgeon gonflé) : décoction de prêle (diluée à 10–20 %, renforçant les tissus) et/ou bouillie bordelaise bio modérée uniquement hors floraison et en respectant la limite annuelle de cuivre.',
      precaution:
        'Ne pulvérisez jamais de cuivre sur les feuilles déjà épanouies du pêcher (risque de phytotoxicité/chute des feuilles). Notez que les vieilles pratiques type coquilles d’œufs suspendues dans l’arbre relèvent du folklore mais n’ont pas d’efficacité prouvée ; préférez des variétés locales naturellement moins sensibles.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-17',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 339,
    topicKey: 'fraisiers-chlorose-sol-calcaire',
    title: 'Fraisiers chlorosés en sol calcaire',
    categoryLabel: 'Petits fruits · Sol calcaire',
    scenario:
      "Sur les coteaux calcaires autour de Nîmes, vos fraisiers Mara des Bois arrosés à l’eau du réseau affichent des feuilles toutes jeunes devenant jaune pâle entre des nervures restées vertes, avec des fruits petits.",
    steps: [
      {
        stepTitle: 'Étape 1 · Diagnostiquer le blocage minéral',
        prompt: 'Pourquoi vos fraisiers jaunissent-ils ainsi dans un sol méditerranéen classique ?',
        caddieHint: 'Ce n’est pas un manque total de nutriments dans la terre, mais une question de pH et d’eau dure.',
        options: [
          {
            id: 'pv-17-s1-a',
            label: 'Un sol calcaire (pH élevé) et une eau dure bloquent l’assimilation du fer',
            isCorrect: true,
            feedback:
              'Exactement ! Le fraisier aime les sols légèrement acides et riches en humus : en terrain calcaire arrosé à l’eau calcaire, le fer précipite et devient indisponible (chlorose ferrique).',
          },
          {
            id: 'pv-17-s1-b',
            label: 'Une invasion de pucerons invisibles sous le paillage',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Les pucerons déforment les pousses et laissent du miellat collant, pas un jaunissement net internervaire typique de la chlorose ferrique.',
          },
          {
            id: 'pv-17-s1-c',
            label: 'Un excès de froid hivernal sur des feuilles d’été',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Le fraisier résiste parfaitement au froid hivernal ; ce symptôme apparaît justement pendant la pousse active sous arrosage calcaire.',
          },
          {
            id: 'pv-17-s1-d',
            label: 'Un virus nécessitant de désinfecter toute la planche à la chaux',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Ajouter de la chaux en sol déjà calcaire ferait encore monter le pH et aggraverait catastrophiquement la chlorose !',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Corriger durablement et en douceur',
        prompt: 'Quelle installation et quel soin rendront un feuillage vert franc et des fraises sucrées ?',
        caddieHint: 'Reconstituez une ambiance douce de sous-bois acide et privilégiez l’eau la moins calcaire.',
        options: [
          {
            id: 'pv-17-s2-a',
            label: 'Verser un verre de vinaigre blanc pur au pied de chaque fraisier',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Très dangereux ! L’acide acétique pur brûle les racines et détruit toute la vie microbienne utile autour des fraisiers.',
          },
          {
            id: 'pv-17-s2-b',
            label: 'Ajouter de la cendre de bois épaisse pour enrichir le sol',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'La cendre est fortement alcaline (riche en calcium) : elle ferait grimper encore le pH et bloquerait davantage le fer !',
          },
          {
            id: 'pv-17-s2-c',
            label: 'Substrat riche légèrement acide, paillage d’aiguilles de pin et arrosage à l’eau de pluie',
            isCorrect: true,
            feedback:
              'Parfait ! Un bac ou carré surélevé enrichi en terreau/compost de feuilles acide, un paillage d’aiguilles de pin et l’eau de pluie règlent durablement la chlorose des fraisiers.',
          },
          {
            id: 'pv-17-s2-d',
            label: 'Mettre les fraisiers au soleil plein sud sans paillage ni compost',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Sous le soleil du Gard en terre calcaire nue, la sécheresse et le pH élevé vont rapidement stopper toute fructification.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Corriger la chlorose des fraisiers en terrain calcaire',
      protocol:
        'Privilégiez la culture en jardinières, bacs ou butte surélevée remplis d’un mélange drainant et légèrement acide (terreau de qualité, compost de feuilles mortes bien mûr, éventuellement une petite part de terre de bruyère). Paillez avec des aiguilles de pin (qui gardent la fraîcheur, limitent la pourriture des fraises et acidifient légèrement la surface). Arrosez à l’eau de pluie récupérée et, en coup de pouce ponctuel si la chlorose est marquée, utilisez un chélate de fer EDDHA compatible sol calcaire.',
      precaution:
        'Évitez absolument la cendre de bois, la chaux et le vinaigre pur. Surveillez l’arrosage des bacs en été (mi-ombre l’après-midi appréciée dans le Sud) pour éviter que la motte ne sèche d’un bloc.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-18',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 315,
    topicKey: 'courgettes-avortement-pollinisation',
    title: 'Jeunes courgettes qui jaunissent au bout',
    categoryLabel: 'Cucurbitacées · Pollinisation',
    scenario:
      "Début juin près d’Avignon, après une semaine de mistral soutenu, vos pieds de courgettes sont superbes mais les toutes jeunes courgettes d’à peine 5 cm jaunissent par le bout, ramollissent et tombent avant de grossir.",
    steps: [
      {
        stepTitle: 'Étape 1 · Reconnaître un avortement physiologique',
        prompt: 'Avant de traiter votre pied contre une maladie, que vérifiez-vous en priorité ?',
        caddieHint: 'Le pied porte deux types de fleurs bien distincts ; le mistral décourage parfois les butineurs.',
        options: [
          {
            id: 'pv-18-s1-a',
            label: 'Un défaut de pollinisation entre fleurs mâles (tige fine) et femelles (mini-courgette)',
            isCorrect: true,
            feedback:
              'Bravo, coup d’œil expert ! Quand les abeilles manquent (mistral, début de saison, peu de fleurs mâles), la fleur femelle n’est pas fécondée : la mini-courgette avorte et jaunit naturellement.',
          },
          {
            id: 'pv-18-s1-b',
            label: 'Le mildiou foudroyant des courgettes à traiter au cuivre d’urgence',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le mildiou tache d’abord les feuilles et les tiges d’auréoles huileuses. Ici le feuillage est superbe : c’est un simple souci de fécondation !',
          },
          {
            id: 'pv-18-s1-c',
            label: 'La mouche de la courgette qui pond sous la terre',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Aucune larve ici : le bout du fruit se flétrit simplement à l’endroit où la fleur fanée s’est refermée sans recevoir de pollen.',
          },
          {
            id: 'pv-18-s1-d',
            label: 'Un empoisonnement du sol demandant de tout arracher',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Surtout pas ! Vos plants sont en pleine forme et vont donner des dizaines de kilos dès que la pollinisation sera rétablie.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Donner un coup de pouce aux abeilles',
        prompt: 'Comment assurez-vous une pollinisation manuelle simple et efficace ?',
        caddieHint: 'Les fleurs de courgette ne s’ouvrent que le matin et se referment vers midi quand il fait chaud.',
        options: [
          {
            id: 'pv-18-s2-a',
            label: 'Couper toutes les fleurs mâles dès qu’elles s’ouvrent pour économiser la sève',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Sans fleurs mâles, il n’y a plus aucun pollen disponible : toutes les courgettes femelles avorteraient à coup sûr !',
          },
          {
            id: 'pv-18-s2-b',
            label: 'Arroser les fleurs ouvertes au jet à 14 h pour faire glisser le pollen',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'À 14 h les fleurs sont refermées, et mouiller le pollen le fait coller et pourrir à l’intérieur des pétales.',
          },
          {
            id: 'pv-18-s2-c',
            label: 'Transférer le pollen d’une fleur mâle sur le pistil d’une fleur femelle tôt le matin',
            isCorrect: true,
            feedback:
              'Magnifique geste ! Entre 7 h et 10 h, avec un pinceau fin (ou en retirant les pétales d’une fleur mâle pour tamponner doucement), chaque courgette pollinisée se met à grossir en 48 h.',
          },
          {
            id: 'pv-18-s2-d',
            label: 'Fermer la planche sous un filet anti-insectes très serré en permanence',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Un filet permanent empêche les bourdons et abeilles d’atteindre les fleurs : l’avortement deviendrait total !',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Comprendre et résoudre l’avortement des courgettes',
      protocol:
        'Tôt le matin (entre 7 h et 10 h, quand les fleurs sont bien ouvertes), repérez une fleur mâle (portée par une longue tige fine sans renflement) et prélevez son pollen jaune avec un pinceau doux ou en effleurant directement le cœur d’une fleur femelle (portant la mini-courgette à sa base). Retirez les mini-fruits déjà mous pour éviter la moisissure grise et attirez durablement les butineurs (bourrache, lavande, soucis, cosmos).',
      precaution:
        'Évitez de récolter toutes les fleurs mâles pour les beignets en début de saison : laissez-en toujours au moins la moitié ouvertes pour les abeilles ! Pensez aussi à vérifier la régularité de l’arrosage car un fort coup de soif peut accentuer l’avortement des fruits.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-19',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 352,
    topicKey: 'purin-ortie-dosage',
    title: 'Purin d’ortie : fabrication et dosage',
    categoryLabel: 'Préparations naturelles · Engrais',
    scenario:
      "Au printemps près de Béziers, vous avez récolté 1 kg d’orties fraîches le long d’un fossé sain pour préparer un extrait fermenté stimulant vos jeunes légumes feuilles et vos plants de tomates fraîchement repiqués.",
    steps: [
      {
        stepTitle: 'Étape 1 · Réussir la fermentation sans la rater',
        prompt: 'Comment fabriquez-vous un purin d’ortie sain (non putréfié) ?',
        caddieHint: 'Attention aux graines, au récipient métallique et à la vitesse de fermentation quand il fait chaud !',
        options: [
          {
            id: 'pv-19-s1-a',
            label: '1 kg d’orties non grainées + 10 L d’eau de pluie en bac plastique couvert, brassé chaque jour',
            isCorrect: true,
            feedback:
              'Très belle préparation ! On filtre dès qu’il n’y a plus de petites bulles à la surface (environ 5 à 10 jours selon la chaleur du Sud) pour obtenir un extrait actif avant qu’il ne tourne à la putréfaction.',
          },
          {
            id: 'pv-19-s1-b',
            label: 'Faire macérer des orties pleines de graines dans un fût métallique rouillé fermé hermétiquement',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Le métal réagit avec la fermentation, la fermeture hermétique fait exploser ou pourrir la préparation (fermentation anaérobie) et les graines envahiront le potager !',
          },
          {
            id: 'pv-19-s1-c',
            label: 'Laisser fermenter deux mois au plein soleil jusqu’à obtenir une boue noire nauséabonde',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Au-delà de la fin des bulles, l’extrait se dégrade par putréfaction : il devient toxique pour les jeunes plantes et perd ses propriétés bénéfiques.',
          },
          {
            id: 'pv-19-s1-d',
            label: 'Utiliser l’eau du robinet très chlorée avec seulement 100 g d’orties pour 10 L',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le chlore freine la flore de fermentation utile et le dosage est dix fois trop faible pour un purin d’ortie classique.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Appliquer au bon dosage et au bon stade',
        prompt: 'Comment utilisez-vous votre purin filtré au potager sans déséquilibrer vos tomates ?',
        caddieHint: 'Le purin d’ortie est très riche en azote : il stimule les feuilles… pas la fructification tardive !',
        options: [
          {
            id: 'pv-19-s2-a',
            label: 'Le verser pur au pied des tomates en fleurs chaque semaine',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Pur, il brûle violemment les racines et les feuilles ! Et trop d’azote en floraison favorise les feuilles molles et les pucerons au détriment des fruits.',
          },
          {
            id: 'pv-19-s2-b',
            label: 'Le pulvériser dilué à 50 % sur les fruits mûrs en plein soleil',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Double erreur : dosage cinq fois trop fort entraînant des brûlures solaires et risque sanitaire évident de pulvériser un extrait fermenté sur des légumes consommés crus.',
          },
          {
            id: 'pv-19-s2-c',
            label: 'Diluer à 10 % en arrosage au pied en phase de croissance, sur sol déjà humide',
            isCorrect: true,
            feedback:
              'Par sur toute la ligne ! 1 L de purin pour 9 L d’eau (10 % au pied, 5 % en foliaire hors soleil) stimule le feuillage au démarrage, puis on passe à la consoude pour fleurs et fruits.',
          },
          {
            id: 'pv-19-s2-d',
            label: 'L’appliquer uniquement en plein mois de janvier sur un potager nu',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’azote serait lessivé par les pluies d’hiver avant que la moindre racine ne puisse l’absorber.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Réussir et doser le purin (extrait fermenté) d’ortie',
      protocol:
        'Hachez 1 kg d’orties fraîches avant floraison (sans graines) dans 10 L d’eau de pluie (ou eau du robinet reposée 24 h) dans un contenant plastique alimentaire ou bois. Couvrez d’un linge ou couvercle non étanche à l’ombre (18–25 °C) et remuez chaque jour. Dès la disparition des fines bulles (env. 5–10 jours dans le Sud), filtrez finement et stockez en bidons opaques pleins au frais. Dilution : 10 % en arrosage au pied (1 L pour 9 L d’eau) tous les 15 jours en début de croissance (ou 5 % en pulvérisation foliaire douce hors soleil).',
      precaution:
        'Portez des gants pour la récolte. Ne l’appliquez jamais pur, ni sur de tout jeunes semis, ni sur des plantes en pleine floraison/fructification (excès d’azote qui favorise feuilles et pucerons), ni sur des salades prêtes à être récoltées.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-20',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 360,
    topicKey: 'purin-consoude-potasse',
    title: 'Purin de consoude pour fleurs et fruits',
    categoryLabel: 'Préparations naturelles · Fructification',
    scenario:
      "Fin juin près de Forcalquier, vos tomates, aubergines et courgettes sont déjà bien feuillues et entrent en pleine floraison et nouaison. Vous hésitez entre continuer le purin d’ortie ou passer à votre bidon de purin de consoude.",
    steps: [
      {
        stepTitle: 'Étape 1 · Choisir le bon extrait selon le stade de la plante',
        prompt: 'Pourquoi la consoude surpasse-t-elle l’ortie à ce moment précis de la saison ?',
        caddieHint: 'Comparez la teneur minérale majeure de l’ortie (croissance verte) à celle de la consoude (fleurs/fruits).',
        options: [
          {
            id: 'pv-20-s1-a',
            label: 'La consoude est très riche en potassium (potasse), idéal pour la floraison et le goût des fruits',
            isCorrect: true,
            feedback:
              'Très juste ! Riche en potasse (et bore/oligo-éléments) mais plus sobre en azote que l’ortie, la consoude soutient fleurs, nouaison, coloration et sucre des tomates, courgettes et fraises.',
          },
          {
            id: 'pv-20-s1-b',
            label: 'La consoude remplace un insecticide chimique contre les doryphores adultes',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le purin de consoude est avant tout un engrais liquide et biostimulant de fructification, pas un insecticide contre les coléoptères.',
          },
          {
            id: 'pv-20-s1-c',
            label: 'L’ortie serait toxique pour les tomates dès qu’apparaît le premier bouton floral',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'L’ortie n’est pas toxique : elle apporte simplement trop d’azote, ce qui pousse à faire du feuillage et des gourmands plutôt que des fruits savoureux.',
          },
          {
            id: 'pv-20-s1-d',
            label: 'La consoude rend l’eau instantanément acide pour tous les agrumes',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Elle ne remplace pas un amendement de sol ni l’eau de pluie contre la chlorose ferrique du sol calcaire.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Respecter dilution et rythme d’apport',
        prompt: 'Quelle méthode d’application tire le meilleur de votre purin de consoude ?',
        caddieHint: 'Même principe de prudence que l’ortie : toujours dilué, sur terre déjà humectée, sans excès.',
        options: [
          {
            id: 'pv-20-s2-a',
            label: 'Le verser pur tous les deux jours autour des tiges sèches à 15 h',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Concentration brûlante et rythme absurde sur un sol sec : risque immédiat de griller les racines fines.',
          },
          {
            id: 'pv-20-s2-b',
            label: 'Diluer à 10 % (1 L pour 9 L d’eau) au pied tous les 10–15 jours, sur sol humide à la fraîche',
            isCorrect: true,
            feedback:
              'Impeccable ! Cet apport régulier au pied soutient les récoltes longues d’été sans surdoser ni gaspiller.',
          },
          {
            id: 'pv-20-s2-c',
            label: 'Le mettre uniquement dans la soucoupe d’un cactus du désert',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Les cactus détestent l’eau stagnante et les apports azotés/organiques trop riches qui les font pourrir.',
          },
          {
            id: 'pv-20-s2-d',
            label: 'Arroser directement les tomates mûres la veille de la cueillette',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Même naturel, un extrait fermenté s’applique au pied sur la terre, jamais sur les fruits prêts à être mangés crus.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Purin de consoude : l’allié potassique des légumes-fruits',
      protocol:
        'Préparez-le comme l’ortie : 1 kg de feuilles fraîches de consoude (Symphytum officinale ou Bocking 14, stérile et non envahissante) pour 10 L d’eau de pluie dans un récipient non métallique couvert, brassé chaque jour à l’ombre jusqu’à fin des bulles (5–10 jours en été), puis filtré. Arrosez au pied dilué à 10 % (1 L pour 9 L d’eau) tous les 10 à 15 jours dès la floraison des tomates, aubergines, poivrons, courgettes, fraisiers ou fruitiers en pot.',
      precaution:
        'Préférez la variété Bocking 14 si vous la cultivez au jardin pour éviter les semis spontanés. Respectez la règle d’or : jamais pur, jamais sur terre craquelée de soif, jamais sur les fruits mûrs ou en plein soleil. Complétez avec un peu d’ortie seulement si le feuillage montre une vraie pâleur azotée.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-21',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 372,
    topicKey: 'decoction-prele-silice',
    title: 'Décoction de prêle : mode d’emploi',
    categoryLabel: 'Préparations naturelles · Silice',
    scenario:
      "En prévision d’épisodes orageux annoncés en juillet sur votre potager près d’Orange, vous voulez renforcer naturellement les défenses de vos tomates, de votre vigne et de vos rosiers avec de la prêle des champs (Equisetum arvense).",
    steps: [
      {
        stepTitle: 'Étape 1 · Préparer une vraie décoction (pas une simple infusion)',
        prompt: 'Pourquoi la fabrication de l’extrait de prêle diffère-t-elle d’un simple trempage ?',
        caddieHint: 'Les parois de la prêle sont extrêmement dures : il faut d’abord ramollir puis chauffer.',
        options: [
          {
            id: 'pv-21-s1-a',
            label: 'La faire sécher puis la saupoudrer sèche sous les pieds en attendant la pluie',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La silice resterait piégée dans les tiges sèches et ne protégerait absolument pas le feuillage avant les orages.',
          },
          {
            id: 'pv-21-s1-b',
            label: 'Faire tremper 100 g sèche (ou 1 kg fraîche) dans 10 L d’eau 24 h, puis frémir 20–30 min',
            isCorrect: true,
            feedback:
              'Exactement ! Le trempage préalable puis la cuisson douce libèrent la silice soluble contenue dans les tissus fibreux de la prêle. Laissez ensuite refroidir couvert et filtrez finement.',
          },
          {
            id: 'pv-21-s1-c',
            label: 'Laisser tremper 5 minutes dans de l’eau glacée puis pulvériser tout de suite',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              '5 minutes à froid n’extraient pratiquement aucun principe actif de cette plante très coriace.',
          },
          {
            id: 'pv-21-s1-d',
            label: 'Faire bouillir à sec dans une poêle puis mélanger avec de l’eau de Javel',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Totalement absurde et toxique ! Ne mélangez jamais une préparation végétale avec un désinfectant ménager.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Comprendre son rôle réel et la pulvériser correctement',
        prompt: 'Comment appliquez-vous cette décoction filtrée pour une efficacité optimale ?',
        caddieHint: 'La silice agit comme une armure préventive qui renforce l’épiderme… elle ne guérit pas une nécrose avancée.',
        options: [
          {
            id: 'pv-21-s2-a',
            label: 'Uniquement quand 80 % des feuilles de tomates sont déjà noires de mildiou',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Trop tard ! La prêle est préventive et renforce les défenses naturelles : elle ne sauve pas un plant déjà détruit par un mildiou installé.',
          },
          {
            id: 'pv-21-s2-b',
            label: 'Pure en plein après-midi pour former une croûte minérale au soleil',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Concentrée et appliquée en plein soleil, une pulvérisation foliaire risque de tacher et brûler les tissus végétaux.',
          },
          {
            id: 'pv-21-s2-c',
            label: 'Diluée à 10–20 % en prévention avant pluies/orages, tôt le matin ou le soir',
            isCorrect: true,
            feedback:
              'Superbe coup ! La silice renforce la paroi cellulaire des feuilles et freine l’installation du mildiou, de l’oïdium ou de la cloque lorsqu’elle est appliquée en amont.',
          },
          {
            id: 'pv-21-s2-d',
            label: 'Mélangée à du désherbant naturel au vinaigre pour gagner du temps',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Catastrophique : le vinaigre désherberait littéralement vos tomates, votre vigne et vos rosiers !',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Décoction de prêle : bouclier préventif à la silice',
      protocol:
        'Faites tremper 100 g de prêle sèche (ou 1 kg fraîche, tiges vertes stériles d’été) dans 10 L d’eau de pluie durant 12 à 24 h. Portez à frémissement doux 20 à 30 minutes (casserole non oxydable), laissez refroidir à couvert puis filtrez très finement (toile ou filtre). Diluez à 10–20 % (1 L pour 4 à 9 L d’eau) et pulvérisez sur le feuillage (dessus/dessous) en prévention avant une période humide ou orageuse.',
      precaution:
        'N’utilisez pas en plein soleil ni pendant le vol des abeilles. La décoction se conserve peu (quelques jours à 1 semaine au frais en bidon plein opaque) : préparez des quantités adaptées (ex. 20 g sèche pour 2 L d’eau). Évitez de confondre avec la prêle des marais (Equisetum palustre), toxique pour le bétail.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-22',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 345,
    topicKey: 'savon-noir-soleil-erreur',
    title: 'Savon noir en plein soleil : l’erreur fatale',
    categoryLabel: 'Sécurité · Pollinisateurs',
    scenario:
      "Il est 13 h 30 en juillet à Grasse, il fait 31 °C. Voyant quelques pucerons sur ses rosiers et ses poivrons, votre ami remplit son pulvérisateur d’un savon noir ménager parfumé au citron et s’apprête à traiter en plein cagnard tandis que des abeilles butinent.",
    steps: [
      {
        stepTitle: 'Étape 1 · Arrêter le geste et expliquer le double danger',
        prompt: 'Pourquoi cette pulvérisation à 13 h 30 est-elle une erreur majeure ?',
        caddieHint: 'Pensez autant à la réaction physique sur les feuilles chaudes qu’aux insectes présents sur les fleurs à midi.',
        options: [
          {
            id: 'pv-22-s1-a',
            label: 'Brûlures sévères du feuillage au soleil et danger direct pour les abeilles en vol',
            isCorrect: true,
            feedback:
              'Réflexe salvateur ! Par 31 °C en plein soleil, le film savonneux grille instantanément l’épiderme des feuilles (et les parfums/additifs empirent tout), tout en asphyxiant les abeilles et bourdons en plein butinage.',
          },
          {
            id: 'pv-22-s1-b',
            label: 'Le savon noir s’évapore instantanément et laisse un goût amer permanent aux poivrons',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Bien plus grave qu’une simple évaporation : le savon noir ne s’évapore pas proprement, il forme un dépôt chaud qui brûle le feuillage et touche la faune utile.',
          },
          {
            id: 'pv-22-s1-c',
            label: 'Il vaut mieux ajouter de l’alcool pur et pulvériser encore plus fort à midi',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Ajouter de l’alcool au soleil multiplierait instantanément les brûlures foliaires et l’agression sur les pollinisateurs !',
          },
          {
            id: 'pv-22-s1-d',
            label: 'Le parfum citron attire encore plus d’escargots sur les feuilles',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Ce ne sont pas les escargots le souci : les solvants, huiles essentielles ou tensioactifs des savons ménagers parfumés sont souvent phytotoxiques pour les plantes.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Définir le vrai protocole sûr',
        prompt: 'Quel produit, quel dosage et quel horaire recommandez-vous à votre ami ?',
        caddieHint: 'Un savon pur sans parfum, bien dilué, appliqué quand les butineurs dorment et que la température a baissé.',
        options: [
          {
            id: 'pv-22-s2-a',
            label: 'Liquide vaisselle parfumé dilué à 10 % vers 16 h à l’ombre d’un nuage',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Le liquide vaisselle contient des détergents synthétiques agressifs qui dissolvent la cuticule cireuse des feuilles et polluent le sol.',
          },
          {
            id: 'pv-22-s2-b',
            label: 'Savon noir liquide pur (olive/lin, sans parfum) à 2–3 % le soir après le vol des abeilles',
            isCorrect: true,
            feedback:
              'Parfait ! 1 à 2 c. à s. pour 1 L d’eau tiède, pulvérisé au crépuscule sous 25 °C de façon ciblée sur les foyers (hors fleurs si possible) : efficace, sûr et respectueux !',
          },
          {
            id: 'pv-22-s2-c',
            label: 'Savon noir ménager pur au pinceau sur toutes les fleurs ouvertes le matin à 10 h',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Pur à 10 h sur des fleurs visitées par les abeilles, c’est à la fois phytotoxique pour la fleur et dangereux pour les butineurs.',
          },
          {
            id: 'pv-22-s2-d',
            label: 'Remplacer le savon par de l’eau oxygénée concentrée sous le soleil',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Inadapté et risqué : les oxydants concentrés brûlent les tissus végétaux et ne ciblent pas les pucerons avec la douceur d’un savon potassique.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Utiliser le savon noir au jardin sans brûlure ni risque pollinisateurs',
      protocol:
        'Choisissez un savon noir mou liquide à l’huile d’olive ou de lin, certifié pur (potassique, sans parfum, sans solvant ni additif détergent, utilisable en jardinage bio). Diluez à 2–3 % (env. 1 à 2 cuillères à soupe pour 1 L d’eau tiède). Pulvérisez impérativement le soir après le coucher du soleil (ou très tôt avant l’aube), lorsque la température est redescendue sous 25 °C et que les abeilles ne butinent plus, en ciblant uniquement les colonies.',
      precaution:
        'Évitez absolument les liquides vaisselle et les savons ménagers parfumés. Ne pulvérisez jamais directement sur des fleurs épanouies ni sur des coccinelles/larves visibles.',
      redFlag:
        'Toute pulvérisation de savon noir ou d’huile végétale entre 9 h et 20 h par fort soleil (>25–28 °C) provoque des brûlures foliaires graves et expose mortellement les abeilles et pollinisateurs présents.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-23',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 329,
    topicKey: 'bicarbonate-soude-dosage',
    title: 'Bicarbonate de soude : gare au surdosage',
    categoryLabel: 'Préparations naturelles · Dosage',
    scenario:
      "Fin août près de Carpentras, pour stopper un début d’oïdium sur ses melons et courgettes, votre beau-frère s’apprête à verser 4 grosses cuillères à soupe de bicarbonate alimentaire dans un litre d’eau — voire à poudrer directement les feuilles sèches.",
    steps: [
      {
        stepTitle: 'Étape 1 · Évaluer le risque d’un surdosage ou d’un poudrage pur',
        prompt: 'Que risque-t-il réellement en utilisant du bicarbonate pur ou surdosé ?',
        caddieHint: 'Le bicarbonate de soude est un sel alcalin (sodium) très actif sur l’épiderme et le sol.',
        options: [
          {
            id: 'pv-23-s1-a',
            label: 'Rien du tout : comme il est alimentaire, plus la dose est forte, mieux c’est',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Faux et dangereux pour le jardin ! « Alimentaire » ou « naturel » ne signifie jamais inoffensif à forte dose : le sodium concentré grille les plantes.',
          },
          {
            id: 'pv-23-s1-b',
            label: 'Il rendra simplement les melons plus sucrés en surface',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Bien au contraire, des feuilles brûlées ne photosynthétisent plus, ce qui produit des melons fades ou avortés.',
          },
          {
            id: 'pv-23-s1-c',
            label: 'Brûlures salines des feuilles et accumulation de sodium néfaste dans le sol calcaire',
            isCorrect: true,
            feedback:
              'Très juste ! Pur ou concentré, le bicarbonate dessèche et nécrose les feuilles, tout en apportant du sodium qui dégrade et salinise à la longue la structure des sols méditerranéens.',
          },
          {
            id: 'pv-23-s1-d',
            label: 'Il risque seulement d’attirer les mouches blanches par son odeur',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Le bicarbonate est inodore ; son vrai danger réside dans sa salinité et son alcalinité élevées.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Préparer la bonne recette dosée au gramme près',
        prompt: 'Quelle proportion douce et efficace corrige sa préparation ?',
        caddieHint: 'Une toute petite cuillère rase suffit par litre, associée à un agent mouillant naturel.',
        options: [
          {
            id: 'pv-23-s2-a',
            label: '50 g de bicarbonate par litre avec 200 mL de vinaigre blanc',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Non seulement la dose est 10 fois trop élevée, mais mélanger acide (vinaigre) et base (bicarbonate) produit simplement de la mousse qui neutralise l’action recherchée !',
          },
          {
            id: 'pv-23-s2-b',
            label: '2 à 5 g par litre d’eau + 1 c. à c. de savon noir liquide, pulvérisé finement le soir',
            isCorrect: true,
            feedback:
              'Au centimètre du drapeau ! Une demi à une petite cuillère à café rase par litre (avec un mouillant naturel pour adhérer sans ruisseler) suffit largement sans brûler les tissus.',
          },
          {
            id: 'pv-23-s2-c',
            label: 'Saupoudrer pur sur le feuillage juste après une pluie à 13 h',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Les cristaux purs se dissolvent en saumure brûlante directement sur l’épiderme exposé au soleil !',
          },
          {
            id: 'pv-23-s2-d',
            label: 'Diluer 2 cuillères à soupe dans un verre d’eau et arroser les racines',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Inutile en arrosage racinaire contre un champignon foliaire, et nocif par excès de sodium dans la rhizosphère.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Bicarbonate de soude au potager : recette sûre contre l’oïdium',
      protocol:
        'Dissolvez 2 à 5 g de bicarbonate de soude alimentaire (env. 1/2 à 1 petite cuillère à café rase) dans 1 L d’eau tiède + 1 cuillère à café de savon noir liquide pur (agent mouillant qui aide le mélange à adhérer finement). Pulvérisez le soir à l’ombre, tous les 7 à 10 jours maximum si nécessaire, en visant les feuilles exposées. Le bicarbonate de potassium (quand disponible) est encore préférable car il évite l’apport de sodium.',
      precaution:
        'Ne dépassez jamais 5 g/L, ne l’utilisez pas sur de jeunes semis ou des feuilles très tendres sans test préalable sur une feuille, et évitez d’en répandre abondamment sur le sol sec déjà calcaire. Rincez les légumes récoltés à l’eau claire avant dégustation.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-24',
    courseId: 'potager-verger-sud',
    par: 4,
    distanceMeters: 386,
    topicKey: 'compost-sec-mediterraneen',
    title: 'Compost qui sèche trop vite dans le Sud',
    categoryLabel: 'Sol vivant · Compostage',
    scenario:
      "En plein été près d’Arles, votre composteur en plastique installé en plein soleil et exposé au mistral ne chauffe plus. En l’ouvrant, vous découvrez des brindilles intactes, des cartons desséchés grisâtres et une poussière qui ne se décompose pas depuis mars.",
    steps: [
      {
        stepTitle: 'Étape 1 · Comprendre pourquoi le processus est bloqué',
        prompt: 'Quels deux manques majeurs expliquent cet arrêt net de la décomposition ?',
        caddieHint: 'Les micro-organismes et les vers de terre fonctionnent comme une cuisine vivante qui a besoin d’eau et d’équilibre.',
        options: [
          {
            id: 'pv-24-s1-a',
            label: 'Manque d’eau et manque de matières « vertes » azotées (trop de sec/carboné)',
            isCorrect: true,
            feedback:
              'Très juste ! Sans humidité suffisante (niveau d’une éponge essorée) et avec trop de brun sec sous le soleil et le mistral, bactéries et vers se mettent en veille.',
          },
          {
            id: 'pv-24-s1-b',
            label: 'Un excès de soleil qui tue instantanément tout le bois sans jamais pouvoir sécher',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'C’est l’évaporation intense provoquée par le soleil et le vent qui assèche le tas — un compost actif déteste autant le dessèchement que l’asphyxie détrempée.',
          },
          {
            id: 'pv-24-s1-c',
            label: 'Trop d’épluchures de légumes aqueuses au fond du bac',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un excès de vert humide donne un compost visqueux, compact et malodorant (anaérobie), tout l’inverse d’un tas gris et poudreux !',
          },
          {
            id: 'pv-24-s1-d',
            label: 'Un bac non étanche : il faudrait le sceller hermétiquement pour tout enfermer',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Sans oxygène, un compost étanche pourrit et sent l’œuf pourri : il faut garder l’air tout en limitant l’évaporation.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Relancer un compost vivant malgré la sécheresse',
        prompt: 'Quelle combinaison d’actions relance rapidement la décomposition en climat méditerranéen ?',
        caddieHint: 'Protection contre le vent/soleil, réhydratation en profondeur et bon ratio brun/vert.',
        options: [
          {
            id: 'pv-24-s2-a',
            label: 'Ajouter un sac entier de gravier sec et laisser ouvert au vent pour aérer',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Le gravier ne se composte pas et laisser le bac ouvert au mistral va encore aggraver le dessèchement en quelques heures.',
          },
          {
            id: 'pv-24-s2-b',
            label: 'Brûler le contenu sec puis verser la cendre sur les fraisiers',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Vous perdez toute votre précieuse matière organique (humus) et vous risquez en plus de chloroser vos fraisiers avec de la cendre alcaline !',
          },
          {
            id: 'pv-24-s2-c',
            label: 'Mettre à l’ombre, arroser couche par couche (éponge essorée), équilibrer 1/3 vert – 2/3 brun et couvrir',
            isCorrect: true,
            feedback:
              'Superbe redémarrage ! À l’ombre d’un arbre ou mur nord, réhydraté au brassage, couvert d’un couvercle ou carton humide respirant, votre compost repart en quelques jours.',
          },
          {
            id: 'pv-24-s2-d',
            label: 'Saupoudrer du sel et de la chaux vive sur les brindilles intactes',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Inutile et néfaste pour la microfaune : sel et chaux brûlent les vers de terre et stérilisent le composteur.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Réussir son compost sous climat sec et venté',
      protocol:
        'Installez le composteur à l’ombre (sous un chêne, un mur nord, une canisse) et à l’abri des rafales directes du mistral, directement sur la terre (sans dalle béton) pour que la faune monte. Brassez le tas sec en arrosant couche par couche (eau de pluie, eau de lavage des légumes non salée) jusqu’à la texture d’une éponge essorée. Ajoutez des matières vertes humides (épluchures, tontes fraîches, marc de café) pour viser env. 1/3 vert pour 2/3 brun broyé, puis couvrez (couvercle ou bâche respirante/carton humide).',
      precaution:
        'Évitez les branches trop grosses non broyées (elles mettent des années à sécher/se décomposer). Un léger arrosage hebdomadaire en période de canicule suffit souvent à maintenir l’activité ; n’oubliez pas de réaérer à la griffe toutes les 3–4 semaines.',
      approaches: ['Jardin naturel'],
    },
  },

  // ─────────────────────────────────────────────
  // PAR 5 — 8 CAS (3 étapes chacun, 445 à 525 m)
  // ─────────────────────────────────────────────
  {
    id: 'pv-25',
    courseId: 'potager-verger-sud',
    par: 5,
    distanceMeters: 465,
    topicKey: 'chlorose-citronnier-pot',
    title: 'Chlorose ferrique du citronnier en pot',
    categoryLabel: 'Agrumes · Diagnostic avancé',
    scenario:
      "Sur votre terrasse à Hyères, votre citronnier de quatre ans en pot de terre cuite est arrosé exclusivement à l’eau calcaire du robinet. Les jeunes pousses de l’extrémité deviennent jaune vif tandis que leurs nervures restent nettement dessinées en vert foncé. La floraison ralentit.",
    steps: [
      {
        stepTitle: 'Étape 1 · Poser un diagnostic différentiel fiable',
        prompt: 'Que révèle précisément cette coloration sur les JEUNES feuilles à nervures vertes ?',
        caddieHint: 'Distinguons le fer (immobile dans la plante -> jeunes feuilles) de l’azote (mobile -> vieilles feuilles).',
        options: [
          {
            id: 'pv-25-s1-a',
            label: 'Une carence en azote : il suffit de jeter de l’engrais gazon pur',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’azote est mobile : sa carence jaunit d’abord uniformément les VIEILLES feuilles de la base, sans garder de fines nervures vertes contrastées sur les pousses neuves.',
          },
          {
            id: 'pv-25-s1-b',
            label: 'Une chlorose ferrique induite par l’eau calcaire qui bloque l’absorption du fer',
            isCorrect: true,
            feedback:
              'Analyse chirurgicale ! Le fer est peu mobile : bloqué par le calcaire/pH élevé, il manque d’abord aux jeunes feuilles qui jaunissent entre des nervures restées vertes.',
          },
          {
            id: 'pv-25-s1-c',
            label: 'La tristeza des agrumes nécessitant de brûler immédiatement l’arbre',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Ne paniquez pas ! Ce symptôme typique en pot arrosé à l’eau dure du Sud est presque toujours nutritionnel (chlorose ferrique), tout à fait réversible.',
          },
          {
            id: 'pv-25-s1-d',
            label: 'Une simple sénescence normale des feuilles en hiver',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les vieilles feuilles tombent progressivement avec l’âge, mais des jeunes pousses vert-jaune marbrées signalent une carence active à corriger.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Débloquer rapidement l’assimilation du fer',
        prompt: 'Quel apport corrige efficacement cette chlorose en milieu calcaire ?',
        caddieHint: 'Toutes les formes de fer ne restent pas disponibles quand le pH du pot est élevé !',
        options: [
          {
            id: 'pv-25-s2-a',
            label: 'Enterrer dix clous rouillés en espérant un effet miracle dans la semaine',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le fer métallique oxydé est insoluble et totalement inassimilable par les racines en sol calcaire.',
          },
          {
            id: 'pv-25-s2-b',
            label: 'Verser un litre de vinaigre ménager dans le pot pour dissoudre le calcaire',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Le vinaigre concentré brûle brutalement les radicelles fines du citronnier et tue la vie utile du substrat !',
          },
          {
            id: 'pv-25-s2-c',
            label: 'Un arrosage modéré au chélate de fer EDDHA (stable en pH élevé) sur motte humide',
            isCorrect: true,
            feedback:
              'Parfait ! Contrairement au sulfate de fer qui précipite vite en présence de calcaire, le chélate EDDHA garde le fer disponible pour les racines et reverdit progressivement le feuillage.',
          },
          {
            id: 'pv-25-s2-d',
            label: 'Saupoudrer de la chaux éteinte ou de la cendre de cheminée en surface',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Chaux et cendre relèvent encore plus le pH et verrouillent définitivement le fer !',
          },
        ],
      },
      {
        stepTitle: 'Étape 3 · Sécuriser l’entretien durable de votre citronnier',
        prompt: 'Quelles habitudes évitent le retour de la chlorose saison après saison ?',
        caddieHint: 'Pensez à la qualité de l’eau d’arrosage, au renouvellement du substrat et à la nutrition complète.',
        options: [
          {
            id: 'pv-25-s3-a',
            label: 'Utiliser l’eau de l’adoucisseur domestique au sel et supprimer l’engrais',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Attention piège majeur ! Un adoucisseur échange le calcium contre du sodium : arroser des agrumes avec cette eau salée brûle gravement leurs racines.',
          },
          {
            id: 'pv-25-s3-b',
            label: 'Rempoter dans du pur sable calcaire de carrière sans drainage',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un substrat purement calcaire sans drainage étouffe les racines et aggrave immédiatement la chlorose.',
          },
          {
            id: 'pv-25-s3-c',
            label: 'Passer à l’eau de pluie, surfacer/rempoter en terreau agrumes drainant et nourrir d’avril à septembre',
            isCorrect: true,
            feedback:
              'Eagle magistral ! Eau de pluie (douce), terreau spécial agrumes renouvelé, engrais organique agrumes complet (fer + magnésium) et léger paillage assurent citrons parfumés et feuilles vernissées.',
          },
          {
            id: 'pv-25-s3-d',
            label: 'Rentrer le citronnier toute l’année dans un salon chauffé loin de la lumière',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le citronnier est un méditerranéen de plein air qui a besoin de soleil, d’air et simplement d’une protection ponctuelle contre les fortes gelées (voile d’hivernage sous -3/-4 °C).',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Soigner et prévenir la chlorose ferrique du citronnier en pot',
      protocol:
        '1) Sur une motte préalablement humidifiée, apportez un chélate de fer de type EDDHA (utilisable en bio selon référence, stable jusqu’à pH 9) en respectant scrupuleusement la dose notice. 2) Remplacez progressivement l’eau du réseau très calcaire par de l’eau de pluie récupérée (jamais d’eau issue d’un adoucisseur à sel !). 3) Chaque printemps, surfacez les 4–5 cm supérieurs avec un bon terreau spécial agrumes enrichi de compost mûr (ou rempotez tous les 2–3 ans dans un pot percé drainé) et nourrissez d’avril à septembre avec un engrais organique agrumes contenant magnésium et oligo-éléments.',
      precaution:
        'Les vieilles feuilles très jaunes ne reverdiront parfois pas complètement : observez plutôt la couleur vert franc des NOUVELLES pousses pour juger la réussite. Attention aux excès d’eau stagnante dans la soucoupe, qui aggravent aussi la chlorose par asphyxie racinaire.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-26',
    courseId: 'potager-verger-sud',
    par: 5,
    distanceMeters: 482,
    topicKey: 'cochenilles-farineuses-agrumes',
    title: 'Cochenilles farineuses sur mandarinier',
    categoryLabel: 'Agrumes · Lutte raisonnée',
    scenario:
      "Sur une terrasse abritée à Cannes, des amas blancs cotonneux et collants envahissent les aisselles de feuilles, les nervures et les jeunes pousses de votre mandarinier. Les feuilles deviennent poisseuses et des fourmis font des allers-retours incessants.",
    steps: [
      {
        stepTitle: 'Étape 1 · Premier nettoyage mécanique et isolement',
        prompt: 'Quel premier réflexe limite aussitôt la propagation avant tout mélange naturel ?',
        caddieHint: 'Les amas cotonneux abritent des dizaines de parasites qu’on peut déjà éliminer physiquement.',
        options: [
          {
            id: 'pv-26-s1-a',
            label: 'Coller le pot entre les lauriers-roses et les rosiers pour ne pas le laisser seul',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les cochenilles farineuses passent aisément d’un pot voisin à l’autre : les rapprocher contamine toute votre terrasse !',
          },
          {
            id: 'pv-26-s1-b',
            label: 'Isoler le pot et ôter un maximum d’amas blancs à la main (brosse souple ou jet d’eau)',
            isCorrect: true,
            feedback:
              'Superbe mise en jeu ! Éloigner le pot contaminé et déloger mécaniquement le maximum de cochenilles divise par dix l’effort du traitement suivant.',
          },
          {
            id: 'pv-26-s1-c',
            label: 'Pulvériser aussitôt un désherbant de contact autour des racines',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Absurde et mortel pour votre mandarinier : un désherbant s’attaque au végétal, jamais aux cochenilles.',
          },
          {
            id: 'pv-26-s1-d',
            label: 'Arroser moins pendant un mois pour espérer faire mourir les cochenilles',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Affaibli par la soif, un agrume devient encore plus vulnérable aux ravageurs piqueurs-suceurs.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Percer la carapace cireuse naturellement',
        prompt: 'Pourquoi l’eau seule échoue-t-elle et quel mélange ciblé fonctionne vraiment ?',
        caddieHint: 'La poudre cireuse blanche est hydrofuge : il faut la dissoudre puis asphyxier l’insecte à la fraîche.',
        options: [
          {
            id: 'pv-26-s2-a',
            label: 'Mélange eau tiède + savon noir + huile végétale de colza + alcool à 70° dosé, appliqué le soir',
            isCorrect: true,
            feedback:
              'Coup de maître ! L’alcool (faiblement dosé) dissout la couche cireuse protectrice, tandis que l’huile et le savon noir asphyxient la cochenille sans intoxiquer le jardin — toujours à l’ombre le soir !',
          },
          {
            id: 'pv-26-s2-b',
            label: 'Pulvériser de l’alcool à brûler pur à 14 h en plein soleil',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Extrêmement phytotoxique ! L’alcool pur au soleil grille instantanément feuilles et écorce et dégage des vapeurs nocives.',
          },
          {
            id: 'pv-26-s2-c',
            label: 'Saupoudrer de la farine de blé pour concurrencer le coton blanc',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La farine va simplement coller sur le miellat et accélérer le développement de moisissures noires (fumagine).',
          },
          {
            id: 'pv-26-s2-d',
            label: 'Rincer une seule fois au jet très chaud sans toucher aux cochenilles cachées',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'L’eau chaude risque de brûler les jeunes pousses et glisse sur la cire protectrice des cochenilles logées dans les replis.',
          },
        ],
      },
      {
        stepTitle: 'Étape 3 · Casser le cycle des œufs sur la durée',
        prompt: 'Quel suivi assure une vraie guérison sans récidive au bout d’un mois ?',
        caddieHint: 'Les œufs pondus sous les amas cireux survivent souvent au premier passage… et les fourmis protègent l’élevage.',
        options: [
          {
            id: 'pv-26-s3-a',
            label: 'Ne plus jamais regarder le pot après le premier soir de traitement',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Dès la semaine suivante, les jeunes larves écloses sous la cire reconstituent rapidement toute la colonie.',
          },
          {
            id: 'pv-26-s3-b',
            label: 'Mettre de la glu directement à même une écorce toute fine en plein soleil',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La glu posée à nu sur un jeune tronc d’agrume finit par brûler ou nécroser l’écorce. Intercalez toujours un manchon de carton ondulé ou raphia !',
          },
          {
            id: 'pv-26-s3-c',
            label: 'Répéter inspection et passage tous les 7 jours pendant 2–3 semaines et barrer la route aux fourmis',
            isCorrect: true,
            feedback:
              'Parcours exemplaire ! Trois passages hebdomadaires éliminent chaque nouvelle vague d’éclosion, et un collier anti-fourmis (sur protection) empêche le réensemencement.',
          },
          {
            id: 'pv-26-s3-d',
            label: 'Remplacer toute la terre par du terreau pur en coupant la moitié des racines',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Une taille sévère des racines en pleine saison affaiblit gravement l’arbre sans éliminer les cochenilles installées sur le feuillage.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Éliminer les cochenilles farineuses sur citronnier et mandarinier',
      protocol:
        '1) Isolez l’arbre atteint et retirez au coton-tige (imbibé d’un peu d’alcool à 70°), à la brosse souple ou au jet d’eau ferme le maximum d’amas cotonneux. 2) Le soir à l’ombre, pulvérisez soigneusement dessus/dessous et sur les jonctions de rameaux : 1 L d’eau tiède + 1 c. à s. de savon noir liquide pur + 1 c. à s. d’huile végétale (colza) + 1 c. à s. d’alcool à 70° (test préalable sur 2 feuilles). 3) Posez un ruban englué autour d’un manchon protecteur sur le tronc pour stopper les fourmis. 4) Répétez le contrôle et le traitement ciblé tous les 7 jours pendant 2 à 3 semaines.',
      precaution:
        'Ne traitez jamais en plein soleil (>25 °C) ni sur fleurs ouvertes. En cas d’infestation sévère persistante sur de gros agrumes, les larves de coccinelles spécifiques (Cryptolaemus montrouzieri) offrent un excellent biocontrôle au printemps/été.',
      redFlag:
        'Les cochenilles farineuses se propagent rapidement aux agrumes, lauriers-roses et plantes grasses voisines : surveillez immédiatement tous les pots situés à proximité (y compris les recoins de soucoupes et tuteurs).',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-27',
    courseId: 'potager-verger-sud',
    par: 5,
    distanceMeters: 495,
    topicKey: 'cul-noir-necrose-apicale-tomates',
    title: 'Cul noir (nécrose apicale) des tomates',
    categoryLabel: 'Tomates · Physiologie',
    scenario:
      "Fin juillet près de Tarascon, vos belles tomates allongées type Cornue des Andes et San Marzano développent à la base (opposée au pédoncule) une large tache brun-noir sèche, plate et coriace. Le feuillage reste pourtant bien vert sans tache huileuse.",
    steps: [
      {
        stepTitle: 'Étape 1 · Poser le bon diagnostic sans paniquer',
        prompt: 'De quel problème s’agit-il sur ces fruits allongés ?',
        caddieHint: 'Tache bien nette, sèche et exactement à la pointe basse du fruit, sans symptôme sur les feuilles ni les tiges.',
        options: [
          {
            id: 'pv-27-s1-a',
            label: 'La nécrose apicale (« cul noir »), un trouble physiologique non contagieux',
            isCorrect: true,
            feedback:
              'Très juste ! C’est le grand classique estival des variétés allongées dans le Sud : aucune bactérie ni champignon contagieux au départ, mais un défaut local d’apport en calcium dans le fruit.',
          },
          {
            id: 'pv-27-s1-b',
            label: 'Le mildiou foudroyant nécessitant d’arracher tout le rang dans l’heure',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le mildiou tache d’abord les feuilles et tiges et fait des marbrures brunes irrégulières sur le haut/flanc des fruits. Ici le feuillage est sain : inutile d’arracher !',
          },
          {
            id: 'pv-27-s1-c',
            label: 'Des piqûres de guêpes nocturnes sur la face inférieure',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les guêpes creusent des trous irréguliers dans des fruits déjà mûrs et sucrés, pas des plaques noires planes sur des tomates encore vertes ou tournantes.',
          },
          {
            id: 'pv-27-s1-d',
            label: 'Une maladie virale transmissible à l’homme',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Aucun risque sanitaire ! Les tomates touchées restent même parfaitement consommables après avoir simplement retiré au couteau la partie noire sèche.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Identifier la vraie cause cachée en sol calcaire',
        prompt: 'Pourquoi le calcium manque-t-il au bout du fruit alors que le sol provençal est déjà calcaire ?',
        caddieHint: 'Ce minéral ne circule que porté par un flux régulier de sève brute depuis les racines.',
        options: [
          {
            id: 'pv-27-s2-a',
            label: 'Parce que les sols du Sud ne contiennent absolument aucun atome de calcium',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'C’est tout l’inverse : les sols argilo-calcaires de Provence en regorgent déjà ! Le problème vient de son transport, pas de sa présence.',
          },
          {
            id: 'pv-27-s2-b',
            label: 'Des arrosages irréguliers et la canicule bloquent la montée du calcium jusqu’au fruit',
            isCorrect: true,
            feedback:
              'Parfait ! Entre un coup de sec et un déluge d’eau, le flux de sève s’interrompt et le calcium ne parvient plus au bout de la tomate (d’où l’inutilité de jeter des sacs de chaux).',
          },
          {
            id: 'pv-27-s2-c',
            label: 'Il faut arroser avec dix litres de lait entier chaque jour pour nourrir le fruit',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Verser des litres de lait au pied fermente dans la terre chaude, attire mouches et mauvaises odeurs et ne résout en rien l’irrégularité hydrique !',
          },
          {
            id: 'pv-27-s2-d',
            label: 'Une taille trop fréquente des gourmands empêche le calcium d’arriver',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un excès de feuillage non géré détourne au contraire la sève vers les feuilles aux dépens des fruits ; le souci premier reste bien la régularité de l’eau.',
          },
        ],
      },
      {
        stepTitle: 'Étape 3 · Mettre en place le plan de sauvetage des grappes suivantes',
        prompt: 'Quelle routine corrige définitivement le cul noir sur les nouveaux bouquets ?',
        caddieHint: 'Stabilité hydrique, paillage anti-évaporation et modération sur l’azote.',
        options: [
          {
            id: 'pv-27-s3-a',
            label: 'Jeter une poignée de coquilles d’œufs entières posées à sec sur la terre et arroser une fois par quinzaine',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Des coquilles entières mettent des années à libérer leur calcium, et espacer l’eau à 15 jours en plein juillet accentuera encore la nécrose.',
          },
          {
            id: 'pv-27-s3-b',
            label: 'Mettre un engrais riche en azote chaque semaine pour pousser les feuilles',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’excès d’azote développe une masse de feuilles qui aspirent toute la sève calcique au détriment des tomates : c’est un facteur aggravant !',
          },
          {
            id: 'pv-27-s3-c',
            label: 'Retirer les fruits très atteints, pailler (8–10 cm), régulariser l’arrosage (oyas/goutte-à-goutte) et ombrer en canicule',
            isCorrect: true,
            feedback:
              'Eagle complet ! Des apports d’eau réguliers et constants (jamais d’à-coup), un paillage épais et un léger voile en canicule extrême (>35 °C) sauvent tous les bouquets suivants.',
          },
          {
            id: 'pv-27-s3-d',
            label: 'Traiter toutes les grappes à la bouillie bordelaise tous les trois jours',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Aucun effet sur une nécrose physiologique, et cela surcharge inutilement votre potager en cuivre.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Prévenir et corriger le cul noir (nécrose apicale) des tomates',
      protocol:
        '1) Retirez les tomates les plus nécrosées pour soulager le plant (sur un fruit tournant à peine marqué au bout, coupez juste la partie noire sèche : le reste est comestible). 2) Installez un paillage épais (7 à 10 cm, collet dégagé) et passez à un arrosage très régulier et constant (goutte-à-goutte programmé ou oyas enterrées). 3) En épisode caniculaire (>35 °C), tendez un voile d’ombrage léger aux heures brûlantes. 4) Stoppez tout excès d’azote et préférez un apport potassique doux (purin de consoude dilué à 10 % sur sol humide).',
      precaution:
        'N’ajoutez jamais de chaux ni de coquilles d’œufs au vinaigre au hasard en sol calcaire méditerranéen (cela déséquilibre le pH sans traiter la vraie cause). En pot, la nécrose apicale est encore plus fréquente : surveillez la constance de l’humidité dans le bac.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-28',
    courseId: 'potager-verger-sud',
    par: 5,
    distanceMeters: 512,
    topicKey: 'mildiou-tomates-orage',
    title: 'Mildiou des tomates après orage d’été',
    categoryLabel: 'Tomates · Urgence fongique',
    scenario:
      "Après un violent orage cévenol d’août suivi de deux matinées moites et couvertes près d’Alès, le feuillage de vos tomates resté mouillé présente brusquement des taches huileuses vert-gris qui noircissent (avec un fin duvet blanc au revers le matin), et une tige montre une longue plage brune.",
    steps: [
      {
        stepTitle: 'Étape 1 · Reconnaître la menace critique',
        prompt: 'À quelle maladie avez-vous affaire après cet orage chaud et humide ?',
        caddieHint: 'Taches huileuses évolutives, duvet blanc au revers par temps humide, plages brunes sur tiges et fruits marbrés.',
        options: [
          {
            id: 'pv-28-s1-a',
            label: 'Un simple coup de soleil dû au mistral',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le coup de soleil crée des taches sèches blanches parcheminées uniquement sur les fruits exposés, jamais de plages huileuses noircissantes sur les tiges et feuilles après un orage.',
          },
          {
            id: 'pv-28-s1-b',
            label: 'Le mildiou (Phytophthora infestans), maladie fongique explosive',
            isCorrect: true,
            feedback:
              'Diagnostic lucide ! En conditions humides autour de 15–25 °C (orage puis feuillage mouillé), le mildiou peut dévaster un rang entier en quelques jours sans intervention rapide.',
          },
          {
            id: 'pv-28-s1-c',
            label: 'Une carence passagère en potassium à soigner par arrosage sur les feuilles',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Arroser le feuillage ici accélérerait brutalement la catastrophe : chaque goutte d’eau permet aux spores du mildiou de germer !',
          },
          {
            id: 'pv-28-s1-d',
            label: 'L’oïdium poudreux bénin de fin de saison',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'L’oïdium forme un feutrage blanc farineux sur le dessus des feuilles et ne fait jamais pourrir brutalement les tiges ni marbrer les fruits en brun dur.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Assainir immédiatement sans propager les spores',
        prompt: 'Quel protocole sanitaire immédiat ralentit la contagion d’un plant à l’autre ?',
        caddieHint: 'Travaillez uniquement sur feuilles sèches, désinfectez la lame et choisissez le bon contenant pour les déchets.',
        options: [
          {
            id: 'pv-28-s2-a',
            label: 'Couper par temps sec toutes les parties atteintes (sécateur désinfecté) et évacuer hors compost',
            isCorrect: true,
            feedback:
              'Geste de pro ! Intervenir dès que le feuillage est sec, passer l’alcool à 70° sur la lame entre chaque pied et jeter en sac fermé/déchetterie évite de contaminer vos rangs sains.',
          },
          {
            id: 'pv-28-s2-b',
            label: 'Tailler sous la pluie battante et jeter les branches noires sur le compost familial',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Catastrophique ! L’eau transporte les spores sur chaque plaie ouverte, et un compost froid ne détruit pas le mildiou qui contaminera le jardin l’an prochain.',
          },
          {
            id: 'pv-28-s2-c',
            label: 'Secouer vigoureusement les pieds atteints pour faire tomber les feuilles malades au sol',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Secouer le feuillage disperse des milliers de spores dans tout le potager et sur les pieds encore sains.',
          },
          {
            id: 'pv-28-s2-d',
            label: 'Broyer les tomates marbrées pour arroser avec le jus filtré',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'C’est littéralement inoculer le mildiou à l’ensemble de vos cultures saines !',
          },
        ],
      },
      {
        stepTitle: 'Étape 3 · Prévenir la vague suivante après l’orage',
        prompt: 'Comment protégez-vous les pieds encore sains avant le prochain épisode humide ?',
        caddieHint: 'Abri aérien ventilé, suppression des feuilles touchant le sol et barrière préventive avant la pluie.',
        options: [
          {
            id: 'pv-28-s3-a',
            label: 'Croire que le lait dilué ou le bicarbonate guérira un mildiou installé sur tige',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le lait et le bicarbonate visent l’oïdium : ils ne stoppent pas un mildiou actif installé dans les tissus vasculaires de la tomate.',
          },
          {
            id: 'pv-28-s3-b',
            label: 'Envelopper complètement chaque plant dans une bâche plastique fermée hermétiquement',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'La condensation interne emprisonnée transformera chaque tomate en étuve idéale pour le mildiou et fera exploser la maladie.',
          },
          {
            id: 'pv-28-s3-c',
            label: 'Dégager la base, aérer sous auvent anti-pluie et pulvériser décoction de prêle préventive avant pluie',
            isCorrect: true,
            feedback:
              'Excellente défense ! Garder les feuilles au sec sous un toit ouvert latéralement, espacer et renforcer par la prêle préventive (et un cuivre bio très modéré seulement en dernier recours préventif) sauve la fin de saison.',
          },
          {
            id: 'pv-28-s3-d',
            label: 'Noyer le feuillage de bouillie bordelaise concentrée à chaque coup de soleil',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Un surdosage de cuivre n’est pas curatif, brûle les feuilles au soleil et pollue durablement les sols vivants et vers de terre.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Réagir et prévenir le mildiou des tomates après un orage',
      protocol:
        '1) Dès que le feuillage est sec, coupez feuilles, rameaux et fruits présentant des taches huileuses/brunes (désinfectez le sécateur à l’alcool à 70° entre coupes). Enfermez les déchets en sac pour déchetterie/ordures (jamais au compost ménager). 2) Effeuillez la base (20–30 cm) pour qu’aucune feuille ne touche le sol (éclaboussures) et espacez les plants. 3) En zone sujette aux orages, installez un auvent transparent largement ouvert sur les côtés pour protéger de la pluie tout en gardant la ventilation. 4) Avant les épisodes humides annoncés, pulvérisez préventivement une décoction de prêle (10–20 %).',
      precaution:
        'Le cuivre (bouillie bordelaise utilisable en bio) est strictement PRÉVENTIF, doit rester très faiblement dosé (plafond réglementaire annuel strict pour ne pas stériliser le sol) et s’appliquer uniquement par temps calme sec, hors floraison et en respectant le délai avant récolte. N’arrosez jamais le feuillage.',
      redFlag:
        'Si la tige principale est entièrement ceinturée de noir, la partie supérieure dépérit rapidement : arrachez proprement le pied atteint pour protéger le reste du potager, et n’enchaînez pas de Solanacées à cet emplacement pendant 3 à 4 ans.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-29',
    courseId: 'potager-verger-sud',
    par: 5,
    distanceMeters: 474,
    topicKey: 'mouche-olive-provence',
    title: 'Mouche de l’olive en Provence',
    categoryLabel: 'Oliviers · Protection raisonnée',
    scenario:
      "Fin juillet dans les Alpilles, quelques olives vertes de vos Picholine et Salonenque présentent une minuscule piqûre triangulaire brune. L’été est modérément chaud (24–29 °C avec quelques pluies orageuses), un contexte que la mouche de l’olive adore.",
    steps: [
      {
        stepTitle: 'Étape 1 · Identifier la biologie du ravageur',
        prompt: 'Quels dégâts provoque Bactrocera oleae et quand son activité baisse-t-elle naturellement ?',
        caddieHint: 'Attention : une canicule intense freine la ponte… alors qu’un été doux et humide la fait exploser.',
        options: [
          {
            id: 'pv-29-s1-a',
            label: 'La larve creuse la pulpe (chute et huile oxydée/acide) ; la chaleur >35 °C freine fortement les pontes',
            isCorrect: true,
            feedback:
              'Très juste ! Les galeries font chuter prématurément les olives et dégradent la qualité aromatique et l’acidité de l’huile. Dès que le mercure dépasse 34–35 °C durables, œufs et vols régressent nettement.',
          },
          {
            id: 'pv-29-s1-b',
            label: 'Elle ne pique que les racines souterraines et adore la canicule à 40 °C',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Tout l’inverse : elle pond directement sous la peau de l’olive et craint fortement les très fortes chaleurs sèches prolongées.',
          },
          {
            id: 'pv-29-s1-c',
            label: 'Elle est inoffensive et améliore même le rendement en huile d’olive',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les galeries ouvrent la porte aux champignons et bactéries qui font rancir et acidifier l’huile : il faut prévenir les vols !',
          },
          {
            id: 'pv-29-s1-d',
            label: 'Il faut abattre les oliviers piqués pour éradiquer la mouche en Provence',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Jamais ! Des méthodes préventives physiques simples et écologiques suffisent très bien à protéger votre récolte familiale.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Poser une protection physique préventive dès fin juin',
        prompt: 'Quelle barrière naturelle empêche les femelles de pondre sans nuire aux auxiliaires ?',
        caddieHint: 'Elle camoufle visuellement et physiquement les fruits d’un voile minéral blanc inoffensif.',
        options: [
          {
            id: 'pv-29-s2-a',
            label: 'Attendre octobre quand les olives tombent toutes au sol pour pulvériser un insecticide fort',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Beaucoup trop tard pour la récolte, très toxique pour les pollinisateurs et oiseaux, et risque majeur de résidus dans votre huile !',
          },
          {
            id: 'pv-29-s2-b',
            label: 'Pulvériser de l’argile blanche kaolin préventivement dès fin juin/juillet (+ pièges de suivi)',
            isCorrect: true,
            feedback:
              'Superbe jeu tactique ! L’argile kaolin recouvre les olives d’un fin film minéral blanc répulsif (qui réfléchit aussi la chaleur !), doublé de pièges alimentaires de suivi/capture massive.',
          },
          {
            id: 'pv-29-s2-c',
            label: 'Enduire chaque olive d’huile de vidange ou de graisse mécanique',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Hautement toxique et totalement interdit sur des cultures alimentaires !',
          },
          {
            id: 'pv-29-s2-d',
            label: 'Arroser les feuilles d’olivier chaque soir en pluie fine',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’humidité foliaire entretient au contraire les vols de mouche et déclenche la maladie de l’œil de paon.',
          },
        ],
      },
      {
        stepTitle: 'Étape 3 · Briser le cycle sanitaire d’une année sur l’autre',
        prompt: 'Que faites-vous des olives véreuses tombées au sol et de la date de récolte ?',
        caddieHint: 'Les pupes passent l’hiver au pied de l’arbre si on leur laisse le gîte !',
        options: [
          {
            id: 'pv-29-s3-a',
            label: 'Laisser les fruits véreux pourrir en paillage sous l’olivier tout l’hiver',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les larves s’y transforment en pupes qui donneront la première génération de mouches dès la fin du printemps suivant !',
          },
          {
            id: 'pv-29-s3-b',
            label: 'Laisser les olives jusqu’en janvier même si la pression automnale est très forte',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Plus la récolte traîne en automne humide, plus les générations successives de mouches détruisent la pulpe et acidifient l’huile.',
          },
          {
            id: 'pv-29-s3-c',
            label: 'Pulvériser du vinaigre blanc pur autour des racines chaque vendredi',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Le vinaigre pur brûle les radicelles de l’olivier et déséquilibre le sol sans piéger les mouches en hauteur.',
          },
          {
            id: 'pv-29-s3-d',
            label: 'Ramasser et évacuer les olives tombées, favoriser mésanges/auxiliaires et récolter plus tôt si besoin',
            isCorrect: true,
            feedback:
              'Eagle magistral en terre provençale ! Ce suivi sanitaire rigoureux (et la consultation des bulletins BSV) protège votre moulinée pour de nombreuses années.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Protéger ses oliviers contre la mouche de l’olive en Provence',
      protocol:
        '1) Dès fin juin / début juillet (avant que les olives ne soient réceptives), surveillez les vols (bulletins BSV locaux et pièges à phéromones ou bouteilles-pièges au phosphate diammonique). 2) Appliquez de l’argile blanche kaolin (dose fabricant, env. 30 à 50 g/L en fine pulvérisation matinale homogène, renouvelée après chaque grosse pluie d’orage) qui blanchit et protège les olives sans tuer la faune. 3) En fin d’été et automne, ramassez/détruisez (hors compost froid) les olives véreuses tombées, posez des nichoirs à mésanges et avancez légèrement la récolte en septembre-octobre si la pression monte.',
      precaution:
        'Le kaolin part très facilement au lavage avant le moulin ou la confiserie, et réduit en bonus les coups de soleil/stress thermique des olives. Ne pulvérisez jamais d’argile ni de produit pendant la floraison ni par vent fort (mistral).',
      redFlag:
        'Des piqûres précoces en juillet sur un été tempéré/humide peuvent provoquer plusieurs générations successives jusqu’à l’automne : un suivi régulier hebdomadaire des pièges et fruits est essentiel pour éviter de perdre la récolte.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-30',
    courseId: 'potager-verger-sud',
    par: 5,
    distanceMeters: 458,
    topicKey: 'oeil-de-paon-olivier',
    title: 'Œil de paon de l’olivier',
    categoryLabel: 'Oliviers · Taille & prévention',
    scenario:
      "Au printemps dans un petit vallon frais de l’Hérault, les feuilles basses et intérieures de votre olivier Salonenque se couvrent de taches rondes concentriques vert sombre, brunes puis cerclées de jaune avant de tomber en masse sur le sol.",
    steps: [
      {
        stepTitle: 'Étape 1 · Reconnaître la maladie caractéristique',
        prompt: 'Quel pathogène provoque ces taches rondes en cible sur la face supérieure des feuilles ?',
        caddieHint: 'Le motif en cercles concentriques évoque un célèbre oiseau de basse-cour ornementale.',
        options: [
          {
            id: 'pv-30-s1-a',
            label: 'La maladie de l’œil de paon (champignon Venturia oleaginea), favorisée par l’humidité',
            isCorrect: true,
            feedback:
              'Diagnostic parfait ! Ce champignon adore les feuilles confinées à l’ombre, la rosée persistante et les pluies douces de printemps/automne (plus fréquentes en vallon abrité du vent).',
          },
          {
            id: 'pv-30-s1-b',
            label: 'Une carence en sodium due à l’éloignement de la mer',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Aucun lien : l’olivier n’a pas besoin de sel ajouté et pousse très bien dans l’intérieur des terres.',
          },
          {
            id: 'pv-30-s1-c',
            label: 'Des piqûres de cigales en plein hiver',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les cigales ne chantent et ne pondent qu’en plein été sur de fins rameaux secs, jamais en formant des anneaux jaunes et bruns sur les feuilles.',
          },
          {
            id: 'pv-30-s1-d',
            label: 'La bactérie de quarantaine Xylella fastidiosa à brûler seul dans la nuit',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Ne confondez pas ! Xylella provoque un dessèchement brutal des pointes de rameaux et nécessite une déclaration officielle (SRAL), pas des ocelles rondes concentriques typiques de l’œil de paon.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Le geste cultural n° 1 en Provence',
        prompt: 'Quelle intervention majeure prive l’œil de paon de l’humidité stagnante dont il dépend ?',
        caddieHint: 'Le dicton provençal dit qu’un olivier doit être taillé pour qu’un petit oiseau puisse le traverser en volant !',
        options: [
          {
            id: 'pv-30-s2-a',
            label: 'Laisser le centre touffu et sombre pour garder la rosée toute la journée',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'C’est exactement le microclimat incubateur de l’œil de paon ! L’humidité bloquée à l’intérieur entraîne une défoliation sévère.',
          },
          {
            id: 'pv-30-s2-b',
            label: 'Tailler en gobelet pour aérer le centre et ramasser les feuilles tombées',
            isCorrect: true,
            feedback:
              'Coup de maître ! Ouvrir le cœur de l’olivier laisse entrer soleil et mistral pour sécher instantanément les feuilles après la pluie, et ôter les feuilles malades réduit l’inoculum.',
          },
          {
            id: 'pv-30-s2-c',
            label: 'Couper toutes les branches au ras du tronc en plein mois de juillet',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Une taille drastique en plein été brûle l’écorce nue et supprime plusieurs années de récolte. La taille d’entretien se fait en fin d’hiver/début de printemps (hors gel).',
          },
          {
            id: 'pv-30-s2-d',
            label: 'Arroser l’ensemble du feuillage par aspersion chaque matin',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’aspersion foliaire multiplie directement les germinations de spores et répand la maladie sur tout l’arbre.',
          },
        ],
      },
      {
        stepTitle: 'Étape 3 · Prévention douce aux périodes à risque',
        prompt: 'Comment complétez-vous la taille d’aération sur un olivier sensible sans polluer le sol ?',
        caddieHint: 'C’est avant les pluies douces d’automne et de fin d’hiver — jamais en floraison — qu’il faut prévenir.',
        options: [
          {
            id: 'pv-30-s3-a',
            label: 'Mettre trois fois la dose de cuivre chaque mois toute l’année, même sur les fleurs',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Le cuivre est phytotoxique à haute dose, stérilise la vie du sol et nuit à la nouaison et aux pollinisateurs pendant la floraison.',
          },
          {
            id: 'pv-30-s3-b',
            label: 'Nourrir massivement à l’engrais azoté pour produire des feuilles très denses et molles',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Trop d’azote crée un feuillage dense, ombragé et tendre qui favorise l’œil de paon et le gel hivernal.',
          },
          {
            id: 'pv-30-s3-c',
            label: 'Décoction de prêle (ou cuivre bio modéré si fort risque BSV) avant pluies d’automne/printemps hors fleur',
            isCorrect: true,
            feedback:
              'Parcours limpide ! Taille aérée, sobriété en azote, zéro aspersion et prévention ciblée aux fenêtres humides redonnent une ramure argentée splendide.',
          },
          {
            id: 'pv-30-s3-d',
            label: 'Peindre toutes les feuilles à la peinture blanche acrylique',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Absurde : étouffer les feuilles bloque totalement la photosynthèse et condamne la croissance et la fructification de l’olivier.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Maîtriser l’œil de paon (Venturia oleaginea) de l’olivier',
      protocol:
        '1) En fin d’hiver / début de printemps (hors gel), pratiquez une taille d’aération en gobelet qui ouvre le cœur de l’arbre, supprime les gourmands internes et évite l’entassement des branches basses. Désinfectez les outils entre arbres et évacuez les feuilles tombées très tachées. 2) Modérez l’azote et n’arrosez jamais le feuillage. 3) Sur les variétés sensibles (Lucques, Salonenque) ou en fond de vallon humide, appliquez en prévention avant les pluies d’automne et de fin d’hiver une décoction de prêle (10–20 %) ou, en cas de forte pression avérée (BSV), une pulvérisation modérée de bouillie bordelaise bio en respectant le plafond annuel de cuivre.',
      precaution:
        'Ne traitez jamais pendant la floraison de l’olivier (mai-juin). Les taches de l’œil de paon peuvent rester latentes plusieurs mois avant de jaunir : un simple test à la soude diluée existe chez les oléiculteurs, et en cas de doute face à un dessèchement brutal de rameaux sans taches rondes, référez-vous aux services régionaux de l’alimentation (SRAL) vis-à-vis de Xylella.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-31',
    courseId: 'potager-verger-sud',
    par: 5,
    distanceMeters: 504,
    topicKey: 'vigne-table-oidium-aeration',
    title: 'Vigne de table : oïdium et effeuillage',
    categoryLabel: 'Vigne · Taille estivale',
    scenario:
      "Fin juin sous votre pergola de Muscat de Hambourg près de Bandol, des taches gris-blanc poussiéreuses à légère odeur de champignon apparaissent sur les feuilles cachées et menacent les jeunes grappes confinées sous une jungle de sarments.",
    steps: [
      {
        stepTitle: 'Étape 1 · Poser le diagnostic avant le stade critique',
        prompt: 'Quelle maladie guette vos grappes et quel risque survient si elle n’est pas freinée ?',
        caddieHint: 'Poudre gris-blanc, odeur de moisi/champignon : les grains risquent de durcir puis d’éclater en montrant leurs pépins.',
        options: [
          {
            id: 'pv-31-s1-a',
            label: 'La pourriture noble qui rend le muscat immédiatement plus sucré',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La pourriture noble (Botrytis dans des conditions très particulières sur raisins mûrs) est tout autre chose : en juin sur grains verts, la poudre grise détruit totalement la grappe.',
          },
          {
            id: 'pv-31-s1-b',
            label: 'L’oïdium de la vigne qui durcit et fait éclater les grains avant maturité',
            isCorrect: true,
            feedback:
              'Exact ! Favorisé par la chaleur modérée (20–27 °C), l’ombre humide et l’entassement des feuilles, l’oïdium empêche la peau de grandir et fait fendre les baies.',
          },
          {
            id: 'pv-31-s1-c',
            label: 'Le phylloxéra des feuilles qui ne réclame aucun soin',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Le phylloxéra gallicole produit de petites galles en verrues sous les feuilles (rares sur vignes européennes greffées), pas un feutrage gris-blanc poussiéreux.',
          },
          {
            id: 'pv-31-s1-d',
            label: 'Une brûlure due au vent sec : arroser les grappes chaque midi à l’eau fraîche',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Mouiller les grappes en pleine journée favorise à la fois le mildiou, l’oïdium et les coups de soleil sur les baies.',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Réussir la taille d’aération estivale sans brûler les grappes',
        prompt: 'Comment réalisez-vous l’effeuillage raisonné des grappes en plein été méditerranéen ?',
        caddieHint: 'Le soleil doux du matin assainit… mais le soleil brûlant de 15 h–17 h grille la peau des raisins !',
        options: [
          {
            id: 'pv-31-s2-a',
            label: 'Arracher 100 % des feuilles de la treille côté sud-ouest pour rôtir les grappes',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Sous le soleil du Var, des grappes brutalement exposées côté sud-ouest attrapent un coup de soleil (échaudage) qui sèche les grains en une après-midi !',
          },
          {
            id: 'pv-31-s2-b',
            label: 'Dégager modérément quelques feuilles côté est/nord-est et tailler les entre-cœurs inutiles',
            isCorrect: true,
            feedback:
              'Geste de vigneron ! L’effeuillage doux côté soleil levant assèche vite la rosée et aère les grappes, tandis que le léger voile foliaire côté sud-ouest protège le muscat de la canicule.',
          },
          {
            id: 'pv-31-s2-c',
            label: 'Ne toucher à rien et ligaturer tous les sarments en un seul gros paquet serré',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Enfermer les grappes dans un paquet sombre et moite provoque une explosion garantie de l’oïdium et du botrytis.',
          },
          {
            id: 'pv-31-s2-d',
            label: 'Apporter deux doses d’engrais azoté pour relancer des pousses encore plus denses',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Plus de feuillage jeune et tendre aggrave l’ombrage et alimente directement la croissance de l’oïdium.',
          },
        ],
      },
      {
        stepTitle: 'Étape 3 · Choisir le traitement doux sans brûlure thermique',
        prompt: 'Quelle protection naturelle complète l’aération en restant sûre sous la chaleur du Sud ?',
        caddieHint: 'Attention à un seuil de température célèbre pour le soufre : au-delà, il brûle tout !',
        options: [
          {
            id: 'pv-31-s3-a',
            label: 'Poudrer du soufre à 14 h en plein cagnard à 32 °C',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Brûlure grave garantie ! Au-dessus de 28 °C, le soufre devient très phytotoxique et grille grappes et feuilles de vigne.',
          },
          {
            id: 'pv-31-s3-b',
            label: 'Pulvériser de l’huile d’olive pure sur chaque grain vert',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'L’huile pure bloque la respiration des grains, fixe la poussière et provoque des brûlures solaires sévères.',
          },
          {
            id: 'pv-31-s3-c',
            label: 'Décoction de prêle ou soufre mouillable bio appliqué le matin/soir impérativement sous 28 °C',
            isCorrect: true,
            feedback:
              'Eagle superbe ! Cette protection douce et raisonnée, combinée à la taille d’aération estivale et au respect du délai avant récolte, offre un muscat sain et parfumé.',
          },
          {
            id: 'pv-31-s3-d',
            label: 'Bouillie bordelaise surdosée trois fois par semaine contre l’oïdium',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le cuivre cible le mildiou, pas l’oïdium, et surcharger la vigne en cuivre pollue durablement le sol sous la treille.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Prévenir l’oïdium de la vigne de table par l’aération et le bon timing',
      protocol:
        '1) En fin de printemps/juin, supprimez les entre-cœurs superflus et attachez les rameaux espacés pour faire circuler l’air. 2) Effectuez un effeuillage léger côté soleil levant (est/nord-est) autour des grappes, en conservant un léger ombrage côté sud-ouest contre les coups de soleil. 3) En prévention (avant floraison puis nouaison/fermeture de la grappe), appliquez une décoction de prêle (10–20 %) ou du soufre mouillable bio (dose notice), tôt le matin ou le soir par temps calme sans pluie.',
      precaution:
        'Respectez absolument la limite thermique du soufre : pas d’application au-dessus de 28 °C (risque de brûlure sévère sur feuilles et baies) et respectez le délai avant récolte (DAR) indiqué sur le produit avant de déguster le raisin. Évitez l’excès d’azote et l’arrosage sur le feuillage.',
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'pv-32',
    courseId: 'potager-verger-sud',
    par: 5,
    distanceMeters: 520,
    topicKey: 'arrosage-econome-mistral-secheresse',
    title: 'Potager ultra-économe sous mistral et sécheresse',
    categoryLabel: 'Résilience · Eau & sol',
    scenario:
      "Votre potager en pente douce près de Manosque repose sur un sol argilo-calcaire battant et caillouteux, balayé par le mistral et soumis à des restrictions d’eau estivales. L’an dernier, l’arrosage quotidien de surface a ruisselé sans pénétrer et les légumes ont souffert dès juillet.",
    steps: [
      {
        stepTitle: 'Étape 1 · Diagnostiquer pourquoi l’eau ruisselle et s’évapore',
        prompt: 'Pourquoi un arrosage court et quotidien en surface est-il le pire gaspillage dans ce terrain ?',
        caddieHint: 'Vent sec + sol nu argilo-calcaire = une croûte imperméable et des racines paresseuses en surface.',
        options: [
          {
            id: 'pv-32-s1-a',
            label: 'La croûte sèche fait ruisseler l’eau, le mistral l’évapore et les racines restent superficielles',
            isCorrect: true,
            feedback:
              'Très belle lecture de terrain ! Un sol argilo-calcaire nu croûte rapidement : les micro-arrosages mouillent juste 2 cm aussitôt séchés par le vent et affament les racines profondes.',
          },
          {
            id: 'pv-32-s1-b',
            label: 'Un sol caillouteux empêche définitivement toute plante de pousser sans béton',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Les cailloux protègent même souvent la fraîcheur en profondeur et aident au drainage hivernal : avec de l’humus et un bon paillage, ces sols deviennent très fertiles !',
          },
          {
            id: 'pv-32-s1-c',
            label: 'Le mistral apporte trop d’humidité et empêche l’eau de descendre',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'C’est tout l’opposé : le mistral est un vent sec qui décuple l’évapotranspiration des feuilles et assèche le sol à vue d’œil.',
          },
          {
            id: 'pv-32-s1-d',
            label: 'Il suffit de mettre un canon d’arrosage tournant à 14 h pour saturer l’air',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'En plus d’être interdit par les restrictions estivales, l’arrosage aérien par vent à 14 h gaspille plus de la moitié de l’eau et favorise les maladies !',
          },
        ],
      },
      {
        stepTitle: 'Étape 2 · Distribuer l’eau directement aux racines',
        prompt: 'Quel dispositif et quel geste divisent réellement votre consommation d’eau par deux ?',
        caddieHint: 'Apport lent souterrain ou micro-localisé, croûte cassée avant paillage, et horaires frais.',
        options: [
          {
            id: 'pv-32-s2-a',
            label: 'Arrosage au tuyau large sur l’ensemble des allées tous les midis',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Arroser les allées nourrit les adventices et perd des centaines de litres par évaporation.',
          },
          {
            id: 'pv-32-s2-b',
            label: 'Binage initial puis oyas enterrées ou goutte-à-goutte sous paillage, par apports espacés à la fraîche',
            isCorrect: true,
            feedback:
              'Superbe coup d’approche ! Les oyas (jarres micro-poreuses) délivrent l’eau par succion juste selon le besoin racinaire, et le goutte-à-goutte sous paillage supprime ruissellement et évaporation.',
          },
          {
            id: 'pv-32-s2-c',
            label: 'Enterrer des bouteilles fermées hermétiquement sans aucun trou',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Sans micro-porosité ni ouverture contrôlée, l’eau reste enfermée et n’hydrate absolument pas les légumes voisins.',
          },
          {
            id: 'pv-32-s2-d',
            label: 'Déverser 100 L d’un coup en haut de la pente pour espérer qu’ils descendent',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un gros torrent sur une pente argilo-calcaire croûtée ravine la terre fertile sans imbiber profondément les planches.',
          },
        ],
      },
      {
        stepTitle: 'Étape 3 · Bâtir une réserve en eau durable pour les étés futurs',
        prompt: 'Comment transformez-vous votre sol et votre parcelle sur plusieurs années ?',
        caddieHint: 'Pensez éponge humique, couverture anti-mistral, brise-vent vivant et choix variétal sobre.',
        options: [
          {
            id: 'pv-32-s3-a',
            label: 'Labourage profond chaque automne puis laisser la terre nue tout l’hiver et tout l’été',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’érosion hivernale, le soleil d’été et la perte d’humus aggravent le tassement : la capacité de rétention d’eau s’effondre année après année.',
          },
          {
            id: 'pv-32-s3-b',
            label: 'Remplacer la terre par 40 cm de gravier décoratif blanc et supprimer tout compost',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Sans matière organique (humus), un sol perd son effet éponge et les légumes exigeants ne peuvent plus retenir l’eau ni les minéraux.',
          },
          {
            id: 'pv-32-s3-c',
            label: 'Bâche étanche totale et mur en béton plein bloquant totalement la brise',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un mur plein provoque des tourbillons violents juste derrière lui (effet de déventement) ! Seule une haie brise-vent perméable casse proprement le mistral.',
          },
          {
            id: 'pv-32-s3-d',
            label: 'Compost/humus en surface chaque automne, paillage permanent lesté, haie brise-vent et variétés rustiques',
            isCorrect: true,
            feedback:
              'Trou-en-un sur le 18 ! L’humus agit comme une éponge géante (chaque % de matière organique retient bien plus d’eau), la haie filtre le mistral et les variétés méditerranéennes prospèrent sobrement.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Construire un potager ultra-économe sous mistral et sécheresse',
      protocol:
        '1) Travaillez la pente en courbes de niveau (légers ados ou cuvettes) pour stopper le ruissellement. 2) Cassez la croûte superficielle par un binage puis installez un goutte-à-goutte enterré ou des oyas (jarres en terre cuite micro-poreuse remplies régulièrement) sous 8–10 cm de paillage clair lesté (branches, galets). 3) Chaque automne, étalez 2 à 4 cm de compost bien mûr en surface (sans labour profond) + engrais vert d’hiver (vesce, avoine, phacélie) pour construire un sol éponge riche en humus. 4) Plantez une haie brise-vent perméable (laurier-tin, amélanchier, romarin, éléagnus) face au mistral et privilégiez les variétés rustiques (tomates peu exigeantes, pois chiche, courges de Provence, blettes, piments).',
      precaution:
        'Récupérez un maximum d’eau de pluie (cuves ombragées et moustiquaires contre les larves de moustiques tigres). Avant l’hiver, pensez à vider et protéger vos oyas en terre cuite exposées aux fortes gelées afin qu’elles ne se fissurent pas.',
      approaches: ['Jardin naturel'],
    },
  },
];
