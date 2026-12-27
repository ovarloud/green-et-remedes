import type { GolfCase } from '../../types/game';

export const MAUX_QUOTIDIEN_CASES: GolfCase[] = [
  // =========================================================================
  // PAR 3 (8 cas : mq-01 à mq-08) — 1 étape : geste / remède prioritaire
  // =========================================================================
  {
    id: 'mq-01',
    courseId: 'maux-quotidien',
    par: 3,
    distanceMeters: 125,
    topicKey: 'piqure-moustique-tigre',
    title: 'Piqûre de moustique tigre sur la terrasse',
    categoryLabel: 'Petits bobos d’été',
    scenario:
      'En fin d’après-midi, après avoir arrosé les tomates en Provence, vous sentez deux piqûres très vives sur la cheville. Un petit moustique noir et blanc s’envole et la démangeaison monte aussitôt.',
    steps: [
      {
        stepTitle: 'Coup d’approche : calmer la piqûre',
        prompt:
          'Après avoir lavé la zone à l’eau fraîche et au savon, quel réflexe naturel privilégiez-vous pour apaiser rapidement le bouton sans abîmer la peau ?',
        caddieHint:
          'Le moustique tigre adore les chevilles à la tombée du jour : pensez au froid doux et à une lavande différente de la lavande officinale, spécialement réputée pour les piqûres.',
        options: [
          {
            id: 'mq-01-s1-a',
            label:
              'Gratter fermement en faisant une croix avec l’ongle pour distraire la douleur.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Gratter abîme l’épiderme, diffuse la salive irritante et favorise une surinfection bactérienne locale.',
          },
          {
            id: 'mq-01-s1-b',
            label:
              'Poser un linge frais puis appliquer 1 goutte d’huile essentielle de lavande aspic diluée dans un peu d’huile de calendula.',
            isCorrect: true,
            feedback:
              'Bravo ! Le froid ralentit la réaction inflammatoire et la lavande aspic apaise efficacement la démangeaison. La dilution dans le calendula ménage les peaux sensibles.',
          },
          {
            id: 'mq-01-s1-c',
            label:
              'Tamponner la cheville avec du jus de citron pur avant de retourner au soleil.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Le citron est acide sur une peau irritée et photosensibilisant : au soleil, il risque de provoquer des brûlures et des taches brunes durables.',
          },
          {
            id: 'mq-01-s1-d',
            label:
              'Appliquer directement un glaçon nu pendant 20 minutes pour anesthésier la zone.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'La glace directement sur la peau pendant une longue durée peut créer une brûlure par le froid. Il faut toujours intercaler un linge propre.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Piqûre de moustique tigre',
      protocol:
        'Laver immédiatement à l’eau fraîche et au savon doux, puis appliquer une compresse froide (linge humide ou poche de froid protégée) 5 à 10 minutes. Appliquer ensuite 1 goutte d’huile essentielle de lavande aspic (Lavandula latifolia) diluée dans 1 à 2 gouttes d’huile végétale de calendula, jusqu’à 3 fois par jour pendant 48 h. À défaut, un gel d’aloe vera frais ou un peu de vinaigre de cidre dilué soulage ponctuellement.',
      precaution:
        'La lavande aspic contient du camphre et du 1,8-cinéole : contre-indiquée chez la femme enceinte ou allaitante, l’enfant de moins de 7 ans, ainsi qu’en cas d’épilepsie ou d’asthme sans avis médical. Éviter les huiles essentielles d’agrumes avant exposition au soleil. Ne pas laisser d’eau stagnante dans les soucoupes du jardin.',
      redFlag:
        'Consulter sans tarder en cas de fièvre élevée, maux de tête intenses, douleurs musculaires ou articulaires dans les jours qui suivent (surveillance dengue/chikungunya dans le Sud), de placard rouge chaud qui s’étend vite ou de signe allergique généralisé (œdème du visage, gêne respiratoire : appeler le 15).',
      approaches: ['Aromathérapie', 'Gestes doux'],
    },
  },
  {
    id: 'mq-02',
    courseId: 'maux-quotidien',
    par: 3,
    distanceMeters: 138,
    topicKey: 'ecchymose-bleu-choc',
    title: 'Bleu sur le tibia contre la brouette',
    categoryLabel: 'Petits bobos du jardin',
    scenario:
      'En rentrant le sac de terreau vers le cabanon, votre tibia heurte le bord métallique de la brouette. Une petite bosse violacée se forme rapidement, mais la peau reste intacte et vous marchez normalement.',
    steps: [
      {
        stepTitle: 'Coup d’approche : limiter l’hématome',
        prompt:
          'Quelle prise en charge immédiate et naturelle permet de freiner le bleu et d’apaiser la sensibilité locale ?',
        caddieHint:
          'Sur un choc récent avec peau fermée, resserrez d’abord les petits vaisseaux avant de miser sur la grande plante des coups et des bosses.',
        options: [
          {
            id: 'mq-02-s1-a',
            label:
              'Poser une bouillotte bien chaude pour dissoudre tout de suite le sang accumulé.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La chaleur dilate les vaisseaux et risque d’aggraver le saignement sous-cutané et l’œdème dans les premières 48 heures.',
          },
          {
            id: 'mq-02-s1-b',
            label:
              'Masser vigoureusement la bosse avec le pouce pour « casser » le bleu dès le choc.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Appuyer fort juste après le choc fragilise davantage les capillaires lésés et augmente la douleur.',
          },
          {
            id: 'mq-02-s1-c',
            label:
              'Appliquer du froid protégé d’un linge pendant 10 à 15 min, puis un gel d’arnica (ou de l’hélichryse italienne diluée dans l’arnica) sur peau intacte.',
            isCorrect: true,
            feedback:
              'Exact ! Le froid calme l’œdème par vasoconstriction, puis l’arnica ou l’hélichryse italienne aident à résorber l’ecchymose tout en douceur.',
          },
          {
            id: 'mq-02-s1-d',
            label:
              'Poser un cataplasme d’alcool camphré pur sous un film plastique toute la nuit.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un pansement occlusif alcoolisé irrite fortement la peau et favorise un passage excessif de camphre, inutile et risqué.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Ecchymose / bleu après petit choc',
      protocol:
        'Appliquer une poche de froid enveloppée dans un torchon propre 10 à 15 minutes (renouveler toutes les 2 heures le premier jour) en surélevant légèrement la jambe. Puis masser très légèrement avec un gel ou un macérât huileux d’arnica montana 2 à 3 fois par jour pendant 4 à 5 jours. Pour accélérer la résorption, on peut ajouter 1 à 2 gouttes d’HE d’hélichryse italienne (immortelle) diluée à 5–10 % dans l’huile végétale d’arnica.',
      precaution:
        'Ne jamais appliquer d’arnica sur une plaie ouverte, une éraflure ou près des yeux (risque d’irritation). Prudence avec l’hélichryse italienne par voie cutanée répétée ou étendue chez les personnes sous anticoagulants ou aspirine, ainsi qu’en cas de grossesse, d’allaitement ou chez le jeune enfant.',
      redFlag:
        'Consulter si l’hématome devient très tendu, volumineux et extrêmement douloureux, s’il empêche de poser le pied, si des bleus apparaissent sans choc, ou après tout choc important (notamment à la tête ou au ventre) chez une personne sous anticoagulants.',
      approaches: ['Gestes doux', 'Phytothérapie', 'Aromathérapie'],
    },
  },
  {
    id: 'mq-03',
    courseId: 'maux-quotidien',
    par: 3,
    distanceMeters: 118,
    topicKey: 'brulure-superficielle-four',
    title: 'Petite brûlure au bord du plat à gratin',
    categoryLabel: 'Premiers gestes maison',
    scenario:
      'En sortant un tian de légumes provençaux du four, votre avant-bras effleure la grille chaude. Une bande rouge de 3 cm apparaît, très sensible, mais sans cloque ni peau blanchâtre.',
    steps: [
      {
        stepTitle: 'Coup d’approche : refroidir vite et bien',
        prompt:
          'Quel est le tout premier geste salvateur pour stopper la progression de la chaleur dans la peau ?',
        caddieHint:
          'En secourisme, on retient la « règle des 15 » : ni corps gras de cuisine, ni eau glacée qui agresserait les tissus.',
        options: [
          {
            id: 'mq-03-s1-a',
            label:
              'Passer la zone sous l’eau fraîche tempérée (15–20 °C) pendant 15 minutes à distance douce, puis appliquer plus tard du gel d’aloe vera ou du calendula.',
            isCorrect: true,
            feedback:
              'Parfait ! Refroidir longuement à l’eau tempérée évacue la chaleur en profondeur et évite souvent l’apparition de cloques.',
          },
          {
            id: 'mq-03-s1-b',
            label:
              'Étaler aussitôt du beurre ou de l’huile d’olive pour nourrir et protéger la rougeur.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Idée reçue tenace : le beurre ou l’huile emprisonnent la chaleur dans la peau, aggravent la brûlure et favorisent la surinfection.',
          },
          {
            id: 'mq-03-s1-c',
            label:
              'Mettre du dentifrice mentholé et recouvrir de coton hydrophile pour calmer la cuisson.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le dentifrice est irritant et non stérile ; les fibres du coton collent à la peau abîmée et rendent le retrait très douloureux.',
          },
          {
            id: 'mq-03-s1-d',
            label:
              'Maintenir des glaçons directement sur l’avant-bras pendant 10 minutes.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Une eau glacée ou des glaçons provoquent une vasoconstriction brutale et risquent d’ajouter une brûlure par le froid.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Petite brûlure superficielle (1er degré)',
      protocol:
        'Appliquer la règle des 15 : faire couler de l’eau tempérée fraîche (15 à 20 °C) en ruissellement doux pendant 15 minutes à environ 15 cm de la peau. Sécher très délicatement en tamponnant avec un linge propre. Une fois la peau refroidie, déposer une fine couche de gel pur d’aloe vera bio ou d’émulsion au calendula 2 à 3 fois par jour pendant quelques jours.',
      precaution:
        'Éviter le macérât de millepertuis juste avant une exposition solaire (risque de photosensibilisation). Ne jamais percer une cloque éventuelle. L’huile essentielle de lavande vraie ne s’emploie qu’après refroidissement complet, diluée et sur toute petite brûlure fermée chez l’adulte sans contre-indication.',
      redFlag:
        'Avis médical urgent (ou 15) si la brûlure dépasse la taille d’une demi-paume, forme de grandes cloques, touche le visage, les mains, les plis ou les organes génitaux, présente un aspect blanc/noirâtre indolore (3e degré), ou en cas de fièvre ou signe d’infection dans les jours suivants.',
      approaches: ['Gestes doux', 'Phytothérapie'],
    },
  },
  {
    id: 'mq-04',
    courseId: 'maux-quotidien',
    par: 3,
    distanceMeters: 145,
    topicKey: 'aphte-buccal',
    title: 'Aphte gênant à l’intérieur de la joue',
    categoryLabel: 'Bouche & confort',
    scenario:
      'Après un week-end riche en noix, fromage affiné et tomates du jardin, un petit aphte rond et blanchâtre s’installe sur la muqueuse de la joue. Chaque bouchée de pain croustillant pique.',
    steps: [
      {
        stepTitle: 'Coup d’approche : calmer la muqueuse',
        prompt:
          'Quel soin local simple, doux et sûr permet d’apaiser la douleur et de favoriser la cicatrisation ?',
        caddieHint:
          'Pensez à un ingrédient alcalin du placard qui neutralise l’acidité buccale sans brûler la muqueuse sensible.',
        options: [
          {
            id: 'mq-04-s1-a',
            label:
              'Appliquer directement 2 gouttes d’huile essentielle de clou de girofle pure avec un coton-tige.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’HE de clou de girofle pure est dermocaustique : sur une muqueuse déjà ouverte, elle provoque une brûlure vive et aggrave l’aphte.',
          },
          {
            id: 'mq-04-s1-b',
            label:
              'Faire des bains de bouche doux à l’eau tiède additionnée de bicarbonate alimentaire (ou d’infusion de sauge refroidie, sans avaler).',
            isCorrect: true,
            feedback:
              'Très bien vu ! Le bicarbonate neutralise l’acidité locale et la sauge apaise les tissus irrités tout en respectant la muqueuse.',
          },
          {
            id: 'mq-04-s1-c',
            label:
              'Frotter l’aphte avec une tranche de citron frais pour « cautériser » la petite lésion.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’acidité du citron enflamme davantage la zone à vif sans accélérer réellement la guérison.',
          },
          {
            id: 'mq-04-s1-d',
            label:
              'Se rincer la bouche avec de l’alcool modifié puis reprendre des aliments épicés.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'L’alcool est beaucoup trop agressif et toxique en usage buccal ; il dessèche et retarde la cicatrisation.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Aphte buccal simple',
      protocol:
        'Dissoudre 1/2 cuillère à café de bicarbonate de soude alimentaire dans un grand verre d’eau tiède : faire un bain de bouche doux de 30 secondes, 3 fois par jour après les repas, puis recracher. On peut alterner avec une infusion refroidie et filtrée de sauge officinale (1 c. à café de feuilles pour 200 ml, 10 min) en bain de bouche (à recracher). Limiter temporairement noix, gruyère, épices et aliments très acides.',
      precaution:
        'Ne jamais avaler la sauge officinale en cure prolongée (richesse en thuyone) et l’éviter en usage interne ou répété en cas de grossesse, d’allaitement, d’épilepsie ou d’antécédent de cancer hormonodépendant. Changer pour une brosse à dents souple afin de ne pas irriter la joue.',
      redFlag:
        'Consulter un médecin ou un dentiste si l’aphte persiste plus de 2 semaines sans guérir, s’il est très volumineux ou accompagné de fièvre, de ganglions, de difficulté à avaler ou de poussées très fréquentes pouvant révéler une carence (fer, B12, folates) ou une autre affection.',
      approaches: ['Gestes doux', 'Phytothérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-05',
    courseId: 'maux-quotidien',
    par: 3,
    distanceMeters: 158,
    topicKey: 'yeux-secs-fatigues',
    title: 'Yeux secs et fatigués après le vent',
    categoryLabel: 'Confort visuel',
    scenario:
      'Entre le mistral sur le parcours et deux heures de lecture sous le parasol, vos yeux tirent, picotent et vous donnent envie de les frotter.',
    steps: [
      {
        stepTitle: 'Coup d’approche : rafraîchir en toute sécurité',
        prompt:
          'Quel soin naturel choisissez-vous pour soulager vos paupières fatiguées sans risquer d’irriter la cornée ?',
        caddieHint:
          'L’œil est un organe très fragile : gardez toujours les paupières bien fermées et optez pour une eau florale bleutée sans conservateur.',
        options: [
          {
            id: 'mq-05-s1-a',
            label:
              'Verser 2 gouttes de tisane de camomille maison tiède directement dans chaque œil.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Une infusion maison n’est ni stérile ni isotonique et contient de fines particules végétales : risque d’infection ou de griffure de la cornée.',
          },
          {
            id: 'mq-05-s1-b',
            label:
              'Passer une goutte d’huile essentielle de lavande vraie diluée sur le bord des cils.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Règle absolue d’aromathérapie : aucune huile essentielle ne doit jamais approcher l’œil ni la bordure des paupières.',
          },
          {
            id: 'mq-05-s1-c',
            label:
              'Frotter doucement les yeux avec les mains après avoir arrosé le jardin pour stimuler les larmes.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Frotter les yeux irrités accentue l’inflammation et expose à des bactéries ou grains de poussière sous la paupière.',
          },
          {
            id: 'mq-05-s1-d',
            label:
              'Poser pendant 10 minutes des compresses imbibées d’hydrolat de bleuet bio sur paupières fermées, puis faire des pauses visuelles.',
            isCorrect: true,
            feedback:
              'Geste impeccable ! L’hydrolat de bleuet décongestionne en douceur à travers les paupières fermées, et le repos oculaire relâche l’accommodation.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Yeux secs et fatigués (vent, soleil, lecture)',
      protocol:
        'Imbiber deux compresses stériles ou cotons doux d’hydrolat de bleuet (Centaurea cyanus) bio sans alcool ni conservateur, puis les poser 10 minutes sur les paupières closes dans un endroit calme. Pour hydrater l’œil lui-même en cas de sécheresse, utiliser uniquement des unidoses de sérum physiologique ou de larmes artificielles de pharmacie. Penser à cligner volontairement et regarder au loin toutes les 20 minutes.',
      precaution:
        'Vérifier la fraîcheur de l’hydrolat (à garder au réfrigérateur, à utiliser dans les 3 mois après ouverture et jamais s’il change d’odeur ou devient trouble). Porter des lunettes de soleil enveloppantes les jours de mistral. Ne jamais instiller d’hydrolat ni de tisane maison directement dans l’œil.',
      redFlag:
        'Consulter en urgence (ophtalmologiste ou médecin) en cas de douleur oculaire vive, baisse de vision, sensibilité intense à la lumière, œil très rouge avec sécrétions épaisses ou sensation persistante de grain de sable après un coup de vent.',
      approaches: ['Phytothérapie', 'Gestes doux', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-06',
    courseId: 'maux-quotidien',
    par: 3,
    distanceMeters: 132,
    topicKey: 'mains-seches-crevassees-jardinier',
    title: 'Mains sèches et crevassées du jardinier',
    categoryLabel: 'Peau & jardinage',
    scenario:
      'Après une semaine à rempoter, désherber et jouer au golf sous le vent sec, le dos de vos mains est rugueux et deux petites fissures douloureuses se sont formées près des phalanges.',
    steps: [
      {
        stepTitle: 'Coup d’approche : réparer la barrière cutanée',
        prompt:
          'Quel rituel du soir est le plus respectueux et le plus efficace pour refermer ces gerçures ?',
        caddieHint:
          'Évitez ce qui décape ou pique : la peau abîmée réclame un lavage doux et une enveloppe grasse protectrice pour travailler la nuit.',
        options: [
          {
            id: 'mq-06-s1-a',
            label:
              'Laver à l’eau très chaude avec du savon détergent puis passer du gel hydroalcoolique pour désinfecter.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’eau brûlante et l’alcool dissolvent le film hydrolipidique protecteur, creusent les fissures et piquent cruellement.',
          },
          {
            id: 'mq-06-s1-b',
            label:
              'Faire un gommage énergique au gros sel et citron pour retirer toutes les peaux mortes.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Sur une peau crevassée, un gommage abrasif et acide rouvre les micro-fissures et accentue l’inflammation.',
          },
          {
            id: 'mq-06-s1-c',
            label:
              'Laver à l’eau tiède au savon surgras, sécher en tamponnant, puis appliquer un baume beurre de karité et calendula sous gants en coton la nuit.',
            isCorrect: true,
            feedback:
              'Parfait ! La douceur du nettoyage préserve la peau, tandis que l’alliance karité-calendula nourrit et cicatrise profondément durant le sommeil.',
          },
          {
            id: 'mq-06-s1-d',
            label:
              'Laisser les mains à l’air sans rien mettre jusqu’à ce que la peau durcisse naturellement.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Sans corps gras protecteur, l’évaporation s’aggrave et la peau tendue finit par fendre plus profondément.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Mains sèches et crevassées',
      protocol:
        'Se laver les mains à l’eau tiède (jamais brûlante) avec un savon surgras ou une huile lavante douce, sécher par tamponnement. Le soir, masser généreusement les mains avec un baume associant beurre de karité brut et macérât huileux de calendula (ou cire d’abeille), puis enfiler des gants fins en coton pour la nuit. En journée au jardin, porter des gants doublés respirants.',
      precaution:
        'En cas de crevasse profonde saignante ou ouverte, ne pas appliquer d’huile essentielle pure ni d’arnica. Vérifier la mise à jour de votre vaccination antitétanique lorsque vous jardinez dans la terre ou près des rosiers.',
      redFlag:
        'Consulter si une fissure devient rouge vif, chaude, pulsatile ou suintante (pus), si un gonflement ou des traînées rouges remontent vers le poignet (infection/lymphangite) ou si une fièvre apparaît.',
      approaches: ['Phytothérapie', 'Gestes doux', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-07',
    courseId: 'maux-quotidien',
    par: 3,
    distanceMeters: 168,
    topicKey: 'nausee-voiture-mal-transport',
    title: 'Nausée légère sur la route du golf',
    categoryLabel: 'En déplacement',
    scenario:
      'Vous êtes passagère sur la petite route sinueuse des collines menant au club de golf. Quelques virages plus tard, votre estomac se soulève légèrement.',
    steps: [
      {
        stepTitle: 'Coup d’approche : retrouver le calme digestif',
        prompt:
          'Quel ensemble de réflexes naturels est le plus pertinent pour faire passer cette nausée sans vous endormir avant le départ ?',
        caddieHint:
          'Pensez à harmoniser vos yeux avec l’oreille interne, à faire entrer l’air frais et à solliciter une racine piquante ou un zeste d’agrume à respirer.',
        options: [
          {
            id: 'mq-07-s1-a',
            label:
              'Fixer le livret de parcours sur vos genoux pour occuper votre esprit le temps des virages.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Lire en voiture accentue le conflit entre la vision immobile et l’oreille interne en mouvement, ce qui déclenche ou aggrave la nausée.',
          },
          {
            id: 'mq-07-s1-b',
            label:
              'Regarder loin à l’horizon, entrouvrir la vitre, et prendre du gingembre (ou respirer une goutte d’essence de citron sur un mouchoir).',
            isCorrect: true,
            feedback:
              'Très bon coup ! Le regard lointain recalibre l’équilibre sensoriel, et le gingembre comme l’olfaction de citron apaisent l’estomac sans somnolence.',
          },
          {
            id: 'mq-07-s1-c',
            label:
              'Boire un grand café au lait sucré bien chaud au premier rond-point pour réveiller l’estomac.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Le café au lait chaud et lourd a tendance à irriter et dilater l’estomac brassé, ce qui amplifie le malaise.',
          },
          {
            id: 'mq-07-s1-d',
            label:
              'Avaler directement 3 gouttes pures d’huile essentielle de menthe poivrée sur un morceau de sucre.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’ingestion non encadrée d’HE pure de menthe poivrée en forte dose peut irriter les muqueuses, provoquer des reflux et comporte des contre-indications (HTA, épilepsie, calculs biliaires).',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Nausée légère / mal des transports',
      protocol:
        'S’installer à l’avant, regarder l’horizon au loin et aérer légèrement l’habitacle. En prévention ou dès les premiers signes : déguster un petit morceau de gingembre confit (peu sucré), une gorgée de tisane tiède/froide de gingembre frais, ou respirer lentement un mouchoir imbibé de 1 à 2 gouttes d’essence de citron jaune (Citrus limon). On peut aussi presser doucement le point d’acupression P6 (trois travers de doigt sous le pli interne du poignet).',
      precaution:
        'Ne jamais appliquer d’essence de citron sur la peau avant d’aller au soleil (photosensibilisante) : l’olfaction sur mouchoir évite ce risque. Le gingembre à forte dose en complément demande un avis médical en cas de traitement anticoagulant ou de calculs biliaires. Éviter de partir totalement à jeun ou après un repas trop gras.',
      redFlag:
        'Consulter en urgence si la nausée s’accompagne de vertiges rotatoires brutaux, de maux de tête intenses, de troubles de la parole ou de la vision, de raideur de nuque, de douleur thoracique ou de vomissements répétés empêchant de s’hydrater.',
      approaches: ['Phytothérapie', 'Aromathérapie', 'Gestes doux'],
    },
  },
  {
    id: 'mq-08',
    courseId: 'maux-quotidien',
    par: 3,
    distanceMeters: 152,
    topicKey: 'pieds-froids-soir',
    title: 'Pieds glacés le soir avant de dormir',
    categoryLabel: 'Circulation & sommeil',
    scenario:
      'En fin d’automne, après une balade venteuse et une heure assise à trier les graines du potager, vos pieds restent glacés au moment de vous glisser sous la couette.',
    steps: [
      {
        stepTitle: 'Coup d’approche : réchauffer en douceur',
        prompt:
          'Quel rituel est le plus agréable et sûr pour réchauffer vos extrémités avant le sommeil ?',
        caddieHint:
          'Une montée progressive de température protège les vaisseaux et les nerfs de la peau : évitez les chocs thermiques et les élastiques serrés.',
        options: [
          {
            id: 'mq-08-s1-a',
            label:
              'Poser directement les pieds nus sur une bouillotte brûlante à la sortie du canapé.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Sur une peau glacée et engourdie, on sent moins la chaleur : le risque de brûlure cutanée et d’engelure par réchauffement brutal est réel.',
          },
          {
            id: 'mq-08-s1-b',
            label:
              'Enfiler deux paires de chaussettes à élastique serré pour garder toute la chaleur.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Un élastique qui comprime la cheville freine la circulation sanguine et entretient au contraire la sensation de froid aux orteils.',
          },
          {
            id: 'mq-08-s1-c',
            label:
              'Faire un bain de pieds tiède (37–39 °C) au gros sel ou romarin 10 min, sécher entre les orteils, masser et mettre des chaussettes souples en laine.',
            isCorrect: true,
            feedback:
              'C’est parfait ! Le bain tiède relance la microcirculation sans choc thermique, le massage détend et la laine souple préserve la chaleur.',
          },
          {
            id: 'mq-08-s1-d',
            label:
              'Plonger les pieds dans l’eau glacée puis les sécher rapidement au sèche-cheveux très chaud.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Ce contraste violent agresse les petits capillaires et le sèche-cheveux risque de dessécher ou brûler la peau fine des pieds.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Pieds froids le soir',
      protocol:
        'Préparer une bassine d’eau tiède (37 à 39 °C, jamais brûlante) avec une poignée de gros sel marin ou une infusion de romarin (1 grosse branche pour 1 litre d’eau frémissante infusée 10 min). Tremper les pieds 10 à 15 minutes, sécher minutieusement y compris entre les orteils, masser doucement chaque pied avec une huile végétale tiède (sésame ou amande douce) et enfiler des chaussettes souples en laine ou coton sans élastique compressif.',
      precaution:
        'Vérifier la température de l’eau au coude ou au thermomètre, surtout en cas de baisse de sensibilité ou de diabète (ne jamais poser de bouillotte directe non houssée dans ce cas). Éviter l’HE de romarin camphré chez les personnes hypertendues, épileptiques ou enceintes.',
      redFlag:
        'Consulter un médecin si les orteils deviennent soudain blancs puis bleutés avec engourdissement (phénomène de Raynaud), si un seul pied est froid/pâle et douloureux (urgence vasculaire), si le mollet tire à la marche ou si une petite plaie tarde à cicatriser.',
      approaches: ['Gestes doux', 'Phytothérapie', 'Hygiène de vie'],
    },
  },

  // =========================================================================
  // PAR 4 (16 cas : mq-09 à mq-24) — 2 étapes : réflexe/terrain -> remède
  // =========================================================================
  {
    id: 'mq-09',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 345,
    topicKey: 'contracture-lombaire-desherbage',
    title: 'Bas du dos bloqué après le désherbage',
    categoryLabel: 'Dos & muscles',
    scenario:
      'Vous avez passé une heure penchée à désherber les massifs de lavande. Au moment de vous relever, une barre musculaire bien tendue saisit le bas de votre dos, sans douleur descendant dans la jambe ni perte de force.',
    steps: [
      {
        stepTitle: 'Mise en jeu : premier réflexe sur la contracture',
        prompt:
          'Une fois les signes d’alerte écartés, quelle attitude et quelle source thermique privilégiez-vous dès le premier jour ?',
        caddieHint:
          'Une contracture musculaire sans traumatisme ni gonflement aime le relâchement progressif et le cocon réconfortant, jamais l’immobilité totale.',
        options: [
          {
            id: 'mq-09-s1-a',
            label:
              'Rester strictement alitée à plat pendant 3 jours complets sans bouger.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’alitement prolongé enraidit les muscles, affaiblit le soutien lombaire et retarde nettement la récupération.',
          },
          {
            id: 'mq-09-s1-b',
            label:
              'Garder une activité douce adaptée et poser une bouillotte tiède entourée d’un linge pendant 20 minutes sur les lombaires.',
            isCorrect: true,
            feedback:
              'Excellent départ ! La chaleur douce détend les fibres musculaires crispées et le mouvement calme évite l’enraidissement.',
          },
          {
            id: 'mq-09-s1-c',
            label:
              'Refaire aussitôt 30 minutes de swings rapides au practice pour « dérouiller » le dos.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La torsion rapide du golf sur un dos déjà contracturé risque de transformer une simple tension en blocage sévère ou lésion discale.',
          },
          {
            id: 'mq-09-s1-d',
            label:
              'Placer une poche de glace directement à nu sur le bas du dos pendant une heure.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Le froid intense à nu risque de brûler la peau et d’accentuer la crispation d’une contracture musculaire pure.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : synergie apaisante et précaution',
        prompt:
          'Pour masser doucement cette contracture, quelle option aromatique est la mieux encadrée (hors prise d’aspirine ou d’anticoagulants) ?',
        caddieHint:
          'Une huile essentielle célèbre chez les sportifs contient l’équivalent naturel de l’aspirine : il faut toujours la diluer et connaître ses contre-indications.',
        options: [
          {
            id: 'mq-09-s2-a',
            label:
              'Frictionner le dos avec 15 gouttes pures d’huile essentielle de gaulthérie couchée.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Pure et sur une grande zone, la gaulthérie est irritante et peut entraîner un surdosage en salicylate de méthyle.',
          },
          {
            id: 'mq-09-s2-b',
            label:
              'Masser au beurre de karité mêlé à de l’huile essentielle de citron jaune avant de jardiner au soleil.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le citron n’est pas un décontracturant musculaire et il est fortement photosensibilisant si le dos voit la lumière.',
          },
          {
            id: 'mq-09-s2-c',
            label:
              'Masser doucement avec gaulthérie couchée et lavandin super dilués à 5–10 % dans de l’huile végétale d’arnica (sur peau intacte).',
            isCorrect: true,
            feedback:
              'Bien joué ! Le lavandin super relaxe le muscle et la gaulthérie apaise l’inconfort local. En cas d’anticoagulants ou d’allergie à l’aspirine, on retire simplement la gaulthérie.',
          },
          {
            id: 'mq-09-s2-d',
            label:
              'Déposer quelques gouttes d’HE de gaulthérie dans un bain très chaud pour imprégner tout le corps.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les huiles essentielles ne se dissolvent pas dans l’eau : elles flottent en surface et peuvent brûler la peau, sans compter le risque de surdosage.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Contracture lombaire après jardinage',
      protocol:
        'Appliquer une bouillotte tiède enveloppée dans un linge 15 à 20 minutes, 2 à 3 fois par jour, en alternant avec des marches calmes sur terrain plat. Préparer un mélange dans 1 cuillère à soupe (10 ml) d’huile végétale d’arnica : 5 gouttes de lavandin super (Lavandula × intermedia) et 5 gouttes de gaulthérie couchée (Gaultheria procumbens), soit une dilution à ~5 %. Masser doucement 2 à 3 fois par jour sur 3 à 5 jours. Alternative douce sans gaulthérie : 8 gouttes de lavandin super + 2 gouttes de marjolaine à coquilles dans 10 ml d’huile d’arnica.',
      precaution:
        'La gaulthérie couchée est riche en salicylate de méthyle : contre-indiquée en cas d’allergie à l’aspirine ou aux salicylés, de traitement anticoagulant, d’eczéma ou peau lésée, de grossesse, d’allaitement, d’intervention chirurgicale proche et chez l’enfant. Pour jardiner ensuite, plier les genoux et s’asseoir sur un tabouret bas.',
      redFlag:
        'Appeler le 15 ou consulter en urgence en cas de douleur irradiant avec faiblesse d’une jambe, engourdissement de la zone du périnée, difficulté à uriner ou fuite urinaire/anale (syndrome de la queue de cheval), fièvre, perte de poids ou douleur consécutive à une chute.',
      approaches: ['Gestes doux', 'Aromathérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-10',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 325,
    topicKey: 'torticolis-raideur-nuque',
    title: 'Torticolis au réveil après une nuit venteuse',
    categoryLabel: 'Dos & cou',
    scenario:
      'Vous ouvrez les yeux et tourner la tête vers la gauche déclenche une vive raideur du côté du cou. Pas de fièvre, pas de choc récent, juste un courant d’air sur la nuque et un oreiller un peu plat.',
    steps: [
      {
        stepTitle: 'Mise en jeu : relâcher sans forcer',
        prompt:
          'Quel est le premier geste adapté pour calmer la crispation cervicale dès le matin ?',
        caddieHint:
          'La nuque n’aime ni les gestes brusques ni les manipulations improvisées : enveloppez-la de douceur et de chaleur.',
        options: [
          {
            id: 'mq-10-s1-a',
            label:
              'Tourner la tête d’un coup sec pour essayer de faire « craquer » la cervicale bloquée.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Forcer une rotation ou chercher un craquement peut aggraver la contracture et créer une irritation articulaire ou nerveuse sérieuse.',
          },
          {
            id: 'mq-10-s1-b',
            label:
              'Garder un courant d’air frais sur les épaules pour désenflammer le muscle du cou.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le froid et les courants d’air accentuent le réflexe de contraction musculaire dans un torticolis banal.',
          },
          {
            id: 'mq-10-s1-c',
            label:
              'Poser un foulard ou une compresse chaude sur la nuque et effectuer des micro-mouvements lents dans la limite du confort.',
            isCorrect: true,
            feedback:
              'Parfait ! La chaleur enveloppante détend les trapèzes et les micro-mouvements sans douleur évitent que le cou ne se fige complètement.',
          },
          {
            id: 'mq-10-s1-d',
            label:
              'Porter une minerve très rigide jour et nuit pendant toute une semaine sans avis médical.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Une immobilisation prolongée non prescrite fait fondre la tonicité des muscles cervicaux et prolonge la gêne.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : massage ciblé',
        prompt:
          'Quel soin cutané doux soutient le relâchement des épaules et du trapèze ?',
        caddieHint:
          'Misez sur une huile relaxante et diluée, appliquée avec de longs effleurages vers les épaules.',
        options: [
          {
            id: 'mq-10-s2-a',
            label:
              'Appliquer du vinaigre blanc pur puis rester immobile devant la climatisation.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Le vinaigre irrite la peau sans décontracter en profondeur, et l’air froid de la climatisation aggrave le blocage.',
          },
          {
            id: 'mq-10-s2-b',
            label:
              'Masser en effleurage doux avec du lavandin super dilué à 5 % dans de l’huile végétale d’arnica (ou de sésame).',
            isCorrect: true,
            feedback:
              'Très juste ! Le lavandin super est un excellent décontracturant doux ; dilué dans l’arnica, il rend le massage agréable et sans agressivité.',
          },
          {
            id: 'mq-10-s2-c',
            label:
              'Appliquer purement de l’HE de menthe poivrée sur toute la nuque puis aller jardiner.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La menthe poivrée pure sur une large zone donne un effet glacé très violent qui peut crisper la nuque et comporte des risques systémiques (HTA, épilepsie).',
          },
          {
            id: 'mq-10-s2-d',
            label:
              'Prendre un comprimé restant d’un ancien traitement musculaire sans vérifier la posologie.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’automédication avec d’anciens médicaments d’ordonnance expose à des interactions, somnolences ou effets secondaires dangereux.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Torticolis / raideur de nuque banale',
      protocol:
        'Protéger la nuque des courants d’air avec un foulard léger et poser un coussin chauffant ou une bouillotte tiède 15 minutes 3 fois par jour. Diluer 3 gouttes d’HE de lavandin super (ou de marjolaine à coquilles) dans 1 c. à café (5 ml) d’huile végétale d’arnica : masser très doucement le trapèze et les côtés du cou (jamais en appuyant fort sur les vertèbres) matin et soir pendant 2 à 3 jours. Compléter par de très lentes inclinaisons sans forcer.',
      precaution:
        'Si l’on souhaite employer du romarin camphré à la place du lavandin, garder à l’esprit ses contre-indications (hypertension mal contrôlée, épilepsie, grossesse, allaitement, jeunes enfants). Vérifier la hauteur de son oreiller (ni trop plat ni trop haut) pour garder la colonne alignée.',
      redFlag:
        'Appeler le 15 en urgence si la raideur de nuque s’accompagne de fièvre, de maux de tête violents, de gêne à la lumière ou de vomissements (suspicion de méningite). Consulter rapidement après un choc ou une chute, ou en cas de fourmillements, faiblesse ou douleur descendant dans un bras.',
      approaches: ['Gestes doux', 'Aromathérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-11',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 358,
    topicKey: 'ballonnements-gaz-repas',
    title: 'Ballonnements après un déjeuner d’été',
    categoryLabel: 'Digestion',
    scenario:
      'Après un grand déjeuner familial sous la tonnelle — salade de crudités croquantes, melon frais, pain chaud et eau gazeuse bien glacée — votre ventre est tout rond, tendu et inconfortable.',
    steps: [
      {
        stepTitle: 'Mise en jeu : comprendre et relancer en douceur',
        prompt:
          'Quel réflexe d’hygiène de vie aide immédiatement à dégonfler le ventre sans alourdir la digestion ?',
        caddieHint:
          'La position allongée bloque les bulles d’air : un peu de gravité et une promenade à pas lents valent mieux qu’une boisson glacée.',
        options: [
          {
            id: 'mq-11-s1-a',
            label:
              'S’allonger aussitôt sur le ventre dans le transat avec une carafe d’eau pétillante glacée.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’eau gazeuse ajoute encore du gaz, le froid sidère la motricité digestive et s’allonger comprime l’estomac.',
          },
          {
            id: 'mq-11-s1-b',
            label:
              'Faire une marche digestive calme de 15 minutes à l’ombre et boire tiède plutôt que glacé.',
            isCorrect: true,
            feedback:
              'Parfait ! Une marche douce stimule le péristaltisme intestinal naturel et facilite l’évacuation des gaz sans effort.',
          },
          {
            id: 'mq-11-s1-c',
            label:
              'Serrer la ceinture d’un cran pour maintenir le ventre plat et limiter l’air.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Comprimer l’abdomen augmente la gêne, ralentit la vidange gastrique et favorise les remontées acides.',
          },
          {
            id: 'mq-11-s1-d',
            label:
              'Prendre deux verres de jus d’orange très frais pour accélérer le transit.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les sucres rapides et l’acidité d’un jus froid sur un bol alimentaire déjà riche relancent la fermentation.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : la tisane carminative',
        prompt:
          'De retour à l’intérieur, quelle infusion chaude et parfumée apaise au mieux ces ballonnements ?',
        caddieHint:
          'Cherchez une plante aromatique aux petites graines anisées typiques des jardins méditerranéens, réputée pour chasser les gaz.',
        options: [
          {
            id: 'mq-11-s2-a',
            label:
              'Une décoction concentrée d’écorce de chêne pour « resserrer » les intestins.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'L’écorce de chêne est astringente et constipante : elle retiendrait les gaz au lieu d’apaiser la tension digestive.',
          },
          {
            id: 'mq-11-s2-b',
            label:
              'Un grand verre de lait entier tiède avec du miel et du beurre.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Les graisses et le lactose ajoutés alourdissent la digestion et entretiennent souvent ballonnements et fermentations.',
          },
          {
            id: 'mq-11-s2-c',
            label:
              'Une infusion couverte de graines de fenouil doux écrasées et de feuilles de mélisse (ou coriandre).',
            isCorrect: true,
            feedback:
              'Bravo ! Le fenouil doux est une référence carminative (il calme les spasmes et réduit les gaz), merveilleusement complété par la mélisse.',
          },
          {
            id: 'mq-11-s2-d',
            label:
              'Un grand bol d’infusion de menthe poivrée corsée même si vous êtes sujette au reflux.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La menthe poivrée est utile sur les spasmes intestinaux, mais elle relâche la valve de l’estomac et déclenche volontiers des brûlures chez les personnes sujettes au reflux.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Ballonnements et gaz occasionnels',
      protocol:
        'Marcher calmement 15 minutes après le repas puis préparer une infusion carminative : écraser légèrement 1 c. à café de graines de fenouil doux (ou de coriandre/cumin), verser 250 ml d’eau frémissante, ajouter quelques feuilles de mélisse, couvrir et laisser infuser 10 minutes avant de filtrer. Boire tiède par petites gorgées. Penser à mastiquer lentement et éviter de mélanger trop de crudités, fruits crus et eau glacée au même repas.',
      precaution:
        'Le fenouil en très forte quantité concentrée ou en huile essentielle est déconseillé en cas d’antécédent de cancer hormonodépendant ou de grossesse (en tisane alimentaire occasionnelle et légère, il reste doux). En cas de terrain à reflux gastrique, préférer la mélisse et la camomille à la menthe poivrée.',
      redFlag:
        'Consulter sans délai en cas de douleur abdominale brutale et violente, ventre très dur, fièvre, vomissements, arrêt complet des gaz et des selles, sang dans les selles ou perte de poids inexpliquée.',
      approaches: ['Phytothérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-12',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 334,
    topicKey: 'reflux-acide-estomac',
    title: 'Brûlure d’estomac après un dîner tardif',
    categoryLabel: 'Digestion',
    scenario:
      'Après un dîner un peu tardif avec sauce tomate et verre de rosé bien frais, une petite sensation acide et chaude remonte dans le bas de votre poitrine quand vous vous allongez pour lire.',
    steps: [
      {
        stepTitle: 'Mise en jeu : corriger la posture et le terrain',
        prompt:
          'Quel ajustement immédiat soulage mécaniquement ces remontées acides ?',
        caddieHint:
          'La gravité est votre meilleure alliée pour garder le contenu gastrique au bon endroit pendant la nuit.',
        options: [
          {
            id: 'mq-12-s1-a',
            label:
              'S’allonger complètement à plat sur le côté droit immédiatement après le dessert.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La position à plat — et plus encore sur le côté droit — favorise l’écoulement acide vers l’œsophage.',
          },
          {
            id: 'mq-12-s1-b',
            label:
              'Relever légèrement le buste avec des oreillers, attendre 2 à 3 h avant le coucher complet et privilégier le côté gauche si on s’allonge.',
            isCorrect: true,
            feedback:
              'Exact ! Rehausser le haut du corps et se placer sur le côté gauche réduisent nettement les remontées acides nocturnes.',
          },
          {
            id: 'mq-12-s1-c',
            label:
              'Faire une série d’abdominaux doux pour remettre l’estomac en place.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Contracter la sangle abdominale juste après le repas augmente la pression intra-gastrique et fait refluer l’acide.',
          },
          {
            id: 'mq-12-s1-d',
            label:
              'Boire un grand verre d’eau gazeuse froide additionnée de citron.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les bulles distendent l’estomac et l’acidité vive irrite davantage la muqueuse œsophagienne déjà sensible.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : tapisser et adoucir',
        prompt:
          'Quelle plante douce protège la muqueuse sans relâcher la valve de l’estomac ?',
        caddieHint:
          'Pensez aux plantes à mucilages qui forment un gel protecteur naturel — et méfiez-vous de la menthe trop tonique !',
        options: [
          {
            id: 'mq-12-s2-a',
            label:
              'Une infusion très forte de menthe poivrée bien chaude.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Piège classique : la menthe poivrée détend le sphincter inférieur de l’œsophage et aggrave le reflux acide.',
          },
          {
            id: 'mq-12-s2-b',
            label:
              'Un petit café noir serré pour accélérer la vidange gastrique.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La caféine stimule la sécrétion acide et relâche également le sphincter œsophagien, entretenant la brûlure.',
          },
          {
            id: 'mq-12-s2-c',
            label:
              'Une goutte d’huile essentielle de cannelle diluée dans un fond de vin blanc.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Double irritation : la cannelle est caustique pour les muqueuses et l’alcool relance immédiatement le reflux.',
          },
          {
            id: 'mq-12-s2-d',
            label:
              'Une infusion tiède de fleurs de mauve (ou de racine de guimauve / camomille matricaire), riche en mucilages apaisants.',
            isCorrect: true,
            feedback:
              'Superbe choix ! Les mucilages tapissent et apaisent la paroi sensible tout en restant parfaitement tolérés.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Reflux acide léger occasionnel',
      protocol:
        'Dîner au moins 2 h 30 avant le coucher, limiter en soirée tomates, vin blanc/rosé, café, chocolat, fritures et menthe. Surélever la tête du lit de quelques centimètres. En soutien ponctuel : infusion tiède de fleurs de mauve ou de racine de guimauve (1 c. à soupe pour 250 ml, infusée 10 min à couvert) ou camomille matricaire. Un petit verre d’eau plate tiède avec une poignée d’amandes bien mâchées apaise aussi ponctuellement.',
      precaution:
        'Espacer la prise de plantes riches en mucilages (guimauve, mauve) d’au moins 2 heures des médicaments habituels, car elles peuvent ralentir légèrement leur absorption. Éviter les cures répétées de bicarbonate de soude (charge en sodium, effet rebond acide).',
      redFlag:
        'Appeler le 15 si une brûlure thoracique s’accompagne d’oppression, d’essoufflement ou d’irradiation dans le bras/la mâchoire (urgence cardiaque). Consulter un médecin en cas de reflux fréquent (> 2 semaines), de difficulté à avaler, de perte de poids, de vomissements sanglants ou de selles noires.',
      approaches: ['Phytothérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-13',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 372,
    topicKey: 'constipation-occasionnelle',
    title: 'Transit ralenti après un voyage',
    categoryLabel: 'Digestion',
    scenario:
      'Vous rentrez de trois jours en déplacement avec repas rapides et moins d’eau que d’habitude. Depuis 48 heures, votre transit est bloqué sans douleur violente ni fièvre.',
    steps: [
      {
        stepTitle: 'Mise en jeu : relancer le rythme naturel',
        prompt:
          'Quelle combinaison quotidienne réactive le plus sûrement un intestin paresseux ?',
        caddieHint:
          'Sans eau, les fibres durcissent comme une éponge sèche ; ajoutez un peu de mouvement et une bonne posture aux toilettes.',
        options: [
          {
            id: 'mq-13-s1-a',
            label:
              'Manger uniquement du riz blanc et des biscottes sèches en buvant très peu d’eau.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Les féculents raffinés pauvres en fibres et le manque d’eau ralentissent encore davantage le transit.',
          },
          {
            id: 'mq-13-s1-b',
            label:
              'Hydratation régulière (verre d’eau tiède au réveil, eau riche en magnésium si tolérée), légumes cuits, pruneaux, marche et petit marchepied aux toilettes.',
            isCorrect: true,
            feedback:
              'Parfait ! Eau, fibres douces et gravité physiologique (genoux légèrement relevés) relancent le côlon sans irriter.',
          },
          {
            id: 'mq-13-s1-c',
            label:
              'Enchaîner trois cuillères à soupe de son de blé sec sans boire davantage.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un excès brusque de fibres insolubles sèches sans hydratation crée ballonnements, douleurs et risque de bouchon fécal.',
          },
          {
            id: 'mq-13-s1-d',
            label:
              'Prendre une tisane très concentrée de séné tous les soirs pendant un mois.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Le séné est un laxatif stimulant irritant : utilisé de façon répétée, il crée une dépendance, des crampes et une perte de potassium.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : le soutien doux à mucilages',
        prompt:
          'Si un coup de pouce naturel reste utile quelques jours, quel ingrédient de lest est le plus sûr et respectueux de la muqueuse ?',
        caddieHint:
          'Choisissez une petite graine blonde qui gonfle en gel moelleux au contact de l’eau, toujours entourée de deux grands verres.',
        options: [
          {
            id: 'mq-13-s2-a',
            label:
              'Le psyllium blond (ispaghul) : 1 c. à café dans un grand verre d’eau bu aussitôt, suivi d’un second verre d’eau.',
            isCorrect: true,
            feedback:
              'Excellente stratégie ! Le psyllium forme un gel lubrifiant qui hydrate et assouplit les selles sans irriter la paroi intestinale.',
          },
          {
            id: 'mq-13-s2-b',
            label:
              'Une cuillère de graines de psyllium avalée à sec avant de se coucher.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Pris à sec, le psyllium gonfle rapidement et expose à un risque sérieux d’étouffement ou d’occlusion.',
          },
          {
            id: 'mq-13-s2-c',
            label:
              'Des gouttes de bourdaine combinées à une purge salée forte.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La bourdaine et les purges irritent fortement l’intestin, déséquilibrent les minéraux et créent un rebond de constipation.',
          },
          {
            id: 'mq-13-s2-d',
            label:
              'Boire un grand bol d’huile de paraffine chaude le soir au lit.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’huile minérale nuit à l’absorption des vitamines liposolubles (A, D, E, K) et comporte un risque de fausse route au coucher.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Transit ralenti occasionnel',
      protocol:
        'Au réveil, boire un grand verre d’eau tiède et marcher 20 à 30 minutes dans la journée. Augmenter progressivement les fibres douces (courgettes, haricots verts, figues ou 3 pruneaux réhydratés, graines de lin fraîchement moulues) avec 1,5 L d’eau (une partie en eau magnésienne type Hépar si bien tolérée). Si besoin : 1 c. à café de psyllium blond dans 250 ml d’eau, remuer et boire immédiatement, suivi d’un second verre d’eau, 1 à 2 fois par jour. Surélever les pieds sur un petit tabouret aux toilettes.',
      precaution:
        'Espacer systématiquement le psyllium d’au moins 2 heures de tout médicament (absorption modifiée). Contre-indiqué en cas de douleur abdominale inexpliquée, de troubles de la déglutition ou de soupçon d’occlusion. Bannir l’automédication prolongée au séné, bourdaine ou aloès laxatif.',
      redFlag:
        'Consulter en urgence en cas d’arrêt complet des gaz et des selles accompagné de douleurs vives, gonflement dur ou vomissements. Avis médical rapide en cas de sang dans les selles, amaigrissement inexpliqué ou changement durable du transit après 50 ans.',
      approaches: ['Hygiène de vie', 'Phytothérapie', 'Gestes doux'],
    },
  },
  {
    id: 'mq-14',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 318,
    topicKey: 'cephalee-tension-tempes',
    title: 'Mal de tête en étau après le soleil',
    categoryLabel: 'Tête & détente',
    scenario:
      'Vous rentrez d’un 9 trous très ensoleillé suivi d’une heure devant l’ordinateur. Un bandeau serré enserre vos tempes et votre front, sans fièvre, ni nausée brutale, ni trouble visuel.',
    steps: [
      {
        stepTitle: 'Mise en jeu : écarter les déclencheurs simples',
        prompt:
          'Quel trio de gestes immédiats teste les causes les plus fréquentes de cette céphalée de tension ?',
        caddieHint:
          'Avant tout flacon, pensez à l’eau manquante, à la lumière trop vive et à vos mâchoires souvent crispées sans qu’on s’en rende compte.',
        options: [
          {
            id: 'mq-14-s1-a',
            label:
              'Monter la luminosité de l’écran et prendre deux expressos coup sur coup.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’éblouissement et l’excès de caféine risquent de majorer la tension nerveuse et la déshydratation.',
          },
          {
            id: 'mq-14-s1-b',
            label:
              'Boire un grand verre d’eau fraîche, s’installer au calme à l’ombre, et relâcher consciemment mâchoires et épaules.',
            isCorrect: true,
            feedback:
              'Très juste ! Une légère déshydratation solaire et la crispation des trapèzes expliquent très souvent ce bandeau sur les tempes.',
          },
          {
            id: 'mq-14-s1-c',
            label:
              'Aller jardiner plein sud sans chapeau pour « aérer » les idées.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'S’exposer de nouveau au soleil et à la chaleur risque d’aggraver la céphalée voire de déclencher une insolation.',
          },
          {
            id: 'mq-14-s1-d',
            label:
              'Faire des rotations brusques de la nuque pour stimuler l’afflux de sang.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les rotations vives aggravent les tensions cervicales qui irradient vers les tempes.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : l’alliée aromatique des tempes',
        prompt:
          'Pour compléter ce moment de calme (chez l’adulte sans épilepsie ni HTA non contrôlée), quel geste ciblé soulage le plus finement ?',
        caddieHint:
          'Elle apporte un effet froid saisissant sur les tempes, mais il faut absolument la tenir loin des yeux et bien la doser.',
        options: [
          {
            id: 'mq-14-s2-a',
            label:
              'Appliquer généreusement de l’HE de menthe poivrée pure sur les paupières fermées.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Extrêmement dangereux : les vapeurs et le contact près des yeux provoquent une brûlure oculaire intense et un spasme réflexe.',
          },
          {
            id: 'mq-14-s2-b',
            label:
              'Placer une serviette brûlante parfumée au clou de girofle sur le front.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Le clou de girofle est trop caustique pour la peau fine du front, et la chaleur forte congestionne parfois davantage la tête.',
          },
          {
            id: 'mq-14-s2-c',
            label:
              'Masser très légèrement les tempes — loin des yeux — avec 1 goutte d’HE de menthe poivrée diluée (ou en roll-on adapté), puis se laver les mains.',
            isCorrect: true,
            feedback:
              'Impeccable ! L’effet frais vasoconstricteur de la menthe poivrée (alternative douce : lavande vraie) relâche vite la tension des tempes.',
          },
          {
            id: 'mq-14-s2-d',
            label:
              'Respirer pendant 15 minutes au-dessus d’un bol d’eau bouillante saturé de menthol.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Une inhalation brûlante fortement concentrée peut irriter les yeux, déclencher un malaise ou accentuer le mal de tête.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Céphalée de tension légère',
      protocol:
        'Boire 1 à 2 grands verres d’eau tempérée, s’allonger 15 minutes dans une pièce calme et fraîche à l’abri de la lumière, poser un gant d’eau fraîche sur le front et détendre épaules et mâchoire (langue décollée du palais). Si pas de contre-indication, diluer 1 goutte d’HE de menthe poivrée (Mentha × piperita) dans 2 à 3 gouttes d’huile végétale (ou utiliser un roll-on dosé) et masser les tempes loin des yeux ; se laver les mains aussitôt. Alternative très douce : 1 goutte de lavande vraie diluée.',
      precaution:
        'L’HE de menthe poivrée est contre-indiquée chez la femme enceinte ou allaitante, l’enfant de moins de 7 ans, en cas d’épilepsie, d’asthme ou d’hypertension artérielle non contrôlée (ne pas dépasser 1 à 2 gouttes). Toujours tenir loin des yeux et se laver les mains après application.',
      redFlag:
        'Appeler immédiatement le 15 en cas de mal de tête brutal « en coup de tonnerre », de douleur inhabituelle et violente, de fièvre avec nuque raide, de troubles visuels ou de la parole, de faiblesse d’un côté du corps (AVC), de confusion ou après un choc à la tête.',
      approaches: ['Hygiène de vie', 'Gestes doux', 'Aromathérapie'],
    },
  },
  {
    id: 'mq-15',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 362,
    topicKey: 'difficulte-endormissement-ruminations',
    title: 'Difficulté à s’endormir, pensées en boucle',
    categoryLabel: 'Sommeil & calme',
    scenario:
      'Vous êtes fatiguée de votre journée, mais une fois au lit, votre cerveau passe en revue la liste de courses, les plants de courgettes et vos projets de la semaine. Une heure passe sans trouver le sommeil.',
    steps: [
      {
        stepTitle: 'Mise en jeu : préparer le terrain du sommeil',
        prompt:
          'Quel rituel installé une heure avant le coucher aide réellement le cerveau à basculer vers le repos ?',
        caddieHint:
          'L’œil détecte la lumière bleue comme un soleil de midi ; et ce qui reste écrit sur le papier n’a plus besoin d’être retenu en tête.',
        options: [
          {
            id: 'mq-15-s1-a',
            label:
              'Regarder les actualités et des vidéos sur votre téléphone sous la couette jusqu’à tomber de fatigue.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La lumière bleue freine la mélatonine et les contenus stimulants maintiennent le système nerveux en état d’alerte.',
          },
          {
            id: 'mq-15-s1-b',
            label:
              'Lumière tamisée, zéro écran, noter ses tâches sur un carnet, chambre fraîche (~18 °C) et 5 minutes de respiration lente (4 s / 6 s).',
            isCorrect: true,
            feedback:
              'Gagnant ! Décharger le mental sur papier et allonger l’expiration envoient au cerveau un signal clair de sécurité et de détente.',
          },
          {
            id: 'mq-15-s1-c',
            label:
              'Prendre un bain brûlant à 42 °C juste avant de sauter sous une couette épaisse.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le corps a besoin de baisser légèrement sa température interne pour s’endormir : un bain brûlant immédiat retarde souvent l’endormissement.',
          },
          {
            id: 'mq-15-s1-d',
            label:
              'Boire un thé vert bien infusé au salon en vérifiant ses courriels du lendemain.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'La théine et l’anticipation des tâches repoussent nettement la phase d’endormissement.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : la synergie relaxante du soir',
        prompt:
          'Pour accompagner ce sas apaisant, quelle approche naturelle douce privilégiez-vous ?',
        caddieHint:
          'Deux classiques des tisanières françaises et une odeur apaisante posée à distance sur la table de nuit.',
        options: [
          {
            id: 'mq-15-s2-a',
            label:
              'Un grand bol de romarin et de thym très concentré 10 minutes avant de dormir.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le romarin est plutôt tonique le matin et un trop grand volume liquide tardif réveille pour uriner.',
          },
          {
            id: 'mq-15-s2-b',
            label:
              'Un petit verre de digestif alcoolisé pour « assommer » le mental plus rapidement.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’alcool accélère parfois l’assoupissement mais sabote le sommeil profond et déclenche des réveils vers 3 h du matin.',
          },
          {
            id: 'mq-15-s2-c',
            label:
              'Déposer 5 gouttes d’HE de menthe poivrée directement sur la taie d’oreiller.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La menthe poivrée est stimulante, irritante pour les yeux/voies aériennes et totalement inadaptée pour s’endormir.',
          },
          {
            id: 'mq-15-s2-d',
            label:
              'Une tasse tiède de mélisse et tilleul (ou passiflore) 45 min avant le lit, et 2 gouttes d’HE de lavande vraie sur un galet sur la table de nuit.',
            isCorrect: true,
            feedback:
              'Très doux et très juste ! Mélisse, tilleul et olfaction de lavande vraie apaisent les ruminations sans créer de dépendance.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Difficultés d’endormissement',
      protocol:
        'Couper les écrans 1 heure avant le coucher, tamiser la lumière, aérer la chambre (18–19 °C idéalement) et noter les pensées de demain sur un carnet. Préparer une petite tasse (150 ml pour éviter les réveils urinaires) d’infusion de mélisse + tilleul (ou verveine odorante / passiflore), 1 c. à café infusée 8 min à couvert, 45 min avant le lit. Au coucher : 2 gouttes d’HE de lavande vraie (ou petit grain bigarade) sur un galet ou un mouchoir posé loin du visage, plus 5 minutes de respiration 4 s inspiration / 6 s expiration.',
      precaution:
        'Ne pas verser d’huile essentielle directement au contact du visage sur l’oreiller. Si vous prenez des somnifères, anxiolytiques ou antidépresseurs, demander un avis médical/pharmacien avant toute cure concentrée de plantes calmantes (surtout valériane ou millepertuis).',
      redFlag:
        'Consulter un médecin si l’insomnie dure plus d’un mois avec épuisement diurne, somnolence au volant, ronflements sonores avec pauses respiratoires (apnée du sommeil), ou baisse morale persistante.',
      approaches: ['Hygiène de vie', 'Phytothérapie', 'Aromathérapie'],
    },
  },
  {
    id: 'mq-16',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 380,
    topicKey: 'reveils-nocturnes-3h',
    title: 'Réveils réguliers vers 3 h du matin',
    categoryLabel: 'Sommeil & équilibre',
    scenario:
      'Vous vous endormez sans mal vers 22 h 30, puis depuis deux semaines vos yeux s’ouvrent systématiquement vers 3 h du matin, sans pouvoir retrouver facilement le sommeil.',
    steps: [
      {
        stepTitle: 'Mise en jeu : éviter d’entretenir l’éveil',
        prompt:
          'Au moment même du réveil nocturne, quel réflexe vous donne les meilleures chances de replonger vite ?',
        caddieHint:
          'Consulter l’heure lance immédiatement un calcul mental stressant sur le nombre d’heures restantes.',
        options: [
          {
            id: 'mq-16-s1-a',
            label:
              'Ne pas regarder l’heure ni l’écran, rester dans la pénombre et allonger calmement l’expiration pour apaiser le rythme cardiaque.',
            isCorrect: true,
            feedback:
              'Excellent réflexe ! Sans lumière ni calcul mental, le taux de cortisol n’est pas relancé et le cycle suivant reprend bien plus naturellement.',
          },
          {
            id: 'mq-16-s1-b',
            label:
              'Allumer le téléphone pour lire les nouvelles et vérifier exactement combien de minutes il reste avant le réveil.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La lumière et la pression horaire stimulent l’adrénaline et transforment un micro-réveil banal en insomnie complète.',
          },
          {
            id: 'mq-16-s1-c',
            label:
              'Aller manger un bol de céréales très sucrées ou des biscuits dans la cuisine illuminée.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le sucre et la lumière vive dérèglent votre horloge interne et conditionnent le cerveau à réclamer à manger chaque nuit à 3 h.',
          },
          {
            id: 'mq-16-s1-d',
            label:
              'Se retourner avec colère en répétant qu’il faut absolument dormir dans la minute.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'L’injonction au sommeil augmente la tension nerveuse : on ne force pas l’endormissement, on l’invite par le calme.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : revoir l’équilibre du soir',
        prompt:
          'Pour prévenir ces réveils en deuxième partie de nuit, quelle piste de fond est la plus pertinente ?',
        caddieHint:
          'L’alcool et les dîners très sucrés provoquent souvent un rebond glycémique et un pic de cortisol au milieu de la nuit.',
        options: [
          {
            id: 'mq-16-s2-a',
            label:
              'Ajouter un verre de vin rouge au dîner pour rendre le sommeil plus lourd.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'C’est exactement l’inverse : en étant éliminé au milieu de la nuit, l’alcool fragmente les cycles et cause les réveils vers 2–4 h.',
          },
          {
            id: 'mq-16-s2-b',
            label:
              'Prendre un dîner léger mais rassasiant sans excès de sucre ni alcool, et s’aider d’une plante apaisante régulatrice (passiflore ou aubépine).',
            isCorrect: true,
            feedback:
              'Bravo ! Stabiliser le dîner et apaiser le terrain nerveux (notamment la passiflore) réduit nettement ces réveils précoces.',
          },
          {
            id: 'mq-16-s2-c',
            label:
              'Sauter totalement le dîner tous les soirs pour reposer le système digestif.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Une hypoglycémie nocturne déclenche une sécrétion d’adrénaline et de cortisol qui réveille précisément vers 3 h du matin.',
          },
          {
            id: 'mq-16-s2-d',
            label:
              'Faire une longue sieste de deux heures l’après-midi dans le hamac.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Une sieste trop longue consomme une grande partie de la pression de sommeil nécessaire pour tenir toute la nuit.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Réveils nocturnes (3 h du matin)',
      protocol:
        'Privilégier un dîner digeste mais équilibré (légumes cuits, protéines légères, féculents complets en portion modérée, limiter alcool et sucres rapides le soir). Limiter les siestes à 20 min avant 15 h. En cure douce de 2 à 3 semaines : infusion de passiflore ou de sommités d’aubépine (1 c. à café dans 150 ml d’eau, 10 min à couvert) en début de soirée. En cas de réveil persistant > 20 min : sortir calmement lire quelques pages sous lumière douce chaude avant de revenir se coucher.',
      precaution:
        'L’aubépine nécessite un avis médical/pharmacien en cas de traitement cardiaque ou antihypertenseur. La passiflore ne doit pas être cumulée sans avis avec des sédatifs puissants.',
      redFlag:
        'Consulter un médecin si les réveils s’accompagnent de palpitations ou douleurs thoraciques, d’essoufflement couché, de sueurs nocturnes abondantes, de soif excessive et mictions très fréquentes (dépistage diabète), ou de signes dépressifs durables.',
      approaches: ['Hygiène de vie', 'Phytothérapie', 'Gestes doux'],
    },
  },
  {
    id: 'mq-17',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 342,
    topicKey: 'jambes-lourdes-chaleur',
    title: 'Jambes lourdes par chaleur provençale',
    categoryLabel: 'Circulation',
    scenario:
      'Fin juillet, après une matinée debout au marché suivie d’un arrosage en fin de journée, vos chevilles sont légèrement marquées par les chaussettes et vos deux mollets semblent lourds et fatigués.',
    steps: [
      {
        stepTitle: 'Mise en jeu : relancer le retour veineux',
        prompt:
          'De retour à la maison, quel geste physique soulage le plus vite cette sensation de lourdeur ?',
        caddieHint:
          'Pensez au sens des valvules veineuses : on accompagne toujours le sang des chevilles vers le haut, avec de la fraîcheur.',
        options: [
          {
            id: 'mq-17-s1-a',
            label:
              'Plonger les jambes dans un bain bien chaud pendant 30 minutes puis s’asseoir les jambes croisées.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La chaleur dilate les veines et croiser les jambes comprime le retour veineux : double aggravation assurée.',
          },
          {
            id: 'mq-17-s1-b',
            label:
              'Passer un jet d’eau fraîche en remontant des chevilles vers les cuisses, puis surélever les jambes 15 minutes.',
            isCorrect: true,
            feedback:
              'Très juste ! L’eau fraîche tonifie la paroi veineuse et la surélévation draine naturellement grâce à la gravité.',
          },
          {
            id: 'mq-17-s1-c',
            label:
              'Rester debout immobile contre le plan de travail pour habituer les chevilles à la chaleur.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le piétinement statique est l’ennemi n° 1 des veines : c’est la pompe musculaire du mollet en mouvement qui fait remonter le sang.',
          },
          {
            id: 'mq-17-s1-d',
            label:
              'Frotter vigoureusement du haut des cuisses vers les chevilles avec un gant sec.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'On masse toujours de bas en haut (vers le cœur) et sans friction agressive sur des veines fragiles.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : la plante amie des veines',
        prompt:
          'Pour soutenir le tonus veineux au fil de l’été, quel choix naturel est le plus classique et sûr ?',
        caddieHint:
          'Elle rougit magnifiquement à l’automne dans les vignobles du Sud et renferme de précieux polyphénols protecteurs.',
        options: [
          {
            id: 'mq-17-s2-a',
            label:
              'Prendre de fortes doses d’huile essentielle de cyprès toujours vert par voie orale.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’automédication orale en HE est risquée, et le cyprès toujours vert est déconseillé en cas d’antécédent de cancer hormonodépendant.',
          },
          {
            id: 'mq-17-s2-b',
            label:
              'Mettre des compresses chaudes d’argile bouillante autour des chevilles.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La chaleur accentue la dilatation veineuse ; sur les jambes lourdes, l’argile éventuelle s’utilise uniquement fraîche.',
          },
          {
            id: 'mq-17-s2-c',
            label:
              'Réduire drastiquement son hydratation pour éviter que les chevilles ne gonflent.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Boire moins épaissit le sang et favorise la rétention et le risque de complications veineuses, surtout par forte chaleur.',
          },
          {
            id: 'mq-17-s2-d',
            label:
              'Une cure de vigne rouge (tisane ou extrait adapté) associée à un gel frais ascendant et à de la marche quotidienne.',
            isCorrect: true,
            feedback:
              'Bravo ! La vigne rouge (comme l’hamamélis) renforce naturellement les capillaires et la marche active la pompe des mollets.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Jambes lourdes par chaleur estivale',
      protocol:
        'Terminer chaque douche par un jet d’eau fraîche (pas glacée) en remontant des pieds vers le haut des cuisses. Allongée 15 minutes en fin de journée, poser les jambes sur deux coussins (légèrement plus hautes que le cœur). En soutien végétal : infusion de feuilles de vigne rouge (1 c. à soupe pour 250 ml d’eau, infusée 10 min, 2 tasses/jour) ou extrait standardisé. Un gel frais (menthol léger ou hamamélis) s’applique toujours en lissage doux ascendant. Penser à surélever les pieds du lit de 5 cm en période caniculaire.',
      precaution:
        'Le marron d’Inde et la vigne rouge en extraits concentrés demandent un avis médical en cas de prise d’anticoagulants, de grossesse ou d’allaitement. L’HE de cyprès toujours vert est contre-indiquée en cas d’antécédent de cancer hormonodépendant ou de mastose. La contention veineuse prescrite reste la référence si la gêne est chronique.',
      redFlag:
        'Consulter en urgence (ou appeler le 15) si un seul mollet devient soudainement gonflé, rouge, chaud et douloureux (suspicion de phlébite/thrombose), en cas d’essoufflement brutal ou de douleur thoracique, ou si des lésions cutanées suintantes apparaissent sur les chevilles.',
      approaches: ['Gestes doux', 'Phytothérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-18',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 350,
    topicKey: 'crampes-nocturnes-mollets',
    title: 'Crampe brutale au mollet en pleine nuit',
    categoryLabel: 'Muscles & minéraux',
    scenario:
      'Après une longue journée à marcher sur les 18 trous vallonnés en plein soleil, une crampe aiguë vous réveille en saisissant soudainement le mollet droit.',
    steps: [
      {
        stepTitle: 'Mise en jeu : libérer le muscle sur l’instant',
        prompt:
          'Quel geste immédiat met fin le plus sûrement au spasme musculaire ?',
        caddieHint:
          'Pour casser une contraction involontaire du mollet, il faut inverser doucement son mouvement en rapprochant les orteils du tibia.',
        options: [
          {
            id: 'mq-18-s1-a',
            label:
              'Tendre la pointe du pied le plus fort possible vers le bas sous la couette.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Pointer les orteils raccourcit encore le muscle du mollet et accentue brutalement la crampe.',
          },
          {
            id: 'mq-18-s1-b',
            label:
              'Tendre doucement la jambe et tirer la pointe du pied vers soi (ou poser le pied nu bien à plat au sol), puis masser légèrement une fois détendu.',
            isCorrect: true,
            feedback:
              'Parfait ! L’étirement lent en flexion dorsale envoie un signal d’inhibition qui relâche rapidement les fibres crispées.',
          },
          {
            id: 'mq-18-s1-c',
            label:
              'Donner des coups de poing secs sur le mollet pour réveiller le nerf.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Frapper un muscle déjà en spasme risque de provoquer une lésion des fibres (micro-déchirure) et un hématome.',
          },
          {
            id: 'mq-18-s1-d',
            label:
              'Placer immédiatement un savon de Marseille sous le drap comme remède unique.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Bien que très répandu en folklore, le savon au lit n’a aucun effet démontré sur la crampe aiguë ni sur l’équilibre minéral.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : corriger le terrain de fond',
        prompt:
          'Pour éviter que les crampes ne reviennent la nuit suivante après le golf, quelle stratégie privilégiez-vous ?',
        caddieHint:
          'La transpiration emporte eau et électrolytes clés : pensez à recharger le réservoir avant même de ressentir la soif.',
        options: [
          {
            id: 'mq-18-s2-a',
            label:
              'S’hydrater régulièrement toute la journée et renforcer les apports en magnésium (bisglycinate doux ou eaux/aliments riches : amandes, légumes verts, banane).',
            isCorrect: true,
            feedback:
              'Excellent coup ! Eau, magnésium bien assimilé et potassium alimentaire soutiennent directement la relaxation musculaire.',
          },
          {
            id: 'mq-18-s2-b',
            label:
              'Arrêter totalement de saler ses plats et supprimer l’eau après 17 h.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Réduire excessivement l’eau et le sodium après un effort sous la chaleur favorise exactement la déshydratation et les crampes.',
          },
          {
            id: 'mq-18-s2-c',
            label:
              'Prendre de fortes doses d’oxyde de magnésium bon marché en une seule prise le soir.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'L’oxyde de magnésium est peu absorbé et provoque surtout des diarrhées qui aggravent les pertes hydriques et minérales.',
          },
          {
            id: 'mq-18-s2-d',
            label:
              'Remplacer l’eau du parcours par deux verres de vin blanc frais au 19e trou.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’alcool est diurétique : il accentue la déshydratation musculaire nocturne au lieu de la compenser.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Crampes nocturnes aux mollets',
      protocol:
        'Sur le moment : tendre la jambe et ramener lentement les orteils vers le tibia (à la main ou avec une serviette passée sous l’avant-pied), maintenir 15 à 20 secondes jusqu’au relâchement. En prévention : boire régulièrement avant, pendant et après le golf (eau plate et un peu d’eau bicarbonatée/magnésienne), manger des sources de magnésium et potassium (amandes, noisettes, lentilles, légumes verts, banane, chocolat noir 70 %), étirer doucement les mollets avant le coucher. Cure éventuelle de bisglycinate ou citrate de magnésium (bien tolérés).',
      precaution:
        'En cas d’insuffisance rénale, ne jamais prendre de complément de magnésium ou potassium sans avis médical. Certaines crampes récurrentes sont liées à des médicaments (diurétiques, statines) ou à une insuffisance veineuse : en parler au médecin sans jamais arrêter un traitement seul.',
      redFlag:
        'Consulter rapidement si les crampes deviennent quotidiennes et très douloureuses, si un mollet reste gonflé, rouge, chaud ou sensible au toucher au réveil (suspicion de phlébite), s’il existe des fourmillements/pertes de force, ou si les urines sont très foncées après un effort intense.',
      approaches: ['Gestes doux', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-19',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 365,
    topicKey: 'arthrose-doigts-raideur-mains',
    title: 'Raideur matinale des doigts au réveil',
    categoryLabel: 'Articulations',
    scenario:
      'En ce matin frais, vos doigts mettent vingt bonnes minutes à se dérouiller pour refermer la poignée de la cafetière. Les articulations sont un peu noueuses mais ni rouges vif ni chaudes, et vous aimeriez tailler vos rosiers.',
    steps: [
      {
        stepTitle: 'Mise en jeu : dérouiller avec tact',
        prompt:
          'Comment aider vos mains à retrouver de la souplesse avant de saisir vos outils ?',
        caddieHint:
          'Sur une raideur mécanique froide et sèche, la douceur humide réveille la mobilité sans jamais brusquer le cartilage.',
        options: [
          {
            id: 'mq-19-s1-a',
            label:
              'Plonger les mains dans de l’eau glacée puis pincer une balle très dure à pleine force.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Le froid intense et le forçage sur des doigts raides accentuent la douleur et risquent de déclencher une poussée inflammatoire.',
          },
          {
            id: 'mq-19-s1-b',
            label:
              'Tremper les mains 5 minutes dans de l’eau tiède en ouvrant et fermant lentement les doigts, puis utiliser des outils ergonomiques.',
            isCorrect: true,
            feedback:
              'Excellent ! La chaleur humide lubrifie la mécanique articulaire et les manches ergonomiques préservent vos doigts au jardin.',
          },
          {
            id: 'mq-19-s1-c',
            label:
              'Forcer pour faire craquer chaque phalange une par une avant de sortir.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Tirer ou tordre brusquement une articulation arthrosique irrite la capsule et les ligaments voisins.',
          },
          {
            id: 'mq-19-s1-d',
            label:
              'Éviter de bouger les doigts de toute la journée pour ne plus user le cartilage.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'L’immobilité prive le cartilage de nutrition (le mouvement pompe le liquide synovial) et aggrave l’enraidissement.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : soutien végétal raisonné',
        prompt:
          'Parmi ces pistes naturelles de fond (en l’absence de contre-indication gastrique ou anticoagulante), laquelle est la plus adaptée ?',
        caddieHint:
          'La griffe du diable et les feuilles du petit fruit noir de Bourgogne font partie des références douces de l’herboristerie articulaire.',
        options: [
          {
            id: 'mq-19-s2-a',
            label:
              'Une cure de feuilles de cassis en tisane (ou d’harpagophytum adapté) associée à une alimentation riche en oméga-3.',
            isCorrect: true,
            feedback:
              'Très juste ! Feuilles de cassis et harpagophytum apaisent le terrain articulaire chronique, idéalement relayés par les oméga-3 de l’assiette.',
          },
          {
            id: 'mq-19-s2-b',
            label:
              'Boire un litre de vinaigre de cidre pur par jour pour « dissoudre » les calcifications.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Mythe nocif : le vinaigre pur brûle l’œsophage, détruit l’émail dentaire et ne dissout aucune lésion arthrosique.',
          },
          {
            id: 'mq-19-s2-c',
            label:
              'Supprimer tous les corps gras (y compris l’huile d’olive et les noix) de son alimentation.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Les bons acides gras (huile d’olive, noix, sardines) participent au contraire à limiter l’inflammation de bas grade.',
          },
          {
            id: 'mq-19-s2-d',
            label:
              'Appliquer des cataplasmes de moutarde brûlante sur une articulation déjà enflammée.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Trop agressif et brûlant pour la peau fine des doigts, sans bénéfice protecteur pour l’articulation.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Arthrose des doigts / raideur matinale',
      protocol:
        'Au lever, plonger les mains 5 minutes dans une bassine d’eau tiède et mobiliser lentement chaque doigt (ouvrir en éventail, toucher le pouce). En phytothérapie : infusion de feuilles de cassis (1 c. à soupe pour 250 ml, 10 min, 2 tasses/jour) en cure de 3 semaines, ou harpagophytum (en gélules standardisées) sur conseil du pharmacien. Mettre au menu petits poissons gras, huile de colza/olive et noix. Au jardin : sécateur à crémaillère léger et pauses fréquentes ; en dehors d’une poussée rouge/chaude, cataplasme d’argile verte tiède.',
      precaution:
        'La reine-des-prés et la gaulthérie contiennent des dérivés salicylés (contre-indiqués si allergie aspirine ou anticoagulants). L’harpagophytum demande un avis médical en cas d’ulcère gastrique/duodénal, de calculs biliaires, de reflux sévère ou de traitement anticoagulant/anti-HTA. En phase aiguë gonflée et chaude, préférer le froid léger plutôt que le chaud.',
      redFlag:
        'Consulter un médecin si la raideur matinale dépasse systématiquement 1 heure, si plusieurs articulations gonflent symétriquement en étant rouges et chaudes (dépistage de rhumatisme inflammatoire type polyarthrite), ou en cas de fièvre avec doigt très gonflé (infection).',
      approaches: ['Gestes doux', 'Phytothérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-20',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 329,
    topicKey: 'debut-rhume-nez-qui-coule',
    title: 'Début de rhume après un coup de mistral',
    categoryLabel: 'ORL & saison',
    scenario:
      'Vous rentrez légèrement refroidie de votre parcours de fin d’automne : éternuements en série, nez clair qui commence à couler, petits frissons passagers sans fièvre élevée.',
    steps: [
      {
        stepTitle: 'Mise en jeu : dégager la porte d’entrée',
        prompt:
          'Quel premier geste simple diminue la charge virale locale et aide vos muqueuses nasales dès ce soir ?',
        caddieHint:
          'Pensez au lavage mécanique tout doux avec une eau à la même salinité que nos cellules — ni trop fort, ni huilé.',
        options: [
          {
            id: 'mq-20-s1-a',
            label:
              'Introduire 1 goutte d’huile essentielle d’eucalyptus pure à l’intérieur de chaque narine.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Extrêmement irritant et dangereux : une HE pure brûle la muqueuse nasale et peut déclencher un spasme respiratoire.',
          },
          {
            id: 'mq-20-s1-b',
            label:
              'Laver le nez au sérum physiologique ou eau de mer isotonique, bien s’hydrater chaudement et se reposer.',
            isCorrect: true,
            feedback:
              'Parfait ! Le lavage isotonique nettoie mécaniquement les sécrétions et les virus/irritants tout en hydratant les cils protecteurs.',
          },
          {
            id: 'mq-20-s1-c',
            label:
              'Forcer sur une grosse séance de sport intense pour « éliminer » le virus par la sueur.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Un effort intense épuise temporairement les réserves immunitaires alors que le corps réclame plutôt repos et chaleur douce.',
          },
          {
            id: 'mq-20-s1-d',
            label:
              'Commencer aussitôt les antibiotiques restants dans l’armoire à pharmacie.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Un rhume est d’origine virale : les antibiotiques sont totalement inefficaces, détruisent le microbiote et créent des résistances.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : l’inhalation bien encadrée',
        prompt:
          'Sans asthme ni épilepsie, quelle méthode aromatique dégage confortablement le nez à la maison ?',
        caddieHint:
          'Une vapeur humide tiède au-dessus d’un bol, en gardant les yeux fermés et sans ressortir immédiatement dans le vent froid.',
        options: [
          {
            id: 'mq-20-s2-a',
            label:
              'Verser 15 gouttes d’huile essentielle dans un bol bouillant, respirer yeux ouverts puis sortir immédiatement promener le chien.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Trop concentré (brûlure des yeux/voies aériennes) et sortir dans le froid après dilatation des muqueuses aggrave l’irritation.',
          },
          {
            id: 'mq-20-s2-b',
            label:
              'Faire une inhalation humide de 5–10 min avec 2 à 3 gouttes d’HE d’eucalyptus radié (ou ravintsara), yeux fermés, en restant au chaud ensuite.',
            isCorrect: true,
            feedback:
              'C’est tout juste ! L’eucalyptus radié et le ravintsara sont des incontournables hivernaux doux et remarquablement efficaces en inhalation modérée.',
          },
          {
            id: 'mq-20-s2-c',
            label:
              'Chauffer une bougie parfumée de synthèse toute la soirée fenêtres fermées.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les parfums de synthèse et la fumée irritent davantage les muqueuses respiratoires déjà sensibilisées.',
          },
          {
            id: 'mq-20-s2-d',
            label:
              'Avaler deux cuillères à soupe d’huile végétale d’eucalyptus maison.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Inefficace sur la congestion nasale et potentiellement toxique selon la préparation.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Début de rhume / nez qui coule',
      protocol:
        'Effectuer 3 à 4 lavages nasaux par jour au sérum physiologique ou spray d’eau de mer isotonique, boire régulièrement tisanes tièdes (thym, sureau) et bouillons, bien aérer la chambre. En inhalation humide : 2 à 3 gouttes d’HE d’eucalyptus radié (Eucalyptus radiata) ou de ravintsara (Cinnamomum camphora ct cinéole) dans un bol d’eau chaude (non bouillante), respirer 5 à 10 min sous une serviette, yeux fermés. Attendre au moins 30 à 45 minutes avant de sortir au froid.',
      precaution:
        'Ne jamais introduire d’HE pure dans les narines. Les inhalations d’HE riches en 1,8-cinéole sont contre-indiquées en cas d’asthme, d’épilepsie, de grossesse (surtout 1er trimestre), d’allaitement et chez l’enfant (avant 7 à 12 ans selon l’HE). Ne pas oublier de jeter les mouchoirs et de se laver les mains.',
      redFlag:
        'Consulter un médecin en cas de fièvre élevée (> 39 °C) ou durant plus de 3 jours, douleur vive unilatérale au front/joues (sinusite), douleur à l’oreille, gêne respiratoire ou aggravation après une première amélioration.',
      approaches: ['Gestes doux', 'Aromathérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-21',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 338,
    topicKey: 'gorge-irritee-picotements',
    title: 'Gorge qui pique sans fièvre élevée',
    categoryLabel: 'ORL & douceur',
    scenario:
      'Depuis ce matin, vous ressentez une irritation et de légers picotements au fond de la gorge en avalant votre salive. Température à 37,2 °C, pas de ganglions douloureux ni de gêne à respirer.',
    steps: [
      {
        stepTitle: 'Mise en jeu : chouchouter les muqueuses',
        prompt:
          'Quel environnement et quel geste quotidien évitent d’enflammer davantage cette gorge sensible ?',
        caddieHint:
          'Une muqueuse irritée craint les extrêmes thermiques : privilégiez le tiède enveloppant et la douceur vocale.',
        options: [
          {
            id: 'mq-21-s1-a',
            label:
              'Boire un grog brûlant très alcoolisé en chuchotant fort toute la journée.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Le liquide brûlant et l’alcool agressent directement la muqueuse irritée ; chuchoter fatigue paradoxalement les cordes vocales.',
          },
          {
            id: 'mq-21-s1-b',
            label:
              'Maintenir l’air pas trop sec, reposer la voix sans chuchoter, et boire tiède avec une cuillère de miel de thym ou lavande.',
            isCorrect: true,
            feedback:
              'Très juste ! Le tiède hydrate, le miel local dépose un film adoucissant et apaisant, et le repos vocal calme l’inflammation.',
          },
          {
            id: 'mq-21-s1-c',
            label:
              'Manger des glaces en série et sucer des pastilles très piquantes au piment.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les pastilles piquantes irritent la gorge à vif et le froid vif excessif est souvent inconfortable en début d’irritation virale.',
          },
          {
            id: 'mq-21-s1-d',
            label:
              'Prendre tout de suite un comprimé d’antibiotique d’une boîte entamée.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Sans test positif d’angine bactérienne (TROD), la majorité des maux de gorge sont viraux ; l’automédication antibiotique est une erreur.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : l’infusion ou le gargarisme ciblé',
        prompt:
          'Quelle plante médicinale provençale choisissez-vous pour préparer une boisson tiède apaisante ?',
        caddieHint:
          'C’est la grande aromatique des garrigues ensoleillées, idéale mariée à une fleur ou racine adoucissante et au miel.',
        options: [
          {
            id: 'mq-21-s2-a',
            label:
              'Une infusion de thym doux et guimauve avec une cuillère de miel de lavande (ou gargarisme d’eau tiède salée).',
            isCorrect: true,
            feedback:
              'Magnifique duo ! Le thym assainit en douceur tandis que la guimauve et le miel enveloppent la gorge irritée.',
          },
          {
            id: 'mq-21-s2-b',
            label:
              'Un bain de gorge au jus de citron pur suivi de vinaigre pur non dilué.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’acidité non diluée pique fortement les muqueuses et aggrave la sensation de brûlure.',
          },
          {
            id: 'mq-21-s2-c',
            label:
              'Avaler 3 gouttes d’HE d’origan compact pur dans une gorgée d’eau chaude.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’origan compact est très dermocaustique et non miscible dans l’eau : risque sérieux de brûlure buccale et œsophagienne.',
          },
          {
            id: 'mq-21-s2-d',
            label:
              'Boire un grand bol de café très fort bien sucré.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Le café est asséchant et acide ; il n’apaise pas une irritation pharyngée.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Gorge irritée et picotements légers',
      protocol:
        'Infuser 1 c. à café de thym doux (Thymus vulgaris) et 1 c. à café de racine/feuille de guimauve (ou mauve) 8 min à couvert dans 250 ml d’eau frémissante. Filtrer, laisser tiédir puis ajouter 1 c. à café de miel de thym ou de lavande (ne pas mettre le miel dans l’eau bouillante). Boire 2 à 3 tasses par jour. En complément : gargarisme tiède (1/2 c. à café de sel fin ou bicarbonate dans un verre d’eau tiède, à recracher) matin et soir.',
      precaution:
        'Ne jamais donner de miel à un enfant de moins d’un an. Les gargarismes à la sauge officinale (sans avaler) sont à éviter en cure prolongée ou en cas de grossesse, épilepsie ou antécédent hormonodépendant. Boire tiède, jamais brûlant. Si la gorge reste douloureuse, un pharmacien peut réaliser un test rapide d’orientation diagnostique (TROD angine).',
      redFlag:
        'Consulter rapidement en cas de fièvre élevée (> 38,5 °C), difficulté à avaler sa salive ou à ouvrir la bouche, voix modifiée (« voix de patate chaude »), ganglions très gonflés, plaques blanches sur les amygdales ou gêne respiratoire.',
      approaches: ['Phytothérapie', 'Gestes doux', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-22',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 355,
    topicKey: 'toux-seche-irritation-soir',
    title: 'Toux sèche d’irritation au coucher',
    categoryLabel: 'ORL & sommeil',
    scenario:
      'Depuis deux jours, dès que vous vous glissez sous le drap dans une chambre un peu chauffée, un petit chatouillement déclenche des quintes de toux sèche, sans crachat ni fièvre.',
    steps: [
      {
        stepTitle: 'Mise en jeu : apaiser la chambre et le larynx',
        prompt:
          'Quel aménagement simple réduit les quintes nocturnes avant même la première gorgée de tisane ?',
        caddieHint:
          'L’air sec et la position complètement plate favorisent le chatouillement et le réflexe de toux la nuit.',
        options: [
          {
            id: 'mq-22-s1-a',
            label:
              'Monter le chauffage à 23 °C et s’allonger très à plat sur le dos.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Un air surchauffé et sec irrite encore la trachée, et l’écoulement nasal arrière irrite davantage en position plate.',
          },
          {
            id: 'mq-22-s1-b',
            label:
              'Aérer la pièce, humidifier légèrement l’air (~45–50 %), rehausser l’oreiller et prendre 1 cuillère de miel avant le brossage des dents.',
            isCorrect: true,
            feedback:
              'Parfait ! L’humidité tempérée, l’inclinaison douce et le miel calment mécaniquement le réflexe de toux nocturne.',
          },
          {
            id: 'mq-22-s1-c',
            label:
              'Prendre un sirop fluidifiant (mucolytique) juste au moment de se coucher.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Un mucolytique est inutile sur une toux sèche et risque même d’encombrer ou d’irriter la nuit en position allongée.',
          },
          {
            id: 'mq-22-s1-d',
            label:
              'Vaporiser du parfum d’ambiance ou de l’encens dans la chambre pour purifier l’air.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Les fumées d’encens et sprays parfumés sont de puissants irritants bronchiques qui relancent immédiatement la toux.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : la tisane pectorale douce',
        prompt:
          'Quelle plante émolliente traditionnelle calme en priorité une toux sèche d’irritation ?',
        caddieHint:
          'Celle aux grands pétales jaunes qui pousse parfois au soleil : si on la choisit, il faut toujours la filtrer très finement !',
        options: [
          {
            id: 'mq-22-s2-a',
            label:
              'Une infusion de fleurs de bouillon-blanc (filtrée au filtre à café) ou de mauve / coquelicot.',
            isCorrect: true,
            feedback:
              'Bien joué ! Les fleurs pectorales riches en mucilages adoucissent remarquablement le chatouillement — et le filtre à café retient les petits poils irritants du bouillon-blanc.',
          },
          {
            id: 'mq-22-s2-b',
            label:
              'Une infusion de fleurs de bouillon-blanc bue directement sans la filtrer.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Les microscopiques poils des fleurs du bouillon-blanc chatouillent la gorge et font tousser encore plus si on n’utilise pas un filtre papier.',
          },
          {
            id: 'mq-22-s2-c',
            label:
              'Quelques gouttes pures d’HE de pin sylvestre avalées directement à la cuillère.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Trop irritante et non sécurisée en ingestion pure ; elle peut brûler la gorge et déclencher des quintes réflexes.',
          },
          {
            id: 'mq-22-s2-d',
            label:
              'Un verre de thé noir bien astringent et sec avant de dormir.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les tanins assèchent la bouche et la théine empêche de retrouver le sommeil après la quinte.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Toux sèche d’irritation nocturne',
      protocol:
        'Aérer la chambre 10 min avant le coucher, viser 18–19 °C et une humidité douce (bol d’eau tiède près du radiateur ou linge humide), surélever légèrement le buste. Boire une infusion tiède de fleurs de mauve, coquelicot ou bouillon-blanc (1 c. à soupe dans 250 ml d’eau frémissante, infusée 10 min à couvert). Filtrer IMPÉRATIVEMENT le bouillon-blanc au filtre à café papier ou tissu très fin. Terminer par 1 c. à café de miel (avant le brossage de dents) si besoin.',
      precaution:
        'Ne jamais donner de miel avant 1 an. Ne pas utiliser de mucolytique fluidifiant sur une toux sèche ni au coucher. Certaines toux sèches nocturnes proviennent d’un reflux acide silencieux, d’un asthme ou d’un médicament antihypertenseur (inhibiteur de l’enzyme de conversion) : ne pas laisser traîner sans avis.',
      redFlag:
        'Consulter rapidement en cas de gêne respiratoire ou sifflement, douleur thoracique, fièvre persistante, crachats sanglants, ou toux qui persiste plus de 3 semaines sans amélioration.',
      approaches: ['Hygiène de vie', 'Phytothérapie', 'Gestes doux'],
    },
  },
  {
    id: 'mq-23',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 370,
    topicKey: 'coup-de-soleil-leger',
    title: 'Coup de soleil sur les épaules au parcours',
    categoryLabel: 'Peau & soleil du Sud',
    scenario:
      'Fin mai, vous avez oublié de remettre de la crème sur le haut des épaules au départ du trou n° 10. Au retour, la peau est rose-rouge, chaude au toucher et sensible à la bretelle du sac, mais sans cloque ni malaise.',
    steps: [
      {
        stepTitle: 'Mise en jeu : éteindre le feu intérieur et extérieur',
        prompt:
          'Quel enchaînement est prioritaire dès que vous constatez cette brûlure solaire légère ?',
        caddieHint:
          'Commencez par quitter le rayonnement et abaisser doucement la température tout en rendant de l’eau au corps entier.',
        options: [
          {
            id: 'mq-23-s1-a',
            label:
              'Passer à l’ombre, refroidir sous une douche tiède-fraîche (ou compresses fraîches 15 min) et boire abondamment de l’eau fraîche.',
            isCorrect: true,
            feedback:
              'Très bon départ ! On stoppe l’exposition, on calme la chaleur cutanée en douceur et on compense la perte hydrique liée à l’inflammation.',
          },
          {
            id: 'mq-23-s1-b',
            label:
              'Retourner prendre le soleil 15 minutes le lendemain pour « transformer le rouge en bronzage ».',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Exposer une peau déjà brûlée aggrave les lésions cellulaires, augmente les cloques et accélère le vieillissement et le risque cutané.',
          },
          {
            id: 'mq-23-s1-c',
            label:
              'Prendre une douche brûlante pour « tirer » le feu hors des épaules.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’eau chaude amplifie la vasodilatation, la douleur et la sensation de cuisson.',
          },
          {
            id: 'mq-23-s1-d',
            label:
              'Étaler aussitôt une couche épaisse de beurre salé ou de monoï parfumé.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les corps gras occlusifs et parfums enferment la chaleur dans la peau fraîchement brûlée et irritent davantage.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : le soin après-soleil vraiment sûr',
        prompt:
          'Une fois les épaules refroidies et tamponnées doucement, quel soin naturel posez-vous ?',
        caddieHint:
          'Une plante grasse transparente rafraîchit sans film gras… et méfiez-vous d’une huile rouge provençale célèbre mais piège au soleil !',
        options: [
          {
            id: 'mq-23-s2-a',
            label:
              'Du macérât huileux de millepertuis pur suivi d’une sieste en terrasse ensoleillée.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Piège majeur : le millepertuis est fortement photosensibilisant et risque de déclencher une brûlure sévère et des taches durables.',
          },
          {
            id: 'mq-23-s2-b',
            label:
              'Un gel pur d’aloe vera bio frais (ou un hydrolat de lavande vraie / émulsion légère au calendula), sans film gras épais.',
            isCorrect: true,
            feedback:
              'Parfait ! L’aloe vera hydrate, rafraîchit et laisse respirer la peau brûlée pour apaiser rapidement le tiraillement.',
          },
          {
            id: 'mq-23-s2-c',
            label:
              'De l’alcool à 70° ou de l’eau de Cologne pour rafraîchir par évaporation.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’alcool brûle, dessèche la barrière cutanée abîmée et contient souvent des molécules photosensibilisantes.',
          },
          {
            id: 'mq-23-s2-d',
            label:
              'Un gommage à la pierre ponce dès le soir pour éviter de peler.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Frotter un coup de soleil arrache l’épiderme en cours de réparation et expose aux taches et à l’infection.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Coup de soleil léger',
      protocol:
        'Se mettre immédiatement à l’ombre, rafraîchir les épaules avec des compresses d’eau fraîche ou une douche tiède-fraîche (15 min), sécher en tamponnant sans frotter, et boire régulièrement de l’eau. Appliquer en couche fine du gel pur d’aloe vera bio (testé au creux du coude si peau très réactive) ou un spray d’hydrolat de lavande vraie, puis une émulsion légère au calendula les jours suivants une fois la chaleur retombée. Porter un vêtement ample en coton et éviter tout soleil direct jusqu’à disparition complète de la rougeur.',
      precaution:
        'Ne jamais appliquer de macérât de millepertuis avant une exposition solaire (photosensibilisant). Éviter aussi les huiles épaisses/beurre tant que la peau irradie la chaleur. Renouveler systématiquement sa protection solaire haute (SPF 50+) toutes les 2 heures sur le parcours, même par temps légèrement couvert ou venteux.',
      redFlag:
        'Consulter sans tarder (ou appeler le 15) si des cloques étendues se forment, si la peau devient violacée, ou si apparaissent fièvre, frissons, maux de tête violents, nausées, vertiges ou malaise (signes d’insolation ou de coup de chaleur).',
      approaches: ['Gestes doux', 'Phytothérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-24',
    courseId: 'maux-quotidien',
    par: 4,
    distanceMeters: 315,
    topicKey: 'piqure-guepe-isolee',
    title: 'Piqûre de guêpe près du figuier',
    categoryLabel: 'Petits bobos d’été',
    scenario:
      'En cueillant deux figues mûres au fond du jardin, une guêpe vous pique le dessus de l’avant-bras. Vous n’avez pas d’allergie connue, vous respirez très bien et aucun dard ne reste planté dans la peau.',
    steps: [
      {
        stepTitle: 'Mise en jeu : nettoyer et sécuriser la zone',
        prompt:
          'Une fois éloignée calmement du figuier, quel enchaînement initial appliquez-vous ?',
        caddieHint:
          'Un venin peut faire gonfler les doigts ou le poignet en quelques minutes : pensez aux bijoux avant la chaleur ou le froid !',
        options: [
          {
            id: 'mq-24-s1-a',
            label:
              'Approcher la flamme d’un briquet ou une cigarette tout près de la piqûre pour « détruire » le venin.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Vieux mythe dangereux : la flamme provoque une vraie brûlure cutanée, complique la plaie et n’est ni dosée ni sûre.',
          },
          {
            id: 'mq-24-s1-b',
            label:
              'Laver à l’eau et au savon, retirer bagues/montre/bracelet par précaution, puis poser une compresse froide enveloppée.',
            isCorrect: true,
            feedback:
              'Très bon réflexe ! Nettoyer limite l’infection, retirer les bijoux évite l’effet garrot en cas de gonflement, et le froid limite l’œdème.',
          },
          {
            id: 'mq-24-s1-c',
            label:
              'S’il y avait eu un dard d’abeille, l’écraser fermement avec une pince à épiler.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Pincer un dard d’abeille presse la poche à venin et injecte le reste : on racle toujours latéralement avec une carte rigide.',
          },
          {
            id: 'mq-24-s1-d',
            label:
              'Presser très fort la zone avec les doigts pour tenter de faire sortir tout le venin.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Presser le bouton diffuse le venin dans les tissus voisins et augmente la douleur et l’inflammation.',
          },
        ],
      },
      {
        stepTitle: 'Attaque du green : calmer le venin naturellement',
        prompt:
          'Pour apaiser la douleur et la rougeur locale chez l’adulte sans contre-indication, quelle option naturelle choisissez-vous ?',
        caddieHint:
          'Revoilà notre reine provençale des piqûres d’insectes, la version « aspic » que l’on marie volontiers au calendula.',
        options: [
          {
            id: 'mq-24-s2-a',
            label:
              'Poser une compresse d’eau très chaude additionnée de cannelle pure.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La chaleur intense favorise la diffusion inflammatoire et la cannelle est fortement dermocaustique.',
          },
          {
            id: 'mq-24-s2-b',
            label:
              'Recouvrir le bras de boue humide du potager pour rafraîchir.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La terre peut contenir des bactéries (notamment le tétanos) : on ne la met jamais sur une peau piquée.',
          },
          {
            id: 'mq-24-s2-c',
            label:
              'Appliquer 1 goutte d’HE de lavande aspic diluée dans un peu d’HV de calendula (toutes les 15 min 2–3 fois si besoin) en surveillant l’évolution.',
            isCorrect: true,
            feedback:
              'Parfait ! La lavande aspic calme la réaction locale et la dilution dans le calendula respecte les peaux sensibles, tout en restant vigilante sur les signes généraux.',
          },
          {
            id: 'mq-24-s2-d',
            label:
              'Frotter fortement la piqûre avec une rondelle d’oignon avant de retourner sous le soleil.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Frotter irrite la peau et l’oignon n’est pas un traitement fiable comparé au duo froid + lavande aspic diluée.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Piqûre de guêpe isolée (hors allergie)',
      protocol:
        'S’éloigner calmement (une guêpe peut piquer plusieurs fois). Retirer bagues, montre ou bracelet du membre piqué. Si un dard est présent (plutôt abeille), le retirer en raclant à plat avec le bord d’une carte. Laver à l’eau et au savon, appliquer une compresse froide protégée 10 à 15 min. Appliquer ensuite 1 goutte d’HE de lavande aspic diluée dans 1 à 2 gouttes d’huile végétale de calendula (adulte sans contre-indication), renouvelable 2 à 3 fois la première heure puis matin/soir 2 jours.',
      precaution:
        'Lavande aspic contre-indiquée chez la femme enceinte ou allaitante, l’enfant < 7 ans, en cas d’épilepsie ou d’asthme. Ne jamais approcher de flamme ni de boue. Si vous possédez une trousse d’urgence allergique (adrénaline auto-injectable prescrite), gardez-la toujours au sac de golf.',
      redFlag:
        'URGENCE VITALE — APPELER LE 15 IMMÉDIATEMENT en cas de piqûre dans la bouche, la gorge ou près de l’œil, de gonflement du visage/lèvres/langue, d’urticaire généralisé, de voix rauque, de toux, de gêne respiratoire, de vertiges ou de malaise (choc anaphylactique).',
      approaches: ['Gestes doux', 'Aromathérapie'],
    },
  },

  // =========================================================================
  // PAR 5 (8 cas : mq-25 à mq-32) — 3 étapes : terrain -> remède -> prévention
  // =========================================================================
  {
    id: 'mq-25',
    courseId: 'maux-quotidien',
    par: 5,
    distanceMeters: 475,
    topicKey: 'tendinite-coude-golf-secateur',
    title: 'Coude douloureux entre golf et sécateur',
    categoryLabel: 'Tendons & sport',
    scenario:
      'Après un week-end mêlant taille des lauriers-roses et deux seaux de balles tapés sur tapis dur au practice, une douleur précise s’éveille sur la face externe du coude dès que vous saisissez votre tasse ou votre club.',
    steps: [
      {
        stepTitle: 'Départ : reconnaître la surcharge du tendon',
        prompt:
          'Quelle est votre première décision face à cette douleur mécanique typique d’un « tennis elbow » / tendinite du coude ?',
        caddieHint:
          'Ce n’est ni un simple manque de force ni une urgence rouge/fiévreuse : le tendon demande surtout qu’on arrête le geste qui l’irrite.',
        options: [
          {
            id: 'mq-25-s1-a',
            label:
              'Mettre le coude au repos relatif (stopper tapis dur et taille intensive) tout en gardant des mouvements quotidiens doux.',
            isCorrect: true,
            feedback:
              'Très bon départ ! Reconnaître la surcharge mécanique et lever le pied sans figer l’articulation évite d’installer une tendinite chronique.',
          },
          {
            id: 'mq-25-s1-b',
            label:
              'Taper encore deux seaux de balles pour « chauffer » et faire passer la douleur.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Jouer sur une douleur tendineuse active aggrave les micro-fissures et peut multiplier par quatre le temps de guérison.',
          },
          {
            id: 'mq-25-s1-c',
            label:
              'Mettre le bras en écharpe immobile pendant trois semaines complètes.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’immobilisation stricte affaiblit le tendon et enraidit l’épaule et le coude ; seul le geste douloureux doit être suspendu.',
          },
          {
            id: 'mq-25-s1-d',
            label:
              'Forcer une séance de musculation lourde des avant-bras le soir même.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La charge lourde sur un tendon irrité majore l’inflammation locale.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : apaiser le tendon naturellement',
        prompt:
          'Pour calmer l’inconfort local en phase aiguë (sans plaie ni allergie connue), quelle synergie est la plus adaptée ?',
        caddieHint:
          'On alterne fraîcheur courte et cataplasme minéral maintenu humide, ou massage très ciblé prudemment dosé.',
        options: [
          {
            id: 'mq-25-s2-a',
            label:
              'Appliquer de la moutarde brûlante puis entourer d’un bandage ultra-serré toute la nuit.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Trop irritant et le garrot bloque la circulation ; risque de brûlure et d’engourdissement de la main.',
          },
          {
            id: 'mq-25-s2-b',
            label:
              'Poser de l’argile verte en cataplasme laissé sécher jusqu’à craqueler puis la réutiliser le lendemain.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’argile doit toujours rester humide pour rester active et ne se réutilise JAMAIS après usage.',
          },
          {
            id: 'mq-25-s2-c',
            label:
              'Froid protégé 10–15 min après effort, puis cataplasme épais d’argile verte fraîche humide (filmé 1 h) ou HE hélichryse/gaulthérie diluées à 5 %.',
            isCorrect: true,
            feedback:
              'Magnifique approche ! Froid court, argile humide à usage unique et huiles diluées (hors anticoagulants/aspirine) apaisent en profondeur.',
          },
          {
            id: 'mq-25-s2-d',
            label:
              'Masser le coude avec de l’huile de millepertuis pure avant une partie en plein soleil.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Risque élevé de brûlure solaire par photosensibilisation.',
          },
        ],
      },
      {
        stepTitle: 'Approche & green : prévention durable et alerte',
        prompt:
          'Comment prévenir durablement la récidive au golf et au jardin avant de reprendre pleinement ?',
        caddieHint:
          'Vérifiez la taille de vos poignées, affûtez la lame qui vous oblige à forcer et réveillez les avant-bras avant le premier coup.',
        options: [
          {
            id: 'mq-25-s3-a',
            label:
              'Serrer très fort le grip des clubs pour empêcher la tête de tourner à l’impact.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Un grip écrasé sur-sollicite précisément les tendons extenseurs de l’avant-bras à chaque vibration.',
          },
          {
            id: 'mq-25-s3-b',
            label:
              'Éviter de boire de l’eau au parcours pour ne pas alourdir les tissus.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'À l’inverse, un tendon mal hydraté devient plus raide et nettement plus vulnérable aux micro-lésions.',
          },
          {
            id: 'mq-25-s3-c',
            label:
              'Serrer un ruban adhésif inextensible directement sur le coude pour jouer malgré la douleur.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Masquer la douleur pour forcer aggrave la tendinopathie et peut mener à une rupture partielle.',
          },
          {
            id: 'mq-25-s3-d',
            label:
              'Échauffer poignets/avant-bras, relâcher la pression du grip (grips adaptés/gants), utiliser un sécateur à cliquet affûté et étirer en douceur.',
            isCorrect: true,
            feedback:
              'Birdie sur ce Par 5 ! Ergonomie, échauffement, hydratation et reprise progressive protègent durablement votre coude.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Tendinite légère du coude (golf / jardinage)',
      protocol:
        'Repos relatif des gestes qui déclenchent la douleur (tapis dur, taille intensive, port de seaux lourds bras tendu). Phase aiguë : poche de froid enveloppée 10–15 min 2 à 3 fois/jour. Ensuite : cataplasme d’argile verte surfine (pâte épaisse fraîche de 1–2 cm sur la zone externe, recouverte d’un linge humide ou film non serré pour qu’elle ne sèche pas, 1 h puis jeter et rincer à l’eau tiède). En complément sur peau intacte : 2 gouttes d’HE d’hélichryse italienne + 2 gouttes d’HE de gaulthérie (ou eucalyptus citronné) diluées dans 1 c. à café d’HV d’arnica en léger massage 2 fois/jour (5–7 jours).',
      precaution:
        'La gaulthérie couchée est contre-indiquée en cas d’allergie à l’aspirine, prise d’anticoagulants, grossesse/allaitement ou peau abîmée (lui préférer l’eucalyptus citronné dilué). L’argile ne se réutilise jamais et ne doit pas être posée sur une plaie. Une bonne hydratation quotidienne soutient aussi les tendons.',
      redFlag:
        'Consulter un médecin si le coude devient rouge, très chaud et gonflé avec fièvre, si la douleur empêche de plier/tendre le bras ou réveille chaque nuit, après une chute/déformation, ou si aucune amélioration ne se dessine après 2 à 3 semaines de repos relatif.',
      approaches: ['Gestes doux', 'Phytothérapie', 'Aromathérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-26',
    courseId: 'maux-quotidien',
    par: 5,
    distanceMeters: 460,
    topicKey: 'stress-boule-ventre-oppression',
    title: 'Stress avec boule au ventre',
    categoryLabel: 'Équilibre nerveux',
    scenario:
      'Vous traversez une semaine chargée d’organisation familiale. Votre ventre se noue dès le matin avec une légère oppression respiratoire passagère, liée clairement aux soucis, sans douleur irradiante ni essoufflement sévère au repos.',
    steps: [
      {
        stepTitle: 'Départ : vérifier l’absence d’urgence et relâcher le souffle',
        prompt:
          'Une fois certaine qu’il n’y a pas de douleur thoracique inquiétante, quel outil corporel casse immédiatement le cercle du stress ?',
        caddieHint:
          'Le diaphragme tendu crée la sensation de boule au ventre : 5 minutes d’un rythme très régulier apaisent directement le système nerveux autonome.',
        options: [
          {
            id: 'mq-26-s1-a',
            label:
              'Prendre trois inspirations très rapides et courtes par la bouche en courant.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’hyperventilation rapide augmente les vertiges, les picotements et amplifie immédiatement la sensation d’angoisse.',
          },
          {
            id: 'mq-26-s1-b',
            label:
              'Vérifier l’absence de signe cardiaque puis pratiquer 5 minutes de respiration abdominale lente (5 s inspiration / 5 s expiration).',
            isCorrect: true,
            feedback:
              'Excellente mise en jeu ! La cohérence cardiaque stimule le nerf vague, relâche le diaphragme et fait baisser la tension intérieure.',
          },
          {
            id: 'mq-26-s1-c',
            label:
              'Retenir son souffle le plus longtemps possible jusqu’à avoir chaud au visage.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Des apnées forcées déclenchent un réflexe d’alarme interne qui accentue la boule au ventre.',
          },
          {
            id: 'mq-26-s1-d',
            label:
              'Enchaîner deux cafés noirs pour reprendre le contrôle plus vite.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'La caféine augmente le cortisol et les palpitations, amplifiant l’oppression et le nœud gastrique.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : l’alliée douce sans interaction piège',
        prompt:
          'Quel soutien naturel apaisant choisissez-vous en priorité pour le ventre noué et le mental ?',
        caddieHint:
          'Attention à une célèbre fleur jaune antidépressive : elle perturbe dangereusement de nombreux médicaments courants !',
        options: [
          {
            id: 'mq-26-s2-a',
            label:
              'Débuter seule des gélules concentrées de millepertuis alors que vous prenez peut-être d’autres traitements.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Risque majeur : le millepertuis provoque des interactions très sérieuses avec de nombreux médicaments (anticoagulants, cardio, pilule, antidépresseurs).',
          },
          {
            id: 'mq-26-s2-b',
            label:
              'Une infusion de mélisse et verveine odorante et/ou respirer calmement 1 goutte d’HE de petit grain bigarade sur un mouchoir.',
            isCorrect: true,
            feedback:
              'Parfait ! La mélisse détend l’axe cerveau-ventre et l’odeur de fleur d’oranger (petit grain bigarade) apaise instantanément sans risque d’interaction lourde.',
          },
          {
            id: 'mq-26-s2-c',
            label:
              'Avaler un demi-verre de liqueur forte pour calmer les nerfs de l’estomac.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’alcool est anxiogène à rebond, fragilise le sommeil et irrite la muqueuse gastrique déjà sensible.',
          },
          {
            id: 'mq-26-s2-d',
            label:
              'Utiliser des huiles essentielles riches en thymol en application sur la poitrine.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le thymol est fortement irritant pour la peau et plutôt tonique ; il n’est pas apaisant sur une sensation d’oppression.',
          },
        ],
      },
      {
        stepTitle: 'Approche & green : préserver son calme sur la durée',
        prompt:
          'Quelle habitude simple ancre durablement cette sérénité dans vos prochaines semaines ?',
        caddieHint:
          'Un rendez-vous régulier dehors, une limite horaire aux excitants et l’art de déléguer un peu.',
        options: [
          {
            id: 'mq-26-s3-a',
            label:
              'Se coucher toujours plus tard pour finir seule toute l’organisation de la famille.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La dette de sommeil diminue fortement le seuil de résistance au stress dès le lendemain.',
          },
          {
            id: 'mq-26-s3-b',
            label:
              'Garder chaque inquiétude pour soi et arrêter les sorties au golf par manque de temps.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Couper les activités ressources prive le cerveau d’oxygène, de lumière et de récupération émotionnelle.',
          },
          {
            id: 'mq-26-s3-c',
            label:
              'Supprimer tous les glucides et sauter le déjeuner quand le ventre est noué.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Les hypoglycémies déclenchent tremblements et adrénaline, imitant et renforçant une crise d’anxiété.',
          },
          {
            id: 'mq-26-s3-d',
            label:
              'Pauses quotidiennes en plein air (marche calme au jardin/parcours), zéro café après 14 h, repas réguliers et partage de la charge mentale.',
            isCorrect: true,
            feedback:
              'Superbe approche ! Le contact avec la nature, la régularité et le soutien des proches sont des remparts durables contre le stress.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Stress avec boule au ventre',
      protocol:
        'Pratiquer 5 minutes de cohérence cardiaque 3 fois par jour (avant les repas ou dès la tension) : inspirer par le nez 5 secondes en gonflant doucement le ventre, expirer 5 secondes (ou 4 s / 6 s) sans forcer. Préparer une infusion de mélisse et verveine odorante (1 c. à café de chaque dans 250 ml d’eau, infusée 8 min à couvert). En olfaction nomade : 1 goutte d’HE de petit grain bigarade (ou mandarine verte) sur un mouchoir sec à respirer 3 fois calmement.',
      precaution:
        'Ne jamais s’automédiquer avec du millepertuis (Hypericum perforatum) sans avis médical/pharmacien en raison de ses très nombreuses interactions médicamenteuses. Éviter l’HE de mandarine/orange sur la peau avant exposition solaire. Ne pas confondre boule au ventre et symptôme cardiaque ou digestif aigu.',
      redFlag:
        'APPELER LE 15 IMMÉDIATEMENT en cas de douleur thoracique oppressante (sensation d’étau), d’irradiation dans le bras gauche, le dos ou la mâchoire, de sueurs froides, d’essoufflement brutal ou de malaise. Consulter si l’anxiété devient envahissante, chronique ou empêche de dormir/manger.',
      approaches: ['Gestes doux', 'Phytothérapie', 'Aromathérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-27',
    courseId: 'maux-quotidien',
    par: 5,
    distanceMeters: 492,
    topicKey: 'fatigue-saisonniere-automne',
    title: 'Baisse de tonus à l’entrée de l’automne',
    categoryLabel: 'Vitalité & saisons',
    scenario:
      'Les jours raccourcissent, vous ressentez une fatigue douce mais persistante depuis une dizaine de jours : moins d’élan le matin pour aller au jardin, envie de vous reposer dès 16 h, sans fièvre ni amaigrissement.',
    steps: [
      {
        stepTitle: 'Départ : écouter le terrain avant de « booster »',
        prompt:
          'Quel bilan de bon sens faites-vous avant d’acheter une cure vitaminée au hasard ?',
        caddieHint:
          'Avant d’accélérer, regardez le carburant, la lumière du matin et les carences classiques à faire vérifier si la fatigue traîne.',
        options: [
          {
            id: 'mq-27-s1-a',
            label:
              'Cumuler boissons énergisantes et double dose de compléments sans regarder son sommeil.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Masquer la fatigue par des stimulants épuise les réserves nerveuses et empêche de repérer une éventuelle carence réelle.',
          },
          {
            id: 'mq-27-s1-b',
            label:
              'Faire le point sur le sommeil, l’hydratation, l’exposition à la lumière matinale, et prévoir un bilan (fer, vitamine D, thyroïde) si cela dure.',
            isCorrect: true,
            feedback:
              'Très lucide ! La lumière du matin synchronise la vitalité et un simple bilan sanguin cible les vraies carences au lieu de deviner.',
          },
          {
            id: 'mq-27-s1-c',
            label:
              'Rester volets fermés toute la matinée pour économiser son énergie physique.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le manque de lumière naturelle entretient la somnolence et baisse la sérotonine saisonnière.',
          },
          {
            id: 'mq-27-s1-d',
            label:
              'Arrêter complètement fruits et légumes pour ne manger que des pâtes.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un régime appauvri en micronutriments et vitamine C entretient les pics glycémiques et la baisse de tonus.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : un coup de pouce naturel mesuré',
        prompt:
          'Pour soutenir doucement la vitalité du matin (hors HTA sévère ou épilepsie), quelle approche raisonnable privilégiez-vous ?',
        caddieHint:
          'Un fruit ou un bouquet aromatique frais du jardin valent bien des stimulants nerveux pris trop tard.',
        options: [
          {
            id: 'mq-27-s2-a',
            label:
              'Gélules fortement dosées en caféine/guarana prises à 17 heures pour finir la journée.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Ces excitants pris l’après-midi saboteront le sommeil profond de la nuit et aggraveront l’épuisement dès le lendemain.',
          },
          {
            id: 'mq-27-s2-b',
            label:
              'Une cure sauvage de fer en pharmacie sans prise de sang préalable.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Un excès de fer non justifié est pro-oxydant et dangereux pour le foie et les organes : toujours doser la ferritine avant.',
          },
          {
            id: 'mq-27-s2-c',
            label:
              'Aliments frais riches en vitamine C (agrumes, kiwi, persil) et tisane douce de romarin le matin — ou acérola naturel.',
            isCorrect: true,
            feedback:
              'Parfait ! Vitamine C alimentaire et romarin matinal offrent un réveil doux, respectueux du rythme biologique.',
          },
          {
            id: 'mq-27-s2-d',
            label:
              'Ne boire que du thé très infusé toute la journée pendant les repas.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Les tanins du thé pris aux repas freinent fortement l’absorption du fer alimentaire.',
          },
        ],
      },
      {
        stepTitle: 'Approche & green : installer un rythme durable',
        prompt:
          'Comment consolider ce regain d’énergie pour traverser tout l’automne et l’hiver ?',
        caddieHint:
          'Le corps adore la régularité : même heure de lever, lumière dehors et dîner pas trop lourd.',
        options: [
          {
            id: 'mq-27-s3-a',
            label:
              'Dîner lourdement à 22 h puis compenser le manque d’énergie par de longues grasses matinées irrégulières.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Des horaires décalés désynchronisent l’horloge interne et créent un effet de « jet-lag » permanent.',
          },
          {
            id: 'mq-27-s3-b',
            label:
              'Boire un sirop multivitaminé très sucré à jeun en supprimant le vrai petit-déjeuner.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un pic de sucre à jeun entraîne systématiquement un coup de barre deux heures plus tard.',
          },
          {
            id: 'mq-27-s3-c',
            label:
              'Prendre de fortes doses de vitamine D chaque jour sans jamais vérifier son dosage sanguin.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La vitamine D est liposoluble et s’accumule : un excès prolongé expose à une hypercalcémie ; la posologie se définit avec le médecin.',
          },
          {
            id: 'mq-27-s3-d',
            label:
              'Horaires veille/sommeil réguliers, marche matinale au soleil doux, dîner digeste et cure raisonnée validée avec le médecin/pharmacien.',
            isCorrect: true,
            feedback:
              'Superbe parcours ! La lumière, la régularité et la sobriété en compléments maintiennent un tonus stable toute la saison.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Fatigue saisonnière d’automne',
      protocol:
        'S’exposer 20 à 30 minutes à la lumière naturelle du matin (marche, jardinage doux, golf). Intégrer chaque jour une source naturelle de vitamine C (1 kiwi, agrumes de saison, persil frais ciselé, poivron). Le matin (avant midi), une tisane tonique douce de romarin (1 brin frais ou 1 c. à café de feuilles séchées pour 250 ml, 8 min). Boire thé/café à distance d’1 heure des repas pour ne pas gêner l’absorption du fer. Régulariser les heures de lever et coucher.',
      precaution:
        'Éviter toute supplémentation en fer ou forte dose de vitamine D sans dosage biologique préalable. Le romarin concentré est à éviter en cas de calculs biliaires ou d’hypertension sévère non contrôlée ; l’HE de romarin est à proscrire en cas d’épilepsie ou grossesse. Prudence avec le ginseng/guarana en cas de traitement anticoagulant, HTA ou insomnie.',
      redFlag:
        'Consulter un médecin si la fatigue est intense et persiste au-delà de 3 à 4 semaines malgré le repos, ou s’accompagne d’amaigrissement involontaire, fièvre traînante, pâleur/essoufflement à l’effort, douleurs diffuses ou tristesse profonde durable.',
      approaches: ['Hygiène de vie', 'Phytothérapie'],
    },
  },
  {
    id: 'mq-28',
    courseId: 'maux-quotidien',
    par: 5,
    distanceMeters: 520,
    topicKey: 'coup-de-chaud-deshydratation-fairway',
    title: 'Début de coup de chaud sur le fairway',
    categoryLabel: 'Chaleur & sécurité',
    scenario:
      'Mi-juillet à 14 h, en montant la pente du trou n° 14 sans ombre, vous sentez soudain une soif vive, la bouche sèche, des jambes molles et un début de mal de tête. Vous restez parfaitement lucide et ne vomissez pas.',
    steps: [
      {
        stepTitle: 'Départ : reconnaître et interrompre aussitôt',
        prompt:
          'Quel est le réflexe de sécurité immédiat à adopter avec vos partenaires de jeu ?',
        caddieHint:
          'Un début de coup de chaud peut basculer vite : la carte de score ne vaut jamais votre santé.',
        options: [
          {
            id: 'mq-28-s1-a',
            label:
              'Finir rapidement les 4 derniers trous en marchant plus vite pour arriver plus tôt à la climatisation.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Accélérer sous la chaleur fait grimper brutalement la température centrale et risque de déclencher un vrai coup de chaleur grave.',
          },
          {
            id: 'mq-28-s1-b',
            label:
              'Prévenir vos partenaires, stopper l’effort immédiatement et vous installer à l’ombre / au frais (club-house ou arbre bien ventilé).',
            isCorrect: true,
            feedback:
              'Excellente décision ! S’arrêter dès les premiers signes (soif, fatigue, céphalée, urines foncées) est le geste le plus protecteur.',
          },
          {
            id: 'mq-28-s1-c',
            label:
              'Continuer la partie mais en retirant votre chapeau pour laisser la tête à l’air libre.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Exposer directement le crâne au soleil de juillet aggrave l’insolation et la déshydratation.',
          },
          {
            id: 'mq-28-s1-d',
            label:
              'S’asseoir dans votre voiture stationnée au soleil en fermant les vitres.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’habitacle au soleil atteint des températures extrêmes en quelques minutes : danger vital immédiat.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : rafraîchir et réhydrater finement',
        prompt:
          'Une fois à l’ombre, quelle méthode de refroidissement et de boisson est la plus efficace et bien tolérée ?',
        caddieHint:
          'Pas d’eau glacée engloutie d’un trait : procédez par petites gorgées avec des minéraux, et rafraîchissez les zones où le sang passe près de la peau.',
        options: [
          {
            id: 'mq-28-s2-a',
            label:
              'Boire d’un seul trait 1,5 litre d’eau glacée pure puis avaler un grand café.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Boire glacé trop vite provoque des spasmes gastriques ou nausées, et une grande quantité d’eau pure sans minéraux dilue le sodium sanguin.',
          },
          {
            id: 'mq-28-s2-b',
            label:
              'Boire une bière bien fraîche au bar du club-house pour se désaltérer vite.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’alcool est diurétique : il aggrave immédiatement la déshydratation et perturbe la régulation thermique.',
          },
          {
            id: 'mq-28-s2-c',
            label:
              'Desserrer les vêtements, poser un linge humide frais sur nuque/poignets/avant-bras et boire de l’eau fraîche non glacée par petites gorgées avec un peu de minéraux.',
            isCorrect: true,
            feedback:
              'Geste parfait ! Le rafraîchissement des zones vasculaires (nuque, poignets) et l’eau minéralisée en gorgées calmes rééquilibrent sans choc.',
          },
          {
            id: 'mq-28-s2-d',
            label:
              'Se couvrir d’une serviette sèche pour transpirer davantage et évacuer le mal.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Empêcher l’évaporation de la sueur bloque le seul mécanisme de refroidissement naturel du corps.',
          },
        ],
      },
      {
        stepTitle: 'Approche & green : anticiper les prochaines parties d’été',
        prompt:
          'Quelle organisation préventive adoptez-vous pour jouer sereinement tout l’été dans le Sud ?',
        caddieHint:
          'Choisir le bon horaire, ne pas attendre d’avoir soif et garder des minéraux dans le sac.',
        options: [
          {
            id: 'mq-28-s3-a',
            label:
              'Attendre d’avoir la bouche sèche pour boire une grande bouteille au trou n° 9.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'La soif est un signal tardif : quand elle apparaît sous le soleil, la déshydratation est déjà bien engagée.',
          },
          {
            id: 'mq-28-s3-b',
            label:
              'Partir tôt le matin, chapeau clair respirant, boire 150–200 ml toutes les 15–20 min (eau + électrolytes ou fruits frais) et privilégier l’ombre.',
            isCorrect: true,
            feedback:
              'Magnifique Par 5 ! La prévention est la meilleure médecine face aux étés méditerranéens.',
          },
          {
            id: 'mq-28-s3-c',
            label:
              'Jouer en plein midi en pantalon noir synthétique pour éviter de mettre de la crème solaire.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Les textiles sombres et non respirants emprisonnent la chaleur radiante et augmentent fortement la surchauffe.',
          },
          {
            id: 'mq-28-s3-d',
            label:
              'Emporter uniquement du soda très sucré chaud pour tenir le coup sur le parcours.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Trop de sucre ralentit la vidange gastrique et hydrate mal par rapport à une eau faiblement minéralisée ou une boisson peu sucrée salée.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Coup de chaud / début de déshydratation',
      protocol:
        'Arrêter l’effort, rejoindre l’ombre ou un local frais ventilé, desserrer le col et les vêtements. Rafraîchir la peau avec brumisateur ou linges humides frais sur la nuque, le front, les poignets et l’intérieur des coudes. Boire lentement par petites gorgées de l’eau fraîche (10–15 °C, non glacée) complétée d’une eau bicarbonatée sodique ou d’une très légère pincée de sel / bouillon / fruit juteux (pastèque, melon) pour restaurer les minéraux. Rester au calme au moins jusqu’à disparition complète des signes et retour d’urines claires.',
      precaution:
        'Ne jamais forcer une personne somnolente ou qui vomit à boire. En cas de traitement diurétique ou antihypertenseur (ou insuffisance rénale/cardiaque), demander à son médecin comment adapter son hydratation et sa vigilance en période de canicule.',
      redFlag:
        'URGENCE VITALE — APPELER LE 15 IMMÉDIATEMENT en cas de confusion, propos incohérents, agitation ou somnolence anormale, fièvre ≥ 39–40 °C, peau très chaude et sèche (ou sueurs profuses avec malaise), vomissements, convulsions ou perte de connaissance (coup de chaleur).',
      approaches: ['Hygiène de vie', 'Gestes doux'],
    },
  },
  {
    id: 'mq-29',
    courseId: 'maux-quotidien',
    par: 5,
    distanceMeters: 485,
    topicKey: 'digestion-lourde-repas-fete',
    title: 'Lendemain de repas de fête trop copieux',
    categoryLabel: 'Digestion & foie',
    scenario:
      'Après un bel anniversaire en famille — apéritif, plat en sauce provençale, fromages et tarte aux abricots — vous vous réveillez la bouche un peu pâteuse, le ventre lourd et sans grand appétit, sans douleur vive ni fièvre.',
    steps: [
      {
        stepTitle: 'Départ : mettre le système digestif en douceur',
        prompt:
          'Comment abordez-vous cette journée de récupération digestive sans tomber dans les excès ?',
        caddieHint:
          'Ni jeûne punitif brutal, ni reprise immédiate du festin : offrez à votre ventre simplicité, tiédeur et calme.',
        options: [
          {
            id: 'mq-29-s1-a',
            label:
              'Eau plate/tiède au réveil, repas légers (bouillon de légumes, potage doux, compote sans sucre ajouté) et zéro alcool ni café serré.',
            isCorrect: true,
            feedback:
              'Très juste ! La mise au repos douce permet aux enzymes digestives et au foie de terminer sereinement leur travail.',
          },
          {
            id: 'mq-29-s1-b',
            label:
              'Faire une purge détox violente au jus de citron pur et ne rien manger pendant 48 heures.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Une agression acide et une restriction brutale irritent l’estomac, créent fatigue et hypoglycémie sans « nettoyer » le foie.',
          },
          {
            id: 'mq-29-s1-c',
            label:
              'Prendre un verre de digestif pour « relancer » la digestion comme le conseillait parfois l’ancien temps.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’alcool rajoute une charge toxique supplémentaire au foie qui essaie justement de récupérer.',
          },
          {
            id: 'mq-29-s1-d',
            label:
              'Manger un gros plat de charcuterie froide pour éponger les restes.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Les graisses saturées et le sel ralentissent encore la vidange gastrique et entretiennent la lourdeur.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : les plantes digestives douces et leurs limites',
        prompt:
          'En l’absence de calcul biliaire connu, quelle tisane amère et aromatique soutient gentiment la digestion ?',
        caddieHint:
          'Une plante du potager qui fait la fierté du Sud (ses feuilles sont bien plus amères que son cœur) ou son cousin aromatique de la garrigue.',
        options: [
          {
            id: 'mq-29-s2-a',
            label:
              'Une cure massive de jus concentré de radis noir sans se soucier de ses antécédents biliaires.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Les plantes cholagogues puissantes (radis noir, artichaut concentré) peuvent déclencher une colique hépatique en cas de calculs biliaires !',
          },
          {
            id: 'mq-29-s2-b',
            label:
              'Une tasse d’infusion légère de romarin et feuilles de pissenlit (ou menthe douce / camomille) bue tiède après le potage.',
            isCorrect: true,
            feedback:
              'Excellente mesure ! Des plantes digestives douces et bien dosées aident sans brutaliser la vésicule biliaire.',
          },
          {
            id: 'mq-29-s2-c',
            label:
              'Une huile essentielle de citron diluée dans du cognac.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’alcool annule le bénéfice et l’ingestion non encadrée d’essences est à éviter.',
          },
          {
            id: 'mq-29-s2-d',
            label:
              'Un litre d’eau glacée gazeuse avec sirop de menthe très sucré.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Le froid, les bulles et le sucre aggravent les ballonnements et fatiguent la digestion.',
          },
        ],
      },
      {
        stepTitle: 'Approche & green : des habitudes durables',
        prompt:
          'Quelle hygiène de vie évite ces lourdeurs après les prochains repas conviviaux ?',
        caddieHint:
          'Le corps digère bien mieux en marchant tranquillement et quand la bouche a déjà commencé le travail mécanique.',
        options: [
          {
            id: 'mq-29-s3-a',
            label:
              'Compter sur une cure « détox » mensuelle agressive pour compenser tous les excès.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le foie n’a pas besoin de cures agressives répétées ; c’est la modération régulière qui le préserve vraiment.',
          },
          {
            id: 'mq-29-s3-b',
            label:
              'Manger très vite pour finir la première et aller aussitôt faire une sieste à plat.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Avaler sans mâcher et s’allonger aussitôt triplent le temps de digestion et favorisent les reflux.',
          },
          {
            id: 'mq-29-s3-c',
            label:
              'Mastication lente, portions raisonnables sur le gras/sucré/alcool combinés et marche douce de 20 minutes après le repas.',
            isCorrect: true,
            feedback:
              'Parfait ! C’est l’hygiène la plus simple, la plus conviviale et la plus efficace pour digérer en toute légèreté.',
          },
          {
            id: 'mq-29-s3-d',
            label:
              'Remplacer l’eau à table par un verre de vin blanc sec à chaque plat.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’alcool consommé sans eau déshydrate et alourdit nettement la récupération hépatique.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Digestion lourde après repas de fête',
      protocol:
        'Commencer la journée par un grand verre d’eau tiède. Privilégier deux repas sobres et chauds : bouillon maison (poireau, carotte, courgette), riz ou pommes de terre vapeur avec un filet d’huile d’olive crue, compote douce. Boire 2 tasses d’infusion légère de romarin + menthe douce (ou camomille / verveine / pissenlit léger : 1 c. à café dans 250 ml, 8 min). Marcher calmement 20 minutes en plein air.',
      precaution:
        'CONTRE-INDICATION ESSENTIELLE : éviter les plantes cholagogues/cholérétiques concentrées (radis noir, artichaut, chardon-marie fort, romarin concentré) en cas de calculs biliaires connus ou de douleur sous les côtes droites (risque de blocage d’un calcul). Pas d’HE de romarin ni de menthe poivrée en ingestion libre.',
      redFlag:
        'Consulter en urgence en cas de douleur vive sous les côtes droites irradiant dans l’épaule ou le dos (colique hépatique), fièvre, jaunisse (yeux/peau jaunes), selles décolorées, urines couleur thé ou vomissements répétés.',
      approaches: ['Hygiène de vie', 'Phytothérapie', 'Gestes doux'],
    },
  },
  {
    id: 'mq-30',
    courseId: 'maux-quotidien',
    par: 5,
    distanceMeters: 505,
    topicKey: 'raideur-matinale-genoux-reprise',
    title: 'Genoux raides en reprise de saison de golf',
    categoryLabel: 'Articulations & sport',
    scenario:
      'Au printemps, après un hiver plus calme, vos genoux tirent légèrement les quinze premières minutes du matin et après deux heures de désherbage. Aucun gonflement, aucune rougeur, ni sensation de genou qui lâche.',
    steps: [
      {
        stepTitle: 'Départ : distinguer mécanique douce et alerte',
        prompt:
          'Avant de partir fouler les greens vallonnés, quel constat et quelle mise en route adoptez-vous ?',
        caddieHint:
          'Une raideur qui disparaît en moins de 30 minutes aime la chauffe progressive et le respect de l’axe des rotules.',
        options: [
          {
            id: 'mq-30-s1-a',
            label:
              'Reconnaître la raideur mécanique brève, vérifier l’absence de gonflement chaud, et faire un échauffement doux (marche calme, petites flexions sans douleur).',
            isCorrect: true,
            feedback:
              'Excellent départ ! Réveiller la lubrification synoviale en douceur avant de marcher 7 ou 8 km change tout pour les genoux.',
          },
          {
            id: 'mq-30-s1-b',
            label:
              'Enchaîner directement 40 squats profonds sautés à froid pour durcir les articulations.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Les flexions profondes et impacts à froid compriment violemment le cartilage fémoro-patellaire et risquent une lésion méniscale.',
          },
          {
            id: 'mq-30-s1-c',
            label:
              'Arrêter définitivement la marche et le golf au premier tiraillement.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Au contraire, une activité portée ou douce bien dosée nourrit le cartilage et maintient les muscles protecteurs du genou.',
          },
          {
            id: 'mq-30-s1-d',
            label:
              'Marcher 18 trous en sandales plates sans amorti pour laisser respirer les pieds.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Sur des terrains secs et durs, l’absence d’amorti renvoie chaque onde de choc directement dans les genoux.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : un soutien naturel ciblé et sans excès',
        prompt:
          'Quelle association locale et alimentaire accompagne au mieux cette reprise printanière ?',
        caddieHint:
          'Un massage végétal doux et des épices/acides gras dans l’assiette valent mieux que des mégadoses de gélules sans avis.',
        options: [
          {
            id: 'mq-30-s2-a',
            label:
              'Prendre de très fortes doses de compléments de curcuma pipérine sans vérifier vos autres médicaments.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'À fortes doses concentrées, le curcuma + pipérine peut interagir avec les anticoagulants et irriter la vésicule biliaire ou l’estomac.',
          },
          {
            id: 'mq-30-s2-b',
            label:
              'Masser le tour du genou avec de l’huile d’arnica (et/ou eucalyptus citronné dilué à 5 %) et cuisiner anti-inflammatoire (oméga-3, curcuma doux).',
            isCorrect: true,
            feedback:
              'Parfait ! L’eucalyptus citronné dilué apaise localement tandis que la cuisine méditerranéenne (huile d’olive, poissons gras, curcuma culinaire) soutient le fond.',
          },
          {
            id: 'mq-30-s2-c',
            label:
              'Faire des compresses d’alcool pur et de glace nue deux heures par jour.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Cette agression thermique et cutanée irrite les tissus superficiels sans protéger le cartilage.',
          },
          {
            id: 'mq-30-s2-d',
            label:
              'Remplacer l’huile d’olive par des fritures riches en graisses saturées.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les graisses oxydées et fritures entretiennent l’inflammation de bas grade.',
          },
        ],
      },
      {
        stepTitle: 'Approche & green : préserver ses genoux longtemps',
        prompt:
          'Quelles habitudes au golf et au potager protègent durablement vos genoux toute la saison ?',
        caddieHint:
          'Des muscles de cuisse solides sont les meilleurs amortisseurs naturels, et vos rotules détestent les cailloux du jardin !',
        options: [
          {
            id: 'mq-30-s3-a',
            label:
              'Désherber longtemps accroupie ou à genoux nus directement sur la terre caillouteuse.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La compression directe sur la rotule irrite les bourses séreuses (hygroma) et souffre lors du relevé.',
          },
          {
            id: 'mq-30-s3-b',
            label:
              'Renforcement doux des quadriceps (vélo, marche), bonnes chaussures amortissantes, pauses et coussin épais au potager.',
            isCorrect: true,
            feedback:
              'Bravo ! Des cuisses toniques, un bon amorti et un coussin à genoux protègent admirablement vos articulations.',
          },
          {
            id: 'mq-30-s3-c',
            label:
              'Porter une genouillère ultra-serrée qui coupe la circulation sur 18 trous.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Une compression excessive empêche le retour veineux, favorise l’œdème du mollet et fait fondre le quadriceps si portée en continu.',
          },
          {
            id: 'mq-30-s3-d',
            label:
              'Courir en descente sur le bitume juste après le parcours pour décompresser.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La course en descente multiplie les impacts sur des genoux déjà fatigués.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Raideur matinale des genoux',
      protocol:
        'Avant le golf ou le jardinage : 5 minutes d’échauffement sans douleur (marche souple, petites extensions de jambe assise, rotation douce des chevilles). Massage local après effort : 2 à 3 gouttes d’HE d’eucalyptus citronné (Eucalyptus citriodora) diluées dans 1 c. à café d’HV d’arnica (dilution ~3–5 %) autour de l’articulation. Côté assiette : huile d’olive/colza, noix, sardines/maquereaux 2 fois/semaine, légumes colorés et une pincée de curcuma + poivre en cuisine. Au jardin : coussin en mousse épais ou petit banc bas.',
      precaution:
        'Ne jamais prendre de compléments concentrés de curcuma (surtout avec pipérine) sans avis médical si vous prenez des anticoagulants ou avez des calculs biliaires. Éviter l’HE d’eucalyptus citronné en cas de grossesse (1er trimestre) ou d’allergie cutanée. Privilégier le froid protégé 10 min uniquement si le genou gonfle après effort.',
      redFlag:
        'Consulter rapidement si le genou se bloque (impossible de tendre ou plier), se dérobe/lâche après une torsion, devient très rouge, chaud et gonflé avec fièvre (suspicion d’arthrite ou infection), ou si la douleur vous réveille la nuit.',
      approaches: ['Gestes doux', 'Phytothérapie', 'Aromathérapie', 'Hygiène de vie'],
    },
  },
  {
    id: 'mq-31',
    courseId: 'maux-quotidien',
    par: 5,
    distanceMeters: 448,
    topicKey: 'recuperation-18-trous-ete',
    title: 'Récupération après 18 trous sous le soleil',
    categoryLabel: 'Sport & vitalité',
    scenario:
      'Belle journée en Provence : vous venez de boucler vos 18 trous (près de 9 km de marche sous le soleil et un léger mistral). Au club-house, vos jambes bourdonnent gentiment, vos joues sont chaudes et la fatigue positive se fait sentir.',
    steps: [
      {
        stepTitle: 'Départ : faire le petit bilan d’arrivée',
        prompt:
          'Avant même de commander ou de rentrer en voiture, quel contrôle express vous assure une bonne récupération ?',
        caddieHint:
          'Votre corps envoie des indices limpides : la teinte des urines, la chaleur de la peau et la présence éventuelle de tiraillements asymétriques.',
        options: [
          {
            id: 'mq-31-s1-a',
            label:
              'Vérifier son état d’hydratation (urines claires ou foncées), l’absence de vertiges/maux de tête, l’état de la peau exposée et des mollets.',
            isCorrect: true,
            feedback:
              'Impeccable ! Ce tour d’horizon de 30 secondes permet de corriger immédiatement un début de déshydratation ou un coup de soleil.',
          },
          {
            id: 'mq-31-s1-b',
            label:
              'Sauter directement au soleil de la terrasse avec un verre de rosé sans boire d’eau.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’alcool à jeun après 4 heures au soleil aggrave la déshydratation, la fatigue musculaire et les coups de pompe sur la route du retour.',
          },
          {
            id: 'mq-31-s1-c',
            label:
              'Ignorer un léger mal de tête et conduire vite pour ne pas rater le journal télévisé.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Un mal de tête après le parcours signale souvent une déshydratation ou un coup de chaud : se poser et se réhydrater avant de conduire est essentiel.',
          },
          {
            id: 'mq-31-s1-d',
            label:
              'Ne rien boire jusqu’au dîner pour « sécher » après l’effort.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Retarder la réhydratation freine l’élimination des déchets musculaires et déclenche volontiers crampes et courbatures nocturnes.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : recharger et détendre les muscles',
        prompt:
          'Quel rituel de récupération complète chouchoute à la fois vos muscles, vos veines et votre peau ?',
        caddieHint:
          'Combinez minéraux, petite collation équilibrée, fraîcheur ascendante et odeur douce apaisante.',
        options: [
          {
            id: 'mq-31-s2-a',
            label:
              'Bain très chaud à 42 °C d’une heure puis coucher sans manger ni boire.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Un bain brûlant prolongé dilate excessivement les veines des jambes lourdes et accentue la chute de tension après l’effort.',
          },
          {
            id: 'mq-31-s2-b',
            label:
              'Eau minérale/bicarbonatée + collation équilibrée (fruit frais + amandes/yaourt), douche tiède finie fraîche sur les jambes et automassage doux à l’HV amande douce + lavande vraie.',
            isCorrect: true,
            feedback:
              'Superbe séquence ! Eau, minéraux, glucides doux + protéines, retour veineux frais et massage relaxant couvrent tous les besoins.',
          },
          {
            id: 'mq-31-s2-c',
            label:
              'Double dose d’anti-inflammatoires préventifs systématiquement après chaque parcours.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Les AINS pris de façon préventive après un effort en chaleur exposent à un risque sérieux pour les reins et l’estomac.',
          },
          {
            id: 'mq-31-s2-d',
            label:
              'Friction vigoureuse des avant-bras au citron pur avant le retour.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Le citron sur une peau déjà chauffée par le soleil pique et provoque des réactions photosensibles.',
          },
        ],
      },
      {
        stepTitle: 'Approche & green : prolonger les bienfaits jusqu’au lendemain',
        prompt:
          'Pour vous réveiller légère et disponible pour le jardin le lendemain matin, que privilégiez-vous ce soir ?',
        caddieHint:
          'La nuit est le moment où le corps répare vraiment les micro-efforts des 9 km parcourus.',
        options: [
          {
            id: 'mq-31-s3-a',
            label:
              'Étirements doux sans rebond, dîner digeste, hydratation de la peau (aloe vera/calendula si rougeurs) et sommeil préservé.',
            isCorrect: true,
            feedback:
              'Magnifique carte ! Vous maximisez les bienfaits du golf tout en respectant pleinement votre corps.',
          },
          {
            id: 'mq-31-s3-b',
            label:
              'Aller immédiatement bêcher le potager deux heures en fin de soirée.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Cumuler effort intense et fatigue lombaire augmente le risque de faux mouvement et de contracture.',
          },
          {
            id: 'mq-31-s3-c',
            label:
              'Faire des étirements violents en rebondissant très fort jusqu’à la douleur.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Les étirements brusques à rebonds sur un muscle fatigué peuvent créer des micro-déchirures.',
          },
          {
            id: 'mq-31-s3-d',
            label:
              'Veiller tard devant un écran très lumineux en oubliant de boire.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Couper la récupération nocturne multiplie la fatigue nerveuse et les courbatures du lendemain.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Récupération après 18 trous au soleil',
      protocol:
        'Dès l’arrivée : boire 300 à 500 ml d’eau fraîche (en petites gorgées, idéalement riche en bicarbonates/minéraux) avec un encas simple (fruit frais juteux + yaourt ou poignée d’amandes). À la maison : douche tiède terminée par 1 minute d’eau fraîche remontant des chevilles aux cuisses. Automassage doux des mollets et avant-bras avec 1 c. à soupe d’huile d’amande douce + 3 gouttes d’HE de lavande vraie. Hydrater la peau exposée (gel d’aloe vera ou lait au calendula). Étirements doux tenus 20 s sans forcer (mollets, hanches, dos) et coucher reposant.',
      precaution:
        'Ne jamais prendre d’anti-inflammatoire (ibuprofène…) en « prévention des courbatures », surtout après effort en chaleur (danger rénal en cas de légère déshydratation). Si le parcours a laissé un coup de soleil, préférer l’aloe vera sans film gras.',
      redFlag:
        'Consulter rapidement en cas de vertiges persistants, maux de tête intenses, fièvre ou frissons tardifs, urines très foncées couleur thé/cola (risque de rhabdomyolyse ou déshydratation sévère), ou douleur et gonflement d’un seul mollet au retour.',
      approaches: ['Hygiène de vie', 'Gestes doux', 'Aromathérapie', 'Phytothérapie'],
    },
  },
  {
    id: 'mq-32',
    courseId: 'maux-quotidien',
    par: 5,
    distanceMeters: 512,
    topicKey: 'douleur-sciatique-irritation-nerf',
    title: 'Douleur qui tire dans la fesse et la cuisse',
    categoryLabel: 'Dos & nerf sciatique',
    scenario:
      'En soulevant un gros pot de géranium, une douleur sourde s’éveille dans la fesse droite et descend légèrement derrière la cuisse jusqu’au creux du genou. Vous marchez normalement, sans perte de force du pied ni trouble urinaire.',
    steps: [
      {
        stepTitle: 'Départ : analyser l’irradiation et écarter l’urgence',
        prompt:
          'En quoi cette gêne diffère-t-elle d’un simple petit tour de rein localisé, et quel point vérifiez-vous d’abord ?',
        caddieHint:
          'Lorsque la douleur voyage le long d’un trajet vers la jambe, un nerf est peut-être chatouillé : il faut guetter les signaux neurologiques !',
        options: [
          {
            id: 'mq-32-s1-a',
            label:
              'La douleur suit le trajet sciatique : on vérifie d’abord qu’il n’y a ni faiblesse du pied, ni perte de sensibilité du périnée, ni problème urinaire.',
            isCorrect: true,
            feedback:
              'Très juste et prudent ! Repérer l’irradiation nerveuse et écarter immédiatement le syndrome de la queue de cheval est le premier réflexe médical.',
          },
          {
            id: 'mq-32-s1-b',
            label:
              'C’est forcément juste un petit bleu musculaire : il suffit d’ignorer les fourmillements éventuels.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Ignorer des signes neurologiques (fourmillements marqués, pied faible, trouble urinaire) peut entraîner des séquelles définitives.',
          },
          {
            id: 'mq-32-s1-c',
            label:
              'Tenter de toucher ses orteils jambes tendues d’un coup sec pour tester la souplesse du nerf.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La flexion avant forcée comprime le disque vers l’arrière et met le nerf sciatique en tension violente : aggravation garantie !',
          },
          {
            id: 'mq-32-s1-d',
            label:
              'Se suspendre violemment à une branche de figuier pour décompresser la colonne.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Une traction improvisée non encadrée peut provoquer un réflexe de spasme intense ou une chute aggravante.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : soulager sans irriter le nerf',
        prompt:
          'Une fois les urgences écartées, quelle position et quel soutien doux apaisent le mieux cette irritation légère ?',
        caddieHint:
          'Décharger le bas du dos avec un oreiller adapté, alterner repos court et marche calme, sans appuyer fort sur la fesse douloureuse.',
        options: [
          {
            id: 'mq-32-s2-a',
            label:
              'Rester assise 6 heures dans un canapé très mou puis masser violemment la fesse avec le coude.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’assise prolongée avachie met une pression maximale sur les disques lombaires et écraser la zone irrite davantage le nerf.',
          },
          {
            id: 'mq-32-s2-b',
            label:
              'Allongée sur le dos genoux fléchis sur un coussin (ou côté avec oreiller entre les genoux), marche douce supportable, bouillotte tiède et lavandin super dilué.',
            isCorrect: true,
            feedback:
              'Parfait ! Cette position décharge le disque et détend le piriforme, tandis que la chaleur douce et le lavandin relâchent les tensions voisines.',
          },
          {
            id: 'mq-32-s2-c',
            label:
              'Appliquer purement de l’HE de gaulthérie en couche épaisse le long de toute la jambe jusqu’à la cheville.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Trop étendu, non dilué et à risque toxique (salicylate), sans compter les contre-indications (anticoagulants, allergie aspirine).',
          },
          {
            id: 'mq-32-s2-d',
            label:
              'Rester allongée sans jamais poser un pied par terre pendant 10 jours.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Sauf douleur intolérable, l’alitement prolongé déconditionne les muscles du dos et retarde nettement la guérison.',
          },
        ],
      },
      {
        stepTitle: 'Approche & green : protéger la colonne durablement',
        prompt:
          'Quelle hygiène rachidienne au jardin et au golf évite la récidive une fois la crise calmée ?',
        caddieHint:
          'On ne porte plus en se penchant le dos rond : les hanches et les cuisses doivent travailler à la place des lombaires.',
        options: [
          {
            id: 'mq-32-s3-a',
            label:
              'Tordre vivement le buste à froid au départ du trou n° 1 pour gagner 10 mètres de drive.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La torsion rapide à froid sous charge est l’un des pires ennemis des disques intervertébraux.',
          },
          {
            id: 'mq-32-s3-b',
            label:
              'Soulever tous les gros pots en une seule fois jambes tendues pour gagner du temps.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Jambes tendues, le bras de levier multiplie brutalement la pression sur le dernier disque lombaire.',
          },
          {
            id: 'mq-32-s3-c',
            label:
              'Garder un soutien dorsal strict au repos mais éviter tout gainage musculaire doux par peur de se blesser.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Un gainage abdominal/fessier doux et progressif (kiné) constitue au contraire la meilleure ceinture protectrice naturelle.',
          },
          {
            id: 'mq-32-s3-d',
            label:
              'Plier les genoux pour soulever près du corps, fractionner les charges (pots/terreau), échauffer avant le golf, gainage doux et avis kiné/médecin si récidive.',
            isCorrect: true,
            feedback:
              'Splendide dernier trou ! Gestes sûrs, progressivité et écoute du corps protègent durablement votre dos pour de belles saisons.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Douleur sciatique légère / irritation lombaire',
      protocol:
        'Positions antalgiques : allongée sur le dos jambes légèrement surélevées sur un traversin, ou sur le côté sain avec un oreiller épais entre les genoux. Alterner avec de courtes marches douces sur terrain plat. Poser une bouillotte tiède protégée 15 à 20 minutes sur le bas du dos / fesse. Massage très doux (sans appuyer dans le creux douloureux) avec 4 gouttes d’HE de lavandin super diluées dans 1 c. à soupe d’HV d’arnica (option gaulthérie uniquement diluée à 5 % et hors contre-indications). Éviter l’assise prolongée molle et la flexion avant forcée.',
      precaution:
        'En cas de doute sur l’origine de la douleur, consulter son médecin traitant qui posera le diagnostic exact (simple muscle piriforme tendu vs compression discale) et orientera vers le kinésithérapeute. La gaulthérie est strictement contre-indiquée si allergie aspirine, anticoagulants, grossesse/allaitement ou peau abîmée. Ne jamais recourir à des manipulations vertébrales brusques sans bilan préalable.',
      redFlag:
        'URGENCE ABSOLUE — APPELER LE 15 IMMÉDIATEMENT en cas de perte de force dans la jambe ou pied qui « tombe » (paralysie), insensibilité au niveau du périnée ou des fesses (« en selle »), difficulté à uriner ou incontinence urinaire/anale (syndrome de la queue de cheval). Consulter rapidement en cas de fièvre associée ou douleur insomniante rebelle.',
      approaches: ['Gestes doux', 'Aromathérapie', 'Hygiène de vie'],
    },
  },
];
