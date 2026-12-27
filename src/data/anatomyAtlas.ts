import type {
  AnatomyBoardDef,
  AnatomyBoardId,
  AnatomyBodyGroup,
  AnatomyPointDef,
} from '../types/game';

export const ANATOMY_BODY_GROUPS: ReadonlyArray<{
  id: AnatomyBodyGroup;
  label: string;
}> = [
  { id: 'mains', label: 'Mains' },
  { id: 'pieds', label: 'Pieds' },
  { id: 'tete', label: 'Tête & Nuque' },
  { id: 'oreille', label: 'Oreille' },
];

export const ANATOMY_BOARDS: readonly AnatomyBoardDef[] = [
  {
    id: 'hand-dorsal',
    title: 'Dos de la main droite',
    shortTitle: 'Dos de la main',
    bodyGroup: 'mains',
    imageUrl: './anatomy/hand-dorsal.webp',
    description:
      'Repères du dos de la main et du poignet : maux de tête, torticolis, poignet de golfeuse et tensions des épaules.',
    points: [
      {
        id: 'gi4-hegu',
        boardId: 'hand-dorsal',
        code: 'GI4',
        name: 'Hegu · Fond de la vallée',
        landmark:
          'Au sommet du petit dôme charnu entre le pouce et l’index (collé à l’os de l’index quand on serre les deux doigts).',
        x: 36,
        y: 56,
        mainBenefits:
          'Grand point antidouleur de la tête, des mâchoires, des sinus et des tensions nerveuses.',
        gesture:
          'Pincer fermement entre le pouce et l’index de l’autre main vers l’os de l’index, 1 minute par main en expirant lentement.',
        precaution:
          'Formellement déconseillé pendant la grossesse (peut stimuler les contractions utérines).',
      },
      {
        id: 'sj5-waiguan',
        boardId: 'hand-dorsal',
        code: 'TR5',
        name: 'Waiguan · Barrière externe',
        landmark:
          'Sur le dos de l’avant-bras, 2 cun (environ 3 doigts) au-dessus du pli du poignet, entre les deux os.',
        x: 51,
        y: 86,
        mainBenefits:
          'Migraines latérales, raideur de nuque/épaules, douleurs articulaires du poignet et premiers frissons.',
        gesture:
          'Pression douce circulaire avec la pulpe du pouce pendant 1 à 2 minutes de chaque côté.',
        precaution:
          'Éviter d’appuyer sur une zone gonflée, rouge ou blessée.',
      },
      {
        id: 'ig3-houxi',
        boardId: 'hand-dorsal',
        code: 'IG3',
        name: 'Houxi · Ruisseau de l’arrière',
        landmark:
          'Sur le bord externe de la main (côté auriculaire), juste derrière l’articulation de la base du petit doigt.',
        x: 66,
        y: 47,
        mainBenefits:
          'Torticolis, raideur cervicale, douleurs dorsales et tensions de l’omoplate après jardinage ou swing.',
        gesture:
          'Appuyer fermement contre le bord de l’os en faisant de petits cercles 1 minute par main, en bougeant doucement le cou.',
        precaution:
          'Arrêter si une douleur aiguë descend dans le bras ou s’accompagne de fourmillements.',
      },
      {
        id: 'sj3-zhongzhu',
        boardId: 'hand-dorsal',
        code: 'TR3',
        name: 'Zhongzhu · Îlot central',
        landmark:
          'Dans le creux sur le dos de la main entre les os du 4e doigt (annulaire) et du 5e doigt (auriculaire), juste derrière les phalanges.',
        x: 58,
        y: 50,
        mainBenefits:
          'Bourdonnements d’oreille, vertiges légers, raideur des doigts et tensions de la nuque.',
        gesture:
          'Pression fine et rythmée avec le bout de l’index pendant 60 secondes sur chaque main.',
        precaution:
          'Si les vertiges ou acouphènes sont brutaux ou nouveaux, consulter rapidement un médecin.',
      },
      {
        id: 'gi5-yangxi',
        boardId: 'hand-dorsal',
        code: 'GI5',
        name: 'Yangxi · Ruisseau du Yang',
        landmark:
          'Dans le creux appelé « tabatière anatomique », à la base du pouce sur le bord externe du poignet (visible en relevant le pouce).',
        x: 39,
        y: 70,
        mainBenefits:
          'Poignet fatigué (sécateur, clubs de golf), petite douleur du pouce et tensions du côté radial de l’avant-bras.',
        gesture:
          'Masser très délicatement par effleurements circulaires tièdes 45 secondes à 1 minute.',
        precaution:
          'Ne pas forcer en cas de tendinite aiguë très inflammatoire (privilégier repos et froid doux).',
      },
      {
        id: 'gi1-shangyang',
        boardId: 'hand-dorsal',
        code: 'GI1',
        name: 'Shangyang · Angle de l’index',
        landmark:
          'Au coin externe de la base de l’ongle de l’index, du côté tourné vers le pouce.',
        x: 40,
        y: 17,
        mainBenefits:
          'Gorge irritée débutante, petite douleur dentaire passagère et coup de mou intellectuel.',
        gesture:
          'Pincement léger ou stimulation douce du bout de l’ongle/pouce pendant 30 secondes.',
        precaution:
          'Ne jamais abîmer la peau ou la cuticule ; éviter si panaris ou plaie.',
      },
      {
        id: 'ref-main-sinus',
        boardId: 'hand-dorsal',
        code: 'R-MS',
        name: 'Zone réflexe · Sinus',
        landmark:
          'Pulpe et sommet du majeur (les coussinets des doigts correspondent aux sinus et à la tête en réflexologie palmaire).',
        x: 52,
        y: 13,
        mainBenefits:
          'Nez encombré, légère pression frontale, sinus fatigués par le vent ou les pollens.',
        gesture:
          'Presser rythmiquement le sommet du majeur puis des autres doigts, 20 secondes par doigt.',
        precaution:
          'Ne remplace pas un lavage de nez au sérum physiologique ou un avis ORL si fièvre.',
      },
    ],
  },
  {
    id: 'hand-palm',
    title: 'Paume et poignet interne',
    shortTitle: 'Paume & poignet',
    bodyGroup: 'mains',
    imageUrl: './anatomy/hand-palm.webp',
    description:
      'Points apaisants et digestifs de la face interne de la main et du poignet : nausées, sommeil, stress et colonne.',
    points: [
      {
        id: 'mc6-neiguan',
        boardId: 'hand-palm',
        code: 'MC6',
        name: 'Neiguan · Barrière interne',
        landmark:
          'Face interne de l’avant-bras, à 3 travers de doigts sous le pli du poignet, exactement entre les deux tendons centraux.',
        x: 48,
        y: 84,
        mainBenefits:
          'Référence contre la nausée, le mal des transports, la boule au ventre et l’oppression liée au stress.',
        gesture:
          'Appuyer fermement mais sans douleur avec le pouce pendant 2 minutes en respirant profondément par le nez.',
        precaution:
          'Ne pas comprimer en cas de douleur thoracique suspecte (appeler le 15 si douleur irradiant dans le bras ou essoufflement).',
      },
      {
        id: 'c7-shenmen',
        boardId: 'hand-palm',
        code: 'C7',
        name: 'Shenmen · Porte de l’Esprit',
        landmark:
          'Dans le petit creux du pli interne du poignet, du côté de l’auriculaire (petit doigt), juste à côté du tendon.',
        x: 41,
        y: 70,
        mainBenefits:
          'Endormissement difficile, trac avant une compétition, palpitations bénignes de nervosité et agitation mentale.',
        gesture:
          'Pression circulaire très douce pendant 2 minutes le soir au lit, en allongeant l’expiration.',
        precaution:
          'Toute palpitation nouvelle, rapide ou accompagnée de malaise nécessite un avis médical.',
      },
      {
        id: 'p9-taiyuan',
        boardId: 'hand-palm',
        code: 'P9',
        name: 'Taiyuan · Abîme suprême',
        landmark:
          'Au pli interne du poignet, du côté du pouce, juste à côté du pouls radial.',
        x: 59,
        y: 69,
        mainBenefits:
          'Respiration courte, toux sèche légère, fatigue respiratoire en changement de saison.',
        gesture:
          'Effleurer et presser très légèrement sans couper le pouls, 1 minute par poignet.',
        precaution:
          'Pression toujours douce sur cette artère radiale ; consulter en cas de gêne respiratoire réelle.',
      },
      {
        id: 'mc8-laogong',
        boardId: 'hand-palm',
        code: 'MC8',
        name: 'Laogong · Palais du labeur',
        landmark:
          'Tout au centre de la paume, exactement là où la pointe du majeur se pose quand on ferme doucement la main.',
        x: 48,
        y: 49,
        mainBenefits:
          'Coup de stress immédiat, chaleur intérieure, mains tendues et surcharge émotionnelle.',
        gesture:
          'Appuyer en spirale lente avec le pouce opposé pendant 60 à 90 secondes en relâchant les épaules.',
        precaution:
          'Éviter d’appuyer sur une ampoule ou une écharde récente du jardin.',
      },
      {
        id: 'p10-yuji',
        boardId: 'hand-palm',
        code: 'P10',
        name: 'Yuji · Bord du ventre du poisson',
        landmark:
          'À mi-longueur du bord charnu de la base du pouce (éminence thénar), à la frontière entre la peau claire et rosée.',
        x: 65,
        y: 56,
        mainBenefits:
          'Gorge irritée, enrouement, fatigue vocale et sensation de chaleur dans la gorge.',
        gesture:
          'Frictionner puis presser doucement 1 minute sur chaque main avec un peu de crème ou à sec.',
        precaution:
          'Consulter si la gorge reste très douloureuse avec fièvre ou difficulté à avaler.',
      },
      {
        id: 'ref-paume-colonne',
        boardId: 'hand-palm',
        code: 'R-PC',
        name: 'Zone réflexe · Colonne & nuque',
        landmark:
          'Bord externe du pouce et de sa base (le long du premier os métacarpien, zone réflexe de la colonne vertébrale).',
        x: 69,
        y: 42,
        mainBenefits:
          'Accompagne les raideurs cervicales et dorsales en auto-massage discret n’importe où.',
        gesture:
          'Faire glisser le pouce opposé en petits « pas de chenille » du bout du pouce jusqu’au poignet, 5 passages.',
        precaution:
          'En cas de douleur vive avec perte de force dans la main, demander un avis médical.',
      },
      {
        id: 'ref-paume-digestion',
        boardId: 'hand-palm',
        code: 'R-PD',
        name: 'Zone réflexe · Intestins & transit',
        landmark:
          'Bas du creux de la paume, au-dessus du talon de la main côté auriculaire.',
        x: 40,
        y: 59,
        mainBenefits:
          'Ballonnements, transit un peu paresseux et inconfort digestif après un repas copieux.',
        gesture:
          'Masser dans le sens des aiguilles d’une montre avec le pouce pendant 1 à 2 minutes.',
        precaution:
          'Si douleurs abdominales aiguës, fièvre ou blocage du transit, consulter sans tarder.',
      },
    ],
  },
  {
    id: 'foot-sole',
    title: 'Plante du pied',
    shortTitle: 'Plante du pied',
    bodyGroup: 'pieds',
    imageUrl: './anatomy/foot-sole.webp',
    description:
      'Cartographie plantaire d’ancrage, digestion, plexus solaire, sinus et détente du bas du dos.',
    points: [
      {
        id: 'ref-pied-tete',
        boardId: 'foot-sole',
        code: 'R-TÊ',
        name: 'Zone réflexe · Tête & cerveau',
        landmark:
          'Coussin charnu du gros orteil (le gros orteil reflète la tête et la boîte crânienne).',
        x: 40,
        y: 17,
        mainBenefits:
          'Fatigue mentale, tête lourde en fin de journée et détente profonde avant le coucher.',
        gesture:
          'Pétrir et lisser délicatement toute la pulpe du gros orteil pendant 45 secondes par pied.',
        precaution:
          'Ne pas insister en cas de lésion cutanée, cor douloureux ou mycose active.',
      },
      {
        id: 'ref-pied-sinus',
        boardId: 'foot-sole',
        code: 'R-SI',
        name: 'Zone réflexe · Sinus',
        landmark:
          'Coussinets terminaux des petits orteils (2e, 3e et 4e orteils).',
        x: 53,
        y: 19,
        mainBenefits:
          'Aide à dégager les voies nasales hautes et à soulager les sinus engorgés.',
        gesture:
          'Pincer en douceur la pulpe de chaque orteil un à un pendant 15 à 20 secondes.',
        precaution:
          'Consulter si douleur sinusienne unilatérale intense ou fièvre persistante.',
      },
      {
        id: 'ref-pied-epaule',
        boardId: 'foot-sole',
        code: 'R-ÉP',
        name: 'Zone réflexe · Épaule',
        landmark:
          'Coussinet externe sous la base du petit orteil (face plantaire externe de l’avant-pied).',
        x: 60,
        y: 39,
        mainBenefits:
          'Relâchement indirect d’une épaule fatiguée après le golf ou la taille des haies.',
        gesture:
          'Masser en cercles doux avec le pouce pendant 1 minute, côté correspondant à l’épaule tendue.',
        precaution:
          'Éviter toute pression si fracture ou traumatisme récent de l’épaule ou du pied.',
      },
      {
        id: 'r1-yongquan',
        boardId: 'foot-sole',
        code: 'R1',
        name: 'Yongquan · Source jaillissante',
        landmark:
          'Dans le creux naturel sous le coussinet avant du pied, exactement à la jonction du tiers avant et des deux tiers arrière.',
        x: 49,
        y: 39,
        mainBenefits:
          'Ancrage, fatigue nerveuse, insomnie avec pensées qui tournent et bouffées de chaleur.',
        gesture:
          'Appuyer avec les deux pouces superposés ou rouler doucement le pied sur une balle de tennis tiède, 2 minutes le soir.',
        precaution:
          'Prudence en cas de neuropathie diabétique (tester la sensibilité et masser très légèrement).',
      },
      {
        id: 'ref-pied-plexus',
        boardId: 'foot-sole',
        code: 'R-PX',
        name: 'Zone réflexe · Plexus solaire',
        landmark:
          'Juste sous les coussinets de l’avant-pied, au creux central qui se dessine quand on replie légèrement les orteils.',
        x: 48,
        y: 46,
        mainBenefits:
          '« Boule au ventre », diaphragme bloqué, stress émotionnel et soupirs fréquents.',
        gesture:
          'Inspirer puis presser doucement le creux à l’expiration, 5 à 8 respirations profondes par pied.',
        precaution:
          'Toujours rester dans une pression agréable et ne jamais déclencher de crampe plantaire.',
      },
      {
        id: 'ref-pied-digestion',
        boardId: 'foot-sole',
        code: 'R-DG',
        name: 'Zone réflexe · Estomac & intestins',
        landmark:
          'Zone souple au milieu de la voûte plantaire, entre le creux haut du pied et le début du talon.',
        x: 50,
        y: 58,
        mainBenefits:
          'Digestion lente, ballonnements et sensation de ventre tendu après un repas.',
        gesture:
          'Balayer en douceur du talon vers les orteils puis dessiner un petit carré horaire, 1 à 2 minutes.',
        precaution:
          'Ne pas masser vigoureusement en cas de phlébite suspectée ou de douleur abdominale aiguë.',
      },
      {
        id: 'ref-pied-sciatique',
        boardId: 'foot-sole',
        code: 'R-SC',
        name: 'Zone réflexe · Bas du dos & sciatique',
        landmark:
          'Au centre de la partie basse du talon (zone réflexe du bassin et du nerf sciatique).',
        x: 49,
        y: 77,
        mainBenefits:
          'Détente complémentaire lors de lourdeur lombaire ou de tiraillements fessiers bénins.',
        gesture:
          'Appuyer fermement avec la phalange pliée ou une balle souple 1 minute par talon.',
        precaution:
          'Éviter en cas d’épine calcanéenne très douloureuse ou de déficit moteur de la jambe.',
      },
    ],
  },
  {
    id: 'foot-dorsal',
    title: 'Dessus du pied et cheville',
    shortTitle: 'Dessus du pied',
    bodyGroup: 'pieds',
    imageUrl: './anatomy/foot-dorsal.webp',
    description:
      'Points méridiens majeurs du coup-de-pied : colère et migraines (F3), acidité d’estomac (E44) et chevilles.',
    points: [
      {
        id: 'f2-xingjian',
        boardId: 'foot-dorsal',
        code: 'F2',
        name: 'Xingjian · Intervalle actif',
        landmark:
          'Sur le dessus du pied, juste en arrière de la membrane entre le gros orteil et le 2e orteil.',
        x: 44,
        y: 23,
        mainBenefits:
          'Coup de chaud émotionnel, irritabilité, maux de tête pulsatiles et yeux rouges de fatigue.',
        gesture:
          'Presser doucement vers l’intérieur pendant 45 secondes à 1 minute.',
        precaution:
          'Éviter en cas de peau irritée ou de mycose entre les orteils.',
      },
      {
        id: 'e44-neiting',
        boardId: 'foot-dorsal',
        code: 'E44',
        name: 'Neiting · Cour interne',
        landmark:
          'Sur le dessus du pied, dans le petit creux juste devant la jonction entre le 2e et le 3e orteil.',
        x: 51,
        y: 24,
        mainBenefits:
          'Brûlures d’estomac occasionnelles, reflux après repas épicé, gencives sensibles ou bouffées de chaleur.',
        gesture:
          'Masser en petits cercles frais pendant 1 minute par pied après un repas léger.',
        precaution:
          'Si le reflux est fréquent, nocturne ou gêne la déglutition, consulter un médecin.',
      },
      {
        id: 'vb43-xiaxi',
        boardId: 'foot-dorsal',
        code: 'VB43',
        name: 'Xiaxi · Ravin resserré',
        landmark:
          'Sur le dessus du pied, entre le 4e et le 5e orteil (petit orteil), juste en arrière du pli interdigital.',
        x: 61,
        y: 30,
        mainBenefits:
          'Migraines sur les côtés du crâne, tension des tempes et sensation d’oreilles bouchées.',
        gesture:
          'Pression circulaire modérée pendant 45 secondes à 1 minute de chaque côté.',
        precaution:
          'Ne pas appuyer sur une zone de cor douloureux ou d’ampoule de chaussures de golf.',
      },
      {
        id: 'f3-taichong',
        boardId: 'foot-dorsal',
        code: 'F3',
        name: 'Taichong · Assaut suprême',
        landmark:
          'Dans la gouttière entre les os du 1er et du 2e métatarse, environ deux doigts au-dessus de l’espace entre les deux premiers orteils.',
        x: 44,
        y: 38,
        mainBenefits:
          'Point star contre le stress, la frustration, les migraines de tension, les crampes et les réveils vers 3 h du matin.',
        gesture:
          'Glisser le pouce du creux des orteils jusqu’à la butée osseuse, puis presser 1 à 2 minutes en expirant.',
        precaution:
          'Prudence en cas de grossesse ou d’hypotension marquée (toujours en douceur).',
      },
      {
        id: 'vb41-zulinqi',
        boardId: 'foot-dorsal',
        code: 'VB41',
        name: 'Zulinqi · Près des larmes',
        landmark:
          'Sur le dessus externe du pied, dans le creux entre les 4e et 5e métatarses avant la butée des os.',
        x: 60,
        y: 44,
        mainBenefits:
          'Douleurs latérales de la hanche, migraines des tempes et raideur des côtes après effort.',
        gesture:
          'Pression douce verticale avec l’index pendant 60 secondes sur chaque pied.',
        precaution:
          'Éviter pendant la grossesse et sur toute entorse récente du bord externe du pied.',
      },
      {
        id: 'e41-jiexi',
        boardId: 'foot-dorsal',
        code: 'E41',
        name: 'Jiexi · Ruisseau relâché',
        landmark:
          'Tout au milieu du pli antérieur de la cheville, dans le petit creux entre les deux tendons releveurs du pied.',
        x: 49,
        y: 71,
        mainBenefits:
          'Chevilles fatiguées après 18 trous, lourdeur du front et digestion paresseuse.',
        gesture:
          'Masser en douceur en remontant vers la jambe pendant 1 minute.',
        precaution:
          'Ne pas manipuler en cas d’entorse aiguë chaude ou d’œdème brutal d’une seule cheville.',
      },
    ],
  },
  {
    id: 'foot-inner',
    title: 'Face interne du pied et cheville',
    shortTitle: 'Arche & cheville',
    bodyGroup: 'pieds',
    imageUrl: './anatomy/foot-inner.webp',
    description:
      'Profil interne du pied et du bas de jambe : sommeil et circulation (Rt6), lombaires (R3) et colonne (arche).',
    points: [
      {
        id: 'rt3-taibai',
        boardId: 'foot-inner',
        code: 'Rt3',
        name: 'Taibai · Suprême blancheur',
        landmark:
          'Sur le bord interne du pied, dans le creux juste en arrière et en dessous de la bosse du gros orteil.',
        x: 31,
        y: 79,
        mainBenefits:
          'Fatigue digestive, manque d’énergie après repas et ballonnements chroniques doux.',
        gesture:
          'Pression circulaire tiède pendant 1 minute par pied.',
        precaution:
          'Ne pas appuyer sur une crise d’hallux valgus enflammé ou de goutte aiguë.',
      },
      {
        id: 'rt4-gongsun',
        boardId: 'foot-inner',
        code: 'Rt4',
        name: 'Gongsun · Grand-père et petit-fils',
        landmark:
          'Sur le côté interne de l’arche, dans la dépression située en avant et sous la base du 1er métatarsien.',
        x: 43,
        y: 72,
        mainBenefits:
          'Nausées, estomac noué, lourdeur après repas et agitation mentale liée à la digestion.',
        gesture:
          'Masser en lissant doucement d’avant en arrière pendant 1 minute.',
        precaution:
          'Éviter toute pression forte en cas de grossesse ou de varice sensible au bord du pied.',
      },
      {
        id: 'ref-arche-colonne',
        boardId: 'foot-inner',
        code: 'R-AC',
        name: 'Zone réflexe · Colonne vertébrale',
        landmark:
          'Tout le long de la courbe osseuse interne de l’arche du pied (du gros orteil = cervicales au talon = lombaires/sacrum).',
        x: 57,
        y: 72,
        mainBenefits:
          'Soulage et assouplit globalement les tensions de la colonne vertébrale.',
        gesture:
          'Remonter en petits appuis successifs (« pas de chenille ») le long du bord interne, 5 passages lents.',
        precaution:
          'Consulter si une douleur dorsale s’accompagne de fièvre ou d’engourdissement des jambes.',
      },
      {
        id: 'r6-zhaohai',
        boardId: 'foot-inner',
        code: 'R6',
        name: 'Zhaohai · Mer lumineuse',
        landmark:
          'Dans le petit creux situé juste 1 travers de pouce sous la pointe ronde de la malléole interne.',
        x: 66,
        y: 62,
        mainBenefits:
          'Gorge sèche, réveils nocturnes de 3 h, sécheresse oculaire et insomnie de chaleur.',
        gesture:
          'Presser délicatement avec le bout du pouce pendant 1 à 2 minutes au calme le soir.',
        precaution:
          'Éviter toute pression si la cheville est gonflée ou douloureuse au toucher.',
      },
      {
        id: 'r3-taixi',
        boardId: 'foot-inner',
        code: 'R3',
        name: 'Taixi · Ruisseau suprême',
        landmark:
          'Dans la dépression souple à mi-distance entre la bosse de la malléole interne et le tendon d’Achille.',
        x: 76,
        y: 55,
        mainBenefits:
          'Fatigue de fond, pieds froids, lombalgies chroniques douces et récupération hivernale.',
        gesture:
          'Tenir chaudement entre pouce et index (avec R3 ou en douceur) pendant 1 à 2 minutes.',
        precaution:
          'Rester très doux sur le tendon d’Achille s’il est sensible ou raide.',
      },
      {
        id: 'rt6-sanyinjiao',
        boardId: 'foot-inner',
        code: 'Rt6',
        name: 'Sanyinjiao · Croisement des 3 Yin',
        landmark:
          'Sur la face interne de la jambe, 4 travers de doigts (3 cun) au-dessus de la malléole interne, juste derrière le bord du tibia.',
        x: 68,
        y: 34,
        mainBenefits:
          'Grand point du sommeil, des jambes lourdes, du confort digestif et de l’équilibre féminin.',
        gesture:
          'Pression circulaire tiède et enveloppante 1 à 2 minutes par jambe, surtout en fin de journée.',
        precaution:
          'Strictement contre-indiqué pendant la grossesse et à éviter sur une jambe suspecte de phlébite (rouge, chaude, gonflée).',
      },
    ],
  },
  {
    id: 'head-face',
    title: 'Visage et sommet du crâne',
    shortTitle: 'Visage & crâne',
    bodyGroup: 'tete',
    imageUrl: './anatomy/head-face.webp',
    description:
      'Points du visage et du crâne pour apaiser les pensées, les tempes, les yeux fatigués, le nez et la mâchoire.',
    points: [
      {
        id: 'vg20-baihui',
        boardId: 'head-face',
        code: 'VG20',
        name: 'Baihui · Cent réunions',
        landmark:
          'Tout au sommet du crâne, sur la ligne médiane, au croisement imaginaire d’une ligne reliant les deux oreilles.',
        x: 50,
        y: 12,
        mainBenefits:
          'Coup de fatigue, brouillard mental, besoin de recentrage et légèreté de l’esprit.',
        gesture:
          'Tapoter très légèrement du bout des doigts ou presser doucement 45 secondes en se grandissant.',
        precaution:
          'Geste très léger en cas d’hypertension non équilibrée ; éviter après un choc crânien.',
      },
      {
        id: 'yintang',
        boardId: 'head-face',
        code: 'EX-HN3',
        name: 'Yintang · Troisième œil',
        landmark:
          'Exactement au centre entre les deux sourcils, sur la petite zone lisse au-dessus de la racine du nez.',
        x: 50,
        y: 39,
        mainBenefits:
          'Ruminations mentales, endormissement difficile, tension du front et apaisement immédiat.',
        gesture:
          'Poser la pulpe du majeur et lisser lentement vers le haut ou faire de minuscules cercles 1 à 2 minutes.',
        precaution:
          'Ne pas appliquer d’huile essentielle irritante si près des yeux.',
      },
      {
        id: 'v2-zanzhu',
        boardId: 'head-face',
        code: 'V2',
        name: 'Zanzhu · Bambou rassemblé',
        landmark:
          'Au début interne de chaque sourcil, dans la petite encoche osseuse de l’arcade sourcilière.',
        x: 42,
        y: 38,
        mainBenefits:
          'Yeux secs et fatigués par le soleil ou la lecture, barre au front et sinus frontaux.',
        gesture:
          'Soutenir les deux points simultanément avec les index coudes posés sur la table, 45 secondes.',
        precaution:
          'Appuyer sur l’os de l’arcade, jamais sur le globe oculaire.',
      },
      {
        id: 'taiyang',
        boardId: 'head-face',
        code: 'EX-HN5',
        name: 'Taiyang · Grand Yang (tempe)',
        landmark:
          'Dans le petit creux souple de la tempe, environ un travers de doigt derrière le coin externe du sourcil.',
        x: 34,
        y: 41,
        mainBenefits:
          'Céphalées de tension qui serrent les tempes, fatigue oculaire et décompression en fin de journée.',
        gesture:
          'Dessiner des cercles lents et très doux vers l’arrière avec les majeurs des deux côtés, 1 minute.',
        precaution:
          'Toute céphalée brutale « en coup de tonnerre » impose un appel immédiat au 15.',
      },
      {
        id: 'gi20-yingxiang',
        boardId: 'head-face',
        code: 'GI20',
        name: 'Yingxiang · Accueil des parfums',
        landmark:
          'Dans le petit sillon contre l’aile externe de la narine, juste à la base de chaque côté du nez.',
        x: 45,
        y: 55,
        mainBenefits:
          'Nez bouché, rhinite saisonnière, début de rhume et sinus encombrés.',
        gesture:
          'Appuyer et effectuer 20 petits cercles bilatéraux en respirant lentement par le nez.',
        precaution:
          'Jamais d’huile essentielle pure près des narines ni sur peau irritée.',
      },
      {
        id: 'e3-juliao',
        boardId: 'head-face',
        code: 'E3',
        name: 'Juliao · Grand os de la joue',
        landmark:
          'Sur la pommette, à la verticale sous la pupille, exactement à hauteur du bas des narines.',
        x: 61,
        y: 54,
        mainBenefits:
          'Sinus maxillaires lourds, tension des joues et drainage doux du visage fatigué.',
        gesture:
          'Pression douce immobile ou micro-vibrations des majeurs sous les pommettes, 45 secondes.',
        precaution:
          'Consulter si douleur vive au visage sous l’œil avec fièvre ou écoulement épais.',
      },
      {
        id: 'e6-jiache',
        boardId: 'head-face',
        code: 'E6',
        name: 'Jiache · Os du chariot (mâchoire)',
        landmark:
          'Sur la bosse du muscle de la mâchoire (masséter), juste devant et au-dessus de l’angle inférieur de la mâchoire (on le sent en serrant les dents).',
        x: 60,
        y: 61,
        mainBenefits:
          'Mâchoire crispée la nuit (bruxisme), dents serrées par le stress et maux de tête associés.',
        gesture:
          'Relâcher la mâchoire bouche entrouverte et masser doucement en cercles lents, 1 minute.',
        precaution:
          'Si craquements douloureux ou blocage de l’articulation de la mâchoire, voir un dentiste.',
      },
    ],
  },
  {
    id: 'head-neck',
    title: 'Nuque, base du crâne et épaules',
    shortTitle: 'Nuque & épaules',
    bodyGroup: 'tete',
    imageUrl: './anatomy/head-neck.webp',
    description:
      'Points postérieurs essentiels contre les migraines occipitales, le torticolis et les trapèzes tendus.',
    points: [
      {
        id: 'vg16-fengfu',
        boardId: 'head-neck',
        code: 'VG16',
        name: 'Fengfu · Palais du vent',
        landmark:
          'Exactement au milieu de la nuque, dans le creux profond juste sous la bosse occipitale à la lisière des cheveux.',
        x: 50,
        y: 53,
        mainBenefits:
          'Tension occipitale, cou lourd après un coup de vent/mistral et brouillard de tête.',
        gesture:
          'Soutenir la tête vers l’arrière en pressant délicatement vers le haut pendant 45 secondes.',
        precaution:
          'Ne jamais appuyer brusquement sur la nuque ; éviter en cas de vertiges cervicaux sévères.',
      },
      {
        id: 'vb20-fengchi',
        boardId: 'head-neck',
        code: 'VB20',
        name: 'Fengchi · Étang du vent',
        landmark:
          'Dans les deux creux symétriques sous la base du crâne, entre les muscles de la nuque et derrière les oreilles.',
        x: 41,
        y: 56,
        mainBenefits:
          'Incontournable contre les maux de tête partant de la nuque, le torticolis, le rhume débutant et les yeux fatigués.',
        gesture:
          'Pouces placés dans les deux creux sous l’occiput, incliner légèrement la tête en arrière et respirer 1 minute.',
        precaution:
          'Rester progressif ; consulter si raideur de nuque brutale avec fièvre ou intolérance à la lumière.',
      },
      {
        id: 'v10-tianzhu',
        boardId: 'head-neck',
        code: 'V10',
        name: 'Tianzhu · Pilier céleste',
        landmark:
          'Sur la nuque à la hauteur de la base des cheveux, sur le bord charnu du muscle vertical de part et d’autre du creux central.',
        x: 58,
        y: 58,
        mainBenefits:
          'Cervicales fatiguées après jardinage ou lecture prolongée, nuque « en béton » et clarté mentale.',
        gesture:
          'Presser doucement les deux piliers musculaires simultanément pendant 1 minute.',
        precaution:
          'Éviter toute manœuvre de craquement cervical.',
      },
      {
        id: 'vg14-dazhui',
        boardId: 'head-neck',
        code: 'VG14',
        name: 'Dazhui · Grande vertèbre (C7)',
        landmark:
          'Dans le petit creux juste sous la vertèbre la plus proéminente à la base de la nuque (qu’on sent en baissant la tête).',
        x: 50,
        y: 74,
        mainBenefits:
          'Soutien en cas de frisson hivernal, chaleur dorsale haute et relâchement des épaules.',
        gesture:
          'Frotter doucement pour réchauffer avec le plat des doigts pendant 45 secondes ou poser une écharpe chaude.',
        precaution:
          'Ne jamais presser fort sur l’apophyse osseuse elle-même.',
      },
      {
        id: 'vb21-jianjing',
        boardId: 'head-neck',
        code: 'VB21',
        name: 'Jianjing · Puits de l’épaule',
        landmark:
          'Au point le plus haut et charnu du trapèze, à mi-chemin exact entre la base du cou et l’os de l’épaule.',
        x: 71,
        y: 78,
        mainBenefits:
          'Épaules crispées et trapèzes durs après désherbage, sac de golf porté ou stress prolongé.',
        gesture:
          'Saisir doucement le muscle à pleine main ou crocheter du bout des doigts en expirant longuement, 1 minute par côté.',
        precaution:
          'Contre-indiqué pendant la grossesse (effet stimulant descendant).',
      },
      {
        id: 'v11-dazhu',
        boardId: 'head-neck',
        code: 'V11',
        name: 'Dazhu · Grande navette',
        landmark:
          'En haut du dos, environ deux travers de doigts sur le côté sous le niveau de la vertèbre saillante C7.',
        x: 42,
        y: 81,
        mainBenefits:
          'Tensions entre les omoplates, raideur dorsale haute et respiration plus ample.',
        gesture:
          'S’auto-masser avec le bout des doigts ou adosser une balle souple contre un mur 1 minute.',
        precaution:
          'Éviter d’appuyer directement sur la colonne vertébrale ; rester sur les muscles.',
      },
    ],
  },
  {
    id: 'ear',
    title: 'Pavillon de l’oreille',
    shortTitle: 'Oreille',
    bodyGroup: 'oreille',
    imageUrl: './anatomy/ear.webp',
    description:
      'Points d’auriculothérapie doux (carte du « fœtus inversé ») : calme mental, dos, estomac et tête.',
    points: [
      {
        id: 'ear-shenmen',
        boardId: 'ear',
        code: 'OR-1',
        name: 'Shenmen · Porte de la sérénité',
        landmark:
          'Dans le coin supérieur interne de la fossette triangulaire (petit creux tout en haut à l’intérieur du pavillon).',
        x: 50,
        y: 28,
        mainBenefits:
          'Anxiété passagère, trac, sommeil agité et apaisement global de la douleur.',
        gesture:
          'Pincer délicatement entre le pouce derrière l’oreille et l’index dans la fossette, 1 minute en respirant lentement.',
        precaution:
          'Jamais d’aiguilles à la maison : uniquement des pressions douces avec les doigts propres.',
      },
      {
        id: 'ear-lombaires',
        boardId: 'ear',
        code: 'OR-2',
        name: 'Zone Lombaires & Dorsales',
        landmark:
          'Sur le haut de la crête courbe interne de l’oreille (l’anthélix, face à la fossette triangulaire).',
        x: 60,
        y: 40,
        mainBenefits:
          'Soulagement réflexe complémentaire du bas et du milieu du dos fatigués.',
        gesture:
          'Glisser lentement pouce et index le long de la crête ferme de haut en bas pendant 1 minute.',
        precaution:
          'Consulter si la lombalgie s’accompagne de fièvre ou descend dans la jambe avec perte de force.',
      },
      {
        id: 'ear-point-zero',
        boardId: 'ear',
        code: 'OR-0',
        name: 'Point Zéro · Rééquilibrage',
        landmark:
          'Dans la petite encoche cartilagineuse sur la racine horizontale de l’hélix, à l’entrée de la conque.',
        x: 44,
        y: 41,
        mainBenefits:
          'Grand point d’harmonisation du système nerveux autonome, de récupération et de recentrage.',
        gesture:
          'Poser la pulpe du petit doigt (ou un coton-tige sec) en pression douce immobile 45 secondes.',
        precaution:
          'Ne jamais enfoncer d’objet dans le conduit auditif.',
      },
      {
        id: 'ear-tragus',
        boardId: 'ear',
        code: 'OR-TR',
        name: 'Point du Tragus · Équilibre nerveux',
        landmark:
          'Sur le petit rebord cartilagineux souple situé tout devant le conduit de l’oreille, côté joue.',
        x: 35,
        y: 53,
        mainBenefits:
          'Calme les petites fringales de stress et aide à relâcher les tensions nerveuses.',
        gesture:
          'Pincer tout doucement le tragus entre pouce et index pendant 40 secondes de chaque côté.',
        precaution:
          'Arrêter si le cartilage est irrité, percé récemment ou douloureux.',
      },
      {
        id: 'ear-estomac',
        boardId: 'ear',
        code: 'OR-ES',
        name: 'Zone Estomac & Digestion',
        landmark:
          'Dans le grand creux central de l’oreille (la conque), juste autour de la fin de la crête horizontale centrale.',
        x: 48,
        y: 53,
        mainBenefits:
          'Estomac noué par le stress, ballonnements légers et digestion difficile.',
        gesture:
          'Masser en minuscules cercles lents avec le bout de l’auriculaire propre pendant 1 minute.',
        precaution:
          'Ne jamais introduire le doigt dans le conduit auditif et garder les ongles courts.',
      },
      {
        id: 'ear-cervicales',
        boardId: 'ear',
        code: 'OR-CV',
        name: 'Zone Cervicales & Nuque',
        landmark:
          'Sur le tiers inférieur de la crête interne (anthélix), juste au-dessus du lobe.',
        x: 60,
        y: 62,
        mainBenefits:
          'Raideur de la nuque et tension des hauts des épaules en complément des points du cou.',
        gesture:
          'Masser en pincement très léger le long du bas de la crête pendant 45 secondes.',
        precaution:
          'En cas de douleur d’oreille interne, écoulement ou baisse d’audition, consulter un médecin.',
      },
      {
        id: 'ear-lobe-tete',
        boardId: 'ear',
        code: 'OR-LB',
        name: 'Lobe · Tête, mâchoire & yeux',
        landmark:
          'Au centre souple et charnu du lobe de l’oreille (le « fœtus inversé » place la tête dans le lobe).',
        x: 44,
        y: 77,
        mainBenefits:
          'Maux de tête légers, yeux fatigués, détente de la mâchoire et relaxation profonde du visage.',
        gesture:
          'Masser le lobe entre pouce et index en étirant très légèrement vers le bas, 1 minute.',
        precaution:
          'Éviter d’appuyer sur un piercing récent ou infecté.',
      },
    ],
  },
];

export function getAnatomyBoardById(id: AnatomyBoardId): AnatomyBoardDef {
  const board = ANATOMY_BOARDS.find((b) => b.id === id);
  if (!board) {
    throw new Error(`Planche anatomique inconnue : ${id}`);
  }
  return board;
}

export function getAnatomyPointById(pointId: string): AnatomyPointDef | undefined {
  for (const board of ANATOMY_BOARDS) {
    const found = board.points.find((p) => p.id === pointId);
    if (found) return found;
  }
  return undefined;
}
