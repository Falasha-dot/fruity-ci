# Rapport de sécurité — Fruity CI

Date de l’analyse : 22 octobre 2026.

## Périmètre et méthode

Analyse du code source, des liens externes, du formulaire, de la configuration serveur et du fichier de verrouillage `bun.lock`. Deux scans des dépendances de production ont été effectués, avant et après mise à jour. Le scanner a contrôlé 52 paquets et a retourné 11 lignes d’alertes avant mise à jour, puis 3 après. Une même vulnérabilité peut être signalée via plusieurs dépendances : ce ne sont pas 11 failles distinctes.

Ce rapport n’est ni un test d’intrusion ni une garantie d’absence de vulnérabilités. Aucun résultat d’audit de sécurité enregistré n’était disponible dans Lovable. Le projet ne possède pas de backend connecté : il n’y a donc pas de tables, de comptes ou de politiques d’accès à auditer. Les réglages de Vercel, les variables privées et l’historique Git ne sont pas vérifiés ici. Le scan utilisé exclut les dépendances de développement ; leur innocuité n’est pas établie.

## Alertes critiques : non signalées après mise à jour

Le scan initial signalait :

- Une injection de script réfléchie dans les réponses des fonctions serveur TanStack Start, y compris via `@tanstack/start-server-core`.
- Une désérialisation dangereuse Seroval pouvant invoquer des fonctions produites par des plugins.
- Une consommation excessive de mémoire Seroval via des longueurs TypedArray non contrôlées, de niveau élevé.

Le nouveau scan ne signale plus ces alertes. Cela ne prouve pas qu’elles étaient exploitables à travers l’interface actuelle : le site ne définit actuellement aucune fonction serveur métier.

## Alertes élevées restantes — à traiter avant lancement public

| Dépendance qui introduit le paquet | Paquet concerné | Risque signalé | Première version corrigée selon le scan |
| --- | --- | --- | --- |
| `@tailwindcss/vite` 4.3.3 | `source-map-js` | Déni de service par des offsets de sections de source map indexée | 1.2.2 |
| `@tanstack/react-start` 1.168.60 | `js-yaml` | Consommation CPU quadratique dans la résolution `!!omap` ; correctif CVE-2026-59870 non rétroporté | 4.3.1 |
| `@tanstack/react-start` 1.168.60 | `js-yaml` | La limite `maxTotalMergeKeys` ne limite pas le CPU pour des sources de fusion vides | 4.3.2 |

Ces trois alertes sont laissées visibles et ne sont pas ignorées. Le code métier examiné n’accepte pas de fichiers YAML ou de source maps fournis par des visiteurs ; l’exploitation depuis ce site n’a pas été démontrée. Ces paquets peuvent intervenir dans les outils de construction ou le serveur et restent présents dans le verrouillage.

Pour poursuivre : identifier les parents exacts avec `bun pm why js-yaml` et `bun pm why source-map-js`, puis adopter les versions corrigées compatibles, régénérer `bun.lock` et vérifier de nouveau la construction et les parcours du site. Les autres paquets n’ont pas été modifiés lors de cet export.

## Code et données

- **Secrets** : aucune clé privée ou mot de passe identifié dans les fichiers source examinés. Ceci ne couvre pas les variables d’hébergement ni l’historique du dépôt.
- **Formulaire** : validation dans le navigateur uniquement ; aucun envoi réseau ni stockage de la demande. Le message de réussite est explicitement une démonstration, pas un email envoyé.
- **WhatsApp** : texte encodé avec `encodeURIComponent`, destination `https://wa.me/`. Ouvrir ce lien transmet la demande au service tiers ; ne pas saisir de données sensibles. Le numéro est temporaire et n’est pas opérationnel.
- **Liens externes** : les liens examinés ouverts dans un nouvel onglet utilisent `rel="noreferrer"`. Les liens sociaux `#` et l’adresse email de démonstration doivent être remplacés.
- **Protection des fonctions serveur** : middleware anti-requêtes intersites conservé dans `src/start.ts`. Il ne remplace pas une vérification d’identité ou des permissions si un backend est ajouté.
- **Diagnostics** : les erreurs et traces peuvent être consignées côté serveur ; les hooks Lovable peuvent recevoir des erreurs et le chemin courant dans l’aperçu. Ne pas placer de secrets ni de données personnelles dans les URLs ou les messages d’erreur. La télémétrie de l’hébergement final n’a pas été auditée.
- **En-têtes HTTP** : aucune politique de sécurité HTTP personnalisée vérifiée sur un domaine publié. Vérifier les en-têtes réels après déploiement ; une politique de contenu doit tenir compte de Google Fonts, des images locales et des scripts du site.

## Corrections de fonctionnement

Des erreurs TypeScript préexistantes empêchaient la livraison : propriétés optionnelles du formulaire, interface du bouton partagé et taille des liens de pagination. Elles ont été corrigées sans modifier les parcours. Le type du composant d’erreur a été adapté à la nouvelle version du routeur.

## Checklist de lancement

- [ ] Traiter les trois alertes élevées restantes et relancer les scans.
- [ ] Remplacer numéro WhatsApp, email, liens sociaux et coordonnées temporaires.
- [ ] Vérifier prix, disponibilités et affirmations commerciales.
- [ ] Conserver l’avertissement de démonstration tant que le formulaire ne transmet rien.
- [ ] Ne jamais versionner `.env`, `.env.*`, `.dev.vars`, clés ou mots de passe.
- [ ] Activer une vraie validation serveur, limitation de requêtes et protection contre le spam si l’envoi réel est ajouté.
- [ ] Ajouter les informations de confidentialité adaptées aux données réellement traitées.
- [ ] Tester le site et ses en-têtes HTTP sur le domaine Vercel final.

La compilation locale et le contrôle du navigateur ne constituent pas un audit de sécurité de l’hébergement final.