# Psalm 23 Inspire

Site vitrine et boutique de Psalm 23 Inspire, atelier créatif à Abidjan. React + Vite, charte `#551a17`, `#ff94c4`, `#ffbad9`.

## Démarrer

```sh
npm install
npm run dev
```

Copier `.env.example` vers `.env` et renseigner la clé publique Supabase du projet avant d'activer les fonctions connectées. Ne jamais placer la clé `service_role` dans le navigateur.

## Déploiement

- Lier le dépôt `MatalyGnaboua/Pslam23` à un projet Vercel avec Framework Preset **Vite**, build `npm run build` et sortie `dist`. Les pushes sur `main` déclencheront les déploiements si l'intégration Git du projet est activée.
- Pour appliquer les migrations automatiquement, ajouter les secrets GitHub `SUPABASE_ACCESS_TOKEN` et `SUPABASE_DB_PASSWORD`. Le workflow `Supabase migrations` déploie les changements de `supabase/migrations` lors d'un push sur `main`.
- L'URL publique du projet est configurée dans les variables d'exemple. La clé publique Supabase reste à configurer côté Vercel et en local.

La boutique et les boutons d'ajout au panier sont actuellement une maquette fonctionnelle côté navigateur. Authentification, paiements, suivi de commande et stockage des produits restent à intégrer avant la mise en vente.
