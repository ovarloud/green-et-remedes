import type { GolfCase } from '../../types/game';

export const HERBORISTE_AROMA_CASES: GolfCase[] = [
  // =========================================================================
  // PAR 3 (8 cas : ha-01 à ha-08) — 1 étape, 115–175 m
  // =========================================================================
  {
    id: 'ha-01',
    courseId: 'herboriste-aroma',
    par: 3,
    distanceMeters: 128,
    topicKey: 'infusion-vs-decoction',
    title: 'Infusion ou décoction ?',
    categoryLabel: 'Galénique & Tisanes',
    scenario:
      "Vous préparez une tisane maison avec de fines fleurs de camomille romaine et des racines séchées de bardane. Votre amie vous propose de tout jeter ensemble dans une casserole d'eau bouillante pendant 15 minutes.",
    steps: [
      {
        stepTitle: 'Choisir la bonne extraction',
        prompt:
          "Quelle méthode respecte le mieux les actifs de chaque partie de plante ?",
        caddieHint:
          "Imaginez la texture : une fleur fragile libère vite son arôme, tandis qu'une racine dense demande du temps et de la chaleur douce.",
        options: [
          {
            id: 'ha-01-s1-a',
            label:
              "Faire bouillir les fleurs et les racines ensemble à gros bouillons pendant 15 minutes à découvert.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "À gros bouillons et à découvert, les huiles aromatiques des fleurs s'évaporent totalement et l'extraction devient trop amère.",
          },
          {
            id: 'ha-01-s1-b',
            label:
              "Décocter les racines (départ eau froide, frémissement doux 10 min à couvert), puis verser hors du feu sur les fleurs pour infuser 5 à 8 min à couvert.",
            isCorrect: true,
            feedback:
              "Coup parfait ! Vous adaptez la chaleur à la dureté du tissu végétal et préservez les composés volatils en couvrant la tasse.",
          },
          {
            id: 'ha-01-s1-c',
            label:
              "Verser simplement de l'eau tiède à 50 °C sur l'ensemble et filtrer au bout de 3 minutes.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Une eau à 50 °C pendant 3 minutes ne suffit absolument pas à extraire les principes actifs hydrosolubles des racines dures.",
          },
          {
            id: 'ha-01-s1-d',
            label:
              "Faire une décoction des fleurs 10 minutes puis ajouter les racines crues à la fin hors du feu.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "C'est exactement l'inverse : on détruit les molécules délicates des fleurs tout en laissant les racines presque intactes.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Infusion, décoction et macération à froid',
      protocol:
        "Infusion (fleurs, feuilles, sommités fleuries) : eau frémissante 85–95 °C versée sur la plante, couvert 5 à 10 min. Décoction (racines, écorces, rhizomes durs, graines ligneuses) : départ à l'eau froide, porter à léger frémissement à couvert 10 à 15 min, puis laisser infuser hors feu 5 min avant de filtrer.",
      precaution:
        "Toujours couvrir le récipient pour retenir les composés volatils aromatiques. Utiliser des plantes séchées correctement conservées à l'abri de la lumière et de l'humidité (1 an en moyenne), en évitant l'eau bouillante prolongée sur les plantes riches en mucilages ou en tanins amers.",
      redFlag:
        "En cas de symptômes persistants au-delà de quelques jours, de réaction allergique (urticaire, démangeaisons, gêne respiratoire) ou de traitement médicamenteux chronique, demander l'avis d'un médecin ou d'un pharmacien avant toute cure régulière.",
      approaches: ['Phytothérapie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-02',
    courseId: 'herboriste-aroma',
    par: 3,
    distanceMeters: 122,
    topicKey: 'hydrolat-bleuet-yeux',
    title: 'Paupières fatiguées après le vent',
    categoryLabel: 'Hydrolats & Yeux',
    scenario:
      "Après un après-midi de lecture en terrasse sous le soleil provençal, vos paupières tirent et sont légèrement gonflées. Dans votre armoire se trouvent un hydrolat de bleuet bio ouvert il y a 2 mois conservé au réfrigérateur et une huile essentielle de lavande vraie.",
    steps: [
      {
        stepTitle: 'Sécuriser le soin du contour des yeux',
        prompt:
          "Quel geste apaisant est sans danger pour vos paupières fatiguées ?",
        caddieHint:
          "Autour des yeux, la muqueuse et la cornée exigent la plus grande douceur : la règle absolue écarte tout concentré aromatique.",
        options: [
          {
            id: 'ha-02-s1-a',
            label:
              "Déposer 1 goutte d'huile essentielle de lavande vraie sur une compresse humide et la poser sur les paupières.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Danger majeur ! Aucune huile essentielle ne doit approcher des yeux : même à travers une compresse, les vapeurs ou le contact provoquent une brûlure oculaire intense.",
          },
          {
            id: 'ha-02-s1-b',
            label:
              "Diluer dans un verre d'eau minérale 2 gouttes d'huile essentielle de camomille en compresse oculaire.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Les huiles essentielles ne se dissolvent pas dans l'eau : elles restent concentrées en surface et risquent d'irriter gravement la cornée.",
          },
          {
            id: 'ha-02-s1-c',
            label:
              "Imbiber deux compresses stériles d'hydrolat de bleuet bio frais (sans conservateur ni alcool) et les poser 5 à 10 minutes sur les paupières fermées.",
            isCorrect: true,
            feedback:
              "Excellent choix tout en sécurité ! L'hydrolat de bleuet bio conservé au frais décongestionne et apaise délicatement sans agresser l'œil.",
          },
          {
            id: 'ha-02-s1-d',
            label:
              "Récupérer le fond d'une ancienne bouteille d'eau florale parfumée conservée sur le rebord de la fenêtre de la salle de bain.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Un hydrolat sans conservateur laissé à la chaleur et à la lumière s'altère vite et peut héberger des bactéries dangereuses pour la zone oculaire.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Hydrolat de bleuet (Centaurea cyanus)',
      protocol:
        "Choisir un hydrolat de qualité alimentaire/cosmétique bio, sans alcool ni parfum ajouté, conservé au réfrigérateur. Imbiber deux compresses stériles non tissées, essorer légèrement et laisser poser 5 à 10 minutes sur les paupières fermées, une à deux fois par jour.",
      precaution:
        "Règle d'or absolue : jamais d'huile essentielle dans les yeux ni sur les paupières. Vérifier l'odeur, la limpidité et la date d'ouverture (3 à 6 mois maximum au frais). Ne pas instiller directement dans l'œil comme un collyre stérile.",
      redFlag:
        "Consulter rapidement un médecin ou un ophtalmologue en cas de douleur oculaire, œil très rouge, écoulement jaune/purulent, baisse de vision, sensibilité vive à la lumière ou sensation de corps étranger.",
      approaches: ['Phytothérapie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-03',
    courseId: 'herboriste-aroma',
    par: 3,
    distanceMeters: 134,
    topicKey: 'hydrolat-rose-damas-peau',
    title: 'Tiraillements après le mistral',
    categoryLabel: 'Hydrolats & Peau',
    scenario:
      "Le mistral a soufflé toute la journée pendant votre balade sur les collines. Ce soir, la peau de vos joues est rouge, sensible et tiraille légèrement au contact de l'air sec de la maison.",
    steps: [
      {
        stepTitle: 'Réhydrater sans agresser',
        prompt:
          "Comment apaiser efficacement une peau réactive après le vent ?",
        caddieHint:
          "L'eau florale apaise immédiatement, mais si on la laisse s'évaporer seule sur une peau sèche, le tiraillement revient.",
        options: [
          {
            id: 'ha-03-s1-a',
            label:
              "Vaporiser de l'hydrolat de rose de Damas bio puis appliquer aussitôt 2 gouttes d'huile végétale douce (jojoba ou calendula) sur peau encore humide.",
            isCorrect: true,
            feedback:
              "Très juste ! L'hydrolat calme et rafraîchit, tandis que le corps gras émulsionne légèrement en surface pour limiter l'évaporation.",
          },
          {
            id: 'ha-03-s1-b',
            label:
              "Faire un gommage mécanique énergique au sel fin pour enlever les rougeurs et stimuler la circulation.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Une peau fragilisée par le vent présente des micro-altérations de la barrière cutanée : un gommage aggrave nettement l'inflammation.",
          },
          {
            id: 'ha-03-s1-c',
            label:
              "Appliquer une lotion tonique classique contenant de l'alcool pour désinfecter et refroidir les joues.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "L'alcool dissout le film hydrolipidique protecteur, pique fortement et accentue durablement la déshydratation et les rougeurs.",
          },
          {
            id: 'ha-03-s1-d',
            label:
              "Vaporiser dix fois d'affilée de l'eau du robinet très calcaire et laisser sécher à l'air libre sans rien ajouter.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "L'évaporation de l'eau calcaire entraîne avec elle l'hydratation superficielle et renforce souvent la sensation de peau qui tire.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Hydrolat de rose de Damas (Rosa × damascena)',
      protocol:
        "Vaporiser ou tamponner avec un coton doux de l'hydrolat de rose de Damas pur et sans alcool sur visage propre. Sans laisser sécher complètement, masser délicatement 2 gouttes d'huile végétale neutre et apaisante (calendula, jojoba, amande douce hors allergie aux fruits à coque) pour sceller l'hydratation.",
      precaution:
        "Privilégier un flacon en verre teinté ou bleu, conservé à l'abri de la chaleur (idéalement au frais après ouverture) et consommé dans les 6 mois. Tester toujours un produit neuf sur une petite zone chez les peaux atopiques.",
      redFlag:
        "Demander un avis médical ou dermatologique en cas d'œdème du visage ou des lèvres, de cloques, de plaques très prurigineuses qui s'étendent ou de rougeurs persistantes évoquant une rosacée ou une allergie.",
      approaches: ['Phytothérapie', 'Gestes doux', 'Hygiène de vie'],
    },
  },
  {
    id: 'ha-04',
    courseId: 'herboriste-aroma',
    par: 3,
    distanceMeters: 142,
    topicKey: 'macerat-calendula-peau',
    title: 'Mains abîmées par la terre sèche',
    categoryLabel: 'Macérâts Huileux',
    scenario:
      "Après un rempotage sans gants dans la terre sèche, le dos de vos mains est sec, rêche et légèrement irrité, mais sans coupure ni saignement.",
    steps: [
      {
        stepTitle: 'Nourrir et réparer la barrière cutanée',
        prompt:
          "Quel macérât huileux convient le mieux en première intention sur cette irritation bénigne ?",
        caddieHint:
          "Pensez à la fleur orange solaire réputée en herboristerie pour les peaux sèches, gerçures et petites rougeurs superficielles.",
        options: [
          {
            id: 'ha-04-s1-a',
            label:
              "Du jus de citron frais pur pour assainir la peau après le contact avec le terreau.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "L'acidité du citron pique vivement les fissures cutanées et provoque une photosensibilisation en cas d'exposition au soleil.",
          },
          {
            id: 'ha-04-s1-b',
            label:
              "Un macérât huileux de calendula (souci officinal) appliqué pur sur mains propres et sèches, matin et soir.",
            isCorrect: true,
            feedback:
              "Parfait ! Riche en composés apaisants et émollients, le macérât de calendula s'utilise pur sans dilution et soutient la réparation cutanée.",
          },
          {
            id: 'ha-04-s1-c',
            label:
              "De l'huile essentielle de cannelle de Ceylan pure pour réchauffer et stimuler la peau.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Extrêmement dermocaustique ! L'huile essentielle de cannelle provoque des brûlures chimiques sévères sur la peau.",
          },
          {
            id: 'ha-04-s1-d',
            label:
              "Rien d'autre qu'un lavage intensif à l'eau très chaude et au liquide vaisselle trois fois par jour.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Les tensioactifs dégraissants du liquide vaisselle et l'eau chaude aggravent la sécheresse et fragilisent la barrière cutanée.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Macérât huileux de calendula (Calendula officinalis)',
      protocol:
        "Après un lavage doux à l'eau tiède et un séchage par tamponnement, appliquer quelques gouttes de macérât huileux de calendula pur en massage léger sur les zones sèches ou irritées (mains, coudes, lèvres gercées), 2 fois par jour.",
      precaution:
        "Le macérât huileux de souci n'est pas une huile essentielle : il s'utilise pur, y compris sur les peaux fragiles. Prudence uniquement en cas d'allergie connue aux plantes de la famille des Astéracées (marguerite, camomille, arnica).",
      redFlag:
        "Consulter un médecin si les lésions saignent, suintent, s'accompagnent de fièvre, de chaleur marquée ou de pus, ou si un eczéma fissuraire ne s'améliore pas après quelques jours.",
      approaches: ['Phytothérapie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-05',
    courseId: 'herboriste-aroma',
    par: 3,
    distanceMeters: 148,
    topicKey: 'macerat-arnica-securite',
    title: 'La règle stricte de l’arnica',
    categoryLabel: 'Macérâts & Sécurité',
    scenario:
      "En déplaçant une jardinière en terre cuite, vous vous cognez le tibia contre la pierre : vous avez à la fois un léger bleu et une écorchure superficielle qui suinte un peu. Quelqu'un vous tend un flacon de macérât huileux d'arnica.",
    steps: [
      {
        stepTitle: 'Vérifier l’intégrité cutanée',
        prompt:
          "Quelle est la seule utilisation sûre du macérât d'arnica dans cette situation ?",
        caddieHint:
          "Observez bien la peau : le macérât d'arnica est précieux contre les chocs, mais il obéit à une limite impérative.",
        options: [
          {
            id: 'ha-05-s1-a',
            label:
              "En verser généreusement à l'intérieur de l'écorchure pour calmer la douleur plus vite.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Contre-indiqué ! L'arnica ne s'applique jamais sur une plaie ouverte ou qui suinte : ses lactones peuvent irriter fortement et provoquer une réaction toxique ou allergique.",
          },
          {
            id: 'ha-05-s1-b',
            label:
              "En avaler une demi-cuillère à café avec un peu de miel pour agir de l'intérieur sur l'hématome.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Très dangereux ! Le macérât ou la teinture d'arnica (hors préparations homéopathiques ultra-diluées) est toxique par voie interne (troubles digestifs et cardiaques).",
          },
          {
            id: 'ha-05-s1-c',
            label:
              "L'appliquer sur les lèvres ou le contour des yeux pour éviter tout choc réflexe.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "L'arnica est réservé à la peau intacte, à l'écart des muqueuses et du contour oculaire.",
          },
          {
            id: 'ha-05-s1-d',
            label:
              "Nettoyer d'abord l'écorchure à l'eau et au savon doux, puis appliquer éventuellement le macérât d'arnica uniquement sur la peau intacte tout autour.",
            isCorrect: true,
            feedback:
              "Exactement ! Peau ouverte = nettoyage simple et protection propre ; macérât d'arnica = strictement sur peau saine et intacte, en externe.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Macérât huileux d’arnica (Arnica montana)',
      protocol:
        "Sur un coup ou une courbature à peau parfaitement intacte : appliquer une petite quantité de macérât huileux d'arnica en massage doux 2 à 3 fois par jour, après refroidissement initial (froid enveloppé d'un linge, 10–15 min). En cas d'écorchure associée, laver à l'eau et au savon doux, protéger la plaie et contourner largement la lésion.",
      precaution:
        "Usage externe exclusivement, jamais sur plaie ouverte, écorchure, muqueuse ou contour des yeux. Ne jamais ingérer. Risque d'allergie croisée avec les Astéracées (marguerite, souci, ambroisie). Vérifier le vaccin tétanos en cas de plaie souillée par la terre.",
      redFlag:
        "Consulter un médecin en cas d'hématome très volumineux/douloureux, d'impossibilité de poser le pied, de plaie profonde, de signe d'infection (rougeur qui s'étend, chaleur, pus, fièvre) ou d'ingestion accidentelle (appeler le 15 ou le centre antipoison).",
      approaches: ['Phytothérapie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-06',
    courseId: 'herboriste-aroma',
    par: 3,
    distanceMeters: 155,
    topicKey: 'tisane-fenouil-digestion',
    title: 'Ballonnements après un dîner riche',
    categoryLabel: 'Phytothérapie Digestive',
    scenario:
      "Après un repas de famille convivial un peu copieux, vous ressentez une lourdeur abdominale et des ballonnements. Vous avez un bocal de graines (fruits) de fenouil doux sec dans la cuisine.",
    steps: [
      {
        stepTitle: 'Libérer les arômes carminatifs',
        prompt:
          "Comment préparer au mieux votre tisane de fenouil pour qu'elle soit efficace ?",
        caddieHint:
          "Les composés apaisants de la graine se cachent à l'intérieur d'une petite coque aromatique qu'il faut juste réveiller avant l'infusion.",
        options: [
          {
            id: 'ha-06-s1-a',
            label:
              "Écraser légèrement 1 cuillère à café de graines au mortier juste avant de verser l'eau frémissante, puis infuser 10 minutes à couvert.",
            isCorrect: true,
            feedback:
              "Bravo ! Le concassage minute libère l'essence aromatique de la graine juste avant l'infusion, maximisant son effet carminatif et antispasmodique.",
          },
          {
            id: 'ha-06-s1-b',
            label:
              "Mixer tout le bocal en poudre fine pour l'année et le laisser ouvert près de la gazinière.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Broyées à l'avance et exposées à l'air et à la chaleur, les graines perdent rapidement leurs huiles volatiles et s'oxydent.",
          },
          {
            id: 'ha-06-s1-c',
            label:
              "Laisser simplement tremper 3 graines entières dans de l'eau froide pendant 5 minutes.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "En eau froide et sans être concassées, 3 graines ne libèrent pratiquement aucun actif digestif.",
          },
          {
            id: 'ha-06-s1-d',
            label:
              "Remplacer la tisane par 6 gouttes d'huile essentielle de fenouil pur dans un verre d'eau chaude.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Non soluble dans l'eau et trop concentrée : l'HE de fenouil contient des composés potentiellement neurotoxiques/œstrogénomimétiques à éviter en automédication interne.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Tisane de fenouil doux (Foeniculum vulgare)',
      protocol:
        "Juste avant préparation, écraser grossièrement 1 cuillère à café (environ 2 à 3 g) de fruits/graines de fenouil bio au mortier ou avec le dos d'une cuillère. Verser 250 mL d'eau frémissante, couvrir 10 minutes, filtrer et boire lentement tiède après le repas.",
      precaution:
        "Les graines de fenouil contiennent des traces naturelles d'estragol : réserver à un usage ponctuel chez l'adulte (éviter les cures prolongées ou fortes doses chez la femme enceinte, les jeunes enfants de moins de 4 ans et en cas d'antécédents de cancer hormono-dépendant).",
      redFlag:
        "Consulter un médecin en cas de douleur abdominale intense ou localisée, fièvre, vomissements répétés, arrêt des gaz ou des selles, sang dans les selles ou amaigrissement inexpliqué.",
      approaches: ['Phytothérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'ha-07',
    courseId: 'herboriste-aroma',
    par: 3,
    distanceMeters: 118,
    topicKey: 'tisane-verveine-odorante-soir',
    title: 'Douceur du soir au jardin',
    categoryLabel: 'Phytothérapie & Sommeil',
    scenario:
      "Votre voisin vous apporte un bouquet frais de verveine odorante du jardin pour préparer une infusion relaxante avant la lecture du soir.",
    steps: [
      {
        stepTitle: 'Préserver la note citronnée apaisante',
        prompt:
          "Quelle préparation offre une infusion parfumée, digeste et réellement apaisante ?",
        caddieHint:
          "Les feuilles fraîches citronnées détestent les longs bouillons ; elles aiment un léger froissage et un repos couvert.",
        options: [
          {
            id: 'ha-07-s1-a',
            label:
              "Faire bouillir les tiges et feuilles 20 minutes dans une casserole ouverte jusqu'à ce que l'eau devienne marron.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Une longue ébullition fait disparaître le parfum citronné (citral, limonène) et développe une amertume désagréable.",
          },
          {
            id: 'ha-07-s1-b',
            label:
              "Remplacer les feuilles par un grand bol de thé vert bien infusé à 22 heures pour « drainer » avant de dormir.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Le thé vert contient de la théine (caféine), qui retarde l'endormissement et fragmente le sommeil nocturne.",
          },
          {
            id: 'ha-07-s1-c',
            label:
              "Rincer et froisser légèrement 4 à 6 feuilles fraîches, verser une eau à 85–90 °C dans une petite tasse, couvrir 5 à 7 minutes et boire tiède 1 heure avant le coucher.",
            isCorrect: true,
            feedback:
              "Un beau birdie de sérénité ! Ce rituel préserve les arômes apaisants et limite le risque de réveil urinaire nocturne grâce à la petite tasse prise un peu plus tôt.",
          },
          {
            id: 'ha-07-s1-d',
            label:
              "Boire un litre complet d'infusion très sucrée juste en se glissant sous la couette.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Un grand volume juste au coucher favorise les réveils nocturnes pour uriner, et le sucre avant de dormir perturbe la stabilité glycémique.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Verveine odorante (Aloysia citrodora)',
      protocol:
        "Rincer 4 à 6 feuilles fraîches (ou 1 bonne pincée de feuilles entières séchées), froisser légèrement entre les doigts, verser 150 à 200 mL d'eau frémissante (85–90 °C), couvrir 5 à 7 min, filtrer et déguster nature 1 heure avant le coucher.",
      precaution:
        "Ne pas confondre la verveine odorante (citronnée, aromatique, douce) avec la verveine officinale (sauvage, amère, Verbena officinalis). Prudence si le jardin a été traité chimiquement : n'utiliser que des feuilles non traitées.",
      redFlag:
        "Consulter un médecin en cas d'insomnie chronique (plus de 3 semaines), de ronflements sévères avec pauses respiratoires, d'endormissements brutaux en journée ou d'épuisement associé à une tristesse persistante.",
      approaches: ['Phytothérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'ha-08',
    courseId: 'herboriste-aroma',
    par: 3,
    distanceMeters: 166,
    topicKey: 'gingembre-frais-infusion',
    title: 'Tonus matinal & digestion lente',
    categoryLabel: 'Racines & Tonus',
    scenario:
      "Un matin frais d'automne, vous vous sentez un peu lent au réveil avec une digestion paresseuse de la veille. Vous achetez un rhizome de gingembre frais bien ferme sur le marché.",
    steps: [
      {
        stepTitle: 'Infuser le rhizome frais avec justesse',
        prompt:
          "Quelle préparation met au mieux en valeur le gingembre frais sans irriter l'estomac ?",
        caddieHint:
          "Plus la tranche est fine, plus l'infusion reste douce et aromatique, sans besoin de faire bouillir longtemps.",
        options: [
          {
            id: 'ha-08-s1-a',
            label:
              "Croquer d'un seul coup un morceau de gingembre cru de 5 cm à jeun avec un grand verre d'eau glacée.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "À jeun et très concentré, le gingembre cru pique fortement les muqueuses et peut déclencher brûlures gastriques et crampes.",
          },
          {
            id: 'ha-08-s1-b',
            label:
              "Trancher finement ou râper 1 à 2 cm de gingembre frais, infuser à couvert 8 à 10 minutes dans une eau frémissante et filtrer avant de boire tiède.",
            isCorrect: true,
            feedback:
              "Dosage et technique impeccables ! Vous libérez les gingérols réchauffants et digestifs tout en respectant le confort de votre estomac.",
          },
          {
            id: 'ha-08-s1-c',
            label:
              "Plonger le rhizome entier non pelé ni coupé dans de l'eau tiède pendant 2 minutes.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Entier et brièvement immergé, le rhizome ne libère presque pas ses actifs aromatiques dans la tasse.",
          },
          {
            id: 'ha-08-s1-d',
            label:
              "Consommer trois tasses très concentrées le soir tard juste avant d'aller se coucher.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Le gingembre est légèrement tonique et réchauffant : à forte dose le soir, il peut retarder l'endormissement ou irriter un estomac sensible.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Infusion de gingembre frais (Zingiber officinale)',
      protocol:
        "Rincer et éplucher 1 à 2 cm de rhizome frais (bio de préférence), couper en fines lamelles ou râper grossièrement. Verser 250 mL d'eau frémissante, couvrir 8 à 10 min, filtrer. Option douce : ajouter un filet de citron frais dans la tasse tiède (jamais bouillante pour préserver la vitamine C).",
      precaution:
        "Modérer ou éviter à jeun en cas de reflux gastro-œsophagien, gastrite ou ulcère actif. Demander un avis médical/pharmaceutique en cas de calculs biliaires ou de prise d'anticoagulants / antiagrégants plaquettaires à forte dose régulière.",
      redFlag:
        "Consulter un médecin en cas de douleur épigastrique vive, brûlures récurrentes, vomissements, nausées persistantes ou fatigue importante inexpliquée.",
      approaches: ['Phytothérapie', 'Hygiène de vie'],
    },
  },

  // =========================================================================
  // PAR 4 (16 cas : ha-09 à ha-24) — 2 étapes, 310–395 m
  // =========================================================================
  {
    id: 'ha-09',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 322,
    topicKey: 'lavande-vraie-vs-aspic',
    title: 'Petite brûlure de plat à gratin',
    categoryLabel: 'Lavandes & Premiers Gestes',
    scenario:
      "En sortant une tarte du four, le bord du plat frôle votre avant-bras : une petite rougeur douloureuse de la taille d'une pièce d'un euro apparaît, sans cloque ni arrachement de peau. Vous avez de la lavande vraie et de la lavande aspic.",
    steps: [
      {
        stepTitle: 'Premier réflexe & choix botanique',
        prompt:
          "Que faites-vous en toute priorité et quelle espèce choisissez-vous ?",
        caddieHint:
          "Avant tout flacon, le premier soin d'une brûlure vient du robinet ; ensuite, comparez la douceur de la lavande vraie à la richesse en camphre de l'aspic.",
        options: [
          {
            id: 'ha-09-s1-a',
            label:
              "Appliquer immédiatement de l'huile essentielle de lavande aspic pure sans refroidir la peau.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Double erreur : il faut toujours refroidir une brûlure d'abord, et la lavande aspic (camphrée) est bien plus irritante et déconseillée dans plusieurs profils sensibles.",
          },
          {
            id: 'ha-09-s1-b',
            label:
              "Appliquer du beurre ou de l'huile d'olive directement sur la brûlure chaude pour isoler de l'air.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Mettre un corps gras sur une peau encore chaude emprisonne la chaleur et aggrave la profondeur de la brûlure !",
          },
          {
            id: 'ha-09-s1-c',
            label:
              "Refroidir sous l'eau tempérée (environ 15 °C) pendant 15 minutes sans jet violent, puis sélectionner la lavande vraie (officinale).",
            isCorrect: true,
            feedback:
              "Mise en jeu exemplaire ! La règle du 15 (15 °C, 15 min) stoppe la diffusion thermique avant d'envisager la lavande vraie, douce et riche en linalol.",
          },
          {
            id: 'ha-09-s1-d',
            label:
              "Poser un glaçon directement sur la peau pendant 10 minutes pour anesthésier la zone.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "La glace pure risque de provoquer une brûlure par le froid sur des tissus déjà lésés : préférez l'eau courante tempérée.",
          },
        ],
      },
      {
        stepTitle: 'Sécuriser l’application après refroidissement',
        prompt:
          "La peau est maintenant refroidie et délicatement séchée par tamponnement. Comment utiliser la lavande vraie ?",
        caddieHint:
          "Sur une toute petite brûlure bénigne du 1er degré chez l'adulte sain, privilégiez la douceur et une quantité minime.",
        options: [
          {
            id: 'ha-09-s2-a',
            label:
              "Verser une grande flaque pure sur l'ensemble de l'avant-bras puis bander hermétiquement.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Inutile et risqué : l'excès et l'occlusion augmentent le risque d'irritation et de sensibilisation cutanée.",
          },
          {
            id: 'ha-09-s2-b',
            label:
              "Appliquer une toute petite touche diluée dans du macérât de calendula (ou 1 goutte ponctuelle chez l'adulte non allergique), laisser respirer et surveiller l'évolution.",
            isCorrect: true,
            feedback:
              "Parfait sur le green ! Douce, bien dosée et sur peau déjà refroidie, cette touche de lavande vraie complète idéalement le geste d'eau.",
          },
          {
            id: 'ha-09-s2-c',
            label:
              "Percer immédiatement toute éventuelle petite cloque à l'aiguille avant d'y verser l'huile essentielle.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Ne jamais percer une cloque : son toit protège stérilement contre les infections ! Et jamais d'huile essentielle sur peau ouverte.",
          },
          {
            id: 'ha-09-s2-d',
            label:
              "Frotter vigoureusement pour faire pénétrer puis exposer le bras au soleil pour désinfecter.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Frotter aggrave la douleur, et le soleil sur une peau fraîchement brûlée provoque hyperpigmentation et ralentit la cicatrisation.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Lavande vraie (Lavandula angustifolia) vs lavande aspic (L. latifolia)',
      protocol:
        "Brûlure légère (1er degré, petite surface) : 1) Règle des 15 — eau tempérée (~15 °C), 15 min, à ~15 cm sans pression directe. 2) Sécher en tamponnant avec un linge propre. 3) Chez l'adulte non allergique, appliquer 1 goutte de lavande vraie (seule très ponctuellement sur petite rougeur refroidie, ou mieux : diluée dans 1/2 cuillère à café de macérât de calendula). Protéger du soleil.",
      precaution:
        "Ne pas confondre la lavande vraie (Lavandula angustifolia, linalol/acétate de linalyle, douce) avec la lavande aspic (Lavandula latifolia, camphrée, réservée aux piqûres d'insectes chez l'adulte, contre-indiquée chez la femme enceinte/allaitante, l'enfant et en cas d'épilepsie) ni avec le lavandin.",
      redFlag:
        "Consulter en urgence (ou appeler le 15) pour toute brûlure étendue (> paume de la main), profonde (blanche/cartonnée), avec cloques importantes, touchant le visage, les mains, les articulations, les organes génitaux ou chez un enfant/personne âgée fragile.",
      approaches: ['Aromathérapie', 'Phytothérapie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-10',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 345,
    topicKey: 'helichryse-italienne-hematome',
    title: 'Bleu après un choc au mollet',
    categoryLabel: 'Aromathérapie & Traumatologie Douce',
    scenario:
      "Votre conjoint a heurté le coin d'un banc en bois au jardin : un hématome bleu-violet commence à se former sur une peau intacte. Il vous demande s'il peut utiliser votre précieux flacon d'hélichryse italienne (immortelle).",
    steps: [
      {
        stepTitle: 'Associer le bon geste et la bonne synergie',
        prompt:
          "Quel réflexe physique et aromatique recommandez-vous d'abord (chez un adulte sans traitement particulier) ?",
        caddieHint:
          "Avant d'étaler quoi que ce soit, un choc frais apprécie un linge frais ; l'hélichryse italienne brille ensuite à petite dose dans une huile adaptée.",
        options: [
          {
            id: 'ha-10-s1-a',
            label:
              "Poser une bouillotte bien chaude 20 minutes pour dissoudre le bleu immédiatement.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "La chaleur dilate les vaisseaux sanguins et risque d'aggraver le saignement sous-cutané et le gonflement juste après un choc !",
          },
          {
            id: 'ha-10-s1-b',
            label:
              "Verser un demi-flacon d'hélichryse pure sur toute la jambe pour obtenir un effet plus rapide.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Surdosage inutile et potentiellement risqué : l'hélichryse italienne est puissante, contient des cétones (italidiones) et s'utilise avec grande parcimonie.",
          },
          {
            id: 'ha-10-s1-c',
            label:
              "Appliquer du froid enveloppé d'un linge (10–15 min), puis masser très doucement 1 à 2 gouttes d'hélichryse italienne diluées dans du macérât d'arnica (peau intacte).",
            isCorrect: true,
            feedback:
              "Très belle approche ! Le froid limite l'œdème et l'hélichryse italienne associée au macérât d'arnica soutient la résorption sur peau intacte.",
          },
          {
            id: 'ha-10-s1-d',
            label:
              "Remplacer l'hélichryse par de l'huile essentielle de cannelle en friction énergique.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "La cannelle est dermocaustique et vasodilatatrice : elle aggraverait l'hématome et brûlerait la peau.",
          },
        ],
      },
      {
        stepTitle: 'Vérifier les contre-indications',
        prompt:
          "Avant de répéter le soin, quelle question de sécurité DEVEZ-vous poser impérativement ?",
        caddieHint:
          "L'hélichryse italienne agit sur la microcirculation et renferme des cétones : un traitement courant peut modifier le risque.",
        options: [
          {
            id: 'ha-10-s2-a',
            label:
              "Demander s'il prend un traitement anticoagulant ou antiagrégant plaquettaire (ou présente un trouble de la coagulation / grossesse).",
            isCorrect: true,
            feedback:
              "Réflexe d'or ! Sous anticoagulant, l'hélichryse italienne et tout hématome important imposent prudence et avis médical.",
          },
          {
            id: 'ha-10-s2-b',
            label:
              "Vérifier uniquement s'il a bu un café dans l'heure précédente.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Le café n'est pas la précaution majeure ici : c'est la coagulation et la sensibilité neurologique (cétones) qui priment.",
          },
          {
            id: 'ha-10-s2-c',
            label:
              "Aucune question n'est utile : toutes les huiles essentielles de Corse sont sans aucune contre-indication.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Faux ! Naturelle et locale ne veut jamais dire dépourvue d'interactions ou de contre-indications.",
          },
          {
            id: 'ha-10-s2-d',
            label:
              "S'assurer qu'il n'est pas sorti sous la pluie la veille.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "La pluie de la veille n'interfère pas avec l'utilisation d'hélichryse ; concentrez-vous sur les médicaments fluidifiants et la peau.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Hélichryse italienne (Helichrysum italicum)',
      protocol:
        "Immédiatement après le choc : compresse froide enveloppée d'un linge fin 10–15 min. Sur peau intacte, chez l'adulte sans contre-indication : préparer 1 à 2 gouttes d'HE d'hélichryse italienne dans 10 à 15 gouttes de macérât d'arnica (ou dilution à 5 % soit 15 gouttes dans 10 mL d'arnica pour usage répété doux), 2 à 3 fois/jour pendant 3 à 5 jours max.",
      precaution:
        "Contient des cétones (italidiones) : contre-indiquée par précaution chez la femme enceinte ou allaitante, les jeunes enfants (< 6 ans), en cas d'épilepsie, et prudence/avis médical impératif sous traitement anticoagulant ou antiagrégant. Ne jamais appliquer sur plaie ouverte ni près des yeux.",
      redFlag:
        "Consulter un médecin en cas d'hématomes spontanés sans choc, d'hématome qui grossit rapidement sous anticoagulants, de choc crânien, de douleur osseuse aiguë ou d'impossibilité de marcher normalement.",
      approaches: ['Aromathérapie', 'Phytothérapie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-11',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 358,
    topicKey: 'thym-linalol-vs-thymol',
    title: 'Thym : le piège du chémotype',
    categoryLabel: 'Chémotypes & Sécurité',
    scenario:
      "Un ami enrhumé vous montre deux flacons intitulés « Huile essentielle de thym commun » : l'un précise « CT thymol », l'autre « CT linalol ». Il s'apprête à frictionner son cou avec celui au thymol pur.",
    steps: [
      {
        stepTitle: 'Arrêter l’erreur de chémotype',
        prompt:
          "Pourquoi devez-vous absolument l'orienter vers le thym à linalol ?",
        caddieHint:
          "Les deux plantes portent le même nom latin d'espèce, mais le thymol appartient à une famille chimique très agressive pour la peau et le foie.",
        options: [
          {
            id: 'ha-11-s1-a',
            label:
              "Le thym à thymol est trop parfumé pour le bureau, sinon les deux sont identiques sur la peau.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "La différence n'est pas qu'olfactive ! Les deux chémotypes ont une toxicité et une tolérance cutanée radicalement différentes.",
          },
          {
            id: 'ha-11-s1-b',
            label:
              "Le thym à thymol est riche en phénols dermocaustiques et potentiellement hépatotoxiques : on choisit le thym à linalol, beaucoup plus doux pour un geste familial.",
            isCorrect: true,
            feedback:
              "Exactement ! Lire le chémotype (CT) sur l'étiquette est l'un des plus grands réflexes de sécurité en aromathérapie.",
          },
          {
            id: 'ha-11-s1-c',
            label:
              "Le thym à linalol s'avale pur à la petite cuillère, contrairement au thym à thymol.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Aucune huile essentielle ne s'avale pure à la cuillère : même douce, elle peut brûler les muqueuses digestives.",
          },
          {
            id: 'ha-11-s1-d',
            label:
              "Le thym à thymol n'agit pas sur les voies respiratoires : il ne sert qu'en cuisine.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Le thym à thymol est au contraire un anti-infectieux très puissant, mais sa causticité et sa toxicité hépatique écartent son usage pur en automédication.",
          },
        ],
      },
      {
        stepTitle: 'Appliquer le thym à linalol en douceur',
        prompt:
          "Comment votre ami peut-il utiliser son thym à linalol sur la peau de façon sûre ?",
        caddieHint:
          "Un alcool monoterpénique reste doux mais aime toujours être accompagné d'un support lipidique en cure courte.",
        options: [
          {
            id: 'ha-11-s2-a',
            label:
              "Masser le thorax avec 2 gouttes de thym à linalol diluées dans 1 cuillère à café (5 mL) d'huile végétale, 2 à 3 fois par jour pendant 5 jours maximum.",
            isCorrect: true,
            feedback:
              "Parfait dosage (~1,3 %) : efficace, agréable et respectueux de la peau comme du foie.",
          },
          {
            id: 'ha-11-s2-b',
            label:
              "Verser 10 gouttes pures directement sous la langue à chaque repas.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Voie orale non encadrée et très surdosée : risque de brûlure buccale et de troubles digestifs.",
          },
          {
            id: 'ha-11-s2-c',
            label:
              "Faire une cure cutanée continue pendant 6 mois sans jamais faire de pause.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Une huile essentielle s'utilise toujours sur une durée limitée (souvent 5 à 7 jours pour un épisode aigu) pour éviter sensibilisation et surmenage.",
          },
          {
            id: 'ha-11-s2-d',
            label:
              "Mélanger les deux thyms (thymol + linalol) dans de l'eau bouillante pour une inhalation rapprochée yeux ouverts.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Le thymol irritant en vapeur concentrée brûle les muqueuses nasales et oculaires !",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Thym à linalol (Thymus vulgaris CT linalol) vs thym à thymol',
      protocol:
        "Vérifier systématiquement le nom latin complet ET le chémotype (CT). Pour un début de refroidissement : diluer 2 gouttes de thym à linalol dans 1 cuillère à café (5 mL) d'huile végétale (soit ~1,3 % ; ou préparation flacon 10 mL à 5 % max soit 15 gouttes pour adultes), en massage thorax/haut du dos 2 à 3 fois/jour, 5 jours max.",
      precaution:
        "Le thym à thymol (CT thymol, riche en phénols) est strictement dermocaustique, irritant pour les muqueuses et potentiellement hépatotoxique à forte dose/durée : éviter toute automédication pure ou orale. Même avec le thym à linalol, prudence chez la femme enceinte (1er trimestre) et les très jeunes enfants (avis pharmacien).",
      redFlag:
        "Consulter un médecin en cas de fièvre élevée (> 38,5 °C) durable, essoufflement, douleur thoracique, toux qui s'aggrave ou absence d'amélioration au bout de 5 jours.",
      approaches: ['Aromathérapie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-12',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 336,
    topicKey: 'eucalyptus-radie-vs-globulus',
    title: 'Nez bouché : choisir son eucalyptus',
    categoryLabel: 'Voies Respiratoires',
    scenario:
      "L'hiver s'installe et vous avez le nez encombré avec de légers éternuements. À la pharmacie, vous hésitez entre l'eucalyptus radié et l'eucalyptus globulus.",
    steps: [
      {
        stepTitle: 'Cibler la sphère respiratoire',
        prompt:
          "Quel eucalyptus est le plus doux et le mieux adapté aux voies respiratoires hautes (nez, sinus) ?",
        caddieHint:
          "L'un est réputé plus doux et mieux toléré au quotidien ; l'autre est plus puissant et plus sec, destiné à l'adulte.",
        options: [
          {
            id: 'ha-12-s1-a',
            label:
              "Eucalyptus globulus, car plus l'odeur est forte et piquante, plus c'est sûr pour toute la famille.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Une odeur plus agressive ne signifie pas plus de sécurité : E. globulus est plus irritant, plus asséchant et réservé aux adultes hors asthme.",
          },
          {
            id: 'ha-12-s1-b',
            label:
              "Eucalyptus radié (Eucalyptus radiata), plus doux, polyvalent et mieux toléré sur la sphère ORL haute.",
            isCorrect: true,
            feedback:
              "Excellent choix ! Eucalyptus radiata reste la référence familiale douce pour dégager le nez et soutenir la sphère ORL haute.",
          },
          {
            id: 'ha-12-s1-c',
            label:
              "N'importe quel eucalyptus, ils sont tous interchangeables et même recommandés chez le nourrisson.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Dangereux ! Tous les eucalyptus riches en 1,8-cinéole sont contre-indiqués chez le nourrisson et le très jeune enfant (risque neurologique/respiratoire).",
          },
          {
            id: 'ha-12-s1-d',
            label:
              "L'huile essentielle d'eucalyptus citronné pour déboucher rapidement les sinus.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "L'eucalyptus citronné (Corymbia citriodora) est surtout anti-inflammatoire articulaire/répulsif moustique : il n'a pas le profil décongestionnant du radié.",
          },
        ],
      },
      {
        stepTitle: 'Pratiquer une inhalation sûre',
        prompt:
          "Comment réaliser une inhalation humide avec votre eucalyptus radié sans risque ?",
        caddieHint:
          "La vapeur chaude et les yeux ouverts ne font jamais bon ménage, et il vaut mieux attendre 15 à 20 minutes avant de ressortir au vent froid.",
        options: [
          {
            id: 'ha-12-s2-a',
            label:
              "Verser 15 gouttes dans l'eau bouillante et respirer au-dessus les yeux grands ouverts pendant 25 minutes.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Beaucoup trop concentré et dangereux pour les muqueuses oculaires et nasales !",
          },
          {
            id: 'ha-12-s2-b',
            label:
              "Verser 2 à 3 gouttes dans un bol d'eau chaude frémissante, respirer doucement 5 à 10 min les yeux fermés sous une serviette, puis éviter le froid dehors pendant 30 min.",
            isCorrect: true,
            feedback:
              "Exécution parfaite ! Fermer les yeux, doser sobrement et laisser les muqueuses se reposer ensuite évite toute irritation et rechute.",
          },
          {
            id: 'ha-12-s2-c',
            label:
              "Appliquer 1 goutte pure directement à l'intérieur de chaque narine avec le doigt.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Jamais d'huile essentielle pure sur la muqueuse nasale interne : risque de brûlure chimique et de spasme réflexe.",
          },
          {
            id: 'ha-12-s2-d',
            label:
              "Diffuser en continu 24 h/24 dans une chambre fermée où dort une personne asthmatique.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Une diffusion continue sature l'air et peut déclencher un bronchospasme chez une personne asthmatique ou hypersensible.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Eucalyptus radié (Eucalyptus radiata) vs Eucalyptus globulus',
      protocol:
        "Adulte sans asthme ni épilepsie : 2 à 3 gouttes d'E. radiata dans un bol d'eau chaude (non bouillante), inhalation douce 5 à 10 min yeux fermés sous serviette (max 2 fois/jour), puis rester au chaud 20–30 min. En complément : lavage de nez au sérum physiologique ou eau de mer isotonique, et diffusion ponctuelle 10–15 min pièce aérée.",
      precaution:
        "Riches en 1,8-cinéole : contre-indication/prudence stricte en cas d'asthme (risque de bronchospasme), d'antécédents d'épilepsie ou convulsions, chez la femme enceinte (1er trimestre) et les enfants de moins de 6 ans (surtout E. globulus, réservé à l'adulte).",
      redFlag:
        "Consulter un médecin en cas de fièvre élevée persistante, essoufflement, sifflements bronchiques, douleur sinusienne intense unilatérale ou symptômes durant plus de 7 à 10 jours.",
      approaches: ['Aromathérapie', 'Hygiène de vie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-13',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 329,
    topicKey: 'ravintsara-prevention-hivernale',
    title: 'Frissons de début d’hiver',
    categoryLabel: 'Immunité & Prévention',
    scenario:
      "Votre entourage tousse un peu et vous ressentez une petite fatigue de début d'hiver. Dans votre coffret d'herboristerie, vous trouvez du ravintsara et un flacon ancien de ravensare aromatique.",
    steps: [
      {
        stepTitle: 'Éviter la confusion botanique',
        prompt:
          "Quel flacon correspond véritablement au ravintsara doux riche en 1,8-cinéole ?",
        caddieHint:
          "Le ravintsara vient du camphrier de Madagascar et porte un nom latin très précis, sans rapport botanique avec le ravensare.",
        options: [
          {
            id: 'ha-13-s1-a',
            label:
              "Ravensara aromatica, c'est juste la traduction malgache du même arbre.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Confusion classique ! Le ravensare (Ravensara aromatica) a une composition chimique différente du ravintsara et peut contenir de l'estragol selon les lots.",
          },
          {
            id: 'ha-13-s1-b',
            label:
              "Cinnamomum camphora CT cinéole (camphrier de Madagascar distillé, sans camphre toxique).",
            isCorrect: true,
            feedback:
              "Très bien vu ! C'est exactement ce chémotype qui garantit le ravintsara authentique, doux et bien toléré chez l'adulte sain.",
          },
          {
            id: 'ha-13-s1-c',
            label:
              "Cinnamomum camphora CT camphre (bois de camphre blanc).",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Attention ! Le chémotype à camphre est neurotoxique et irritant : rien à voir avec le ravintsara à cinéole.",
          },
          {
            id: 'ha-13-s1-d',
            label:
              "N'importe quel parfum d'ambiance « bois de camphre » acheté en solderie.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Un parfum d'ambiance synthétique ne doit jamais être appliqué sur la peau ni inhalé à visée de bien-être.",
          },
        ],
      },
      {
        stepTitle: 'Adopter le geste cutané raisonné',
        prompt:
          "Comment appliquer le ravintsara sur le thorax ou les poignets en limitant le risque de sensibilisation ?",
        caddieHint:
          "Contrairement à une vieille habitude encore répandue, diluer dans un peu d'huile végétale est bien plus respectueux sur plusieurs jours.",
        options: [
          {
            id: 'ha-13-s2-a',
            label:
              "Frotter 8 gouttes pures sur les avant-bras matin et soir pendant tout l'hiver sans pause.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Appliquer pur en quantité importante et en continu expose inutilement à l'allergie/sensibilisation cutanée et à un excès de 1,8-cinéole.",
          },
          {
            id: 'ha-13-s2-b',
            label:
              "Verser 5 gouttes pures dans son bol de tisane chaude pour « tuer les microbes ».",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Non soluble dans l'eau : les gouttes surnagent et risquent de brûler les lèvres et la gorge.",
          },
          {
            id: 'ha-13-s2-c',
            label:
              "Diluer 2 à 3 gouttes dans 1 cuillère à café (5 mL) d'huile végétale (soit ~2 %), masser le thorax ou le haut du dos 2 fois/jour sur 5 jours maximum, et bien se laver les mains.",
            isCorrect: true,
            feedback:
              "Geste sûr, sobre et efficace ! La dilution évite l'irritation cutanée tout en permettant une belle pénétration douce.",
          },
          {
            id: 'ha-13-s2-d',
            label:
              "Enduire l'intérieur des narines et les lèvres avant de sortir.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Les muqueuses nasales et labiales ne tolèrent pas le ravintsara : il s'applique à distance sur la peau.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Ravintsara (Cinnamomum camphora CT 1,8-cinéole)',
      protocol:
        "Adulte sans contre-indication : diluer 2 à 3 gouttes dans 1 cuillère à café (5 mL) d'huile végétale douce (environ 2 %), masser le haut du dos ou le thorax 2 fois par jour pendant 5 jours (pause ensuite). Soutenir aussi par le sommeil, l'aération du logement et une hydratation tiède régulière.",
      precaution:
        "Ne pas confondre avec Ravensara aromatica ni avec le chémotype camphre. Prudence/contre-indication en cas d'asthme (1,8-cinéole), d'antécédents de convulsions/épilepsie, de grossesse (1er trimestre) et chez les jeunes enfants (avis médical/pharmacien avant 6 ans).",
      redFlag:
        "Consulter un médecin devant une fièvre élevée (> 39 °C) ou persistante au-delà de 3 jours, des difficultés respiratoires, une douleur thoracique ou un état général qui se dégrade rapidement (surtout chez les personnes âgées ou fragiles).",
      approaches: ['Aromathérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'ha-14',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 315,
    topicKey: 'tea-tree-local-dilue',
    title: 'Début d’inconfort entre les orteils',
    categoryLabel: 'Peau & Assainissement',
    scenario:
      "Après quelques séances à la piscine, une petite rougeur qui démange débute entre deux orteils (peau sèche, non fissurée profondément). Vous avez deux flacons de tea tree (arbre à thé) : un ouvert il y a 3 ans et resté en pleine lumière, l'autre tout neuf.",
    steps: [
      {
        stepTitle: 'Évaluer la fraîcheur du flacon',
        prompt:
          "Pourquoi est-il capital de jeter le vieux flacon de tea tree oxydé ?",
        caddieHint:
          "À l'air et à la lumière, les terpènes du tea tree se transforment chimiquement et deviennent beaucoup moins amis avec la peau.",
        options: [
          {
            id: 'ha-14-s1-a',
            label:
              "Le tea tree oxydé perd non seulement son efficacité mais forme des peroxydes hautement allergisants pour la peau.",
            isCorrect: true,
            feedback:
              "Bravo pour cette vigilance ! Le tea tree vieilli ou exposé au soleil devient l'une des huiles essentielles les plus irritantes/sensibilisantes.",
          },
          {
            id: 'ha-14-s1-b',
            label:
              "Il se bonifie comme un grand cru : plus il est vieux et ambré, plus il est doux.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Idée reçue dangereuse ! Contrairement au vin, les huiles essentielles riches en monoterpènes (tea tree, agrumes, pins) s'oxydent vite et irritent.",
          },
          {
            id: 'ha-14-s1-c',
            label:
              "Seulement parce que l'étiquette s'efface au bout de 3 ans.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Le vrai problème est chimique : l'oxydation transforme les molécules naturelles en composés allergènes.",
          },
          {
            id: 'ha-14-s1-d',
            label:
              "Il devient explosif au contact de l'eau tiède.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Il n'est pas explosif au contact de l'eau, mais il provoque nettement plus de dermatites allergiques.",
          },
        ],
      },
      {
        stepTitle: 'Associer dilution et hygiène locale',
        prompt:
          "Avec le flacon neuf (chémotype terpinèn-4-ol), quel protocole local est le plus juste ?",
        caddieHint:
          "Les champignons détestent le sec ; l'huile essentielle s'invite donc en toute petite quantité diluée sur une peau parfaitement séchée.",
        options: [
          {
            id: 'ha-14-s2-a',
            label:
              "Tremper le pied entier dans un bain d'eau chaude avec 20 gouttes de tea tree sans dispersant.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Inutile et irritant : les gouttes non diluées flottent à la surface et brûlent localement sans traiter efficacement le repli.",
          },
          {
            id: 'ha-14-s2-b',
            label:
              "Sécher soigneusement entre les orteils (chaussettes coton), puis appliquer 1 goutte diluée dans 1 noisette de gel d'aloe vera ou d'huile végétale (matin et soir, 7–10 jours), en surveillant.",
            isCorrect: true,
            feedback:
              "Exactement ! La sécheresse locale + une goutte fraîche diluée offrent une réponse propre, douce et bien tolérée.",
          },
          {
            id: 'ha-14-s2-c',
            label:
              "Enfermer une compresse imbibée de tea tree pur dans une chaussette en plastique toute la nuit.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "L'occlusion humide favorise la macération fongique et brûle chimiquement la peau fine entre les orteils !",
          },
          {
            id: 'ha-14-s2-d',
            label:
              "Laisser les pieds humides après la douche mais parfumer les chaussures à l'eau de Cologne.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "L'humidité résiduelle nourrit directement la mycose ; le séchage minutieux reste la base absolue.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Tea tree / Arbre à thé (Melaleuca alternifolia)',
      protocol:
        "Sécher minutieusement les espaces entre les orteils après la douche (serviette dédiée). Diluer 1 goutte de tea tree frais (CT terpinèn-4-ol) dans une petite noisette de gel d'aloe vera ou d'huile végétale (ex. jojoba), appliquer localement matin et soir pendant 7 à 10 jours. Chaussettes propres en coton, aérer les chaussures.",
      precaution:
        "Conserver au frais, flacon bien rebouché, à l'abri de la lumière (à remplacer dans les 12 mois après ouverture car l'oxydation crée des composés sensibilisants). Éviter sur muqueuses, plaie profonde, femme enceinte (1er trimestre) et jeunes enfants sans avis médical. Pour un bouton facial : diluer également à 2–5 % pour ne pas irriter.",
      redFlag:
        "Consulter un médecin ou pharmacien si les lésions s'étendent, fissurent, suintent, deviennent très rouges/chaudes, atteignent les ongles ou chez toute personne diabétique ou immunodéprimée (soin des pieds impérativement encadré !).",
      approaches: ['Aromathérapie', 'Hygiène de vie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-15',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 378,
    topicKey: 'romarin-chemotypes',
    title: 'Les trois visages du romarin',
    categoryLabel: 'Chémotypes Méditerranéens',
    scenario:
      "Le romarin embaume la garrigue. Au cabinet d'herboristerie, vous voyez trois huiles essentielles distinctes : romarin à cinéole, romarin à camphre et romarin à verbénone.",
    steps: [
      {
        stepTitle: 'Associer le bon chémotype au besoin',
        prompt:
          "Pour une légère congestion respiratoire avec petite fatigue matinale chez un adulte sain, quel romarin choisissez-vous ?",
        caddieHint:
          "Un des trois partage sa molécule vedette avec l'eucalyptus radié et le ravintsara.",
        options: [
          {
            id: 'ha-15-s1-a',
            label:
              "Le romarin à cinéole (1,8-cinéole), adapté à la sphère respiratoire et au tonus.",
            isCorrect: true,
            feedback:
              "Parfait ! Riche en 1,8-cinéole, il soutient les voies respiratoires et l'éveil matinal plus doucement que les deux autres chémotypes cétoniques.",
          },
          {
            id: 'ha-15-s1-b',
            label:
              "Le romarin à camphre, parfait en inhalation forte quotidienne pour toute la famille.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Le romarin à camphre est surtout dédié au confort musculaire localisé de l'adulte sain ; sa forte teneur en camphre le rend neurotoxique et irritant en inhalation libre.",
          },
          {
            id: 'ha-15-s1-c',
            label:
              "Les trois ont exactement les mêmes molécules, la différence tient seulement à la couleur du bouchon.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Faux : l'ensoleillement, le sol et l'altitude modifient profondément le chémotype du romarin et donc ses contre-indications.",
          },
          {
            id: 'ha-15-s1-d',
            label:
              "Le romarin à verbénone en cure orale prolongée librement pour tout le monde.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Le romarin à verbénone contient des cétones (verbénone) : il nécessite un avis éclairé et est contre-indiqué chez plusieurs profils.",
          },
        ],
      },
      {
        stepTitle: 'Respecter les précautions du camphre et de la verbénone',
        prompt:
          "Votre sœur, traitée pour hypertension mal équilibrée et sujette à une sensibilité épileptique, vous demande si elle peut masser ses épaules au romarin à camphre. Que répondez-vous ?",
        caddieHint:
          "Le camphre est une cétone stimulante qui agit sur le système nerveux et la tension : sécurité maximale !",
        options: [
          {
            id: 'ha-15-s2-a',
            label:
              "Oui, le massage local ne passe jamais dans le sang.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Erreur majeure ! Les huiles essentielles traversent activement la barrière cutanée et atteignent la circulation sanguine.",
          },
          {
            id: 'ha-15-s2-b',
            label:
              "Oui, mais uniquement à jeun avec un grand verre d'eau tiède.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Cela ne réduit absolument pas la toxicité du camphre pour son terrain vasculaire et neurologique.",
          },
          {
            id: 'ha-15-s2-c',
            label:
              "Non : le romarin à camphre est contre-indiqué en cas d'épilepsie et d'hypertension non contrôlée. Privilégiez chaleur douce sèche, étirements ou massage à l'huile végétale neutre.",
            isCorrect: true,
            feedback:
              "Réponse exemplaire et protectrice ! Vous évitez un vrai risque neurologique/cardiovasculaire tout en offrant une alternative réconfortante.",
          },
          {
            id: 'ha-15-s2-d',
            label:
              "Remplacer le camphre par le romarin à verbénone pur pour plus de sécurité.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Non plus : le romarin à verbénone contient lui aussi des cétones neurotoxiques, déconseillées en cas d'épilepsie !",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Romarin (Salvia rosmarinus, ex-Rosmarinus officinalis) : 3 chémotypes',
      protocol:
        "Cinéole (CT 1,8-cinéole) : respiratoire/tonique doux (2 gouttes dans 5 mL d'HV sur thorax, ou diffusion 10 min hors asthme). Camphre (CT camphre) : muscle/contracture adulte sain uniquement (dilution 2–5 % soit 6 à 15 gouttes dans 10 mL d'HV, court terme). Verbénone (CT verbénone) : équilibre hépatobiliaire/cutané, toujours sur avis éclairé et court terme.",
      precaution:
        "Camphre et verbénone renferment des cétones neurotoxiques : contre-indiqués chez la femme enceinte/allaitante, l'enfant (< 6–12 ans selon chémotype), en cas d'épilepsie, et pour le camphre en cas d'hypertension non équilibrée. Le verbénone est également à éviter en cas d'antécédents hormono-dépendants. Le romarin en cuisine reste doux et sûr.",
      redFlag:
        "Consulter un médecin en cas de malaise, vertige, pic tensionnel, douleur musculaire violente avec fièvre, crampe persistante ou suspicion d'ingestion accidentelle d'HE camphrée (appeler le 15 ou le centre antipoison).",
      approaches: ['Aromathérapie', 'Gestes doux', 'Hygiène de vie'],
    },
  },
  {
    id: 'ha-16',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 331,
    topicKey: 'melisse-spasmes-stress',
    title: 'Nœud à l’estomac avant une réunion',
    categoryLabel: 'Stress & Digestion',
    scenario:
      "Avant une prise de parole importante qui lui donne le trac, votre collègue ressent des spasmes digestifs nerveux. Elle hésite entre acheter une coûteuse huile essentielle de mélisse ou utiliser des feuilles séchées de mélisse officinale.",
    steps: [
      {
        stepTitle: 'Choisir la forme galénique la plus sûre',
        prompt:
          "Pourquoi la tisane de mélisse officinale est-elle préférable à l'huile essentielle en automédication ?",
        caddieHint:
          "Le rendement de distillation de la mélisse est minuscule : cela influence à la fois le prix, la pureté du marché et la douceur d'usage.",
        options: [
          {
            id: 'ha-16-s1-a',
            label:
              "La tisane est plus sûre, plus douce, non falsifiée et très efficace sur les spasmes digestifs nerveux, alors que la vraie HE de mélisse est rare, très chère et souvent coupée.",
            isCorrect: true,
            feedback:
              "Tout juste ! En herboristerie, la forme simple (infusion) surpasse souvent l'huile essentielle en sécurité et en rapport bénéfice/risque.",
          },
          {
            id: 'ha-16-s1-b',
            label:
              "La tisane est interdite en Europe car les feuilles fraîches sont toxiques.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Au contraire : les feuilles de mélisse officinale (Melissa officinalis) sont parfaitement sûres, agréables et largement utilisées en infusion.",
          },
          {
            id: 'ha-16-s1-c',
            label:
              "Il faut absolument verser 5 gouttes d'HE de mélisse pure dans son café noir pour être détendu.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Double erreur : le café stimule le trac et les spasmes, et l'HE pure dans une boisson risque d'irriter fortement les muqueuses.",
          },
          {
            id: 'ha-16-s1-d',
            label:
              "Parce qu'une HE bon marché de mélisse à 4 euros est toujours 100 % pure et sans danger.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Un flacon d'HE de mélisse officinale vraie à 4 euros est presque certainement falsifié (coupé à la citronnelle ou litsée citronnée) !",
          },
        ],
      },
      {
        stepTitle: 'Associer infusion et respiration',
        prompt:
          "Comment préparer et accompagner cette tasse pour apaiser le diaphragme et l'estomac ?",
        caddieHint:
          "Le parfum citronné léger aime un couvercle et un souffle lent qui descend jusque dans le ventre.",
        options: [
          {
            id: 'ha-16-s2-a',
            label:
              "Faire bouillir 15 minutes à gros bouillons puis boire brûlant très vite juste avant de parler.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "L'ébullition chasse les arômes apaisants et boire brûlant précipitamment augmente les spasmes et l'inconfort.",
          },
          {
            id: 'ha-16-s2-b',
            label:
              "Infuser 1 cuillère à soupe de feuilles séchées (ou 4–5 feuilles fraîches) 7 à 10 min à couvert dans une eau à 85–90 °C, puis boire tiède en pratiquant 5 respirations abdominales lentes.",
            isCorrect: true,
            feedback:
              "Combo gagnant ! La synergie phytothérapie douce + respiration lente envoie directement un signal de calme au système digestif.",
          },
          {
            id: 'ha-16-s2-c',
            label:
              "Avaler 2 cuillères à soupe de feuilles sèches crues avec un verre de soda gazeux.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Les bulles aggravent la distension abdominale et les feuilles sèches non infusées restent peu agréables et irritantes.",
          },
          {
            id: 'ha-16-s2-d',
            label:
              "Remplacer par une forte décoction d'absinthe pour engourdir le ventre.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "L'absinthe contient de la thuyone potentiellement toxique : totalement inadaptée pour un simple trac.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Mélisse officinale (Melissa officinalis)',
      protocol:
        "Infuser 1 cuillère à soupe de feuilles séchées bio (ou 4 à 5 feuilles fraîches froissées) dans 250 mL d'eau à 85–90 °C, à couvert pendant 7 à 10 min. Filtrer et déguster tiède 30 min avant le repas ou l'événement stressant, en associant quelques minutes de respiration abdominale lente (ex. inspirer 4 s, expirer 6 s).",
      precaution:
        "L'HE vraie de mélisse coûte très cher (rendement infime) et est souvent frelatée : préférer la tisane ou l'hydrolat. Par prudence, en cas d'hypothyroïdie traitée ou de glaucome, demander un avis médical avant des cures prolongées d'extraits très concentrés.",
      redFlag:
        "Consulter un médecin en cas de douleurs abdominales sévères ou nocturnes, perte de poids, vomissements, difficultés à avaler, ou si l'anxiété entraîne des palpitations intenses, une oppression thoracique ou un épuisement durable.",
      approaches: ['Phytothérapie', 'Hygiène de vie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-17',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 319,
    topicKey: 'camomille-romaine-apaisement',
    title: 'Secousse émotionnelle & agitation',
    categoryLabel: 'Système Nerveux & Olfaction',
    scenario:
      "Après un accrochage matériel en voiture (sans aucune blessure), un proche est secoué, les mains un peu tremblantes et le souffle court. Il demande un soutien naturel immédiat et doux.",
    steps: [
      {
        stepTitle: 'Sélectionner la plante calme et noble',
        prompt:
          "Quelle huile essentielle est la référence douce en cas de choc émotionnel ou d'hypersensibilité nerveuse ?",
        caddieHint:
          "Celle que l'on appelle aussi « noble », très riche en esters apaisants, se distingue de la camomille allemande (bleue).",
        options: [
          {
            id: 'ha-17-s1-a',
            label:
              "La menthe poivrée pure sur la poitrine pour donner un grand coup de fouet.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "La menthe poivrée est stimulante et rafraîchissante, parfois trop intense lors d'une secousse émotionnelle (et possède des contre-indications strictes).",
          },
          {
            id: 'ha-17-s1-b',
            label:
              "La sarriette des montagnes, car c'est une plante robuste.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Totalement inadaptée : riche en phénols, la sarriette est dermocaustique et excitante.",
          },
          {
            id: 'ha-17-s1-c',
            label:
              "La camomille romaine ou noble (Chamaemelum nobile), douce, apaisante et riche en esters calmants.",
            isCorrect: true,
            feedback:
              "Choix tout en justesse ! La camomille noble offre une odeur ronde et réconfortante, idéale sur les tensions nerveuses aiguës.",
          },
          {
            id: 'ha-17-s1-d',
            label:
              "Le giroflier pur sous le nez pour anesthésier l'émotion.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Le clou de girofle est riche en eugénol, très irritant pour les muqueuses nasales et sans indication de choc émotionnel.",
          },
        ],
      },
      {
        stepTitle: 'Privilégier la voie la plus sûre',
        prompt:
          "Quelle voie d'administration apporte le réconfort le plus rapide sans risque digestif ni surdosage ?",
        caddieHint:
          "Pour le cerveau émotionnel (système limbique), sentir suffit amplement !",
        options: [
          {
            id: 'ha-17-s2-a',
            label:
              "Déposer 1 à 2 gouttes sur un mouchoir propre et pratiquer 3 à 5 respirations lentes et profondes assis au calme.",
            isCorrect: true,
            feedback:
              "Parfait ! L'olfaction sèche est quasi immédiate, réconfortante, totalement réversible et d'une sécurité exemplaire.",
          },
          {
            id: 'ha-17-s2-b',
            label:
              "Faire avaler 10 gouttes pures directement sur un sucre.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Surdosage oral inutile et potentiellement irritant pour la muqueuse gastrique.",
          },
          {
            id: 'ha-17-s2-c',
            label:
              "Mettre 1 goutte dans chaque narine pour accélérer la montée.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Jamais dans les narines : risque de brûlure muqueuse et de spasme respiratoire.",
          },
          {
            id: 'ha-17-s2-d',
            label:
              "Lui demander de reprendre le volant aussitôt tout en sentant un flacon ouvert.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Après un choc émotionnel, il faut d'abord s'asseoir, s'hydrater, retrouver un souffle stable et ne pas conduire tant que les tremblements persistent.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Camomille romaine / noble (Chamaemelum nobile)',
      protocol:
        "Faire asseoir la personne dans un lieu calme. Déposer 1 à 2 gouttes d'HE de camomille romaine sur un mouchoir propre (ou un stick inhalateur), tenir à 2–3 cm du nez et inviter à 3 à 5 respirations lentes et profondes. Option complémentaire : un verre d'eau et quelques minutes de repos avant toute action.",
      precaution:
        "Ne pas confondre avec la camomille allemande/matricaire (Matricaria recutita, bleue, riche en chamazulène). Prudence en cas d'allergie connue aux Astéracées (marguerite, arnica, pissenlit). En application cutanée, toujours diluer (ex. 1 à 2 gouttes dans 1 c. à café d'HV sur le plexus solaire ou la face interne des poignets).",
      redFlag:
        "Appeler le 15 ou le 112 en cas de choc physique potentiel (accident même sans signe immédiat : douleur thoracique, abdominal ou cervicale, malaise, confusion, pâleur extrême, perte de connaissance brève).",
      approaches: ['Aromathérapie', 'Gestes doux', 'Hygiène de vie'],
    },
  },
  {
    id: 'ha-18',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 384,
    topicKey: 'cypres-contre-indication-hormonale',
    title: 'Toux sèche et terrains hormono-sensibles',
    categoryLabel: 'Contre-indications Majeures',
    scenario:
      "Une amie de 62 ans, suivie en rémission après un cancer du sein hormono-dépendant, a une petite toux sèche irritative et les jambes lourdes le soir. Elle a lu que le cyprès toujours vert aidait beaucoup pour ces deux gênes.",
    steps: [
      {
        stepTitle: 'Évaluer le profil du cyprès toujours vert',
        prompt:
          "Quelle information de sécurité capitale concerne l'huile essentielle de cyprès toujours vert ?",
        caddieHint:
          "Comme la sauge officinale, le cyprès toujours vert possède un profil qui impose une vigilance stricte face à certains antécédents.",
        options: [
          {
            id: 'ha-18-s1-a',
            label:
              "Elle est déconseillée uniquement chez les personnes qui n'aiment pas l'odeur du bois.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Ce n'est pas une question de préférence olfactive mais de terrain hormonal.",
          },
          {
            id: 'ha-18-s1-b',
            label:
              "On lui prête une action œstrogénomimétique (mimant les œstrogènes) : elle est contre-indiquée par précaution en cas d'antécédent ou de risque de cancer hormono-dépendant.",
            isCorrect: true,
            feedback:
              "Réflexe d'expert ! Face à un antécédent hormono-dépendant, écarter le cyprès toujours vert (Cupressus sempervirens) est impératif.",
          },
          {
            id: 'ha-18-s1-c',
            label:
              "Elle est sans aucun risque dès qu'elle est bio et distillée en Provence.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Le label bio et l'origine locale ne suppriment absolument pas une contre-indication physiologique !",
          },
          {
            id: 'ha-18-s1-d',
            label:
              "Seule la voie interne pose problème ; sur les jambes, elle peut en appliquer librement matin et soir.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Par voie cutanée répétée (surtout sur une grande surface comme les jambes), les composés aromatiques passent bien dans le sang.",
          },
        ],
      },
      {
        stepTitle: 'Proposer une alternative réellement sûre',
        prompt:
          "Que pouvez-vous conseiller sans danger à votre amie pour sa toux sèche légère et ses jambes lourdes ?",
        caddieHint:
          "Revenez aux gestes doux mécaniques et aux plantes adoucissantes riches en mucilages, dénuées d'effet hormonal.",
        options: [
          {
            id: 'ha-18-s2-a',
            label:
              "Prendre des gélules de sauge officinale et du houblon à la place du cyprès.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Grave erreur : sauge officinale et houblon ont eux aussi une activité œstrogénique et sont contre-indiqués dans ce contexte !",
          },
          {
            id: 'ha-18-s2-b',
            label:
              "Boire davantage de tisane de menthe poivrée brûlante et appliquer du cyprès dilué uniquement sous les pieds.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Même sous la plante des pieds, le cyprès pénètre dans la circulation et reste à éviter.",
          },
          {
            id: 'ha-18-s2-c',
            label:
              "Ne rien boire après midi pour soulager la toux et rester debout immobile le soir.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "La déshydratation irrite la gorge, et la station debout immobile aggrave nettement la stase veineuse.",
          },
          {
            id: 'ha-18-s2-d',
            label:
              "Toux : hydratation tiède, miel (si non diabétique) et infusion de mauve ou bouillon-blanc. Jambes : surélévation, jet d'eau fraîche de bas en haut, marche douce et compression médicale si besoin.",
            isCorrect: true,
            feedback:
              "Parcours exemplaire ! Des gestes efficaces, respectueux de son suivi oncologique et validables par son médecin ou pharmacien.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Cyprès toujours vert (Cupressus sempervirens)',
      protocol:
        "Rappel de vigilance : le cyprès toujours vert (décongestionnant veineux et antitussif traditionnel chez l'adulte sans contre-indication) doit toujours être écarté en cas de terrain hormono-sensible. Privilégier alors : tisane de fleurs de mauve/bouillon-blanc filtrée finement + hydratation/miel pour la toux sèche ; marche, douche fraîche ascendante, jambes surélevées et avis médical pour compression veineuse.",
      precaution:
        "Action hormonale supposée (œstrogénomimétique) : contre-indiqué par précaution en cas d'antécédent personnel ou familial proche de cancer hormono-dépendant (sein, utérus, ovaire, prostate), mastose, fibrome, endométriose, grossesse et allaitement. En cas de doute, valider systématiquement avec l'oncologue ou le pharmacien.",
      redFlag:
        "Consulter rapidement un médecin devant une toux persistante (> 2 semaines), fièvre, essoufflement, crachats sanglants, ou un mollet brutalement gonflé, rouge, chaud et douloureux d'un seul côté (suspicion de phlébite).",
      approaches: ['Phytothérapie', 'Hygiène de vie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-19',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 342,
    topicKey: 'ciste-ladanifere-coupure',
    title: 'Petite coupure de sécateur',
    categoryLabel: 'Premiers Gestes & Jardin',
    scenario:
      "En taillant vos rosiers, la pointe du sécateur provoque une petite entaille superficielle sur le doigt qui saigne un peu mais sans écartement des bords ni corps étranger visible.",
    steps: [
      {
        stepTitle: 'Exécuter le geste vital avant tout flacon',
        prompt:
          "Quelle est la toute première priorité face à une coupure faite au jardin ?",
        caddieHint:
          "La terre et les lames de jardin apportent des bactéries redoutables : le nettoyage et la vaccination passent toujours avant le ciste.",
        options: [
          {
            id: 'ha-19-s1-a',
            label:
              "Verser immédiatement 3 gouttes de ciste ladanifère pur sur la terre collée au doigt pour arrêter le sang au plus vite.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Dangereux ! Enfermer des germes (dont le tétanos) sous une huile essentielle sans laver la plaie expose à une infection grave.",
          },
          {
            id: 'ha-19-s1-b',
            label:
              "Laver abondamment à l'eau claire et au savon doux, comprimer avec une compresse stérile propre, et vérifier que la vaccination tétanos est à jour.",
            isCorrect: true,
            feedback:
              "Priorité parfaite ! Eau + savon + compression propre + vérification tétanos sont les fondations non négociables de toute petite plaie de jardin.",
          },
          {
            id: 'ha-19-s1-c',
            label:
              "Appliquer de l'argile verte humide issue du jardin pour refermer la plaie.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Ne jamais mettre de terre ou d'argile non stérile dans une plaie ouverte (risque infectieux majeur !).",
          },
          {
            id: 'ha-19-s1-d',
            label:
              "Essuyer simplement avec un vieux chiffon de bricolage et continuer la taille sans pansement.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Continuer avec une plaie non nettoyée et non protégée expose à la contamination immédiate.",
          },
        ],
      },
      {
        stepTitle: 'Utiliser le ciste ladanifère avec justesse',
        prompt:
          "La petite plaie superficielle est propre mais suinte encore légèrement chez un adulte sans anticoagulant. Quel usage du ciste ladanifère est approprié ?",
        caddieHint:
          "Astringent et hémostatique reconnu, le ciste s'utilise en micro-dose ponctuelle, sans jamais remplacer une suture.",
        options: [
          {
            id: 'ha-19-s2-a',
            label:
              "Remplir le creux de la coupure avec un demi-compte-gouttes puis poser un garrot serré autour du poignet.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Jamais de garrot pour une petite coupure ni de bain d'HE dans une plaie : cela provoque ischémie et irritation.",
          },
          {
            id: 'ha-19-s2-b',
            label:
              "Après lavage, si le saignement est mineur, déposer 1 seule goutte sur le bord d'un coton-tige stérile en tamponnant délicatement (ou maintenir simplement la compression stérile 5–10 min), puis protéger avec un pansement propre.",
            isCorrect: true,
            feedback:
              "Très juste et mesuré ! Et retenez que la simple compression stérile suffit déjà très souvent ; le ciste reste une aide ponctuelle locale.",
          },
          {
            id: 'ha-19-s2-c',
            label:
              "Laisser un coton imbibé d'HE de ciste pur scotché hermétiquement pendant 3 jours sans ouvrir.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Il faut changer le pansement quotidiennement pour surveiller l'absence de rougeur, gonflement ou pus, et éviter la macération.",
          },
          {
            id: 'ha-19-s2-d',
            label:
              "Donner 2 gouttes de ciste par la bouche pour coaguler plus vite.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Aucune indication orale ici : son effet astringent/hémostatique se joue exclusivement localement.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Ciste ladanifère (Cistus ladaniferus)',
      protocol:
        "1) Laver longuement la plaie à l'eau courante et au savon doux (retirer toute souillure), sécher avec compresse stérile. 2) Comprimer 5 à 10 min avec une compresse stérile. 3) Si un léger suintement superficiel persiste chez l'adulte sain, tamponner très ponctuellement 1 goutte de ciste ladanifère sur un coton-tige propre (usage externe bref), désinfecter selon protocole si besoin et couvrir d'un pansement stérile renouvelé chaque jour.",
      precaution:
        "Vérifier impérativement la mise à jour du vaccin antitétanique (rappels à 25, 45, 65 ans puis tous les 10 ans). Ne jamais utiliser sur plaie profonde ou délabrée. Prudence en cas de traitement anticoagulant (avis médical si saignement prolongé), femme enceinte, enfant et épilepsie (présence de cétones).",
      redFlag:
        "Consulter en urgence (ou appeler le 15) si le saignement ne cède pas après 10 min de compression continue, plaie profonde/béante nécessitant des sutures, morsure/piqûre profonde souillée, perte de sensibilité ou mobilité du doigt, ou signes d'infection (rougeur chaude qui s'étend, pulsation douloureuse, pus, fièvre).",
      approaches: ['Gestes doux', 'Aromathérapie'],
    },
  },
  {
    id: 'ha-20',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 362,
    topicKey: 'laurier-noble-allergene',
    title: 'Aphte buccal et faux lauriers',
    categoryLabel: 'Botanique & Précaution Allergène',
    scenario:
      "Un petit aphte gênant est apparu sur votre gencive. Votre voisin possède trois arbustes appelés « laurier » dans sa haie et vous rappelle aussi que l'huile essentielle de laurier noble demande de grandes précautions.",
    steps: [
      {
        stepTitle: 'Éviter un piège botanique mortel',
        prompt:
          "Lequel est le vrai laurier culinaire et médicinal, distinct des deux lauriers toxiques des jardins du Sud ?",
        caddieHint:
          "Le Sud adore les haies fleuries et persistantes, mais deux « lauriers » courants sont de vrais poisons violents.",
        options: [
          {
            id: 'ha-20-s1-a',
            label:
              "Le laurier-rose (Nerium oleander) : ses fleurs roses annoncent une grande douceur médicinale.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "DANGER MORTEL ! Toutes les parties du laurier-rose sont hautement toxiques pour le cœur (cardiotoniques mortels même à faible dose).",
          },
          {
            id: 'ha-20-s1-b',
            label:
              "Le laurier-cerise (Prunus laurocerasus), souvent utilisé en haie opaque.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Toxique ! Ses feuilles et baies contiennent des hétérosides cyanogénétiques libérant du cyanure.",
          },
          {
            id: 'ha-20-s1-c',
            label:
              "Le laurier noble / laurier-sauce (Laurus nobilis), dont les feuilles froissées exhalent une odeur aromatique caractéristique.",
            isCorrect: true,
            feedback:
              "Essentiel à maîtriser ! Seul Laurus nobilis est alimentaire et médicinal — en cas du moindre doute dans le jardin, ne jamais cueillir.",
          },
          {
            id: 'ha-20-s1-d',
            label:
              "Les trois appartiennent à la même famille alimentaire dès qu'on fait bouillir les feuilles.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Archifaux et extrêmement dangereux ! La cuisson ne détruit pas la toxicité mortelle du laurier-rose.",
          },
        ],
      },
      {
        stepTitle: 'Gérer le risque allergène de l’huile essentielle',
        prompt:
          "Vous utilisez un flacon certifié d'HE de laurier noble (Laurus nobilis) acheté en pharmacie. Quelle précaution respectez-vous absolument ?",
        caddieHint:
          "Les lactones sesquiterpéniques et l'eugénol rendent le laurier noble nettement plus allergisant que la lavande vraie.",
        options: [
          {
            id: 'ha-20-s2-a',
            label:
              "Appliquer 3 gouttes pures directement sur la gencive enflammée matin et soir.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Risque fort de brûlure muqueuse et de sensibilisation allergique ! Jamais pur sur les gencives en automédication.",
          },
          {
            id: 'ha-20-s2-b',
            label:
              "Diluer très fortement (ex. 1 goutte dans 1 cuillère à soupe d'huile végétale vierge de sésame ou olive en bain de bouche huileux sans avaler), ou faire un test cutané préalable 48 h avant tout usage sur la peau.",
            isCorrect: true,
            feedback:
              "Très rigoureux ! Forte dilution, absence d'ingestion et test préalable maîtrisent efficacement le potentiel allergène du laurier noble.",
          },
          {
            id: 'ha-20-s2-c',
            label:
              "Boire directement un verre d'eau contenant 5 gouttes pour traiter la bouche par le sang.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Non soluble dans l'eau et inadapté : irritation œsophagienne garantie.",
          },
          {
            id: 'ha-20-s2-d',
            label:
              "Continuer les applications même si la joue gonfle légèrement : cela prouve que la plante travaille.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Un gonflement est un signe d'allergie potentiellement grave : il faut stopper immédiatement et consulter !",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Laurier noble (Laurus nobilis)',
      protocol:
        "Hygiène buccale ponctuelle (adulte sans allergie connue) : diluer 1 goutte d'HE certifiée de Laurus nobilis dans 1 cuillère à soupe (15 mL, soit ~0,2 %) d'huile végétale vierge (olive ou sésame bio), faire circuler doucement en bouche 1 min puis CRACHER (ne pas avaler). Alternative plus douce : bain de bouche tiède à l'hydrolat de laurier noble ou à l'eau bicarbonatée (1/2 c. à café dans 1 verre d'eau).",
      precaution:
        "Ne JAMAIS confondre Laurus nobilis avec le laurier-rose (Nerium oleander, mortel) ou le laurier-cerise (Prunus laurocerasus, cyanogène). L'HE de laurier noble contient des allergènes puissants (lactones sesquiterpéniques, eugénol, linalol) : toujours diluer fortement et réaliser un test au pli du coude 48 h avant usage cutané (2–5 % max en local). Déconseillée chez la femme enceinte ou allaitante et l'enfant de moins de 6 ans.",
      redFlag:
        "Consulter un dentiste ou médecin pour tout aphte ne cicatrisant pas après 10–14 jours, aphtes géants/très nombreux, fièvre, douleur dentaire intense, gonflement du visage ou de la langue (appeler le 15 en cas de gêne respiratoire).",
      approaches: ['Aromathérapie', 'Phytothérapie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-21',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 351,
    topicKey: 'geranium-rosat-moustiques',
    title: 'Dîner en terrasse et moustiques tigres',
    categoryLabel: 'Répulsifs Naturels & Été',
    scenario:
      "Un soir de juillet en Provence, les moustiques s'invitent à l'apéritif sur la terrasse. Vous disposez d'HE de géranium rosat (type Égypte ou Bourbon) et d'huile sèche de jojoba.",
    steps: [
      {
        stepTitle: 'Situer justement l’efficacité du répulsif naturel',
        prompt:
          "Quel rôle réaliste attribuer au géranium rosat face aux moustiques ?",
        caddieHint:
          "Le géranium rosat apporte un confort agréable, mais il ne remplace pas toutes les barrières physiques ni les recommandations officielles en zone à risque.",
        options: [
          {
            id: 'ha-21-s1-a',
            label:
              "Répulsif d'appoint agréable (riche en citronnellol et géraniol), à combiner avec des vêtements couvrants légers, un ventilateur ou une moustiquaire.",
            isCorrect: true,
            feedback:
              "Lucide et efficace ! En zone tempérée de confort, les barrières mécaniques + un répulsif végétal doux fonctionnent très bien ensemble.",
          },
          {
            id: 'ha-21-s1-b',
            label:
              "Une seule goutte sur le poignet immunise totalement pendant 24 heures, même en zone tropicale à paludisme ou dengue.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Faux et dangereux en zone endémique : les huiles essentielles s'évaporent vite (1–2 h max) et ne remplacent pas les répulsifs homologués recommandés en voyage tropical.",
          },
          {
            id: 'ha-21-s1-c',
            label:
              "Aucune utilité en terrasse : il attire les moustiques tigres.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Le géranium rosat contient du géraniol et du citronnellol, deux molécules bien connues pour leur effet répulsif modéré de courte durée.",
          },
          {
            id: 'ha-21-s1-d',
            label:
              "Il suffit d'en boire 3 gouttes dans son verre d'eau citronnée pour que la sueur les repousse toute la semaine.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Absolument non fondé scientifiquement et irritant pour les muqueuses digestives !",
          },
        ],
      },
      {
        stepTitle: 'Préparer la dilution corporelle estivale',
        prompt:
          "Comment préparer un soin répulsif cutané de 30 mL sûr pour les bras et les jambes d'un adulte ?",
        caddieHint:
          "Calcul pratique : 1 mL ≈ 30 gouttes, donc un flacon de 30 mL compte environ 900 gouttes. Une dilution de 2 % à 3 % est douce et équilibrée.",
        options: [
          {
            id: 'ha-21-s2-a',
            label:
              "Remplir la moitié du flacon avec de l'HE de géranium rosat (50 %) et appliquer aussi avant d'aller à la plage à midi.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Concentration énorme ! Risque élevé de sensibilisation allergique (géraniol/citronnellol) et d'irritation aggravée par le soleil.",
          },
          {
            id: 'ha-21-s2-b',
            label:
              "Diluer 18 à 27 gouttes de géranium rosat dans 30 mL d'huile de jojoba (2 à 3 %), appliquer le soir hors soleil direct sur les zones exposées en évitant visage/yeux.",
            isCorrect: true,
            feedback:
              "Maths et sécurité au top ! 18–27 gouttes dans 30 mL donnent exactement 2 à 3 %, parfait pour un confort d'été raisonné.",
          },
          {
            id: 'ha-21-s2-c',
            label:
              "Mélanger les gouttes dans de l'eau du robinet sans dispersant et secouer fort avant chaque spray.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "L'eau et l'HE se séparent instantanément : les dernières pulvérisations seraient presque pures et irritantes.",
          },
          {
            id: 'ha-21-s2-d',
            label:
              "Appliquer pur sur le visage et les joues d'un bébé de 8 mois.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Jamais d'HE sur la peau ou près du visage d'un nourrisson ! Privilégiez moustiquaire et vêtements couvrants.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Géranium rosat (Pelargonium × asperum)',
      protocol:
        "Préparer dans un flacon teinté de 30 mL : 18 à 27 gouttes d'HE de géranium rosat (Égypte ou Bourbon) dans 30 mL d'huile sèche de jojoba ou de noisette (dilution 2–3 %). Appliquer le soir en terrasse sur avant-bras et chevilles (test au pli du coude au préalable), renouveler au besoin toutes les 1 à 2 h. Vider aussi régulièrement les soucoupes d'eau stagnante.",
      precaution:
        "Contient des allergènes réglementaires (citronnellol, géraniol, linalol). Éviter l'exposition solaire directe juste après application. Déconseillé chez la femme enceinte (1er trimestre) et les enfants de moins de 3 ans. Pour un séjour en zone endémique (dengue, chikungunya, paludisme), utiliser un répulsif pharmaceutique validé (ex. DEET, icaridine, IR3535 selon âge).",
      redFlag:
        "Consulter un médecin en cas de réaction allergique locale sévère, d'œdème important suite à une piqûre, de fièvre/courbatures dans les jours suivant des piqûres en zone à moustique tigre (suspicion d'arbovirose) ou d'infection cutanée après grattage.",
      approaches: ['Aromathérapie', 'Hygiène de vie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-22',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 369,
    topicKey: 'cataplasme-argile-verte',
    title: 'Genou chaud après la taille',
    categoryLabel: 'Argilothérapie & Cataplasmes',
    scenario:
      "Après deux heures à genoux près des bordures, un de vos genoux est légèrement chaud, sensible et un peu gonflé. Vous décidez de préparer un cataplasme d'argile verte illite ou montmorillonite.",
    steps: [
      {
        stepTitle: 'Préparer la pâte sans altérer l’argile',
        prompt:
          "Quels matériaux et température d'eau choisissez-vous pour préparer le cataplasme sur un genou chaud ?",
        caddieHint:
          "L'argile possède une activité ionique particulière qui n'aime pas le métal ; et sur une zone déjà chaude, inutile de rajouter de la chaleur.",
        options: [
          {
            id: 'ha-22-s1-a',
            label:
              "Mélanger avec un fouet en inox dans un saladier en aluminium avec de l'eau bouillante.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Le métal réactif altère les propriétés ioniques de l'argile et l'eau bouillante aggrave une inflammation locale chaude !",
          },
          {
            id: 'ha-22-s1-b',
            label:
              "Mélanger à l'aide d'une spatule en bois dans un bol en verre ou céramique, avec de l'eau peu minéralisée fraîche/tempérée, pour une pâte épaisse (1,5–2 cm).",
            isCorrect: true,
            feedback:
              "Parfait ! Bois/verre/céramique respectent l'argile et l'eau fraîche/tempérée soulage agréablement la chaleur locale.",
          },
          {
            id: 'ha-22-s1-c',
            label:
              "Délayer l'argile très liquide comme du lait pour l'appliquer en fine pellicule transparente.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Une couche trop fine sèche en quelques minutes et tire sur la peau au lieu de rester active et confortable.",
          },
          {
            id: 'ha-22-s1-d',
            label:
              "Réutiliser la croûte d'argile séchée d'un cataplasme fait la semaine précédente en la remouillant.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "L'argile usagée doit toujours être jetée : elle est à usage strictement unique (hygiène et saturation en exsudats/impuretés).",
          },
        ],
      },
      {
        stepTitle: 'Respecter la règle d’or du retrait',
        prompt:
          "Une fois le cataplasme épais posé sur votre genou (avec une gaze fine optionnelle pour le confort), quelle erreur devez-vous éviter ?",
        caddieHint:
          "Dès que l'argile devient grise, cassante et sèche, son action s'inverse et irrite la peau.",
        options: [
          {
            id: 'ha-22-s2-a',
            label:
              "La laisser sécher jusqu'à ce qu'elle craquelle complètement pendant 4 heures pour « mieux aspirer l'inflammation ».",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Mythe tenace ! Une argile sèche déshydrate l'épiderme, tiraille fortement et perd tout intérêt apaisant.",
          },
          {
            id: 'ha-22-s2-b',
            label:
              "La recouvrir d'un linge humide ou la retirer/rincer à l'eau tiède dès que les bords commencent à sécher (environ 30 à 60 min max), puis jeter l'argile à la poubelle.",
            isCorrect: true,
            feedback:
              "Tout juste ! L'argile reste humide toute la durée du soin, puis se jette à la poubelle (jamais dans les canalisations qu'elle bouche !).",
          },
          {
            id: 'ha-22-s2-c',
            label:
              "Rincer l'intégralité des deux centimètres d'argile directement dans le lavabo de la salle de bain.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Mauvaise idée pour la plomberie : on retire d'abord le gros à la poubelle, puis on rince la fine trace restante.",
          },
          {
            id: 'ha-22-s2-d',
            label:
              "Appliquer l'argile par-dessus une pommade anti-inflammatoire ou une peau présentant une plaie infectée.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Éviter d'enfermer une pommade médicamenteuse sous argile (absorption modifiée) et demander avis médical en cas de plaie ouverte/infectée.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Cataplasme d’argile verte (illite / montmorillonite)',
      protocol:
        "Dans un bol en verre, céramique ou grès, couvrir l'argile verte d'eau fraîche/tempérée peu minéralisée, laisser reposer sans remuer 15 min puis lisser éventuellement à la spatule en bois. Étaler en couche épaisse (1,5 à 2 cm) sur peau intacte (éventuellement via une compresse fine si poils ou peau fragile). Couvrir d'un linge humide respirant. Retirer avant séchage complet (30 à 60 min), jeter le bloc à la poubelle et rincer la peau à l'eau tiède.",
      precaution:
        "Ne jamais utiliser d'ustensiles métalliques ni laisser sécher sur la peau. Ne jamais réutiliser une argile déjà appliquée. Sur une zone froide/raide non inflammatoire, préférer une argile tiède ; sur une zone chaude/gonflée, rester au frais/tempéré. Éviter toute prise interne d'argile à moins de 2–3 h d'un médicament (risque de blocage d'absorption !).",
      redFlag:
        "Consulter rapidement un médecin devant une articulation très gonflée, rouge vif, brûlante, extrêmement douloureuse, accompagnée de fièvre (suspicion d'arthrite septique ou crise de goutte) ou d'impossibilité de marcher / blocage mécanique.",
      approaches: ['Gestes doux', 'Phytothérapie'],
    },
  },
  {
    id: 'ha-23',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 326,
    topicKey: 'ortie-feuilles-remineralisation',
    title: 'Ongles cassants et cure d’ortie',
    categoryLabel: 'Plantes Reminéralisantes',
    scenario:
      "En sortie d'hiver, vos ongles sont cassants et vous manquez un peu d'entrain. Vous voulez faire une cure d'infusion d'ortie piquante (Urtica dioica).",
    steps: [
      {
        stepTitle: 'Choisir la bonne partie de la plante',
        prompt:
          "Quelle partie de l'ortie est recherchée pour son profil reminéralisant (silice, fer, calcium, potassium) ?",
        caddieHint:
          "La racine vise surtout le confort masculin urinaire ; ce sont les parties aériennes tendres qui concentrent les minéraux.",
        options: [
          {
            id: 'ha-23-s1-a',
            label:
              "La racine épaisse récoltée au bord de la route nationale.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Double erreur : la racine cible surtout l'hypertrophie bénigne de la prostate, et cueillir au bord d'une route expose aux métaux lourds et hydrocarbures !",
          },
          {
            id: 'ha-23-s1-b',
            label:
              "Les jeunes feuilles propres (loin des routes/traitements), séchées ou fraîches ébouillantées : la chaleur détruit l'effet urticant.",
            isCorrect: true,
            feedback:
              "Parfait ! Les feuilles concentrent la silice, la chlorophylle et les minéraux, et ne piquent plus du tout une fois séchées ou infusées.",
          },
          {
            id: 'ha-23-s1-c',
            label:
              "Les feuilles fraîches crues croquées directement sur la tige pour garder la silice.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Crues et non hachées/séchées, les poils urticants (histamine, acide formique) brûlent immédiatement les lèvres et la bouche !",
          },
          {
            id: 'ha-23-s1-d',
            label:
              "Un mélange de feuilles de grande ortie et de feuilles de lierre grimpant.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Le lierre grimpant est irritant/toxique par voie interne : ne jamais l'ajouter à une tisane maison.",
          },
        ],
      },
      {
        stepTitle: 'Encadrer la cure en toute sécurité',
        prompt:
          "Quelle précaution médicale vérifier avant d'entamer une cure diurétique et reminéralisante de 3 semaines ?",
        caddieHint:
          "L'ortie pousse le rein à éliminer davantage et apporte naturellement une vitamine impliquée dans la coagulation.",
        options: [
          {
            id: 'ha-23-s2-a',
            label:
              "S'assurer qu'on boit moins d'un verre d'eau par jour pour concentrer la plante.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Au contraire, toute plante à effet diurétique doux s'accompagne d'une bonne hydratation globale (hors restriction hydrique médicale).",
          },
          {
            id: 'ha-23-s2-b',
            label:
              "Vérifier l'absence d'insuffisance rénale ou cardiaque sévère (œdèmes), et demander avis si l'on prend un diurétique, du lithium ou des anticoagulants (vitamine K).",
            isCorrect: true,
            feedback:
              "Vigilance irréprochable ! La richesse en vitamine K et l'action diurétique douce rendent ces vérifications indispensables.",
          },
          {
            id: 'ha-23-s2-c',
            label:
              "Boire deux litres d'ortie pure chaque jour toute l'année sans jamais faire de pause.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Les cures d'ortie s'organisent en cycles courts (ex. 3 semaines avec pause d'une semaine), à raison de 2 à 3 tasses par jour.",
          },
          {
            id: 'ha-23-s2-d',
            label:
              "Aucune vérification : les feuilles vertes ne peuvent jamais interagir avec les médicaments.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Faux ! Les légumes et plantes très riches en vitamine K (ortie, chou, épinard) peuvent interférer avec les anticoagulants antivitamine K.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Ortie piquante (Urtica dioica) — Feuilles',
      protocol:
        "Infuser 1 à 2 cuillères à café de feuilles séchées bio (ou une petite poignée de jeunes feuilles fraîches cueillies avec gants dans un site propre non pollué) dans 250 mL d'eau frémissante, 10 min à couvert. Boire 2 à 3 tasses/jour en cure de 3 semaines, suivie d'une pause d'une semaine. (Aussi délicieuse en soupe ou pesto cuit !).",
      precaution:
        "Effet diurétique doux : contre-indiquée en cas d'insuffisance rénale ou cardiaque avec rétention hydrique/œdèmes. Demander un avis médical en cas de traitement anticoagulant (apport en vitamine K des feuilles), diurétique, hypotenseur, antidiabétique ou lithium. En cas de soupçon de carence en fer, faire un bilan sanguin plutôt que d'automédiquer seul.",
      redFlag:
        "Consulter un médecin devant une fatigue intense durable, pâleur, essoufflement, perte de cheveux importante ou ongles très déformés/striés pouvant révéler une anémie, un trouble thyroïdien ou une carence avérée.",
      approaches: ['Phytothérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'ha-24',
    courseId: 'herboriste-aroma',
    par: 4,
    distanceMeters: 374,
    topicKey: 'tilleul-aubier-vs-fleurs',
    title: 'Tilleul : aubier ou bractées fleuries ?',
    categoryLabel: 'Phytothérapie Traditionnelle',
    scenario:
      "Votre herboriste propose deux sachets de tilleul : des bractées/fleurs dorées très odorantes et des copeaux de bois pâle appelés « aubier de tilleul ». Ce soir, après un dîner calme, vous souhaitez surtout vous détendre pour bien dormir.",
    steps: [
      {
        stepTitle: 'Différencier fleurs et bois de tilleul',
        prompt:
          "Quel sachet correspond à la détente nerveuse du soir, et quel est le rôle principal de l'aubier ?",
        caddieHint:
          "La fleur légère berce les soirées ; la seconde écorce du tronc travaille davantage du côté du drainage digestif et rénal.",
        options: [
          {
            id: 'ha-24-s1-a',
            label:
              "Bractées/fleurs pour la détente et le sommeil (en infusion) ; aubier pour le drainage hépatobiliaire et rénal (en décoction).",
            isCorrect: true,
            feedback:
              "Magnifique distinction ! Chaque partie de l'arbre a sa galénique propre et son objectif précis.",
          },
          {
            id: 'ha-24-s1-b',
            label:
              "Aubier pour dormir (en simple eau tiède 2 minutes) et fleurs pour décrasser le foie.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "C'est inversé ! De plus, l'aubier étant du bois, il nécessite une décoction et ne libérerait rien en 2 minutes.",
          },
          {
            id: 'ha-24-s1-c',
            label:
              "L'aubier et les fleurs sont strictement identiques en effet comme en préparation.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Faux : leur composition et leur intensité drainante sont très différentes.",
          },
          {
            id: 'ha-24-s1-d',
            label:
              "Il faut toujours mélanger les deux et les faire bouillir 45 minutes avant de dormir.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "L'ébullition prolongée abîme les fleurs et une forte décoction drainante d'aubier le soir favorise les réveils nocturnes pour uriner.",
          },
        ],
      },
      {
        stepTitle: 'Adapter la tasse au rythme de la nuit',
        prompt:
          "Comment préparer vos bractées et fleurs de tilleul pour un sommeil continu ?",
        caddieHint:
          "Une tasse raisonnable, douce, couverte, prise ni trop tard ni trop forte.",
        options: [
          {
            id: 'ha-24-s2-a',
            label:
              "Prendre une décoction d'un litre d'aubier à 23 heures juste avant d'éteindre la lampe.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Réveils urinaires garantis et éventuelle baisse tensionnelle légère chez certaines personnes sensibles !",
          },
          {
            id: 'ha-24-s2-b',
            label:
              "Infuser 1 bonne pincée de fleurs/bractées (150–200 mL d'eau frémissante, 5–10 min à couvert), boire tiède environ 1 heure avant le coucher.",
            isCorrect: true,
            feedback:
              "Parfait pour une nuit sereine ! Chaleur douce, parfum délicat et volume idéal.",
          },
          {
            id: 'ha-24-s2-c',
            label:
              "Infuser les fleurs dans du vin blanc chaud sucré pour renforcer la détente.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "L'alcool aide faussement à s'endormir mais fragmente gravement le sommeil paradoxal et provoque des réveils nocturnes précoces.",
          },
          {
            id: 'ha-24-s2-d',
            label:
              "Jeter les fleurs si elles ne sont pas réduites en poudre grise.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Au contraire, des bractées/fleurs entières et dorées conservent bien mieux leurs arômes que des débris réduits en poudre.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Tilleul (Tilia cordata / Tilia platyphyllos) — Fleurs vs Aubier',
      protocol:
        "Fleurs/bractées (détente, soir) : 1 bonne pincée (1,5–2 g) pour 200 mL d'eau frémissante (90 °C), couvrir 5 à 10 min, filtrer et boire 1 h avant le coucher. Aubier (drainage, cure ponctuelle de 10–15 jours) : départ eau froide (30–40 g/L), frémissement doux à couvert 15 min, à boire plutôt en journée et loin du coucher.",
      precaution:
        "L'aubier de tilleul étant cholérétique/cholagogue et diurétique, il est déconseillé en cas de calculs biliaires obstructifs, d'insuffisance rénale sévère ou d'hypotension marquée sans avis médical. Les fleurs restent très douces (attention aux rares allergies au pollen de tilleul).",
      redFlag:
        "Consulter un médecin en cas de douleur vive sous les côtes droites (colique hépatique), jaunisse, fièvre, ou troubles du sommeil persistants associés à des réveils anxieux ou pauses respiratoires.",
      approaches: ['Phytothérapie', 'Hygiène de vie', 'Gestes doux'],
    },
  },

  // =========================================================================
  // PAR 5 (8 cas : ha-25 à ha-32) — 3 étapes, 445–525 m
  // =========================================================================
  {
    id: 'ha-25',
    courseId: 'herboriste-aroma',
    par: 5,
    distanceMeters: 488,
    topicKey: 'agrumes-photosensibilisation',
    title: 'Essence de citron sous le soleil du Sud',
    categoryLabel: 'Photosensibilisation & Agrumes',
    scenario:
      "En vacances dans le Luberon par grand soleil d'août, votre amie veut appliquer un mélange maison contenant de l'essence de citron (et de bergamote) sur son décolleté et ses poignets avant sa partie de golf à 14 h.",
    steps: [
      {
        stepTitle: 'Comprendre la fabrication et le danger',
        prompt:
          "Pourquoi l'essence de citron exprimée à froid est-elle particulièrement risquée avant d'aller au soleil ?",
        caddieHint:
          "Pensez à la différence entre distiller une feuille et presser un zeste : certaines molécules phototoxiques passent dans le flacon.",
        options: [
          {
            id: 'ha-25-s1-a',
            label:
              "Exprimée à froid à partir du zeste, elle contient des furocoumarines (comme le bergaptène) qui provoquent de graves brûlures et taches brunes persistantes sous les UV.",
            isCorrect: true,
            feedback:
              "Analyse scientifique irréprochable ! La phytophotodermatite aux agrumes est l'un des accidents les plus fréquents l'été.",
          },
          {
            id: 'ha-25-s1-b',
            label:
              "Seulement parce que le citron attirerait les guêpes, mais sur la peau il protège du soleil comme un indice SPF 30.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "C'est tout l'opposé ! Au lieu de protéger, il multiplie gravement les coups de soleil chimiques (cloques, hyperpigmentation durable).",
          },
          {
            id: 'ha-25-s1-c',
            label:
              "Parce qu'elle rend la peau complètement insensible à la chaleur, on ne sent plus le vent.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Le mécanisme est une réaction phototoxique entre les furocoumarines et les rayons UV.",
          },
          {
            id: 'ha-25-s1-d',
            label:
              "Seule l'essence synthétique pose souci : une essence bio pressée à froid ne photosensibilise jamais.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Faux ! C'est justement le zeste naturel bio exprimé à froid qui contient les furocoumarines phototoxiques !",
          },
        ],
      },
      {
        stepTitle: 'Respecter le délai sans UV',
        prompt:
          "Quel délai minimal sans soleil (ni cabine UV) faut-il respecter après une application cutanée d'essence de citron/agrumes ?",
        caddieHint:
          "Il faut toute une demi-journée au minimum pour le citron, voire une journée complète pour la bergamote classique.",
        options: [
          {
            id: 'ha-25-s2-a',
            label:
              "Attendre 15 minutes à l'ombre puis mettre un peu de crème solaire SPF 15.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Totalement insuffisant ! Une fine crème solaire SPF 15 ne bloque pas la phototoxicité des furocoumarines.",
          },
          {
            id: 'ha-25-s2-b',
            label:
              "Aucune attente si on porte un chapeau mais que les poignets restent nus.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Les zones exposées comme les poignets ou le cou brûleront sévèrement dès la sortie au soleil !",
          },
          {
            id: 'ha-25-s2-c',
            label:
              "Éviter toute exposition aux UV pendant au moins 12 heures (et jusqu'à 24 h pour la bergamote classique), ou préférer la diffusion douce en intérieur / un hydrolat.",
            isCorrect: true,
            feedback:
              "Délai parfaitement maîtrisé ! Le soir après la douche, oui ; en plein midi en Provence, jamais sur peau nue.",
          },
          {
            id: 'ha-25-s2-d',
            label:
              "Il suffit d'attendre que l'odeur du citron ne se sente plus au nez.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Les molécules volatiles s'évaporent bien avant les furocoumarines lourdes, qui restent actives sur et dans la peau pendant de longues heures !",
          },
        ],
      },
      {
        stepTitle: 'Réagir si le produit a déjà été appliqué',
        prompt:
          "Oups ! Votre amie avoue qu'elle en a déjà mis un peu sur son avant-bras il y a 5 minutes. Quelle est la conduite immédiate ?",
        caddieHint:
          "Un simple essuyage laisse un film gras ; il faut savonner et couvrir physiquement.",
        options: [
          {
            id: 'ha-25-s3-a',
            label:
              "Passer un mouchoir sec pour tamponner puis partir jouer sans manche longue.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Un mouchoir sec ne retire pas les furocoumarines dissoutes dans le film hydrolipidique.",
          },
          {
            id: 'ha-25-s3-b',
            label:
              "Se contenter de boire un grand verre d'eau et mettre de la glace.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Cela n'élimine absolument pas le composé photosensibilisant présent sur la peau.",
          },
          {
            id: 'ha-25-s3-c',
            label:
              "Vaporiser un peu d'alcool parfumé par-dessus pour neutraliser.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Un alcool parfumé irrite la peau et peut lui-même contenir des molécules photosensibilisantes supplémentaires !",
          },
          {
            id: 'ha-25-s3-d',
            label:
              "Laver immédiatement la zone à l'eau tiède et au savon doux (pour dissoudre les corps gras), puis couvrir strictement la zone d'un vêtement opaque et éviter le soleil 24 h.",
            isCorrect: true,
            feedback:
              "Eagle de prudence ! Savon doux + barrière textile opaque sauvent sa peau et sa journée.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Essences d’agrumes (Citrus limon, bergamia, paradisi…) & UV',
      protocol:
        "Réserver l'application cutanée diluée d'essences d'agrumes exprimées à froid au soir uniquement (minimum 12 h sans UV ; 24 h pour la bergamote non dépourvue de bergaptène). Privilégier en journée : diffusion atmosphérique douce (10–15 min) ou hydrolats/eaux florales qui ne contiennent pas de furocoumarines lourdes. En cas d'application accidentelle avant soleil : lavage immédiat à l'eau + savon doux + vêtement couvrant opaque 24 h.",
      precaution:
        "Attention aux produits étiquetés « pressés/exprimés à froid » (citron, bergamote, pamplemousse, lime/citron vert, orange amère/bigaradier). Certaines HE distillées à la vapeur ou « FCF » (sans furocoumarines) sont moins phototoxiques mais exigent de vérifier la fiche du laboratoire. Les essences d'agrumes s'oxydent aussi rapidement (conservation au frais, 12 mois après ouverture).",
      redFlag:
        "Consulter un médecin en cas de réaction cutanée importante après exposition (brûlure étendue, cloques/bulles douloureuses, œdème, fièvre ou signes d'infection). Une simple tache brune post-inflammatoire peut mettre plusieurs mois à s'estomper.",
      approaches: ['Aromathérapie', 'Hygiène de vie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-26',
    courseId: 'herboriste-aroma',
    par: 5,
    distanceMeters: 512,
    topicKey: 'gaultherie-couchee-salicylates',
    title: 'Gaulthérie couchée : mode d’emploi strict',
    categoryLabel: 'Douleurs Musculaires & Précautions',
    scenario:
      "Après un long déménagement, un ami veut masser ses lombaires douloureuses avec de l'huile essentielle de gaulthérie couchée (Gaultheria procumbens) pure, puis poser une bouillotte chaude par-dessus sous un film plastique.",
    steps: [
      {
        stepTitle: 'Identifier la molécule et les contre-indications',
        prompt:
          "Quelle est la molécule quasi unique de la gaulthérie couchée et qui doit impérativement l'éviter ?",
        caddieHint:
          "Son parfum rappelle fortement les baumes sportifs… et un médicament très célèbre contre la douleur et la fièvre.",
        options: [
          {
            id: 'ha-26-s1-a',
            label:
              "L'acétate de linalyle : elle est sans aucune contre-indication, même chez les enfants en bas âge.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Confusion dangereuse ! L'acétate de linalyle correspond à la lavande vraie, pas à la gaulthérie.",
          },
          {
            id: 'ha-26-s1-b',
            label:
              "Près de 98 % de salicylate de méthyle (apparenté à l'aspirine) : contre-indiquée en cas d'allergie à l'aspirine, d'anticoagulants/antiagrégants, chez l'enfant/ado, la femme enceinte ou allaitante et sur peau lésée.",
            isCorrect: true,
            feedback:
              "Exactement ! La gaulthérie agit presque comme une aspirine locale transcutanée : ses contre-indications sont incontournables.",
          },
          {
            id: 'ha-26-s1-c',
            label:
              "Du menthol doux uniquement : à éviter seulement le soir avant le dîner.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "C'est la menthe poivrée qui contient du menthol, pas la gaulthérie couchée !",
          },
          {
            id: 'ha-26-s1-d',
            label:
              "De l'eucalyptol : donc uniquement contre-indiquée aux personnes asthmatiques.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Inexact : bien que les personnes souffrant d'asthme sensible à l'aspirine doivent aussi l'éviter, sa molécule principale est le salicylate de méthyle.",
          },
        ],
      },
      {
        stepTitle: 'Diluer correctement chez l’adulte éligible',
        prompt:
          "En supposant qu'il soit adulte sain sans contre-indication (pas d'aspirine, pas d'anticoagulant), comment doit-il utiliser la gaulthérie ?",
        caddieHint:
          "Une huile essentielle chauffante à 98 % d'ester salicylique ne s'étale jamais pure à même le dos.",
        options: [
          {
            id: 'ha-26-s2-a',
            label:
              "Diluer strictement : ex. 1 à 2 gouttes dans 1 cuillère à café (5 mL) d'huile végétale d'arnica ou calophylle (~1–1,5 % pour une zone large), ou préparation en flacon 10 mL à 5 % max (15 gouttes) très localisée, sur 5 à 7 jours maximum.",
            isCorrect: true,
            feedback:
              "Très belle précision ! La dilution stricte protège la peau tout en assurant une absorption maîtrisée et efficace.",
          },
          {
            id: 'ha-26-s2-b',
            label:
              "Verser 15 gouttes pures dans le bas du dos matin, midi et soir pendant un mois.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Danger d'irritation cutanée sévère et de toxicité systémique aux salicylés (surdosage transcutané) !",
          },
          {
            id: 'ha-26-s2-c',
            label:
              "En avaler 2 gouttes avec un sucre pour calmer le dos plus rapidement.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "EXTRÊMEMENT DANGEREUX ! La gaulthérie est potentiellement mortelle par voie orale (intoxication aiguë aux salicylates dès de faibles volumes !).",
          },
          {
            id: 'ha-26-s2-d',
            label:
              "Mélanger à de l'huile essentielle d'origan compact pure pour décupler la chaleur.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Cocktail brûlant très dermocaustique (phénols + salicylates) : brûlure chimique assurée.",
          },
        ],
      },
      {
        stepTitle: 'Corriger le geste dangereux après massage',
        prompt:
          "Pourquoi faut-il absolument lui interdire le film plastique, la bouillotte brûlante et de ne pas se laver les mains ensuite ?",
        caddieHint:
          "Occlusion + chaleur intense ouvrent les vannes de la peau et font exploser le passage dans le sang ; quant aux mains, gare aux yeux !",
        options: [
          {
            id: 'ha-26-s3-a',
            label:
              "Simplement parce que le film plastique risque de tacher le canapé.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Le problème est médical : l'occlusion et la chaleur provoquent brûlures et surdosage dans le sang !",
          },
          {
            id: 'ha-26-s3-b',
            label:
              "Il peut garder le film plastique 1 heure à condition de le remplacer par de l'aluminium.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Même résultat occlusif et dangereux ! Ne jamais couvrir la gaulthérie d'un pansement occlusif ni d'une source de chaleur directe.",
          },
          {
            id: 'ha-26-s3-c',
            label:
              "La chaleur intense et l'occlusion majorent fortement l'absorption sanguine et le risque de brûlure ; et il faut se laver immédiatement les mains au savon pour éviter tout contact oculaire ou muqueux.",
            isCorrect: true,
            feedback:
              "Maîtrise totale du trou ! Lavage des mains + zéro occlusion + zéro bouillotte directe par-dessus la gaulthérie.",
          },
          {
            id: 'ha-26-s3-d',
            label:
              "Il peut poser une bouillotte brûlante seulement s'il s'est frotté les yeux entre-temps.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Évidemment à éviter absolument : douleur oculaire foudroyante garantie !",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Gaulthérie couchée (Gaultheria procumbens)',
      protocol:
        "Adulte sain uniquement (vérifier toutes contre-indications) : diluer 1 à 2 gouttes dans 1 c. à café (5 mL) d'huile végétale (arnica, calophylle ou sésame), soit ~1 à 1,5 % pour le dos ; ou préparer un flacon 10 mL à 5 % max (15 gouttes) pour point localisé court terme (5–7 jours max, 2–3 fois/j). Laisser la zone à l'air libre (sans film occlusif ni bouillotte directe par-dessus) et SE LAVER LES MAINS immédiatement au savon.",
      precaution:
        "~98 % de salicylate de méthyle (dérivé salicylé, famille de l'aspirine). Contre-indications absolues : allergie à l'aspirine/salicylés, asthme sensible à l'aspirine, traitement anticoagulant ou antiagrégant, troubles de coagulation/hémophilie, grossesse, allaitement, enfant et adolescent (< 15 ans, risque théorique de syndrome de Reye), eczéma/plaie. JAMAIS par voie interne (toxicité létale rapide !).",
      redFlag:
        "Appeler le 15 / centre antipoison en cas d'ingestion accidentelle (même faible quantité chez un enfant !) ou de signes d'intoxication (acouphènes, vertiges, nausées, hyperventilation). Consulter un médecin en cas de sciatique avec déficit moteur, douleur dorsale avec fièvre, traumatisme ou perte de contrôle urinaire.",
      approaches: ['Aromathérapie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-27',
    courseId: 'herboriste-aroma',
    par: 5,
    distanceMeters: 496,
    topicKey: 'menthe-poivree-cephalee-securite',
    title: 'Menthe poivrée : effet froid sous contrôle',
    categoryLabel: 'Céphalées & Sécurité Neurologique',
    scenario:
      "Un mal de tête de tension s'installe en fin de journée devant l'ordinateur. Vous gardez à portée de main de l'HE de menthe poivrée (Mentha × piperita), réputée pour son effet froid rapide sur les tempes.",
    steps: [
      {
        stepTitle: 'Bien doser loin des yeux',
        prompt:
          "Comment appliquer la menthe poivrée sur les tempes d'un adulte sain sans risquer de brûler les yeux ?",
        caddieHint:
          "Le menthol émet des vapeurs très piquantes qui remontent vite vers la cornée si l'on s'approche trop des sourcils.",
        options: [
          {
            id: 'ha-27-s1-a',
            label:
              "Tracer une longue ligne pure d'une tempe à l'autre juste au-dessus des sourcils et sur les paupières.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Les vapeurs de menthol et la migration vers l'œil provoquent des larmoiements intenses et une irritation brûlante immédiate.",
          },
          {
            id: 'ha-27-s1-b',
            label:
              "Masser 1 goutte diluée dans quelques gouttes d'huile végétale (ex. 4 à 9 gouttes, ou 1/2 c. à café pour peau sensible) uniquement sur les tempes à grande distance des yeux, puis se laver les mains.",
            isCorrect: true,
            feedback:
              "Exactement ! Effet froid ciblé et confortable, dilution protectrice et lavage des mains systématique.",
          },
          {
            id: 'ha-27-s1-c',
            label:
              "Imbiber un bandeau humide avec 20 gouttes pures et le laisser toute la nuit sur le front.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Très surdosé, risque d'hypothermie locale désagréable, brûlure cutanée et vapeur continue irritante pendant le sommeil.",
          },
          {
            id: 'ha-27-s1-d',
            label:
              "La déposer directement au coin interne de chaque œil pour agir directement sur le nerf optique.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Danger oculaire extrême ! Aucune huile essentielle ne s'approche jamais des yeux.",
          },
        ],
      },
      {
        stepTitle: 'Mémoriser les contre-indications absolues',
        prompt:
          "À quels membres de la famille faut-il INTERDIRE formellement l'huile essentielle de menthe poivrée ?",
        caddieHint:
          "Menthol + menthone exposent à un spasme respiratoire réflexe chez les tout-petits et à des risques neurologiques ou tensionnels ailleurs.",
        options: [
          {
            id: 'ha-27-s2-a',
            label:
              "Seulement aux personnes aux yeux bleus très clairs.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "La couleur des yeux n'a rien à voir ; les vraies contre-indications sont liées à l'âge, la grossesse, la neurologie et la tension.",
          },
          {
            id: 'ha-27-s2-b',
            label:
              "Aux bébés et jeunes enfants (< 6 ans : risque de spasme laryngé/apnée), femmes enceintes ou allaitantes, personnes épileptiques, hypertension non contrôlée et déficit en G6PD.",
            isCorrect: true,
            feedback:
              "Carton plein de sécurité ! Cette liste est l'un des piliers absolus de l'aromathérapie familiale.",
          },
          {
            id: 'ha-27-s2-c',
            label:
              "Uniquement aux bébés de moins d'un mois ; dès 3 mois on peut en mettre sur le thorax.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Surtout pas ! Chez le nourrisson et le jeune enfant (< 6 ans, voire 7 ans), le menthol sur le visage/cou/thorax peut provoquer un réflexe mortel d'apnée/spasme laryngé.",
          },
          {
            id: 'ha-27-s2-d',
            label:
              "Elle est conseillée aux femmes enceintes contre toutes les migraines durant les neuf mois.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Contre-indiquée chez la femme enceinte et allaitante (menthone cétonique, risque neurologique/utérin et baisse de lactation).",
          },
        ],
      },
      {
        stepTitle: 'Connaître le geste de secours oculaire',
        prompt:
          "Malheureusement, une trace de doigt non lavé touche le bord de l'œil qui pique terriblement. Quel geste d'urgence faites-vous ?",
        caddieHint:
          "Souvenez-vous de la solubilité : l'eau et l'huile essentielle ne se mélangent pas… utilisez ce qui la dissout !",
        options: [
          {
            id: 'ha-27-s3-a',
            label:
              "Rincer à l'eau glacée uniquement pendant 10 secondes en frottant fort la paupière.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "L'eau n'emporte pas l'huile essentielle hydrophobe et frotter l'enfonce dans la cornée, aggravant nettement la brûlure !",
          },
          {
            id: 'ha-27-s3-b',
            label:
              "Mettre quelques gouttes d'eau oxygénée ou de vinaigre blanc pour dissoudre le menthol.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Brûlure chimique grave de la cornée garantie ! Ne jamais approcher d'acide ou d'oxydant de l'œil.",
          },
          {
            id: 'ha-27-s3-c',
            label:
              "Garder l'œil fermé sans rien faire pendant 3 heures jusqu'à ce que la douleur passe.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "L'huile essentielle continue d'agresser la surface oculaire tant qu'elle n'est pas diluée et évacuée par un corps gras.",
          },
          {
            id: 'ha-27-s3-d',
            label:
              "Diluer aussitôt avec une huile végétale neutre (olive, tournesol, amande douce) sur une compresse propre en essuyant doucement vers l'extérieur (sans frotter), puis consulter si douleur ou rougeur persiste.",
            isCorrect: true,
            feedback:
              "Réflexe d'urgence parfait ! L'huile végétale capte instantanément les molécules lipophiles et calme l'irritation ; un avis médical/ophtalmo reste prudent ensuite.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Menthe poivrée (Mentha × piperita)',
      protocol:
        "Adulte sain uniquement : diluer 1 goutte d'HE de menthe poivrée dans 4 à 9 gouttes d'huile végétale (ou 1/2 c. à café pour peau sensible), masser très légèrement les tempes et la nuque à grande distance des yeux. Se laver les mains aussitôt. Compléter par : grand verre d'eau, pause d'écran, obscurité calme 15 min. En cas d'accident oculaire : compresse imbibée d'huile végétale alimentaire neutre, essuyer vers l'extérieur sans frotter.",
      precaution:
        "Contre-indications strictes (menthol + menthone) : nourrisson et enfant < 6 ans (risque de spasme de la glotte/convulsions), grossesse, allaitement, épilepsie, hypertension artérielle non contrôlée, antécédents cardiaques sévères, déficit en G6PD, peau lésée. Attention aussi à l'effet vasoconstricteur/froid sur de grandes surfaces.",
      redFlag:
        "Appeler le 15 en urgence devant un mal de tête brutal « en coup de tonnerre », une raideur de nuque + fièvre, des troubles visuels/de la parole, une faiblesse d'un membre, un traumatisme crânien, ou si la douleur oculaire / baisse de vue persiste après rinçage à l'huile végétale.",
      approaches: ['Aromathérapie', 'Hygiène de vie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-28',
    courseId: 'herboriste-aroma',
    par: 5,
    distanceMeters: 520,
    topicKey: 'millepertuis-interactions-cyp450',
    title: 'Millepertuis : double vigilance !',
    categoryLabel: 'Interactions Médicamenteuses',
    scenario:
      "Votre cousine, qui suit une contraception orale et un léger traitement prescrit par son cardiologue, pense acheter des gélules de millepertuis pour un petit coup de blues hivernal. Elle garde aussi du macérât huileux rouge de millepertuis pour l'été.",
    steps: [
      {
        stepTitle: 'Repérer l’interaction médicamenteuse majeure',
        prompt:
          "Pourquoi la prise interne de millepertuis (gélules, extraits, tisanes concentrées) est-elle si risquée sous traitement ?",
        caddieHint:
          "Le millepertuis accélère puissamment le « moteur de nettoyage » du foie (CYP450) : il fait disparaître trop vite de nombreux médicaments !",
        options: [
          {
            id: 'ha-28-s1-a',
            label:
              "Le millepertuis est un puissant inducteur enzymatique (CYP450 / P-gp) qui fait chuter l'efficacité de très nombreux médicaments vitaux (pilule, anticoagulants, traitements cardiaques, immunosuppresseurs…).",
            isCorrect: true,
            feedback:
              "Alerte médicale salvatrice ! Le risque inclut grossesse non désirée, thrombose, rejet de greffe ou syndrome sérotoninergique avec d'autres antidépresseurs.",
          },
          {
            id: 'ha-28-s1-b',
            label:
              "Il bloque simplement la vitamine C : il suffit de manger une orange avec la gélule.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rien à voir avec la vitamine C : il modifie profondément le métabolisme hépatique de dizaines de médicaments essentiels !",
          },
          {
            id: 'ha-28-s1-c',
            label:
              "Il ne réagit qu'avec les antibiotiques pris en piqûre, jamais avec la pilule ni les comprimés cardiaques.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Archifaux ! Les contraceptifs oraux, anticoagulants, digoxine et traitements cardiaques font partie des interactions les mieux documentées.",
          },
          {
            id: 'ha-28-s1-d',
            label:
              "Une plante disponible sans ordonnance en magasin bio ne peut jamais annuler l'effet d'un médicament prescrit.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Erreur capitale ! Le millepertuis est la preuve éclatante qu'une plante en vente libre peut provoquer des interactions médicamenteuses graves.",
          },
        ],
      },
      {
        stepTitle: 'Encadrer l’usage externe du macérât rouge',
        prompt:
          "En été, votre cousine applique du macérât huileux rouge de millepertuis sur une petite brûlure refroidie. Quelle règle de soleil s'impose ?",
        caddieHint:
          "C'est le pigment rouge rubis de la plante — l'hypéricine — qui rend la peau hyper-réactive à la lumière.",
        options: [
          {
            id: 'ha-28-s2-a',
            label:
              "Elle peut bronzer immédiatement au bord de la piscine : l'huile rouge filtre les rayons UV.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Brûlure phototoxique garantie ! Le macérât de millepertuis ne filtre pas les UV, il sensibilise la peau.",
          },
          {
            id: 'ha-28-s2-b',
            label:
              "L'hypéricine étant photosensibilisante, il ne faut absolument pas exposer la zone au soleil dans les 12 à 24 heures après l'application.",
            isCorrect: true,
            feedback:
              "Parfait ! Réserver le macérât de millepertuis au soir ou sous un vêtement opaque, puis rincer si exposition prévue.",
          },
          {
            id: 'ha-28-s2-c',
            label:
              "Il suffit d'attendre 10 minutes à l'ombre avant de sortir à midi.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Dix minutes sont très insuffisantes : la photosensibilisation dure de longues heures.",
          },
          {
            id: 'ha-28-s2-d',
            label:
              "En mélangeant le macérât avec de l'essence de citron, les deux effets s'annulent.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Au contraire, ils s'additionnent pour créer un cocktail doublement photosensibilisant !",
          },
        ],
      },
      {
        stepTitle: 'Adopter le bon arbitrage face au moral bas',
        prompt:
          "Quel conseil responsable donnez-vous finalement à votre cousine pour son moral hivernal ?",
        caddieHint:
          "Le dialogue avec le médecin/pharmacien protège ses traitements en cours ; la lumière du jour et le mouvement restent d'immenses alliés.",
        options: [
          {
            id: 'ha-28-s3-a',
            label:
              "Arrêter son traitement du cœur une semaine sur deux pour faire de la place au millepertuis.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Danger vital ! Ne jamais arrêter ni espacer un traitement médical sans décision du médecin.",
          },
          {
            id: 'ha-28-s3-b',
            label:
              "Prendre la gélule le soir et son médicament le matin pour être certain que les deux ne se croisent pas.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Inutile ! L'induction enzymatique hépatique dure plusieurs jours/semaines : espacer les prises de quelques heures ne change rien !",
          },
          {
            id: 'ha-28-s3-c',
            label:
              "Acheter deux boîtes de tisane concentrée plutôt que des gélules pour échapper aux enzymes du foie.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Même en tisane régulière concentrée, le millepertuis contient de l'hyperforine pouvant interagir avec les médicaments.",
          },
          {
            id: 'ha-28-s3-d',
            label:
              "Écarter le millepertuis interne sans accord explicite du médecin ou du pharmacien, et privilégier marche lumineuse matinale, sommeil régulier, vie sociale et bilan médical si la baisse de moral dure.",
            isCorrect: true,
            feedback:
              "Une sagesse clinique digne du club-house ! Efficace, sûre et respectueuse de ses prescriptions.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Millepertuis (Hypericum perforatum)',
      protocol:
        "Usage interne (baisse de moral légère à modérée) : réservé aux adultes SANS aucun autre traitement susceptible d'interagir, idéalement validé par un médecin ou pharmacien. Usage externe (macérât huileux rouge rubis) : petites brûlures refroidies ou irritations légères, peau intacte, le soir exclusivement (aucune exposition UV 12–24 h).",
      precaution:
        "INTERACTIONS MAJEURES (inducteur puissant CYP3A4/CYP2C9/CYP2C19 et P-gp) : contraceptifs oraux (risque d'échec/grossesse), anticoagulants (AVK/AOD), digoxine, immunosuppresseurs (ciclosporine, tacrolimus), anti-VIH/antiviraux, chimiothérapies, antidépresseurs ISRS/IMAO (risque de syndrome sérotoninergique grave !), certains antiépileptiques et théophylline. Espacer les prises dans la journée NE SUPPRIME PAS l'interaction.",
      redFlag:
        "Consulter rapidement un médecin devant une tristesse profonde durant plus de 2 semaines, perte d'élan vital, insomnie sévère, idées noires (en France, appeler le 3114 gratuitement 24 h/24) ou signe d'aggravation d'une maladie sous traitement.",
      approaches: ['Phytothérapie', 'Hygiène de vie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-29',
    courseId: 'herboriste-aroma',
    par: 5,
    distanceMeters: 472,
    topicKey: 'sauge-officinale-securite',
    title: 'Sauge officinale : précautions impératives',
    categoryLabel: 'Plantes Hormono-Actives & Toxicité',
    scenario:
      "Une femme de 55 ans souffre de bouffées de chaleur nocturnes. Elle a des antécédents familiaux très proches de cancer du sein et demande à son amie de lui ramener de l'huile essentielle de sauge officinale ou de faire une cure intense de tisane.",
    steps: [
      {
        stepTitle: 'Reconnaître la dangerosité de l’HE de sauge officinale',
        prompt:
          "Pourquoi l'huile essentielle de sauge officinale (Salvia officinalis) est-elle strictement exclue de l'armoire familiale ?",
        caddieHint:
          "En France, son niveau de risque est tel que sa vente obéit à une restriction légale spécifique en pharmacie !",
        options: [
          {
            id: 'ha-29-s1-a',
            label:
              "Riche en thuyone (cétone neurotoxique et abortive), elle est réservée au monopole pharmaceutique en France et interdite en automédication familiale.",
            isCorrect: true,
            feedback:
              "Exactement ! Crises convulsives, neurotoxicité et effets abortifs justifient cette restriction très stricte (à ne pas confondre avec la sauge sclarée, bien différente mais elle aussi hormono-active).",
          },
          {
            id: 'ha-29-s1-b',
            label:
              "Seulement parce qu'elle sent trop fort le rôti de porc dans la maison.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "C'est sa haute concentration en thuyone neurotoxique qui pose un vrai danger médical.",
          },
          {
            id: 'ha-29-s1-c',
            label:
              "Ce n'est qu'une légende : elle est vendue librement pour les bébés au rayon infusions.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Archifaux et très dangereux ! L'HE de Salvia officinalis figure parmi les huiles essentielles interdites en vente libre hors pharmacie en France.",
          },
          {
            id: 'ha-29-s1-d',
            label:
              "Parce qu'elle perd tout son parfum au bout de 48 heures.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Au contraire, son odeur camphrée/thuyonée reste très tenace — le problème est purement toxicologique.",
          },
        ],
      },
      {
        stepTitle: 'Évaluer même la tisane face à l’hormono-dépendance',
        prompt:
          "Même sans huile essentielle, pourquoi doit-on écarter une cure prolongée de tisane ou de gélules de sauge officinale chez cette patiente ?",
        caddieHint:
          "La plante entière exerce aussi une activité œstrogénique douce et contient de faibles traces de thuyone.",
        options: [
          {
            id: 'ha-29-s2-a',
            label:
              "Aucune restriction : la tisane n'a absolument jamais d'effet hormonal.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Inexact ! Les cures concentrées/prolongées de sauge officinale sont contre-indiquées en cas d'antécédent ou risque élevé hormono-dépendant (sein, utérus, ovaire), grossesse, allaitement et épilepsie.",
          },
          {
            id: 'ha-29-s2-b',
            label:
              "La sauge officinale possède une activité œstrogénomimétique et des traces de thuyone : prudence/contre-indication en cure dans un terrain à risque hormono-dépendant.",
            isCorrect: true,
            feedback:
              "Parfaite cohérence ! Une petite feuille occasionnelle en cuisine diffère d'une cure thérapeutique quotidienne contre les bouffées de chaleur.",
          },
          {
            id: 'ha-29-s2-c',
            label:
              "Uniquement parce qu'elle tache définitivement la théière en porcelaine.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "La vraie priorité réside dans ses effets hormonaux et neurologiques.",
          },
          {
            id: 'ha-29-s2-d',
            label:
              "Parce qu'elle empêche de dormir en contenant autant de caféine que l'expresso.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "La sauge officinale ne contient pas de caféine.",
          },
        ],
      },
      {
        stepTitle: 'Proposer un accompagnement sans phyto-œstrogènes',
        prompt:
          "Quelles mesures concrètes et sans risque pouvez-vous recommander à cette femme ?",
        caddieHint:
          "On évite aussi houblon, trèfle rouge, soja concentré et cyprès : cap sur le mode de vie rafraîchissant et l'avis médical adapté.",
        options: [
          {
            id: 'ha-29-s3-a',
            label:
              "Remplacer la sauge par un concentré de trèfle rouge, de houblon et d'actée à grappes sans en parler au médecin.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Trèfle rouge et houblon apportent eux aussi des phyto-œstrogènes contre-indiqués sans validation médicale spécialisée !",
          },
          {
            id: 'ha-29-s3-b',
            label:
              "Boire un verre de vin rouge chaud et manger épicé au dîner pour « évacuer la chaleur ».",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Alcool, plats très épicés et boissons brûlantes sont justement les déclencheurs majeurs des bouffées de chaleur !",
          },
          {
            id: 'ha-29-s3-c',
            label:
              "Chambre fraîche, vêtements en couches respirantes (lin/coton), limitation d'alcool/café/épices fortes le soir, respiration lente lors des bouffées, et consultation médicale pour solutions non hormonales validées.",
            isCorrect: true,
            feedback:
              "Superbe approche globale, humaine et rigoureuse ! Elle soulage concrètement le quotidien tout en respectant pleinement la prévention.",
          },
          {
            id: 'ha-29-s3-d',
            label:
              "Utiliser en cachette de l'HE de sauge sclarée en massage quotidien sur le ventre.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "La sauge sclarée (Salvia sclarea) a elle aussi des propriétés œstrogénomimétiques (sclaréol) et doit être écartée dans ce contexte !",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Sauge officinale (Salvia officinalis)',
      protocol:
        "En cuisine (aromatique occasionnelle) : sans risque chez l'adulte sain. En phytothérapie (sueur excessive, bouffées de chaleur hors toute contre-indication) : uniquement en cure courte validée par un médecin/pharmacien (tisane légère : 1 à 2 g/tasse, 1 à 2 tasses/jour max 2 semaines). En cas de terrain hormono-sensible : écarter toutes les sauges/phyto-œstrogènes et privilégier fraîcheur nocturne, fibres naturelles (coton, lin), éviction alcool/café/épices et options médicales non hormonales.",
      precaution:
        "HE de Salvia officinalis = MONOPOLE PHARMACEUTIQUE en France (forte teneur en thuyone : neurotoxique, épileptogène, abortive) : interdite en automédication. Même la plante en cure/extraits (et la sauge sclarée Salvia sclarea) est contre-indiquée en cas d'antécédent ou haut risque de cancer hormono-dépendant, grossesse, allaitement et épilepsie.",
      redFlag:
        "Consulter un médecin en cas de sueurs nocturnes abondantes inhabituelles (hors ménopause claire) avec fièvre ou perte de poids, palpitations sévères, saignements gynécologiques après la ménopause ou détection d'une masse/changement mammaire.",
      approaches: ['Phytothérapie', 'Hygiène de vie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-30',
    courseId: 'herboriste-aroma',
    par: 5,
    distanceMeters: 463,
    topicKey: 'reine-des-pres-vs-harpagophytum',
    title: 'Reine-des-prés ou harpagophytum ?',
    categoryLabel: 'Confort Articulaire & Interactions',
    scenario:
      "Pour des raideurs matinales légères aux doigts et aux genoux, un couple de seniors souhaite comparer la reine-des-prés et l'harpagophytum. Madame est allergique à l'aspirine ; Monsieur a des brûlures d'estomac fréquentes et un antécédent d'ulcère.",
    steps: [
      {
        stepTitle: 'Examiner le profil de la reine-des-prés',
        prompt:
          "Pourquoi Madame (allergique à l'aspirine) ne doit-elle pas prendre de reine-des-prés ?",
        caddieHint:
          "Le nom même de l'aspirine provient historiquement d'un ancien nom botanique de la reine-des-prés (Spiraea) !",
        options: [
          {
            id: 'ha-30-s1-a',
            label:
              "La reine-des-prés (Filipendula ulmaria) contient des dérivés salicylés (précurseurs d'acide salicylique) : contre-indiquée en cas d'allergie à l'aspirine ou d'anticoagulants.",
            isCorrect: true,
            feedback:
              "Culture et sécurité au sommet ! Elle doit absolument écarter la reine-des-prés, même en simple tisane.",
          },
          {
            id: 'ha-30-s1-b',
            label:
              "Elle est totalement interdite aux femmes de plus de 50 ans, même sans allergie.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Ce n'est pas l'âge qui contre-indique mais bien l'allergie aux salicylés/aspirine, les anticoagulants et l'insuffisance rénale.",
          },
          {
            id: 'ha-30-s1-c',
            label:
              "Seulement parce que son parfum floral donne systématiquement la nausée.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Le motif est immuno-allergique (salicylates) et hémorragique (anticoagulants).",
          },
          {
            id: 'ha-30-s1-d',
            label:
              "Pas de souci en tisane : seuls les comprimés contiennent des dérivés salicylés.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Faux ! Les sommités fleuries en infusion contiennent bel et bien les dérivés salicylés responsables des réactions allergiques.",
          },
        ],
      },
      {
        stepTitle: 'Examiner le profil de l’harpagophytum',
        prompt:
          "Pourquoi Monsieur (antécédent d'ulcère et brûlures d'estomac) doit-il éviter l'harpagophytum sans feu vert médical ?",
        caddieHint:
          "Cette racine amère du désert stimule aussi les sécrétions gastriques et biliaires.",
        options: [
          {
            id: 'ha-30-s2-a',
            label:
              "Parce que l'harpagophytum rend les dents bleues dès la première tasse.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Inexact ; le problème réel concerne la muqueuse digestive et la vésicule biliaire.",
          },
          {
            id: 'ha-30-s2-b',
            label:
              "Il stimule les sécrétions acides/biliaires et peut irriter la paroi digestive : contre-indiqué en cas d'ulcère gastrique/duodénal, gastrite aiguë ou calculs biliaires.",
            isCorrect: true,
            feedback:
              "Très rigoureux ! Même chez un adulte sans ulcère, l'harpagophytum se prend toujours au cours d'un repas (jamais à jeun).",
          },
          {
            id: 'ha-30-s2-c',
            label:
              "Il guérit au contraire instantanément les ulcères grâce à son amertume.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Faux et dangereux ! L'amertume irrite et aggrave la sécrétion acide en cas d'ulcère actif.",
          },
          {
            id: 'ha-30-s2-d',
            label:
              "Parce qu'il contient plus de vitamine C qu'un kilo de kiwis.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Ce sont les harpagosides (iridoïdes) qui sont responsables de son action, pas la vitamine C.",
          },
        ],
      },
      {
        stepTitle: 'Construire une stratégie articulaire globale sûre',
        prompt:
          "Que conseillez-vous au couple pour soulager leurs raideurs matinales sans cumuler de risques ?",
        caddieHint:
          "Les articulations arthrosiques non enflammées adorent le mouvement doux régulier, la chaleur douce et la coordination avec le pharmacien.",
        options: [
          {
            id: 'ha-30-s3-a',
            label:
              "Doubler la dose d'ibuprofène en même temps qu'un mélange reine-des-prés + harpagophytum.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Cocktail catastrophique ! Cumuler AINS, dérivés salicylés et harpagophytum multiplie le risque d'hémorragie digestive, d'allergie et d'atteinte rénale.",
          },
          {
            id: 'ha-30-s3-b',
            label:
              "S'immobiliser complètement dans un fauteuil toute la journée pour ne plus user le cartilage.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "L'immobilité aggrave la raideur, la perte musculaire et la douleur articulaire : le cartilage a besoin de mouvement doux pour se nourrir.",
          },
          {
            id: 'ha-30-s3-c',
            label:
              "Ne rien dire au médecin traitant pour éviter de le déranger avec des plantes.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Il faut toujours signaler ses plantes et compléments au médecin et au pharmacien pour éviter les interactions silencieuses.",
          },
          {
            id: 'ha-30-s3-d',
            label:
              "Valider tout choix de plante avec leur médecin/pharmacien selon leurs terrains, et privilégier échauffement matinal doux, marche régulière, exercices de mobilité, et chaleur sèche modérée sur les raideurs froides.",
            isCorrect: true,
            feedback:
              "Une approche senior irréprochable ! Le duo hygiène de mouvement + vérification médicale protège l'estomac, les reins et le plaisir de bouger.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Reine-des-prés (Filipendula ulmaria) vs Harpagophytum (H. procumbens)',
      protocol:
        "Hors contre-indications (et avis pharmacien) : Reine-des-prés (sommités fleuries, ne JAMAIS faire bouillir au-delà de 85–90 °C pour préserver les dérivés salicylés) : 1 à 2 c. à café/tasse, couvert 10 min. Harpagophytum (racine en extrait standardisé) : à prendre IMPÉRATIVEMENT pendant les repas pour ménager l'estomac, en cure encadrée de quelques semaines.",
      precaution:
        "Reine-des-prés : contre-indiquée en cas d'allergie à l'aspirine/salicylés, anticoagulants, enfant/ado, insuffisance rénale ou cardiaque sévère (diurétique). Harpagophytum : contre-indiqué en cas d'ulcère gastrique/duodénal, gastrite aiguë, calculs biliaires ; prudence sous anticoagulants ou antidiabétiques. Ne jamais cumuler avec AINS (ibuprofène, aspirine) sans avis médical.",
      redFlag:
        "Consulter un médecin devant une articulation subitement gonflée, rouge, chaude et très douloureuse (avec ou sans fièvre), un réveil nocturne systématique par la douleur, un blocage articulaire ou des selles noires/douleurs gastriques sévères sous anti-inflammatoires.",
      approaches: ['Phytothérapie', 'Hygiène de vie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-31',
    courseId: 'herboriste-aroma',
    par: 5,
    distanceMeters: 454,
    topicKey: 'vigne-rouge-marronnier-veines',
    title: 'Jambes lourdes sous la chaleur',
    categoryLabel: 'Circulation & Retour Veineux',
    scenario:
      "Durant la canicule, un voisin sent ses chevilles un peu gonflées et ses jambes lourdes le soir. Il a lu des conseils sur la vigne rouge et le marronnier d'Inde, et pense ramasser quelques marrons crus au parc pour se faire une décoction.",
    steps: [
      {
        stepTitle: 'Connaître la toxicité du marron cru',
        prompt:
          "Quelle différence cruciale sépare la vigne rouge et le marronnier d'Inde préparé maison ?",
        caddieHint:
          "Si la feuille de vigne rouge s'infuse paisiblement, la graine brute du marronnier du parc contient des saponines irritantes toxiques !",
        options: [
          {
            id: 'ha-31-s1-a',
            label:
              "Les feuilles séchées de vigne rouge s'infusent en sécurité (hors précautions), mais les marrons d'Inde crus/maison sont TOXIQUES : seule l'utilisation d'extraits pharmaceutiques standardisés en aescine est sûre.",
            isCorrect: true,
            feedback:
              "Intervention vitale ! Les marrons d'Inde crus provoquent troubles digestifs sévères, irritation rénale et hémolyse s'ils sont ingérés maison.",
          },
          {
            id: 'ha-31-s1-b',
            label:
              "On peut griller les marrons d'Inde du parc comme des châtaignes comestibles pour la circulation.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Confusion très dangereuse ! Le marron d'Inde (Aesculus hippocastanum) n'est pas une châtaigne (Castanea sativa) et reste toxique.",
          },
          {
            id: 'ha-31-s1-c',
            label:
              "La vigne rouge est très toxique en tisane mais les marrons crus sont doux.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "C'est totalement l'inverse ! La feuille de vigne rouge bio est réputée douce et riche en polyphénols protecteurs.",
          },
          {
            id: 'ha-31-s1-d',
            label:
              "Il faut boire du vin rouge à chaque repas pour avoir les mêmes bienfaits que la tisane de feuilles.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Faux ! L'alcool est vasodilatateur : il accentue au contraire la dilatation veineuse, les jambes lourdes et les bouffées de chaleur.",
          },
        ],
      },
      {
        stepTitle: 'Vérifier les précautions médicamenteuses',
        prompt:
          "Avant d'associer une infusion de vigne rouge ou un extrait standardisé de marronnier d'Inde, que vérifier avec le pharmacien ?",
        caddieHint:
          "Ces actifs interagissent potentiellement avec les traitements qui modifient la fluidité du sang ou sollicitent le foie/les reins.",
        options: [
          {
            id: 'ha-31-s2-a',
            label:
              "Vérifier l'absence de traitement anticoagulant/antiagrégant, de pathologie rénale/hépatique ou digestive sévère, de grossesse ou d'allaitement.",
            isCorrect: true,
            feedback:
              "Excellent réflexe ! L'aescine et les extraits veineux demandent toujours un check-up simple si un traitement est en cours.",
          },
          {
            id: 'ha-31-s2-b',
            label:
              "Aucune vérification : les veinotoniques végétaux ne croisent jamais la route d'un anticoagulant.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Faux : le marronnier d'Inde notamment présente une interaction possible de potentialisation avec les anticoagulants.",
          },
          {
            id: 'ha-31-s2-c',
            label:
              "Vérifier uniquement la couleur de ses chaussettes.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "En revanche, des bas de compression prescrits et adaptés à la taille restent un traitement de référence !",
          },
          {
            id: 'ha-31-s2-d',
            label:
              "Arrêter immédiatement son traitement pour le cœur avant la cure estivale.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Ne jamais arrêter un traitement prescrit pour une cure de confort veineux !",
          },
        ],
      },
      {
        stepTitle: 'Poser le socle mécanique & repérer l’urgence',
        prompt:
          "Quelle combinaison d'hygiène de vie est indispensable — et quel signe doit au contraire amener à consulter en urgence ?",
        caddieHint:
          "Le muscle du mollet agit comme une pompe ; un mollet gonflé D'UN SEUL CÔTÉ, chaud et douloureux n'est jamais une simple « lourdeur ».",
        options: [
          {
            id: 'ha-31-s3-a',
            label:
              "Bains de pieds très chauds chaque soir et assise jambes croisées pour faire circuler.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Chaleur et jambes croisées dilatent les veines et compriment le retour veineux : c'est exactement ce qui aggrave la gêne !",
          },
          {
            id: 'ha-31-s3-b',
            label:
              "Rester alité sans bouger tout l'été et appliquer de la chaleur sèche sur un mollet gonflé unilatéral.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "L'immobilité favorise la thrombose veineuse (phlébite) ! Un mollet unilatéral gonflé/chaud exige un avis médical urgent, jamais de massage appuyé ni de chaleur.",
          },
          {
            id: 'ha-31-s3-c',
            label:
              "Ne jamais boire d'eau pour éviter que les chevilles ne gonflent.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Se déshydrater en canicule épaissit le sang et augmente au contraire le risque de malaise et de thrombose.",
          },
          {
            id: 'ha-31-s3-d',
            label:
              "Marche régulière, jet d'eau fraîche de bas en haut, jambes surélevées, hydratation, bas de compression si besoin — et consulter en urgence devant un mollet unilatéral gonflé, chaud, rouge et douloureux (phlébite).",
            isCorrect: true,
            feedback:
              "Parcours irréprochable ! Vous associez prévention efficace, botanique sûre et détection d'urgence vasculaire.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Vigne rouge (Vitis vinifera) & Marronnier d’Inde (Aesculus hippocastanum)',
      protocol:
        "Vigne rouge (feuilles rouges séchées bio) : infuser 1 c. à soupe dans 250 mL d'eau frémissante 10 min à couvert (2 tasses/jour en cure courte hors contre-indication). Marronnier d'Inde : UNIQUEMENT en extrait standardisé en aescine de pharmacie (jamais de décoction/ingestion de marrons ramassés !). Socle quotidien : marche (pompe plantaire/mollet), douche fraîche ascendante, jambes surélevées 15 min, vêtements non serrés, hydratation et compression veineuse prescrite.",
      precaution:
        "Marron d'Inde brut = TOXIQUE (saponines hémolytiques, troubles digestifs graves, confusion possible avec la châtaigne). Prudence/avis médical sous anticoagulants, antiagrégants, grossesse/allaitement, insuffisance rénale/hépatique ou antécédents gastriques sévères.",
      redFlag:
        "Consulter EN URGENCE (ou appeler le 15 si essoufflement/douleur thoracique = risque d'embolie pulmonaire !) devant un mollet gonflé d'un seul côté, rouge, chaud, induré ou douloureux à la marche (suspicion de phlébite / thrombose veineuse profonde). Ne pas masser un mollet suspect !",
      approaches: ['Phytothérapie', 'Hygiène de vie', 'Gestes doux'],
    },
  },
  {
    id: 'ha-32',
    courseId: 'herboriste-aroma',
    par: 5,
    distanceMeters: 505,
    topicKey: 'regle-or-dilution-he',
    title: 'La règle d’or absolue des huiles essentielles',
    categoryLabel: 'Fondamentaux & Sécurité',
    scenario:
      "Votre jeune voisine vient d'acheter son tout premier coffret de 5 huiles essentielles. Avant qu'elle ne verse des gouttes directement dans l'eau de son bain ou dans une tisane, vous lui offrez un « cours express sur le green » des 3 règles d'or.",
    steps: [
      {
        stepTitle: 'Maîtriser la règle physique de non-solubilité',
        prompt:
          "Que se passe-t-il réellement quand on verse des gouttes d'huile essentielle dans l'eau d'un bain ou une tasse de tisane ?",
        caddieHint:
          "Ce sont des extraits hydrophobes (lipophiles) : eau et huile essentielle restent deux mondes séparés.",
        options: [
          {
            id: 'ha-32-s1-a',
            label:
              "Elles ne sont pas solubles dans l'eau : elles flottent pures en surface et provoquent un contact concentré potentiellement brûlant sur la peau, les muqueuses intimes ou la gorge.",
            isCorrect: true,
            feedback:
              "Règle n°1 gravée dans le marbre ! Dans un bain, il faut un dispersant adapté (base neutre, gel douche neutre ou lait gras en poudre, etc.) — jamais l'eau seule.",
          },
          {
            id: 'ha-32-s1-b',
            label:
              "Elles se dissolvent instantanément à 100 % dès que l'eau dépasse 40 °C.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Faux ! Même bouillante, l'eau ne dissout pas les huiles essentielles ; elle en vaporise juste une partie tout en laissant des gouttes brûlantes en surface.",
          },
          {
            id: 'ha-32-s1-c',
            label:
              "Elles coulent tout au fond de la baignoire sans jamais toucher le corps.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "La plupart sont plus légères que l'eau et restent donc juste à la surface au contact direct de la peau et des muqueuses.",
          },
          {
            id: 'ha-32-s1-d',
            label:
              "Ajouter un glaçon dans l'eau suffit à émulsionner n'importe quelle huile essentielle.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Un glaçon ne crée aucune émulsion chimique ; il faut impérativement un corps gras ou un tensioactif/dispersant adapté.",
          },
        ],
      },
      {
        stepTitle: 'Calculer une dilution cutanée sécurisée',
        prompt:
          "En gardant le repère pratique d'environ 30 gouttes par mL (flacon de 10 mL ≈ 300 gouttes), quelle dilution correspond à un soin doux de 1 % (visage adulte) et 2 % (corps adulte) ?",
        caddieHint:
          "1 % de 300 gouttes = 3 gouttes ! La sobriété fait toute la sécurité en aromathérapie.",
        options: [
          {
            id: 'ha-32-s2-a',
            label:
              "30 gouttes pour 1 % et 60 gouttes pour 2 % dans 10 mL d'huile végétale.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Erreur d'un facteur 10 ! 30 gouttes dans 10 mL font 10 %, et 60 gouttes font 20 % — beaucoup trop fort pour le visage ou tout le corps !",
          },
          {
            id: 'ha-32-s2-b',
            label:
              "1 goutte dans 10 mL équivaut à 20 % parce que les huiles essentielles sont très lourdes.",
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Calcul erroné : 1 goutte dans 10 mL (~300 gouttes) représente environ 0,3 %.",
          },
          {
            id: 'ha-32-s2-c',
            label:
              "Environ 3 gouttes dans 10 mL d'huile végétale pour 1 % (visage), et environ 6 gouttes dans 10 mL pour 2 % (corps adulte).",
            isCorrect: true,
            feedback:
              "Arithmétique impeccable ! (Et pour une cuillère à café de 5 mL, comptez 1 goutte ≈ 0,7 % pour le visage, ou 2 à 3 gouttes ≈ 1,5 à 2 % pour le corps).",
          },
          {
            id: 'ha-32-s2-d',
            label:
              "Moitié huile essentielle, moitié huile végétale (50/50) pour toute application quotidienne.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Extrêmement surdosé ! 50 % provoque irritations, sensibilisations allergiques et surcharges hépatiques/neurologiques selon la plante.",
          },
        ],
      },
      {
        stepTitle: 'Valider la tolérance avant de commencer',
        prompt:
          "Quel ultime réflexe de prudence conseillez-vous à votre voisine avant d'utiliser une huile essentielle nouvelle sur sa peau ?",
        caddieHint:
          "Une petite goutte diluée posée sur une zone de peau fine et discrète permet d'anticiper sereinement une allergie.",
        options: [
          {
            id: 'ha-32-s3-a',
            label:
              "En badigeonner directement le cou et le visage le soir même d'une fête.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Risque maximal de réaction allergique visible le lendemain matin !",
          },
          {
            id: 'ha-32-s3-b',
            label:
              "Réaliser un test de tolérance au pli du coude avec 1 goutte diluée dans de l'huile végétale, puis attendre 24 à 48 heures sans rougeur ni démangeaison.",
            isCorrect: true,
            feedback:
              "Eagle final sur ce Par 5 ! Vous venez de transmettre le trio gagnant de l'aromathérapie sûre : non-solubilité, juste dilution et test préalable.",
          },
          {
            id: 'ha-32-s3-c',
            label:
              "Tester une goutte pure à l'intérieur de la paupière pour vérifier si elle pique.",
            isCorrect: false,
            hazard: 'water',
            feedback:
              "DANGER OCULAIRE ABSOLU ! Jamais d'HE dans les yeux, ni diluée ni pure.",
          },
          {
            id: 'ha-32-s3-d',
            label:
              "Sentir le bouchon 2 secondes suffit à garantir l'absence totale d'allergie cutanée.",
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Une allergie cutanée retardée (dermatite de contact) ne se révèle absolument pas en sentant le bouchon.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Les règles d’or universelles des huiles essentielles',
      protocol:
        "1) Non solubles dans l'eau : toujours disperser dans une huile végétale (cutané) ou une base neutre dédiée (bain). 2) Repères de dilution (1 mL ≈ 25 à 35 gouttes, base pratique 30 gouttes/mL) : visage/peau sensible = 0,5–1 % (1–3 gouttes dans 10 mL d'HV) ; corps adulte = 2–3 % (6–9 gouttes dans 10 mL) ; action très localisée courte = 5 % (15 gouttes dans 10 mL). 3) Test cutané : 1 goutte diluée au pli du coude, observer 24–48 h. 4) Jamais dans les yeux, conduit auditif, narines ni muqueuses intimes.",
      precaution:
        "Vérifier systématiquement : nom latin complet, organe producteur, chémotype (CT), lot et date de péremption. Conserver debout, flacon fermé, à l'abri de la chaleur, de la lumière et HORS DE PORTÉE DES ENFANTS (bouchon sécurité !). Précautions majeures obligatoires : grossesse, allaitement, enfants (< 6 ans), asthme, épilepsie, traitements chroniques (anticoagulants, etc.).",
      redFlag:
        "En cas d'ingestion accidentelle (surtout enfant), de brûlure étendue, de contact oculaire persistant après rinçage à l'huile végétale ou de réaction allergique grave (urticaire généralisée, gonflement des lèvres/langue, gêne respiratoire), appeler immédiatement le 15 / 112 ou le centre antipoison en gardant le flacon sous les yeux.",
      approaches: ['Aromathérapie', 'Gestes doux', 'Hygiène de vie'],
    },
  },
];
