# Le Green des Remèdes

Jeu de golf-quiz **18 trous (Par 72)** dédié à la **naturopathie pratique**, à l’**acupression & réflexologie visuelle** (mains, pieds, tête, nuque et oreilles) et au **jardinage naturel dans le Sud de la France**. Conçu comme une application web installable (**PWA**) ultra-lisible sur **iPhone, Android et tablette**, jouable même hors-ligne.

**Jouer et installer maintenant :** https://ovarloud.github.io/green-et-remedes/

---

## Les 6 parcours disponibles (18 trous Par 72 ou Express 9 trous Par 36)

1. **Golf des Maux du Quotidien** *(Santé & Naturopathie — 32 cas)* : dos, digestion, sommeil, articulations, ORL, peau, stress et récupération après le parcours.
2. **Golf de l’Acupression & Réflexologie** *(Points méridiens & Atlas humain — 32 cas visuels)* : **8 planches anatomiques illustrées** (dos de la main, paume, plante du pied, dessus du pied, arche interne, visage, nuque & épaules, oreille) avec **QCM visuel interactif** directement cliquable sur l’image et **53 points repères**.
3. **Golf de l’Herboriste & Aromathérapie** *(32 cas)* : tisanes, décoctions, hydrolats, cataplasmes et huiles essentielles majeures du Sud avec dilutions et contre-indications.
4. **Golf du Potager & Verger du Sud** *(32 cas)* : tomates, citronnier, olivier, figuier, courgettes, aromatiques, arrosage raisonné et purins naturels.
5. **Golf des Fleurs & Massifs Méditerranéens** *(32 cas)* : rosiers, lavandes, lauriers-roses, bougainvilliers, sols calcaires, taille et mistral.
6. **Grand Tour de Provence (Mixte)** : combine équitablement les 5 univers en un parcours complet.

Soit **160 cas pratiques uniques** (8 Par 3, 16 Par 4 et 8 Par 5 par golf thématique) avec **rotation anti-répétition** mémorisée localement.

## Comment fonctionne le score ?

- **Par 3 (1 étape)** : trouver le geste, le point ou le remède prioritaire.
- **Par 4 (2 étapes)** : comprendre la cause ou localiser le point sur la planche humaine, puis choisir le bon geste/soin.
- **Par 5 (3 étapes)** : analyser le cas, combiner le soin ou un deuxième point complémentaire, et retenir la précaution durable.
- **Sans erreur ni indice Caddie** : Birdie (-1) sur Par 3/4, **Eagle (-2)** sur Par 5.
- **Conseil du Caddie** : un indice bienveillant disponible à chaque étape.
- **Erreur** : balle dans le bunker, le rough ou l’obstacle d’eau (+1 coup, plafonné à **Triple Bogey +3** pour rester ludique).
- **Carnet de Remèdes & Atlas des points** : chaque trou terminé débloque sa **Fiche de l’Expert** (protocole, planche annotée, précautions et signaux d’alerte médicale) et débloque progressivement les **53 points** dans l’**Atlas des points** (Mains, Pieds, Tête & Nuque, Oreille).

---

## Installer l’application sur téléphone ou tablette

Ouvrez **https://ovarloud.github.io/green-et-remedes/** :

### Sur iPhone ou iPad (Safari)
1. Touchez le bouton **Partager** (carré avec la flèche vers le haut).
2. Choisissez **Sur l’écran d’accueil**.
3. Touchez **Ajouter** en haut à droite.

### Sur Android (Chrome)
1. Touchez **« Installer l’application »** depuis la fenêtre proposée (ou le menu **⋮** en haut à droite).
2. Confirmez **Installer**.

Une fois installée, l’icône verte *Green Remèdes* apparaît sur l’écran d’accueil et l’application fonctionne **plein écran et hors-ligne** (toute la progression et les planches anatomiques restent en cache local sur l’appareil, sans compte requis).

---

## Développement local

```bash
npm install
npm run test     # Suites de tests Vitest (160 cas, 8 planches & 53 points, Par 72/36, scoring)
npm run build    # Vérification TypeScript + build production PWA
npm run preview  # Prévisualisation locale sous /green-et-remedes/
npm run dev      # Serveur de développement local
```

> **Note bien-être :** la naturopathie, l’acupression et les plantes accompagnent le confort au quotidien mais ne remplacent jamais l’avis d’un médecin ni un traitement médical. En cas d’urgence, composez le **15**.
