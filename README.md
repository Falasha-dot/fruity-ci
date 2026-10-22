# Fruity CI

Site vitrine de vente de fruits frais en Côte d’Ivoire : accueil illustré, catalogue de 8 produits filtrable, services, coordonnées, liens de commande WhatsApp et navigation mobile.

**Important :** le formulaire est une démonstration. Il ne transmet et n’enregistre aucune demande. Les coordonnées, les prix « Sur commande » et les disponibilités doivent être vérifiés avant lancement. Consultez `SECURITY.md` : trois alertes de dépendances de niveau élevé restent à traiter ; cet export n’est pas certifié exempt de failles.

## 1. Contenu du ZIP

Le ZIP contient les sources, les photos locales, `public/`, les fichiers de configuration, `package.json`, `bun.lock`, ce README et le rapport `SECURITY.md`. Les dépendances seront téléchargées à l’installation.

Il exclut `node_modules`, les résultats de construction, les fichiers temporaires, les métadonnées Git/Lovable et les secrets. Après extraction, ouvrez le dossier `fruity-ci` qui contient `package.json`, pas son dossier parent.

Technologies : React 19, TypeScript, TanStack Start et TanStack Router, Vite, Tailwind CSS v4, Lucide et Nitro. Ce projet possède un rendu serveur : ne le déployez pas comme un simple dossier statique `dist` avec une redirection universelle.

## 2. Prérequis

- Un ordinateur avec un terminal et un éditeur, par exemple VS Code.
- Node.js 22 LTS et Bun 1.3.3 ou une version compatible plus récente : https://nodejs.org/ et https://bun.sh/docs/installation.
- Git pour publier les sources sur GitHub : https://git-scm.com/.
- Un compte GitHub et un compte Vercel pour le déploiement.

Vérifiez l’installation :

```bash
node --version
bun --version
git --version
```

## 3. Installer et lancer en local

Dans le dossier extrait `fruity-ci` :

```bash
bun install --frozen-lockfile
bun run dev
```

Ouvrez l’URL `localhost` indiquée dans le terminal. Gardez ce terminal ouvert ; `Ctrl+C` arrête le serveur. Aucune clé ni base de données n’est nécessaire pour la version actuelle. Gardez `bun.lock` pour installer les versions analysées ; ne le supprimez pas pour contourner une erreur.

## 4. Personnaliser avant lancement

### Coordonnées

Dans `src/config/business.ts`, remplacez le nom si nécessaire, `phone`, `whatsapp`, `email`, `address`, `city`, `openingHours` et les URLs des réseaux sociaux et de la carte. Le numéro WhatsApp doit comporter l’indicatif international et le numéro réel complet ; les espaces et le signe `+` sont retirés automatiquement. La valeur temporaire actuelle ne permet pas de contacter votre entreprise.

### Catalogue

Dans `src/data/products.ts`, chaque produit contient notamment `id`, `name`, `orderName`, `description`, `image`, `category`, `price` et `available`. Modifiez les prix réels et les disponibilités ; importez les nouvelles photos depuis `src/assets/images/fruits/`. Les catégories sont définies dans le même fichier.

### Apparence et référencement

Les couleurs et typographies se trouvent dans `src/styles.css`, les polices chargées dans `src/routes/__root.tsx`, et les titres/descriptions de la page dans `src/routes/index.tsx`. Après avoir choisi un domaine, remplacez les valeurs relatives du lien canonique et de `og:url` par l’URL publique HTTPS finale. Ne mettez pas l’adresse privée de l’aperçu Lovable.

### Formulaire

`src/components/home/Contact.tsx` valide les champs dans le navigateur et affiche une confirmation de démonstration. Pour envoyer réellement un message, il faut implémenter un service d’envoi, une validation serveur et une protection contre le spam. Ne supprimez pas la mention de démonstration tant que l’envoi n’existe pas.

## 5. Vérifications locales

```bash
bun run build
```

La configuration `vite.config.ts` sélectionne le preset Nitro `vercel` pour les constructions hors Lovable. Celui-ci produit `.vercel/output/config.json`, les fichiers statiques dans `.vercel/output/static` et le serveur dans `.vercel/output/functions`. Lovable conserve automatiquement sa propre cible dans son environnement géré.

Vous pouvez aussi lancer `bun run lint`. La commande vérifie notamment le formatage Prettier ; un échec de formatage ne signifie pas nécessairement un échec de construction. Le succès complet de cette commande n’a pas été certifié lors de cet export.

Vérifiez manuellement : les filtres, le menu sur téléphone, toutes les photos, les liens WhatsApp avec votre vrai numéro et le formulaire. Lors de l’export, le navigateur local a confirmé les filtres (8 produits, puis 4 fruits tropicaux), les erreurs du formulaire vide, la confirmation de démonstration et la fermeture du menu mobile. Aucune erreur JavaScript n’a été capturée dans ce parcours ; aucune largeur débordante sur l’écran mobile testé. La dernière vérification automatique Lovable indique une compilation réussie.

