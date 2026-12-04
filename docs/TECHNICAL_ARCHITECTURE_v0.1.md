# SOPHIA — Architecture technique v0.1

- Statut : architecture v0.1 validée par l'utilisateur le 3 décembre 2026
- Date : 3 décembre 2026
- Portée : socle technique initial du MVP
- Référentiel : Feuille de route maître v1.0, architecture fonctionnelle v1 et architecture pédagogique v0.1

> L'utilisateur a validé cette architecture v0.1 dans son ensemble le 3 décembre 2026. Les décisions T-01 à T-10 sont donc retenues comme socle de référence pour la suite. Cette validation ne vaut pas preuve d'implémentation, de déploiement ou de réussite des tests.

## 1. Objectifs et contraintes

Le socle doit :

- rester indépendant de INES-OS, LifeOS et de tout autre dépôt ;
- prendre en charge les six espaces fonctionnels validés ;
- permettre une première version responsive centrée sur la boucle apprendre → construire → mémoriser → réviser ;
- séparer les interfaces, les règles métier et l'accès aux données ;
- être typé, testable, maintenable et évolutif ;
- protéger les données personnelles et les contenus mémoriels de chaque utilisateur ;
- éviter d'introduire dès le MVP les systèmes avancés explicitement reportés.

Contraintes de gouvernance :

- un livrable principal par étape ;
- différencier propositions, décisions validées et travaux exécutés ;
- pas de fonctionnalités métier avant validation du socle ;
- toutes les évolutions structurantes doivent être versionnées dans /docs.

## 2. Stack proposée

| Couche                            | Proposition v0.1          | Motif                                                                   | Statut    |
| --------------------------------- | ------------------------- | ----------------------------------------------------------------------- | --------- |
| Application web                   | React                     | Écosystème adapté à une interface riche en composants et états          | Validée   |
| Langage                           | TypeScript en mode strict | Réduction des erreurs de typage et contrats explicites                  | Validée   |
| Build et serveur de développement | Vite                      | Outillage léger et rapide pour une SPA                                  | Validée   |
| Styles                            | CSS natif + variables CSS | Contrôle direct du système visuel, sans dépendance de style obligatoire | Validée   |
| Routage                           | React Router              | Routes explicites pour les six espaces et leurs sous-vues               | Validée   |
| Tests unitaires et composants     | Vitest + Testing Library  | Tests proches de l'environnement Vite et tests orientés utilisateur     | Validée   |
| Tests navigateur                  | Playwright                | Parcours bout en bout sur viewport desktop et mobile                    | À valider |
| Qualité statique                  | ESLint + Prettier         | Analyse et format homogène                                              | Validée   |
| CI                                | GitHub Actions            | Vérifications reproductibles sur chaque changement                      | Validée   |

### Décisions de dépendances

Ne pas ajouter une bibliothèque d'état global par défaut. Commencer avec l'état local React et des contextes limités aux besoins transversaux. Une bibliothèque dédiée ne sera retenue que si un besoin observable justifie sa complexité.

Ne pas ajouter Tailwind par défaut : les tokens et composants visuels seront d'abord portés par CSS variables et feuilles de style modulaires. Cette proposition pourra être révisée lors de la validation du design system technique.

## 3. Architecture applicative

Architecture en couches, organisée par fonctionnalité :

1. **Présentation** : pages, composants, navigation, formulaires et états visuels.
2. **Fonctionnalités** : Académie, Palais, Systèmes, Entraînement, Bibliothèque et Révisions.
3. **Domaine** : entités, règles métier, validation, calculs et moteurs de mémorisation indépendants de l'interface.
4. **Accès aux données** : interfaces de dépôt et adaptateurs vers la persistance.
5. **Infrastructure** : configuration, authentification, stockage média, journalisation et intégrations externes.

Règle de dépendance : la couche domaine ne dépend ni de React, ni du routeur, ni d'un fournisseur de base de données. Les fonctionnalités consomment des services de domaine et des interfaces de dépôt ; les adaptateurs concrets sont fournis par l'infrastructure.

Les moteurs mnémotechniques doivent être des modules isolés et testables. Une évolution du système Major ou PAO ne doit pas imposer de réécrire les vues de l'Académie ou des Palais.

## 4. Structure de dépôt proposée

