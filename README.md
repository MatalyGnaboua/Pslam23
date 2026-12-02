# Psalm 23 Inspire

Site vitrine et boutique de Psalm 23 Inspire, atelier créatif à Abidjan. React + Vite, charte `#551a17`, `#ff94c4`, `#ffbad9`.

## Démarrer

```sh
npm install
npm run dev
```

Copier `.env.example` vers `.env` et renseigner la clé publique Supabase du projet avant d'activer les fonctions connectées. Ne jamais placer la clé `service_role` dans le navigateur.

## Déploiement automatique

Le dépôt `MatalyGnaboua/Pslam23` est connecté directement à Vercel. Les pushes sur `main` déclenchent le déploiement par cette intégration Vercel.

Pour appliquer les migrations Supabase automatiquement, ajouter les secrets GitHub `SUPABASE_ACCESS_TOKEN` et `SUPABASE_DB_PASSWORD` dans **Settings → Secrets and variables → Actions**. Le workflow Supabase déploie les fichiers `supabase/migrations` lors des pushes qui modifient ces fichiers.

Dans Vercel, définir `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` pour les déploiements. L'URL du projet est `https://ccgtcxludnhzfsawrfvh.supabase.co`. Utiliser la clé publishable/anon ; ne jamais exposer la clé `service_role`.

La boutique et les boutons d'ajout au panier sont actuellement une maquette fonctionnelle côté navigateur. Authentification, paiements, suivi de commande et stockage des produits restent à intégrer avant la mise en vente.

