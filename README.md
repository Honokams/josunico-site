# JOSUNICO — Documentation du projet / Project Documentation

**Projet :** Site web institutionnel de JOSUNICO SARL  
**Nom du package :** `josunico`  
**Version du package :** `0.1.0`  
**Version de la documentation :** `1.1`  
**Dernière vérification du code source :** 18 décembre 2026  
**Site public :** [https://josunico.com](https://josunico.com)  
**Langues de l'interface :** français et anglais  
**Hébergement déclaré :** Hostinger — application Node.js / Next.js

> Cette documentation décrit l'état du code source préparé pour la livraison. Les corrections fonctionnelles déjà intégrées et les points qui nécessitent encore une validation du propriétaire sont distingués dans la section 19.

---

# PARTIE I — DOCUMENTATION EN FRANÇAIS

## 1. Présentation générale

JOSUNICO est le site web institutionnel de **JOSPIE UNIVERSAL INVESTMENTS IN CONGO SARL**, une entreprise multiservices de droit congolais basée à Lubumbashi, dans la province du Haut-Katanga, en République démocratique du Congo.

Le site a pour objectif de présenter l'entreprise, ses domaines d'intervention, ses prestations, ses éléments de présentation institutionnelle et ses moyens de contact. Il constitue une vitrine numérique destinée aux visiteurs, clients, partenaires et prospects.

### 1.1 Identité et coordonnées affichées

- **Nom commercial :** JOSUNICO
- **Dénomination affichée :** JOSPIE UNIVERSAL INVESTMENTS IN CONGO SARL
- **Adresse :** N° 60, avenue Emmanuel, Golf Maisha, Lubumbashi, Haut-Katanga, RDC
- **Téléphone :** +243 84 10 87 466
- **Téléphone :** +243 97 085 44 44
- **E-mail :** josunicosarl@gmail.com
- **Site web :** [https://josunico.com](https://josunico.com)
- **Slogan français :** « Bâtir, Accompagner et Innover. »
- **Slogan anglais :** “Build, Support and Innovate.”

Les coordonnées doivent être confirmées par le propriétaire avant chaque nouvelle publication ou livraison officielle.

## 2. Contexte, objectifs et périmètre

### 2.1 Objectifs du site

Le site vise à :

1. Présenter l'identité et les activités de JOSUNICO.
2. Donner une vue structurée des services principaux et complémentaires.
3. Présenter des images et contenus illustrant les domaines d'activité.
4. Permettre aux visiteurs de contacter l'entreprise par e-mail, téléphone ou WhatsApp.
5. Proposer une interface disponible en français et en anglais.
6. Adapter l'affichage aux ordinateurs, tablettes et téléphones mobiles.

### 2.2 Nature du logiciel

Le projet livré est un **site vitrine web**, construit avec Next.js. Il ne s'agit pas, dans son état actuel, d'un logiciel de gestion interne ou d'une application métier avec comptes utilisateurs.

L'audit du code transmis n'a pas identifié :

- de base de données applicative ;
- d'espace d'administration ou de tableau de bord de gestion de contenu ;
- de système d'authentification ;
- de routes API métier ;
- de CRM intégré ;
- de système de paiement ;
- de traitement serveur des demandes envoyées depuis le formulaire de contact.

Les textes, listes de services, coordonnées et contenus de présentation sont principalement définis dans les fichiers du projet. Leur modification nécessite donc une intervention dans le code source, puis une nouvelle compilation et un nouveau déploiement.

### 2.3 Périmètre fonctionnel

Le périmètre observé comprend cinq pages principales :

| Route | Page | Fonction principale |
|---|---|---|
| `/` | Accueil | Présentation de JOSUNICO, accès rapide aux domaines d'expertise et liens d'action |
| `/a-propos` | À propos | Identité, présentation, mission, vision et valeurs |
| `/services` | Services | Présentation, filtrage et consultation des prestations |
| `/realisations` | Réalisations | Galerie d'images filtrable et visionneuse |
| `/contact` | Contact | Coordonnées, formulaire préparant un e-mail, carte et accès aux moyens de contact |

## 3. Fonctionnalités détaillées

### 3.1 Navigation générale

Le composant `Header` fournit :

- le logo et le lien vers l'accueil ;
- les liens vers les cinq pages principales ;
- l'indication de la page active ;
- les coordonnées visibles dans la barre supérieure ;
- un menu adapté aux petits écrans ;
- le sélecteur de langue français / anglais ;
- un comportement d'en-tête qui se compacte lors du défilement.

Le composant `Footer` présente une description de l'entreprise, ses coordonnées et des liens rapides vers les pages principales.

Un bouton WhatsApp flottant est affiché sur les pages à partir du composant global `WhatsAppButton`.

### 3.2 Page d'accueil

La page d'accueil comprend :

- une zone principale de présentation avec le logo et le slogan ;
- une image d'arrière-plan adaptée à l'affichage ordinateur ;
- une présentation visuelle mobile ;
- des boutons d'accès aux services et au formulaire de contact ;
- neuf cartes correspondant aux domaines d'expertise principaux ;
- une section présentant quatre points forts de l'entreprise ;
- un lien vers la page « À propos ».

Les cartes des services utilisent des identifiants techniques stables dans leurs liens (`/services?service=...`). La page Services lit ce paramètre, sélectionne la prestation correspondante et fait défiler la page vers sa fiche détaillée. Les identifiants techniques sont indépendants de la langue affichée.

### 3.3 Page « À propos »

La page est rendue par le composant `AboutContent`. Elle présente notamment :

- l'identité de JOSUNICO ;
- sa localisation à Lubumbashi ;
- une présentation générale de ses activités ;
- sa mission ;
- sa vision ;
- ses valeurs ;
- un lien vers la page des services ;
- des visuels illustrant l'entreprise et ses domaines d'activité.

### 3.4 Page « Services »

La page rassemble **neuf domaines principaux** et **onze prestations complémentaires**, soit vingt entrées de services dans les données du projet.

Les neuf domaines principaux sont :

1. Production et commercialisation d'eau minérale — Aqua-Life.
2. Aménagement et assainissement.
3. Gestion du personnel.
4. Génie civil et BTP.
5. Forage minier.
6. Forage d'eau potable.
7. Logistique et transport.
8. Support informatique.
9. Fourniture de biens et services.

Les onze prestations complémentaires présentes dans le fichier `PrestationsComplementaires.jsx` sont :

1. Peinture et décoration des bâtiments.
2. Plomberie domestique et industrielle.
3. Service froid et climatisation.
4. Soudure et ajustage.
5. Génie électrique.
6. Mécanique et maintenance industrielle.
7. Aménagement paysager.
8. Nettoyage et entretien professionnel.
9. Nettoyage automobile.
10. Commerce général.
11. Conseil et gestion du personnel.

La page permet notamment :

- de filtrer les services par catégorie ;
- d'afficher davantage de prestations ;
- de sélectionner un service ;
- de consulter les informations et les images associées ;
- d'accéder à une galerie lorsque des images sont disponibles ;
- de demander un devis depuis la fiche d'un service ;
- de visionner le spot vidéo Aqua-Life intégré à la page.

Les catégories de filtrage codées comprennent : Construction, Industrie, Environnement, Équipements, Informatique et Services généraux, en plus de l'affichage de toutes les catégories.

### 3.5 Page « Réalisations »

La page comprend :

- une zone visuelle d'introduction avec plusieurs diapositives ;
- une galerie d'images ;
- des filtres par catégorie ;
- une commande pour afficher davantage d'images ;
- une visionneuse permettant d'agrandir une image ;
- des commandes de navigation entre les images ;
- des commandes clavier pour la visionneuse ;
- un lien vers la page Contact.

La galerie contient onze entrées de données dans le code actuel. Certaines images proviennent du répertoire des services et sont réutilisées dans la galerie des réalisations.

**Important :** le code décrit certaines photographies comme temporaires ou illustratives. Une image présente dans la galerie ne doit pas être présentée comme preuve d'un chantier réellement exécuté par JOSUNICO sans validation du propriétaire. Les droits d'utilisation des images doivent également être vérifiés.

### 3.6 Page « Contact »

La page Contact présente :

- l'adresse de l'entreprise ;
- deux numéros de téléphone cliquables ;
- l'adresse e-mail ;
- un formulaire avec les champs nom, e-mail, objet et message ;
- une carte Google Maps intégrée ;
- un lien d'ouverture de la carte dans Google Maps ;
- une présentation visuelle de JOSUNICO.

#### Fonctionnement réel du formulaire

Le formulaire n'envoie pas les informations vers une API ou une base de données. À la validation :

1. Le navigateur prépare le sujet et le corps d'un e-mail.
2. Il ouvre le logiciel ou l'application de messagerie configuré sur l'appareil au moyen d'un lien `mailto:`.
3. Le visiteur doit vérifier puis envoyer lui-même le message.

L'adresse de destination codée dans le formulaire est `josunicosarl@gmail.com`.

Si aucun logiciel de messagerie n'est configuré sur l'appareil, l'ouverture du lien `mailto:` peut ne pas produire le résultat attendu. Le bouton WhatsApp constitue une autre voie de contact.

#### Préremplissage du formulaire

Le code de la page Contact reconnaît les identifiants des neuf services principaux et des onze prestations complémentaires transmis par le paramètre d'URL `service`. Il peut alors préremplir l'objet et le message en français ou en anglais, sans écraser une saisie personnalisée du visiteur. Le préremplissage est réévalué lors d'un changement de langue.

### 3.7 Contact WhatsApp

Le composant `WhatsAppButton` construit un lien vers WhatsApp avec le numéro `+243 97 085 44 44` et un message d'introduction prérempli. Le lien s'ouvre dans un nouvel onglet ou dans l'application WhatsApp selon l'appareil du visiteur.

### 3.8 Galerie des services

Le composant `ServiceGallery` affiche les images associées à un service. Il comprend notamment :

- un défilement horizontal ;
- des commandes de navigation ;
- une mise en pause lors de certaines interactions ;
- une visionneuse en plein écran ;
- des commandes de fermeture et de navigation ;
- une prise en compte de la préférence système de réduction des animations.

### 3.9 Animations et adaptation mobile

Le projet utilise des animations d'apparition au défilement et des transitions visuelles. Les fichiers concernés comprennent notamment `useJosunicoMotion.js`, `josunico-motion.css`, `Reveal.jsx` et `globals.css`.

Des règles CSS prennent en compte la préférence `prefers-reduced-motion` afin de limiter les animations lorsque le visiteur a demandé une réduction des mouvements dans son système.

## 4. Technologies et dépendances

### 4.1 Technologies principales

| Technologie | Version relevée dans le projet | Utilisation |
|---|---:|---|
| Next.js | 16.4.6 | Framework web, routage App Router et rendu |
| React | 19.3.0 | Bibliothèque d'interface |
| React DOM | 19.3.0 | Rendu React dans le navigateur |
| Tailwind CSS | 4.3.3 | Styles et mise en page |
| `@tailwindcss/postcss` | 4.3.3 | Intégration Tailwind avec PostCSS |
| `@tailwindcss/turbopack` | 4.3.3 | Outils de développement Turbopack configurés |
| PostCSS | 8.5.34 | Traitement CSS |
| Lucide React | 1.73.0 | Bibliothèque d'icônes |
| ESLint | 9.39.5 | Analyse statique et qualité du code |
| `eslint-config-next` | 16.4.6 | Règles ESLint adaptées à Next.js |

Les versions exactes installées sont consignées dans `package-lock.json`. Ce fichier doit être conservé avec `package.json`.

### 4.2 Langages et formats

- JavaScript et JSX pour le code applicatif.
- CSS et classes utilitaires Tailwind pour la présentation.
- JSON pour les configurations et le manifeste des dépendances.
- Markdown pour la documentation.
- WebP, PNG, SVG, ICO et MP4 pour les ressources visuelles.

### 4.3 Typographies

Le projet utilise :

- **Montserrat** pour les titres et certains éléments d'interface ;
- **Nunito Sans** pour le texte courant et les champs de formulaire.

Les polices sont déclarées avec `next/font/google` dans `src/app/layout.js`.

## 5. Architecture technique

### 5.1 Modèle architectural

Le projet suit l'architecture **Next.js App Router**. Les routes de pages sont définies dans `src/app/`. Les composants réutilisables se trouvent dans `src/components/`, les traductions dans `src/locales/` et le contexte de langue dans `src/context/`.

Le projet est principalement un site vitrine à contenu local : les textes et listes de services sont définis dans les fichiers JavaScript du dépôt. Le code audité ne révèle pas de couche de persistance métier ni de serveur applicatif personnalisé.

### 5.2 Organisation logique

```text
Navigateur du visiteur
        |
        v
Next.js App Router (src/app)
        |
        +---- Layout global (layout.js)
        |       +---- LanguageProvider
        |       +---- Header
        |       +---- Contenu de la page
        |       +---- Footer
        |       +---- WhatsAppButton
        |
        +---- Pages : Accueil / À propos / Services
        |             Réalisations / Contact
        |
        +---- Composants réutilisables
        |
        +---- Dictionnaires FR / EN
        |
        +---- Ressources statiques dans public/
```

### 5.3 Gestion de la langue

Le contexte `LanguageContext.jsx` fournit la langue active et les textes associés à tous les composants qui utilisent `useLanguage()`.

Les dictionnaires sont :

- `src/locales/fr.js` ;
- `src/locales/en.js`.

La langue par défaut est le français. Le choix du visiteur est conservé dans le stockage local du navigateur sous la clé `josunico-language`. Le document HTML reçoit également l'attribut `lang` correspondant à la langue sélectionnée.

Le changement de langue est réalisé sans changer les chemins des pages : les routes restent `/`, `/a-propos`, `/services`, `/realisations` et `/contact`.

### 5.4 Services externes utilisés

Le code source utilise les services externes suivants :

- Google Maps pour l'affichage et l'ouverture de la localisation ;
- WhatsApp via `wa.me` pour le contact ;
- l'application de messagerie du visiteur via `mailto:` ;
- Google Fonts via `next/font/google` lors de la préparation des polices.

Aucun service de base de données, d'authentification, de paiement ou d'analytique n'a été identifié dans le code source transmis.

## 6. Structure des dossiers et fichiers

```text
josunico/
├── public/
│   ├── images/
│   │   ├── branding/
│   │   ├── hero/
│   │   ├── realisations/
│   │   └── services/
│   ├── videos/
│   └── fichiers SVG et autres ressources publiques
│
├── src/
│   ├── app/
│   │   ├── a-propos/
│   │   │   └── page.jsx
│   │   ├── contact/
│   │   │   └── page.jsx
│   │   ├── realisations/
│   │   │   └── page.jsx
│   │   ├── services/
│   │   │   ├── page.jsx
│   │   │   ├── PrestationsComplementaires.jsx
│   │   │   └── ServiceGallery.jsx
│   │   ├── globals.css
│   │   ├── icon.png
│   │   ├── favicon1.ico
│   │   ├── layout.js
│   │   └── page.jsx
│   │
│   ├── components/
│   │   ├── AboutContent.jsx
│   │   ├── DesktopHeroCarousel.jsx
│   │   ├── Footer.js
│   │   ├── Header.jsx
│   │   ├── MobileHeroCarousel.jsx
│   │   ├── Reveal.jsx
│   │   ├── WhatsAppButton.jsx
│   │   ├── useJosunicoMotion.js
│   │   └── josunico-motion.css
│   │
│   ├── context/
│   │   └── LanguageContext.jsx
│   │
│   └── locales/
│       ├── en.js
│       └── fr.js
│
├── AGENTS.md
├── eslint.config.mjs
├── jsconfig.json
├── next.config.mjs
├── package.json
├── package-lock.json
├── postcss.config.mjs
└── README.md
```

Cette arborescence décrit les éléments observés dans l'archive d'audit. Le fichier `.gitignore` n'était pas présent dans cette archive ; sa présence doit être vérifiée dans le dépôt de développement et il doit être ajouté au paquet final.

### 6.1 Rôle des principaux fichiers

| Fichier | Rôle |
|---|---|
| `src/app/layout.js` | Layout racine, polices, métadonnées globales et composants communs |
| `src/app/page.jsx` | Page d'accueil |
| `src/app/a-propos/page.jsx` | Route de la page À propos |
| `src/components/AboutContent.jsx` | Contenu de la page À propos |
| `src/app/services/page.jsx` | Catalogue et détails des services |
| `src/app/services/PrestationsComplementaires.jsx` | Données des onze prestations complémentaires |
| `src/app/services/ServiceGallery.jsx` | Galerie et visionneuse d'images des services |
| `src/app/realisations/page.jsx` | Galerie des réalisations |
| `src/app/contact/page.jsx` | Coordonnées et formulaire de contact |
| `src/components/Header.jsx` | En-tête et navigation |
| `src/components/Footer.js` | Pied de page |
| `src/components/WhatsAppButton.jsx` | Bouton WhatsApp flottant |
| `src/context/LanguageContext.jsx` | Gestion de la langue active |
| `src/locales/fr.js` | Textes français |
| `src/locales/en.js` | Textes anglais |
| `src/app/globals.css` | Styles globaux et animations |
| `package.json` | Dépendances et commandes npm |
| `package-lock.json` | Verrouillage des versions de dépendances |
| `next.config.mjs` | Configuration Next.js |
| `postcss.config.mjs` | Configuration PostCSS et Tailwind |
| `eslint.config.mjs` | Configuration ESLint |
| `jsconfig.json` | Alias d'importation `@/*` vers `src/*` |

## 7. Ressources et médias

Les ressources publiques se trouvent dans `public/`. Le navigateur peut les charger à partir de chemins commençant par `/images/` ou `/videos/`.

L'archive d'audit contient 77 ressources publiques : 67 fichiers WebP, 5 SVG, 3 PNG, 1 CSV et 1 MP4. Les icônes et images de l'application sont également présentes dans `src/app/`.

### 7.1 Ajouter ou remplacer une image

1. Placer le nouveau fichier dans le sous-dossier adapté de `public/images/`.
2. Utiliser un nom explicite, sans espace et de préférence en minuscules.
3. Référencer le fichier avec un chemin commençant par `/images/`.
4. Vérifier que le chemin et la casse du nom correspondent exactement au fichier.
5. Contrôler le rendu sur ordinateur et mobile.

Exemple :

```jsx
<Image
  src="/images/services/nouvelle-image.webp"
  alt="Description pertinente de l'image"
  fill
  sizes="(max-width: 768px) 100vw, 50vw"
  className="object-cover"
/>
```

Pour les images affichées avec `next/image`, respecter les dimensions et le conteneur nécessaires à la mise en page.

### 7.2 Ajouter ou remplacer une vidéo

Les vidéos publiques sont stockées dans `public/videos/`. Le spot Aqua-Life actuellement référencé est `public/videos/aqua-life-spot.mp4`.

Toute nouvelle vidéo doit être optimisée pour limiter le poids de téléchargement, disposer d'une image d'aperçu appropriée lorsque nécessaire et être testée sur mobile.

### 7.3 Droits d'utilisation

Le fichier `public/images/services/correspondance.csv` associe plusieurs fichiers WebP à des noms de fichiers sources Pexels. Il ne constitue pas à lui seul une preuve de licence ou d'autorisation d'utilisation.

Avant la remise du logiciel et sa diffusion commerciale, le propriétaire doit vérifier les droits applicables aux images, vidéos, logos, polices et autres ressources tierces. Les images illustratives ne doivent pas être présentées comme des réalisations vérifiées sans preuve.

## 8. Installation et configuration locale

### 8.1 Prérequis

- Un système Windows, macOS ou Linux.
- Node.js **20.9.0 ou une version ultérieure**, conformément à la contrainte déclarée par Next.js dans les dépendances verrouillées.
- npm, fourni avec Node.js.
- Un terminal (PowerShell, Terminal ou shell équivalent).
- Un éditeur de code, par exemple Visual Studio Code.
- Une connexion Internet pour installer les dépendances et accéder aux services externes.

Pour contrôler les versions :

```powershell
node --version
npm --version
```

### 8.2 Obtenir le code source

Extraire l'archive de livraison dans un chemin simple, par exemple :

```text
C:\Projets\josunico
```

Éviter les chemins contenant des caractères spéciaux ou des apostrophes si l'environnement de compilation ou certains outils tiers les gèrent mal.

Ouvrir ensuite un terminal dans le dossier qui contient `package.json`.

### 8.3 Installer les dépendances

Utiliser :

```powershell
npm ci
```

`npm ci` installe les versions définies par `package-lock.json`. Il est préférable à `npm install` pour reproduire une installation propre et cohérente à partir du verrouillage des dépendances.

Ne pas supprimer `package-lock.json` lors d'une installation normale.

### 8.4 Variables d'environnement

Aucune variable d'environnement applicative n'a été identifiée comme nécessaire dans le code source transmis pour le fonctionnement courant du site.

Si une future évolution ajoute une API, un service de messagerie ou un autre service externe nécessitant une clé :

- stocker la valeur dans une variable d'environnement ;
- ne jamais écrire une clé privée ou un mot de passe directement dans le code ;
- ne jamais transmettre `.env.local` dans une archive publique ou un dépôt Git ;
- documenter les noms des variables dans un fichier `.env.example` sans y placer de valeurs secrètes.

## 9. Commandes de développement et de production

Les commandes suivantes sont définies dans `package.json`.

### 9.1 Lancer le serveur de développement

```powershell
npm run dev
```

Ouvrir ensuite [http://localhost:3000](http://localhost:3000).

Le serveur de développement recharge automatiquement les changements de fichiers. Utiliser ce mode pour le développement, pas comme serveur de production.

### 9.2 Vérifier le code avec ESLint

```powershell
npm run lint
```

Cette commande lance ESLint sur le projet. Elle vérifie notamment des règles de qualité et des règles adaptées à Next.js.

### 9.3 Générer la version de production

```powershell
npm run build
```

Le script exécute `next build --webpack`. La compilation doit se terminer sans erreur avant tout déploiement.

### 9.4 Lancer la version de production localement

Après une compilation réussie :

```powershell
npm run start
```

Puis ouvrir [http://localhost:3000](http://localhost:3000).

La commande `npm run start` lance le serveur Next.js de production. Elle nécessite une compilation préalable.

### 9.5 Scripts disponibles

| Script | Commande réelle | Utilisation |
|---|---|---|
| `dev` | `next dev` | Développement local |
| `build` | `next build --webpack` | Compilation de production avec Webpack |
| `start` | `next start` | Démarrage de la version compilée |
| `lint` | `eslint` | Analyse statique du code |

Aucun script de test unitaire ou de test de bout en bout n'est défini dans le `package.json` transmis. Les vérifications fonctionnelles doivent donc être réalisées manuellement, sauf ajout ultérieur d'une suite de tests automatisés.

## 10. Tests et validation

### 10.1 Vérifications techniques minimales

Avant chaque livraison :

```powershell
npm ci
npm run lint
npm run build
```

Le résultat attendu est une installation sans erreur, une analyse ESLint sans erreur bloquante et une compilation Next.js réussie.

### 10.2 Vérifications fonctionnelles dans le navigateur

| Zone | Action de test | Résultat attendu |
|---|---|---|
| Accueil | Ouvrir `/` | La page d'accueil s'affiche correctement |
| Navigation | Ouvrir chaque lien du menu | La route correspond à la page attendue |
| Langue | Passer de FR à EN puis actualiser | Les textes changent et la préférence est conservée |
| À propos | Ouvrir `/a-propos` | Les sections institutionnelles sont visibles |
| Services | Ouvrir `/services` | Les catégories et prestations sont affichées |
| Filtres | Sélectionner plusieurs catégories | La liste est filtrée correctement |
| Détails | Sélectionner une prestation | Les informations détaillées s'affichent |
| Galerie | Ouvrir une image | La visionneuse s'ouvre et peut être fermée |
| Réalisations | Ouvrir `/realisations` | La galerie, les filtres et les commandes fonctionnent |
| Contact | Ouvrir `/contact` | Les coordonnées et le formulaire sont visibles |
| E-mail | Envoyer le formulaire de test | Le logiciel de messagerie s'ouvre avec un message préparé |
| WhatsApp | Cliquer sur le bouton flottant | Le lien WhatsApp s'ouvre avec le message prérempli |
| Carte | Ouvrir le lien Google Maps | Google Maps s'ouvre sur la localisation attendue |
| Responsive | Tester mobile, tablette et ordinateur | Aucun débordement ou contenu essentiel masqué |
| Accessibilité visuelle | Activer la réduction des animations du système | Les animations non essentielles sont réduites |

### 10.3 Navigateurs

Effectuer au minimum les vérifications sur les versions récentes de Chrome, Edge, Firefox et Safari lorsque ces environnements sont disponibles. Tester également un navigateur mobile Android et Safari sur iPhone si possible.

## 11. Déploiement et hébergement Hostinger

### 11.1 Type de déploiement

Le projet est une application Next.js qui utilise `next start`. Il doit être déployé comme **application Node.js / Next.js**, et non comme un simple dossier HTML statique.

Le domaine public associé au projet est [https://josunico.com](https://josunico.com).

### 11.2 Paramètres techniques

Les valeurs de référence à vérifier dans le panneau Hostinger sont :

| Paramètre | Valeur recommandée |
|---|---|
| Framework | Next.js |
| Runtime | Node.js |
| Version Node.js | Une version compatible avec Next.js et proposée par Hostinger, par exemple 22.x ou 24.x |
| Gestionnaire de paquets | npm |
| Installation | `npm ci` si le panneau demande une commande d'installation personnalisée |
| Build command | `npm run build` |
| Start command | `npm run start` |
| Domaine | `josunico.com` |

Next.js 16.4.6 déclare une exigence Node.js `>=20.9.0`. La version sélectionnée dans Hostinger doit respecter cette exigence et figurer parmi les runtimes disponibles dans le panneau d'hébergement.

### 11.3 Déploiement depuis Git

Si le projet est relié à un dépôt GitHub :

1. Vérifier que les changements sont validés et poussés sur la branche de production, actuellement `main` dans le workflow de développement connu.
2. Ouvrir le panneau Hostinger et accéder à l'application Node.js associée au domaine.
3. Vérifier le dépôt et la branche connectés.
4. Vérifier les paramètres de build et le runtime Node.js.
5. Lancer le déploiement ou vérifier que le déploiement automatique s'est déclenché.
6. Consulter l'état et les journaux du déploiement.
7. Ouvrir le site public et exécuter les tests fonctionnels essentiels.

### 11.4 Déploiement par archive ZIP

Hostinger propose également une méthode de déploiement par téléversement d'une archive de projet. Utiliser cette méthode uniquement après avoir préparé une archive propre, sans dépendances installées, caches, secrets ou fichiers de développement inutiles.

Le panneau Hostinger peut faire évoluer ses intitulés et ses écrans. Toujours vérifier les paramètres affichés au moment du déploiement.

### 11.5 Vérification après déploiement

Après chaque mise en production :

- vérifier le statut « deployment completed » ou l'état de succès équivalent dans Hostinger ;
- ouvrir les cinq routes principales ;
- tester la navigation et le sélecteur de langue ;
- vérifier les images et la vidéo ;
- tester le formulaire `mailto:` et WhatsApp ;
- vérifier le certificat HTTPS ;
- contrôler les journaux si une page ne s'affiche pas correctement.

Documentation officielle Hostinger : [Déployer une application Node.js sur Hostinger](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/).

Documentation officielle Next.js : [Déploiement d'une application Next.js](https://nextjs.org/docs/app/getting-started/deploying).

## 12. Sécurité et bonnes pratiques

### 12.1 Gestion des dépendances

Les dépendances et leurs versions exactes sont déclarées dans `package.json` et `package-lock.json`.

Pour examiner les vulnérabilités connues dans la base de données npm :

```powershell
npm audit
```

Pour examiner les versions d'une dépendance :

```powershell
npm ls nom-du-package
```

Ne pas utiliser `npm audit fix --force` sans examiner les changements de versions majeures et leurs effets possibles sur le projet.

### 12.2 Gestion des secrets

Ne jamais versionner ou transmettre :

- les fichiers `.env` réels ;
- les mots de passe ;
- les clés privées ;
- les jetons d'accès ;
- les identifiants de comptes d'hébergement ;
- les clés API confidentielles.

Les identifiants Hostinger, GitHub, e-mail et autres services doivent être transmis séparément par un canal sûr et uniquement aux personnes autorisées.

### 12.3 Accès et responsabilités

Le code audité ne comprend pas de système de comptes ou de rôles applicatifs. Les accès à l'hébergement, au dépôt Git et au domaine sont gérés au niveau des comptes externes concernés.

Le propriétaire doit conserver le contrôle de ses comptes et éviter de partager les mots de passe dans le dépôt du projet ou dans la documentation.

### 12.4 Sauvegardes

Avant une modification importante :

1. conserver une copie du code source ;
2. conserver une copie du dépôt Git ;
3. vérifier que les ressources publiques sont sauvegardées ;
4. noter la version actuellement déployée ;
5. effectuer les changements dans une copie de travail ;
6. lancer les tests avant la mise en production.

### 12.5 Limites de sécurité de l'audit

L'absence de clé détectée dans l'archive d'audit ne garantit pas l'absence de secrets dans d'autres copies, comptes, historiques Git, environnements d'hébergement ou fichiers non transmis. Les comptes et les secrets de production doivent faire l'objet d'un contrôle séparé.

## 13. Maintenance et évolution

### 13.1 Mise à jour du contenu

Les textes sont principalement situés dans `src/locales/fr.js` et `src/locales/en.js`. Les données des services sont définies dans les fichiers de la page Services. Les données de la galerie des réalisations sont dans `src/app/realisations/page.jsx`.

Lorsqu'un contenu est modifié :

1. mettre à jour les versions française et anglaise ;
2. vérifier les identifiants techniques utilisés par les liens ;
3. vérifier les images et les chemins ;
4. lancer `npm run lint` ;
5. lancer `npm run build` ;
6. effectuer une vérification visuelle dans le navigateur ;
7. déployer après validation.

### 13.2 Mise à jour des dépendances

Avant une mise à jour :

1. consulter les notes de version du package ;
2. vérifier la compatibilité avec Next.js et React ;
3. effectuer une mise à jour ciblée lorsque cela suffit ;
4. examiner `package.json` et `package-lock.json` ;
5. lancer `npm audit`, `npm run lint` et `npm run build` ;
6. tester le site avant de pousser les changements.

### 13.3 Évolutions possibles

Les évolutions suivantes ne sont pas présentées comme des fonctionnalités existantes ; elles constituent des pistes possibles :

- ajouter un véritable traitement serveur du formulaire de contact ;
- intégrer un CRM pour suivre les prospects ;
- créer un espace d'administration ou un CMS ;
- ajouter une base de données si des contenus dynamiques deviennent nécessaires ;
- ajouter des outils d'analytique respectueux de la réglementation applicable ;
- créer des URL distinctes par langue, traduire les métadonnées et mettre en place les balises `hreflang` pour renforcer le référencement international ;
- ajouter des pages de destination par service et par marché ;
- automatiser les tests fonctionnels ;
- ajouter un suivi des demandes de devis et des conversions.

## 14. Référencement et visibilité

Le référencement technique comprend :

- des métadonnées générales définies dans `src/app/layout.js` ;
- des métadonnées spécifiques pour les pages À propos, Services, Réalisations et Contact ;
- des métadonnées Open Graph et Twitter pour le partage social ;
- des URL canoniques pour les pages internes ;
- un sitemap généré par `src/app/sitemap.js` et accessible à `/sitemap.xml` ;
- des directives robots générées par `src/app/robots.js` et accessibles à `/robots.txt`.

Le sitemap répertorie les cinq routes publiques principales du site. Les métadonnées et le contenu sont actuellement principalement en français. L'interface peut être basculée en anglais, mais le sélecteur de langue conserve les mêmes URL et le choix est stocké dans le navigateur. Il n'existe donc pas encore de routes linguistiques distinctes (`/fr` et `/en`) ni de balises `hreflang` permettant à chaque version linguistique d'être indexée séparément. Cette évolution est recommandée pour une stratégie SEO internationale.

## 15. Dépannage

### 15.1 La commande `npm` ou `node` n'est pas reconnue

Vérifier l'installation de Node.js et fermer puis rouvrir le terminal. Contrôler :

```powershell
node --version
npm --version
```

### 15.2 Les dépendances ne s'installent pas

Vérifier la connexion Internet, la version de Node.js et le contenu de `package-lock.json`, puis relancer :

```powershell
npm ci
```

### 15.3 Le port 3000 est déjà utilisé

Arrêter le serveur qui utilise déjà ce port ou lancer Next.js sur un autre port :

```powershell
npm run dev -- --port 3001
```

Puis ouvrir `http://localhost:3001`.

### 15.4 Une image ne s'affiche pas

- vérifier que le fichier existe dans `public/` ;
- vérifier l'orthographe et la casse du chemin ;
- utiliser un chemin public commençant par `/images/` ;
- vérifier que le fichier est inclus dans l'archive de livraison.

### 15.5 Le formulaire ne transmet pas automatiquement le message

C'est le fonctionnement prévu dans la version auditée : le formulaire ouvre une application de messagerie via `mailto:`. Il ne s'agit pas d'un service d'envoi côté serveur. Vérifier qu'une application de messagerie est configurée sur l'appareil.

### 15.6 Google Maps ou WhatsApp ne s'ouvre pas

Vérifier la connexion Internet, les restrictions du navigateur et l'ouverture des liens externes. Sur certains appareils, l'application correspondante doit être installée ou configurée.

### 15.7 La compilation échoue

Vérifier la version Node.js, réinstaller les dépendances avec `npm ci`, puis relancer :

```powershell
npm run lint
npm run build
```

Lire le premier message d'erreur bloquant avant de modifier les fichiers. Ne pas supprimer ou modifier arbitrairement le fichier de verrouillage des dépendances.

## 16. Accessibilité et compatibilité

Le code utilise notamment des libellés accessibles, des attributs ARIA sur plusieurs commandes, des éléments HTML sémantiques et des styles qui prennent en compte la préférence de réduction des animations.

Ces éléments constituent des pratiques positives, mais ne signifient pas qu'un audit de conformité WCAG a été effectué. Une vérification dédiée avec clavier, lecteur d'écran, contrastes et outils spécialisés reste recommandée avant une certification ou une déclaration de conformité.

## 17. Limites fonctionnelles connues

Les limites suivantes découlent du code source transmis :

- aucun compte utilisateur ;
- aucun tableau de bord administrateur ;
- aucun CMS ;
- aucune base de données métier ;
- aucun traitement serveur du formulaire de contact ;
- aucun CRM ;
- aucun système de paiement ;
- aucun test automatisé unitaire ou end-to-end déclaré dans les scripts npm ;
- les contenus de services et les traductions sont maintenus dans le code source ;
- le choix de langue est stocké dans le navigateur et non dans un compte utilisateur.

## 18. Livraison, installation et propriété

### 18.1 Contenu recommandé du paquet de livraison

Le ZIP final destiné au propriétaire devrait inclure :

- l'intégralité du code source nécessaire ;
- le dossier `public/` et ses ressources ;
- `package.json` ;
- `package-lock.json` ;
- les fichiers de configuration Next.js, Tailwind, PostCSS, ESLint et les alias ;
- ce fichier `README.md` ;
- un `.gitignore` adapté ;
- un `.env.example` uniquement si des variables d'environnement sont introduites à l'avenir ;
- éventuellement un document de réception signé séparément.

Le ZIP ne doit pas inclure `node_modules/`, `.next/`, les caches, `.git/`, les fichiers `.env` réels ou des identifiants confidentiels.

### 18.2 Réception par le propriétaire

À la réception, le propriétaire ou son représentant technique devrait :

1. vérifier que l'archive s'extrait correctement ;
2. installer Node.js dans une version compatible ;
3. exécuter `npm ci` ;
4. exécuter `npm run lint` ;
5. exécuter `npm run build` ;
6. lancer `npm run start` après compilation ;
7. vérifier les cinq pages et les moyens de contact ;
8. confirmer la réception des accès d'hébergement et de domaine par un canal sécurisé, si ces accès font partie du transfert.

### 18.3 Propriété intellectuelle et licences

La remise du code source et de la documentation ne remplace pas un accord juridique de cession ou de licence. Le propriétaire et le prestataire doivent confirmer séparément les droits sur le code, le logo, les photographies, les vidéos, les polices, les contenus tiers et les éventuelles dépendances soumises à des licences particulières.

Aucun fichier `LICENSE` n'était présent dans l'archive auditée. Les conditions de propriété et d'utilisation doivent donc être définies dans le document contractuel approprié.

## 19. État des corrections et points restant à valider

Les corrections fonctionnelles suivantes ont été intégrées dans le code source de cette livraison :

| Élément | État | Fichier ou mécanisme |
|---|---|---|
| Adresse de la carte Google Maps | Corrigée vers le N° 60, avenue Emmanuel, Golf Maisha, Lubumbashi | `src/app/contact/page.jsx` |
| Liens des cartes de services de l'accueil | Le paramètre `service` sélectionne la fiche correspondante dans la page Services | `src/app/page.jsx`, `src/app/services/page.jsx`, `src/app/services/ServicesClient.jsx` |
| Préremplissage du formulaire | Les identifiants des neuf services principaux et des onze prestations complémentaires sont reconnus | `src/app/contact/page.jsx`, `src/locales/fr.js`, `src/locales/en.js` |
| Métadonnées SEO | Métadonnées générales et spécifiques, Open Graph, Twitter et URL canoniques présents | `src/app/layout.js` et layouts des pages |
| Robots et sitemap | Routes techniques générées par Next.js | `src/app/robots.js`, `src/app/sitemap.js` |
| `.gitignore` | Présent dans le paquet source | `.gitignore` |

Le développeur a indiqué que les vérifications locales `npm run lint` et `npm run build` se sont terminées sans erreur et que les tests fonctionnels de l'adresse, des liens de services, du préremplissage et du changement de langue fonctionnent dans le navigateur. Ces résultats sont rapportés depuis l'environnement local ; le propriétaire devra également effectuer une recette après installation et après le prochain déploiement en production.

### 19.1 Validation des images et des droits

Certaines images de la galerie et des pages de services sont des visuels illustratifs ou des images génériques. Elles ne doivent pas être présentées comme preuves de chantiers, contrats ou réalisations réellement exécutés par JOSUNICO sans validation explicite du propriétaire. Avant publication définitive, le propriétaire doit :

- confirmer quelles images représentent des réalisations authentiques ;
- remplacer les images illustratives si nécessaire ;
- vérifier les droits d'utilisation des photographies, vidéos, polices et autres médias ;
- valider les légendes et descriptions associées aux projets.

### 19.2 Limite SEO bilingue

L'interface est bilingue, mais les versions française et anglaise partagent actuellement les mêmes routes. Le choix de langue est conservé dans le navigateur. Pour une indexation internationale plus complète, il est recommandé d'étudier des URL distinctes par langue, les balises `hreflang`, les métadonnées traduites et des sitemaps adaptés.

### 19.3 Recette de production

Les tests locaux ne remplacent pas une vérification sur le domaine public. Après déploiement, contrôler les cinq pages, les formulaires et liens de contact, les images et vidéos, le sélecteur de langue, `/robots.txt` et `/sitemap.xml`, ainsi que l'affichage sur ordinateur et mobile.

---

# PART II — ENGLISH DOCUMENTATION

## 1. Project Overview

JOSUNICO is the corporate website of **JOSPIE UNIVERSAL INVESTMENTS IN CONGO SARL**, a Congolese multi-service company based in Lubumbashi, Haut-Katanga, Democratic Republic of the Congo.

The website presents the company's identity, business areas, services, illustrative content and contact channels. It is a public-facing corporate showcase for visitors, customers, partners and potential clients.

- **Company name:** JOSPIE UNIVERSAL INVESTMENTS IN CONGO SARL
- **Brand:** JOSUNICO
- **Address:** No. 60, Emmanuel Avenue, Golf Maisha, Lubumbashi, Haut-Katanga, DRC
- **Phone:** +243 84 10 87 466
- **Phone:** +243 97 085 44 44
- **Email:** josunicosarl@gmail.com
- **Website:** [https://josunico.com](https://josunico.com)
- **Tagline:** “Build, Support and Innovate.”
- **Interface languages:** French and English

## 2. Project Scope

The delivered software is a **corporate showcase website**, not a back-office or business management application.

The audited source code does not include an application database, user authentication, an administration dashboard, a CMS, a business API, a CRM, a payment system or server-side contact-form processing.

Most website content, service descriptions and translations are maintained in the source code. Content changes therefore require source-code updates, validation, a new production build and deployment.

## 3. Main Website Pages

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Company introduction, key service areas and calls to action |
| `/a-propos` | About | Company identity, mission, vision and values |
| `/services` | Services | Main and complementary services, filters and service details |
| `/realisations` | Projects / Portfolio | Image gallery, category filters and image viewer |
| `/contact` | Contact | Company details, contact form, map and contact links |

## 4. Main Features

- Responsive desktop, tablet and mobile layouts.
- Shared navigation header and footer.
- French and English interface translations.
- Persistent language preference in browser local storage.
- Nine main service areas and eleven complementary services.
- Service category filters and service detail views.
- Image galleries and full-screen image viewing.
- Aqua-Life promotional video embedded on the Services page.
- Contact links using phone, email, WhatsApp and Google Maps.
- Scroll-based visual effects and reduced-motion support.

### 4.1 Contact Form Behaviour

The contact form does **not** submit data to a backend or database. When the visitor submits the form, the browser creates a `mailto:` link addressed to `josunicosarl@gmail.com`. The visitor's configured email application opens with a prepared subject and message. The visitor must review and send the email manually.

A WhatsApp contact button is also available and uses the phone number `+243 97 085 44 44`.

## 5. Technology Stack

| Technology | Version in the audited lockfile | Purpose |
|---|---:|---|
| Next.js | 16.4.6 | Web framework and App Router |
| React | 19.3.0 | UI library |
| React DOM | 19.3.0 | Browser rendering |
| Tailwind CSS | 4.3.3 | Styling |
| Lucide React | 1.73.0 | Icons |
| PostCSS | 8.5.34 | CSS processing |
| ESLint | 9.39.5 | Static code analysis |
| `eslint-config-next` | 16.4.6 | Next.js lint rules |

The project uses JavaScript, JSX, CSS, JSON and Markdown. Montserrat is used for headings and Nunito Sans for body text through `next/font/google`.

## 6. Project Architecture

The project uses the Next.js App Router. Page routes are defined in `src/app/`. Reusable UI components are in `src/components/`, language dictionaries are in `src/locales/`, and language state is managed by `src/context/LanguageContext.jsx`.

Public images and videos are stored in `public/` and referenced by paths such as `/images/...` and `/videos/...`.

The current application is primarily content-driven and does not use a business database or a custom backend service.

## 7. Language Management

The supported languages are French (`fr`) and English (`en`). The French dictionary is `src/locales/fr.js`; the English dictionary is `src/locales/en.js`.

French is the default language. The selected language is saved in browser local storage under `josunico-language`. The HTML document language attribute is updated when the selection changes.

The language selector changes page content without changing the current route. The current implementation does not provide separate language-specific URL paths.

## 8. Local Installation

### Requirements

- Node.js 20.9.0 or later, as required by the installed Next.js package.
- npm.
- A terminal and a code editor.
- Internet access to install dependencies and access external services.

Check the installed versions:

```bash
node --version
npm --version
```

Extract the source archive, open a terminal in the project root (the directory containing `package.json`) and install the locked dependencies:

```bash
npm ci
```

## 9. Development and Production Commands

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

Run ESLint:

```bash
npm run lint
```

Build the production application:

```bash
npm run build
```

The build script runs `next build --webpack`.

Start the production server after a successful build:

```bash
npm run start
```

The available npm scripts are `dev`, `lint`, `build` and `start`. No automated unit-test or end-to-end test script was found in the audited `package.json`.

## 10. Hostinger Deployment

Deploy this project as a **Node.js / Next.js web application**, not as a static HTML-only website. The project uses the Next.js production server through `next start`.

Recommended settings to verify in Hostinger:

| Setting | Value |
|---|---|
| Framework | Next.js |
| Runtime | Node.js |
| Node version | A Hostinger-supported version compatible with Next.js, such as 22.x or 24.x |
| Package manager | npm |
| Build command | `npm run build` |
| Start command | `npm run start` |
| Domain | `josunico.com` |

Next.js 16.4.6 requires Node.js `>=20.9.0`. Confirm the selected runtime in the Hostinger dashboard before deploying.

Deployment can be performed from a connected Git repository or by uploading a prepared project archive, depending on the available Hostinger workflow. After deployment, check the deployment status, open all five routes, test the language selector and verify contact links, images and video.

Official Hostinger guide: [How to deploy a Node.js website on Hostinger](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/).  
Official Next.js guide: [Deploying a Next.js application](https://nextjs.org/docs/app/getting-started/deploying).

## 11. Security and Maintenance

- Keep `package.json` and `package-lock.json` together.
- Use `npm ci` for reproducible installations.
- Run `npm audit` to review known dependency advisories.
- Review dependency changes before applying major upgrades.
- Never commit real `.env` files, passwords, private keys or access tokens.
- Keep hosting and repository credentials outside the source archive.
- Back up the source code and public assets before significant changes.
- Run `npm run lint` and `npm run build` before production deployment.

No application environment variables were identified as required by the current source code. If future integrations introduce API keys or credentials, use environment variables and provide only placeholder names in `.env.example`.

## 12. Testing Checklist

Before handover, verify:

1. All five routes load correctly.
2. The navigation works on desktop and mobile.
3. French and English translations display correctly and persist after refresh.
4. Service filters and detail views work.
5. The project gallery and image viewer work.
6. The Aqua-Life video can be played.
7. The contact form opens the visitor's email application with the correct recipient and message.
8. The WhatsApp button opens the correct contact.
9. The Google Maps embed and external map link point to the verified company address.
10. The layout works on desktop, tablet and mobile.
11. `npm run lint` and `npm run build` complete successfully.

## 13. Known Limitations and Final Checks

The following functional corrections are included in this source package:

- The Contact page map and external Google Maps link use the updated Emmanuel Avenue / Golf Maisha address.
- Home-page service cards pass a service identifier to the Services page, which selects the matching service detail.
- The Contact form recognizes all nine main services and eleven complementary services for prefilled quote requests.
- General and page-level metadata, Open Graph and Twitter metadata, and canonical URLs are defined.
- `src/app/robots.js` generates `/robots.txt`; `src/app/sitemap.js` generates `/sitemap.xml` for the five main public routes.
- A project `.gitignore` is included.

The developer reports that local linting, production build and browser checks for the updated address, service navigation, quote prefill and language switching completed successfully. The owner should repeat the acceptance checks after installing the delivered archive and after production deployment.

Remaining points to validate:

- **Portfolio imagery:** some images are illustrative or generic. Do not describe them as verified JOSUNICO projects without explicit owner approval. Confirm image, video and font usage rights.
- **International SEO:** the interface is bilingual, but both languages currently use the same routes and the selected language is stored in the visitor's browser. Separate `/fr` and `/en` routes, translated metadata and `hreflang` tags are not currently implemented.
- **Production acceptance:** verify all five pages, contact channels, media, language switching, `/robots.txt`, `/sitemap.xml` and responsive layouts on the public domain after deployment.
- **No backend or CMS:** content updates require source-code changes and redeployment.
- **No automated unit or end-to-end test suite:** the available npm scripts provide linting and production build checks, but no dedicated automated test runner was found.

## 14. Delivery and Ownership

The final source archive should include the source code, public assets, package manifests and lockfile, framework configuration files, this README and an appropriate `.gitignore`.

Do not include `node_modules/`, `.next/`, `.git/`, caches, real environment files, passwords, private keys or hosting credentials.

The transfer of source code does not by itself establish legal ownership or licensing rights. The owner and developer should separately confirm rights to the code, logo, images, videos, fonts and third-party materials. No `LICENSE` file was present in the audited archive.

---

# RÉFÉRENCES TECHNIQUES / TECHNICAL REFERENCES

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/learn)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Lucide Icons](https://lucide.dev/)
- [Node.js Documentation](https://nodejs.org/docs/latest/api/)
- [npm Documentation](https://docs.npmjs.com/)
- [Hostinger — Node.js deployment](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)

**Fin de la documentation / End of documentation.**
