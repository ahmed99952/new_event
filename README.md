# new_event

Site web pour la Journée de Formation Codeforces (inscription présentiel / en ligne vendredi) + annonce hackathon.

## Stack
- Frontend: HTML/CSS/JS statique
- Hosting: Vercel
- Base de données: Supabase (table inscriptions)

## 1) Supabase
1. Créez un projet sur https://supabase.com
2. Ouvrez le **SQL Editor** et exécutez le contenu de supabase.sql
3. Dans **Project Settings > API**, copiez :
   - Project URL
   - non public key

## 2) Configurer le site
Éditez config.js et remplacez :
- SUPABASE_URL
- SUPABASE_ANON_KEY

> N'utilisez jamais la clé service_role dans le frontend.

## 3) Déployer sur Vercel
Option A (dashboard) :
- Importez le repo GitHub 
ew_event dans Vercel
- Framework preset: **Other**
- Build command: *(vide)*
- Output directory: .

Option B (CLI) :
`ash
npx vercel
npx vercel --prod
`

## Fichiers
- index.html — page principale
- config.js — configuration Supabase (à renseigner)
- supabase.sql — schéma + contraintes d'unicité + RLS
- ffiche.png / ffiche.pdf — affiche officielle