```text
SOPHIA/
├── docs/
│   ├── PROJECT_STATE.md
│   ├── PEDAGOGICAL_ARCHITECTURE_v0.1.md
│   └── TECHNICAL_ARCHITECTURE_v0.1.md
├── public/
├── src/
│   ├── app/
│   │   ├── router/
│   │   ├── providers/
│   │   └── layouts/
│   ├── features/
│   │   ├── home/
│   │   ├── academy/
│   │   ├── palaces/
│   │   ├── mnemonic-systems/
│   │   ├── training/
│   │   ├── library/
│   │   └── reviews/
│   ├── domain/
│   │   ├── entities/
│   │   ├── services/
│   │   ├── engines/
│   │   └── value-objects/
│   ├── data/
│   │   ├── repositories/
│   │   ├── adapters/
│   │   └── schemas/
│   ├── shared/
│   │   ├── components/
│   │   ├── styles/
│   │   ├── hooks/
│   │   └── utils/
│   └── main.tsx
├── tests/
│   ├── e2e/
│   └── fixtures/
├── .github/
│   └── workflows/
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

Cette arborescence est un point de départ, pas une obligation de créer tous les dossiers vides. Les répertoires sont introduits au moment où un code réel les justifie.

## 5. Routage et navigation

Routes de premier niveau proposées :

- `/` : Accueil
- `/academy` : Académie
- `/palaces` : Mes palais
- `/systems` : Atelier des systèmes
- `/training` : Entraînement
- `/library` : Révisions / Bibliothèque
- `/settings` : Réglages et profil

Les sous-routes seront définies par parcours fonctionnel pendant la phase de conception des écrans. Elles ne sont pas figées dans ce document.

Les contrôles de navigation doivent fonctionner au clavier, fournir un état actif perceptible et rester utilisables sur petits écrans. Une route inconnue doit afficher une page 404 interne, non une page blanche.

## 6. Modèle de données conceptuel

Le modèle suit les entités du cadrage. Les noms ci-dessous sont provisoires et ne constituent pas encore un schéma SQL définitif.

| Entité                    | Rôle                                      | Relations principales                                |
| ------------------------- | ----------------------------------------- | ---------------------------------------------------- |
| User / Profile            | Compte et préférences                     | propriétaire des données personnelles                |
| Palace                    | Palais de mémoire                         | appartient à un utilisateur ; contient des zones     |
| PalaceZone                | Zone / pièce / étape du parcours          | appartient à un palais ; ordonne des loci            |
| Locus                     | Emplacement mémoriel                      | appartient à une zone ; peut recevoir des placements |
| MemoryItem                | Élément à mémoriser                       | appartient à un utilisateur ou une collection        |
| LocusPlacement            | Association d'un élément à un locus       | relie MemoryItem et Locus                            |
| MnemonicSystem            | Définition d'un système                   | modèle commun ou variante utilisateur                |
| EncodingEntry             | Entrée de codage (lettre, nombre, image…) | appartient à un système                              |
| Course / Lesson           | Contenu pédagogique                       | leçon dans un cours                                  |
| CompetencyProgress        | Progression pédagogique                   | lie profil et compétence                             |
| ReviewItem / ReviewEvent  | Planification et événements de rappel     | appartient à un utilisateur et un élément            |
| TrainingSession / Attempt | Entraînement et résultats                 | session composée de tentatives                       |
| MediaAsset                | Image ou média                            | propriétaire, référence et métadonnées               |

### Principes de modélisation

- Identifiants stables, dates de création et de mise à jour.
- Champs d'ordre explicites pour les listes réorganisables.
- Suppression logique uniquement lorsqu'un besoin métier l'exige ; sinon suppression contrôlée et cohérente des dépendances.
- Séparer les modèles pédagogiques communs des variantes personnalisées.
- Les objets mémoriels privés sont cloisonnés par propriétaire.
- Les liens entre item et locus doivent permettre de déplacer ou retirer un placement sans perdre l'item source.
- Les événements de révision et tentatives sont historisés si leur conservation est nécessaire au calcul de progression.

## 7. Persistance — options et recommandation

Deux options sont ouvertes :

**Option A — Prototype local**

- persistance via IndexedDB ;
- pas de compte ni synchronisation multi-appareils au départ ;
- utile pour valider l'expérience locale rapidement ;
- nécessite ensuite une stratégie de migration et de synchronisation si les comptes deviennent nécessaires.

**Option B — Backend géré**

- Supabase (PostgreSQL, Auth et Storage) ;
- données synchronisées entre appareils ;
- règles d'accès au niveau base de données ;
- dépendance à un fournisseur et nécessité de concevoir les politiques de sécurité dès le départ.

**Recommandation proposée : Supabase pour la cible persistante du MVP**, avec une interface de dépôt côté application afin de ne pas lier le domaine à Supabase. Si l'accès utilisateur et la synchronisation ne sont pas requis lors du premier prototype, IndexedDB peut être utilisé temporairement derrière les mêmes contrats, mais il ne faut pas maintenir deux systèmes de persistance en parallèle sans raison produit claire.

Cette recommandation reste à approuver. Le choix final dépend notamment du besoin de synchronisation dès la première livraison.

## 8. Sécurité et confidentialité

Si Supabase est retenu :

- activer RLS sur toutes les tables contenant des données utilisateur ;
- écrire des politiques explicites de lecture, création, modification et suppression fondées sur l'identité authentifiée ;
- vérifier les relations indirectes (palais → zones → loci, item → placement, session → tentatives) pour empêcher l'accès transversal ;
- ne jamais exposer la clé service-role dans le navigateur ;
- stocker les médias privés dans des buckets privés avec politiques d'accès adaptées ;
- valider les entrées côté client et côté serveur/base ;
- limiter les données personnelles conservées au nécessaire ;
- prévoir export et suppression du compte et de ses données ;
- documenter les migrations et tester les politiques avec au moins deux utilisateurs de test.

Si le prototype local est retenu, les données restent sur l'appareil et sont exposées aux risques de perte liés à l'appareil/navigateur ; le produit doit signaler clairement l'absence de sauvegarde distante.

Les secrets de développement sont dans les variables d'environnement, jamais dans Git. `.env.example` ne contient que les variables publiques du navigateur (`VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`) ; aucune clé `service_role` ou autre secret privilégié ne doit être exposé au client.

Le schéma initial versionné est dans `supabase/migrations/`. Il isole les données via `owner_id`, des clés étrangères composées et des politiques RLS. Le bucket `sophia-private` est privé et exige un chemin dont le premier segment est l'UUID du propriétaire. La migration doit être appliquée et testée dans un projet Supabase de développement avant toute utilisation réelle.

## 9. Hébergement

Choix à comparer avant publication :

- Vercel ;
- Netlify ;
- hébergement statique équivalent compatible avec Vite.

Critères : simplicité de déploiement, gestion des variables d'environnement, prévisualisations, domaine personnalisé, coût prévisible, compatibilité SPA (réécriture des routes vers index.html), journaux et facilité de retour arrière.

Proposition : hébergement frontend statique séparé du backend de données. Le fournisseur d'hébergement n'est pas encore validé.

## 10. Stratégie de tests

Pyramide proposée :

- **Domaine** : tests unitaires des règles d'encodage, ordre des loci, calculs de score, planification de révision et invariants métier.
- **Composants** : tests des formulaires, navigation, états vide/chargement/erreur et interactions importantes.
- **Intégration** : tests des adaptateurs de données et contrôles d'accès avec environnement isolé.
- **E2E** : parcours critique de bout en bout : créer un palais, créer une zone, créer des loci, placer un élément, effectuer un rappel, enregistrer une tentative et retrouver la révision planifiée.
- **Responsive et accessibilité** : vérification des parcours prioritaires sur viewport mobile et desktop, navigation clavier et libellés accessibles.

Les tests ne doivent pas dépendre de données réelles personnelles. Utiliser des fixtures déterministes. Les règles de révision doivent avoir des tests sur les cas limites et fuseaux horaires.

## 11. Git et GitHub

Branches proposées :

- `main` : branche stable ; chaque état doit être publiable.
- `develop` : intégration des fonctionnalités avant stabilisation.
- `feature/<nom-court>` : branches de fonctionnalité issues de `develop`.
- `fix/<nom-court>` : corrections ciblées.
- `docs/<nom-court>` : changements documentaires.

Proposition de flux :

1. ouvrir une branche dédiée depuis `develop` ;
2. faire des commits ciblés avec messages explicites ;
3. ouvrir une Pull Request vers `develop` ;
4. vérifier CI et revue du diff ;
5. fusionner après succès ;
6. promouvoir `develop` vers `main` par PR lors d'un jalon stable.

Le workflow peut être simplifié tant que l'équipe est réduite, mais la règle de protection de `main` doit être conservée. Le choix d'une branche `develop` doit être validé avant sa création ; ne pas créer de branche ou modifier les règles du dépôt avant validation.

## 12. Intégration continue proposée

Workflow GitHub Actions déclenché sur pull request et push sur branches actives :

1. installer la version LTS de Node définie par le projet ;
2. installer les dépendances depuis le lockfile ;
3. exécuter format check ;
4. exécuter ESLint ;
5. exécuter TypeScript typecheck ;
6. exécuter tests unitaires ;
7. exécuter build de production.

Les E2E peuvent être exécutés sur PR une fois le parcours critique et l'environnement de test présents. Aucune valeur secrète ne doit être requise pour le build de validation lorsque cela peut être évité.

## 13. Environnements et migrations

Environnements proposés :

- local : développement sur données fictives ;
- preview : validation de branches/PR ;
- production : environnement utilisateur.

Les migrations de base de données sont versionnées dans Git et appliquées dans un ordre reproductible. Éviter les modifications manuelles non enregistrées de la base distante. Les données de démonstration sont fictives et séparées des données utilisateur.

## 14. Ordre d'implémentation après validation

1. Scaffold Vite/React/TypeScript et outillage de qualité.
2. Shell de l'application, tokens techniques et routage vide.
3. CI vérifiant lint, types, tests et build.
4. Adaptateur de persistance choisi et migrations initiales.
5. Authentification et contrôle d'accès si Supabase est retenu.
6. Seulement après le socle vérifié : implémentation progressive des fonctions MVP selon les parcours validés.

Cet ordre ne déclenche pas automatiquement la phase de développement. Il constitue une proposition de séquencement.

## 15. Décisions à valider explicitement

| ID   | Décision        | Proposition v0.1                                                                    | Validation                                                              |
| ---- | --------------- | ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| T-01 | Stack frontend  | React + TypeScript strict + Vite                                                    | Validée                                                                 |
| T-02 | Routage         | React Router                                                                        | Validée                                                                 |
| T-03 | Styles          | CSS variables et CSS natif, sans Tailwind initialement                              | Validée                                                                 |
| T-04 | Tests           | Vitest, Testing Library et Playwright                                               | Validée                                                                 |
| T-05 | Qualité         | ESLint, Prettier et typecheck                                                       | Validée                                                                 |
| T-06 | Persistance MVP | Supabase recommandé ; IndexedDB seulement comme prototype transitoire si nécessaire | Validée                                                                 |
| T-07 | Hébergement     | Vercel ou Netlify à comparer ; frontend séparé du backend                           | Validée comme principe ; fournisseur précis à choisir avant déploiement |
| T-08 | Git             | main + develop + feature branches, PR et CI                                         | Validée                                                                 |
| T-09 | CI              | GitHub Actions, lint + types + tests + build                                        | Validée                                                                 |
| T-10 | Sécurité        | RLS, stockage privé, secrets hors client, export/suppression                        | Validée                                                                 |

## 16. Critères d'acceptation de sortie de Phase 5

La Phase 5 ne pourra être clôturée qu'après :

- validation explicite des décisions T-01 à T-10 ou de leurs alternatives amendées ;
- scaffold reproductible ;
- installation depuis lockfile ;
- build de production réussi ;
- routes de base et 404 fonctionnelles ;
- tokens visuels techniques cohérents avec la direction visuelle validée ;
- tests unitaires et CI opérationnels ;
- stratégie de persistance et règles d'accès vérifiées ;
- documentation README et procédures de développement à jour.

Aucune de ces conditions ne doit être considérée comme accomplie du seul fait de la validation du présent document. Ce dossier est une proposition d'architecture, pas une preuve d'implémentation.

## Historique

- v0.1 — 3 décembre 2026 : première proposition structurée, validée par l'utilisateur le 3 décembre 2026.
