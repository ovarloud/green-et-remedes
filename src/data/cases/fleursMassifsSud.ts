import type { GolfCase } from '../../types/game';

export const FLEURS_MASSIFS_SUD_CASES: GolfCase[] = [
  // =========================================================================
  // PAR 3 — 8 cas (fm-01 à fm-08) · 1 étape · 115–175 m
  // =========================================================================
  {
    id: 'fm-01',
    courseId: 'fleurs-massifs-sud',
    par: 3,
    distanceMeters: 128,
    topicKey: 'rosier-pucerons-verts',
    title: 'Pucerons verts sur boutons de rosiers',
    categoryLabel: 'Rosiers & Auxiliaires',
    scenario:
      "Fin avril, le soleil réchauffe déjà le mur en pierre sèche et les jeunes pousses tendres de vos rosiers remontants se couvrent de colonies serrées de pucerons verts. Les coccinelles commencent tout juste à s'éveiller dans la lavande voisine.",
    steps: [
      {
        stepTitle: 'Coup de départ : déloger sans briser l’équilibre',
        prompt:
          'Quel premier geste naturel et respectueux des auxiliaires adoptez-vous sur ces boutons fragiles ?',
        caddieHint:
          'Commencez par l’action mécanique la plus douce, ou intervenez à la fraîche pour ménager pétales et butineurs.',
        options: [
          {
            id: 'fm-01-s1-a',
            label:
              "Déloger les pucerons avec un jet d'eau modéré puis, si besoin, pulvériser du savon noir doux dilué le soir à la fraîche.",
            isCorrect: true,
            feedback:
              "En plein sur le green ! Le jet d'eau suffit souvent à déséquilibrer la colonie, et le savon noir doux appliqué au crépuscule épargne les abeilles et préserve les boutons de toute brûlure.",
          },
          {
            id: 'fm-01-s1-b',
            label:
              'Pulvériser du vinaigre blanc pur à midi sur les jeunes pousses pour dessécher immédiatement les colonies.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker de sable brûlant ! Le vinaigre blanc est un désherbant de contact acide : pur en plein soleil, il grille les jeunes boutons et les feuilles tendres en quelques heures.",
          },
          {
            id: 'fm-01-s1-c',
            label:
              'Appliquer un insecticide systémique polyvalent afin de protéger durablement la sève pour tout le printemps.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle d'eau ! Les produits systémiques circulent jusque dans le nectar et le pollen : ils déciment coccinelles, syrphes et abeilles bien au-delà de votre massif.",
          },
          {
            id: 'fm-01-s1-d',
            label:
              'Préparer une pulvérisation concentrée de liquide vaisselle parfumé pour faire mousser toute la roseraie.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Les détergents ménagers contiennent des agents dégraissants et additifs agressifs qui altèrent la cuticule protectrice des feuilles et polluent le sol.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Gérer les pucerons verts du rosier en douceur',
      protocol:
        "Une attaque modérée au printemps est banale et annonce le retour des prédateurs naturels. Passez d'abord un jet d'eau ferme mais non traumatisant (ou écrasement léger entre les doigts) pour faire chuter les colonies. Si elles persistent, diluez 2 à 5 % de vrai savon noir liquide à l'huile d'olive (sans parfum) dans de l'eau douce tiède et pulvérisez le soir à l'ombre, uniquement sur les foyers.",
      precaution:
        "Ne pulvérisez jamais de savon noir en plein soleil ni par plus de 28 °C : risque de brûlures sur les jeunes pétales. Réduisez aussi les engrais azotés qui gorgent les pousses d'une sève trop tendre et irrésistible pour les pucerons.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-02',
    courseId: 'fleurs-massifs-sud',
    par: 3,
    distanceMeters: 118,
    topicKey: 'fleurs-fanees-deadheading',
    title: 'Supprimer les fleurs fanées au sécateur',
    categoryLabel: 'Taille & Floraison',
    scenario:
      "Après un premier bouquet flamboyant, les pétales de vos rosiers remontants et de vos sauges retombent doucement sur la terre cuite chaude de la terrasse. Pour que les cigales accompagnent une seconde vague de fleurs, un geste précis s'impose.",
    steps: [
      {
        stepTitle: 'Approche au drapeau : où placer la coupe ?',
        prompt:
          'Comment taillez-vous les fleurs fanées sur un rosier remontant pour relancer la floraison ?',
        caddieHint:
          'Regardez la direction du futur rameau : la lumière doit entrer au cœur du buisson.',
        options: [
          {
            id: 'fm-02-s1-a',
            label:
              'Arracher simplement les pétales secs à la main en laissant la capsule de graines se former sur la tige.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Tant que le réceptacle floral reste en place, la plante consacre son énergie à mûrir ses graines plutôt qu'à émettre de nouveaux boutons.",
          },
          {
            id: 'fm-02-s1-b',
            label:
              'Couper net quelques millimètres au-dessus d’une feuille à cinq folioles ou d’un œil tourné vers l’extérieur.',
            isCorrect: true,
            feedback:
              "Birdie précis ! Cette coupe propre au-dessus d'un œil extérieur oriente la future pousse vers la lumière, évite l'enchevêtrement du cœur et déclenche rapidement une remontée généreuse.",
          },
          {
            id: 'fm-02-s1-c',
            label:
              'Rabattre toutes les tiges fleuries à 10 cm du sol dès la fin mai avec une cisaille à haie.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "En plein bunker ! Une coupe aussi sévère en pleine saison prive brutalement le rosier de son feuillage nourricier et épuise ses réserves sous la chaleur estivale.",
          },
          {
            id: 'fm-02-s1-d',
            label:
              'Tailler juste au ras d’un œil tourné vers l’intérieur du buisson pour resserrer la silhouette.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Piège humide ! Faire pousser les rameaux vers le centre crée un fouillis dense où l'air circule mal, un terrain idéal pour l'oïdium et le marsonia.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'L’art de supprimer les fleurs fanées (deadheading)',
      protocol:
        "Avec un sécateur affûté et désinfecté (alcool à 70° entre deux massifs sensibles), coupez en léger biseau opposé au bourgeon, 5 mm au-dessus de la première feuille bien formée (souvent à 5 folioles chez le rosier) dont l'œil regarde vers l'extérieur. Chez les vivaces (salvia, gaura, coréopsis), pincez régulièrement les hampes fanées au-dessus d'un départ de feuillage sain.",
      precaution:
        "Exception utile : sur les rosiers non remontants (floraison unique) et en fin d'automne sur les remontants, laissez faner les dernières fleurs afin d'offrir les cynorrhodons décoratifs et nourriciers aux oiseaux en hiver.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-03',
    courseId: 'fleurs-massifs-sud',
    par: 3,
    distanceMeters: 142,
    topicKey: 'arrosage-canicule-horaire',
    title: 'Arroser par 35 °C : le piège de midi',
    categoryLabel: 'Eau & Canicule',
    scenario:
      "Juillet bat son plein en Provence : le thermomètre affiche 35 °C à l'ombre du mûrier-platane, l'air vibre au rythme des cigales et vos géraniums et lavatères semblent un peu assoiffés. Vous êtes tenté d'ouvrir le tuyau sur tout le massif à 13 h.",
    steps: [
      {
        stepTitle: 'Coup de départ : choisir le bon créneau et la bonne cible',
        prompt:
          'Quelle stratégie d’arrosage protège le mieux vos fleurs et la ressource en eau ?',
        caddieHint:
          'Pensez à l’évaporation brutale sur sol brûlant et aux besoins réels des racines profondes.',
        options: [
          {
            id: 'fm-03-s1-a',
            label:
              'Arroser abondamment au jet en pluie sur le feuillage à 13 h pour rafraîchir instantanément la terrasse.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle d'eau ! Par 35 °C, une grande partie de l'eau s'évapore avant d'atteindre les racines, et l'eau froide en plein soleil crée un choc thermique et favorise les brûlures ou taches sur feuilles fragiles.",
          },
          {
            id: 'fm-03-s1-b',
            label:
              'Donner deux petits verres d’eau tiède chaque midi uniquement sur les deux premiers centimètres de terre.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Dans le bunker sec ! Les arrosages superficiels s'évaporent aussitôt et encouragent les racines à rester en surface, où elles grillent dès le lendemain.",
          },
          {
            id: 'fm-03-s1-c',
            label:
              'Attendre tôt le matin (ou le soir sec pour les pots) pour arroser copieusement au pied sans mouiller le feuillage.',
            isCorrect: true,
            feedback:
              "Superbe approche ! Le sol frais absorbe l'eau en profondeur sans gaspillage, les racines s'enracinent loin de la chaleur et le feuillage sec reste sain face aux champignons.",
          },
          {
            id: 'fm-03-s1-d',
            label:
              'Stopper tout arrosage durant les 30 jours de canicule, y compris pour les pots en terre cuite fraîchement plantés.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough difficile ! Si les xérophytes installées en pleine terre résistent bien, les potées et jeunes plantations ne disposent pas de réserve racinaire suffisante et meurent de soif.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Arrosage intelligent sous forte chaleur méditerranéenne',
      protocol:
        "Arrosez entre 5 h et 8 h du matin (idéal pour que la plante aborde la journée hydratée et que la surface sèche vite), ou tard le soir en climat sec lorsque le sol a refroidi pour les potées assoiffées. Apportez l'eau lentement au pied (arrosoir sans pomme, goutte-à-goutte, oya) afin qu'elle pénètre en profondeur. Mieux vaut un gros arrosage espacé que de légers arrosages quotidiens.",
      precaution:
        "Un feuillage flétri à 14 h est parfois une simple fermeture réflexe des stomates contre la chaleur : vérifiez le soir ou le doigt dans la terre avant d'arroser pour éviter de noyer les racines. L'eau calcaire ou salée sur les feuilles au soleil accentue aussi les brûlures minérales.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-04',
    courseId: 'fleurs-massifs-sud',
    par: 3,
    distanceMeters: 155,
    topicKey: 'alternative-gazon-sec',
    title: 'Remplacer un gazon assoiffé dans le Sud',
    categoryLabel: 'Pelouses sèches',
    scenario:
      "Votre petite pelouse anglaise jaunit dès juin malgré les restrictions d'eau estivales. Entre la restanque et les oliviers, vous rêvez d'un tapis végétal sobre, vivant et agréable au pied sans arroser chaque soir.",
    steps: [
      {
        stepTitle: 'Lecture du fairway : quel couvre-sol durable ?',
        prompt:
          'Quelle alternative écologique remplace le mieux un gazon gourmand en eau sous climat méditerranéen ?',
        caddieHint:
          'Recherchez des vivaces tapissantes adaptées au calcaire, au plein soleil et à une sobriété hydrique réelle.',
        options: [
          {
            id: 'fm-04-s1-a',
            label:
              'Un tapis de couvre-sols secs adaptés comme le lippia (Phyla nodiflora), le thym serpolet, l’achillée ou le zoysia.',
            isCorrect: true,
            feedback:
              "Magnifique putt ! Ces végétaux sobres supportent le plein soleil, réduisent fortement l'arrosage une fois installés et offrent même un abri parfumé et mellifère.",
          },
          {
            id: 'fm-04-s1-b',
            label:
              'Un semis dense de ray-grass anglais pur maintenu vert par un arrosage automatique matin et soir.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Gros obstacle d'eau ! Le ray-grass anglais consomme énormément d'eau et souffre rapidement de la chaleur et des arrêtés sécheresse estivaux du Sud.",
          },
          {
            id: 'fm-04-s1-c',
            label:
              'Une moquette de gazon synthétique collée sur tout l’espace devant la terrasse exposée plein sud.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker brûlant ! Le plastique accumule une chaleur écrasante l'été, détruit la vie du sol, imperméabilise ou stérilise la parcelle et relargue des microplastiques.",
          },
          {
            id: 'fm-04-s1-d',
            label:
              'Une épaisse couche de tourbe blonde nue arrosée en pluie fine pour conserver la fraîcheur.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Enlisement dans le rough ! La tourbe est une ressource non renouvelable qui devient hydrophobe en séchant au soleil et s'envole dès le premier coup de mistral.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Pelouses alternatives résistantes à la sécheresse',
      protocol:
        "Adaptez le couvre-sol à l'usage : lippia (Phyla nodiflora) pour un passage régulier (fleurs aimées des abeilles, tonte quasi nulle), thym serpolet ou frankenia pour des zones de pas japonais parfumées, achillée (Achillea crithmifolia) pour un tapis vert argenté doux, ou zoysia (Zoysia tenuifolia) sur littoral doux. Plantez en automne (octobre-novembre) pour profiter des pluies d'enracinement.",
      precaution:
        "Le lippia et le zoysia entrent en dormance et brunissent en hiver lors des gelées marquées, puis reverdissent au printemps : anticipez cet aspect saisonnier. Prévoyez un léger désherbage manuel la première année, le temps que le tapis se ferme.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-05',
    courseId: 'fleurs-massifs-sud',
    par: 3,
    distanceMeters: 162,
    topicKey: 'paillage-mineral-vs-organique',
    title: 'Paillage minéral ou organique au massif ?',
    categoryLabel: 'Sols & Paillage',
    scenario:
      "Au pied de votre rocaille toute neuve mêlant lavandes, cistes, agaves et santolines, vous hésitez entre épandre un épais paillage de gravier calcaire clair ou un lit de feuilles broyées et compost frais jusqu'au collet des plantes.",
    steps: [
      {
        stepTitle: 'Choix du club : accorder le paillage au tempérament des plantes',
        prompt:
          'Quel paillage convient le mieux à ces plantes méditerranéennes de sol sec et drainant ?',
        caddieHint:
          'Les plantes de garrigue redoutent l’humidité hivernale stagnante et l’excès de matière organique riche contre leur pied.',
        options: [
          {
            id: 'fm-05-s1-a',
            label:
              'Un paillage d’écorces de pin humides et de compost frais tassé jusqu’aux tiges pour acidifier le massif.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle humide ! L'humus frais et l'acidité retiennent trop d'humidité au collet des lavandes et cistes, favorisant pourritures hivernales et pousse molle peu rustique.",
          },
          {
            id: 'fm-05-s1-b',
            label:
              'Une bâche plastique noire étanche recouverte d’un fin voile de sable pour bloquer définitivement toute vie du sol.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker stérile ! Le film plastique imperméable asphyxie le sol, chauffe les racines en été et empêche l'infiltration naturelle des pluies d'automne.",
          },
          {
            id: 'fm-05-s1-c',
            label:
              'Un paillage minéral clair et drainant (gravier calcaire, pouzzolane ou galets clairs) sans étouffer le collet.',
            isCorrect: true,
            feedback:
              "Dans la cible ! Le minéral clair laisse filer les pluies d'hiver, garde le collet bien au sec, limite l'évaporation et résiste fièrement aux rafales de mistral.",
          },
          {
            id: 'fm-05-s1-d',
            label:
              'De l’ardoise très sombre collée contre les jeunes touffes plein sud pour capter un maximum de chaleur estivale.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Chaud dans le rough ! En plein cagnard, une roche noire emmagasine une chaleur extrême qui risque de cuire les racines superficielles et le bas des feuillages fragiles.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Choisir entre paillage minéral et paillage organique',
      protocol:
        "Appliquez la règle d'or du milieu d'origine : 4 à 6 cm de paillage minéral clair (gravier calcaire concassé, galets, pouzzolane claire) pour les plantes de garrigue, rocailles, succulentes, lavandes, cistes et agaves. Réservez le paillage organique (BRF, feuilles mortes, paille, compost mûr) aux rosiers, vivaces gourmandes, hortensias et arbustes de sol frais qui aiment l'humus.",
      precaution:
        "Dégagez toujours légèrement le collet (2–3 cm) lors de la pose. Si vous posez une toile anti-herbe, préférez une toile végétale biodégradable à un plastique non respirant. Vérifiez aussi la granulométrie face au mistral : les petits éclats trop légers s'éparpillent vite.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-06',
    courseId: 'fleurs-massifs-sud',
    par: 3,
    distanceMeters: 134,
    topicKey: 'fleurs-melliferes-auxiliaires',
    title: 'Composer une bordure mellifère toute saison',
    categoryLabel: 'Biodiversité',
    scenario:
      "Le long du muret en pierres sèches où bourdonnent encore quelques abeilles solitaires, vous voulez remplacer des pétunias très gourmands en eau par une bordure fleurie qui attire et nourrit abeilles, syrphes et coccinelles du printemps à l'automne.",
    steps: [
      {
        stepTitle: 'Coup d’approche : offrir nectar et pollen sur la durée',
        prompt:
          'Quel assortiment de fleurs assure un buffet mellifère échelonné et sobre dans le Sud ?',
        caddieHint:
          'Variez les formes florales (épis, ombelles, fleurs simples) et les époques de floraison sans choisir de fleurs doubles stériles.',
        options: [
          {
            id: 'fm-06-s1-a',
            label:
              'Uniquement des variétés horticoles à fleurs très doubles et compactes qui ne produisent presque pas de pollen.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough stérile ! Les fleurs très doubles cachent ou perdent leurs étamines : elles sont ravissantes en bouquet mais laissent abeilles et papillons repartir le ventre vide.",
          },
          {
            id: 'fm-06-s1-b',
            label:
              'Un mélange varié et échelonné : romarin, bourrache, lavande, gaura, cosmos simples et quelques soucis.',
            isCorrect: true,
            feedback:
              "Superbe swing ! Du romarin d'hiver aux cosmos et gauras d'automne, ces fleurs simples offrent nectar, pollen et perchoirs aux pollinisateurs comme aux auxiliaires.",
          },
          {
            id: 'fm-06-s1-c',
            label:
              'Des impatiens et bégonias d’ombre plantés en plein soleil avec engrais liquide chaque semaine.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Dans l'eau ! Ces annuelles de mi-ombre grillent en plein soleil méditerranéen, exigent un arrosage quotidien et attirent peu d'auxiliaires indigènes.",
          },
          {
            id: 'fm-06-s1-d',
            label:
              'Une monoculture d’une seule variété de géranium lierre rouge très serrée sur dix mètres linéaires.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker monotone ! Une seule espèce offre une fenêtre alimentaire trop courte et vulnérable aux ravageurs ciblés comme le papillon brun du pélargonium.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Accueillir abeilles et auxiliaires au massif sec',
      protocol:
        "Combinez des arbustes nectarifères précoces (romarin dès janvier, laurier-tin, thym), des vivaces de cœur de saison (lavande, sauge arbustive, gaura, santoline, scabieuse) et des annuelles faciles (bourrache, souci, cosmos simples, fenouil dont les ombelles attirent syrphes et chrysopes). Installez un petit abreuvoir peu profond rempli de galets.",
      precaution:
        "Supprimez tout pesticide, même naturel lors des heures de butinage : l'huile essentielle ou le savon noir s'utilisent uniquement le soir en cas de besoin localisé. N'arrachez pas toutes les tiges sèches en hiver, elles servent de gîte aux insectes utiles.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-07',
    courseId: 'fleurs-massifs-sud',
    par: 3,
    distanceMeters: 148,
    topicKey: 'plantes-rocaille-plein-soleil',
    title: 'Créer une rocaille en plein cagnard',
    categoryLabel: 'Rocaille sèche',
    scenario:
      "En contrebas de la terrasse, un talus caillouteux et calcaire cuit littéralement du matin au soir sous un soleil implacable. Rien n'y survit sans arrosage permanent, et vous souhaitez le planter pour de bon sans tuyau d'arrosage.",
    steps: [
      {
        stepTitle: 'Sélection stratégique : quelles plantes aiment la pierre brûlante ?',
        prompt:
          'Quel duo végétal et calendrier de plantation réussit le mieux sur cette rocaille sèche ?',
        caddieHint:
          'Misez sur les feuillages gris, velus ou aromatiques et profitez des pluies douces de l’arrière-saison.',
        options: [
          {
            id: 'fm-07-s1-a',
            label:
              'Des hostas et des fougères installés début juillet avec un paillage léger en tontes de pelouse.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Plongeon assuré ! Hostas et fougères sont des plantes de sous-bois humide : un talus calcaire brûlant planté en juillet les condamne en quelques jours.",
          },
          {
            id: 'fm-07-s1-b',
            label:
              'Des camélias et azalées en terre de bruyère rapportée, plantés en plein vent début août.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker calcaire ! Ces acidophiles détestent le sol calcaire, le mistral sec et le plein cagnard estival.",
          },
          {
            id: 'fm-07-s1-c',
            label:
              'Des astilbes et des myosotis arrosés chaque après-midi pour compenser la sécheresse de la pierre.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough assoiffé ! Forcer des vivaces de berge sur une rocaille brûlante gaspille des centaines de litres d'eau pour un résultat toujours fragile.",
          },
          {
            id: 'fm-07-s1-d',
            label:
              'Des cistes, santolines, romarins rampants et hélichryses installés en automne pour s’enraciner avant l’été.',
            isCorrect: true,
            feedback:
              "Parfait sur le fairway ! Leurs feuillages aromatiques ou argentés limitent la transpiration, et la plantation automnale ancre leurs racines grâce aux pluies d'octobre-novembre.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Composer une rocaille méditerranéenne autonome',
      protocol:
        "Privilégiez les espèces xérophytes de garrigue : cistes (Cistus albidus, C. × purpureus), santoline petit-cyprès, romarin rampant, immortelle d'Italie (Helichrysum italicum), thym, euphorbe des garrigues et lavande. Plantez de petits godets (reprise plus rapide et pivot racinaire plus profond) entre octobre et fin novembre, puis paillez de gravier clair.",
      precaution:
        "Évitez de bêcher trop profondément ou d'enrichir la terre au compost : un sol trop riche rend ces plantes molles, sensibles au gel et courtes en durée de vie. Suivez l'arrosage modérément le premier été seulement, puis laissez faire la pluie.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-08',
    courseId: 'fleurs-massifs-sud',
    par: 3,
    distanceMeters: 170,
    topicKey: 'iris-barbus-division',
    title: 'Diviser des iris barbus qui fleurissent moins',
    categoryLabel: 'Bulbes & Rhizomes',
    scenario:
      "Votre bordure d'iris barbus (Iris germanica) forme désormais un tapis serré de vieux rhizomes enchevêtrés le long de l'allée ensoleillée, et les grandes fleurs veloutées se font beaucoup plus rares depuis deux printemps.",
    steps: [
      {
        stepTitle: 'Coup de départ : saison et profondeur de replantation',
        prompt:
          'Quand et comment replantez-vous les éclats d’iris pour retrouver une floraison généreuse ?',
        caddieHint:
          'Dans le Sud, le rhizome de l’iris barbu adore cuire doucement au soleil juste à la surface du sol.',
        options: [
          {
            id: 'fm-08-s1-a',
            label:
              'En été après la floraison (juillet-août), en gardant les jeunes éclats sains replantés le rhizome à fleur de terre.',
            isCorrect: true,
            feedback:
              "Magnifique fer 7 au mât ! Le repos estival permet une cicatrisation rapide, et un rhizome « le dos au soleil » sans enterrement profond garantit l'induction florale.",
          },
          {
            id: 'fm-08-s1-b',
            label:
              'En plein novembre, en enterrant chaque rhizome à 15 cm sous une épaisse couverture de compost humide.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle d'eau fatal ! Enterrés profondément sous un paillage humide avant l'hiver, les rhizomes pourrissent rapidement et refusent absolument de fleurir.",
          },
          {
            id: 'fm-08-s1-c',
            label:
              'Pendant le plein bouton d’avril, en conservant uniquement les vieux tronçons ligneux du centre de la touffe.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Mauvais lie dans le bunker ! Diviser en pleine montée de sève compromet la floraison, et les vieux rhizomes centraux épuisés ne produisent plus guère de hampes.",
          },
          {
            id: 'fm-08-s1-d',
            label:
              'À l’ombre fraîche d’un laurier-sauce, en laissant tout le feuillage long non taillé pour ne pas perturber la touffe.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough ombragé ! L'iris barbu exige un plein soleil brûlant pour fleurir, et raccourcir l'éventail de feuilles à 15 cm évite la déshydratation et la prise au mistral.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Diviser et replanter les iris barbus (Iris germanica)',
      protocol:
        "Divisez tous les 3 à 4 ans, de juillet à fin août (4 à 6 semaines après la floraison). Soulevez la touffe à la fourche-bêche, jetez les vieux rhizomes creux ou mous du centre, et conservez les jeunes éclats périphériques fermes portant un éventail de feuilles. Raccourcissez les feuilles en biseau à 12–15 cm et les racines d'un tiers. Laissez sécher les coupes quelques heures à l'ombre puis replantez à 30–40 cm d'écart, rhizome affleurant orienté vers le soleil.",
      precaution:
        "Ne recouvrez jamais les rhizomes de paillage organique et n'arrosez que modérément après la reprise en plein soleil. Portez des gants si vous avez la peau sensible : la sève fraîche peut irriter légèrement. Si vous repérez des trous ou galeries suspects dans un rhizome, écartez-le et éliminez-le.",
      approaches: ['Jardin naturel'],
    },
  },

  // =========================================================================
  // PAR 4 — 16 cas (fm-09 à fm-24) · 2 étapes · 310–395 m
  // =========================================================================
  {
    id: 'fm-09',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 340,
    topicKey: 'rosier-taches-noires-marsonia',
    title: 'Rosiers : la maladie des taches noires (marsonia)',
    categoryLabel: 'Maladies des Rosiers',
    scenario:
      "Après quelques orages doux de fin de printemps suivis de matins humides, le feuillage bas de vos rosiers près du bassin se ponctue de taches noires arrondies aux bords frangés, vite entourées d'un halo jaune. Les feuilles tombent une à une au pied.",
    steps: [
      {
        stepTitle: 'Étape 1 : diagnostic & assainissement sanitaire',
        prompt:
          'Quel premier réflexe sanitaire stoppe la propagation des spores de marsonia ?',
        caddieHint:
          'Les spores hivernent et rebondissent depuis le sol humide vers les feuilles basses à chaque éclaboussure.',
        options: [
          {
            id: 'fm-09-s1-a',
            label:
              'Laisser les feuilles tombées former un tapis naturel sous le rosier et arroser au jet large chaque soir.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle d'eau ! Les éclaboussures sur les feuilles mortes contaminées propulsent directement les spores fongiques sur le feuillage sain du dessus.",
          },
          {
            id: 'fm-09-s1-b',
            label:
              'Ramasser et évacuer les feuilles tachées (tombées et très atteintes) et cesser totalement de mouiller le feuillage.',
            isCorrect: true,
            feedback:
              "Superbe mise en jeu ! Supprimer la source de spores et garder les feuilles sèches casse net le cycle de Diplocarpon rosae sans aucune chimie agressive.",
          },
          {
            id: 'fm-09-s1-c',
            label:
              'Composter à froid toutes les feuilles malades avec les épluchures de cuisine pour nourrir le rosier l’an prochain.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Mauvaise sortie dans le rough ! Un compost domestique ne chauffe pas assez pour détruire les spores de marsonia, qui reviendront infecter le massif au printemps suivant.",
          },
          {
            id: 'fm-09-s1-d',
            label:
              'Donner immédiatement une forte dose d’engrais azoté pour forcer de nouvelles feuilles en plein été.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Enlisement dans le bunker ! L'azote produit des tissus tendres et gorgés d'eau, encore plus vulnérables aux champignons comme le marsonia.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : fortifier naturellement et prévenir le retour',
        prompt:
          'Une fois le massif assaini, quelle mesure préventive naturelle renforce vos rosiers ?',
        caddieHint:
          'Pensez à la silice végétale, à la circulation d’air et à la barrière entre la terre et le feuillage bas.',
        options: [
          {
            id: 'fm-09-s2-a',
            label:
              'Pulvériser une décoction de prêle diluée hors soleil, aérer le centre par la taille et pailler proprement au pied.',
            isCorrect: true,
            feedback:
              "Birdie magistral ! La silice de la prêle raffermit les tissus foliaires, le paillage limite les éclaboussures depuis le sol et l'aération sèche vite la rosée matinale.",
          },
          {
            id: 'fm-09-s2-b',
            label:
              'Rapprocher d’autres rosiers et arbustes serrés autour du pied pour créer un microclimat ombragé et confinant.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough étouffant ! La stagnation d'air humide multiplie les attaques de marsonia et d'oïdium en gardant les feuilles mouillées pendant des heures.",
          },
          {
            id: 'fm-09-s2-c',
            label:
              'Badigeonner massivement le sol à la bouillie bordelaise chaque quinzaine pour stériliser définitivement la terre.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Pollution de l'obstacle d'eau ! Le cuivre est un métal lourd qui s'accumule durablement dans le sol et nuit à la vie microbienne et aux vers de terre.",
          },
          {
            id: 'fm-09-s2-d',
            label:
              'Retirer tout paillage et biner violemment jusqu’au tronc juste après chaque pluie pour enterrer les spores.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker racinaire ! La terre nue projette davantage d'éclaboussures contaminées sur les feuilles basses et le binage profond blesse les racines superficielles du rosier.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Rosiers et marsonia (taches noires)',
      protocol:
        "À la moindre alerte : ramassez toutes les feuilles tombées et ôtez les folioles les plus atteintes (déchetterie ou poubelle déchets verts, jamais en compost froid). Arrosez strictement au pied le matin. En prévention douce, pulvérisez une décoction de prêle des champs diluée (10 à 20 %) le soir tous les 15 jours en période humide, et maintenez un paillage sain (BRF mûr ou paillette) qui fait écran aux éclaboussures.",
      precaution:
        "Désinfectez toujours le sécateur à l'alcool après la taille d'un rosier touché. Pour les futures plantations, privilégiez les variétés modernes labellisées résistantes aux maladies (ex. ADR) et espacez suffisamment les pieds en exposition ensoleillée et ventilée.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-10',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 325,
    topicKey: 'rosier-oidium',
    title: 'Rosiers : feutrage blanc d’oïdium',
    categoryLabel: 'Maladies des Rosiers',
    scenario:
      "Sur un rosier grimpant adossé à une façade abritée du mistral, les journées chaudes et les nuits plus fraîches de mai font apparaître un duvet blanc farineux sur les jeunes feuilles qui se gondolent, et certains boutons refusent de s'ouvrir.",
    steps: [
      {
        stepTitle: 'Étape 1 : lire les conditions qui favorisent ce champignon',
        prompt:
          'Quel diagnostic explique le mieux cette attaque d’oïdium (« maladie du blanc ») ?',
        caddieHint:
          'Contrairement au mildiou, l’oïdium n’a pas besoin de pluie battante : il aime les contrastes thermiques et l’air immobile.',
        options: [
          {
            id: 'fm-10-s1-a',
            label:
              'Un manque de soleil total causé par un sol trop acide et trop pauvre en azote.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker ! À l'inverse, l'excès d'azote produit de jeunes pousses molles adorées par l'oïdium, et le champignon prospère aussi en mur ensoleillé mal ventilé.",
          },
          {
            id: 'fm-10-s1-b',
            label:
              'Des écarts thermiques jour/nuit, une atmosphère confinée humide sans pluie battante et des pousses trop tendres.',
            isCorrect: true,
            feedback:
              "Lecture parfaite du parcours ! L'oïdium germe dans la fraîcheur nocturne humide contre un mur abrité et adore les tissus gorgés d'azote.",
          },
          {
            id: 'fm-10-s1-c',
            label:
              'Des morsures nocturnes d’escargots qui laissent un ruban de mucus poudreux sur les boutons.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Les escargots perforent les feuilles et laissent des traces brillantes argentées, jamais un feutrage blanc farineux déformant les bourgeons.",
          },
          {
            id: 'fm-10-s1-d',
            label:
              'Un dépôt calcaire laissé par l’évaporation du vent marin et absolument impossible à contenir.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Faux obstacle ! Le calcaire ne fait pas gondoler les jeunes feuilles ni avorter les boutons floraux : il s'agit bien du mycélium vivant de l'oïdium.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : traitement doux et équilibre du rosier',
        prompt:
          'Quelle intervention naturelle cible le mieux cet oïdium sans brûler le feuillage ?',
        caddieHint:
          'Modifiez légèrement le pH de surface des feuilles avec un remède doux, toujours hors soleil brûlant.',
        options: [
          {
            id: 'fm-10-s2-a',
            label:
              'Pulvériser du lait écrémé dilué à 10 % (ou bicarbonate modéré 3 g/L + savon noir) le soir après retrait des pousses très atteintes.',
            isCorrect: true,
            feedback:
              "Parfait dans le trou ! Ces solutions naturelles perturbent la germination du mycélium sans toxicité, surtout complétées par une bonne aération de la ramure.",
          },
          {
            id: 'fm-10-s2-b',
            label:
              'Appliquer du bicarbonate pur à 40 g/L en plein soleil de midi pour décaper vigoureusement les feuilles.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Grosse brûlure dans le bunker ! Un surdosage en bicarbonate brûle le feuillage et finit par alcaliniser et saliniser la terre au pied du rosier.",
          },
          {
            id: 'fm-10-s2-c',
            label:
              'Effectuer un soufrage massif en pleine canicule par 34 °C afin de stopper instantanément la poudre blanche.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Alerte phytotoxicité ! Au-delà de 25–28 °C, le soufre devient très caustique pour les feuilles et les pétales, provoquant de graves brûlures.",
          },
          {
            id: 'fm-10-s2-d',
            label:
              'Doubler les apports d’engrais liquide riche en azote pour que le rosier pousse plus vite que le champignon.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Retour au rough ! Plus la sève est azotée et tendre, plus l'oïdium dispose d'une nourriture abondante pour exploser sur les nouveaux rameaux.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Contenir l’oïdium du rosier naturellement',
      protocol:
        "Coupez et évacuez les extrémités les plus déformées. Aérez les charpentières (sans plaquer trop étroitement le grimpant contre un mur brûlant : écartez le treillage de 10 cm). Le soir à la fraîche, pulvérisez soit du lait écrémé dilué à 10 % dans l'eau de pluie, soit 3 à 5 g/L de bicarbonate de soude + une noisette de savon noir liquide (mouillant), renouvelé après une pluie.",
      precaution:
        "Ne dépassez jamais 5 g/L de bicarbonate et testez d'abord sur une feuille : un excès brûle les bourgeons. Le soufre mouillable (autorisé au jardin bio) doit impérativement être évité par forte chaleur (> 25–28 °C) et en période de floraison active.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-11',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 355,
    topicKey: 'lavande-vieux-bois',
    title: 'Lavande qui se dégarnit du pied',
    categoryLabel: 'Taille & Arbustes secs',
    scenario:
      "Votre vieille lavande du bord de l'allée a étiré de longues branches noueuses et grises, dénudées à la base et seulement coiffées d'un petit toupet vert au bout. On vous conseille de « tout raser court à 15 cm » pour la rajeunir.",
    steps: [
      {
        stepTitle: 'Étape 1 : comprendre la limite physiologique du bois',
        prompt:
          'Que risque-t-il d’arriver si vous rabattez brutalement cette lavande dans le vieux bois nu ?',
        caddieHint:
          'Contrairement à un olivier ou à un laurier-sauce, la lavande garde très peu de bourgeons dormants sur ses vieilles branches nues.',
        options: [
          {
            id: 'fm-11-s1-a',
            label:
              'Elle va émettre en deux semaines un buisson compact et vigoureux directement depuis la souche sèche.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker fatal ! La lavande ne reperce quasiment jamais sur le vieux bois dépourvu de feuilles vertes : une coupe rase signe souvent son arrêt de mort.",
          },
          {
            id: 'fm-11-s1-b',
            label:
              'Elle risque fortement de ne pas repartir et de sécher définitivement faute de bourgeons verts sur le vieux bois.',
            isCorrect: true,
            feedback:
              "Bravo, erreur classique évitée ! Les vieilles branches nues de la lavande perdent leur capacité de régénération : il faut toujours garder du feuillage actif.",
          },
          {
            id: 'fm-11-s1-c',
            label:
              'Elle va simplement changer de couleur pour devenir blanche l’été suivant avant de retrouver sa vigueur.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! La couleur des épis est liée à la génétique de la variété, pas à la sévérité de la coupe sur le bois.",
          },
          {
            id: 'fm-11-s1-d',
            label:
              'Un arrosage massif avec de l’engrais complet suffira à faire bourgeonner le vieux tronc nu sans risque.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle d'eau ! L'eau et l'engrais en excès font pourrir les racines de la lavande et ne réveillent aucun bourgeon inexistant sur le vieux bois.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : sauver la relève intelligemment',
        prompt:
          'Quelle est la meilleure conduite face à cette vieille touffe trop lignifiée ?',
        caddieHint:
          'Sauvez les gènes de la touffe ou taillez doucement sans jamais mordre le bois gris.',
        options: [
          {
            id: 'fm-11-s2-a',
            label:
              'Prélever des boutures semi-aoûtées sur les jeunes pousses vertes en août pour remplacer le pied vieillissant, ou tailler seulement dans la partie feuillue.',
            isCorrect: true,
            feedback:
              "Superbe par en douceur ! Bouturer les jeunes rameaux perpétue gratuitement votre lavande avant de replanter un pied compact qui sera taillé régulièrement dès sa première année.",
          },
          {
            id: 'fm-11-s2-b',
            label:
              'Recouvrir tout le vieux bois nu avec 25 cm de terreau humide pour forcer l’émission de racines aériennes.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Asphyxie assurée ! Enterrer le collet et le bois de la lavande sous un terreau humide provoque rapidement la pourriture du pied.",
          },
          {
            id: 'fm-11-s2-c',
            label:
              'Rabattre un côté entier à ras en plein gel de janvier puis couper l’autre moitié en plein cagnard d’août.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker hivernal ! En plus de couper dans le vieux bois, tailler juste avant les fortes gelées expose la plante au dépérissement.",
          },
          {
            id: 'fm-11-s2-d',
            label:
              'Abandonner toute taille pendant encore cinq ans pour que le pied forme une petite liane fleurie.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough dégarni ! Sans taille annuelle, la lavande s'écarte, se fend sous le mistral et finit par ne plus fleurir que sur des extrémités sèches.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Éviter le dépérissement de la lavande dégarnie',
      protocol:
        "Règle d'or : ne taillez JAMAIS dans le bois nu et gris d'une lavande. Sur un vieux pied ouvert, ne raccourcissez que la zone portant encore des feuilles vertes (ou remplacez-le après avoir réalisé quelques boutures semi-aoûtées en août). Pour une jeune lavande, taillez en boule chaque été juste après la floraison pour qu'elle reste dense pendant 10 à 12 ans.",
      precaution:
        "Évitez les arrosages fréquents, les sols argileux lourds et les engrais azotés qui font pousser des tiges longues et cassantes favorisant le bois nu prématuré. Un paillage de gravier calcaire clair prolonge nettement sa longévité.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-12',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 378,
    topicKey: 'bougainvillier-pot-floraison',
    title: 'Bougainvillier en pot : feuilles sans fleurs',
    categoryLabel: 'Terrasse & Potées',
    scenario:
      "Votre bougainvillier en pot sur le balcon produit un feuillage vert exubérant et des tiges vigoureuses qui grimpent partout… mais pas une seule bractée magenta ni violette depuis juin.",
    steps: [
      {
        stepTitle: 'Étape 1 : diagnostiquer le trop-plein de confort',
        prompt:
          'Quelle cause explique le plus souvent ce « tout feuillage, zéro fleur » chez le bougainvillier ?',
        caddieHint:
          'Dans son pays d’origine, un bougainvillier généreux fleurit sous le soleil ardent avec une nourriture sobre.',
        options: [
          {
            id: 'fm-12-s1-a',
            label:
              'Un pot trop étroit où les racines manquent d’espace et ont besoin d’être rempotées chaque printemps dans un bac géant.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Erreur dans le rough ! Le bougainvillier aime au contraire être un peu à l'étroit dans son pot : un bac surdimensionné l'incite à faire des racines et des feuilles.",
          },
          {
            id: 'fm-12-s1-b',
            label:
              'Un excès d’azote et d’arrosages (ou un manque de plein soleil), qui stimule les feuilles au détriment des bractées.',
            isCorrect: true,
            feedback:
              "Lecture chirurgicale ! Trop choyé en eau et en azote, ou placé à mi-ombre, le bougainvillier préfère fabriquer du bois vert plutôt que de fleurir.",
          },
          {
            id: 'fm-12-s1-c',
            label:
              'Un excès de soleil direct sur la terrasse qui empêche les fleurs de prendre leur couleur vive.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker à l'ombre ! Le bougainvillier est un vrai fils du soleil : sans au moins 6 heures de plein soleil brûlant par jour, il refuse de colorer ses bractées.",
          },
          {
            id: 'fm-12-s1-d',
            label:
              'Un manque de vaporisations quotidiennes sur le feuillage et une soucoupe trop sèche sous le pot.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle d'eau ! Laisser de l'eau stagner dans la soucoupe asphyxie les racines et accentue encore la pousse végétative ou la pourriture.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : réveiller les bractées colorées',
        prompt:
          'Quel réglage cultural déclenche le retour de la floraison sur cette terrasse plein sud ?',
        caddieHint:
          'Donnez-lui un léger rythme sec/humide, de la lumière franche et un engrais orienté floraison.',
        options: [
          {
            id: 'fm-12-s2-a',
            label:
              'Mettre en plein soleil, laisser sécher la surface du substrat entre deux arrosages et apporter un engrais riche en potasse et pauvre en azote.',
            isCorrect: true,
            feedback:
              "Magnifique birdie ! Un léger stress hydrique maîtrisé combiné à la lumière intense et au potassium déclenche rapidement une explosion de bractées.",
          },
          {
            id: 'fm-12-s2-b',
            label:
              'Doubler les arrosages quotidiens et ajouter du purin d’ortie pur toutes les semaines pour le booster.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Double bogey humide ! Le purin d'ortie est très riche en azote : avec beaucoup d'eau, vous obtiendrez une jungle verte… toujours sans fleurs.",
          },
          {
            id: 'fm-12-s2-c',
            label:
              'Le déplacer derrière un rideau de bambous à l’ombre fraîche et couper toutes les jeunes pousses au ras du tronc en juillet.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker obscur ! Privé de soleil et de ses jeunes rameaux florifères de l'année, le bougainvillier ne pourra pas former de bractées estivales.",
          },
          {
            id: 'fm-12-s2-d',
            label:
              'Transplanter la motte dans une terre de bruyère pure conservée constamment détrempée.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough asphyxiant ! Ce grimpant exige un substrat drainant classique (terreau + sable/pouzzolane), pas une terre tourbeuse gorgée d'eau.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Faire fleurir généreusement un bougainvillier en pot',
      protocol:
        "Exposez-le au plein soleil (au moins 6 à 8 h/jour) contre un mur chaud abrité du mistral violent. Utilisez un pot terre cuite juste ajusté et bien drainé. Arrosez copieusement puis laissez sécher les 3–4 premiers centimètres avant l'apport suivant (sans faire flétrir totalement la plante) ; videz toujours la soucoupe. Apportez un engrais naturel pauvre en azote et plus riche en potassium/phosphore (ex. engrais floraison bio ou cendre tamisée très modérée) d'avril à août. Taillez modérément en fin d'hiver pour ramifier.",
      precaution:
        "Rusticité limitée (environ -2 à -5 °C selon les cultivars, B. specto-glabra étant un peu plus rustique) : protégez d'un voile P17 ou rentrez en pièce lumineuse fraîche (8–12 °C) hors gel dès les nuits froides. Attention aux épines acérées : portez des gants solides lors de la taille.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-13',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 348,
    topicKey: 'jasmin-etoile-feuillage',
    title: 'Jasmin étoilé : feuilles rouges ou jaunes',
    categoryLabel: 'Plantes grimpantes',
    scenario:
      "Votre jasmin étoilé (Trachelospermum jasminoides) tapisse la pergola, mais vous observez deux phénomènes à deux saisons différentes : certaines vieilles feuilles virent au rouge cuivré en hiver, tandis qu'au printemps les jeunes feuilles deviennent jaunes entre des nervures restées vertes.",
    steps: [
      {
        stepTitle: 'Étape 1 : différencier un réflexe normal d’une carence',
        prompt:
          'Comment interprétez-vous ces deux colorations du feuillage ?',
        caddieHint:
          'Observez l’âge des feuilles et le dessin précis des nervures vertes.',
        options: [
          {
            id: 'fm-13-s1-a',
            label:
              'Les deux signes trahissent un virus mortel incurable qui impose d’arracher aussitôt toute la pergola.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Panique inutile dans le bunker ! Aucun des deux symptômes n'est viral ni fatal : le jasmin étoilé réagit simplement à son climat et à la chimie du sol.",
          },
          {
            id: 'fm-13-s1-b',
            label:
              'Le rougissement hivernal est un réflexe naturel au froid sec, alors que le jaunissement internervaire des jeunes feuilles traduit une chlorose ferrique.',
            isCorrect: true,
            feedback:
              "Diagnostic d'orfèvre ! Les pigments rouges (anthocyanes) protègent les feuilles en hiver, tandis que la chlorose indique un fer bloqué par le calcaire ou l'asphyxie racinaire.",
          },
          {
            id: 'fm-13-s1-c',
            label:
              'Le rougissement hivernal signale un manque grave d’arrosage estival, et le jaunissement des jeunes feuilles une attaque de cochenilles.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Les cochenilles provoquent du miellat collant et de la fumagine noire, pas une décoloration régulière entre des nervures bien vertes.",
          },
          {
            id: 'fm-13-s1-d',
            label:
              'Les feuilles rouges indiquent qu’il faut tailler court en janvier, et les jaunes qu’il faut doubler l’arrosage à l’eau du robinet.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Piège d'eau calcaire ! Arroser davantage avec une eau dure et tailler en plein froid aggrave à la fois la chlorose ferrique et le stress hivernal.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : agir juste selon la saison',
        prompt:
          'Quel plan de soin appliquez-vous face à la chlorose printanière et aux feuilles rougies d’hiver ?',
        caddieHint:
          'Sur la chlorose en sol calcaire, commencez par vérifier le drainage et la qualité de l’eau d’arrosage.',
        options: [
          {
            id: 'fm-13-s2-a',
            label:
              'Ne pas tailler les feuilles rouges d’hiver ; au printemps, améliorer le drainage, arroser à l’eau de pluie si possible et apporter compost mûr ou chélate de fer doux si besoin.',
            isCorrect: true,
            feedback:
              "Parfait dans le trou ! Les feuilles rougies reverdissent souvent seules aux beaux jours, et l'eau douce + drainage libèrent rapidement l'assimilation du fer.",
          },
          {
            id: 'fm-13-s2-b',
            label:
              'Arracher toutes les feuilles rouges en février et arroser le pied au vinaigre blanc pur chaque semaine pour casser le calcaire.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker corrosif ! Retirer les feuilles affaiblit la plante avant le printemps et le vinaigre pur brûle directement les radicelles.",
          },
          {
            id: 'fm-13-s2-c',
            label:
              'Enfoncer une poignée de clous rouillés au pied puis saturer la soucoupe d’eau du robinet pour dissoudre le fer.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle d'eau rouillée ! Le fer métallique des clous n'est pas assimilable en sol calcaire, et l'eau stagnante asphyxie davantage les racines.",
          },
          {
            id: 'fm-13-s2-d',
            label:
              'Épandre de la chaux horticole au pied au printemps afin de rehausser le pH de la motte.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Grosse déviation dans le rough ! La chaux élève encore le pH et aggrave fortement le blocage du fer (chlorose calcaire).",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Jasmin étoilé : décrypter le feuillage rouge ou jaune',
      protocol:
        "En hiver, les feuilles bronze/rouges exposées au vent froid ou au soleil rasant sont normales : laissez-les en place, la plupart reverdissent ou tombent naturellement au printemps. En cas de chlorose (limbe jaune, nervures vertes sur jeunes pousses), vérifiez d'abord que le pot ou le sol draine bien, privilégiez l'eau de pluie, surfacez au compost mûr et, si besoin en sol très calcaire, faites un apport modéré de chélate de fer adapté (forme EDDHA en sol basique, dosé selon l'étiquette).",
      precaution:
        "La sève laiteuse du Trachelospermum jasminoides (famille des Apocynacées) est légèrement irritante pour la peau et les yeux : portez des gants et nettoyez votre sécateur après taille. Rustique jusqu'à environ -10 à -12 °C une fois bien installé en pleine terre.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-14',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 330,
    topicKey: 'agapanthe-refus-floraison',
    title: 'Agapanthes qui boudent la floraison',
    categoryLabel: 'Vivaces & Potées',
    scenario:
      "Vos agapanthes en grands bacs débordent d'un beau feuillage rubané vert profond sur la terrasse ombragée par la glycine… mais depuis deux étés, aucune ombelle bleue ne se dresse vers le ciel d'azur.",
    steps: [
      {
        stepTitle: 'Étape 1 : repérer les blocages typiques de l’agapanthe',
        prompt:
          'Quel trio de conditions empêche le plus souvent les agapanthes de produire leurs hampes bleues ?',
        caddieHint:
          'Cette Sud-Africaine fleurit quand ses racines sont un peu serrées et baignées de soleil.',
        options: [
          {
            id: 'fm-14-s1-a',
            label:
              'Un manque de soleil direct, des pots trop grands (ou division trop récente) et un excès d’azote.',
            isCorrect: true,
            feedback:
              "En plein milieu du fairway ! L'agapanthe fleurit mieux à l'étroit, en plein soleil (6 h minimum) et sans être gavée d'engrais vert feuillage.",
          },
          {
            id: 'fm-14-s1-b',
            label:
              'Un excès de soleil provençal qui brûle les bourgeons souterrains et un pot devenu trop serré.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker à l'envers ! L'agapanthe adore le plein soleil et fleurit justement avec ardeur lorsque ses racines tapissent bien le contenant.",
          },
          {
            id: 'fm-14-s1-c',
            label:
              'Un manque d’arrosage hivernal copieux pendant la période de repos végétatif.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle d'eau hivernal ! Arroser copieusement les agapanthes au froid en hiver fait pourrir leurs racines charnues et réduit encore la floraison.",
          },
          {
            id: 'fm-14-s1-d',
            label:
              'L’absence de taille rase du feuillage persistant chaque fin novembre avant l’hiver.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Raser les feuilles saines d'une agapanthe persistante la prive des réserves nécessaires pour bâtir les hampes de l'été suivant.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : relancer les ombelles dès la belle saison',
        prompt:
          'Que mettez-vous en place dès le printemps pour revoir fleurir vos agapanthes ?',
        caddieHint:
          'Pensez lumière, pot juste dimensionné, potassium doux et patience après une division.',
        options: [
          {
            id: 'fm-14-s2-a',
            label:
              'Rempoter immédiatement dans un bac deux fois plus grand avec un terreau riche en azote et couper la moitié des racines.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker assuré ! Un grand pot + une taille racinaire renvoient la plante dans un cycle de reconstruction foliaire qui retarde encore la floraison d'un ou deux ans.",
          },
          {
            id: 'fm-14-s2-b',
            label:
              'Déplacer les pots au plein soleil, conserver leur contenant ajusté, apporter un peu de compost mûr/potasse et arroser avec mesure en été.',
            isCorrect: true,
            feedback:
              "Birdie azur ! La lumière franche et une alimentation équilibrée réveilleront les tiges florales, surtout si vous laissez le collet bien en surface.",
          },
          {
            id: 'fm-14-s2-c',
            label:
              'Submerger la soucoupe en permanence de mai à septembre et pulvériser du purin de consoude pur sur les feuilles.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Excès d'eau ! L'eau stagnante asphyxie les racines charnues de l'agapanthe ; les engrais végétaux s'utilisent au sol et fortement dilués.",
          },
          {
            id: 'fm-14-s2-d',
            label:
              'Diviser la touffe chaque année en petits éclats individuels pour les « rajeunir » en continu.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Piège classique du rough ! Après chaque division, l'agapanthe boude souvent la floraison pendant au moins une saison. Ne divisez que tous les 5 à 7 ans.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Réveiller la floraison des agapanthes',
      protocol:
        "Offrez-leur au moins 6 heures de soleil direct par jour, dans un pot en terre cuite drainant où les racines sont légèrement serrées (ne rempotez que lorsqu'elles menacent vraiment de fendre le pot). Plantez le collet/couronne juste au niveau du sol. Au printemps, apportez un simple surfaçage de compost mûr ou un engrais naturel orienté floraison (potasse). Arrosez régulièrement en pousse estivale sans soucoupe pleine, puis espacez nettement en hiver.",
      precaution:
        "Notez qu'une agapanthe issue de semis met souvent 3 à 4 ans avant sa première fleur. Les variétés persistantes sont moins rustiques (vers -5 à -7 °C) que les caduques (souvent jusqu'à -10 à -12 °C) : protégez les pots en cas de gel sec ou mistral glacial.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-15',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 362,
    topicKey: 'hibiscus-acariens-ete',
    title: 'Hibiscus envahi d’acariens par été sec',
    categoryLabel: 'Ravageurs de Terrasse',
    scenario:
      "Contre le mur blanc de la loggia où la chaleur réverbère sans un souffle d'air, votre hibiscus rose-sinensis perd de son éclat : le dessus des feuilles se parsème de minuscules piqûres claires décolorées et de fines toiles soyeuses tapissent le revers.",
    steps: [
      {
        stepTitle: 'Étape 1 : identifier les responsables microscopiques',
        prompt:
          'Quel ravageur prospère dans cette atmosphère chaude, sèche et confinée ?',
        caddieHint:
          'Regardez sous la feuille avec une loupe : de minuscules araignées rouges/jaunâtres tissent de fins fils entre les nervures.',
        options: [
          {
            id: 'fm-15-s1-a',
            label:
              'Un mildiou aérien favorisé par les pluies diluviennes et le froid matinal de la loggia.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Hors cible ! Le mildiou se développe en fraîcheur humide et ne tisse jamais de fines toiles soyeuses sous les feuilles.",
          },
          {
            id: 'fm-15-s1-b',
            label:
              'Des acariens tétranyques (« araignées rouges »), favorisés par la chaleur sèche et le manque de ventilation.',
            isCorrect: true,
            feedback:
              "Coup droit impeccable ! Ces minuscules acariens piquent les cellules foliaires pour en sucer le contenu et adorent l'air brûlant et immobile des terrasses abritées.",
          },
          {
            id: 'fm-15-s1-c',
            label:
              'Des cochenilles à bouclier reconnaissables à leurs épaisses carapaces brunes cireuses sur les tiges.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Les cochenilles à bouclier forment des coques brunes dures accompagnées de miellat collant, sans voile soyeux fin.",
          },
          {
            id: 'fm-15-s1-d',
            label:
              'Une simple carence en calcaire due à un terreau trop riche en eau de pluie douce.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker trompeur ! Une carence ne produit jamais de toiles fines ni de ponctuations argentées caractéristiques de piqûres d'acariens.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : casser l’infestation sans chimie agressive',
        prompt:
          'Quelle action naturelle cible directement les acariens sur votre hibiscus ?',
        caddieHint:
          'Les tétranyques détestent l’humidité fraîche et les jets dirigés sous le revers des feuilles.',
        options: [
          {
            id: 'fm-15-s2-a',
            label:
              'Isoler la potée, doucher vigoureusement le revers des feuilles à l’eau douce le matin/soir, compléter si besoin par du savon noir doux et aérer la plante.',
            isCorrect: true,
            feedback:
              "Birdie éclatant ! L'eau fraîche déloge physiquement les acariens et brise l'air trop sec qu'ils affectionnent, tandis que le savon noir doux aide à détruire les foyers persistants.",
          },
          {
            id: 'fm-15-s2-b',
            label:
              'Traiter avec un insecticide pyréthrinoïde de synthèse en pleine chaleur pour éradiquer tout insecte sur la terrasse.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Double erreur dans l'eau ! La plupart des insecticides classiques épargnent les acariens tout en détruisant leurs prédateurs naturels — déclenchant une explosion encore pire.",
          },
          {
            id: 'fm-15-s2-c',
            label:
              'Placer le pot encore plus près de la vitre plein sud pour « cuire » les araignées rouges sous la chaleur.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "En plein bunker brûlant ! Plus l'air est chaud et confiné, plus le cycle de reproduction des acariens s'accélère (une génération en moins d'une semaine).",
          },
          {
            id: 'fm-15-s2-d',
            label:
              'Recouvrir entièrement la ramure d’un sac plastique transparent fermé en plein été pendant dix jours.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough étouffant ! Sous effet de serre estival, le feuillage de l'hibiscus grille littéralement en une seule après-midi.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Hibiscus et araignées rouges (acariens)',
      protocol:
        "Écartez l'hibiscus des autres potées saines. Emportez-le à l'ombre ou sous la douche tiède/fraîche et rincez soigneusement le revers des feuilles (protégez la terre avec un linge pour ne pas détremper le substrat). Répétez tous les 2–3 jours pendant deux semaines. Si l'attaque persiste, pulvérisez le soir une eau douce savonneuse (savon noir liquide à 2 %) sous le feuillage et rincez légèrement le lendemain matin.",
      precaution:
        "Évitez absolument les insecticides chimiques polyvalents qui tuent les acariens prédateurs naturels (comme Phytoseiulus persimilis) et provoquent une résistance. Écartez légèrement les pots des murs réverbérants en été et brumisez ponctuellement le feuillage non ensoleillé.",
      redFlag:
        "Surveillez aussi les plantes voisines de la loggia (dipladénia, citronnier en pot, figuier décoratif) : les acariens migrent rapidement d'une potée sèche à l'autre.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-16',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 315,
    topicKey: 'dipladenia-arrosage-hivernage',
    title: 'Dipladénia plein sud : arrosage et hivernage',
    categoryLabel: 'Terrasse & Potées',
    scenario:
      "Votre dipladénia (Mandevilla) illumine la rambarde de ses trompettes roses depuis mai. Mais voilà : une soucoupe pleine d'eau stagne depuis la dernière pluie, et les premières fraîcheurs d'octobre approchent dans la vallée du Rhône.",
    steps: [
      {
        stepTitle: 'Étape 1 : réussir l’arrosage estival de ses racines',
        prompt:
          'Comment arroser un dipladénia en pot pour éviter le jaunissement et la chute des feuilles ?',
        caddieHint:
          'Malgré son origine tropicale, il cache des racines tubéreuses qui stockent l’eau comme des réserves.',
        options: [
          {
            id: 'fm-16-s1-a',
            label:
              'Laisser sécher les 2 à 3 premiers centimètres de substrat entre deux arrosages et vider systématiquement la soucoupe.',
            isCorrect: true,
            feedback:
              "Plein fairway ! Ses racines épaisses stockent l'eau : cet équilibre prévient la pourriture racinaire tout en assurant une floraison continue jusqu'à l'automne.",
          },
          {
            id: 'fm-16-s1-b',
            label:
              'Maintenir 3 cm d’eau en permanence dans la soucoupe pour recréer la jungle humide de son pays d’origine.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle d'eau fatal ! En pot, l'eau stagnante prive les racines d'oxygène et déclenche très vite un jaunissement brutal suivi de pourriture du collet.",
          },
          {
            id: 'fm-16-s1-c',
            label:
              'N’arroser qu’une seule fois par mois en août, comme un cactus du désert adulte.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker trop aride ! En plein cagnard, une potée de dipladénia a tout de même besoin d'arrosages réguliers modérés pour renouveler ses fleurs.",
          },
          {
            id: 'fm-16-s1-d',
            label:
              'Arroser abondamment au jet glacé directement sur les trompettes épanouies chaque midi.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Mouiller les fleurs en plein soleil tache les pétales fragiles et gaspille l'eau par évaporation.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : passer l’hiver sans le perdre',
        prompt:
          'Comment hiverner votre dipladénia dès que les nuits fraîchissent sous 8–10 °C ?',
        caddieHint:
          'Le froid humide et les gelées lui sont fatals, mais une pièce surchauffée et sombre le fatigue autant.',
        options: [
          {
            id: 'fm-16-s2-a',
            label:
              'Le laisser dehors contre la rambarde exposée au mistral sous un simple sac plastique étanche.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker glacial ! Le dipladénia gèle dès 2 à 5 °C (surtout humide) et le plastique étanche ajoute la pourriture par condensation.",
          },
          {
            id: 'fm-16-s2-b',
            label:
              'Le descendre au garage obscur sans fenêtre et continuer de l’arroser copieusement chaque semaine.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Double piège humide ! Sans lumière ni chaleur douce, la plante ne boit presque rien : l'arrosage régulier pourrit inexorablement ses racines.",
          },
          {
            id: 'fm-16-s2-c',
            label:
              'Le rentrer avant les gelées dans une pièce lumineuse et fraîche (10–14 °C), loin des radiateurs, en espaçant fortement les arrosages.',
            isCorrect: true,
            feedback:
              "Birdie parfait ! La fraîcheur lumineuse lui offre un repos hivernal réparateur, prêt à repartir dès les premiers beaux jours d'avril.",
          },
          {
            id: 'fm-16-s2-d',
            label:
              'Le raser à 5 cm au-dessus de la terre dès la fin septembre et le poser directement contre un radiateur électrique.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough asséchant ! Une taille extrême trop précoce et l'air brûlant d'un radiateur provoquent le dessèchement complet et attirent les acariens.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Dipladénia (Mandevilla) : arrosage et hivernage',
      protocol:
        "En été : plein soleil ou léger ombrage brûlant aux heures extrêmes, terreau drainant (avec 20 % pouzzolane ou perlite), arrosage dès que les 2–3 premiers cm sont secs, soucoupe vidée. Dès octobre (quand les nuits descendent sous 8–10 °C), rentrez le pot dans une véranda ou pièce claire hors gel (10–14 °C). Réduisez l'arrosage à une fois toutes les 2 à 3 semaines environ, juste pour éviter que la motte ne devienne poussiéreuse. Taillez légèrement les longues lianes en mars.",
      precaution:
        "Sa sève laiteuse (Apocynacées) est irritante et toxique en cas d'ingestion : portez des gants lors de la taille et tenez les chutes hors de portée des animaux domestiques et des jeunes enfants. Ne le ressortez pas trop tôt au printemps : attendez les nuits durablement au-dessus de 10 °C.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-17',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 372,
    topicKey: 'succulentes-pourriture-drainage',
    title: 'Succulentes, sedums et agaves qui ramollissent',
    categoryLabel: 'Succulentes & Drainage',
    scenario:
      "Votre coupe en terre cuite garnie de sedums, echeverias et jeune agave — installée dans du simple terreau universel sans gravier — montre soudain des feuilles molles, jaunâtres et translucides à la base qui cèdent au toucher.",
    steps: [
      {
        stepTitle: 'Étape 1 : poser le bon diagnostic sur le ramollissement',
        prompt:
          'Que révèle une base molle, translucide et brunissante chez une succulente ou un agave ?',
        caddieHint:
          'Ne confondez pas une feuille un peu ridée par soif avec un tissu gonflé, mou et vitreux.',
        options: [
          {
            id: 'fm-17-s1-a',
            label:
              'Un manque sévère d’eau : il faut immédiatement immerger le pot pendant une heure dans un seau.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Naufrage assuré ! Des tissus mous et translucides signent l'excès d'eau, pas la soif : le bain achèverait la plante en quelques jours.",
          },
          {
            id: 'fm-17-s1-b',
            label:
              'Une pourriture racinaire et du collet due à un excès d’eau et à un substrat trop lourd et asphyxiant.',
            isCorrect: true,
            feedback:
              "Diagnostic net ! Le terreau pur garde trop d'humidité et d'humus autour des racines grasses : l'asphyxie ouvre la porte aux pourritures fongiques et bactériennes.",
          },
          {
            id: 'fm-17-s1-c',
            label:
              'Une attaque typique d’altises qui vident les feuilles par l’intérieur en plein soleil.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Les altises criblent les feuilles tendres de petits trous ronds (plutôt chez les brassicacées), sans ramollir le collet d'un agave.",
          },
          {
            id: 'fm-17-s1-d',
            label:
              'Une carence en azote qui oblige à fertiliser généreusement avec un engrais liquide géranium.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker ! Une succulente souffrant de pourriture n'absorbe plus rien : l'engrais brûle ses racines encore vivantes.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : sauver les parties saines et refaire le substrat',
        prompt:
          'Quel protocole de sauvetage maximise les chances de reprise de vos plantes grasses ?',
        caddieHint:
          'La cicatrisation à l’air sec (formation du cal) est l’étape secrète avant de replanter dans un mélange très minéral.',
        options: [
          {
            id: 'fm-17-s2-a',
            label:
              'Dépoter, couper au couteau propre jusqu’au tissu sain, laisser sécher 3 à 7 jours à l’ombre puis replanter dans un mélange à moitié minéral avant d’attendre pour arroser.',
            isCorrect: true,
            feedback:
              "Superbe sauvetage sur le green ! Le cal sec bloque la pourriture, et le mélange pauvre et drainant (pouzzolane, gravier, sable grossier) redonne de l'oxygène aux racines.",
          },
          {
            id: 'fm-17-s2-b',
            label:
              'Couper les parties pourries et replanter aussitôt les plaies humides dans un terreau neuf bien détrempé.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Rechute immédiate dans l'eau ! Une coupe fraîche plongée dans un terreau humide pourrit à coup sûr en 48 heures.",
          },
          {
            id: 'fm-17-s2-c',
            label:
              'Laisser la plante malade dans le même pot mais la placer à l’ombre humide sans rien couper ni rempoter.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! La pourriture progresse discrètement dans la tige et finit par gagner le cœur de la rosette.",
          },
          {
            id: 'fm-17-s2-d',
            label:
              'Recouvrir les plaies fraîches de cire chaude et replanter dans de l’argile pure de jardin.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker imperméable ! L'argile pure colle les racines dans un béton humide l'hiver et dur l'été, l'exact opposé d'un sol drainant.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Sauver succulentes, sedums et agaves de la pourriture',
      protocol:
        "Sortez les sujets du pot, secouez délicatement le terreau humide et supprimez au cutter désinfecté tout tissu noir, brun ou mou jusqu'à retrouver une chair ferme et claire. Laissez cicatriser à plat sur un papier à l'ombre sèche et ventilée 3 à 7 jours (formation d'un cal sec). Préparez un pot percé avec 50 % de terreau pauvre tamisé + 50 % de matière minérale drainante (pouzzolane fine, gravier calcaire/siliceux, sable grossier de rivière — pas de sable fin de plage !). Attendez 5 à 7 jours après rempotage avant un tout premier arrosage très léger.",
      precaution:
        "La sève de certains agaves et euphorbes succulentes est très irritante (dermatites et risques oculaires) : portez des gants épais et protégez vos yeux lors de la coupe. En hiver humide, abritez les pots de la pluie froide.",
      redFlag:
        "Si le cœur central d'un agave ou d'une rosette d'echeveria est entièrement noir et mou, la plante est perdue : récupérez seulement d'éventuels rejets ou feuilles saines pour bouturage et jetez le vieux terreau.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-18',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 388,
    topicKey: 'olivier-pot-terrasse',
    title: 'Olivier décoratif en pot sur la terrasse',
    categoryLabel: 'Terrasse & Potées',
    scenario:
      "Symbole de la Provence, votre olivier en pot trône fièrement à côté de la table en bois. Mais son vieux pot en plastique vernissé non percé commence à se fissurer, et vous souhaitez le réinstaller dans les règles de l'art.",
    steps: [
      {
        stepTitle: 'Étape 1 : choisir le bon contenant et préparer le drainage',
        prompt:
          'Quel ensemble pot/substrat convient le mieux à la longévité d’un olivier sur terrasse ?',
        caddieHint:
          'L’olivier craint bien davantage les pieds dans l’eau froide que la sécheresse passagère.',
        options: [
          {
            id: 'fm-18-s1-a',
            label:
              'Un grand bac en plastique étanche rempli à ras bord de tourbe pure pour garder une fraîcheur constante.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle asphyxiant ! Sans trou ni drainage minéral, les racines de l'olivier pourrissent vite dans la tourbe gorgée d'eau.",
          },
          {
            id: 'fm-18-s1-b',
            label:
              'Un pot en terre cuite épaisse percé (à peine plus grand), lit drainant au fond, substrat minéral drainant et pas de soucoupe pleine.',
            isCorrect: true,
            feedback:
              "Coup magistral ! La terre cuite laisse respirer les racines, stabilise la plante face au mistral et évite tout excès d'eau stagnant.",
          },
          {
            id: 'fm-18-s1-c',
            label:
              'Un cache-pot décoratif deux fois plus large sans perçage, tapissé de film plastique autour des racines.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker noyé ! Un contenant deux fois trop vaste retient une masse froide et humide que les racines ne savent pas assécher.",
          },
          {
            id: 'fm-18-s1-d',
            label:
              'Une vasque très plate remplie uniquement de terre de bruyère acide et posée à l’ombre du nord.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! L'olivier réclame du volume racinaire en profondeur, un sol neutre à calcaire et un bain de soleil généreux.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : entretien courant et surfaçage printanier',
        prompt:
          'Une fois rempoté, comment soignez-vous votre olivier en pot d’une année sur l’autre ?',
        caddieHint:
          'Le surfaçage remplace avantageusement les rempotages trop fréquents chez un grand sujet.',
        options: [
          {
            id: 'fm-18-s2-a',
            label:
              'Le laisser à mi-ombre humide et le dépoter entièrement chaque printemps pour rincer ses racines au jet.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Stress inutile dans l'eau ! L'olivier déteste les dépotages répétés et a besoin de plein soleil pour garder un feuillage argenté dense.",
          },
          {
            id: 'fm-18-s2-b',
            label:
              'Le placer plein soleil, arroser copieusement puis laisser sécher en surface, et pratiquer un simple surfaçage au compost mûr au printemps.',
            isCorrect: true,
            feedback:
              "Par élégant ! Renouveler les premiers centimètres de terreau enrichi chaque printemps nourrit l'arbre en douceur sans perturber son ancrage.",
          },
          {
            id: 'fm-18-s2-c',
            label:
              'Arrêter totalement de l’arroser d’avril à octobre sous prétexte qu’un olivier pousse sans eau dans la garrigue.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker desséché ! En pot, l'olivier n'a pas accès aux nappes ni aux fissures de roche profondes : sans arrosage raisonné l'été, il perd ses feuilles.",
          },
          {
            id: 'fm-18-s2-d',
            label:
              'Épandre un fort engrais gazon riche en azote chaque mois pour obtenir de grandes feuilles sombres en hiver.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough trop tendre ! L'excès d'azote produit une pousse fragile très sensible au gel hivernal, aux cochenilles et à la fumagine.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Cultiver un bel olivier décoratif en pot',
      protocol:
        "Choisissez un pot en terre cuite épaisse, lourd et bien percé, de diamètre supérieur de 4 à 6 cm seulement au précédent. Déposez 5 à 8 cm de graviers ou tessons au fond, puis un mélange drainant : 1/3 terre franche de jardin (non argileuse lourde), 1/3 bon terreau + 1/3 sable grossier/pouzzolane. Surélevez le pot sur des cales pour l'évacuation hivernale. Exposition plein soleil. Arrosez à fond puis attendez que les 3–5 premiers cm soient secs. Chaque printemps, faites un surfaçage sur 4 cm avec du compost mûr ; rempotez seulement tous les 3 à 4 ans.",
      precaution:
        "Un olivier en pot est plus sensible au froid qu'en pleine terre : protégez le pot (toile de jute/carton/bulle *autour du pot seul*, jamais sur le feuillage !) lors des gels annoncés sous -4 à -5 °C, surtout avec mistral sec. Surveillez les cochenilles à bouclier sur les jeunes rameaux intérieurs.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-19',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 392,
    topicKey: 'glycine-bignone-taille-floraison',
    title: 'Glycine sur pergola : des lianes mais aucune fleur',
    categoryLabel: 'Grimpantes & Taille',
    scenario:
      "Votre glycine enlace vigoureusement la pergola en fer forgé, offrant une ombre précieuse dès mai… mais elle lance chaque été d'interminables fouets verts jusqu'aux gouttières sans produire de grappes mauves parfumées.",
    steps: [
      {
        stepTitle: 'Étape 1 : comprendre ce qui détourne la glycine des fleurs',
        prompt:
          'Outre un jeune âge éventuel (sujet issu de semis), quelle erreur maintient cette glycine sans fleurs ?',
        caddieHint:
          'Comparez une liane qui file en longueur par excès de nourriture avec une ramure disciplinée pour former des éperons floraux.',
        options: [
          {
            id: 'fm-19-s1-a',
            label:
              'Un manque d’ombre fraîche : il faut recouvrir la pergola d’une canisse épaisse dès le printemps.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker ombragé ! La glycine a impérativement besoin de plein soleil pour initier ses boutons floraux l'été précédent.",
          },
          {
            id: 'fm-19-s1-b',
            label:
              'Un excès d’azote et l’absence de taille de fructification/floraison qui la laissent filer en longues tiges stériles.',
            isCorrect: true,
            feedback:
              "Belle lecture du green ! Une glycine trop nourrie en azote et jamais pincée canalise toute sa vigueur vers les tiges feuillues au lieu de former des bourgeons à fleurs.",
          },
          {
            id: 'fm-19-s1-c',
            label:
              'Un sol pas assez riche en eau stagnante qui l’empêche de développer de longues lianes de 5 mètres.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Contresens dans l'eau ! La glycine pousse justement trop en lianes ; c'est la surabondance et non la sobriété qui retarde sa floraison.",
          },
          {
            id: 'fm-19-s1-d',
            label:
              'L’absence de désherbage profond autour du tronc avec une bêche jusqu’à 40 cm de profondeur.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Bêcher profondément blesse inutilement les racines principales de la glycine sans remplacer la taille adaptée.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : adopter le double rendez-vous de taille',
        prompt:
          'Quel calendrier de taille réveille les grappes florales de la glycine ?',
        caddieHint:
          'Deux temps forts : une coupe d’été pour freiner les fouets verts, puis une coupe d’hiver courte sur les rameaux latéraux.',
        options: [
          {
            id: 'fm-19-s2-a',
            label:
              'Raser toutes les charpentières au niveau du tronc chaque automne juste avant les premières pluies.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker catastrophique ! Vous supprimez l'ensemble des bourgeons floraux déjà préparés pour le printemps suivant.",
          },
          {
            id: 'fm-19-s2-b',
            label:
              'En juillet-août, raccourcir les longues pousses de l’année à 5–6 bourgeons (~30–40 cm), puis en janvier-février les recouper à 2–3 bourgeons.',
            isCorrect: true,
            feedback:
              "Eagle sur la pergola ! Ce double pincement transforme les longs fouets stériles en courts éperons gonflés de boutons floraux bien exposés au soleil.",
          },
          {
            id: 'fm-19-s2-c',
            label:
              'Tailler court uniquement en avril juste au moment où les bourgeons commencent à s’ouvrir.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Erreur dans le rough ! Tailler au débourrement élimine précisément les grappes en formation et fait saigner inutilement la liane.",
          },
          {
            id: 'fm-19-s2-d',
            label:
              'Ne jamais tailler mais verser chaque été un engrais azoté liquide pour forcer la mise à fleurs.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle d'azote ! Cela renforce encore l'invasion de feuillage vers les tuiles et gouttières, sans une grappe de plus.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Glycine (et bignone) : tailler pour fleurir la pergola',
      protocol:
        "Pour la glycine (Wisteria) : bannissez l'azote. En juillet-août, réduisez les longs fouets latéraux de l'année à 30–40 cm (5 à 6 feuilles/yeux) afin de bloquer l'allongement et favoriser l'aoûtement. En janvier-février (hors fort gel), recoupez ces mêmes rameaux latéraux à 2–3 yeux pour former des bouquets floraux courts. (Si vous avez une bignone / Campsis : elle fleurit sur le bois de l'année — une seule taille courte des rameaux secondaires à 2–3 yeux en fin d'hiver suffit !)",
      precaution:
        "Privilégiez toujours une glycine greffée en pépinière (un sujet issu de semis peut mettre 8 à 12 ans avant de fleurir). Les graines (gousses velues) et toutes les parties de la glycine sont toxiques en cas d'ingestion. Veillez aussi à un support solide : son tronc tord les gouttières fragiles.",
      redFlag:
        "Gousses et graines de glycine toxiques : ramassez les gousses tombées au sol si de jeunes enfants ou des chiens jouent sous la pergola.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-20',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 320,
    topicKey: 'sauges-arbustives-taille',
    title: 'Sauges arbustives : taille et sobriété',
    categoryLabel: 'Vivaces & Arbustes secs',
    scenario:
      "Vos sauges arbustives rouges et bicolores (Salvia microphylla / greggii) ont fleuri sans relâche jusqu'à Noël. En janvier, malgré un soleil doux, quelques gelées blanches matinales blanchissent encore les feuilles sèches dans votre massif ensoleillé.",
    steps: [
      {
        stepTitle: 'Étape 1 : choisir le bon moment pour tailler après l’hiver',
        prompt:
          'Quand et comment taillez-vous vos sauges arbustives sans risquer de perdre la souche ?',
        caddieHint:
          'Les anciennes tiges sèches forment un bouclier naturel contre le gel humide de janvier-février.',
        options: [
          {
            id: 'fm-20-s1-a',
            label:
              'Tout raser à ras du sol dès la fin octobre afin que le massif paraisse « net » pendant l’hiver.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker glacial ! Sans leur manteau de vieilles tiges, le gel pénètre facilement dans la souche et l'eau entre dans les tiges creuses.",
          },
          {
            id: 'fm-20-s1-b',
            label:
              'Attendre la fin des dernières fortes gelées (fin février-mars selon secteur) pour rabattre d’un tiers à la moitié au-dessus des jeunes yeux verts.',
            isCorrect: true,
            feedback:
              "Coup d'expert ! Les pousses de base repartent aussitôt au soleil printanier, formant un dôme compact et florifère sans exposer le cœur au froid.",
          },
          {
            id: 'fm-20-s1-c',
            label:
              'Couper intégralement au niveau des racines à la pioche chaque printemps car elles ne repoussent jamais.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Grosse erreur dans le rough ! Ce sont des sous-arbrisseaux vivaces robustes qui repartent magnifiquement sur le jeune bois pendant de longues années.",
          },
          {
            id: 'fm-20-s1-d',
            label:
              'Arroser abondamment les tiges coupées à mi-janvier pour forcer un débourrement immédiat.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle gelé ! Les jeunes pousses tendres provoquées trop tôt gèlent au premier coup de mistral froid de février.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : conduire l’arrosage et prolonger les vagues de fleurs',
        prompt:
          'Comment entretenez-vous ces sauges pendant l’été brûlant pour garder une floraison longue et économe ?',
        caddieHint:
          'Sobriété hydrique une fois ancrée, plein soleil et petit rafraîchissement estival léger.',
        options: [
          {
            id: 'fm-20-s2-a',
            label:
              'Maintenir un arrosage automatique quotidien d’avril à octobre avec engrais liquide chaque semaine.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Gaspillage d'eau ! Trop arrosées et nourries, les sauges s'avachissent, perdent leur port buissonnant et se cassent au premier vent.",
          },
          {
            id: 'fm-20-s2-b',
            label:
              'Les installer à l’ombre dense pour préserver la couleur vive de leurs fleurs tout l’été.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough trop sombre ! À l'ombre, les tiges s'étiolent et la floraison diminue de plus de moitié.",
          },
          {
            id: 'fm-20-s2-c',
            label:
              'Arroser copieusement mais avec mesure la première année, puis sobriété en plein soleil et léger pincement des fleurs fanées en été.',
            isCorrect: true,
            feedback:
              "Birdie parfumé ! Leur feuillage odorant s'épanouit en sol sec drainant et le léger pincement relance une somptueuse floraison automnale jusqu'aux gelées.",
          },
          {
            id: 'fm-20-s2-d',
            label:
              'Les rempoter dans de la terre de bruyère acide pour éviter tout jaunissement en terrain calcaire.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker inutile ! Les sauges microphylla et greggii s'accommodent très bien des sols calcaires caillouteux et drainants du Sud.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Sauges arbustives (Salvia greggii / microphylla)',
      protocol:
        "En fin d'hiver (fin février sur le littoral, mars-début avril dans l'arrière-pays), rabattez la touffe d'un tiers à la moitié juste au-dessus des jeunes bourgeons verts bien visibles, en retirant les rameaux secs. En plein été, si la première floraison marque une pause, pincez ou taillez légèrement les épis fanés pour stimuler une remontée d'automne généreuse. Multipliez facilement par bouture d'été.",
      precaution:
        "Leur principale ennemie n'est pas la sécheresse mais l'humidité hivernale stagnante : assurez un sol bien drainé (gravier, pente, paillage minéral léger). Rustiques jusqu'à environ -8 à -10 °C en sol sec, un peu moins en terre lourde détrempée.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-21',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 336,
    topicKey: 'gaura-verveine-buenos-aires',
    title: 'Gaura et verveine de Buenos Aires au jardin sec',
    categoryLabel: 'Vivaces aériennes',
    scenario:
      "Votre massif contemporain danse tout l'été sous le mistral grâce aux papillons blancs du gaura et aux pompons violets de la verveine de Buenos Aires. À la Toussaint, les tiges sèchent et brunissent élégamment.",
    steps: [
      {
        stepTitle: 'Étape 1 : décider du sort des tiges sèches à l’automne',
        prompt:
          'Quel choix respecte le mieux ces vivaces et la biodiversité hivernale ?',
        caddieHint:
          'Les tiges creuses protègent la couronne du gel, accueillent les insectes et nourrissent les chardonnerets.',
        options: [
          {
            id: 'fm-21-s1-a',
            label:
              'Laisser les tiges sèches tout l’hiver puis les rabattre court fin février ou mars dès le réveil des pousses basales.',
            isCorrect: true,
            feedback:
              "Plein centre du green ! La silhouette hivernale reste poétique, abrite la faune utile, protège la souche du froid humide et repart vigoureusement au printemps.",
          },
          {
            id: 'fm-21-s1-b',
            label:
              'Raser entièrement gaura et verveine à ras du sol début novembre pour ne laisser que la terre nue.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker hivernal ! La pluie entre dans les tiges coupées, exposant les souches au gel et à la pourriture, tout en supprimant le garde-manger des oiseaux.",
          },
          {
            id: 'fm-21-s1-c',
            label:
              'Arracher et jeter les pieds chaque automne comme des annuelles d’intérieur non rustiques.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Ce sont des vivaces fidèles dans le Sud (la verveine se ressème même abondamment pour compenser les hivers rigoureux).",
          },
          {
            id: 'fm-21-s1-d',
            label:
              'Envelopper toutes les tiges sèches dans un plastique étanche arrosé une fois par semaine.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle humide ! Le plastique condense la rosée et fait pourrir la base du gaura en quelques semaines.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : drainage et gestion des semis spontanés',
        prompt:
          'Comment maintenir ces deux complices sains et bien équilibrés année après année ?',
        caddieHint:
          'Surveillez l’eau d’hiver pour le gaura et gérez en douceur la fougue semencière de la verveine.',
        options: [
          {
            id: 'fm-21-s2-a',
            label:
              'Les planter dans un sol argileux très lourd et retenir toute l’eau de pluie en cuvette autour des collets.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Plongeon racinaire ! Le gaura en particulier déteste l'eau stagnante hivernale, qui détruit rapidement sa longue racine pivotante.",
          },
          {
            id: 'fm-21-s2-b',
            label:
              'Les placer à l’ombre épaisse sous des cyprès pour empêcher les tiges de grandir.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough étouffé ! Privées de plein soleil, elles s'étirent mollement, se couchent et perdent leurs floraisons nuageuses.",
          },
          {
            id: 'fm-21-s2-c',
            label:
              'Assurer un sol léger drainant au plein soleil, supprimer quelques épis mûrs si besoin pour modérer les semis de verveine, et garder les fleurs mellifères.',
            isCorrect: true,
            feedback:
              "Birdie tout en légèreté ! Vous conservez un nuage coloré adoré des abeilles et papillons tout en gardant un massif structuré.",
          },
          {
            id: 'fm-21-s2-d',
            label:
              'Nourrir chaque printemps à l’engrais azoté concentré et couper les fleurs dès l’ouverture pour éviter les graines.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker stérile ! L'azote affaisse leurs tiges fines au vent et retirer toutes les fleurs prive le jardin de leur grâce et des pollinisateurs.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Gaura et verveine de Buenos Aires : rythme et légèreté',
      protocol:
        "En plein soleil et sol parfaitement drainé (caillouteux ou allégé au gravier si nécessaire), ces deux vivaces résistent remarquablement au mistral et aux étés secs une fois enracinées. Laissez les tiges sèches tout l'hiver pour protéger les couronnes et nourrir les oiseaux granivores, puis rabattez à 10–15 cm (gaura) ou au-dessus des premières pousses vertes (verveine) fin février/mars. En été, taillez une partie des tiges fatiguées si le port s'ouvre trop.",
      precaution:
        "Verbena bonariensis se ressème généreusement entre les dalles et graviers : coupez quelques inflorescences avant maturité si vous souhaitez limiter son expansion, ou laissez quelques pieds naître librement pour remplacer les souches vieillissantes. Sa racine pivotante rend la transplantation d'un vieux gaura difficile : plantez jeune au bon endroit.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-22',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 352,
    topicKey: 'bouturage-semi-aoute-aout',
    title: 'Boutures semi-aoûtées d’août sous le figuier',
    categoryLabel: 'Multiplication',
    scenario:
      "Le soleil d'août décline derrière le muret, et vous aimeriez multiplier vos plus beaux romarins, lavandes et un pied de laurier-rose pour étoffer le talus à coût zéro. C'est le moment exact des boutures semi-aoûtées !",
    steps: [
      {
        stepTitle: 'Étape 1 : préparer des boutures vigoureuses sans les épuiser',
        prompt:
          'Comment sélectionnez-vous et préparez-vous vos rameaux avant de les piquer en godet ?',
        caddieHint:
          'Cherchez un bois intermédiaire (ni trop mou, ni trop dur), sans fleur, et réduisez la surface de feuilles.',
        options: [
          {
            id: 'fm-22-s1-a',
            label:
              'Choisir une jeune tige de l’année semi-aoûtée sans fleur (10–15 cm), couper en biais sous un nœud et garder seulement 2–4 feuilles en tête.',
            isCorrect: true,
            feedback:
              "Geste de pépiniériste ! La tige ferme à la base résiste à la pourriture, l'absence de fleur dirige l'énergie vers les racines et peu de feuilles limitent la transpiration.",
          },
          {
            id: 'fm-22-s1-b',
            label:
              'Prélever de gros tronçons de vieux bois sec fleuri de 30 cm et conserver l’intégralité des feuilles et boutons.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker sec ! Le vieux bois s'enracine très mal, et trop de feuilles associées à des fleurs vident la bouture de son eau en 24 heures.",
          },
          {
            id: 'fm-22-s1-c',
            label:
              'Couper des pointes herbacées ultra-molles en plein midi et les écraser à la base pour faire sortir la sève.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Une coupe écrasée s'infecte facilement et des pousses trop tendres fanent aussitôt dans la chaleur estivale.",
          },
          {
            id: 'fm-22-s1-d',
            label:
              'Manipuler les boutures de laurier-rose à mains nues puis porter les doigts à la bouche en rangeant les outils.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Alerte sécurité majeure ! La sève du laurier-rose est extrêmement toxique : gants obligatoires et lavage soigneux des mains et du sécateur.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : substrat drainant et emplacement parfait',
        prompt:
          'Où et dans quel mélange installez-vous vos godets de boutures en plein mois d’août ?',
        caddieHint:
          'Lumière douce, abri du mistral et un substrat léger où l’eau s’écoule sans noyer la base.',
        options: [
          {
            id: 'fm-22-s2-a',
            label:
              'Dans du compost pur saturé d’eau, posé en plein soleil brûlant contre la terrasse plein sud.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Fournaise du bunker ! Le soleil direct cuit immédiatement les boutures sans racines et le compost pur trop riche fait pourrir les tiges.",
          },
          {
            id: 'fm-22-s2-b',
            label:
              'Dans un mélange léger (terreau semis + sable grossier/perlite), arrosé finement et placé à l’ombre douce lumineuse à l’abri du mistral.',
            isCorrect: true,
            feedback:
              "En plein dans le trou ! Ce nid aéré et lumineux sans soleil direct garde l'humidité juste nécessaire pendant la formation des jeunes racines.",
          },
          {
            id: 'fm-22-s2-c',
            label:
              'Dans une cave totalement noire sans air, sous une bouteille hermétique jamais ouverte pendant deux mois.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle fongique ! Sans lumière, la photosynthèse ne peut alimenter les racines, et la condensation enfermée déclenche le botrytis.",
          },
          {
            id: 'fm-22-s2-d',
            label:
              'Directement dans la terre argileuse compacte du talus sans arrosage jusqu’aux pluies d’octobre.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough desséchant ! Une bouture dépourvue de racines ne peut survivre en plein cagnard dans une terre sèche et tassée.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Réussir le bouturage semi-aoûté d’août',
      protocol:
        "En août (souvent jusqu'à mi-septembre dans le Sud), prélevez au petit matin des rameaux de l'année dont la base commence à durcir (souple en haut, ferme en bas), sans fleur. Taillez net sous un nœud à 10–15 cm, effeuillez la moitié basse (laissez 2 à 4 feuilles, éventuellement recoupées de moitié si grandes). Piquez dans 50 % terreau semis + 50 % sable grossier de rivière ou perlite. Humidifiez finement et installez à l'ombre claire (sous pergola/arbre) à l'abri du mistral. Si vous utilisez une cloche « à l'étouffée », aérez 5 minutes tous les 2 jours.",
      precaution:
        "Portez impérativement des gants pour bouturer le laurier-rose (sève cardiotoxique) et nettoyez votre lame ensuite. Les boutures de lavande et romarin pourrissent si elles restent détrempées : le substrat doit rester à peine frais, jamais boueux.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-23',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 366,
    topicKey: 'voile-hivernage-p17',
    title: 'Voile d’hivernage P17 ou plastique à bulles ?',
    categoryLabel: 'Protection hivernale',
    scenario:
      "La météo annonce un bref mistral glacial avec -4 °C au petit matin, suivi d'un grand soleil provençal dès 10 h. Vous sortez protéger votre citronnier en pot, votre bougainvillier abrité et un jeune olivier en terrasse.",
    steps: [
      {
        stepTitle: 'Étape 1 : déjouer le piège du plastique sur le feuillage',
        prompt:
          'Pourquoi est-il risqué d’enrober le feuillage d’un arbuste directement dans du plastique à bulles ?',
        caddieHint:
          'Pensez à la condensation nocturne et au soleil éclatant qui frappe la terrasse dès le milieu de matinée.',
        options: [
          {
            id: 'fm-23-s1-a',
            label:
              'Le plastique à bulles étouffe la plante, piège la condensation (pourriture) et crée un effet de serre brûlant au soleil matinal.',
            isCorrect: true,
            feedback:
              "Coup droit impeccable ! Ce choc humide puis chaud est souvent plus destructeur que le gel bref lui-même.",
          },
          {
            id: 'fm-23-s1-b',
            label:
              'Le plastique laisse passer trop d’air froid et gèle deux fois plus vite les racines en profondeur.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Diagnostic inversé dans le bunker ! C'est précisément son étanchéité à l'air et à la vapeur qui pose problème autour des feuilles.",
          },
          {
            id: 'fm-23-s1-c',
            label:
              'Le plastique attire les cochenilles par sa couleur transparente et bloque l’arrosage d’été.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Le danger premier en hiver est la condensation asphyxiante et l'échauffement brutal dès le lever du soleil.",
          },
          {
            id: 'fm-23-s1-d',
            label:
              'Il n’y a aucun inconvénient à envelopper tout l’arbre hermétiquement pendant trois mois sans aérer.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle humide ! En quelques semaines, moisissures grises et brûlures foliaires ruinent le feuillage confiné.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : poser correctement un voile P17 respirant',
        prompt:
          'Comment utilisez-vous efficacement un voile d’hivernage non-tissé (P17 ou P30) et le papier bulle ?',
        caddieHint:
          'Séparez clairement la protection respirante du feuillage et l’isolation éventuelle du pot en terre cuite.',
        options: [
          {
            id: 'fm-23-s2-a',
            label:
              'Envelopper uniquement le pot en plastique noir sans toucher les branches et laisser la terre cuite nue contre le vent.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Protection bancale dans le rough ! Le feuillage gélif reste exposé au mistral et c'est justement la terre cuite humide qui risque de geler.",
          },
          {
            id: 'fm-23-s2-b',
            label:
              'Poser le voile P17 sans écraser les rameaux (air, lumière et pluie filtrés), réserver l’isolant autour du pot seul, et aérer/retirer dès le redoux.',
            isCorrect: true,
            feedback:
              "Magnifique birdie hivernal ! La plante respire sous son manteau blanc, ses racines restent isolées dans le pot et elle ne suffoque pas sous le soleil du Midi.",
          },
          {
            id: 'fm-23-s2-c',
            label:
              'Mouiller généreusement le voile au tuyau chaque soir de gel pour créer une croûte de glace isolante sur un bougainvillier.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Catastrophe glacée ! Cette technique d'aspersion professionnelle ne s'applique pas à un voile de terrasse sur plante méditerranéenne : vous congelez le feuillage.",
          },
          {
            id: 'fm-23-s2-d',
            label:
              'Serrer quatre couches de voile opaque au ruban adhésif dès début octobre sans jamais rouvrir avant fin avril.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker étouffant ! Trop d'épaisseurs permanentes privent les persistantes de lumière et réchauffent dangereusement les bourgeons dès février.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Voile d’hivernage P17 vs plastique à bulles',
      protocol:
        "Sur le feuillage : utilisez uniquement un voile non-tissé respirant (P17 = 17 g/m², ou P30 = 30 g/m² / double couche en cas de gel plus marqué) qui laisse passer air, lumière et un peu d'eau tout en gagnant ~2 à 4 °C. Posez-le de préférence sur de légers tuteurs pour limiter le contact humide sur les feuilles et nouez à la base du pot. Sur le contenant seul (jamais sur le feuillage !) : vous pouvez entourer le pot en terre cuite de papier bulle, jute ou carton et le poser sur des cales en bois. Aérez dès le redoux ensoleillé.",
      precaution:
        "Dans le Sud où les journées d'hiver atteignent souvent 12–15 °C au soleil, retirer le voile en période douce évite le débourrement précoce et les attaques fongiques (botrytis, cochenilles). N'arrosez jamais par période de gel.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-24',
    courseId: 'fleurs-massifs-sud',
    par: 4,
    distanceMeters: 382,
    topicKey: 'rempotage-terre-cuite',
    title: 'Rempoter dans un pot en terre cuite neuf',
    categoryLabel: 'Terrasse & Potées',
    scenario:
      "Vous venez de craquer chez le potier pour un superbe pot en terre cuite provençale tout neuf et bien sec afin d'y installer votre romarin officinal ou un beau pélargonium. Le sac de terreau et les billes d'argile sont prêts sur la terrasse.",
    steps: [
      {
        stepTitle: 'Étape 1 : le rituel méconnu du pot neuf',
        prompt:
          'Quel geste préalable évite au pot neuf en terre cuite d’assécher la motte dès le premier soir ?',
        caddieHint:
          'La terre cuite neuve est très poreuse : tant qu’elle n’est pas saturée d’eau, elle aspire celle du terreau.',
        options: [
          {
            id: 'fm-24-s1-a',
            label:
              'Passer deux couches épaisses de peinture acrylique étanche à l’intérieur et boucher le trou du fond.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle d'eau fatal ! Vous supprimez précisément la respiration naturelle et le drainage qui font toute la valeur de la terre cuite.",
          },
          {
            id: 'fm-24-s1-b',
            label:
              'Faire tremper le pot neuf dans une bassine d’eau plusieurs heures (ou une nuit), vérifier le trou et déposer une couche drainante au fond.',
            isCorrect: true,
            feedback:
              "Putt impeccable ! Saturée d'eau avant le rempotage, la paroi ne vole plus l'humidité vitale de la motte pendant ses premiers jours de reprise.",
          },
          {
            id: 'fm-24-s1-c',
            label:
              'Verser un terreau totalement sec dans le pot neuf brûlant et attendre une semaine avant le tout premier arrosage.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker aride ! Une plante fleurie fraîchement rempotée souffre aussitôt d'un coup de soif sévère lorsque pot et terreau absorbent toute l'humidité.",
          },
          {
            id: 'fm-24-s1-d',
            label:
              'Remplir la moitié du pot avec des feuilles vertes fraîchement hachées pour alléger le poids.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Les déchets verts frais fermentent, chauffent et s'affaissent brutalement en emportant la motte trop profondément.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : choisir la bonne taille et installer la motte',
        prompt:
          'Quelle règle de diamètre et de plantation assure une reprise rapide sans asphyxie ?',
        caddieHint:
          'Ne voyez pas trop grand d’un seul coup, et laissez toujours le collet affleurer.',
        options: [
          {
            id: 'fm-24-s2-a',
            label:
              'Choisir un pot 2 à 4 cm plus large, humidifier la motte avant dépotage, laisser le collet à niveau et arroser généreusement après installation.',
            isCorrect: true,
            feedback:
              "Birdie parfait ! Les racines colonisent vite le nouveau terreau, sans poche d'humidité stagnante ni enterrement asphyxiant du collet.",
          },
          {
            id: 'fm-24-s2-b',
            label:
              'Prendre immédiatement un pot de 20 cm plus large afin d’être tranquille pendant dix ans sans jamais rempoter.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Excès d'eau stagnant ! L'immense volume de terreau inoccupé reste froid et humide trop longtemps, asphyxiant les fines radicelles.",
          },
          {
            id: 'fm-24-s2-c',
            label:
              'Enterrer la tige de 8 cm au-dessus de l’ancien niveau pour que le plant tienne bien droit contre le mistral.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker asphyxiant ! Enterrer le collet d'un arbuste ou d'un romarin favorise l'écorce pourrie et le dépérissement progressif.",
          },
          {
            id: 'fm-24-s2-d',
            label:
              'Remplir le pot jusqu’au ras du rebord sans laisser d’espace d’arrosage ni tasser légèrement le pourtour.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough dégoulinant ! Sans 2 à 3 cm de rebord libre, l'eau ruisselle immédiatement hors du pot sans jamais humidifier le cœur de la motte.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Réussir un rempotage dans un pot en terre cuite',
      protocol:
        "Faites tremper le pot neuf dans l'eau quelques heures (idéalement une nuit). Placez un tesson de terre cuite bombé sur le trou de drainage puis 3 à 5 cm de billes d'argile ou graviers. Optez pour un pot seulement 2 à 4 cm supérieur en diamètre (4 à 6 cm pour les grands arbustes). Humidifiez la motte 30 min avant, griffez doucement le chignon racinaire, positionnez le collet à son niveau d'origine en laissant 2–3 cm de cuvette d'arrosage en haut. Tassez modérément autour et arrosez jusqu'à voir l'eau ressortir dessous.",
      precaution:
        "Un pot en terre cuite non gélif peut se fendre s'il gèle gorgé d'eau : surélevez toujours sur des cales en hiver et videz les soucoupes. Les légères auréoles blanches qui apparaissent avec le temps sont un simple dépôt minéral (efflorescence calcaire) inoffensif pour la plante.",
      approaches: ['Jardin naturel'],
    },
  },

  // =========================================================================
  // PAR 5 — 8 cas (fm-25 à fm-32) · 3 étapes · 445–525 m
  // =========================================================================
  {
    id: 'fm-25',
    courseId: 'fleurs-massifs-sud',
    par: 5,
    distanceMeters: 455,
    topicKey: 'lavande-vs-lavandin-taille',
    title: 'Lavandes et lavandins : identifier, tailler, renouveler',
    categoryLabel: 'Taille & Arbustes secs',
    scenario:
      "Tout le long de votre restanque ensoleillée alternent deux types de lavandes : certaines plus compactes fleurissent dès juin avec un parfum fin, d'autres forment de larges dômes bleus qui embaument jusqu'à fin juillet. Il est temps d'orchestrer la taille estivale.",
    steps: [
      {
        stepTitle: 'Étape 1 : distinguer lavande fine et lavandin',
        prompt:
          'Quel indice botanique simple distingue la lavande fine (officinale) du lavandin hybride ?',
        caddieHint:
          'Observez attentivement la tige qui porte l’épi floral : unique ou divisée en petit trident ?',
        options: [
          {
            id: 'fm-25-s1-a',
            label:
              'La lavande fine a toujours des fleurs jaunes et des feuilles très larges, tandis que le lavandin est bleu.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker chromatique ! Tous deux portent des épis bleus/violets (rarement blancs/rosés) et des feuilles linéaires grises parfumées.",
          },
          {
            id: 'fm-25-s1-b',
            label:
              'La lavande fine porte des tiges simples non ramifiées (port compact, floraison précoce), le lavandin des hampes souvent ramifiées en trident et une touffe plus large.',
            isCorrect: true,
            feedback:
              "Superbe mise en jeu botanique ! La lavande fine (L. angustifolia) est aussi plus rustique et douce en parfum, tandis que le lavandin (L. × intermedia) est plus ample et camphré.",
          },
          {
            id: 'fm-25-s1-c',
            label:
              'Le lavandin est une plante annuelle qui meurt après floraison, alors que la lavande fine est un arbre persistant.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Les deux sont des sous-arbrisseaux vivaces méditerranéens très proches dans leur conduite culturale.",
          },
          {
            id: 'fm-25-s1-d',
            label:
              'Le lavandin aime exclusivement les sols acides et humides de sous-bois contrairement à la lavande fine.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle humide ! Lavande fine et lavandin détestent également l'eau stagnante et prospèrent en sol pauvre, calcaire et drainant.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : tailler au bon moment sans abîmer le bois',
        prompt:
          'Quelle taille estivale préserve une boule dense et fleurie pendant de longues années ?',
        caddieHint:
          'Agissez juste après la floraison propre à chaque espèce, en restant impérativement dans la partie verte.',
        options: [
          {
            id: 'fm-25-s2-a',
            label:
              'Tailler juste après floraison (juillet pour la fine, août pour le lavandin) les épis fanés plus un tiers de l’année, en restant toujours dans le feuillage vert.',
            isCorrect: true,
            feedback:
              "Magnifique second coup ! La forme arrondie laisse glisser la lumière sur tout le pied et la coupe verte épargne le vieux bois qui ne reperce pas.",
          },
          {
            id: 'fm-25-s2-b',
            label:
              'Raser chaque pied à 8 cm du sol dans le bois nu en décembre pour uniformiser la bordure.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker fatal ! Tailler dans le vieux bois nu en plein froid tue très souvent lavandes comme lavandins.",
          },
          {
            id: 'fm-25-s2-c',
            label:
              'Couper uniquement les épis début mai avant leur ouverture pour stimuler des fleurs doubles en juillet.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Erreur dans le rough ! Vous vous privez purement et simplement de la floraison principale et des pollinisateurs.",
          },
          {
            id: 'fm-25-s2-d',
            label:
              'Tailler au taille-haie électrique humide en plein brouillard automnal en laissant les débris humides au cœur.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle fongique ! L'humidité enfermée sur des plaies automnales tardives déclenche les dépérissements et pourritures de collet.",
          },
        ],
      },
      {
        stepTitle: 'Étape 3 : gérer un sujet dégarni et le sol calcaire',
        prompt:
          'Deux anciens lavandins au bout de la restanque se fendent et exposent un vieux bois gris nu. Quelle stratégie durable choisissez-vous ?',
        caddieHint:
          'Respectez leur tempérament sobre : renouvellement malin et sol maigre drainant.',
        options: [
          {
            id: 'fm-25-s3-a',
            label:
              'Verser un fort engrais complet azoté et arroser abondamment chaque été pour regarnir le bois nu.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle fatal ! Eau excessive et azote raccourcissent dramatiquement la durée de vie des lavandins sans faire reverdir les vieilles tiges nues.",
          },
          {
            id: 'fm-25-s3-b',
            label:
              'Les recéper à ras de terre puis enterrer le moignon sous un gros tas de terreau humide.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker de pourriture ! Cette méthode condamne définitivement la souche en quelques semaines.",
          },
          {
            id: 'fm-25-s3-c',
            label:
              'Réaliser des boutures semi-aoûtées (ou remplacer par de jeunes plants) dans un sol pauvre, calcaire et bien drainé avec paillage minéral clair.',
            isCorrect: true,
            feedback:
              "Superbe birdie sur ce Par 5 ! La relève est assurée sans chimie, sur un sol sec et clair fidèle aux collines de Haute-Provence.",
          },
          {
            id: 'fm-25-s3-d',
            label:
              'Déplacer les vieux pieds à l’ombre fraîche du mûrier et les arroser au tuyau tous les soirs.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Hors-jeu dans le rough ! Privés de soleil et trop arrosés, ils perdent leur parfum, s'étiolent et meurent vite.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Guide complet : lavande fine vs lavandin',
      protocol:
        "1) Identifier : L. angustifolia (lavande fine) = hampes simples, floraison dès juin-juillet, port compact, parfum doux, très rustique (-15 °C). L. × intermedia (lavandin) = hampes ramifiées (trident), touffe ample de 60–90 cm, floraison juillet-août, parfum plus camphré. 2) Tailler chaque année juste après la floraison (avant la fin août) en coupant les épis + un tiers de la pousse de l'année en boule compacte, JAMAIS dans le bois nu. 3) Si une touffe est totalement dégarnie, bouturez en août ou remplacez à l'automne sur sol maigre calcaire paillé minéral.",
      precaution:
        "Respectez toujours le calendrier décalé : attendez la fin de floraison du lavandin pour ne pas couper la principale ressource estivale des abeilles. Une taille tardive en fin d'automne affaiblit la plante face au froid.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-26',
    courseId: 'fleurs-massifs-sud',
    par: 5,
    distanceMeters: 488,
    topicKey: 'laurier-rose-pucerons-toxicite',
    title: 'Laurier-rose : pucerons jaunes et toxicité majeure',
    categoryLabel: 'Plantes toxiques & Sécurité',
    scenario:
      "Votre grand laurier-rose (Nerium oleander) près du portail embaume tout l'été, mais ses jeunes pousses tendres se couvrent soudain de milliers de pucerons jaune orangé très voyants. Vous songez aussi à tailler quelques branches gênantes avant que vos petits-enfants ne viennent jouer.",
    steps: [
      {
        stepTitle: 'Étape 1 : évaluer et traiter les pucerons jaunes',
        prompt:
          'Comment réagissez-vous face à cette spectaculaire colonie d’Aphis nerii sur les jeunes tiges ?',
        caddieHint:
          'Impressionnants visuellement, ces pucerons jaunes tuent rarement un laurier-rose adulte bien installé.',
        options: [
          {
            id: 'fm-26-s1-a',
            label:
              'Abattre aussitôt tout l’arbuste avant que les pucerons jaunes ne contaminent la pelouse et les arbres fruitiers.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Réaction excessive dans le bunker ! Aphis nerii est très spécialisé (Apocynacées) et un arbuste vigoureux supporte aisément une attaque modérée.",
          },
          {
            id: 'fm-26-s1-b',
            label:
              'Déloger d’abord les colonies au jet d’eau ferme (ou savon noir doux le soir à l’ombre) tout en laissant coccinelles et syrphes agir.',
            isCorrect: true,
            feedback:
              "Beau coup de départ ! Une intervention mécanique douce limite la colonie sans nuire aux fleurs ni aux pollinisateurs qui visitent la haie.",
          },
          {
            id: 'fm-26-s1-c',
            label:
              'Pulvériser un insecticide chimique fort en plein midi sur toute la haie fleurie pour éliminer chaque puceron.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle toxique ! L'insecticide en pleine floraison décime abeilles et auxiliaires sans nécessité réelle.",
          },
          {
            id: 'fm-26-s1-d',
            label:
              'Appliquer une couche de graisse moteur au pinceau sur les pousses fleuries pour piéger les insectes.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough polluant ! Les hydrocarbures brûlent les jeunes tissus et contaminent durablement le sol du jardin.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : sécurité indispensable pendant la taille',
        prompt:
          'Avant de tailler le laurier-rose, quelle précaution de manipulation est absolument non négociable ?',
        caddieHint:
          'De la racine aux fleurs en passant par la sève, le laurier-rose est l’un des arbustes ornementaux les plus toxiques.',
        options: [
          {
            id: 'fm-26-s2-a',
            label:
              'Aucun équipement particulier n’est utile : seule la racine peut irriter très légèrement la peau sensible.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Danger majeur ! Toutes les parties du laurier-rose (feuilles, tiges, fleurs, sève, racines) contiennent des composés cardiotoxiques puissants.",
          },
          {
            id: 'fm-26-s2-b',
            label:
              'Porter gants épais, manches longues (et lunettes si projection), laver mains et sécateur ensuite, et éloigner enfants et animaux.',
            isCorrect: true,
            feedback:
              "Parfaite vigilance ! La sève provoque de vives irritations cutanées/oculaires et une ingestion accidentelle constitue une urgence médicale ou vétérinaire.",
          },
          {
            id: 'fm-26-s2-c',
            label:
              'Tailler en plein vent de face avec un sécateur partagé ensuite avec le potager pour couper des herbes aromatiques.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker à haut risque ! Les résidus de sève toxique sur une lame peuvent contaminer les herbes ou les légumes coupés juste après.",
          },
          {
            id: 'fm-26-s2-d',
            label:
              'Laisser sécher les tiges fleuries sur la pelouse où jouent les enfants afin qu’elles perdent vite leur toxicité.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Risque grave dans le rough ! Même sèches, les feuilles et branches du laurier-rose restent hautement toxiques — et parfois plus appétentes pour les animaux.",
          },
        ],
      },
      {
        stepTitle: 'Étape 3 : éliminer les déchets de taille sans danger',
        prompt:
          'Que faites-vous impérativement du tas de branches et feuilles coupées ?',
        caddieHint:
          'Pensez à la toxicité persistante de la sève dans la fumée, dans la nourriture animale et dans le compost domestique.',
        options: [
          {
            id: 'fm-26-s3-a',
            label:
              'Les faire sécher puis les brûler dans le barbecue familial ou un feu de jardin pour tout assainir.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "DANGER CRITIQUE ! La fumée et les cendres de laurier-rose véhiculent des toxines extrêmement dangereuses par inhalation (et encore pires près des aliments).",
          },
          {
            id: 'fm-26-s3-b',
            label:
              'Les jeter par-dessus la clôture dans le pré voisin pour nourrir chevaux, chèvres ou moutons.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Urgence vétérinaire ! Une très faible quantité de feuilles (sèches ou vertes) peut être mortelle pour un cheval, un chien ou un ruminant.",
          },
          {
            id: 'fm-26-s3-c',
            label:
              'Les broyer finement pour les incorporer directement dans le paillage du potager de tomates et salades.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough imprudent ! Ne mêlez jamais de broyat de laurier-rose à un compost domestique ou au paillage du potager nourricier.",
          },
          {
            id: 'fm-26-s3-d',
            label:
              'Les ensacher immédiatement et les apporter en déchetterie selon les consignes locales (sans jamais brûler ni composter au potager).',
            isCorrect: true,
            feedback:
              "Birdie exemplaire en sécurité ! Aucune exposition aux fumées, aucun risque pour les animaux, les enfants ni le potager familial.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Laurier-rose : pucerons jaunes & sécurité toxicologique',
      protocol:
        "Contre les pucerons jaunes (Aphis nerii), privilégiez d'abord le jet d'eau ferme ou une pulvérisation douce de savon noir liquide (2 à 5 %) le soir sur les seuls bouquets infestés. Les coccinelles, chrysopes et larves de syrphes complètent efficacement la régulation. Taillez modérément après floraison ou en fin d'hiver selon la rusticité, avec gants épais, manches longues, lunettes de protection et nettoyage soigneux du sécateur à l'alcool/eau savonneuse.",
      precaution:
        "TOXICITÉ MAJEURE : toutes les parties de Nerium oleander (feuilles, fleurs, bois vert ou sec, sève, racines) contiennent des hétérosides cardiotoniques (oléandrine). Ne jamais brûler les tailles (fumées toxiques), ne jamais les utiliser en bois de barbecue ou broches ! Ne jamais mettre dans le foin animal ni au compost domestique. Portez les chutes en déchetterie (vérifiez les consignes locales).",
      redFlag:
        "En cas d'ingestion accidentelle (enfant ou animal domestique), même faible, contactez immédiatement le centre antipoison (ou un vétérinaire / le 15) sans tenter de faire vomir sans avis médical.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-27',
    courseId: 'fleurs-massifs-sud',
    par: 5,
    distanceMeters: 512,
    topicKey: 'papillon-brun-pelargonium',
    title: 'Papillon brun du pélargonium (Cacyreus marshalli)',
    categoryLabel: 'Ravageurs du Sud',
    scenario:
      "Sur vos rebords de fenêtre, vos géraniums (pélargoniums) zonales et lierres stoppent net leur floraison fin juillet. Vous découvrez des petits trous bien ronds dans les boutons, des granules verts et des tiges noircies complètement creuses qui s'affaissent.",
    steps: [
      {
        stepTitle: 'Étape 1 : reconnaître le coupable emblématique du Midi',
        prompt:
          'Quel ravageur provoque ces tiges noircies creusées de l’intérieur sur les géraniums du Sud ?',
        caddieHint:
          'Un petit papillon discret brun-bronze volette en plein soleil autour des jardinières pour pondre sur les boutons.',
        options: [
          {
            id: 'fm-27-s1-a',
            label:
              'La chenille mineuse du papillon brun du pélargonium (Cacyreus marshalli), qui creuse boutons et tiges.',
            isCorrect: true,
            feedback:
              "Excellente lecture du parcours ! Introduit dans le Sud, ce petit lycène pond sur les boutons et ses chenilles vertes forent la tige jusqu'à son noircissement creux.",
          },
          {
            id: 'fm-27-s1-b',
            label:
              'La pourriture grise (botrytis) due exclusivement à un excès de vent sec et de soleil méditerranéen.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Hors cible ! Le botrytis crée un duvet grisâtre humide sur fleurs fanées, jamais de galeries nettes perforées ni de petits excréments granulaires.",
          },
          {
            id: 'fm-27-s1-c',
            label:
              'Le charançon rouge du palmier qui a migré temporairement sur les jardinières du balcon.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Mauvais club dans le bunker ! Le charançon rouge cible les palmiers (Phoenix, Washingtonia…), pas les pélargoniums.",
          },
          {
            id: 'fm-27-s1-d',
            label:
              'Une attaque d’aleurodes blanches qui sucent le revers des feuilles sans jamais creuser les tiges.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Les aleurodes s'envolent en nuage blanc lorsqu'on secoue le pot mais ne perforent pas les tiges.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : intervention ciblée et limite des traitements',
        prompt:
          'Quelle action combine assainissement et lutte biologique réaliste ?',
        caddieHint:
          'Une fois la chenille bien enfouie au cœur de la tige, aucune pulvérisation de surface ne l’atteint directement.',
        options: [
          {
            id: 'fm-27-s2-a',
            label:
              'Laisser toutes les tiges noircies sur place en arrosant davantage avec un fort engrais azoté pour « pousser plus vite ».',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle aggravant ! Les chenilles finissent leur cycle à l'intérieur pour libérer d'autres papillons, et l'azote attendrit encore les tiges.",
          },
          {
            id: 'fm-27-s2-b',
            label:
              'Pulvériser en plein soleil du vinaigre blanc et du sel sur la terre des jardinières pour désinfecter les racines.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker stérilisant ! Le sel et le vinaigre tuent le pélargonium bien plus vite que les chenilles cachées dans les tiges.",
          },
          {
            id: 'fm-27-s2-c',
            label:
              'Couper et évacuer les tiges noircies creuses jusqu’au tissu sain (hors compost), et traiter les jeunes larves en surface au Bacillus thuringiensis si besoin le soir.',
            isCorrect: true,
            feedback:
              "Magnifique second coup ! Évacuer les tiges stoppe l'émergence des adultes, et le Bt biologique agit efficacement avant que les jeunes larves ne pénètrent profondément.",
          },
          {
            id: 'fm-27-s2-d',
            label:
              'Recouvrir les jardinières d’un film noir opaque en juillet pour étouffer les papillons à l’intérieur.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough étouffant ! Vos géraniums ne survivront pas à l'obscurité brûlante de juillet.",
          },
        ],
      },
      {
        stepTitle: 'Étape 3 : prévenir l’année suivante et diversifier',
        prompt:
          'Comment sécurisez-vous vos jardinières ensoleillées pour les étés futurs ?',
        caddieHint:
          'Vigilance dès mai, équilibre de croissance et diversité de fleurs du Sud résistantes à ce papillon.',
        options: [
          {
            id: 'fm-27-s3-a',
            label:
              'Réinstaller exclusivement le même cultivar sensible chaque année sans aucune inspection avant le mois d’août.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Piège récurrent dans le rough ! En août, deux générations de papillons ont déjà eu le temps de miner les pots.",
          },
          {
            id: 'fm-27-s3-b',
            label:
              'Inspecter les boutons dès mai-juin, limiter l’azote et l’excès d’eau, et diversifier les bacs avec gauras, lantanas, bidens ou verveines vivaces.',
            isCorrect: true,
            feedback:
              "Birdie complet sur ce Par 5 ! La surveillance précoce et la diversification réduisent drastiquement l'impact du papillon brun tout en animant le balcon.",
          },
          {
            id: 'fm-27-s3-c',
            label:
              'Traiter systématiquement chaque semaine à l’insecticide polyvalent chimique dès mars même sans symptôme.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle chimique ! Inefficace contre les larves déjà enfouies et désastreux pour les abeilles et la faune de balcon.",
          },
          {
            id: 'fm-27-s3-d',
            label:
              'Composter les tiges creuses au pied du mur afin que les larves nourrissent la terre de rempotage.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker à réinfestation ! Les chrysalides survivent aisément dans un compost de surface et ressortent en papillons au printemps.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Lutter contre le papillon brun du pélargonium (Cacyreus marshalli)',
      protocol:
        "Inspectez boutons et jeunes tiges dès mai-juin (recherchez œufs blanc nacré, petits trous ronds, crottes vertes). À la moindre galerie : coupez la tige jusqu'au cœur vert intact (aucune trace brune au centre) et jetez en poubelle ménagère/déchets verts fermés, jamais au compost ! Pour les jeunes chenilles encore en surface (avant pénétration dans la tige), le Bacillus thuringiensis var. kurstaki (Bt, autorisé en biocontrôle selon étiquette) peut être appliqué le soir hors forte floraison visitée, tous les 10 jours en pic de vol.",
      precaution:
        "Le Bt n'agit que par ingestion par de jeunes chenilles exposées : il est inefficace sur une larve déjà protégée à l'intérieur d'une tige. Évitez l'excès d'engrais azoté qui crée des tiges tendres faciles à forer. Des plantes compagnes (lantana, gaura, scaevola, verveine rugueuse, bidens) assurent des jardinières fleuries sans risque.",
      redFlag:
        "Vérifiez attentivement tout nouveau plant de pélargonium acheté en jardinerie au printemps : ne ramenez pas de boutures ou pots déjà perforés à la maison.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-28',
    courseId: 'fleurs-massifs-sud',
    par: 5,
    distanceMeters: 468,
    topicKey: 'hortensias-sol-calcaire-sud',
    title: 'Hortensias en sol calcaire du Sud',
    categoryLabel: 'Sols calcaires & Chlorose',
    scenario:
      "Votre hortensia (Hydrangea macrophylla) offert pour la fête des Mères a été planté en pleine terre calcaire plein sud-ouest. En quelques semaines, ses jeunes feuilles deviennent jaune pâle à nervures vertes et ses grandes boules grillent au vent brûlant.",
    steps: [
      {
        stepTitle: 'Étape 1 : comprendre le double stress',
        prompt:
          'Pourquoi cet hortensia souffre-t-il autant à cet emplacement méditerranéen ?',
        caddieHint:
          'C’est une plante de climat doux, frais et acide (plutôt breton) confrontée à la fois au pH calcaire et à l’air sec.',
        options: [
          {
            id: 'fm-28-s1-a',
            label:
              'Il est calcifuge et hygrophile : le calcaire bloque le fer (chlorose) et le soleil brûlant d’après-midi associé au mistral sèche ses feuilles.',
            isCorrect: true,
            feedback:
              "Excellente mise en jeu ! Hydrangea macrophylla peine doublement en terre calcaire alcaline et sous un ensoleillement brûlant sec.",
          },
          {
            id: 'fm-28-s1-b',
            label:
              'Il manque de soleil brûlant et réclame une rocaille calcaire très sèche pour épanouir ses fleurs bleues.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Erreur totale dans le bunker ! C'est exactement l'inverse de son habitat d'origine : la sécheresse calcaire l'épuise immédiatement.",
          },
          {
            id: 'fm-28-s1-c',
            label:
              'Il a été attaqué par la maladie des taches noires du rosier (marsonia) qui blanchit ses jeunes feuilles.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Des feuilles jaunes aux nervures vertes trahissent une chlorose ferrique typique du calcaire, pas du marsonia.",
          },
          {
            id: 'fm-28-s1-d',
            label:
              'Il souffre d’un excès d’eau de pluie acide : il faut désormais l’arroser uniquement à l’eau très calcaire.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle d'eau dure ! L'eau calcaire du robinet aggrave encore le blocage du fer et fait remonter le pH.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : offrir une vraie niche adaptée à l’hortensia',
        prompt:
          'Comment sauvez-vous cet hortensia cadeau pour lui offrir une belle vie dans le Sud ?',
        caddieHint:
          'Microclimat frais au nord/est, substrat acide maîtrisé en grand pot et eau douce non calcaire.',
        options: [
          {
            id: 'fm-28-s2-a',
            label:
              'Le laisser plein sud-ouest et verser chaque mois un seau d’eau du robinet + des poignées de cendre de bois alcaline.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker calcaire ! La cendre de bois est riche en calcium et alcalinise encore le substrat — pire ennemi d'un hortensia chlorosé.",
          },
          {
            id: 'fm-28-s2-b',
            label:
              'L’installer à l’ombre fraîche (nord/est, abri du mistral), en grand pot rempli de substrat acide/compost, arrosé à l’eau de pluie et paillé organiquement.',
            isCorrect: true,
            feedback:
              "Superbe coup de sauvetage ! Ce microclimat contrôlé protège les racines du calcaire ambiant, limite l'évaporation et garde un feuillage vert franc.",
          },
          {
            id: 'fm-28-s2-c',
            label:
              'Raser toutes les branches à ras du sol en plein juillet et déplacer le pied dans du sable pur non arrosé.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough fatal ! L'hortensia macrophylla fleurit en plus sur le bois de l'année précédente : une coupe rase en été supprime toute floraison suivante.",
          },
          {
            id: 'fm-28-s2-d',
            label:
              'Laisser son pot baigner en permanence dans une bassine profonde d’eau de javel diluée pour bloquer les champignons.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle catastrophique ! L'eau de javel brûle immédiatement les racines et détruit toute la microflore du substrat.",
          },
        ],
      },
      {
        stepTitle: 'Étape 3 : faire un choix durable pour le massif en pleine terre',
        prompt:
          'Si vous souhaitez malgré tout une floraison généreuse directement dans ce massif calcaire sec du Sud, quelle orientation est la plus juste ?',
        caddieHint:
          'Acceptez la nature de votre sol plutôt que de lutter éternellement contre son pH.',
        options: [
          {
            id: 'fm-28-s3-a',
            label:
              'Creuser un trou minuscule rempli de deux poignées d’ardoise pilée en pleine terre calcaire pour obtenir des hortensias bleus à vie.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Mythe de jardin ! L'ardoise pilée n'abaisse pas durablement le pH d'une terre calcaire environnante : la pluie lessive et le calcaire reprend toujours le dessus.",
          },
          {
            id: 'fm-28-s3-b',
            label:
              'Replanter en pleine terre dix autres Hydrangea macrophylla bleus et installer un arrosage automatique de midi.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Double bogey hydrique ! C'est un combat coûteux en eau et en amendements contre la nature du climat.",
          },
          {
            id: 'fm-28-s3-c',
            label:
              'Déverser 50 litres de sulfate de fer pur sur la pelouse calcaire chaque année pour colorer les fleurs en bleu intense.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough chimique ! Le sulfate de fer en excès acidifie mal, salinise/brûle les racines et pollue la vie du sol.",
          },
          {
            id: 'fm-28-s3-d',
            label:
              'Garder l’hortensia macrophylla en pot à l’ombre fraîche et choisir pour la pleine terre des espèces bien plus tolérantes (abélia, laurier-tin, ou H. paniculata à mi-ombre fraîche).',
            isCorrect: true,
            feedback:
              "Birdie magistral ! Travailler avec son terroir plutôt que contre lui offre des massifs florifères, sains et infiniment moins gourmands en eau.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Hortensias en terrain calcaire méditerranéen',
      protocol:
        "En sol très calcaire du Sud, cultivez Hydrangea macrophylla dans un grand pot non poreux ou doublé (en gardant un bon drainage de fond) avec 2/3 terre de bruyère / substrat acide + 1/3 compost mûr/terreau feuilles. Placez à l'ombre lumineuse (exposition nord ou est, sans soleil brûlant après 11 h ni mistral). Arrosez à l'eau de pluie non calcaire et gardez un épais paillage organique (écorces de pin, feuilles mortes). Pour une pleine terre calcaire à mi-ombre, Hydrangea paniculata ou H. quercifolia sont bien plus conciliants ; au soleil sec, préférez abélia, ciste, viburnum tinus ou céanothe.",
      precaution:
        "Oubliez l'espoir de maintenir un hortensia « bleu » en pleine terre calcaire (la coloration bleue exige un sol acide riche en aluminium biodisponible). Un excès d'engrais bleuisseurs ou d'ardoise finit par intoxiquer la motte sans résultat durable.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-29',
    courseId: 'fleurs-massifs-sud',
    par: 5,
    distanceMeters: 495,
    topicKey: 'protection-haie-terrasse-mistral',
    title: 'Protéger une jeune haie et la terrasse du mistral',
    categoryLabel: 'Vent & Aménagement',
    scenario:
      "Votre maison neuve en vallée du Rhône domine une parcelle balayée par de violentes rafales de mistral à plus de 90 km/h. Votre jeune haie ornementale penche déjà, les feuilles sèchent sur les bords et les pots se couchent sur la terrasse.",
    steps: [
      {
        stepTitle: 'Étape 1 : choisir l’écran brise-vent le plus efficace',
        prompt:
          'Quel type de protection calme réellement le mistral sans créer de tourbillons destructeurs derrière ?',
        caddieHint:
          'Le vent doit être freiné et filtré, jamais arrêté brutalement comme contre un barrage.',
        options: [
          {
            id: 'fm-29-s1-a',
            label:
              'Un mur en béton plein et lisse de 2 mètres de haut totalement étanche face à la direction du vent.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker à turbulences ! Un mur plein renvoie le vent vers le haut puis le fait replonger en rouleau violent juste derrière, détruisant massifs et jeunes plants.",
          },
          {
            id: 'fm-29-s1-b',
            label:
              'Une haie champêtre mixte ou un écran brise-vent perméable (~40–50 % de porosité) qui filtre et ralentit le vent sur 10 à 15 fois sa hauteur.',
            isCorrect: true,
            feedback:
              "Lecture aérodynamique parfaite ! Filtrer le vent évite les tourbillons brutaux et étend la zone abritée loin sur toute la terrasse et le jardin.",
          },
          {
            id: 'fm-29-s1-c',
            label:
              'Une grande bâche plastique tendue et totalement imperméable fixée sur des piquets fins en bambou.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Déchirure assurée dans le rough ! Une bâche pleine se comporte comme une voile de bateau : elle s'arrache dès la première rafale de mistral.",
          },
          {
            id: 'fm-29-s1-d',
            label:
              'Une rigole d’eau creusée devant la haie pour alourdir l’air sec avant son passage sur la terrasse.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle fantaisiste ! Un simple fossé ne freine aucunement des rafales à 90 km/h et risque de noyer les racines si l'argile retient l'eau.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : tuteurer les jeunes sujets sans les étrangler',
        prompt:
          'Comment tuteurez-vous vos jeunes arbustes et arbres pour qu’ils résistent et fortifient leur tronc ?',
        caddieHint:
          'Un peu de mouvement naturel à la cime renforce le bois du tronc ; l’immobilisation totale le rend fragile.',
        options: [
          {
            id: 'fm-29-s2-a',
            label:
              'Lier le tronc avec du fil de fer nu serré très fort à trois hauteurs jusqu’au sommet de la flèche.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker étrangleur ! Le fil de fer entaille l'écorce dès la croissance et un maintien rigide jusqu'en haut empêche l'arbre de muscler son tronc.",
          },
          {
            id: 'fm-29-s2-b',
            label:
              'Poser un tuteur bas côté vent dominant (ou bipode/haubanage souple) avec un lien large élastique non étranglant permettant un léger balancement.',
            isCorrect: true,
            feedback:
              "Superbe swing maîtrisé ! L'ancrage stabilise la motte pendant l'enracinement tout en laissant la ramure répondre en souplesse aux rafales.",
          },
          {
            id: 'fm-29-s2-c',
            label:
              'Ne rien tuteurer ni tasser la terre autour des jeunes mottes dans l’espoir que le vent force les racines immédiatement.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Une jeune motte secouée casse ses fines radicelles à chaque rafale et forme un entonnoir d'air desséchant au pied.",
          },
          {
            id: 'fm-29-s2-d',
            label:
              'Couler 20 cm de béton au pied de chaque arbuste pour verrouiller définitivement la motte.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Imperméable ! Le béton étouffe les racines, empêche l'eau de pluie de s'infiltrer et condamne la haie.",
          },
        ],
      },
      {
        stepTitle: 'Étape 3 : contrer l’effet desséchant du vent sur l’eau et les pots',
        prompt:
          'Quel entretien hydrique et choix de matériaux limite les brûlures du mistral les deux premières années ?',
        caddieHint:
          'Le mistral évapore l’eau des feuilles même en hiver : paillage lourd, suivi d’arrosage et essences aguerries.',
        options: [
          {
            id: 'fm-29-s3-a',
            label:
              'Renforcer un paillage lourd (galets/écorces grossières), arroser aussi par hiver sec/venteux, alourdir les pots en terre cuite et miser sur des essences robustes.',
            isCorrect: true,
            feedback:
              "Birdie complet ! L'éléagnus, le laurier-tin, le filaire, l'arbousier ou le romarin tiennent superbement au vent sec quand leur hydratation est suivie.",
          },
          {
            id: 'fm-29-s3-b',
            label:
              'Stopper tout arrosage d’octobre à avril même après dix jours de mistral sec, et pailler en paillettes ultra-légères.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker asséché ! Les jeunes persistants se dessèchent mortellement en hiver sec et venteux, tandis que les paillis légers s'envolent chez le voisin.",
          },
          {
            id: 'fm-29-s3-c',
            label:
              'Choisir des bananiers d’ornement et grands érables japonais en pots plastique légers directement face au nord.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Désastre dans le rough ! Leurs larges feuilles tendres sont déchirées en lambeaux dès le premier épisode venteux.",
          },
          {
            id: 'fm-29-s3-d',
            label:
              'Brumiser les feuilles en pluie fine en plein mistral à 13 h pour compenser l’air sec.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle évaporé ! L'eau est arrachée en quelques secondes par le vent avant d'atteindre les racines et accentue le stress foliaire.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Aménager une haie ou terrasse face au mistral',
      protocol:
        "1) Brise-vent : privilégiez un filtre perméable (~40–50 % d'air traversant) — haie variée locale (laurier-tin, éléagnus, filaire à feuilles étroites, arbousier, cyprès de Provence en rideau alterné) ou brande/ganivelle bien haubanée — efficace sur une zone abritée d'environ 10 à 15 fois sa hauteur. 2) Tuteurage : placez le tuteur oblique face au vent dominant (ou 2–3 piquets bas), avec un lien large en caoutchouc/toile en forme de 8, contrôlé tous les 6 mois et retiré après 2 ans. 3) Eau & sol : paillage lourd (galets, écorce calibre fort, gravier grossier) et arrosage profond même hors été après de longues séquences ventées sèches les 2–3 premières années.",
      precaution:
        "Évitez les haies monospécifiques de thuya ou leylandii qui brunissent au sec et transmettent vite les maladies/ravageurs. Sur terrasse, préférez de larges pots lourds en terre cuite stables plutôt que des contenants hauts et étroits qui basculent sous les rafales.",
      redFlag:
        "Contrôlez régulièrement le lien de tuteurage : oublié en place, même un lien souple finit par étrangler l'écorce et provoquer la cassure du tronc en pleine tempête.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-30',
    courseId: 'fleurs-massifs-sud',
    par: 5,
    distanceMeters: 476,
    topicKey: 'mimosa-chlorose-calcaire',
    title: 'Mimosa jaunissant en terrain calcaire',
    categoryLabel: 'Sols calcaires & Arbres',
    scenario:
      "Votre beau mimosa d'hiver (Acacia dealbata) planté dans une terre argilo-calcaire près d'Aix peine à verdir : ses jeunes pousses plumeuses deviennent jaune citron, la floraison rétrécit et quelques rameaux sèchent depuis l'année dernière.",
    steps: [
      {
        stepTitle: 'Étape 1 : identifier le rôle clé du porte-greffe en sol calcaire',
        prompt:
          'Pourquoi tant de mimosas jaunissent-ils rapidement dans les sols calcaires du Sud ?',
        caddieHint:
          'Ce que vous ne voyez pas sous terre — le pied de base sur lequel l’arbre est greffé — change tout face au calcaire.',
        options: [
          {
            id: 'fm-30-s1-a',
            label:
              'Un mimosa franc de pied (non greffé) est calcifuge : en sol calcaire il faut impérativement un sujet greffé sur Acacia retinodes.',
            isCorrect: true,
            feedback:
              "Superbe lecture souterraine ! Acacia retinodes (« mimosa des quatre saisons ») tolère bien mieux le calcaire et alimente correctement la ramure en fer.",
          },
          {
            id: 'fm-30-s1-b',
            label:
              'Le mimosa réclame une terre 100 % crayeuse et jaunira automatiquement s’il reçoit un peu de sol acide.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Diagnostic inversé dans le bunker ! Acacia dealbata affectionne naturellement les terres siliceuses légèrement acides (comme l'Estérel ou le Tanneron).",
          },
          {
            id: 'fm-30-s1-c',
            label:
              'Les feuilles jaunes annoncent que les fleurs d’hiver vont apparaître en juillet plutôt qu’en février.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Une décoloration générale du feuillage traduit un stress racinaire (chlorose), jamais un simple changement de date florale.",
          },
          {
            id: 'fm-30-s1-d',
            label:
              'Le jaunissement prouve qu’il manque d’un bain d’eau permanent autour du tronc toute l’année.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle asphyxiant ! Un excès d'eau en sol calcaire lourd bloque encore plus vite le fer et pourrit les racines superficielles.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : soutenir en douceur un mimosa déjà planté',
        prompt:
          'Comment soulagez-vous un sujet chlorosé en place sans blesser son système racinaire fragile ?',
        caddieHint:
          'Le mimosa a des racines très superficielles et redoute à la fois la bêche et le sur-arrosage calcaire.',
        options: [
          {
            id: 'fm-30-s2-a',
            label:
              'Bêcher profondément au pied chaque mois et incorporer 20 kg de chaux vive pour « assainir » la terre.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker catastrophique ! Vous coupez les racines superficielles (ce qui favorise en plus le drageonnage) et la chaux aggrave fortement la chlorose.",
          },
          {
            id: 'fm-30-s2-b',
            label:
              'Noyer le pied chaque soir avec l’eau très dure du réseau municipal pour rincer le feuillage par capillarité.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Double bogey calcaire ! L'eau dure rajoute sans cesse du calcium autour de racines déjà asphyxiées.",
          },
          {
            id: 'fm-30-s2-c',
            label:
              'Éviter de bêcher au pied, pailler organiquement (hors tronc), arroser sobrement plutôt à l’eau de pluie et corriger au besoin avec un chélate de fer EDDHA adapté au calcaire.',
            isCorrect: true,
            feedback:
              "Coup d'expert ! Sans traumatiser les racines, vous améliorez doucement la vie du sol et débloquez le fer biodisponible même à pH élevé.",
          },
          {
            id: 'fm-30-s2-d',
            label:
              'Couper intégralement la moitié des racines visibles avec une hachette pour stimuler de jeunes pivots profonds.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough destructeur ! Le mimosa cicatrise mal et risque de basculer au premier coup de mistral violent.",
          },
        ],
      },
      {
        stepTitle: 'Étape 3 : calendrier de taille et précautions régionales',
        prompt:
          'À quel moment taillez-vous le mimosa pour ne jamais sacrifier sa floraison d’hiver ?',
        caddieHint:
          'Observez le cycle des boutons : ils se préparent longuement dès l’été précédent.',
        options: [
          {
            id: 'fm-30-s3-a',
            label:
              'En septembre-octobre juste avant les pluies d’automne afin qu’il reste bas pendant tout l’hiver.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker sans fleurs ! À l'automne, les boutons jaune d'or sont déjà formés : vous supprimez toute la floraison de janvier-février.",
          },
          {
            id: 'fm-30-s3-b',
            label:
              'Juste après la floraison (mars-avril), par une taille légère qui préserve la cicatrisation et la prochaine vague de boutons.',
            isCorrect: true,
            feedback:
              "Superbe birdie doré ! L'arbre profite de tout le printemps pour se ramifier et initier les futures grappes parfumées.",
          },
          {
            id: 'fm-30-s3-c',
            label:
              'En plein gel de janvier à -6 °C en écimant toutes les grosses branches charpentières au ras du tronc.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle glacial ! Le mimosa cicatrise mal les grosses coupes et gèle vite autour des plaies ouvertes.",
          },
          {
            id: 'fm-30-s3-d',
            label:
              'Ne jamais supprimer les drageons ni surveiller les semis si vous habitez un massif naturel acide comme les Maures ou l’Estérel.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Vigilance écologique manquée ! En terrain acide siliceux du littoral, Acacia dealbata peut devenir envahissant et concurrencer la flore locale.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Mimosa (Acacia dealbata) en terrain calcaire',
      protocol:
        "À l'achat en sol calcaire, exigez un sujet greffé sur Acacia retinodes (et supprimez les éventuels rejets/drageons partant sous le point de greffe). Installez à l'abri du mistral glacial (bois cassant). Ne bêchez jamais au pied : paillage organique sain (feuilles, BRF mûr) sans coller au collet, arrosage modéré à l'eau de pluie si possible. En cas de chlorose marquée, apportez compost mûr et un chélate de fer forme EDDHA (stable en pH calcaire, au printemps). Taillez légèrement juste après floraison (mars-avril), jamais en automne.",
      precaution:
        "Rusticité limite vers -5 à -7 °C selon la durée du gel et l'humidité : protégez les jeunes pieds par grand froid annoncé. En revanche, soyez vigilant sur les sols acides/siliceux (Maures, Estérel, Côte d'Azur) où le mimosa non greffé est reconnu espèce exotique envahissante.",
      redFlag:
        "Évitez de planter près d'un mur ou d'une canalisation : le mimosa pousse très vite, drageonne facilement et ses branches chargées de pluie ou de neige peuvent casser sous le vent.",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-31',
    courseId: 'fleurs-massifs-sud',
    par: 5,
    distanceMeters: 504,
    topicKey: 'plumbago-du-cap-facade',
    title: 'Plumbago du Cap sur façade ensoleillée',
    categoryLabel: 'Plantes grimpantes',
    scenario:
      "Le long de votre façade couleur ocre baignée de soleil, le plumbago du Cap (Plumbago auriculata / dentelaire) étale de magnifiques grappes bleu azur de mai à octobre. Mais son feuillage jaunit légèrement en sol calcaire et l'hiver s'annonce frais dans les terres.",
    steps: [
      {
        stepTitle: 'Étape 1 : réunir lumière, drainage et équilibre du sol',
        prompt:
          'Quel environnement évite à la fois le jaunissement chlorotique et le manque de floraison du plumbago ?',
        caddieHint:
          'C’est un grand amoureux du soleil plein sud, mais son feuillage vire au jaune en terre lourde calcaire et détrempée.',
        options: [
          {
            id: 'fm-31-s1-a',
            label:
              'Un plein soleil abrité du mistral dans un sol bien drainé (ou grand bac drainant), avec eau douce si possible contre la chlorose.',
            isCorrect: true,
            feedback:
              "Plein centre ! Bien drainé et exposé plein sud, le plumbago déploie son bleu céleste sans jaunir excessivement ni s'étioler.",
          },
          {
            id: 'fm-31-s1-b',
            label:
              'Un mur orienté plein nord constamment ombragé et arrosé chaque matin avec une eau très calcaire.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Double obstacle froid et calcaire ! L'ombre froide stoppe les grappes bleues et l'eau dure accentue vite la chlorose du feuillage.",
          },
          {
            id: 'fm-31-s1-c',
            label:
              'Une cuvette d’argile compacte saturée d’eau de ruissellement au pied d’une gouttière sans évacuation.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker asphyxiant ! Les racines du plumbago pourrissent dès le premier hiver humide dans une terre compacte détrempée.",
          },
          {
            id: 'fm-31-s1-d',
            label:
              'Un pot minuscule de 15 cm en plein courant d’air venteux pour concentrer son feuillage en boule.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Le plumbago est un arbuste sarmenteux vigoureux : trop à l'étroit au vent, il sèche en quelques heures l'été.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : réussir la taille de début de printemps',
        prompt:
          'Comment et quand taillez-vous le plumbago pour décupler sa floraison estivale ?',
        caddieHint:
          'Il porte ses grappes bleues sur les jeunes pousses de l’année même : une taille franche après les gels le rajeunit superbement.',
        options: [
          {
            id: 'fm-31-s2-a',
            label:
              'Le raser entièrement à 5 cm du sol début novembre avant que le froid n’arrive.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker risqué ! Couper tôt expose les moignons frais au gel et supprime le matelas naturel de tiges qui protège la souche.",
          },
          {
            id: 'fm-31-s2-b',
            label:
              'Attendre mars-avril (après les risques de gel) pour rabattre d’un tiers à la moitié au-dessus d’yeux vigoureux, en ôtant le bois mort.',
            isCorrect: true,
            feedback:
              "Superbe coup d'approche ! Cette taille printanière stimule de nombreux rameaux jeunes qui fleuriront généreusement tout l'été jusqu'en automne.",
          },
          {
            id: 'fm-31-s2-c',
            label:
              'Tailler sévèrement début juillet en plein pic de bouton pour retarder les fleurs jusqu’en décembre.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Erreur dans le rough ! Vous sacrifiez le meilleur de sa floraison d'été en pleine lumière.",
          },
          {
            id: 'fm-31-s2-d',
            label:
              'Ne jamais tailler durant dix ans tout en arrosant copieusement la ramure sèche en plein gel.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle enchevêtré ! Sans taille, le pied se dégarnit du bas en bois cassant et les arrosages hivernaux favorisent le gel racinaire.",
          },
        ],
      },
      {
        stepTitle: 'Étape 3 : protéger sa rusticité limite pendant l’hiver',
        prompt:
          'Des gelées matinales à -5 °C sont annoncées dans votre secteur. Comment protégez-vous la souche ?',
        caddieHint:
          'Le feuillage et les extrémités souffrent vite, mais une souche bien paillée repart souvent depuis le pied au printemps.',
        options: [
          {
            id: 'fm-31-s3-a',
            label:
              'Enfermer tout l’arbuste dans une bâche plastique collée contre le mur et arroser au pied tous les deux jours.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle d'eau condensée ! Plastique humide + froid nocturne font pourrir la plante bien plus vite que l'air sec.",
          },
          {
            id: 'fm-31-s3-b',
            label:
              'Le déterrer chaque hiver à racines nues pour l’entreposer au congélateur en dormance forcée.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker absurde ! C'est un arbuste gélif : les températures négatives profondes détruisent définitivement ses tissus.",
          },
          {
            id: 'fm-31-s3-c',
            label:
              'Retirer immédiatement le paillage autour du pied pour que la terre nue capte davantage de gel sec.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rough exposé ! Le collet nu encaisse le froid brutal et les racines risquent de périr sous -5 °C.",
          },
          {
            id: 'fm-31-s3-d',
            label:
              'Pailler généreusement la souche (feuilles sèches/paille), poser temporairement un voile P17 contre la façade et réduire nettement les arrosages en dormance.',
            isCorrect: true,
            feedback:
              "Birdie azur ! La chaleur restituée par le mur ocre, le paillage et le voile respirant sauvent la souche et garantissent un beau départ dès avril.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Plumbago du Cap : soleil, taille et rusticité limite',
      protocol:
        "Installez Plumbago auriculata en plein soleil contre une façade chaude abritée du mistral (palissez ses longues tiges souples : il ne s'agrippe pas seul !). Sol léger, très drainant (ajoutez gravier/pouzzolane en terre lourde). En cas de chlorose en sol calcaire, surfacez au compost mûr et privilégiez l'eau de pluie. En mars-avril, après les derniers gels, rabattez franchement (1/3 à 1/2, ou plus court si les tiges ont gelé) : il fleurit sur le bois de l'année ! En hiver froid, paillage épais au pied + voile P17 temporaire (ou rentrez les pots hors gel lumineux).",
      precaution:
        "Rusticité modeste : feuillage atteint vers -2 à -3 °C, souche menacée vers -5 à -7 °C (surtout en sol humide). Ne désespérez pas en mars s'il paraît sec après un gel : grattez l'écorce à la base et attendez mai, il repart très souvent vigoureusement du pied !",
      approaches: ['Jardin naturel'],
    },
  },
  {
    id: 'fm-32',
    courseId: 'fleurs-massifs-sud',
    par: 5,
    distanceMeters: 520,
    topicKey: 'cochenilles-bouclier-laurier-camelia',
    title: 'Cochenilles à bouclier sur laurier-sauce et pittosporum',
    categoryLabel: 'Ravageurs & Soins doux',
    scenario:
      "Sur votre laurier-sauce près de la cuisine et le pittosporum voisin, les feuilles brillent d'un miellat collant bientôt noirci par la fumagine. En retournant les tiges et la nervure centrale, vous repérez de petites coques brunes bombées et cireuses solidement fixées.",
    steps: [
      {
        stepTitle: 'Étape 1 : comprendre pourquoi les cochenilles résistent aux jets simples',
        prompt:
          'Quel rôle joue la petite carapace brune bombée des cochenilles à bouclier ?',
        caddieHint:
          'Imaginez une armure cireuse collée sur l’écorce qui abrite à la fois la femelle et sa ponte.',
        options: [
          {
            id: 'fm-32-s1-a',
            label:
              'C’est une armure cireuse étanche qui protège la femelle et ses œufs des pluies, des prédateurs et des pulvérisations aqueuses trop légères.',
            isCorrect: true,
            feedback:
              "Excellente approche ! Comprendre ce bouclier explique pourquoi un simple jet d'eau ne suffit pas : il faut une action mécanique ou asphyxiante.",
          },
          {
            id: 'fm-32-s1-b',
            label:
              'Il s’agit simplement de petites graines de laurier tombées du ciel qui s’enracineront si l’on arrose.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Erreur dans le bunker ! Ces coques cachent des insectes piqueurs-suceurs qui affaiblissent l'arbuste et rejettent le miellat collant.",
          },
          {
            id: 'fm-32-s1-c',
            label:
              'C’est la trace normale d’un manque de sel dans le sol : un seau d’eau salée décolle aussitôt les coques.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle salin fatal ! L'eau salée empoisonne durablement les racines de vos arbustes sans résoudre l'infestation.",
          },
          {
            id: 'fm-32-s1-d',
            label:
              'Ce sont des larves de coccinelles en train de tisser leur cocon protecteur bénéfique.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Confusion dans le rough ! Les coccinelles ne produisent jamais de miellat collant ni de fumagine noire sur les feuilles.",
          },
        ],
      },
      {
        stepTitle: 'Étape 2 : agir mécaniquement puis asphyxier naturellement',
        prompt:
          'Quel traitement naturel respectueux perce l’armure cireuse sans brûler les feuilles ?',
        caddieHint:
          'Associez le retrait manuel des coques accessibles et une fine pellicule huileuse savonneuse appliquée le soir.',
        options: [
          {
            id: 'fm-32-s2-a',
            label:
              'Badigeonner la ramure au gasoil ou à l’huile de vidange en plein midi sous 32 °C.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Pollution grave ! Totalement toxique et interdit : brûle les feuilles, contamine le sol et rend impropre tout laurier-sauce culinaire.",
          },
          {
            id: 'fm-32-s2-b',
            label:
              'Gratter/retirer les carapaces accessibles (brosse douce ou chiffon savonneux/alcool 70° dilué), puis pulvériser huile de colza horticole + savon noir doux le soir à l’ombre.',
            isCorrect: true,
            feedback:
              "Superbe coup d'orfèvre ! Le grattage élimine le gros du foyer et l'émulsion huileuse naturelle étouffe les cochenilles sous leur carapace sans résidu toxique.",
          },
          {
            id: 'fm-32-s2-c',
            label:
              'Pulvériser une forte dose d’huile minérale pure à 14 h en plein cagnard pour faire fondre la cire.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker brûlé ! Toute huile pulvérisée en plein soleil ou par forte chaleur (> 28 °C) cuit littéralement les feuilles persistantes.",
          },
          {
            id: 'fm-32-s2-d',
            label:
              'Vaporiser simplement un parfum d’intérieur sur les feuilles collantes pour masquer l’odeur de la fumagine.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Dans le rough ! Cela ne décroche ni n'asphyxie aucune cochenille tout en agressant les stomates des feuilles.",
          },
        ],
      },
      {
        stepTitle: 'Étape 3 : suivi des éclosions et prévention durable',
        prompt:
          'Une première application est faite : quelle suite assure le succès définitif sur toute la saison ?',
        caddieHint:
          'Les œufs cachés sous les carapaces mortes vont éclore en jeunes larves mobiles vulnérables.',
        options: [
          {
            id: 'fm-32-s3-a',
            label:
              'Oublier totalement l’arbuste pendant deux ans et doubler l’azote au printemps pour faire pousser de nouvelles feuilles.',
            isCorrect: false,
            hazard: 'rough',
            feedback:
              "Rechute dans le rough ! L'excès d'azote rend la sève irrésistible et les larves rescapées reconstituent vite la colonie.",
          },
          {
            id: 'fm-32-s3-b',
            label:
              'Arroser abondamment les feuilles chaque soir avec de la bouillie bordelaise concentrée pour dissoudre la fumagine.',
            isCorrect: false,
            hazard: 'water',
            feedback:
              "Obstacle cuivré inutile ! Le cuivre pollue le sol et ne supprime pas la cause première : sans miellat de cochenilles, la fumagine s'en va seule.",
          },
          {
            id: 'fm-32-s3-c',
            label:
              'Brûler les branches coupées dans un foyer fermé juste à côté des jeunes pousses saines.',
            isCorrect: false,
            hazard: 'bunker',
            feedback:
              "Bunker enfumé ! La chaleur brûle les rameaux sains sans régler l'équilibre du feuillage ni le suivi des larves.",
          },
          {
            id: 'fm-32-s3-d',
            label:
              'Renouveler le passage 10–15 jours plus tard pour cibler les jeunes larves mobiles sans bouclier, aérer le cœur par la taille, nettoyer la fumagine et limiter l’azote.',
            isCorrect: true,
            feedback:
              "Eagle final sur le 18e ! Le rappel brise la seconde génération, l'aération décourage l'installation et la fumagine se décolle ensuite avec les pluies douces.",
          },
        ],
      },
    ],
    expertSheet: {
      title: 'Cochenilles à bouclier sur laurier-sauce, pittosporum et camélia',
      protocol:
        "1) Taillez et évacuez les rameaux intérieurs trop denses et très envahis pour faire circuler l'air et la lumière. 2) Grattez délicatement les coques brunes accessibles (brosse souple, chiffon humide ou coton imbibé d'alcool à 70° dilué localement). 3) Préparez dans 1 L d'eau tiède douce : 1 c. à soupe de vrai savon noir liquide + 1 c. à soupe d'huile végétale de colza horticole (+ 1 c. à café d'alcool à 70° facultative hors laurier-sauce consommé), secouez énergiquement et pulvérisez recto-verso sur tiges et feuilles. 4) Renouvelez 10 à 15 jours plus tard pour neutraliser les jeunes larves mobiles fraîchement écloses.",
      precaution:
        "Intervenez impérativement le soir ou par temps couvert doux (jamais en plein soleil ni par > 28–30 °C) afin d'éviter toute brûlure foliaire. Pour un laurier-sauce utilisé en cuisine, rincez abondamment les feuilles à l'eau claire avant récolte et laissez plusieurs semaines après tout passage huileux.",
      redFlag:
        "La fumagine (suie noire) n'est qu'un symptôme poussant sur le miellat collant : si vous éradiquez les cochenilles et éloignez les fourmis qui les « élèvent » (collier de glu ou barrière au tronc si besoin), la fumagine disparaîtra naturellement. Vérifiez aussi les plantes voisines (citronnier, olivier, camélia).",
      approaches: ['Jardin naturel'],
    },
  },
];
