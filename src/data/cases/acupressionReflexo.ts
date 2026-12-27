import type { GolfCase } from '../../types/game';

export const ACUPRESSION_REFLEXO_CASES: GolfCase[] = [
  // =========================================================================
  // PAR 3 (8 cas : ar-01 à ar-08) — 1 étape visuelle (1 planche par cas)
  // =========================================================================
  {
    id: 'ar-01',
    courseId: 'acupression-reflexo',
    par: 3,
    distanceMeters: 135,
    topicKey: 'cephalee-diffuse-gi4',
    title: 'Mal de tête diffus après une matinée au soleil',
    categoryLabel: 'Tête & tensions · Dos de la main',
    scenario:
      'Après une longue matinée à désherber les lavandes sous un franc soleil provençal, une barre sourde s’installe au front et sur le haut du crâne. Vous êtes au frais sur la terrasse avec un verre d’eau et souhaitez repérer le grand point d’acupression de la main pour apaiser cette tension.',
    steps: [
      {
        stepTitle: 'Coup d’approche : trouver le point sur la main',
        prompt:
          'Sur la planche du dos de la main droite, quel repère anatomique correspond au grand point antidouleur pour soulager ce mal de tête diffus ?',
        caddieHint:
          'Observez le coin le plus charnu entre deux doigts très mobiles : quand on les resserre l’un contre l’autre, un petit dôme se forme au sommet du muscle.',
        anatomyPrompt: {
          boardId: 'hand-dorsal',
          instruction: 'Touchez A, B, C ou D pour choisir le point antidouleur de la tête',
        },
        options: [
          {
            id: 'ar-01-s1-a',
            label: 'Dos de l’avant-bras, 3 doigts au-dessus du pli du poignet (TR5)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'sj5-waiguan',
            feedback:
              'Bien essayé, mais TR5 (Waiguan) vise surtout les migraines latérales, la raideur de nuque/épaules, les poignets douloureux et les premiers frissons. Pour un mal de tête diffus frontal, préférez le dôme charnu entre pouce et index.',
          },
          {
            id: 'ar-01-s1-b',
            label: 'Creux charnu entre le pouce et l’index, contre l’os de l’index (GI4)',
            isCorrect: true,
            anatomyPointId: 'gi4-hegu',
            feedback:
              'Parfait, droit au drapeau ! GI4 (Hegu, « Fond de la vallée ») est le grand point antidouleur de la tête, des sinus et des mâchoires. Pincez-le fermement vers l’os de l’index pendant 1 minute par main en expirant lentement.',
          },
          {
            id: 'ar-01-s1-c',
            label: 'Bord externe de la main, juste derrière la base du petit doigt (IG3)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ig3-houxi',
            feedback:
              'IG3 (Houxi) est le précieux allié du torticolis, des raideurs cervicales et des douleurs d’omoplate. Ici, la tension est diffuse au front : GI4, entre pouce et index, est plus direct.',
          },
          {
            id: 'ar-01-s1-d',
            label: 'Pulpe et sommet du majeur (R-MS)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-main-sinus',
            feedback:
              'La pulpe du majeur est une zone réflexe dédiée au nez encombré et aux sinus fatigués par le vent ou le pollen. Pour une barre diffuse après le soleil, c’est GI4 qui agit le plus largement.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'GI4 (Hegu) · Mal de tête diffus',
      protocol:
        'Asseyez-vous à l’ombre après avoir bu un grand verre d’eau fraîche. Pincez le sommet du petit dôme charnu entre le pouce et l’index (GI4), en dirigeant la pression vers l’os de l’index. Maintenez 1 minute par main avec 6 expirations longues et lentes. Renouvelez 1 heure plus tard si la tension reste présente.',
      precaution:
        'Point formellement déconseillé pendant la grossesse (peut stimuler les contractions utérines). Pensez toujours au chapeau, aux lunettes de soleil et à l’hydratation régulière lors des matinées au jardin.',
      redFlag:
        'Toute céphalée brutale « en coup de tonnerre », inhabituelle, accompagnée de fièvre, de raideur de nuque, de troubles visuels, de confusion ou de faiblesse d’un côté du corps impose d’appeler immédiatement le 15.',
      approaches: ['Acupression', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'hand-dorsal',
        pointIds: ['gi4-hegu'],
        gestureTip:
          'Presser fermement le dôme entre pouce et index en poussant vers l’os de l’index, 1 min par main en expirant doucement.',
      },
    },
  },
  {
    id: 'ar-02',
    courseId: 'acupression-reflexo',
    par: 3,
    distanceMeters: 128,
    topicKey: 'nausee-route-mc6',
    title: 'Nausée légère sur la route du golf',
    categoryLabel: 'Digestion & confort · Paume & poignet',
    scenario:
      'En tant que passagère sur la route sinueuse menant au parcours des Alpilles, l’estomac commence à se soulever légèrement. Un simple point discret sur la face interne du poignet peut vite remettre les choses en ordre.',
    steps: [
      {
        stepTitle: 'Coup d’approche : calmer le haut-le-cœur',
        prompt:
          'Sur la planche de la paume et du poignet interne, quel point repérez-vous pour apaiser cette nausée des transports ?',
        caddieHint:
          'Comptez trois travers de doigts depuis le pli du poignet vers l’avant-bras, exactement entre les deux tendons centraux.',
        anatomyPrompt: {
          boardId: 'hand-palm',
          instruction: 'Touchez le repère correspondant au point anti-nausée',
        },
        options: [
          {
            id: 'ar-02-s1-a',
            label: 'Tout au centre de la paume, là où le majeur se pose (MC8)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'mc8-laogong',
            feedback:
              'MC8 (Laogong) calme surtout le stress émotionnel immédiat et la sensation de chaleur intérieure. Contre la nausée, descendez sur l’avant-bras entre les deux tendons.',
          },
          {
            id: 'ar-02-s1-b',
            label: 'Pli interne du poignet côté pouce, près du pouls radial (P9)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'p9-taiyuan',
            feedback:
              'P9 (Taiyuan) s’adresse à la respiration courte et à la toux sèche légère. Il ne cible pas spécifiquement le haut-le-cœur en voiture.',
          },
          {
            id: 'ar-02-s1-c',
            label: 'Face interne de l’avant-bras, 3 doigts sous le pli entre les tendons (MC6)',
            isCorrect: true,
            anatomyPointId: 'mc6-neiguan',
            feedback:
              'Superbe approche ! MC6 (Neiguan, « Barrière interne ») est le point de référence mondial contre les nausées, le mal des transports et l’estomac serré. Appuyez fermement sans douleur 2 minutes en regardant l’horizon.',
          },
          {
            id: 'ar-02-s1-d',
            label: 'Bord externe du pouce le long de sa base osseuse (R-PC)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-paume-colonne',
            feedback:
              'Cette bordure osseuse du pouce est la zone réflexe de la colonne vertébrale et de la nuque, très utile pour les raideurs dorsales en voiture mais pas pour la nausée.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'MC6 (Neiguan) · Mal des transports',
      protocol:
        'Posez la pulpe du pouce à 3 travers de doigts sous le pli interne du poignet, exactement entre les deux tendons centraux. Maintenez une pression ferme mais confortable pendant 2 minutes de chaque côté en inspirant lentement par le nez. On peut aussi porter un bracelet d’acupression positionné sur MC6 avant les trajets sinueux.',
      precaution:
        'Éviter de comprimer fort si la peau est abîmée. Ne jamais utiliser ce geste pour différer une évaluation face à une douleur thoracique ou un malaise.',
      redFlag:
        'Une nausée brutale accompagnée d’une douleur dans la poitrine, la mâchoire ou le bras, de sueurs froides, d’un essoufflement ou de maux de tête violents impose d’appeler immédiatement le 15.',
      approaches: ['Acupression', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'hand-palm',
        pointIds: ['mc6-neiguan'],
        gestureTip:
          'Pression verticale douce entre les deux tendons centraux, 2 minutes par poignet en fixant l’horizon et en respirant amplement.',
      },
    },
  },
  {
    id: 'ar-03',
    courseId: 'acupression-reflexo',
    par: 3,
    distanceMeters: 142,
    topicKey: 'ancrage-soir-r1',
    title: 'Difficulté à décrocher le soir et pieds brûlants',
    categoryLabel: 'Sommeil & ancrage · Plante du pied',
    scenario:
      'Après une belle journée d’été bien remplie entre amis et arrosage du potager, vos pieds chauffent et votre esprit continue de filer à cent à l’heure au moment de vous installer dans le fauteuil. Vous sortez une balle souple pour réveiller un grand point d’ancrage plantaire.',
    steps: [
      {
        stepTitle: 'Coup d’approche : trouver la Source jaillissante',
        prompt:
          'Sur la plante du pied, quel point privilégiez-vous pour ramener la fraîcheur vers le bas du corps et calmer l’agitation mentale du soir ?',
        caddieHint:
          'Cherchez le creux naturel situé juste sous le coussinet avant du pied, au tiers avant de la plante.',
        anatomyPrompt: {
          boardId: 'foot-sole',
          instruction: 'Sélectionnez le grand point d’ancrage du soir sous le pied',
        },
        options: [
          {
            id: 'ar-03-s1-a',
            label: 'Coussin charnu du gros orteil (R-TÊ)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'ref-pied-tete',
            feedback:
              'La pulpe du gros orteil correspond à la zone réflexe tête & cerveau : agréable pour détendre l’esprit en fin de journée, mais le grand point d’ancrage et de chaleur des pieds se trouve plus bas, dans le creux sous les coussinets.',
          },
          {
            id: 'ar-03-s1-b',
            label: 'Creux sous le coussinet avant du pied, au tiers antérieur (R1)',
            isCorrect: true,
            anatomyPointId: 'r1-yongquan',
            feedback:
              'Magnifique putt rentré ! R1 (Yongquan, « Source jaillissante ») est le point d’ancrage par excellence pour faire redescendre l’énergie des pensées, calmer les pieds brûlants et préparer le sommeil.',
          },
          {
            id: 'ar-03-s1-c',
            label: 'Zone souple au milieu de la voûte plantaire (R-DG)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ref-pied-digestion',
            feedback:
              'Le milieu de la voûte plantaire correspond à l’estomac et aux intestins, utile contre les ballonnements après le repas mais moins ciblé pour apaiser les pieds brûlants du soir.',
          },
          {
            id: 'ar-03-s1-d',
            label: 'Centre de la partie basse du talon (R-SC)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-pied-sciatique',
            feedback:
              'Le centre du talon est la zone réflexe du bassin et du nerf sciatique, idéale pour soulager une lourdeur lombaire plutôt que l’agitation mentale et la chaleur plantaire.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'R1 (Yongquan) · Ancrage et pieds brûlants',
      protocol:
        'Asseyez-vous confortablement pieds nus. Pressez le creux sous les coussinets avant du pied (R1) avec les deux pouces superposés, ou faites rouler lentement une balle de tennis tiède sous ce creux pendant 2 minutes par pied. Terminez en lissant la plante des talons vers les orteils puis glissez-vous sous un drap frais.',
      precaution:
        'En cas de diabète ou de neuropathie diminuant la sensibilité des pieds, vérifiez toujours visuellement l’état de la peau et massez très légèrement sans outil dur. Évitez aussi sur une ampoule ou une plaie.',
      redFlag:
        'Des brûlures plantaires persistantes, des fourmillements nocturnes réguliers, une perte de sensibilité ou une asymétrie de couleur/chaleur d’un pied justifient une consultation médicale.',
      approaches: ['Acupression', 'Réflexologie'],
      anatomyVisual: {
        boardId: 'foot-sole',
        pointIds: ['r1-yongquan'],
        gestureTip:
          'Pression profonde et lente avec les deux pouces (ou roulement doux sur une balle), 2 minutes par pied le soir au calme.',
      },
    },
  },
  {
    id: 'ar-04',
    courseId: 'acupression-reflexo',
    par: 3,
    distanceMeters: 150,
    topicKey: 'tension-nerveuse-f3',
    title: 'Contrariété et tensions nerveuses en fin de journée',
    categoryLabel: 'Émotions & calme · Dessus du pied',
    scenario:
      'Un petit désaccord téléphonique suivi d’une partie de golf un peu crispée vous laisse les mâchoires tendues et l’humeur irritable. Avant le dîner, vous retirez vos chaussures pour presser un point célèbre sur le dessus du pied.',
    steps: [
      {
        stepTitle: 'Coup d’approche : dénouer la contrariété',
        prompt:
          'Sur la planche du dessus du pied, quel repère porte le surnom de « point star » contre le stress, la frustration et les réveils vers 3 h du matin ?',
        caddieHint:
          'Glissez l’index entre le 1er et le 2e métatarse en remontant depuis le gros orteil jusqu’à la petite butée osseuse.',
        anatomyPrompt: {
          boardId: 'foot-dorsal',
          instruction: 'Repérez le grand point anti-stress du dessus du pied',
        },
        options: [
          {
            id: 'ar-04-s1-a',
            label: 'Petit creux juste devant la jonction entre le 2e et le 3e orteil (E44)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'e44-neiting',
            feedback:
              'E44 (Neiting) apaise surtout les brûlures d’estomac après un plat épicé et les sensations de chaleur digestive. Le point de la contrariété se situe plus haut, entre les os du 1er et du 2e orteil.',
          },
          {
            id: 'ar-04-s1-b',
            label: 'Creux externe entre le 4e et le 5e métatarse avant la butée (VB41)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'vb41-zulinqi',
            feedback:
              'VB41 (Zulinqi) cible davantage les douleurs latérales de hanche, les migraines des tempes et la raideur des côtes. Cherchez plutôt côté gros orteil.',
          },
          {
            id: 'ar-04-s1-c',
            label: 'Milieu du pli antérieur de la cheville entre les deux tendons (E41)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'e41-jiexi',
            feedback:
              'E41 (Jiexi) soulage les chevilles fatiguées après 18 trous et la digestion paresseuse, mais ne dénoue pas aussi puissamment les tensions nerveuses que F3.',
          },
          {
            id: 'ar-04-s1-d',
            label: 'Gouttière entre le 1er et le 2e métatarse, 2 doigts au-dessus du pli (F3)',
            isCorrect: true,
            anatomyPointId: 'f3-taichong',
            feedback:
              'Bravo ! F3 (Taichong, « Assaut suprême ») est le point majeur du méridien du Foie pour faire circuler la frustration, détendre les crampes, soulager les migraines de tension et favoriser un sommeil sans réveil à 3 h.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'F3 (Taichong) · Stress et contrariété',
      protocol:
        'Posez la pulpe du pouce entre le gros et le 2e orteil, puis glissez vers la cheville sur environ 2 travers de doigts jusqu’à buter contre la rencontre des deux os métatarsiens. Pressez progressivement pendant 1 à 2 minutes par pied en expirant par la bouche comme un long soupir.',
      precaution:
        'Prudence pendant la grossesse et en cas d’hypotension marquée : gardez toujours une pression douce et arrêtez en cas de léger vertige. Évitez aussi sur une blessure ou un gonflement du coup-de-pied.',
      redFlag:
        'Une irritabilité ou un épuisement émotionnel qui durent plusieurs semaines, ou une douleur thoracique/malaise lié à une forte contrariété, nécessitent d’en parler à votre médecin (15 en cas d’urgence aiguë).',
      approaches: ['Acupression', 'Gestes doux'],
      anatomyVisual: {
        boardId: 'foot-dorsal',
        pointIds: ['f3-taichong'],
        gestureTip:
          'Glisser le pouce dans la gouttière entre les 2 premiers métatarses jusqu’à la butée osseuse ; presser 1 à 2 min en expirant longuement.',
      },
    },
  },
  {
    id: 'ar-05',
    courseId: 'acupression-reflexo',
    par: 3,
    distanceMeters: 162,
    topicKey: 'pieds-froids-fatigue-r3',
    title: 'Pieds froids et fatigue de fond en hiver',
    categoryLabel: 'Vitalité & chaleur · Arche & cheville',
    scenario:
      'Par une fraîche soirée de décembre où l’humidité remonte du jardin, vous rentrez avec les extrémités glacées et un petit coup de fatigue profonde. Avant d’enfiler vos chaussettes en laine, vous réchauffez un grand point près de la cheville interne.',
    steps: [
      {
        stepTitle: 'Coup d’approche : relancer la vitalité douce',
        prompt:
          'Sur la face interne du pied et de la cheville, quel repère est associé à la chaleur des pieds, à la fatigue de fond et aux lombaires chroniques douces ?',
        caddieHint:
          'Placez vos doigts juste derrière la bosse osseuse de la cheville interne, dans le petit creux moelleux qui précède le tendon d’Achille.',
        anatomyPrompt: {
          boardId: 'foot-inner',
          instruction: 'Touchez le point situé entre la malléole interne et le tendon',
        },
        options: [
          {
            id: 'ar-05-s1-a',
            label: 'Dépression entre la malléole interne et le tendon d’Achille (R3)',
            isCorrect: true,
            anatomyPointId: 'r3-taixi',
            feedback:
              'Très joli coup ! R3 (Taixi, « Ruisseau suprême ») est la grande réserve de vitalité du méridien du Rein : il soutient les pieds froids, les lombalgies douces et la récupération hivernale.',
          },
          {
            id: 'ar-05-s1-b',
            label: 'Creux juste en arrière et sous la bosse du gros orteil (Rt3)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'rt3-taibai',
            feedback:
              'Rt3 (Taibai) concerne plutôt la fatigue digestive et les ballonnements après les repas. Remontez vers la cheville pour trouver le point des pieds froids.',
          },
          {
            id: 'ar-05-s1-c',
            label: 'Toute la courbe osseuse interne le long de l’arche du pied (R-AC)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ref-arche-colonne',
            feedback:
              'La courbe osseuse interne reflète toute la colonne vertébrale : formidable pour assouplir le dos, mais R3, derrière la malléole, cible plus directement la frilosité et la fatigue de fond.',
          },
          {
            id: 'ar-05-s1-d',
            label: 'Face interne de la jambe, 4 doigts au-dessus de la malléole (Rt6)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'rt6-sanyinjiao',
            feedback:
              'Rt6 (Sanyinjiao) est un grand point du sommeil, des jambes lourdes et de l’équilibre féminin, mais pour la chaleur des pieds et l’énergie profonde d’hiver, R3 reste le repère clé.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'R3 (Taixi) · Pieds froids et récupération',
      protocol:
        'Mains bien tièdes, encadrez la cheville interne en plaçant le pouce dans le creux entre la malléole interne et le tendon d’Achille (R3). Tenez et massez en cercles lents et chaleureux pendant 1 à 2 minutes par pied, puis enfilez aussitôt des chaussettes douces ou buvez une tisane tiède au gingembre léger.',
      precaution:
        'Restez toujours très délicate si le tendon d’Achille est raide ou sensible. Évitez en cas d’œdème ou de douleur aiguë de la cheville.',
      redFlag:
        'Un pied subitement blanc, glacé, très douloureux ou marbré, une fatigue profonde persistante sans cause ou un essoufflement inhabituel imposent un avis médical rapide (15 en cas d’ischémie aiguë d’un membre).',
      approaches: ['Acupression', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'foot-inner',
        pointIds: ['r3-taixi'],
        gestureTip:
          'Tenir chaudement entre pouce et index dans le creux devant le tendon d’Achille, petits cercles lents 1 à 2 minutes par côté.',
      },
    },
  },
  {
    id: 'ar-06',
    courseId: 'acupression-reflexo',
    par: 3,
    distanceMeters: 118,
    topicKey: 'nez-bouche-gi20',
    title: 'Nez bouché au petit matin de mistral',
    categoryLabel: 'Respiration & ORL · Visage & crâne',
    scenario:
      'Le mistral a soufflé toute la nuit sur les collines et vous vous réveillez avec les narines un peu prises. Avant même le café sur la terrasse, un geste de 30 secondes sur le visage ouvre la respiration.',
    steps: [
      {
        stepTitle: 'Coup d’approche : libérer la respiration nasale',
        prompt:
          'Sur la planche du visage et du sommet du crâne, quel point « Accueil des parfums » pressez-vous pour dégager un nez bouché ?',
        caddieHint:
          'Cherchez la toute petite rigole naturelle qui borde l’extérieur de chaque narine, juste à la base du nez.',
        anatomyPrompt: {
          boardId: 'head-face',
          instruction: 'Pointez les repères qui dégagent le nez encombré',
        },
        options: [
          {
            id: 'ar-06-s1-a',
            label: 'Tout au sommet du crâne, sur la ligne médiane (VG20)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'vg20-baihui',
            feedback:
              'VG20 (Baihui) réveille la clarté mentale et lutte contre le coup de barre. Pour libérer les narines, descendez au bord du nez.',
          },
          {
            id: 'ar-06-s1-b',
            label: 'Petit creux souple de la tempe derrière le sourcil (EX-HN5)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'taiyang',
            feedback:
              'Taiyang, à la tempe, soulage surtout les céphalées qui serrent les côtés de la tête et la fatigue oculaire, pas le nez bouché.',
          },
          {
            id: 'ar-06-s1-c',
            label: 'Petit sillon contre l’aile externe de la narine (GI20)',
            isCorrect: true,
            anatomyPointId: 'gi20-yingxiang',
            feedback:
              'En plein dans le mille ! GI20 (Yingxiang, « Accueil des parfums ») dégage les voies nasales en cas de nez bouché, de début de rhume ou de rhinite liée au mistral.',
          },
          {
            id: 'ar-06-s1-d',
            label: 'Bosse musculaire de la mâchoire devant son angle inférieur (E6)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'e6-jiache',
            feedback:
              'E6 (Jiache) est le point idéal de la mâchoire serrée (bruxisme). Pour dégager le nez, visez les ailes des narines.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'GI20 (Yingxiang) · Nez bouché',
      protocol:
        'Posez les index dans les petits sillons contre chaque aile du nez (GI20). Appuyez délicatement et faites 20 petits cercles bilatéraux dans un sens puis dans l’autre en inspirant tranquillement par le nez. Complétez volontiers par un lavage doux au sérum physiologique.',
      precaution:
        'N’appliquez jamais d’huile essentielle pure près des narines ni sur une peau irritée ou gercée par les mouchoirs.',
      redFlag:
        'Consultez un médecin en cas de fièvre élevée persistante, de douleur intense d’un seul côté du visage/sous l’œil, d’écoulement épais prolongé au-delà de 10 jours ou de gêne respiratoire.',
      approaches: ['Acupression', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'head-face',
        pointIds: ['gi20-yingxiang'],
        gestureTip:
          '20 petits cercles doux bilatéraux contre l’aile externe des narines, en respirant lentement par le nez.',
      },
    },
  },
  {
    id: 'ar-07',
    courseId: 'acupression-reflexo',
    par: 3,
    distanceMeters: 158,
    topicKey: 'raideur-nuque-vb20',
    title: 'Raideur de la nuque après lecture au jardin',
    categoryLabel: 'Nuque & dos · Nuque & épaules',
    scenario:
      'Assise une heure sous la tonnelle de glycine avec votre roman préféré, la tête un peu penchée en avant, vous sentez deux nœuds bien fermes juste sous la base du crâne au moment de vous lever.',
    steps: [
      {
        stepTitle: 'Coup d’approche : dénouer l’Étang du vent',
        prompt:
          'Sur la planche de la nuque et des épaules, quels deux creux symétriques soulagent en priorité les tensions occipitales et la raideur de nuque ?',
        caddieHint:
          'Remontez le long du cou jusqu’à sentir la bordure osseuse du crâne, puis glissez dans les deux petites fossettes derrière les oreilles.',
        anatomyPrompt: {
          boardId: 'head-neck',
          instruction: 'Localisez les deux creux symétriques sous la base du crâne',
        },
        options: [
          {
            id: 'ar-07-s1-a',
            label: 'Bord charnu vertical du muscle central de la nuque (V10)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'v10-tianzhu',
            feedback:
              'V10 (Tianzhu) accompagne très bien la fatigue cervicale, mais les deux grands creux symétriques juste sous l’os occipital, plus larges vers les oreilles, sont VB20 (Fengchi), le point roi des maux de nuque et du vent.',
          },
          {
            id: 'ar-07-s1-b',
            label: 'Deux creux symétriques sous la base du crâne, vers l’arrière des oreilles (VB20)',
            isCorrect: true,
            anatomyPointId: 'vb20-fengchi',
            feedback:
              'Magnifique lecture du terrain ! VB20 (Fengchi, « Étang du vent ») est incontournable pour relâcher la nuque raide, les maux de tête occipitaux et les yeux fatigués par la lecture.',
          },
          {
            id: 'ar-07-s1-c',
            label: 'Creux juste sous la vertèbre saillante C7 à la base du cou (VG14)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'vg14-dazhui',
            feedback:
              'VG14 (Dazhui) sert surtout à réchauffer le haut du dos après un frisson ou un coup de vent. Ici, remontez tout en haut sous le crâne.',
          },
          {
            id: 'ar-07-s1-d',
            label: 'Point le plus haut et charnu du trapèze (VB21)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'vb21-jianjing',
            feedback:
              'VB21 (Jianjing) décontracte le haut des épaules et les trapèzes durs. Pour la raideur haute liée à la lecture tête penchée, visez VB20 sous l’occiput.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'VB20 (Fengchi) · Raideur de la nuque',
      protocol:
        'Placez les pouces dans les deux creux symétriques sous la base osseuse du crâne (VB20), mains ouvertes en coupe sur les côtés de la tête. Inclinez très légèrement la tête en arrière sur les pouces et respirez paisiblement pendant 1 minute, en relâchant la mâchoire et les épaules.',
      precaution:
        'Restez très progressive et ne forcez jamais l’extension du cou. Ce geste ne convient pas aux manipulations brusques ni aux vertiges cervicaux importants.',
      redFlag:
        'Une raideur brutale de la nuque avec fièvre, maux de tête intenses, vomissements ou intolérance à la lumière impose d’appeler immédiatement le 15 (signes méningés).',
      approaches: ['Acupression', 'Gestes doux'],
      anatomyVisual: {
        boardId: 'head-neck',
        pointIds: ['vb20-fengchi'],
        gestureTip:
          'Pouces calés sous les deux creux de la base du crâne, laisser reposer doucement le poids de la tête pendant 1 minute.',
      },
    },
  },
  {
    id: 'ar-08',
    courseId: 'acupression-reflexo',
    par: 3,
    distanceMeters: 172,
    topicKey: 'trac-depart-ear-shenmen',
    title: 'Trac et boule de nervosité avant un départ',
    categoryLabel: 'Sérénité & émotion · Oreille',
    scenario:
      'À dix minutes de votre départ en compétition amicale au trou n° 1, vous sentez le cœur qui s’emballe un peu et les doigts légèrement crispés autour du grip. L’auriculothérapie offre un geste invisible sous la visière !',
    steps: [
      {
        stepTitle: 'Coup d’approche : trouver la Porte de la sérénité',
        prompt:
          'Sur la planche du pavillon de l’oreille, quel point est la référence immédiate contre le trac, l’anxiété passagère et l’apaisement global ?',
        caddieHint:
          'Montez tout en haut de l’intérieur de l’oreille, dans la petite fossette triangulaire nichée sous l’ourlet supérieur.',
        anatomyPrompt: {
          boardId: 'ear',
          instruction: 'Touchez la fossette triangulaire tout en haut du pavillon',
        },
        options: [
          {
            id: 'ar-08-s1-a',
            label: 'Haut de la crête courbe interne de l’oreille (OR-2)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'ear-lombaires',
            feedback:
              'La crête supérieure (anthélix) reflète les lombaires et le milieu du dos. Pour calmer le trac au départ du 1, visez le petit creux juste à côté, en haut.',
          },
          {
            id: 'ar-08-s1-b',
            label: 'Coin supérieur interne de la fossette triangulaire (OR-1)',
            isCorrect: true,
            anatomyPointId: 'ear-shenmen',
            feedback:
              'Superbe birdie ! Shenmen (« Porte de la sérénité ») est le point d’auriculothérapie n° 1 pour faire redescendre le trac, retrouver une main sûre et apaiser le mental.',
          },
          {
            id: 'ar-08-s1-c',
            label: 'Grand creux central de l’oreille, la conque (OR-ES)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ear-estomac',
            feedback:
              'La conque centrale agit sur l’estomac et les ballonnements. Pour le trac pur et le recentrage mental, Shenmen tout en haut est votre meilleur allié.',
          },
          {
            id: 'ar-08-s1-d',
            label: 'Centre souple et charnu du lobe de l’oreille (OR-LB)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ear-lobe-tete',
            feedback:
              'Le lobe détend le visage, les yeux et la mâchoire (et les petits maux de tête). Contre la boule de trac, la fossette triangulaire agit beaucoup plus directement.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'OR-1 (Shenmen) · Calmer le trac',
      protocol:
        'Glissez la pulpe de l’index propre dans la petite fossette triangulaire en haut du pavillon et placez le pouce derrière l’oreille en contre-appui. Pincez très doucement pendant 1 minute en réalisant 4 cycles respiratoires (inspiration 4 secondes, expiration 6 secondes). Parfait juste avant de poser la balle sur le tee !',
      precaution:
        'Utilisez uniquement vos doigts propres : jamais d’aiguille ni d’objet pointu à la maison. Arrêtez si le cartilage est irrité ou sensible.',
      redFlag:
        'Des palpitations nouvelles, très rapides ou irrégulières accompagnées de malaise, d’oppression thoracique ou de vertige imposent une évaluation médicale (15 en urgence).',
      approaches: ['Réflexologie', 'Gestes doux'],
      anatomyVisual: {
        boardId: 'ear',
        pointIds: ['ear-shenmen'],
        gestureTip:
          'Pincer doucement la fossette triangulaire entre index (devant) et pouce (derrière), 1 min en soufflant lentement.',
      },
    },
  },

  // =========================================================================
  // PAR 4 (16 cas : ar-09 à ar-24) — 2 étapes
  // =========================================================================
  {
    id: 'ar-09',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 335,
    topicKey: 'torticolis-reveil-ig3',
    title: 'Torticolis au réveil après une fenêtre entrouverte',
    categoryLabel: 'Nuque & mobilité · Dos de la main',
    scenario:
      'Vous vous réveillez avec le cou bloqué d’un côté : tourner la tête pour regarder le jardin réveille aussitôt un pincement désagréable. Avant même de toucher votre cou sensible, vous travaillez à distance sur la main.',
    steps: [
      {
        stepTitle: 'Mise en jeu : choisir le point distal du cou',
        prompt:
          'Sur la planche du dos de la main droite, quel point travaille à distance sur le torticolis et la raideur cervicale ?',
        caddieHint:
          'Refermez légèrement la main : un petit pli saillant se dessine sur le bord externe, tout près du petit doigt.',
        anatomyPrompt: {
          boardId: 'hand-dorsal',
          instruction: 'Localisez le point cervical sur le bord externe de la main',
        },
        options: [
          {
            id: 'ar-09-s1-a',
            label: 'Creux charnu entre le pouce et l’index (GI4)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'gi4-hegu',
            feedback:
              'GI4 est merveilleux pour les maux de tête et les sinus, mais pour libérer la rotation du cou à distance, le grand point classique se trouve de l’autre côté, côté petit doigt.',
          },
          {
            id: 'ar-09-s1-b',
            label: 'Creux à la base du pouce, « tabatière anatomique » (GI5)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'gi5-yangxi',
            feedback:
              'GI5 cible surtout les douleurs du poignet et du pouce (sécateur, clubs de golf). Visez le bord opposé de la main.',
          },
          {
            id: 'ar-09-s1-c',
            label: 'Bord externe de la main, juste derrière la base du petit doigt (IG3)',
            isCorrect: true,
            anatomyPointId: 'ig3-houxi',
            feedback:
              'Bravo ! IG3 (Houxi, « Ruisseau de l’arrière ») commande l’axe cervical et dorsal. En le pressant pendant qu’on bouge très doucement le cou, la souplesse revient souvent plus vite.',
          },
          {
            id: 'ar-09-s1-d',
            label: 'Coin externe de la base de l’ongle de l’index (GI1)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'gi1-shangyang',
            feedback:
              'GI1 s’utilise pour les gorges irritées débutantes ou les petites douleurs dentaires passagères. IG3 reste le point clé du torticolis.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : le bon geste et la mobilité',
        prompt:
          'Une fois IG3 bien repéré sous votre pouce, comment l’associer au mouvement du cou pour délier le torticolis en toute sécurité ?',
        caddieHint:
          'Ne forcez jamais dans la douleur : mariez une pression ferme sur la main à un mouvement du cou tout en lenteur et en chaleur.',
        options: [
          {
            id: 'ar-09-s2-a',
            label: 'Tourner la tête d’un coup sec pour entendre un petit « crac » libérateur.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Surtout pas ! Une manœuvre brusque peut aggraver la contracture musculaire ou irriter les structures cervicales. La douceur est toujours de mise.',
          },
          {
            id: 'ar-09-s2-b',
            label: 'Appuyer contre l’os en petits cercles 1 minute par main en inclinant tout doucement le cou sans forcer.',
            isCorrect: true,
            feedback:
              'Exactement ! Associer le massage ferme d’IG3 à de minuscules mouvements indolores du cou réapprend au muscle à se relâcher en douceur, complété par une écharpe tiède.',
          },
          {
            id: 'ar-09-s2-c',
            label: 'Poser une poche de glace nue sur la nuque pendant 30 minutes puis masser fort.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Le torticolis lié à un courant d’air aime la chaleur douce (foulard, bouillotte tiède), pas le froid nu qui crispe encore davantage les muscles.',
          },
          {
            id: 'ar-09-s2-d',
            label: 'Garder le cou totalement immobile toute la journée en bloquant les épaules.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’immobilité complète fige le muscle contracturé. De micro-mouvements doux et réguliers dans la zone confortable accélèrent la détente.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'IG3 (Houxi) · Torticolis et raideur cervicale',
      protocol:
        'Appuyez fermement avec l’autre pouce contre le bord osseux juste derrière l’articulation du petit doigt (IG3), en effectuant de petits cercles pendant 1 minute par main. Simultanément, pivotez et inclinez très lentement la tête de gauche à droite en restant toujours en dessous du seuil de douleur. Protégez la nuque d’un foulard chaud.',
      precaution:
        'Arrêtez immédiatement si une douleur aiguë descend dans le bras ou s’accompagne de fourmillements dans les doigts.',
      redFlag:
        'Consultez rapidement (ou appelez le 15) en cas de torticolis avec fièvre, maux de tête violents, faiblesse ou engourdissement d’un bras, ou survenu après une chute ou un choc.',
      approaches: ['Acupression', 'Gestes doux'],
      anatomyVisual: {
        boardId: 'hand-dorsal',
        pointIds: ['ig3-houxi'],
        gestureTip:
          'Pression circulaire ferme contre le bord de l’os côté petit doigt, 1 min par main en mobilisant très doucement le cou.',
      },
    },
  },
  {
    id: 'ar-10',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 348,
    topicKey: 'poignet-secateur-gi5',
    title: 'Poignet fatigué après la taille au sécateur',
    categoryLabel: 'Articulations & jardin · Dos de la main',
    scenario:
      'Après une heure à tailler les rosiers et la lavande au sécateur, la base de votre pouce tire un peu et le poignet semble fatigué. Vous cherchez à soulager cette petite surcharge locale sans risquer d’enflammer davantage le tendon.',
    steps: [
      {
        stepTitle: 'Mise en jeu : repérer la tabatière anatomique',
        prompt:
          'Sur la planche du dos de la main droite, quel point se niche exactement à la base externe du pouce pour apaiser ce poignet fatigué ?',
        caddieHint:
          'Relevez le pouce vers le plafond : un petit creux triangulaire bien net se dessine entre deux tendons sur le bord du poignet.',
        anatomyPrompt: {
          boardId: 'hand-dorsal',
          instruction: 'Touchez le creux à la base externe du pouce',
        },
        options: [
          {
            id: 'ar-10-s1-a',
            label: 'Dos de l’avant-bras, 3 doigts au-dessus du poignet (TR5)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'sj5-waiguan',
            feedback:
              'TR5 accompagne très bien les tensions globales du poignet et de l’avant-bras, mais le repère précis situé au niveau de la base du pouce est la « tabatière anatomique » (GI5).',
          },
          {
            id: 'ar-10-s1-b',
            label: 'Creux à la base du pouce sur le bord externe du poignet (GI5)',
            isCorrect: true,
            anatomyPointId: 'gi5-yangxi',
            feedback:
              'Bien vu ! GI5 (Yangxi, « Ruisseau du Yang ») repose au cœur de la tabatière anatomique : parfait pour détendre un poignet surmené par le sécateur ou le grip des clubs.',
          },
          {
            id: 'ar-10-s1-c',
            label: 'Creux sur le dos de la main entre le 4e et le 5e doigt (TR3)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'sj3-zhongzhu',
            feedback:
              'TR3 (Zhongzhu) est surtout utile pour les bourdonnements d’oreille légers, les vertiges légers ou la raideur des doigts côté annulaire/auriculaire.',
          },
          {
            id: 'ar-10-s1-d',
            label: 'Pulpe et sommet du majeur (R-MS)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-main-sinus',
            feedback:
              'Le sommet du majeur est une zone réflexe dédiée au nez et aux sinus, sans action directe sur la base du pouce.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : respecter le tendon',
        prompt:
          'Si demain matin la zone était finalement gonflée, chaude et très douloureuse au moindre mouvement du pouce (tendinite aiguë), quelle attitude adopter ?',
        caddieHint:
          'Une inflammation vive n’aime pas qu’on appuie dessus : pensez repos, protection et fraîcheur modérée.',
        options: [
          {
            id: 'ar-10-s2-a',
            label: 'Appuyer très fort sur le creux pour « casser » l’inflammation et finir la taille des haies.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Appuyer fort et continuer le geste répétitif risquerait d’entretenir ou d’aggraver la tendinite (comme la tendinite de De Quervain).',
          },
          {
            id: 'ar-10-s2-b',
            label: 'Masser avec une brosse dure pour stimuler la circulation sanguine.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Toute friction abrasive sur un tendon déjà enflammé augmente l’œdème et la douleur.',
          },
          {
            id: 'ar-10-s2-c',
            label: 'Ne pas forcer sur le point : mettre le poignet au repos et poser du froid doux enveloppé d’un linge.',
            isCorrect: true,
            feedback:
              'Sagesse d’une grande championne ! En phase aiguë chaude, le massage local cède la place au repos et au froid protégé ; GI5 revient ensuite en effleurements doux lors de la récupération.',
          },
          {
            id: 'ar-10-s2-d',
            label: 'Enchaîner directement avec un parcours de 18 trous pour échauffer l’articulation.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les impacts au sol lors du swing sollicitent fortement la base du pouce et le poignet ; mieux vaut différer le parcours jusqu’à apaisement.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'GI5 (Yangxi) · Poignet de jardinière & golfeuse',
      protocol:
        'Sur une simple fatigue musculaire (sans gonflement), massez la « tabatière anatomique » (GI5) par effleurements circulaires tièdes pendant 45 secondes à 1 minute, pouce détendu. Vérifiez l’affûtage de votre sécateur et alternez les tâches de jardinage toutes les 20 minutes.',
      precaution:
        'Ne forcez jamais en cas de tendinite aiguë très inflammatoire (zone chaude, rouge ou douloureuse au repos) : privilégiez le repos, une attelle de confort si besoin et le froid doux protégé.',
      redFlag:
        'Consultez un médecin en cas de douleur vive empêchant de saisir un objet, de gonflement marqué persistant plusieurs jours, d’engourdissement des doigts ou après une chute sur la main.',
      approaches: ['Acupression', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'hand-dorsal',
        pointIds: ['gi5-yangxi'],
        gestureTip:
          'Effleurements circulaires très doux dans le creux à la base du pouce, 45 s à 1 min sur fatigue simple (repos si tendinite chaude).',
      },
    },
  },
  {
    id: 'ar-11',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 322,
    topicKey: 'sinus-cyprès-ref-main',
    title: 'Sinus lourds face au pollen des cyprès',
    categoryLabel: 'Respiration & allergies · Main & Visage',
    scenario:
      'Quand les cyprès du voisinage jaunissent au vent du Sud, une sensation de pression lourde s’installe au-dessus des sourcils et autour du nez. Vous associez un geste discret sur la main à un grand point du visage.',
    steps: [
      {
        stepTitle: 'Mise en jeu : la zone réflexe des sinus sur la main',
        prompt:
          'Sur la planche du dos de la main droite, où se situe la zone réflexe palmaire qui reflète la tête et aide à dégager les sinus ?',
        caddieHint:
          'En réflexologie de la main, les coussinets tout au bout des doigts correspondent aux sinus.',
        anatomyPrompt: {
          boardId: 'hand-dorsal',
          instruction: 'Touchez la zone réflexe des sinus tout en haut d’un doigt',
        },
        options: [
          {
            id: 'ar-11-s1-a',
            label: 'Creux charnu entre le pouce et l’index (GI4)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'gi4-hegu',
            feedback:
              'GI4 est un excellent point complémentaire antidouleur de la tête, mais la zone réflexe spécifique des sinus en réflexologie palmaire se trouve au bout du majeur.',
          },
          {
            id: 'ar-11-s1-b',
            label: 'Bord externe de la main derrière le petit doigt (IG3)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ig3-houxi',
            feedback:
              'IG3 agit plutôt sur la nuque et le torticolis. Remontez tout en haut de la main vers la pulpe du majeur.',
          },
          {
            id: 'ar-11-s1-c',
            label: 'Dos de l’avant-bras, 3 doigts au-dessus du poignet (TR5)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'sj5-waiguan',
            feedback:
              'TR5 accompagne les migraines latérales et les premiers frissons. Pour les sinus lourds, stimulez la zone réflexe au bout des doigts.',
          },
          {
            id: 'ar-11-s1-d',
            label: 'Pulpe et sommet du majeur (R-MS)',
            isCorrect: true,
            anatomyPointId: 'ref-main-sinus',
            feedback:
              'Parfait ! Pressez rythmiquement le sommet du majeur puis de chaque autre doigt (20 secondes par doigt) pour stimuler la zone réflexe des sinus.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : le complément sur le visage',
        prompt:
          'Pour décongestionner encore mieux les voies nasales en complément, quel point choisissez-vous directement sur le visage ?',
        caddieHint:
          'Visitez le petit sillon contre l’extérieur de chaque narine, tout en gardant les doigts propres.',
        anatomyPrompt: {
          boardId: 'head-face',
          instruction: 'Complétez avec le point nasal de la face',
        },
        options: [
          {
            id: 'ar-11-s2-a',
            label: 'Petit sillon contre l’aile externe de la narine (GI20)',
            isCorrect: true,
            anatomyPointId: 'gi20-yingxiang',
            feedback:
              'Très belle synergie ! L’association R-MS (main) + GI20 (ailes du nez) aide à mieux respirer pendant la saison des cyprès, surtout après un rinçage nasal.',
          },
          {
            id: 'ar-11-s2-b',
            label: 'Tout au sommet du crâne, sur la ligne médiane (VG20)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'vg20-baihui',
            feedback:
              'VG20 recentre l’esprit et combat le coup de fatigue, mais ne décongestionne pas directement le nez.',
          },
          {
            id: 'ar-11-s2-c',
            label: 'Début interne du sourcil sur l’arcade osseuse (V2)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'v2-zanzhu',
            feedback:
              'V2 apaise surtout les yeux secs et la barre au front. Pour dégager les narines encombrées par le pollen, GI20 est le plus ciblé.',
          },
          {
            id: 'ar-11-s2-d',
            label: 'Bosse du muscle de la mâchoire devant son angle (E6)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'e6-jiache',
            feedback:
              'E6 est consacré aux mâchoires serrées. Remontez tout contre les narines pour ouvrir les sinus.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Sinus & pollens : R-MS + GI20',
      protocol:
        'Commencez par un rinçage nasal doux au sérum physiologique pour évacuer le pollen. Pressez ensuite rythmiquement la pulpe du majeur puis des autres doigts (20 secondes par doigt). Terminez par 20 petits cercles doux sur GI20, de chaque côté des narines, en respirant tranquillement.',
      precaution:
        'Ne remplace pas un lavage de nez ni un suivi médical en cas d’allergie importante. Évitez les huiles essentielles pures près des narines.',
      redFlag:
        'Consultez un médecin ou un ORL si une fièvre apparaît, si la douleur sinusienne est violente d’un seul côté ou si une toux sifflante/gêne respiratoire s’installe (15 en urgence respiratoire).',
      approaches: ['Réflexologie', 'Acupression', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'hand-dorsal',
        pointIds: ['ref-main-sinus'],
        gestureTip:
          'Pressions rythmiques douces sur le sommet du majeur puis des autres doigts (20 s chacun), suivies de petits cercles sur GI20.',
      },
    },
  },
  {
    id: 'ar-12',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 360,
    topicKey: 'insomnie-23h-c7',
    title: 'Insomnie et mental agité à 23 h',
    categoryLabel: 'Sommeil & calme · Paume & poignet',
    scenario:
      'Il est 23 h, la maison est silencieuse, mais les pensées du lendemain — liste du marché, appel de la famille, choix du bois de parcours — défilent sans pause. Un point apaisant du poignet aide à fermer doucement la porte à l’agitation.',
    steps: [
      {
        stepTitle: 'Mise en jeu : trouver la Porte de l’Esprit',
        prompt:
          'Sur la planche de la paume et du poignet interne, quel point repérez-vous pour apaiser l’endormissement difficile et le mental agité ?',
        caddieHint:
          'Suivez le pli interne du poignet jusqu’à l’extrémité du côté du petit doigt (auriculaire), dans un petit creux près du tendon.',
        anatomyPrompt: {
          boardId: 'hand-palm',
          instruction: 'Sélectionnez le point du sommeil au pli du poignet',
        },
        options: [
          {
            id: 'ar-12-s1-a',
            label: 'Pli interne du poignet du côté de l’auriculaire (C7)',
            isCorrect: true,
            anatomyPointId: 'c7-shenmen',
            feedback:
              'Magnifique approche ! C7 (Shenmen, « Porte de l’Esprit ») est le point classique du sommeil apaisé, des palpitations bénignes de nervosité et du lâcher-prise mental.',
          },
          {
            id: 'ar-12-s1-b',
            label: 'Pli interne du poignet côté pouce, près du pouls radial (P9)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'p9-taiyuan',
            feedback:
              'P9 (Taiyuan) se trouve côté pouce et accompagne plutôt la respiration courte et la toux sèche légère. Traversez le poignet vers le petit doigt !',
          },
          {
            id: 'ar-12-s1-c',
            label: 'Tout au centre de la paume sous la pointe du majeur (MC8)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'mc8-laogong',
            feedback:
              'MC8 aide très bien en cas de coup de stress aigu dans la journée, mais pour glisser dans le sommeil à 23 h, C7 au pli du poignet est encore plus apaisant.',
          },
          {
            id: 'ar-12-s1-d',
            label: 'Bord externe du pouce et de sa base osseuse (R-PC)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-paume-colonne',
            feedback:
              'Ce bord osseux du pouce correspond à la colonne et aux cervicales. Pour calmer les pensées au lit, visez C7.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : le bon rythme pour s’endormir',
        prompt:
          'Une fois installée sur l’oreiller dans la pénombre, quelle combinaison de pression et de respiration favorise le mieux le sommeil ?',
        caddieHint:
          'Tout ce qui prolonge doucement le souffle sortant signale au corps qu’il est temps de ralentir.',
        options: [
          {
            id: 'ar-12-s2-a',
            label: 'Pressions rapides et vigoureuses pendant 10 secondes en retenant sa respiration.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Un rythme rapide et l’apnée stimulent au lieu de calmer : c’est exactement l’effet inverse de ce qu’on recherche à 23 h.',
          },
          {
            id: 'ar-12-s2-b',
            label: 'Pression circulaire très douce pendant 2 minutes, en allongeant tranquillement l’expiration.',
            isCorrect: true,
            feedback:
              'Parfait ! Deux minutes de pression douce circulaire associées à une expiration plus longue que l’inspiration activent naturellement la détente nocturne.',
          },
          {
            id: 'ar-12-s2-c',
            label: 'Lire des messages lumineux sur le téléphone d’une main pendant qu’on masse l’autre.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La lumière bleue et la lecture d’informations maintiennent le cerveau en éveil et annulent l’effet du massage de C7.',
          },
          {
            id: 'ar-12-s2-d',
            label: 'Appuyer avec le bout de l’ongle pour déclencher un réveil réflexe.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'La douleur aiguë libère de l’adrénaline. Utilisez toujours la pulpe tiède du pouce, jamais l’ongle.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'C7 (Shenmen) · Endormissement difficile',
      protocol:
        'Allongée dans la pénombre, placez la pulpe du pouce opposé dans le petit creux du pli interne du poignet, côté auriculaire (C7). Massez en cercles très lents et légers pendant 2 minutes par poignet en comptant intérieurement : inspir sur 4 temps, expir paisible sur 6 temps.',
      precaution:
        'Pression toujours douce et indolore. Évitez de masser sur une peau irritée ou un poignet traumatisé.',
      redFlag:
        'Toute palpitation rapide, nouvelle ou irrégulière, une sensation de malaise ou des insomnies sévères durant plusieurs mois justifient un avis médical.',
      approaches: ['Acupression', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'hand-palm',
        pointIds: ['c7-shenmen'],
        gestureTip:
          'Pression circulaire très douce 2 min côté petit doigt au pli du poignet, en allongeant l’expiration.',
      },
    },
  },
  {
    id: 'ar-13',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 315,
    topicKey: 'stress-clubhouse-mc8',
    title: 'Bouffée de stress immédiate au club-house',
    categoryLabel: 'Émotions & calme · Paume & poignet',
    scenario:
      'Vous venez de recevoir un appel pressant juste en posant votre sac sur la terrasse du club-house : le cœur s’agite, les mains se crispent et une bouffée de chaleur monte. Personne ne remarquera que vous pressez calmement le centre de votre paume.',
    steps: [
      {
        stepTitle: 'Mise en jeu : trouver le Palais du labeur',
        prompt:
          'Sur la planche de la paume et du poignet interne, quel point apaisant se niche exactement au cœur de la main ?',
        caddieHint:
          'Refermez doucement vos doigts vers la paume : regardez précisément où le bout de votre majeur vient se poser.',
        anatomyPrompt: {
          boardId: 'hand-palm',
          instruction: 'Touchez le repère tout au centre de la paume',
        },
        options: [
          {
            id: 'ar-13-s1-a',
            label: 'Avant-bras interne, 3 doigts sous le pli entre les tendons (MC6)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'mc6-neiguan',
            feedback:
              'MC6 est fantastique pour la nausée et la boule au ventre, mais le point anti-stress tout au milieu de la paume — parfait et ultra-discret — est MC8.',
          },
          {
            id: 'ar-13-s1-b',
            label: 'Tout au centre de la paume, sous la pointe du majeur replié (MC8)',
            isCorrect: true,
            anatomyPointId: 'mc8-laogong',
            feedback:
              'Joli coup ! MC8 (Laogong, « Palais du labeur ») dissipe en quelques instants la bouffée de stress, la chaleur émotionnelle et la tension des mains.',
          },
          {
            id: 'ar-13-s1-c',
            label: 'Bord charnu de la base du pouce, peau claire/rosée (P10)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'p10-yuji',
            feedback:
              'P10 (Yuji) s’utilise principalement pour la gorge irritée, l’enrouement ou la fatigue vocale. Visez le centre creux de la paume.',
          },
          {
            id: 'ar-13-s1-d',
            label: 'Pli interne du poignet côté petit doigt (C7)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'c7-shenmen',
            feedback:
              'C7 est idéal le soir pour l’endormissement. Pour une bouffée de stress immédiate en pleine journée au club-house, MC8 au cœur de la paume fait merveille.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : le geste lent de relâchement',
        prompt:
          'Comment exécuter la pression sur MC8 pour faire tomber la pression rapidement sans crispation ?',
        caddieHint:
          'Pensez à un mouvement en spirale paisible et relâchez ce qui monte souvent vers les oreilles quand on stresse.',
        options: [
          {
            id: 'ar-13-s2-a',
            label: 'Appuyer en spirale lente avec le pouce opposé pendant 60 à 90 secondes en abaissant les épaules.',
            isCorrect: true,
            feedback:
              'Bravo ! La spirale lente combinée au relâchement volontaire des épaules et à un verre d’eau fraîche fait redescendre instantanément le trop-plein émotionnel.',
          },
          {
            id: 'ar-13-s2-b',
            label: 'Frotter très vite les deux paumes jusqu’à ressentir une brûlure vive.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Un frottement frénétique entretient la chaleur et l’excitation nerveuse au lieu de calmer la bouffée de stress.',
          },
          {
            id: 'ar-13-s2-c',
            label: 'Enfoncer fermement une clé ou un tee en bois au milieu de la main.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Jamais d’objet dur ou pointu dans la paume : la pulpe de votre propre pouce offre la pression la plus sûre et la plus apaisante.',
          },
          {
            id: 'ar-13-s2-d',
            label: 'Hausser les épaules vers les oreilles tout en serrant les dents pendant la pression.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les épaules hautes et la mâchoire serrée maintiennent le corps en état d’alerte. Relâchez-les au contraire à chaque expiration.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'MC8 (Laogong) · Bouffée de stress immédiate',
      protocol:
        'Mains posées naturellement sur les cuisses, appuyez au centre exact de la paume (MC8) avec la pulpe du pouce opposé en dessinant une spirale très lente pendant 60 à 90 secondes. Accompagnez de 5 expirations souples en laissant tomber les épaules loin des oreilles, puis changez de main.',
      precaution:
        'Évitez d’appuyer sur une ampoule, une écharde récente du jardin ou une irritation cutanée de la paume.',
      redFlag:
        'Si une bouffée de stress s’accompagne d’une douleur dans la poitrine, de difficultés à respirer, d’un malaise ou de troubles de la parole, appelez immédiatement le 15.',
      approaches: ['Acupression', 'Gestes doux'],
      anatomyVisual: {
        boardId: 'hand-palm',
        pointIds: ['mc8-laogong'],
        gestureTip:
          'Spirale lente avec le pouce opposé tout au centre de la paume, 60 à 90 secondes en relâchant les épaules.',
      },
    },
  },
  {
    id: 'ar-14',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 340,
    topicKey: 'gorge-irritee-p10',
    title: 'Gorge irritée après un après-midi venteux',
    categoryLabel: 'Respiration & voix · Paume & poignet',
    scenario:
      'Vous avez beaucoup papoté sur les fairways balayés par un vent sec : ce soir, votre gorge picote et la voix est un peu enrouée. Avant de préparer une infusion tiède au thym et au miel, un point tout près du pouce soulage la chaleur de la gorge.',
    steps: [
      {
        stepTitle: 'Mise en jeu : repérer le Bord du ventre du poisson',
        prompt:
          'Sur la planche de la paume et du poignet interne, quel point cible particulièrement la gorge irritée et la fatigue vocale ?',
        caddieHint:
          'Regardez la bosse charnue à la base du pouce (éminence thénar), exactement à la frontière entre la peau claire et la peau rosée.',
        anatomyPrompt: {
          boardId: 'hand-palm',
          instruction: 'Touchez le repère situé sur le bord charnu du pouce',
        },
        options: [
          {
            id: 'ar-14-s1-a',
            label: 'Avant-bras interne, 3 doigts sous le pli entre les tendons (MC6)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'mc6-neiguan',
            feedback:
              'MC6 vise la nausée et l’oppression émotionnelle. Pour une gorge qui gratte après le vent, cherchez la bosse charnue du pouce.',
          },
          {
            id: 'ar-14-s1-b',
            label: 'Tout au centre de la paume sous la pointe du majeur (MC8)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'mc8-laogong',
            feedback:
              'MC8 apaise le stress immédiat, mais P10 sur le bord du pouce est le grand point du méridien du Poumon pour l’enrouement et la gorge chaude.',
          },
          {
            id: 'ar-14-s1-c',
            label: 'À mi-longueur du bord charnu de la base du pouce (P10)',
            isCorrect: true,
            anatomyPointId: 'p10-yuji',
            feedback:
              'Bravo ! P10 (Yuji, « Bord du ventre du poisson ») est parfait pour rafraîchir et apaiser une gorge irritée, fatiguée ou enrouée par le vent.',
          },
          {
            id: 'ar-14-s1-d',
            label: 'Bas du creux de la paume côté auriculaire (R-PD)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-paume-digestion',
            feedback:
              'Cette zone basse côté petit doigt reflète les intestins et le transit. Traversez vers le coussinet charnu du pouce.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : soin doux et vigilance',
        prompt:
          'Quel accompagnement associer au massage doux de P10 pour ménager votre gorge dès ce soir ?',
        caddieHint:
          'Privilégiez la douceur tiède, le repos de la voix et la protection contre le vent sec.',
        options: [
          {
            id: 'ar-14-s2-a',
            label: 'Boire un thé brûlant pour « désinfecter » la muqueuse d’un coup.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Une boisson brûlante irrite et fragilise encore davantage une gorge enflammée. Préférez toujours tiède, jamais bouillant.',
          },
          {
            id: 'ar-14-s2-b',
            label: 'Parler en chuchotant fort toute la soirée pour tester la voix.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Chuchoter force paradoxalement les cordes vocales : mieux vaut simplement parler peu, posément, ou mettre la voix au repos.',
          },
          {
            id: 'ar-14-s2-c',
            label: 'Manger un plat très épicé et poivré pour réchauffer la gorge.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les épices fortes augmentent la sensation de brûlure sur une gorge déjà sensible.',
          },
          {
            id: 'ar-14-s2-d',
            label: 'Boire régulièrement des boissons tièdes (infusion miel-thym), reposer la voix et couvrir le cou.',
            isCorrect: true,
            feedback:
              'Coup parfait ! Hydratation tiède, miel adoucissant, petit foulard et friction douce de P10 offrent le meilleur cocon pour une gorge irritée par le vent.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'P10 (Yuji) · Gorge irritée et enrouement',
      protocol:
        'Frictionnez légèrement puis pressez en douceur la moitié du bord charnu de la base du pouce (P10, à la jonction entre peau claire et rosée), 1 minute par main à sec ou avec une noisette de crème neutre. Complétez avec une infusion tiède (thym, mauve ou eau tiède citron doux et miel) et un léger foulard.',
      precaution:
        'Ne remplace jamais un traitement prescrit en cas d’angine bactérienne. Évitez le miel chez le nourrisson de moins d’un an.',
      redFlag:
        'Consultez rapidement si la gorge est très douloureuse avec fièvre élevée, plaques blanches, difficulté à avaler la salive, ganglions marqués ou gêne respiratoire (15 en urgence).',
      approaches: ['Acupression', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'hand-palm',
        pointIds: ['p10-yuji'],
        gestureTip:
          'Frictionner puis presser doucement le bord charnu de la base du pouce (frontière peau claire/rosée), 1 min par main.',
      },
    },
  },
  {
    id: 'ar-15',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 372,
    topicKey: 'dos-voiture-ref-paume-colonne',
    title: 'Tensions dorsales discrètes lors d’un trajet en voiture',
    categoryLabel: 'Dos & colonne · Paume & poignet',
    scenario:
      'Pendant un trajet un peu long vers la côte méditerranéenne, le bas de la nuque et le milieu du dos commencent à tirer. Assise à l’arrêt sur une aire ombragée, vous utilisez la carte réflexe cachée sur votre propre main.',
    steps: [
      {
        stepTitle: 'Mise en jeu : retrouver la colonne sur la main',
        prompt:
          'Sur la planche de la paume et du poignet interne, quelle zone réflexe reproduit la courbe de la colonne vertébrale et de la nuque ?',
        caddieHint:
          'Suivez le rebord osseux externe du pouce, du bout jusqu’au poignet : sa forme allongée rappelle une petite colonne !',
        anatomyPrompt: {
          boardId: 'hand-palm',
          instruction: 'Repérez la zone réflexe de la colonne le long d’un doigt',
        },
        options: [
          {
            id: 'ar-15-s1-a',
            label: 'Tout au centre de la paume (MC8)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'mc8-laogong',
            feedback:
              'MC8 calme les émotions vives et le stress intérieur, mais la colonne vertébrale se projette sur le bord osseux du pouce.',
          },
          {
            id: 'ar-15-s1-b',
            label: 'Pli interne du poignet côté pouce, près du pouls (P9)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'p9-taiyuan',
            feedback:
              'P9 est un point respiratoire proche du pouls radial. Pour suivre toute la colonne en auto-massage, longez le bord externe du pouce.',
          },
          {
            id: 'ar-15-s1-c',
            label: 'Avant-bras interne, 3 doigts sous le pli entre les tendons (MC6)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'mc6-neiguan',
            feedback:
              'MC6 est le grand point contre le mal des transports. Pour les tensions du dos et des cervicales, longez plutôt la base osseuse du pouce.',
          },
          {
            id: 'ar-15-s1-d',
            label: 'Bord externe du pouce et de sa base osseuse (R-PC)',
            isCorrect: true,
            anatomyPointId: 'ref-paume-colonne',
            feedback:
              'Superbe ! En réflexologie palmaire, le bord externe du pouce reflète la colonne : le haut du pouce correspond aux cervicales, le milieu aux dorsales et la base aux lombaires.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : le geste « pas de chenille »',
        prompt:
          'Quel mouvement typique de réflexologie permet de détendre efficacement toute la zone réflexe de la colonne ?',
        caddieHint:
          'Imaginez une petite chenille qui avance par micro-poussées successives de la pulpe du pouce opposé.',
        options: [
          {
            id: 'ar-15-s2-a',
            label: 'Faire glisser le pouce opposé en petits « pas de chenille » du bout du pouce jusqu’au poignet, 5 passages.',
            isCorrect: true,
            feedback:
              'Magnifique technique ! Le « pas de chenille » avance doucement sans irriter la peau et balaye chaque étage de la colonne, des cervicales jusqu’au bas du dos.',
          },
          {
            id: 'ar-15-s2-b',
            label: 'Tirer très fort sur le pouce jusqu’à le faire claquer.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Faire craquer l’articulation ne stimule pas la zone réflexe et peut irriter les ligaments du pouce.',
          },
          {
            id: 'ar-15-s2-c',
            label: 'Tapoter rapidement avec la tranche d’un téléphone sur l’os du pouce.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Les percussions dures sur un os superficiel risquent de meurtrir le périoste sans détendre le dos.',
          },
          {
            id: 'ar-15-s2-d',
            label: 'Immobiliser le pouce sous le poing fermé pendant 10 minutes.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Rester crispée poing fermé augmente la tension dans l’avant-bras et le dos au lieu de la libérer.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'R-PC · Colonne et nuque en voiture',
      protocol:
        'Posez l’autre pouce au sommet externe du pouce (zone cervicale) et progressez lentement jusqu’au poignet (zone lombaire) par petites pressions rampantes (« pas de chenille »). Répétez 5 passages lents sur chaque main, idéalement lors d’une pause hors de la voiture accompagnée d’un petit étirement debout.',
      precaution:
        'Ne pratiquez jamais l’auto-massage en conduisant : attendez d’être passagère ou à l’arrêt. Évitez en cas d’arthrose aiguë très douloureuse à la base du pouce.',
      redFlag:
        'En cas de douleur dorsale vive associée à une perte de force ou des fourmillements dans la main ou la jambe, ou à de la fièvre, demandez un avis médical rapidement.',
      approaches: ['Réflexologie', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'hand-palm',
        pointIds: ['ref-paume-colonne'],
        gestureTip:
          'Avancer en petits « pas de chenille » avec l’autre pouce tout le long du bord externe du pouce jusqu’au poignet, 5 passages.',
      },
    },
  },
  {
    id: 'ar-16',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 355,
    topicKey: 'boule-ventre-plexus-pied',
    title: 'Boule au ventre et diaphragme bloqué',
    categoryLabel: 'Respiration & calme · Plante du pied',
    scenario:
      'Une petite inquiétude familiale vous laisse cette impression classique d’avoir le souffle court et un nœud juste sous le sternum. En réflexologie plantaire, une zone centrale débloque le diaphragme en quelques respirations.',
    steps: [
      {
        stepTitle: 'Mise en jeu : repérer le plexus solaire sous le pied',
        prompt:
          'Sur la planche de la plante du pied, où se trouve la zone réflexe du plexus solaire, idéale pour dénouer la boule au ventre ?',
        caddieHint:
          'Repliez légèrement les orteils vers le bas : un petit creux central très parlant se forme immédiatement sous les coussinets de l’avant-pied.',
        anatomyPrompt: {
          boardId: 'foot-sole',
          instruction: 'Touchez le creux central du plexus solaire sous l’avant-pied',
        },
        options: [
          {
            id: 'ar-16-s1-a',
            label: 'Coussinets terminaux des 2e, 3e et 4e orteils (R-SI)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'ref-pied-sinus',
            feedback:
              'Ces coussinets des petits orteils correspondent aux sinus. Descendez dans le creux souple sous la plante avant.',
          },
          {
            id: 'ar-16-s1-b',
            label: 'Coussinet externe sous la base du petit orteil (R-ÉP)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ref-pied-epaule',
            feedback:
              'Le coussinet externe sous le petit orteil correspond à l’épaule. Le plexus solaire est bien au centre de la largeur du pied.',
          },
          {
            id: 'ar-16-s1-c',
            label: 'Creux central juste sous les coussinets de l’avant-pied (R-PX)',
            isCorrect: true,
            anatomyPointId: 'ref-pied-plexus',
            feedback:
              'Exactement ! Le plexus solaire plantaire (R-PX) est la clé réflexe du diaphragme bloqué, des soupirs répétés et du stress ressenti au ventre.',
          },
          {
            id: 'ar-16-s1-d',
            label: 'Centre de la partie basse du talon (R-SC)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-pied-sciatique',
            feedback:
              'Le talon reflète le bas du dos et le nerf sciatique. Pour libérer la poitrine et la boule au ventre, visez le creux sous l’avant-pied.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : synchroniser la respiration',
        prompt:
          'Pour relâcher efficacement le diaphragme en travaillant cette zone, à quel temps respiratoire appliquez-vous la pression douce ?',
        caddieHint:
          'Laissez le pouce s’enfoncer tranquillement lorsque le corps vide son air et se détend.',
        options: [
          {
            id: 'ar-16-s2-a',
            label: 'Inspirer à fond en appuyant brusquement pour déclencher une crampe.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Appuyer brusquement pendant l’inspiration fige le diaphragme et risque une crampe plantaire. Cherchez l’accord inverse.',
          },
          {
            id: 'ar-16-s2-b',
            label: 'Inspirer tranquillement pouce posé sans appuyer, puis presser doucement le creux à l’expiration (5 à 8 fois).',
            isCorrect: true,
            feedback:
              'Bravo, parfait timing ! Presser sur l’expiration accompagne la détente naturelle du diaphragme ; en 5 à 8 respirations, on sent souvent un grand soupir libérateur arriver.',
          },
          {
            id: 'ar-16-s2-c',
            label: 'Bloquer son souffle pendant une minute en appuyant le talon au sol.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'L’apnée prolongée augmente la sensation d’oppression. Gardez toujours un souffle fluide et continu.',
          },
          {
            id: 'ar-16-s2-d',
            label: 'Tapoter rapidement les deux talons l’un contre l’autre.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Ce geste secoue les talons mais ne détend pas le plexus solaire sous l’avant-pied.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'R-PX · Plexus solaire et diaphragme',
      protocol:
        'Posez la pulpe du pouce dans le creux central juste sous les coussinets de l’avant-pied (qui se marque quand on replie les orteils). Inspirez calmement par le nez sans appuyer, puis exercez une pression douce et enveloppante pendant toute la durée de l’expiration. Répétez 5 à 8 respirations profondes par pied.',
      precaution:
        'Restez toujours dans une sensation agréable et ne forcez jamais au point de provoquer une crampe plantaire.',
      redFlag:
        'Si la sensation d’oppression ou de boule au thorax est intense, nouvelle, irradie vers la mâchoire/le bras ou provoque un essoufflement réel, appelez immédiatement le 15.',
      approaches: ['Réflexologie', 'Gestes doux'],
      anatomyVisual: {
        boardId: 'foot-sole',
        pointIds: ['ref-pied-plexus'],
        gestureTip:
          'Inspirer pouce posé, puis presser doucement à l’expiration dans le creux central sous les coussinets (5 à 8 respirations par pied).',
      },
    },
  },
  {
    id: 'ar-17',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 368,
    topicKey: 'ballonnements-dejeuner-digestion-pied',
    title: 'Ballonnements après un déjeuner provençal',
    categoryLabel: 'Digestion & confort · Plante du pied',
    scenario:
      'Un délicieux aïoli suivi d’un petit morceau de tarte aux figues sous les oliviers… et voilà le ventre qui gonfle un peu pendant la digestion. Une petite séance de réflexologie plantaire dans le transat aide à relancer le confort.',
    steps: [
      {
        stepTitle: 'Mise en jeu : repérer la zone digestive sous le pied',
        prompt:
          'Sur la planche de la plante du pied, où se trouve la zone réflexe correspondant à l’estomac et aux intestins ?',
        caddieHint:
          'Imaginez un ventre rond et souple au milieu de la voûte plantaire, bien entre le creux haut et le talon.',
        anatomyPrompt: {
          boardId: 'foot-sole',
          instruction: 'Touchez la zone réflexe digestive au milieu de la plante',
        },
        options: [
          {
            id: 'ar-17-s1-a',
            label: 'Coussin charnu du gros orteil (R-TÊ)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ref-pied-tete',
            feedback:
              'La pulpe du gros orteil reflète la tête et le cerveau, idéale pour calmer le mental, mais pas pour relancer une digestion un peu lourde.',
          },
          {
            id: 'ar-17-s1-b',
            label: 'Coussinet externe sous la base du petit orteil (R-ÉP)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'ref-pied-epaule',
            feedback:
              'Cette zone externe soutient l’épaule fatiguée après le golf ou le jardin. Pour le ventre et le transit, descendez au milieu de la voûte plantaire.',
          },
          {
            id: 'ar-17-s1-c',
            label: 'Zone souple au milieu de la voûte plantaire (R-DG)',
            isCorrect: true,
            anatomyPointId: 'ref-pied-digestion',
            feedback:
              'Parfait ! La zone centrale souple de la voûte plantaire reflète directement l’estomac et les intestins : idéale en cas de ventre tendu ou de ballonnements légers.',
          },
          {
            id: 'ar-17-s1-d',
            label: 'Centre de la partie basse du talon (R-SC)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-pied-sciatique',
            feedback:
              'Le talon correspond au bassin et au nerf sciatique. Remontez dans la partie souple du milieu du pied pour la digestion.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : le bon sens du massage',
        prompt:
          'Une fois la voûte plantaire bien détendue, quel geste respecte le mieux le trajet naturel du transit ?',
        caddieHint:
          'Comme sur le ventre en massage abdominal, pensez au mouvement circulaire des aiguilles d’une montre.',
        options: [
          {
            id: 'ar-17-s2-a',
            label: 'Balayer en douceur du talon vers les orteils puis dessiner un petit carré dans le sens horaire, 1 à 2 min.',
            isCorrect: true,
            feedback:
              'Bravo ! Le sens horaire suit le cadre naturel du côlon ; accompagné d’une tisane tiède de fenouil ou de verveine et de quelques pas tranquilles, il apaise vite les ballonnements.',
          },
          {
            id: 'ar-17-s2-b',
            label: 'Enfoncer fermement le coude sous la voûte pendant 5 minutes juste après le dessert.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Une pression violente avec le coude déclenche des crampes et peut être inconfortable en pleine digestion. Gardez une main souple et bienveillante.',
          },
          {
            id: 'ar-17-s2-c',
            label: 'Masser vigoureusement dans le sens antihoraire en rentrant fortement le ventre.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le sens inverse et la contraction des abdominaux freinent le confort digestif au lieu de relâcher le ventre.',
          },
          {
            id: 'ar-17-s2-d',
            label: 'Plonger les pieds dans une bassine d’eau glacée pendant 15 minutes après le repas.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Le froid intense contracte les vaisseaux et ralentit la sensation de détente après le déjeuner ; la tiédeur douce convient mieux.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'R-DG · Ballonnements et confort digestif',
      protocol:
        'Attendez 20 à 30 minutes après le repas. Massez la zone souple du milieu de la voûte plantaire en balayant doucement du talon vers les orteils, puis dessinez un petit carré dans le sens des aiguilles d’une montre pendant 1 à 2 minutes par pied. Une marche légère de 10 minutes à l’ombre complète à merveille.',
      precaution:
        'Évitez les massages vigoureux des pieds en cas de phlébite suspectée (jambe rouge, chaude, gonflée) ou de douleur abdominale aiguë inhabituelle.',
      redFlag:
        'Des douleurs abdominales violentes, de la fièvre, des vomissements répétés, du sang dans les selles ou un arrêt prolongé du transit (gaz et selles) imposent une consultation rapide (15 si douleur aiguë).',
      approaches: ['Réflexologie', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'foot-sole',
        pointIds: ['ref-pied-digestion'],
        gestureTip:
          'Balayer du talon vers les orteils puis dessiner un petit carré horaire au milieu de la voûte plantaire, 1 à 2 min par pied.',
      },
    },
  },
  {
    id: 'ar-18',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 388,
    topicKey: 'epaule-golf-ref-pied-vb21',
    title: 'Épaule crispée après un parcours de 18 trous',
    categoryLabel: 'Articulations & golf · Pied & Nuque',
    scenario:
      'Après une belle partie de 18 trous avec un sac un peu chargé, votre épaule droite tire légèrement en fin d’après-midi. Vous couplez la réflexologie indirecte sous le pied à un grand point de relâchement du trapèze.',
    steps: [
      {
        stepTitle: 'Mise en jeu : la zone réflexe de l’épaule sous le pied',
        prompt:
          'Sur la planche de la plante du pied, quel coussinet reflète l’épaule pour la soulager à distance sans la froisser ?',
        caddieHint:
          'Tout comme l’épaule se trouve sur le côté externe du haut du corps, cherchez le coussinet externe juste sous le petit orteil.',
        anatomyPrompt: {
          boardId: 'foot-sole',
          instruction: 'Localisez la zone réflexe de l’épaule côté petit orteil',
        },
        options: [
          {
            id: 'ar-18-s1-a',
            label: 'Coussin charnu du gros orteil (R-TÊ)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ref-pied-tete',
            feedback:
              'Le gros orteil correspond à la tête et au cerveau. Pour l’épaule, déportez-vous complètement sur le bord externe de l’avant-pied.',
          },
          {
            id: 'ar-18-s1-b',
            label: 'Coussinet externe sous la base du petit orteil (R-ÉP)',
            isCorrect: true,
            anatomyPointId: 'ref-pied-epaule',
            feedback:
              'En plein fairway ! Le coussinet externe sous la base du petit orteil (R-ÉP) permet de détendre indirectement l’épaule correspondante (pied droit pour l’épaule droite).',
          },
          {
            id: 'ar-18-s1-c',
            label: 'Zone souple au milieu de la voûte plantaire (R-DG)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'ref-pied-digestion',
            feedback:
              'Le milieu de la voûte plantaire s’adresse à la digestion. Ici, visez le coussinet externe en haut du pied.',
          },
          {
            id: 'ar-18-s1-d',
            label: 'Centre de la partie basse du talon (R-SC)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-pied-sciatique',
            feedback:
              'Le talon cible le bassin et le bas du dos. Pour l’épaule après 18 trous, travaillez le coussinet sous le petit orteil.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : la synergie sur le trapèze',
        prompt:
          'Sur la planche de la nuque et des épaules, quel point complémentaire saisissez-vous doucement à pleine main pour libérer le trapèze crispé ?',
        caddieHint:
          'Posez la main opposée sur le haut de l’épaule : vos doigts tombent naturellement sur le sommet charnu à mi-chemin entre cou et os de l’épaule.',
        anatomyPrompt: {
          boardId: 'head-neck',
          instruction: 'Touchez le point phare au sommet du trapèze',
        },
        options: [
          {
            id: 'ar-18-s2-a',
            label: 'Deux creux sous la base du crâne derrière les oreilles (VB20)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'vb20-fengchi',
            feedback:
              'VB20 est génial contre la raideur de nuque haute et les migraines occipitales. Pour décrisper le haut du trapèze après le golf, descendez sur le muscle d’épaule.',
          },
          {
            id: 'ar-18-s2-b',
            label: 'Bord charnu vertical du muscle de la nuque (V10)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'v10-tianzhu',
            feedback:
              'V10 aide surtout les cervicales fatigantes. Le sommet du muscle de l’épaule correspond à VB21.',
          },
          {
            id: 'ar-18-s2-c',
            label: 'Creux juste sous la vertèbre saillante C7 (VG14)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'vg14-dazhui',
            feedback:
              'VG14 réchauffe la base du cou après un frisson. Visez plutôt le milieu charnu entre le cou et l’épaule.',
          },
          {
            id: 'ar-18-s2-d',
            label: 'Point le plus haut et charnu du trapèze (VB21)',
            isCorrect: true,
            anatomyPointId: 'vb21-jianjing',
            feedback:
              'Superbe duo ! R-ÉP (pied) + VB21 (« Puits de l’épaule ») dénouent en profondeur le muscle crispé par le swing ou le chariot.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Épaule après 18 trous : R-ÉP + VB21',
      protocol:
        'Commencez à distance en massant en cercles doux le coussinet externe sous la base du petit orteil (1 minute côté épaule tendue). Ensuite, saisissez ou crochetez en douceur le sommet du trapèze (VB21) avec la main opposée pendant 1 minute, en laissant tomber le coude et en expirant longuement.',
      precaution:
        'Évitez toute pression en cas de fracture, luxation ou traumatisme récent de l’épaule ou du pied. Attention : VB21 est contre-indiqué pendant la grossesse.',
      redFlag:
        'Consultez rapidement si l’épaule ne peut plus se lever après un geste brusque, s’il y a une douleur brutale dans l’épaule gauche irradiant vers la poitrine (15 : alerte cardiaque), ou une douleur nocturne persistante.',
      approaches: ['Réflexologie', 'Acupression', 'Gestes doux'],
      anatomyVisual: {
        boardId: 'foot-sole',
        pointIds: ['ref-pied-epaule'],
        gestureTip:
          'Masser en cercles doux 1 min sous le petit orteil (côté épaule tendue), puis relâcher VB21 au sommet du trapèze.',
      },
    },
  },
  {
    id: 'ar-19',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 330,
    topicKey: 'brulures-estomac-e44',
    title: 'Brûlures d’estomac après un plat épicé',
    categoryLabel: 'Digestion & chaleur · Dessus du pied',
    scenario:
      'Une tapenade un peu corsée et un plat méditerranéen généreux en ail et piment doux laissent une petite sensation de feu à l’estomac. Un point « rafraîchissant » du dessus du pied calme ce trop-plein de chaleur digestive.',
    steps: [
      {
        stepTitle: 'Mise en jeu : trouver la Cour interne sur le pied',
        prompt:
          'Sur la planche du dessus du pied, quel point du méridien de l’Estomac rafraîchit les brûlures d’estomac occasionnelles ?',
        caddieHint:
          'Repérez le petit creux niché juste à l’avant de la jonction entre le 2e et le 3e orteil.',
        anatomyPrompt: {
          boardId: 'foot-dorsal',
          instruction: 'Sélectionnez le point rafraîchissant entre 2e et 3e orteil',
        },
        options: [
          {
            id: 'ar-19-s1-a',
            label: 'Petit creux juste devant la jonction entre le 2e et le 3e orteil (E44)',
            isCorrect: true,
            anatomyPointId: 'e44-neiting',
            feedback:
              'Bravo ! E44 (Neiting, « Cour interne ») est réputé pour apaiser la chaleur excessive de l’estomac, le reflux occasionnel et même les gencives un peu sensibles.',
          },
          {
            id: 'ar-19-s1-b',
            label: 'Gouttière entre le 1er et le 2e métatarse, 2 doigts au-dessus du pli (F3)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'f3-taichong',
            feedback:
              'F3 agit surtout sur la contrariété et les tensions nerveuses du Foie. Contre le feu gastrique après un repas épicé, avancez vers l’espace entre le 2e et le 3e orteil.',
          },
          {
            id: 'ar-19-s1-c',
            label: 'Creux externe entre le 4e et le 5e métatarse (VB41)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'vb41-zulinqi',
            feedback:
              'VB41 cible les migraines des tempes et la douleur latérale de hanche. Revenez vers le milieu de l’avant-pied.',
          },
          {
            id: 'ar-19-s1-d',
            label: 'Milieu du pli antérieur de la cheville entre les tendons (E41)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'e41-jiexi',
            feedback:
              'E41 soutient les chevilles fatiguées après la marche et une digestion lente, mais c’est E44 en bas qui calme le plus directement la brûlure acide.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : les bons réflexes après le repas',
        prompt:
          'En plus du massage circulaire frais d’E44 (1 minute par pied), quelle habitude post-repas limite le reflux ?',
        caddieHint:
          'La gravité est votre meilleure alliée pour garder le contenu gastrique bien en place.',
        options: [
          {
            id: 'ar-19-s2-a',
            label: 'S’allonger aussitôt à plat sur le canapé pour faire la sieste.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'La position allongée immédiatement après le repas favorise directement la remontée acide dans l’œsophage.',
          },
          {
            id: 'ar-19-s2-b',
            label: 'Finir le repas avec un grand verre de jus de citron pur et un café très serré.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'L’acidité du citron pur et la caféine relâchent le clapet gastrique et entretiennent la brûlure.',
          },
          {
            id: 'ar-19-s2-c',
            label: 'Rester assise bien droite ou marcher doucement 15 min, boire quelques gorgées d’eau tempérée et éviter les vêtements serrés.',
            isCorrect: true,
            feedback:
              'Parfait ! Posture redressée, taille libre et hydratation neutre aident l’estomac à s’apaiser sans médicament sur un épisode isolé.',
          },
          {
            id: 'ar-19-s2-d',
            label: 'Enchaîner des exercices d’abdominaux en comprimant la taille.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La compression abdominale pousse littéralement l’acidité vers le haut.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'E44 (Neiting) · Brûlures d’estomac',
      protocol:
        'Massez en petits cercles doux et réguliers le petit creux devant la jonction entre le 2e et le 3e orteil (E44), pendant 1 minute par pied. Restez droite ou marchez calmement après le repas, buvez de petites gorgées d’eau plate tempérée et surélevez légèrement la tête du lit le soir si besoin.',
      precaution:
        'Ne remplace pas une consultation en cas de reflux récurrent. Évitez d’appuyer sur une zone irritée ou abîmée entre les orteils.',
      redFlag:
        'Si le reflux est fréquent, nocturne, gêne la déglutition, s’accompagne d’amaigrissement ou d’une douleur thoracique constrictive (appeler le 15 en cas de doute cardiaque), consultez un médecin.',
      approaches: ['Acupression', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'foot-dorsal',
        pointIds: ['e44-neiting'],
        gestureTip:
          'Petits cercles doux pendant 1 minute par pied dans le creux devant le pli entre le 2e et le 3e orteil.',
      },
    },
  },
  {
    id: 'ar-20',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 392,
    topicKey: 'migraine-laterale-hanche-vb41',
    title: 'Migraine sur le côté du crâne et tension de hanche',
    categoryLabel: 'Tête & hanches · Dessus du pied',
    scenario:
      'Après une longue balade en pente sur les sentiers caillouteux du Luberon, vous sentez une tension sur le côté externe de la hanche et une petite migraine qui s’installe du côté droit de la tête. En médecine chinoise, un même méridien relie ces deux zones !',
    steps: [
      {
        stepTitle: 'Mise en jeu : repérer le méridien latéral sur le pied',
        prompt:
          'Sur la planche du dessus du pied, quel point du méridien de la Vésicule Biliaire apaise à la fois les migraines des tempes et les tensions latérales de hanche ?',
        caddieHint:
          'Suivez le bord externe du dessus du pied dans la gouttière entre les os du 4e et du 5e orteil, avant la butée.',
        anatomyPrompt: {
          boardId: 'foot-dorsal',
          instruction: 'Touchez le point externe entre le 4e et le 5e métatarse',
        },
        options: [
          {
            id: 'ar-20-s1-a',
            label: 'Arrière de la membrane entre le gros orteil et le 2e orteil (F2)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'f2-xingjian',
            feedback:
              'F2 (Xingjian) calme plutôt les coups de chaud émotionnels et les yeux rouges de fatigue. Pour le côté du crâne et de la hanche, regardez du côté du petit orteil.',
          },
          {
            id: 'ar-20-s1-b',
            label: 'Gouttière entre le 1er et le 2e métatarse (F3)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'f3-taichong',
            feedback:
              'F3 agit à merveille sur le stress global et le Foie, mais le point roi de l’axe latéral (tempes, côtes, hanche) est VB41 sur le côté externe.',
          },
          {
            id: 'ar-20-s1-c',
            label: 'Creux externe entre le 4e et le 5e métatarse avant la butée osseuse (VB41)',
            isCorrect: true,
            anatomyPointId: 'vb41-zulinqi',
            feedback:
              'Très joli coup ! VB41 (Zulinqi, « Près des larmes ») soulage remarquablement les migraines latérales des tempes, la raideur des côtes et les tensions externes de hanche.',
          },
          {
            id: 'ar-20-s1-d',
            label: 'Milieu du pli antérieur de la cheville entre les tendons (E41)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'e41-jiexi',
            feedback:
              'E41 est parfait pour les chevilles fatiguées après la marche, mais ne cible pas le trajet latéral des tempes et des hanches.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : le bon geste et la précaution',
        prompt:
          'Comment stimuler VB41 en respectant ses consignes de sécurité ?',
        caddieHint:
          'Une pression verticale tranquille avec l’index suffit largement ; attention à certaines situations particulières.',
        options: [
          {
            id: 'ar-20-s2-a',
            label: 'Pression douce verticale avec l’index pendant 60 secondes par pied ; éviter en cas de grossesse ou d’entorse récente.',
            isCorrect: true,
            feedback:
              'Exactement ! Une minute verticale tranquille sur chaque pied au repos suffit souvent à alléger le côté de la tête et la hanche, tout en respectant ces deux précautions clés.',
          },
          {
            id: 'ar-20-s2-b',
            label: 'Marcher sur des galets pointus pendant 10 minutes même si le pied est tordu.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'En cas d’entorse ou de sensibilité du bord externe du pied, il faut éviter toute pression mécanique intense.',
          },
          {
            id: 'ar-20-s2-c',
            label: 'Recommander sans réserve ce point pendant la grossesse en appuyant très fort.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'VB41 est à éviter pendant la grossesse (effet mobilisateur descendant). On privilégie toujours la prudence !',
          },
          {
            id: 'ar-20-s2-d',
            label: 'Frotter avec de l’alcool pur pendant 5 minutes pour anesthésier la peau.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’alcool dessèche et irrite inutilement la peau fine du dessus du pied sans effet sur le méridien.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'VB41 (Zulinqi) · Tempes et hanche',
      protocol:
        'Asseyez-vous pied nu posé sur le genou opposé. Glissez l’index entre les tendons du 4e et du 5e métatarse jusqu’au petit creux avant la jonction osseuse (VB41). Maintenez une pression verticale douce et stable pendant 60 secondes par pied en soufflant calmement.',
      precaution:
        'À éviter pendant la grossesse et sur toute entorse récente ou douleur inflammatoire du bord externe du pied.',
      redFlag:
        'Toute migraine brutale inhabituelle, accompagnée de fièvre, de troubles de la vision/parole ou de faiblesse d’un côté impose d’appeler le 15. Une boiterie aiguë de la hanche après chute nécessite une radiographie.',
      approaches: ['Acupression', 'Gestes doux'],
      anatomyVisual: {
        boardId: 'foot-dorsal',
        pointIds: ['vb41-zulinqi'],
        gestureTip:
          'Pression verticale douce de l’index pendant 60 secondes dans le creux entre les 4e et 5e métatarses.',
      },
    },
  },
  {
    id: 'ar-21',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 345,
    topicKey: 'estomac-noue-rt4-mc6',
    title: 'Estomac noué après une contrariété',
    categoryLabel: 'Digestion & émotions · Arche & Paume',
    scenario:
      'Vous sortez d’une discussion un peu tendue et aussitôt l’appétit se ferme : l’estomac semble noué en une petite pelote serrée. Les praticiens associent volontiers un point célèbre du pied à son partenaire du poignet.',
    steps: [
      {
        stepTitle: 'Mise en jeu : trouver le point sur l’arche interne',
        prompt:
          'Sur la face interne du pied, quel point « Grand-père et petit-fils » apaise l’estomac noué, les nausées et l’agitation mentale digestive ?',
        caddieHint:
          'Suivez le rebord interne du pied juste en avant et sous la base du premier os métatarsien.',
        anatomyPrompt: {
          boardId: 'foot-inner',
          instruction: 'Localisez le point digestif sur le bord interne de l’arche',
        },
        options: [
          {
            id: 'ar-21-s1-a',
            label: 'Côté interne de l’arche, en avant et sous la base du 1er métatarsien (Rt4)',
            isCorrect: true,
            anatomyPointId: 'rt4-gongsun',
            feedback:
              'Bravo ! Rt4 (Gongsun) forme un duo historique célèbre avec MC6 : ensemble, ils apaisent l’estomac noué, les nausées et les tensions émotionnelles du ventre.',
          },
          {
            id: 'ar-21-s1-b',
            label: 'Petit creux juste sous la pointe de la malléole interne (R6)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'r6-zhaohai',
            feedback:
              'R6 (Zhaohai) sert surtout à la gorge sèche, à la sécheresse oculaire et aux réveils nocturnes de 3 h. Avancez vers le milieu de l’arche interne.',
          },
          {
            id: 'ar-21-s1-c',
            label: 'Dépression entre la malléole interne et le tendon d’Achille (R3)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'r3-taixi',
            feedback:
              'R3 est le grand point de vitalité et des pieds froids. Ici, on vise l’arche interne pour dénouer l’estomac.',
          },
          {
            id: 'ar-21-s1-d',
            label: 'Face interne de la jambe, 4 doigts au-dessus de la malléole (Rt6)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'rt6-sanyinjiao',
            feedback:
              'Rt6 est précieux pour le sommeil et les jambes lourdes, mais c’est Rt4 sur l’arche du pied qui s’associe classiquement au poignet pour l’estomac noué.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : le partenaire classique au poignet',
        prompt:
          'Pour compléter Rt4 et dénouer rapidement l’estomac, quel point choisissez-vous sur la paume et le poignet interne ?',
        caddieHint:
          'C’est le célèbre point anti-nausée situé à 3 travers de doigts sous le pli du poignet, entre les tendons.',
        anatomyPrompt: {
          boardId: 'hand-palm',
          instruction: 'Associez le point du poignet au point du pied',
        },
        options: [
          {
            id: 'ar-21-s2-a',
            label: 'Tout au centre de la paume sous la pointe du majeur (MC8)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'mc8-laogong',
            feedback:
              'MC8 apaise un coup de chaud émotionnel, mais le partenaire traditionnel exact de Rt4 pour le diaphragme et l’estomac noué est MC6.',
          },
          {
            id: 'ar-21-s2-b',
            label: 'Pli interne du poignet côté pouce, près du pouls (P9)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'p9-taiyuan',
            feedback:
              'P9 accompagne la respiration courte et la toux sèche. Descendez de trois doigts entre les deux tendons centraux.',
          },
          {
            id: 'ar-21-s2-c',
            label: 'Avant-bras interne, 3 doigts sous le pli entre les tendons (MC6)',
            isCorrect: true,
            anatomyPointId: 'mc6-neiguan',
            feedback:
              'Magnifique connaissance ! Le tandem Rt4 (arche du pied) + MC6 (poignet) est l’une des synergies les plus réputées pour libérer l’estomac noué et apaiser le cœur après une contrariété.',
          },
          {
            id: 'ar-21-s2-d',
            label: 'Bord externe du pouce et de sa base osseuse (R-PC)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-paume-colonne',
            feedback:
              'Ce bord osseux concerne la colonne et la nuque. Pour l’estomac, restez bien sur l’avant-bras interne à 3 doigts du pli.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Estomac noué : synergie Rt4 + MC6',
      protocol:
        'Lissez doucement d’avant en arrière le creux interne de l’arche (Rt4, 1 minute par pied). Passez ensuite à MC6 sur l’avant-bras interne (3 doigts sous le pli du poignet, entre les deux tendons) en pressant doucement 1 à 2 minutes par bras avec de longues expirations. Prenez quelques gorgées d’infusion tiède de mélisse ou de camomille.',
      precaution:
        'Évitez toute pression forte sur Rt4 en cas de grossesse ou de varice sensible sur le bord du pied.',
      redFlag:
        'Si un « estomac noué » ressemble à une douleur thoracique ou épigastrique intense, persistante, avec sueurs froides, essoufflement ou irradiation dans le dos/bras, appelez immédiatement le 15.',
      approaches: ['Acupression', 'Gestes doux'],
      anatomyVisual: {
        boardId: 'foot-inner',
        pointIds: ['rt4-gongsun'],
        gestureTip:
          'Lisser doucement d’avant en arrière sur le bord interne de l’arche (1 min/pied), puis compléter par MC6 au poignet.',
      },
    },
  },
  {
    id: 'ar-22',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 318,
    topicKey: 'cephalee-tempes-taiyang',
    title: 'Céphalée des tempes après un soleil éblouissant',
    categoryLabel: 'Tête & yeux · Visage & crâne',
    scenario:
      'Vous avez oublié vos lunettes de soleil pendant quelques trous sur un fairway lumineux : de retour à la maison, vos tempes pulsent doucement et vos yeux semblent éblouis. Place à l’un des gestes les plus apaisants du visage.',
    steps: [
      {
        stepTitle: 'Mise en jeu : repérer le Grand Yang sur la tempe',
        prompt:
          'Sur la planche du visage et du crâne, quel point apaise spécifiquement la céphalée qui serre les tempes et la fatigue oculaire ?',
        caddieHint:
          'Glissez un doigt d’environ un travers vers l’arrière depuis le coin externe du sourcil jusqu’au creux souple.',
        anatomyPrompt: {
          boardId: 'head-face',
          instruction: 'Localisez le creux souple de la tempe',
        },
        options: [
          {
            id: 'ar-22-s1-a',
            label: 'Tout au sommet du crâne, sur la ligne médiane (VG20)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'vg20-baihui',
            feedback:
              'VG20 stimule la clarté mentale et lutte contre le coup de fatigue. Pour la tension qui serre les tempes, descendez sur le côté externe de l’arcade.',
          },
          {
            id: 'ar-22-s1-b',
            label: 'Petit sillon contre l’aile externe de la narine (GI20)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'gi20-yingxiang',
            feedback:
              'GI20 dégage les narines bouchées. Ici, remontez à hauteur des sourcils dans le creux externe.',
          },
          {
            id: 'ar-22-s1-c',
            label: 'Pommette, à la verticale sous la pupille et hauteur du nez (E3)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'e3-juliao',
            feedback:
              'E3 soulage les sinus maxillaires lourds et draine les joues. Pour les tempes qui serrent, visez plus haut et plus à l’extérieur.',
          },
          {
            id: 'ar-22-s1-d',
            label: 'Petit creux souple de la tempe derrière le sourcil (EX-HN5)',
            isCorrect: true,
            anatomyPointId: 'taiyang',
            feedback:
              'Exactement ! Taiyang (« Grand Yang ») est un réflexe instinctif et souverain pour relâcher les céphalées de tension des tempes et les yeux éblouis.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : réussir le geste circulaire',
        prompt:
          'Avec quelle intensité et quel mouvement massez-vous les deux tempes simultanément ?',
        caddieHint:
          'La peau des tempes est fine et délicate : imaginez caresser deux nuages au ralenti vers l’arrière.',
        options: [
          {
            id: 'ar-22-s2-a',
            label: 'Dessiner des cercles lents et très doux vers l’arrière avec les majeurs, des deux côtés, pendant 1 minute.',
            isCorrect: true,
            feedback:
              'Délicieux soulagement ! Associé à la pénombre calme et un verre d’eau fraîche, ce mouvement lent détend très vite les tempes et la fatigue oculaire.',
          },
          {
            id: 'ar-22-s2-b',
            label: 'Presser violemment avec les phalanges serrées en grinçant des dents.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Les tempes sont une zone fine et sensible : appuyer trop fort amplifie la pulsation douloureuse.',
          },
          {
            id: 'ar-22-s2-c',
            label: 'Appliquer quelques gouttes d’huile essentielle d’agrumes pure juste au coin de l’œil.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Jamais d’huile essentielle près des yeux — et les agrumes sont en plus photosensibilisants au soleil !',
          },
          {
            id: 'ar-22-s2-d',
            label: 'Frictionner d’avant en arrière très rapidement en gardant les yeux grands ouverts face à la fenêtre.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La lumière vive et la vitesse entretiennent l’irritation visuelle. Fermez les paupières à l’ombre !',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Taiyang (EX-HN5) · Céphalée des tempes',
      protocol:
        'Installez-vous dans une pièce fraîche et tamisée, paupières fermées. Posez la pulpe des deux majeurs dans les petits creux des tempes (Taiyang) et dessinez des cercles lents, très doux, vers l’arrière pendant 1 minute. Buvez un grand verre d’eau fraîche pour compenser le soleil.',
      precaution:
        'Ne jamais appliquer d’huile essentielle irritante ou photosensibilisante près des tempes ou des yeux. Portez toujours lunettes et casquette sur le parcours.',
      redFlag:
        'Toute céphalée brutale « en coup de tonnerre » impose un appel immédiat au 15. Après 50 ans, une douleur nouvelle des tempes avec cuir chevelu très sensible ou trouble visuel demande un avis médical rapide.',
      approaches: ['Acupression', 'Gestes doux'],
      anatomyVisual: {
        boardId: 'head-face',
        pointIds: ['taiyang'],
        gestureTip:
          'Cercles lents et très doux vers l’arrière avec la pulpe des majeurs, yeux fermés à l’ombre, 1 minute.',
      },
    },
  },
  {
    id: 'ar-23',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 378,
    topicKey: 'machoire-serree-e6',
    title: 'Mâchoire serrée au réveil (bruxisme)',
    categoryLabel: 'Visage & détente · Visage & crâne',
    scenario:
      'Après une nuit un peu tendue, vous sentez au réveil les joues lourdes et la mâchoire légèrement fatiguée : sans le savoir, vous avez serré les dents en dormant. Un point charnu devant l’angle de la mâchoire libère ce muscle puissant.',
    steps: [
      {
        stepTitle: 'Mise en jeu : sentir le muscle de la mâchoire',
        prompt:
          'Sur la planche du visage et du crâne, quel point repose directement sur la bosse du masséter (muscle de la mastication) ?',
        caddieHint:
          'Serrez légèrement les dents une seconde : la petite bosse musclée qui gonfle devant et au-dessus de l’angle de la mâchoire vous montre le point exact.',
        anatomyPrompt: {
          boardId: 'head-face',
          instruction: 'Localisez le point sur l’angle charnu de la mâchoire',
        },
        options: [
          {
            id: 'ar-23-s1-a',
            label: 'Tout au sommet du crâne, sur la ligne médiane (VG20)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'vg20-baihui',
            feedback:
              'VG20 stimule l’éveil et recentre l’esprit, mais ne relâche pas directement le muscle masséter de la mâchoire.',
          },
          {
            id: 'ar-23-s1-b',
            label: 'Au centre entre les deux sourcils (EX-HN3)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'yintang',
            feedback:
              'Yintang apaise le mental agité et le front tendu, ce qui est un bon complément le soir, mais la mâchoire serrée se détend directement sur E6.',
          },
          {
            id: 'ar-23-s1-c',
            label: 'Petit sillon contre l’aile externe de la narine (GI20)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'gi20-yingxiang',
            feedback:
              'GI20 vise le nez bouché. Descendez vers l’angle inférieur de la joue pour trouver E6.',
          },
          {
            id: 'ar-23-s1-d',
            label: 'Bosse musculaire de la mâchoire devant son angle inférieur (E6)',
            isCorrect: true,
            anatomyPointId: 'e6-jiache',
            feedback:
              'Bravo ! E6 (Jiache, « Os du chariot ») agit au cœur même du masséter pour fondre les tensions du bruxisme et les petits maux de tête associés.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : la posture de la bouche',
        prompt:
          'Pour que le massage d’E6 soit vraiment efficace et relaxant, comment positionnez-vous votre mâchoire ?',
        caddieHint:
          'Il est impossible de détendre un muscle qu’on maintient contracté : laissez l’espace s’ouvrir entre les dents.',
        options: [
          {
            id: 'ar-23-s2-a',
            label: 'Garder les dents serrées très fort pendant 2 minutes pour faire saillir le muscle.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Serrer les dents entretient exactement le spasme du bruxisme. On ne serre qu’une seconde pour repérer le point, puis on relâche complètement.',
          },
          {
            id: 'ar-23-s2-b',
            label: 'Relâcher la mâchoire bouche légèrement entrouverte et masser en cercles lents, 1 minute.',
            isCorrect: true,
            feedback:
              'Parfait ! Bouche entrouverte, langue posée en douceur derrière les dents du haut et cercles tièdes des majeurs sur E6 : le relâchement se sent dès les premières secondes.',
          },
          {
            id: 'ar-23-s2-c',
            label: 'Mâcher un chewing-gum ferme pendant le massage pour réveiller la joue.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Le chewing-gum fait travailler encore plus les masséters et accentue la fatigue matinale de la mâchoire.',
          },
          {
            id: 'ar-23-s2-d',
            label: 'Ouvrir grand la bouche au maximum jusqu’à forcer sur l’articulation.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Forcer une ouverture maximale peut irriter l’articulation temporo-mandibulaire (ATM). Une légère ouverture sans effort est idéale.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'E6 (Jiache) · Mâchoire serrée & bruxisme',
      protocol:
        'Repérez E6 en serrant les dents une seconde : le muscle se bombe juste devant et au-dessus de l’angle de la mâchoire. Relâchez aussitôt bouche légèrement entrouverte, langue au palais. Massez les deux côtés simultanément en cercles lents et tièdes avec la pulpe des doigts pendant 1 minute, matin et soir.',
      precaution:
        'Évitez les appuis profonds sur une dent très douloureuse ou une joue enflée. En journée, pensez au petit rappel : « lèvres fermées, dents écartées ».',
      redFlag:
        'Consultez un dentiste en cas de craquements douloureux, de blocage de la mâchoire, d’usure dentaire ou de douleurs persistantes. Une douleur soudaine à la mâchoire accompagnée de gêne thoracique impose le 15.',
      approaches: ['Acupression', 'Gestes doux'],
      anatomyVisual: {
        boardId: 'head-face',
        pointIds: ['e6-jiache'],
        gestureTip:
          'Mâchoire relâchée bouche entrouverte, masser en cercles lents et doux la bosse du masséter pendant 1 minute.',
      },
    },
  },
  {
    id: 'ar-24',
    courseId: 'acupression-reflexo',
    par: 4,
    distanceMeters: 382,
    topicKey: 'lombaires-jardin-ear-lombaires',
    title: 'Bas du dos fatigué après une session de jardinage',
    categoryLabel: 'Dos & lombaires · Oreille',
    scenario:
      'Vous avez repiqué quelques plants de tomates et de basilic en vous penchant un peu longtemps. Le bas du dos tire gentiment : la carte du « fœtus inversé » sur votre oreille offre un massage réflexe tout doux assise sur la terrasse.',
    steps: [
      {
        stepTitle: 'Mise en jeu : lire le dos sur le pavillon de l’oreille',
        prompt:
          'Sur la planche de l’oreille, quelle zone correspond aux lombaires et au milieu du dos (dans le « fœtus inversé », la tête est en bas dans le lobe et le dos longe la crête interne) ?',
        caddieHint:
          'Puisque la tête est tout en bas (lobe), les lombaires se trouvent logiquement sur le haut de la crête courbe interne (l’anthélix).',
        anatomyPrompt: {
          boardId: 'ear',
          instruction: 'Localisez la zone des lombaires sur le haut de la crête courbe',
        },
        options: [
          {
            id: 'ar-24-s1-a',
            label: 'Coin supérieur interne de la fossette triangulaire (OR-1)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ear-shenmen',
            feedback:
              'Shenmen calme le stress et le trac. Juste à côté, sur le haut de la crête ferme (anthélix), se trouve la colonne lombaire.',
          },
          {
            id: 'ar-24-s1-b',
            label: 'Haut de la crête courbe interne de l’oreille, l’anthélix (OR-2)',
            isCorrect: true,
            anatomyPointId: 'ear-lombaires',
            feedback:
              'Bravo ! Dans la cartographie du fœtus inversé, le haut de l’anthélix correspond au bas et au milieu du dos : un précieux soutien réflexe après le jardinage.',
          },
          {
            id: 'ar-24-s1-c',
            label: 'Petit rebord cartilagineux devant le conduit auditif (OR-TR)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'ear-tragus',
            feedback:
              'Le tragus aide surtout à équilibrer les tensions nerveuses et les petites fringales de stress, pas les lombaires.',
          },
          {
            id: 'ar-24-s1-d',
            label: 'Centre souple et charnu du lobe de l’oreille (OR-LB)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ear-lobe-tete',
            feedback:
              'Dans le « fœtus inversé », le lobe correspond à la tête, aux yeux et à la mâchoire : le bas du dos se trouve tout en haut de la crête.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : le geste le long de l’anthélix',
        prompt:
          'Comment masser cette crête courbe ferme pour soulager agréablement les lombaires et les dorsales ?',
        caddieHint:
          'Un glissement continu de haut en bas avec pouce et index respecte parfaitement la ligne vertébrale de l’oreille.',
        options: [
          {
            id: 'ar-24-s2-a',
            label: 'Pincer avec un ongle pointu jusqu’à faire rougir le cartilage.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'On ne pince jamais avec les ongles : le cartilage de l’oreille s’irrite vite et risque de s’infecter.',
          },
          {
            id: 'ar-24-s2-b',
            label: 'Enfoncer un coton-tige profondément dans le conduit auditif.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Dangereux pour le tympan ! Tous les gestes d’auriculothérapie restent uniquement sur le pavillon externe.',
          },
          {
            id: 'ar-24-s2-c',
            label: 'Glisser lentement pouce et index le long de la crête ferme de haut en bas pendant 1 minute.',
            isCorrect: true,
            feedback:
              'Magnifique geste ! Ce lissage doux réchauffe toute la crête dorsale et lombaire ; complétez au jardin par un petit coussin de genoux et en pliant bien les jambes.',
          },
          {
            id: 'ar-24-s2-d',
            label: 'Tirer brusquement le haut du pavillon vers le ciel à plusieurs reprises.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Les tractions brusques peuvent gêner l’articulation de l’oreille sans détendre précisément la zone des lombaires.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'OR-2 · Lombaires et dos après le jardin',
      protocol:
        'Mains propres et tièdes, encadrez la crête courbe interne (l’anthélix, en haut à l’intérieur du pavillon) entre le pouce derrière et l’index devant. Glissez lentement de haut en bas pendant 1 minute par oreille en insistant sur les petits points un peu plus sensibles, puis étirez doucement le bas du dos debout.',
      precaution:
        'Ne jamais utiliser d’objet pointu ni approcher du conduit auditif. Arrêtez si le cartilage est irrité ou percé récemment.',
      redFlag:
        'Consultez rapidement si la lombalgie s’accompagne de fièvre, descend dans la jambe avec perte de force/engourdissement, ou entraîne une difficulté à uriner ou une perte de sensibilité du périnée (15 en urgence).',
      approaches: ['Réflexologie', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'ear',
        pointIds: ['ear-lombaires'],
        gestureTip:
          'Glisser doucement pouce et index de haut en bas sur la crête interne (anthélix), 1 min par oreille.',
      },
    },
  },

  // =========================================================================
  // PAR 5 (8 cas : ar-25 à ar-32) — 3 étapes (synergies + sécurité)
  // =========================================================================
  {
    id: 'ar-25',
    courseId: 'acupression-reflexo',
    par: 5,
    distanceMeters: 465,
    topicKey: 'sommeil-jambes-lourdes-rt6-c7',
    title: 'Sommeil fragile et jambes lourdes en été',
    categoryLabel: 'Sommeil & circulation · Jambe & Poignet',
    scenario:
      'Quand la chaleur d’août tarde à redescendre dans la maison, vos chevilles sont légèrement lourdes le soir et votre sommeil devient léger. Un duo classique de fin de journée unit un point précieux au-dessus de la cheville et le point du calme au poignet.',
    steps: [
      {
        stepTitle: 'Mise en jeu : le croisement des 3 Yin sur la jambe',
        prompt:
          'Sur la face interne du pied et du bas de jambe, quel grand point soutient à la fois les jambes lourdes, le confort digestif, l’équilibre féminin et le sommeil ?',
        caddieHint:
          'Mesurez 4 travers de doigts au-dessus de la bosse de la malléole interne, juste derrière le bord osseux du tibia.',
        anatomyPrompt: {
          boardId: 'foot-inner',
          instruction: 'Touchez le point situé à 4 doigts au-dessus de la malléole',
        },
        options: [
          {
            id: 'ar-25-s1-a',
            label: 'Creux juste en arrière de la bosse du gros orteil (Rt3)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'rt3-taibai',
            feedback:
              'Rt3 agit sur la fatigue digestive et les ballonnements doux. Remontez nettement au-dessus de la cheville pour trouver Rt6.',
          },
          {
            id: 'ar-25-s1-b',
            label: 'Courbe osseuse interne le long de l’arche (R-AC)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'ref-arche-colonne',
            feedback:
              'L’arche interne reflète la colonne vertébrale. Pour les jambes lourdes et le sommeil d’été, montez sur le tibia.',
          },
          {
            id: 'ar-25-s1-c',
            label: 'Face interne de la jambe, 4 doigts au-dessus de la malléole interne (Rt6)',
            isCorrect: true,
            anatomyPointId: 'rt6-sanyinjiao',
            feedback:
              'Superbe départ ! Rt6 (Sanyinjiao, « Croisement des 3 Yin ») est le point phare du sommeil, des jambes lourdes et de l’équilibre féminin.',
          },
          {
            id: 'ar-25-s1-d',
            label: 'Dépression entre la malléole interne et le tendon d’Achille (R3)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'r3-taixi',
            feedback:
              'R3 réchauffe surtout les pieds froids en hiver. En été avec les jambes lourdes, Rt6 plus haut sur la jambe est bien mieux ciblé.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : associer le point du calme au poignet',
        prompt:
          'Une fois allongée jambes légèrement surélevées, quel point du poignet interne ajoutez-vous pour inviter un sommeil profond ?',
        caddieHint:
          'Cherchez le petit creux du pli interne du poignet, côté petit doigt.',
        anatomyPrompt: {
          boardId: 'hand-palm',
          instruction: 'Associez le point du sommeil sur la paume interne',
        },
        options: [
          {
            id: 'ar-25-s2-a',
            label: 'Pli interne du poignet côté petit doigt (C7)',
            isCorrect: true,
            anatomyPointId: 'c7-shenmen',
            feedback:
              'Duo gagnant ! Rt6 (relâcher les jambes et ancrer) + C7 (calmer le mental au pli du poignet) forment un merveilleux rituel pour les soirs d’été.',
          },
          {
            id: 'ar-25-s2-b',
            label: 'Pli interne du poignet côté pouce près du pouls (P9)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'p9-taiyuan',
            feedback:
              'P9 vise la respiration courte et la toux sèche. Traversez le pli du poignet vers l’auriculaire.',
          },
          {
            id: 'ar-25-s2-c',
            label: 'Tout au centre de la paume sous la pointe du majeur (MC8)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'mc8-laogong',
            feedback:
              'MC8 aide très bien en cas de stress brutal dans la journée, mais C7 est le spécialiste du coucher paisible.',
          },
          {
            id: 'ar-25-s2-d',
            label: 'Bord externe du pouce le long de sa base (R-PC)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-paume-colonne',
            feedback:
              'Ce bord osseux reflète la colonne vertébrale. Pour l’endormissement, choisissez C7.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : les contre-indications absolues de Rt6',
        prompt:
          'Avant de partager ou de pratiquer Rt6 autour de vous, quelles sont les deux grandes situations où ce point est formellement à éviter ?',
        caddieHint:
          'Pensez à la future maman… et à un mollet rouge, chaud et gonflé qui doit toujours voir un médecin !',
        options: [
          {
            id: 'ar-25-s3-a',
            label: 'En cas de pieds légèrement tièdes après une balade.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Des pieds tièdes après une marche sont tout à fait normaux ; ce n’est absolument pas une contre-indication.',
          },
          {
            id: 'ar-25-s3-b',
            label: 'Si l’on a plus de 50 ans ou si l’on joue au golf le matin.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Au contraire, Rt6 convient très bien après 50 ans pour la légèreté des jambes et le repos nocturne.',
          },
          {
            id: 'ar-25-s3-c',
            label: 'Après avoir bu un grand verre d’eau fraîche.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'L’hydratation fraîche est même une excellente alliée des jambes légères en été.',
          },
          {
            id: 'ar-25-s3-d',
            label: 'Pendant la grossesse et sur une jambe suspecte de phlébite (rouge, chaude, gonflée ou douloureuse d’un seul côté).',
            isCorrect: true,
            feedback:
              'Parfait ! Rt6 est strictement contre-indiqué chez la femme enceinte (risque de stimuler les contractions) et tout massage de jambe est interdit en cas de doute de phlébite.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Sommeil & jambes lourdes : Rt6 + C7',
      protocol:
        'Terminez votre douche par un jet d’eau fraîche remontant des chevilles vers les genoux. Puis, jambes légèrement surélevées sur un coussin, massez Rt6 (4 doigts au-dessus de la malléole interne, derrière le tibia) en cercles tièdes 1 à 2 min par jambe. Au lit, terminez par C7 au pli interne du poignet (2 min en allongeant l’expiration).',
      precaution:
        'Rt6 est STRICTEMENT contre-indiqué pendant la grossesse. Ne massez jamais une jambe porteuse d’un gonflement inhabituel, de chaleur ou d’une varice très enflammée.',
      redFlag:
        'Un mollet brusquement gonflé, rouge, chaud ou douloureux (surtout d’un seul côté) fait suspecter une phlébite : consultation urgente sans masser ! En cas d’essoufflement soudain ou douleur thoracique associée, appelez immédiatement le 15.',
      approaches: ['Acupression', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'foot-inner',
        pointIds: ['rt6-sanyinjiao'],
        gestureTip:
          'Pression circulaire tiède et enveloppante 4 doigts au-dessus de la malléole interne (1 à 2 min/jambe), suivie de C7 au lit.',
      },
    },
  },
  {
    id: 'ar-26',
    courseId: 'acupression-reflexo',
    par: 5,
    distanceMeters: 490,
    topicKey: 'sciatique-legere-talon-arche',
    title: 'Sciatique légère et tiraillement lombaire',
    categoryLabel: 'Dos & sciatique · Plante & Arche',
    scenario:
      'Après avoir déplacé un pot en terre cuite un peu lourd sur la terrasse, un tiraillement doux se fait sentir dans la fesse et le bas du dos, sans perte de force. Vous adoptez une approche réflexe douce sous le pied avant de surveiller attentivement votre dos.',
    steps: [
      {
        stepTitle: 'Mise en jeu : la zone du bassin sous le pied',
        prompt:
          'Sur la planche de la plante du pied, où se trouve la zone réflexe du bas du dos et du nerf sciatique ?',
        caddieHint:
          'Dans l’anatomie du pied, tout en bas — le talon — correspond au bassin et au bas de la colonne.',
        anatomyPrompt: {
          boardId: 'foot-sole',
          instruction: 'Touchez la zone réflexe lombaire et sciatique au talon',
        },
        options: [
          {
            id: 'ar-26-s1-a',
            label: 'Coussin charnu du gros orteil (R-TÊ)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ref-pied-tete',
            feedback:
              'Le gros orteil reflète la tête. Pour le bassin et le nerf sciatique, descendez tout à l’opposé, au centre du talon.',
          },
          {
            id: 'ar-26-s1-b',
            label: 'Coussinet externe sous la base du petit orteil (R-ÉP)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'ref-pied-epaule',
            feedback:
              'Le bord externe sous le petit orteil correspond à l’épaule. Le nerf sciatique se projette en bas, au talon.',
          },
          {
            id: 'ar-26-s1-c',
            label: 'Zone souple au milieu de la voûte plantaire (R-DG)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-pied-digestion',
            feedback:
              'Le milieu souple de la voûte plantaire concerne l’estomac et les intestins. Descendez encore jusqu’au talon.',
          },
          {
            id: 'ar-26-s1-d',
            label: 'Centre de la partie basse du talon (R-SC)',
            isCorrect: true,
            anatomyPointId: 'ref-pied-sciatique',
            feedback:
              'Bravo ! Le centre du talon (R-SC) aide à relâcher les lourdeurs lombaires et les tiraillements fessiers bénins à distance.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : assouplir toute la colonne réflexe',
        prompt:
          'Sur la face interne du pied, quelle zone réflexe longez-vous ensuite en « pas de chenille » pour détendre l’ensemble de la colonne ?',
        caddieHint:
          'La ligne osseuse courbe de l’arche interne dessine de façon saisissante les courbures de notre dos !',
        anatomyPrompt: {
          boardId: 'foot-inner',
          instruction: 'Suivez la courbe osseuse interne de l’arche du pied',
        },
        options: [
          {
            id: 'ar-26-s2-a',
            label: 'Creux juste en arrière de la bosse du gros orteil (Rt3)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'rt3-taibai',
            feedback:
              'Rt3 vise surtout la fatigue digestive. Ici, parcourez toute la courbe osseuse centrale de l’arche interne.',
          },
          {
            id: 'ar-26-s2-b',
            label: 'Toute la courbe osseuse interne de l’arche du pied (R-AC)',
            isCorrect: true,
            anatomyPointId: 'ref-arche-colonne',
            feedback:
              'Parfait ! Remonter en petits « pas de chenille » du talon (lombaires/sacrum) vers le gros orteil (cervicales) complète superbement le travail du talon.',
          },
          {
            id: 'ar-26-s2-c',
            label: 'Dépression entre la malléole interne et le tendon d’Achille (R3)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'r3-taixi',
            feedback:
              'R3 est un très bon point de soutien de fond hivernal, mais la zone réflexe mécanique de la colonne vertébrale longe bien le bord osseux de l’arche.',
          },
          {
            id: 'ar-26-s2-d',
            label: 'Face interne de la jambe, 4 doigts au-dessus de la malléole (Rt6)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'rt6-sanyinjiao',
            feedback:
              'Rt6 agit sur le sommeil et les jambes lourdes, pas sur le trajet réflexe vertébral de l’arche.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : savoir reconnaître les drapeaux rouges',
        prompt:
          'Dans quelle situation devez-vous cesser l’automassage et consulter rapidement un médecin (ou appeler le 15) ?',
        caddieHint:
          'Tout signe neurologique sévère ou fièvre associée au mal de dos dépasse toujours le cadre du bien-être maison.',
        options: [
          {
            id: 'ar-26-s3-a',
            label: 'Si la sensation de détente arrive après deux minutes de massage doux.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Une amélioration douce est au contraire très rassurante et signe une simple tension musculaire.',
          },
          {
            id: 'ar-26-s3-b',
            label: 'Perte de force/déficit moteur de la jambe, trouble pour uriner, perte de sensibilité entre les jambes ou fièvre associée.',
            isCorrect: true,
            feedback:
              'Bravo pour cette vigilance exemplaire ! Ce sont des urgences médicales absolues (sciatique paralysante, syndrome de la queue de cheval ou infection) nécessitant une évaluation immédiate.',
          },
          {
            id: 'ar-26-s3-c',
            label: 'Si un petit coussin placé sous les genoux améliore le confort sur le dos.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Décharger les lombaires avec un coussin sous les genoux est un geste simple et bénéfique pour le confort.',
          },
          {
            id: 'ar-26-s3-d',
            label: 'Si vous avez simplement besoin de marcher 5 minutes tranquillement pour éviter de rester figée.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Le mouvement doux toléré est même recommandé plutôt que le repos strict prolongé au lit.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Tiraillement lombaire / sciatique légère',
      protocol:
        'Appuyez en douceur avec la phalange pliée ou faites rouler une balle souple sous le centre du talon (R-SC, 1 minute par pied). Complétez sur la face interne du pied en remontant en « pas de chenille » le long de la courbe osseuse de l’arche (R-AC, 5 passages lents). Privilégiez la chaleur douce sur le bas du dos et une marche légère sans porter de charge.',
      precaution:
        'Évitez la pression sous le talon en cas d’épine calcanéenne très douloureuse ou de blessure plantaire. Ne portez plus de pots lourds sans aide ni chariot.',
      redFlag:
        'URGENCE MÉDICALE (15 ou urgences) si la sciatique s’accompagne de faiblesse/pied qui « tombe », de difficultés à uriner ou d’incontinence, d’engourdissement de la zone entre les jambes, de fièvre ou d’une douleur insupportable ne cédant pas au repos.',
      approaches: ['Réflexologie', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'foot-sole',
        pointIds: ['ref-pied-sciatique'],
        gestureTip:
          'Pression douce au centre du talon (1 min/pied) avec balle souple ou phalange pliée, puis « pas de chenille » sur l’arche interne.',
      },
    },
  },
  {
    id: 'ar-27',
    courseId: 'acupression-reflexo',
    par: 5,
    distanceMeters: 512,
    topicKey: 'trapezes-desherbage-vb21-ig3',
    title: 'Trapèzes de pierre après un désherbage prolongé',
    categoryLabel: 'Nuque & épaules · Trapèze & Main',
    scenario:
      'Vous avez désherbé toute la bordure des iris pendant presque deux heures, les épaules remontées sans y penser. Ce soir, vos trapèzes sont aussi durs que les pierres du muret ! Vous combinez le point direct de l’épaule et son relais à distance sur la main.',
    steps: [
      {
        stepTitle: 'Mise en jeu : relâcher le Puits de l’épaule',
        prompt:
          'Sur la planche de la nuque et des épaules, quel point se situe au sommet charnu du trapèze, exactement à mi-chemin entre le cou et l’os de l’épaule ?',
        caddieHint:
          'Laissez tomber votre bras le long du corps et posez la main opposée sur l’épaule : la pulpe de vos doigts y tombe directement.',
        anatomyPrompt: {
          boardId: 'head-neck',
          instruction: 'Localisez le point phare au sommet du trapèze',
        },
        options: [
          {
            id: 'ar-27-s1-a',
            label: 'Point le plus haut et charnu du trapèze (VB21)',
            isCorrect: true,
            anatomyPointId: 'vb21-jianjing',
            feedback:
              'Bravo ! VB21 (Jianjing, « Puits de l’épaule ») fait fondre la tension accumulée dans les trapèzes après le jardinage ou le port d’un sac.',
          },
          {
            id: 'ar-27-s1-b',
            label: 'Deux creux sous la base du crâne derrière les oreilles (VB20)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'vb20-fengchi',
            feedback:
              'VB20 soulage la base du crâne et les migraines occipitales. Descendez sur le muscle bombé du haut de l’épaule.',
          },
          {
            id: 'ar-27-s1-c',
            label: 'Bord charnu vertical du muscle central de la nuque (V10)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'v10-tianzhu',
            feedback:
              'V10 cible plutôt les cervicales hautes. Pour des « trapèzes de pierre », décalez-vous sur le sommet de l’épaule.',
          },
          {
            id: 'ar-27-s1-d',
            label: 'Creux sous la vertèbre saillante C7 à la base du cou (VG14)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'vg14-dazhui',
            feedback:
              'VG14 aide à réchauffer le haut du dos après un frisson. Visez plutôt le milieu du muscle trapèze sur le côté.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : prolonger la détente par la main',
        prompt:
          'Sur la planche du dos de la main droite, quel point prolonge à distance le relâchement de la nuque, de l’omoplate et du haut du dos ?',
        caddieHint:
          'Cherchez le bord externe de la main, tout près de l’articulation de la base du petit doigt.',
        anatomyPrompt: {
          boardId: 'hand-dorsal',
          instruction: 'Associez le point dorsal de la main côté auriculaire',
        },
        options: [
          {
            id: 'ar-27-s2-a',
            label: 'Creux charnu entre le pouce et l’index (GI4)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'gi4-hegu',
            feedback:
              'GI4 est le grand point de la tête et du visage. Pour l’omoplate et le haut du dos, traversez vers le bord externe de la main.',
          },
          {
            id: 'ar-27-s2-b',
            label: 'Creux à la base du pouce, tabatière anatomique (GI5)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'gi5-yangxi',
            feedback:
              'GI5 concerne le poignet et le pouce fatigués par le sécateur, pas la détente des trapèzes.',
          },
          {
            id: 'ar-27-s2-c',
            label: 'Coin externe de la base de l’ongle de l’index (GI1)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'gi1-shangyang',
            feedback:
              'GI1 sert pour les gorges irritées débutantes. C’est IG3 qui agit sur l’axe dorsal et cervical.',
          },
          {
            id: 'ar-27-s2-d',
            label: 'Bord externe de la main, derrière la base du petit doigt (IG3)',
            isCorrect: true,
            anatomyPointId: 'ig3-houxi',
            feedback:
              'Magnifique synergie ! VB21 (direct sur le trapèze) + IG3 (à distance sur la main) forment un duo très efficace pour déverrouiller le haut du dos.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : posture au jardin et sécurité',
        prompt:
          'Quelle règle d’or de sécurité et de prévention devez-vous absolument retenir à propos de VB21 et du désherbage ?',
        caddieHint:
          'VB21 a un effet stimulant descendant : pensez à la future maman, et au rythme des pauses au jardin.',
        options: [
          {
            id: 'ar-27-s3-a',
            label: 'Désherber 3 heures sans pause pour en finir plus vite avant la chaleur.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Rester penchée longtemps sans pause fige les trapèzes et les lombaires. Mieux vaut des sessions courtes entrecoupées d’étirements.',
          },
          {
            id: 'ar-27-s3-b',
            label: 'VB21 est idéal à presser très fort chez la femme enceinte pour détendre son dos.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Attention, grande erreur ! VB21 est formellement contre-indiqué pendant la grossesse en raison de son effet descendant sur l’utérus.',
          },
          {
            id: 'ar-27-s3-c',
            label: 'VB21 est contre-indiqué pendant la grossesse ; au jardin, alterner les tâches toutes les 20 min et rouler doucement les épaules vers l’arrière.',
            isCorrect: true,
            feedback:
              'Parfait, cinq étoiles ! Pauses régulières, petits enroulements d’épaules et respect strict de la contre-indication grossesse assurent des séances de jardinage sereines.',
          },
          {
            id: 'ar-27-s3-d',
            label: 'Se faire appuyer sur le haut du dos par tout le poids du corps d’un proche.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Une pression excessive risque de blesser les muscles ou les cervicales. La détente passe toujours par la progressivité.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Trapèzes tendus : VB21 + IG3',
      protocol:
        'Saisissez doucement ou crochetez le sommet du trapèze (VB21) avec la main opposée et maintenez 1 minute par côté en expirant longuement (comme pour faire descendre les épaules vers le sol). Complétez avec des petits cercles sur IG3 (bord externe de la main, 1 min/main) et une bouillotte tiède. Au jardin, changez de position toutes les 20 minutes.',
      precaution:
        'VB21 est contre-indiqué pendant la grossesse (effet stimulant descendant). Arrêtez si une douleur électrique file dans le bras.',
      redFlag:
        'Une douleur brusque de l’épaule/trapèze gauche avec malaise, oppression ou sueurs impose d’appeler immédiatement le 15. Consultez également en cas de fourmillements persistants ou de perte de force dans la main.',
      approaches: ['Acupression', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'head-neck',
        pointIds: ['vb21-jianjing'],
        gestureTip:
          'Crocheter doucement le haut du trapèze à pleine main en expirant longuement, 1 min par côté (éviter si grossesse).',
      },
    },
  },
  {
    id: 'ar-28',
    courseId: 'acupression-reflexo',
    par: 5,
    distanceMeters: 452,
    topicKey: 'surcharge-mentale-yintang-r1',
    title: 'Surcharge mentale et réveils nocturnes répétés',
    categoryLabel: 'Sommeil & mental · Visage & Pied',
    scenario:
      'Ces derniers jours, la tête ne s’arrête jamais vraiment : beaucoup d’organisation familiale, des réveils vers 2 h ou 3 h du matin et le sentiment de ne pas être reposée au chant des cigales. Un grand axe « haut-bas » ramène l’apaisement.',
    steps: [
      {
        stepTitle: 'Mise en jeu : apaiser le Troisième œil sur le visage',
        prompt:
          'Sur la planche du visage et du crâne, quel point calme immédiatement les ruminations mentales et la tension du front ?',
        caddieHint:
          'Posez simplement la pulpe du majeur exactement entre les deux sourcils, sur la petite zone lisse au-dessus du nez.',
        anatomyPrompt: {
          boardId: 'head-face',
          instruction: 'Touchez le point situé exactement entre les deux sourcils',
        },
        options: [
          {
            id: 'ar-28-s1-a',
            label: 'Tout au sommet du crâne, sur la ligne médiane (VG20)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'vg20-baihui',
            feedback:
              'VG20 éclaire plutôt le brouillard mental et le coup de fatigue en journée. Pour éteindre les ruminations nocturnes, descendez entre les sourcils.',
          },
          {
            id: 'ar-28-s1-b',
            label: 'Exactement au centre entre les deux sourcils (EX-HN3)',
            isCorrect: true,
            anatomyPointId: 'yintang',
            feedback:
              'Magnifique ! Yintang (« Troisième œil ») est le bouton pause des pensées qui tournent en boucle et prépare en douceur le retour au sommeil.',
          },
          {
            id: 'ar-28-s1-c',
            label: 'Petit sillon contre l’aile externe de la narine (GI20)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'gi20-yingxiang',
            feedback:
              'GI20 sert à dégager un nez bouché. Ici, visez la zone lisse entre les deux sourcils.',
          },
          {
            id: 'ar-28-s1-d',
            label: 'Bosse musculaire de la mâchoire devant son angle (E6)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'e6-jiache',
            feedback:
              'E6 détend la mâchoire serrée (bruxisme). Très utile si vous serrez les dents, mais Yintang est le grand point du calme mental.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : faire redescendre vers la plante du pied',
        prompt:
          'Pour équilibrer ce point haut de la tête et vraiment « redescendre dans ses pieds » le soir, quel point choisissez-vous sous la plante ?',
        caddieHint:
          'Revenez au grand creux naturel situé juste sous le coussinet avant du pied, au tiers antérieur.',
        anatomyPrompt: {
          boardId: 'foot-sole',
          instruction: 'Localisez le point d’ancrage au tiers avant du pied',
        },
        options: [
          {
            id: 'ar-28-s2-a',
            label: 'Coussin charnu du gros orteil (R-TÊ)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'ref-pied-tete',
            feedback:
              'La pulpe du gros orteil détend bien la tête, mais R1 juste sous les coussinets avant est le grand point d’ancrage vers le bas.',
          },
          {
            id: 'ar-28-s2-b',
            label: 'Zone souple au milieu de la voûte plantaire (R-DG)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ref-pied-digestion',
            feedback:
              'Cette zone correspond à la digestion et aux ballonnements. Montez légèrement dans le creux sous l’avant-pied.',
          },
          {
            id: 'ar-28-s2-c',
            label: 'Creux sous le coussinet avant du pied, au tiers antérieur (R1)',
            isCorrect: true,
            anatomyPointId: 'r1-yongquan',
            feedback:
              'Quel équilibre parfait ! L’axe Yintang (en haut) + R1 (en bas) fait littéralement redescendre le trop-plein de la tête vers la tranquillité du corps.',
          },
          {
            id: 'ar-28-s2-d',
            label: 'Centre de la partie basse du talon (R-SC)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-pied-sciatique',
            feedback:
              'Le talon reflète le bassin et la sciatique. Pour l’ancrage nocturne, préférez R1 à l’avant du creux plantaire.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : le rituel apaisant du soir',
        prompt:
          'Quel rituel global accompagne le mieux ce duo Yintang + R1 pour limiter les réveils nocturnes ?',
        caddieHint:
          'Moins de lumière vive, moins de chaleur mentale, et une respiration qui invite tout le corps au repos.',
        options: [
          {
            id: 'ar-28-s3-a',
            label: 'Appliquer une goutte d’huile essentielle de menthe poivrée pure entre les deux sourcils.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Danger près des yeux ! La menthe poivrée pure irrite fortement les yeux et réveille le cerveau au lieu de le calmer.',
          },
          {
            id: 'ar-28-s3-b',
            label: 'Couper les écrans 1 heure avant, chambre fraîche, lisser Yintang vers le haut 1 à 2 min puis presser R1 avec 6 expirations lentes.',
            isCorrect: true,
            feedback:
              'Un vrai par sur un long Par 5 ! Ce rituel régulier envoie chaque soir un signal clair de sécurité et de repos au système nerveux.',
          },
          {
            id: 'ar-28-s3-c',
            label: 'Regarder les actualités au lit en buvant un thé noir bien infusé à 22 h.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'La théine et les images anxiogènes fragmentent le sommeil et favorisent les réveils de 3 h du matin.',
          },
          {
            id: 'ar-28-s3-d',
            label: 'Si vous vous réveillez à 3 h, consulter immédiatement vos e-mails sur le téléphone.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'La lumière du téléphone coupe la mélatonine et réactive les préoccupations ; mieux vaut rester dans la pénombre et lisser doucement Yintang.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Surcharge mentale : axe Yintang + R1',
      protocol:
        'Une heure avant de dormir, éteignez les écrans et aérez la chambre. Assise sur le bord du lit, pressez doucement R1 sous la plante des pieds (ou roulez sur une balle tiède, 2 min/pied). Allongée dans la pénombre, posez la pulpe du majeur sur Yintang (entre les sourcils) et lissez très lentement vers le haut pendant 1 à 2 min avec des expirations plus longues que les inspirations.',
      precaution:
        'N’appliquez jamais d’huile essentielle irritante près des yeux (Yintang). Prudence sur R1 en cas de neuropathie diabétique (pression très légère et inspection visuelle des pieds).',
      redFlag:
        'Si l’insomnie dure plusieurs mois, s’accompagne de ronflements/pauses respiratoires nocturnes, de somnolence diurne dangereuse ou d’une grande tristesse/anxiété persistante, parlez-en à votre médecin.',
      approaches: ['Acupression', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'head-face',
        pointIds: ['yintang'],
        gestureTip:
          'Lisser très lentement vers le haut entre les deux sourcils (1 à 2 min), après avoir ancré le corps par R1 sous les pieds.',
      },
    },
  },
  {
    id: 'ar-29',
    courseId: 'acupression-reflexo',
    par: 5,
    distanceMeters: 478,
    topicKey: 'fatigue-oculaire-v2-ear-lobe',
    title: 'Fatigue oculaire et barre au front après lecture',
    categoryLabel: 'Yeux & front · Visage & Oreille',
    scenario:
      'Après une longue après-midi à préparer vos grilles de semis, feuilleter des revues de jardinage et répondre à quelques messages sur la tablette, vos yeux piquent un peu et le front tire. Voici deux gestes sûrs autour de l’arcade et de l’oreille.',
    steps: [
      {
        stepTitle: 'Mise en jeu : repérer le Bambou rassemblé',
        prompt:
          'Sur la planche du visage et du crâne, quel point niché dans une petite encoche osseuse soulage les yeux secs et la barre au front ?',
        caddieHint:
          'Cherchez exactement au début interne de chaque sourcil, sur l’os de l’arcade sourcilière.',
        anatomyPrompt: {
          boardId: 'head-face',
          instruction: 'Touchez le début interne du sourcil (sur l’os)',
        },
        options: [
          {
            id: 'ar-29-s1-a',
            label: 'Tout au sommet du crâne, sur la ligne médiane (VG20)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'vg20-baihui',
            feedback:
              'VG20 aide la clarté mentale globale, mais ne soulage pas aussi directement les yeux secs et la barre des sourcils.',
          },
          {
            id: 'ar-29-s1-b',
            label: 'Petit sillon contre l’aile externe de la narine (GI20)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'gi20-yingxiang',
            feedback:
              'GI20 vise le nez bouché. Remontez sur le bord osseux de l’arcade sourcilière.',
          },
          {
            id: 'ar-29-s1-c',
            label: 'Pommette, à la verticale sous la pupille et hauteur du nez (E3)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'e3-juliao',
            feedback:
              'E3 soulage les sinus maxillaires lourds et draine les joues. Pour les yeux fatigués par la lecture, visez le début interne du sourcil (V2).',
          },
          {
            id: 'ar-29-s1-d',
            label: 'Début interne du sourcil, dans l’encoche osseuse de l’arcade (V2)',
            isCorrect: true,
            anatomyPointId: 'v2-zanzhu',
            feedback:
              'Superbe approche ! V2 (Zanzhu, « Bambou rassemblé ») détend remarquablement les yeux fatigués par le soleil ou la lecture, la barre au front et les sinus frontaux.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : le relais doux sur l’oreille',
        prompt:
          'Dans la carte du « fœtus inversé » sur l’oreille, quelle zone détend en douceur la tête, les yeux fatigués et le visage ?',
        caddieHint:
          'Souvenez-vous : la tête du « fœtus inversé » repose tout en bas, dans la partie la plus charnue de l’oreille.',
        anatomyPrompt: {
          boardId: 'ear',
          instruction: 'Localisez la zone réflexe des yeux et de la tête',
        },
        options: [
          {
            id: 'ar-29-s2-a',
            label: 'Coin supérieur interne de la fossette triangulaire (OR-1)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ear-shenmen',
            feedback:
              'Shenmen calme le stress et le trac. Pour les yeux fatigués et la détente du visage, descendez tout en bas vers le lobe.',
          },
          {
            id: 'ar-29-s2-b',
            label: 'Haut de la crête courbe interne de l’oreille (OR-2)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'ear-lombaires',
            feedback:
              'Cette crête supérieure reflète le bas du dos. Descendez à l’opposé du pavillon.',
          },
          {
            id: 'ar-29-s2-c',
            label: 'Grand creux central de l’oreille, la conque (OR-ES)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ear-estomac',
            feedback:
              'La conque centrale vise l’estomac et les ballonnements. Le lobe, tout en bas, correspond aux yeux et au visage.',
          },
          {
            id: 'ar-29-s2-d',
            label: 'Centre souple et charnu du lobe de l’oreille (OR-LB)',
            isCorrect: true,
            anatomyPointId: 'ear-lobe-tete',
            feedback:
              'Bravo ! L’étirement très léger et le massage du lobe (OR-LB) accompagnent merveilleusement V2 pour reposer le regard et le visage.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : la règle de sécurité absolue pour les yeux',
        prompt:
          'Quelle précaution essentielle respectez-vous systématiquement en massant V2 (début du sourcil) ?',
        caddieHint:
          'On soutient toujours la structure solide qui protège l’œil, jamais l’organe mou lui-même.',
        options: [
          {
            id: 'ar-29-s3-a',
            label: 'Appuyer uniquement sur l’os de l’arcade sourcilière, jamais sur le globe oculaire ; consulter si baisse brutale de vision ou œil rouge douloureux.',
            isCorrect: true,
            feedback:
              'Parfait ! Respecter l’os de l’arcade protège l’œil, et toute douleur oculaire intense ou baisse visuelle reste une urgence ophtalmologique.',
          },
          {
            id: 'ar-29-s3-b',
            label: 'Appuyer fermement sur les paupières et le globe oculaire en clignant vite.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Ne pressez jamais directement le globe oculaire : cela peut faire varier la pression interne et irriter la cornée.',
          },
          {
            id: 'ar-29-s3-c',
            label: 'Rincer l’œil avec un peu de tisane froide non stérile si les paupières piquent.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Jamais de préparation maison non stérile dans les yeux (risque d’irritation et d’infection). Utilisez uniquement du sérum physiologique ou des larmes artificielles.',
          },
          {
            id: 'ar-29-s3-d',
            label: 'Lire encore plus près avec une luminosité maximale pour habituer les yeux.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Lire de trop près ou sous un éclairage agressif accentue la fatigue oculaire ; appliquez plutôt la pause régulière en regardant au loin dans le jardin.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Fatigue oculaire : V2 + lobe d’oreille',
      protocol:
        'Posez les coudes sur la table et laissez la tête reposer légèrement sur la pulpe des index placés dans l’encoche osseuse au début interne de chaque sourcil (V2, 45 secondes, yeux fermés). Terminez en massant les lobes d’oreille entre pouce et index en étirant très légèrement vers le bas (1 minute). Pensez à regarder au loin par la fenêtre toutes les 20 minutes de lecture.',
      precaution:
        'Appuyez toujours sur l’os de l’arcade, JAMAIS sur le globe oculaire. Pas d’huiles essentielles près des yeux. En cas de piercing récent au lobe, évitez de masser cette oreille.',
      redFlag:
        'Consultez en urgence un ophtalmologiste ou appelez le 15 en cas de baisse brutale de la vue, de voile noir, de flashs lumineux, de vision double ou d’œil très rouge et douloureux avec nausées.',
      approaches: ['Acupression', 'Réflexologie', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'head-face',
        pointIds: ['v2-zanzhu'],
        gestureTip:
          'Coudes sur la table, soutenir 45 s le début interne des sourcils (sur l’os uniquement, jamais sur l’œil), puis masser les lobes.',
      },
    },
  },
  {
    id: 'ar-30',
    courseId: 'acupression-reflexo',
    par: 5,
    distanceMeters: 460,
    topicKey: 'digestion-stress-ear-estomac-paume',
    title: 'Digestion difficile et stress abdominal',
    categoryLabel: 'Digestion & sérénité · Oreille & Paume',
    scenario:
      'Entre la préparation d’un repas de famille et quelques imprévus de dernière minute, votre estomac est un peu paresseux et votre ventre légèrement ballonné. Deux zones très discrètes — la conque de l’oreille et le bas de la paume — apaisent le ventre.',
    steps: [
      {
        stepTitle: 'Mise en jeu : la zone de l’estomac dans l’oreille',
        prompt:
          'Sur la planche du pavillon de l’oreille, où se niche la zone réflexe de l’estomac et de la digestion ?',
        caddieHint:
          'Cherchez le grand creux central de l’oreille (la conque), juste autour de la petite crête horizontale centrale.',
        anatomyPrompt: {
          boardId: 'ear',
          instruction: 'Localisez la zone digestive dans la conque centrale',
        },
        options: [
          {
            id: 'ar-30-s1-a',
            label: 'Coin supérieur interne de la fossette triangulaire (OR-1)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ear-shenmen',
            feedback:
              'Shenmen calme merveilleusement le mental et l’anxiété, mais la digestion se projette plus bas dans la grande conque centrale.',
          },
          {
            id: 'ar-30-s1-b',
            label: 'Grand creux central de l’oreille, la conque (OR-ES)',
            isCorrect: true,
            anatomyPointId: 'ear-estomac',
            feedback:
              'Parfait ! La conque centrale (OR-ES) répond très bien à l’estomac noué par le stress, aux ballonnements légers et à la digestion lente.',
          },
          {
            id: 'ar-30-s1-c',
            label: 'Tiers inférieur de la crête interne au-dessus du lobe (OR-CV)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'ear-cervicales',
            feedback:
              'Cette zone basse de la crête interne (anthélix) reflète les cervicales et la nuque, pas l’estomac.',
          },
          {
            id: 'ar-30-s1-d',
            label: 'Centre souple et charnu du lobe de l’oreille (OR-LB)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ear-lobe-tete',
            feedback:
              'Le lobe agit sur la tête, les yeux et la mâchoire. Pour l’estomac, remontez dans la grande cuvette centrale du pavillon.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : prolonger le confort sur la paume',
        prompt:
          'Sur la planche de la paume et du poignet interne, quelle zone réflexe accompagne les ballonnements et un transit un peu paresseux ?',
        caddieHint:
          'Descendez dans le bas du creux de la paume, juste au-dessus du talon de la main du côté du petit doigt.',
        anatomyPrompt: {
          boardId: 'hand-palm',
          instruction: 'Touchez la zone réflexe des intestins dans la paume',
        },
        options: [
          {
            id: 'ar-30-s2-a',
            label: 'Avant-bras interne, 3 doigts sous le pli entre les tendons (MC6)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'mc6-neiguan',
            feedback:
              'MC6 est souverain contre la nausée. Pour le transit un peu paresseux et les intestins en réflexologie palmaire, visez le bas du creux de la paume.',
          },
          {
            id: 'ar-30-s2-b',
            label: 'Bord charnu de la base du pouce (P10)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'p10-yuji',
            feedback:
              'P10 concerne la gorge irritée et la voix enrouée. Traversez vers le bas du creux de la paume côté auriculaire.',
          },
          {
            id: 'ar-30-s2-c',
            label: 'Bord externe du pouce et de sa base osseuse (R-PC)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-paume-colonne',
            feedback:
              'Le bord externe du pouce reflète la colonne vertébrale et la nuque, pas les intestins.',
          },
          {
            id: 'ar-30-s2-d',
            label: 'Bas du creux de la paume, au-dessus du talon côté auriculaire (R-PD)',
            isCorrect: true,
            anatomyPointId: 'ref-paume-digestion',
            feedback:
              'Superbe enchaînement ! OR-ES (conque de l’oreille) + R-PD (paume dans le sens horaire) relancent en douceur une digestion contrariée par le stress.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : hygiène auriculaire et quand consulter',
        prompt:
          'Parmi ces affirmations sur la sécurité digestive et auriculaire, laquelle est juste ?',
        caddieHint:
          'Ongles courts, respect du conduit auditif et vigilance face aux symptômes inhabituels du ventre.',
        options: [
          {
            id: 'ar-30-s3-a',
            label: 'On peut explorer profondément le conduit auditif avec un ongle long pour mieux trouver l’estomac.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Interdit ! On garde toujours les ongles courts et on n’entre jamais dans le conduit auditif.',
          },
          {
            id: 'ar-30-s3-b',
            label: 'Garder les ongles courts sans entrer dans le conduit ; consulter sans tarder si douleurs abdominales aiguës, fièvre ou blocage du transit.',
            isCorrect: true,
            feedback:
              'Parfaitement retenu ! Une douleur aiguë du ventre avec fièvre ou arrêt des gaz/selles nécessite toujours un avis médical rapide (15 en urgence).',
          },
          {
            id: 'ar-30-s3-c',
            label: 'Une douleur intense au ventre qui réveille la nuit se règle toujours en massant 10 minutes de plus.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Jamais : l’acupression et la réflexologie accompagnent le petit inconfort bénin, mais ne retardent jamais une consultation.',
          },
          {
            id: 'ar-30-s3-d',
            label: 'Manger debout et très vite aide mieux à digérer que de s’asseoir calmement.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Manger dans la précipitation fait avaler de l’air et crispe l’estomac. Mâcher tranquillement assise fait déjà la moitié du travail.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Digestion & stress : OR-ES + R-PD',
      protocol:
        'Asseyez-vous tranquillement après le repas. Avec la pulpe propre de l’auriculaire (ongles courts), massez en minuscules cercles lents la conque centrale de l’oreille (OR-ES, 1 min). Ensuite, massez le bas du creux de la paume côté petit doigt (R-PD) dans le sens des aiguilles d’une montre pendant 1 à 2 min par main. Mâchez lentement aux repas suivants.',
      precaution:
        'Ne jamais introduire le doigt ou un objet dans le conduit auditif et garder les ongles courts et propres.',
      redFlag:
        'Consultez sans tarder en cas de douleurs abdominales aiguës ou nocturnes, de fièvre, de vomissements répétés, de perte de poids inexpliquée ou d’arrêt complet du transit (gaz et selles). Appelez le 15 si douleur violente ou malaise.',
      approaches: ['Réflexologie', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'ear',
        pointIds: ['ear-estomac'],
        gestureTip:
          'Minuscules cercles lents avec le bout propre de l’auriculaire dans la conque centrale (1 min), puis sens horaire sur R-PD dans la paume.',
      },
    },
  },
  {
    id: 'ar-31',
    courseId: 'acupression-reflexo',
    par: 5,
    distanceMeters: 520,
    topicKey: 'recuperation-mistral-point-zero-vg14',
    title: 'Récupération globale et nuque exposée au mistral',
    categoryLabel: 'Récupération & chaleur · Oreille & Nuque',
    scenario:
      'Une longue journée en extérieur dans le vent frais de Provence vous laisse « vidée », légèrement refroidie et tendue entre les omoplates. Pour vous recentrer et relancer une douce chaleur, vous associez le Point Zéro de l’oreille à la Grande vertèbre.',
    steps: [
      {
        stepTitle: 'Mise en jeu : rééquilibrer avec le Point Zéro',
        prompt:
          'Sur la planche de l’oreille, quel repère cartilagineux central harmonise le système nerveux autonome et favorise la récupération globale ?',
        caddieHint:
          'Cherchez la toute petite encoche située sur la racine horizontale de l’hélix, juste à l’entrée de la conque.',
        anatomyPrompt: {
          boardId: 'ear',
          instruction: 'Localisez le Point Zéro sur la petite racine horizontale',
        },
        options: [
          {
            id: 'ar-31-s1-a',
            label: 'Petite encoche sur la racine horizontale de l’hélix, entrée de la conque (OR-0)',
            isCorrect: true,
            anatomyPointId: 'ear-point-zero',
            feedback:
              'Magnifique ! Le Point Zéro (OR-0) est le chef d’orchestre de l’auriculothérapie pour harmoniser le système nerveux et récupérer après un coup de vent ou de fatigue.',
          },
          {
            id: 'ar-31-s1-b',
            label: 'Haut de la crête courbe interne de l’oreille (OR-2)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ear-lombaires',
            feedback:
              'Cette crête supérieure reflète le bas du dos et les lombaires. Le Point Zéro est un peu plus bas, dans l’encoche horizontale.',
          },
          {
            id: 'ar-31-s1-c',
            label: 'Tiers inférieur de la crête interne au-dessus du lobe (OR-CV)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'ear-cervicales',
            feedback:
              'OR-CV est un bon complément pour la raideur de nuque, mais le point de rééquilibrage global est OR-0.',
          },
          {
            id: 'ar-31-s1-d',
            label: 'Centre souple et charnu du lobe de l’oreille (OR-LB)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ear-lobe-tete',
            feedback:
              'Le lobe détend le visage et les yeux. Pour recentrer tout le corps, visez le Point Zéro au centre du pavillon.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : réchauffer la Grande vertèbre',
        prompt:
          'Sur la planche de la nuque et des épaules, quel point réchauffe le haut du dos après une exposition au mistral ou un frisson ?',
        caddieHint:
          'Penchez doucement la tête en avant : vous sentez tout de suite une vertèbre très saillante à la base du cou. Le point se niche juste en dessous.',
        anatomyPrompt: {
          boardId: 'head-neck',
          instruction: 'Touchez le creux juste sous la vertèbre saillante C7',
        },
        options: [
          {
            id: 'ar-31-s2-a',
            label: 'Deux creux sous la base du crâne derrière les oreilles (VB20)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'vb20-fengchi',
            feedback:
              'VB20 est précieux pour les maux de tête occipitaux et le torticolis. Plus bas à la charnière du cou et du dos, c’est VG14 qui réchauffe le frisson.',
          },
          {
            id: 'ar-31-s2-b',
            label: 'Bord charnu vertical du muscle central de la nuque (V10)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'v10-tianzhu',
            feedback:
              'V10 cible la fatigue cervicale haute. Descendez sur la ligne médiane sous C7.',
          },
          {
            id: 'ar-31-s2-c',
            label: 'Point le plus haut et charnu du trapèze (VB21)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'vb21-jianjing',
            feedback:
              'VB21 dénoue le sommet de l’épaule. Le grand point « anti-frisson » se situe au centre de la base de la nuque.',
          },
          {
            id: 'ar-31-s2-d',
            label: 'Creux juste sous la vertèbre proéminente C7 à la base de la nuque (VG14)',
            isCorrect: true,
            anatomyPointId: 'vg14-dazhui',
            feedback:
              'Superbe choix ! VG14 (Dazhui, « Grande vertèbre ») réchauffe tout le haut du dos après le mistral et relâche agréablement les épaules.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : chaleur douce et sécurité auriculaire',
        prompt:
          'Quel réflexe de sécurité thermique et auriculaire complète idéalement cette récupération ?',
        caddieHint:
          'La peau de la nuque et le cartilage de l’oreille demandent une chaleur enveloppante et beaucoup de douceur.',
        options: [
          {
            id: 'ar-31-s3-a',
            label: 'Poser une bouillotte brûlante directement sur la peau nue puis enfoncer un coton-tige dans l’oreille.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Double danger : brûlure thermique sur la nuque et traumatisme du tympan dans le conduit auditif !',
          },
          {
            id: 'ar-31-s3-b',
            label: 'Frotter VG14 doucement sans écraser l’os puis poser une écharpe chaude ; pour OR-0, pression douce externe 45 s sans jamais entrer dans le conduit.',
            isCorrect: true,
            feedback:
              'Un grand coup de maître ! Le plat des doigts réchauffe sans meurtrir l’os C7, l’écharpe garde la chaleur et le pavillon reste stimulé uniquement en surface.',
          },
          {
            id: 'ar-31-s3-c',
            label: 'Sortir aussitôt cheveux mouillés face au mistral pour endurcir la nuque.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'L’évaporation au vent froid accentue brutalement le refroidissement musculaire de la nuque.',
          },
          {
            id: 'ar-31-s3-d',
            label: 'Appuyer très fort directement sur l’apophyse osseuse de C7 pour la faire rentrer.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'La vertèbre C7 est naturellement saillante : on ne presse jamais fort sur l’os lui-même, on réchauffe doucement la zone autour et juste dessous.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Coup de mistral : OR-0 + VG14',
      protocol:
        'De retour au chaud, posez la pulpe du petit doigt (ou un coton-tige sec tenu fermement à l’extérieur) en pression douce immobile sur OR-0 pendant 45 secondes par oreille. Ensuite, frottez doucement à plat la zone juste sous la vertèbre saillante C7 (VG14) pendant 45 secondes pour y amener une chaleur agréable, puis enfilez un foulard doux et savourez une tisane tiède.',
      precaution:
        'Ne jamais enfoncer d’objet dans le conduit auditif. Ne jamais presser fortement sur l’os de la vertèbre C7. Enveloppez toujours une bouillotte dans un tissu.',
      redFlag:
        'Consultez un médecin si des frissons s’accompagnent d’une fièvre élevée persistante, d’une raideur de nuque brutale avec intolérance à la lumière (15 immédiatement), d’une douleur d’oreille interne ou d’un essoufflement.',
      approaches: ['Réflexologie', 'Acupression', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'ear',
        pointIds: ['ear-point-zero'],
        gestureTip:
          'Pression douce immobile de 45 s sur l’encoche horizontale (OR-0), suivie de frictions tièdes à plat sur VG14 à la base du cou.',
      },
    },
  },
  {
    id: 'ar-32',
    courseId: 'acupression-reflexo',
    par: 5,
    distanceMeters: 495,
    topicKey: 'debut-rhume-sinus-gi1',
    title: 'Début de rhume et gorge qui pique',
    categoryLabel: 'Respiration & ORL · Pied & Main',
    scenario:
      'Premier changement de saison : vous vous réveillez avec la sensation d’avoir la tête un peu prise, les petits orteils froids et la gorge qui picote très légèrement. Voici une routine douce en deux points pour accompagner votre journée cocooning.',
    steps: [
      {
        stepTitle: 'Mise en jeu : libérer les sinus sous le pied',
        prompt:
          'Sur la planche de la plante du pied, quels petits coussinets correspondent aux sinus pour accompagner un début de rhume ?',
        caddieHint:
          'Tout en haut du pied, le gros orteil reflète la tête ; les 2e, 3e et 4e orteils juste à côté correspondent aux sinus.',
        anatomyPrompt: {
          boardId: 'foot-sole',
          instruction: 'Touchez les coussinets des petits orteils (zone sinus)',
        },
        options: [
          {
            id: 'ar-32-s1-a',
            label: 'Coussinets terminaux des 2e, 3e et 4e orteils (R-SI)',
            isCorrect: true,
            anatomyPointId: 'ref-pied-sinus',
            feedback:
              'Parfait ! Pincer doucement la pulpe des 2e, 3e et 4e orteils (15 à 20 secondes chacun) accompagne en douceur le dégagement des voies nasales hautes.',
          },
          {
            id: 'ar-32-s1-b',
            label: 'Coussinet externe sous la base du petit orteil (R-ÉP)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'ref-pied-epaule',
            feedback:
              'Cette zone correspond à l’épaule. Pour les sinus, remontez tout au bout des 2e, 3e et 4e orteils.',
          },
          {
            id: 'ar-32-s1-c',
            label: 'Zone souple au milieu de la voûte plantaire (R-DG)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'ref-pied-digestion',
            feedback:
              'Le milieu de la voûte plantaire reflète l’estomac et les intestins, pas les sinus encombrés.',
          },
          {
            id: 'ar-32-s1-d',
            label: 'Centre de la partie basse du talon (R-SC)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'ref-pied-sciatique',
            feedback:
              'Le talon reflète le bas du dos et le nerf sciatique. Remontez tout en haut des petits orteils.',
          },
        ],
      },
      {
        stepTitle: 'Deuxième coup : le point d’angle pour la gorge qui pique',
        prompt:
          'Sur la planche du dos de la main droite, quel point situé à l’angle de l’ongle cible la gorge irritée débutante ?',
        caddieHint:
          'Regardez tout en haut de l’index, au petit coin externe de la base de l’ongle tourné vers le pouce.',
        anatomyPrompt: {
          boardId: 'hand-dorsal',
          instruction: 'Localisez le point à l’angle externe de l’ongle de l’index',
        },
        options: [
          {
            id: 'ar-32-s2-a',
            label: 'Creux charnu entre le pouce et l’index (GI4)',
            isCorrect: false,
            hazard: 'rough',
            anatomyPointId: 'gi4-hegu',
            feedback:
              'GI4 est un excellent compagnon global contre les maux de tête du rhume, mais le point précis de l’angle d’ongle pour la gorge débutante est GI1.',
          },
          {
            id: 'ar-32-s2-b',
            label: 'Creux sur le dos de la main entre 4e et 5e doigt (TR3)',
            isCorrect: false,
            hazard: 'bunker',
            anatomyPointId: 'sj3-zhongzhu',
            feedback:
              'TR3 aide davantage les oreilles qui bourdonnent et les raideurs des doigts. Montez tout au bout de l’index.',
          },
          {
            id: 'ar-32-s2-c',
            label: 'Coin externe de la base de l’ongle de l’index, côté pouce (GI1)',
            isCorrect: true,
            anatomyPointId: 'gi1-shangyang',
            feedback:
              'Magnifique précision ! GI1 (Shangyang) est traditionnellement stimulé tout en douceur dès que la gorge commence à picoter ou qu’un petit coup de mou se pointe.',
          },
          {
            id: 'ar-32-s2-d',
            label: 'Dos de l’avant-bras, 3 doigts au-dessus du poignet (TR5)',
            isCorrect: false,
            hazard: 'water',
            anatomyPointId: 'sj5-waiguan',
            feedback:
              'TR5 accompagne très bien les frissons et migraines latérales, mais le point de l’angle de l’ongle de l’index est GI1.',
          },
        ],
      },
      {
        stepTitle: 'Coup de green : respecter la peau, les ongles et la fièvre',
        prompt:
          'Quelle précaution finale devez-vous toujours suivre pour stimuler GI1 et gérer un début de rhume ?',
        caddieHint:
          'La peau autour des ongles est fragile, et une fièvre qui s’installe demande de surveiller son état.',
        options: [
          {
            id: 'ar-32-s3-a',
            label: 'Pincer jusqu’à percer légèrement la cuticule pour libérer la chaleur de la gorge.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              'Jamais ! Abîmer la cuticule ouvre la porte à un panaris ou à une infection cutanée.',
          },
          {
            id: 'ar-32-s3-b',
            label: 'Stimuler GI1 doucement 30 s sans abîmer peau ni cuticule (éviter si plaie/panaris) ; lavage de nez, repos et avis médical si fièvre persistante.',
            isCorrect: true,
            feedback:
              'Parfait ! Repos, sérum physiologique, infusion tiède au thym, gestes respectueux de la peau et consultation si la fièvre dure : vous bouclez ce 32e trou en beauté !',
          },
          {
            id: 'ar-32-s3-c',
            label: 'Ne pas boire d’eau du tout pendant 24 heures pour assécher les sinus.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              'Au contraire, une bonne hydratation tiède fluidifie naturellement les sécrétions et soulage la gorge.',
          },
          {
            id: 'ar-32-s3-d',
            label: 'En cas de 39,5 °C et de douleur intense d’un seul côté du visage, attendre deux semaines sans consulter.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              'Une fièvre élevée ou une douleur sinusienne unilatérale intense doit être évaluée rapidement par un médecin.',
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Début de rhume : R-SI + GI1',
      protocol:
        'Pincez délicatement la pulpe de chaque petit orteil (2e, 3e et 4e orteils, R-SI) pendant 15 à 20 secondes chacun pour aider les sinus. Puis stimulez très légèrement le coin externe de la base de l’ongle de l’index (GI1, côté pouce) pendant 30 secondes par main. Associez lavage nasal au sérum physiologique, boissons tièdes et repos.',
      precaution:
        'Ne jamais abîmer la peau ou la cuticule autour de GI1 ; évitez ce point en cas de panaris, d’envie ou de petite plaie du jardin.',
      redFlag:
        'Consultez un médecin en cas de fièvre élevée ou persistante, de douleur sinusienne unilatérale intense, de difficultés à avaler, de toux sifflante ou de gêne respiratoire (15 en urgence).',
      approaches: ['Réflexologie', 'Acupression', 'Hygiène de vie'],
      anatomyVisual: {
        boardId: 'foot-sole',
        pointIds: ['ref-pied-sinus'],
        gestureTip:
          'Pincer en douceur la pulpe des 2e, 3e et 4e orteils (15 à 20 s chacun), puis effleurer GI1 à l’angle de l’ongle de l’index 30 s.',
      },
    },
  },
];
