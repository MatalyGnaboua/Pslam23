# Psalm 23 Inspire

Site vitrine et boutique de Psalm 23 Inspire, atelier créatif à Abidjan. React + Vite, charte `#551a17`, `#ff94c4`, `#ffbad9`.

## Démarrer

```sh
npm install
npm run dev
```

Copier `.env.example` vers `.env` et renseigner la clé publique Supabase du projet avant d'activer les fonctions connectées. Ne jamais placer la clé `service_role` dans le navigateur.

## Déploiement automatique

Le dépôt `MatalyGnaboua/Pslam23` est configuré pour déployer à chaque push sur `main` via GitHub Actions. Le projet Vercel `psalm23-inspire` a été créé. Ajouter ces secrets dans **GitHub → Settings → Secrets and variables → Actions** :

- `VERCEL_TOKEN` : jeton Vercel personnel
- `VERCEL_ORG_ID` : `team_bf7CvnXPETHpp9zNo8vs9YmA`
- `VERCEL_PROJECT_ID` : `prj_j6FP40QG97A9jiuRRy5AaSYp2ufj`
- `SUPABASE_ACCESS_TOKEN` : jeton d'accès personnel Supabase
- `SUPABASE_DB_PASSWORD` : mot de passe de la base de données du projet

Le workflow Vercel publie l'application en production. Le workflow Supabase applique les fichiers `supabase/migrations` après un push qui modifie ces fichiers. Les workflows ne peuvent pas s'authentifier tant que ces secrets ne sont pas ajoutés.

Dans Vercel, définir aussi `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` pour les déploiements. L'URL du projet est `https://ccgtcxludnhzfsawrfvh.supabase.co`. Utiliser la clé publishable/anon ; ne jamais exposer la clé `service_role`.

La boutique et les boutons d'ajout au panier sont actuellement une maquette fonctionnelle côté navigateur. Authentification, paiements, suivi de commande et stockage des produits restent à intégrer avant la mise en vente.