**Limite :** aucun déploiement Vercel réel n’a été exécuté. La configuration de sortie est basée sur l’adaptateur installé ; une construction distante et un test de l’URL finale restent nécessaires.

## 6. Publier les sources sur GitHub

1. Créez un dépôt vide dans GitHub (sans initialiser de README pour éviter un conflit).
2. Depuis le dossier extrait, vérifiez le `.gitignore` et ajoutez au minimum les exclusions ci-dessous avant tout envoi :

```gitignore
.env
.env.*
!.env.example
.vercel/
*.tsbuildinfo
```

Le `.gitignore` fourni exclut déjà les dépendances et les dossiers de construction. Les secrets n’ont pas leur place dans le dépôt. Tout nom de variable commençant par `VITE_` peut être inclus dans le code livré au navigateur : ne l’utilisez jamais pour une clé privée.

3. Exécutez les commandes suivantes **sur votre ordinateur**, en remplaçant l’URL par celle de votre dépôt :

```bash
git init
git add .
git commit -m "Initialisation du site Fruity CI"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/fruity-ci.git
git push -u origin main
```

Si vous utilisez plutôt le dépôt déjà connecté à Lovable, n’initialisez pas un nouveau dépôt par-dessus et ne réécrivez pas son historique.

## 7. Déployer sur Vercel

1. Connectez-vous sur https://vercel.com/ et choisissez **Add New → Project**.
2. Connectez GitHub, autorisez l’accès au dépôt et importez `fruity-ci`.
3. Choisissez la racine qui contient `package.json` (racine du dépôt si vous avez envoyé le contenu de `fruity-ci`).
4. Choisissez **Other** si la détection applique des réglages de site Vite statique.
5. Dans les réglages de construction, utilisez :

| Réglage | Valeur |
| --- | --- |
| Install Command | `bun install --frozen-lockfile` |
| Build Command | `bun run build` |
| Output Directory | Ne pas forcer `dist` ; laisser l’override désactivé pour le Build Output API |
| Node.js Version | 22.x |

Nitro fournit lui-même la structure `.vercel/output` reconnue par le Build Output API de Vercel. Ne traitez pas ce dossier comme un répertoire de fichiers statiques et ne créez pas de règle `/* → index.html`, car le rendu serveur doit être conservé.

6. Aucune variable privée n’est requise pour cette démonstration. Pour les futurs services, ajoutez les secrets uniquement dans **Settings → Environment Variables**, puis redéployez.
7. Cliquez **Deploy** et consultez les journaux de construction. Vérifiez qu’ils mentionnent la cible Vercel et que `.vercel/output/config.json` est produit. En cas d’erreur, corrigez la première erreur réelle ; ne supprimez pas le verrouillage et ne changez pas de routeur.
8. Ouvrez l’URL attribuée par Vercel et testez l’accueil, les photos, le menu, les filtres et les liens. Rafraîchissez la page et vérifiez une URL inexistante pour contrôler la page 404.
9. En option, ajoutez votre domaine dans **Settings → Domains**, puis appliquez les enregistrements DNS exacts affichés par Vercel chez votre registrar. Attendez la validation HTTPS.
10. Mettez à jour l’URL canonique et `og:url`, envoyez ces modifications sur GitHub et vérifiez le nouveau déploiement.

Les prochains commits envoyés à la branche de production déclenchent normalement un nouveau déploiement si l’intégration GitHub est activée. Examinez les déploiements de prévisualisation avant de publier des changements importants.

### Alternative : terminal Vercel

Sur votre ordinateur, dans le dossier du projet :

```bash
bunx vercel login
bunx vercel
```

Suivez les questions pour lier le projet et déployer une prévisualisation avec les mêmes réglages. Une fois cette URL vérifiée :

```bash
bunx vercel --prod
```

Ces commandes déploient réellement le site et doivent être exécutées par vous. Elles n’ont pas été exécutées pendant cet export.

## 8. Structure

```text
fruity-ci/
├── README.md
├── SECURITY.md
├── package.json / bun.lock / bunfig.toml
├── vite.config.ts / tsconfig.json
├── public/
└── src/
    ├── assets/images/fruits/
    ├── components/home/
    ├── components/ui/
    ├── config/business.ts
    ├── data/products.ts
    ├── routes/index.tsx
    ├── routes/__root.tsx
    ├── server.ts / start.ts
    └── styles.css
```

## 9. Avant d’ouvrir au public

Traitez les alertes détaillées dans `SECURITY.md`, remplacez toutes les coordonnées temporaires, confirmez les informations commerciales et gardez la mention de formulaire de démonstration. Vérifiez les informations de confidentialité et les en-têtes de sécurité réellement envoyés par l’hébergement. Ne présentez pas ce formulaire comme un moyen fiable de contacter l’entreprise avant d’avoir un envoi réel testé.
