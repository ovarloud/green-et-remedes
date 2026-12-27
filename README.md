# Le Green des Remèdes

Jeu de golf-quiz **18 trous (Par 72)** dédié à la **naturopathie pratique** et au **jardinage naturel dans le Sud de la France**. Conçu comme une application web installable (**PWA**) ultra-lisible sur **iPhone, Android et tablette**, jouable même hors-ligne.

**Jouer et installer maintenant :** https://ovarloud.github.io/green-et-remedes/

---

## Les 5 parcours disponibles (18 trous Par 72 ou Express 9 trous Par 36)

1. **Golf des Maux du Quotidien** *(Santé & Naturopathie — 32 cas)* : dos, digestion, sommeil, articulations, ORL, peau, stress et récupération après le parcours.
2. **Golf de l'Herboriste & Aromathérapie** *(32 cas)* : tisanes, décoctions, hydrolats, cataplasmes et huiles essentielles majeures du Sud avec dilutions et contre-indications.
3. **Golf du Potager & Verger du Sud** *(32 cas)* : tomates, citronnier, olivier, figuier, courgettes, aromatiques, arrosage raisonné et purins naturels.
4. **Golf des Fleurs & Massifs Méditerranéens** *(32 cas)* : rosiers, lavandes, lauriers-roses, bougainvilliers, sols calcaires, taille et mistral.
5. **Grand Tour de Provence (Mixte)** : combine équitablement les 4 univers en un parcours complet.

Soit **128 cas pratiques uniques** (8 Par 3, 16 Par 4 et 8 Par 5 par golf thématique) avec **rotation anti-répétition** mémorisée localement.

## Comment fonctionne le score ?

- **Par 3 (1 étape)** : trouver le geste ou remède prioritaire.
- **Par 4 (2 étapes)** : comprendre la cause, puis choisir le bon soin.
- **Par 5 (3 étapes)** : analyser le cas, choisir le remède et retenir la précaution durable.
- **Sans erreur ni indice Caddie** : Birdie (-1) sur Par 3/4, **Eagle (-2)** sur Par 5.
- **Conseil du Caddie** : un indice bienveillant disponible à chaque étape.
- **Erreur** : balle dans le bunker, le rough ou l'obstacle d'eau (+1 coup, plafonné à **Triple Bogey +3** pour rester ludique).
- **Carnet de Remèdes** : chaque trou terminé débloque sa **Fiche de l'Expert** (protocole, précautions et signaux d'alerte médicale).

---

## Installer l'application sur téléphone ou tablette

Ouvrez **https://ovarloud.github.io/green-et-remedes/** :

### Sur iPhone ou iPad (Safari)
1. Touchez le bouton **Partager** (carré avec la flèche vers le haut).
2. Choisissez **Sur l'écran d'accueil**.
3. Touchez **Ajouter** en haut à droite.

### Sur Android (Chrome)
1. Touchez **« Installer l'application »** depuis la fenêtre proposée (ou le menu **⋮** en haut à droite).
2. Confirmez **Installer**.

Une fois installée, l'icône verte *Green Remèdes* apparaît sur l'écran d'accueil et l'application fonctionne **plein écran et hors-ligne** (toute la progression reste enregistrée localement sur l'appareil, sans compte requis).

---

## Développement local

```bash
npm install
npm run test     # Suites de tests Vitest (128 cas, Par 72/36, scoring)
npm run build    # Vérification TypeScript + build production PWA
npm run dev      # Serveur de développement local
```

> **Note bien-être :** la naturopathie et les plantes accompagnent le confort au quotidien mais ne remplacent jamais l'avis d'un médecin ni un traitement médical. En cas d'urgence, composez le **15**.
