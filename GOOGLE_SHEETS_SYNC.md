# Lier Supabase avec Google Sheets

Ce guide synchronise la table Supabase public.inscriptions vers un Google Sheet.

## Option recommandée (Apps Script, gratuit)

### 1. Préparer le Google Sheet
- Créez un Google Sheet (Google Drive > Nouveau > Google Sheets).
- (Optionnel) Renommez un onglet en Inscriptions (sinon le script le crée).

### 2. Ajouter le script
- Dans le Sheet : **Extensions > Apps Script**.
- Collez le contenu du fichier google-sheets-sync.gs de ce projet.
- Remplacez :
  - SUPABASE_SERVICE_ROLE_KEY par la clé **service_role** (secret) depuis Supabase :
    https://supabase.com/dashboard/project/tifuuepbaxfiksixkijw/settings/api-keys

> Important : la clé service_role est **privée**. Ne la mettez jamais dans index.html, config.js ou GitHub.

### 3. Tester
- Dans Apps Script, sélectionnez la fonction syncInscriptions puis cliquez **Exécuter**.
- Autorisez l'accès Google la première fois.
- Retournez dans le Sheet : les inscriptions doivent apparaître.

### 4. Synchronisation automatique (optionnel)
- Dans Apps Script : icône **Déclencheurs** (horloge) > **Ajouter un déclencheur**.
- Fonction : syncInscriptions
- Source : **Déclencheur temporel**
- Type : ex. **Toutes les 5 minutes** (ou selon votre besoin)

## Notes
- Le script lit Supabase avec la clé service_role (contourne RLS pour l'export privé). C'est normal côté export admin.
- La table inscriptions doit exister (exécuter supabase.sql dans Supabase SQL Editor).
- Champs exportés : id, created_at, nom, prenom, email, phone, type_participation, niveau.

## Alternative (temps réel) — Webhook/Make/Zapier
Pour ajouter une ligne immédiatement à chaque inscription :
- Supabase **Database > Webhooks** (INSERT sur public.inscriptions) -> webhook Make/Zapier -> Google Sheets "Add row".
- Ou Make scenario : Supabase module -> Google Sheets module.
