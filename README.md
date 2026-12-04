# SOPHIA

Application web indépendante pour apprendre et pratiquer l'art de la mémoire.

## Statut

Le dépôt contient le socle frontend initial de SOPHIA, intégré dans `develop`. Les parcours fonctionnels de l'Académie, des palais, des systèmes mnémotechniques, de l'entraînement et des révisions seront ajoutés par étapes selon les documents de référence dans `docs/`. Le registre de phase et les décisions validées sont suivis dans `docs/PROJECT_STATE.md`.

## Stack

- React
- TypeScript strict
- Vite
- React Router
- CSS natif et variables CSS
- Supabase (PostgreSQL, Auth et Storage)
- Vitest et Testing Library
- Playwright
- ESLint et Prettier
- GitHub Actions

## Prérequis

- Node.js 22 ou version ultérieure
- npm

## Développement

```bash
npm ci
npm run dev
```

Les dépendances sont verrouillées dans `package-lock.json`. Utiliser `npm ci` pour reproduire exactement l'installation validée par la CI.

## Vérifications

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
```

Les tests navigateur utilisent Playwright :

```bash
npx playwright install
npm run test:e2e
```

## Branches

- `main` : branche stable.
- `develop` : intégration des fonctionnalités.
- `feature/<nom>` : nouvelle fonctionnalité issue de `develop`.
- `fix/<nom>` : correction.
- `docs/<nom>` : documentation.

## Configuration

Copier `.env.example` vers `.env.local` au besoin. Aucun secret privilégié ne doit être exposé au navigateur.

## Supabase — préparation locale

Le schéma initial et ses politiques d'accès sont versionnés dans `supabase/migrations/`. Pour préparer un projet Supabase local :

```bash
npx supabase init
npx supabase start
npx supabase db reset
```

Configurer les variables publiques de `.env.local` à partir de `.env.example`. Ne jamais stocker de clé `service_role` dans les variables `VITE_` ou dans le frontend. Le client typé se trouve dans `src/data/supabase/client.ts` ; il reste désactivé tant que l'URL et la clé publique ne sont pas présentes.

Le dépôt ne contient pas encore d'identifiants d'un projet Supabase hébergé. La migration distante, l'authentification réelle et les tests RLS entre deux comptes doivent être effectués dans un projet de développement avant activation en production.

## Documentation de référence

- [État du projet](docs/PROJECT_STATE.md)
- [Architecture pédagogique](docs/PEDAGOGICAL_ARCHITECTURE_v0.1.md)
- [Architecture technique](docs/TECHNICAL_ARCHITECTURE_v0.1.md)

## Hébergement

Aucun hébergement de production n'est configuré dans ce commit. Le fournisseur frontend sera choisi avant le déploiement.
