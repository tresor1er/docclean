# DocClean — CV compatible ATS & plan de rapport de stage

Application React + Vite + TypeScript + Tailwind. Sans configuration Supabase, les données restent dans `localStorage` et les PDF sont générés dans le navigateur. Avec Supabase configuré, les utilisateurs peuvent créer un compte gratuit et synchroniser leur CV et leur plan de rapport sur plusieurs appareils.

## Installation et lancement

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # vérifie les types (tsc) puis construit dans /dist
npm run preview    # teste la version de production en local
```

## Arborescence

```
docclean/
├─ index.html · package.json · vite.config.ts · tsconfig.json
├─ tailwind.config.js · postcss.config.js · vercel.json · .env.example
├─ public/            favicon.svg
├─ wrangler.jsonc     (Cloudflare Workers, fichiers statiques et fallback SPA)
└─ src/
   ├─ main.tsx · App.tsx · index.css · config.ts   (prix, liens de paiement, codes Pro)
   ├─ types/cv.ts
   ├─ context/                                        AuthContext · AppDataContext · ProContext
   ├─ data/            cvDefaults · sampleCv · templates · reportPlans
   ├─ lib/
   │  ├─ storage.ts (useLocalStorage) · utils.ts · reportPlan.ts
   │  └─ pdf/          MinimalPdf · ModernPdf · ClassicPdf · PlanDocument · exportPdf
   ├─ components/
   │  ├─ Navbar · Footer · AccountModal · ProModal · PayButton · ui/Field
   │  └─ cv/           CvForm · CvPreview · ScaledPage · TemplatePicker · templates/*
   └─ pages/           Landing · Editor · ReportPlanner
```

### Modèles de CV et de rapport

Le générateur de CV propose cinq mises en page : Minimaliste ATS, Moderne Tech, Classique Académique, Chronologique et Étudiant Créatif. Le PDF du plan de rapport peut être exporté en style épuré, avec une couverture académique ou avec une couverture moderne. Les informations de couverture sont facultatives et restent dans les données du plan existantes.

## Déploiement gratuit

### Vercel
```bash
npm i -g vercel
vercel            # première fois : répondre aux questions (framework détecté : Vite)
vercel --prod
```
Ou : pousse le projet sur GitHub, puis « Add New Project » sur vercel.com. Le fichier `vercel.json` gère les routes `/cv` et `/rapport`.

### Cloudflare Workers
Build command : `npm run build` — Assets directory : `dist`. Le fichier `wrangler.jsonc` configure le fallback SPA pour les routes de l'application. Ne pas ajouter de règle catch-all dans `_redirects` : elle entre en conflit avec le traitement HTML de Workers.

## Offres payantes (désactivées actuellement)

Toutes les fonctions et les cinq modèles sont gratuits pour le moment. Pour réactiver les offres payantes ultérieurement, passe `MONETIZATION_ENABLED` à `true` dans `src/config.ts`, configure les liens dans `.env.local` (`VITE_PAYMENT_LINK_STUDENT`, `VITE_PAYMENT_LINK_PRO`) et livre les codes listés dans `VITE_PRO_CODES`.

**Limite à connaître** : les variables `VITE_*` sont intégrées au code envoyé au navigateur, donc un utilisateur technique peut retrouver les codes. Le paiement Pro reste désactivé tant que les liens ne sont pas configurés. Pour une vraie protection, valider les achats côté serveur avec des codes à usage unique.

## Comptes et synchronisation Supabase

1. Crée un projet sur Supabase.
2. Dans **SQL Editor**, exécute [`supabase/schema.sql`](./supabase/schema.sql). La table active Row Level Security et n'autorise chaque utilisateur qu'à lire et modifier sa propre ligne.
3. Copie `.env.example` vers `.env.local`, puis renseigne `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` depuis **Project Settings → API**. N'utilise jamais la clé `service_role` dans l'application.
4. Redémarre le serveur Vite (`npm run dev`). Le bouton **Connexion** permet de créer un compte, se connecter et réinitialiser un mot de passe. À la première connexion, les données locales sont copiées vers le compte s'il n'a pas encore de documents ; sinon, les données du compte remplacent celles du navigateur.
5. Pour le déploiement, ajoute les deux variables `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` aux variables d'environnement de build de Vercel ou Cloudflare, puis redéploie.
6. Configure l'URL de redirection du site dans **Authentication → URL Configuration** de Supabase pour la confirmation d'adresse et la récupération de mot de passe.

Sans les variables Supabase, l'application reste utilisable en mode local. En cas d'échec réseau, les modifications restent enregistrées localement et l'état de synchronisation apparaît dans **Mon compte**.

## Points d'attention

- Les cinq modèles et tous les exports sont gratuits actuellement. Les offres payantes sont désactivées dans `src/config.ts`.
- Les PDF contiennent du vrai texte (sélectionnable, lisible par les ATS) grâce à `@react-pdf/renderer`. Ils utilisent les polices PDF standard : les caractères hors alphabet latin (ex. emoji) ne sont pas garantis.
- L'aperçu HTML et le PDF sont deux rendus distincts, très proches mais pas identiques au pixel près : vérifie toujours le PDF final.
