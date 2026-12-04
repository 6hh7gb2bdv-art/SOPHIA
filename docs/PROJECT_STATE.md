# SOPHIA — État du projet

Dernière mise à jour : 3 décembre 2026

## Gouvernance

SOPHIA est un projet indépendant. Son dépôt GitHub ne doit pas être mélangé avec INES-OS, LifeOS ou tout autre projet.

Règles de conduite :

- Identifier la phase active à chaque reprise.
- Distinguer les décisions validées des propositions.
- Produire un livrable principal par session.
- Ne pas passer à la phase suivante sans validation explicite.
- Ne jamais modifier silencieusement une décision validée.
- Classer chaque nouvelle fonctionnalité : MVP, après MVP ou hors périmètre.
- Pas de développement avant la définition des parcours, écrans, données et critères d'acceptation concernés.

## Vision

Construire une application web indépendante pour apprendre et pratiquer l'art de la mémoire, du niveau débutant jusqu'à une maîtrise avancée.

Ambition pédagogique : couvrir un ensemble large de techniques et de systèmes, notamment les associations, les méthodes de loci et palais de mémoire, les systèmes numériques et alphabétiques, PAO, Dominic, Ben System, les méthodes de mémorisation compétitive et les applications dans les apprentissages réels.

Les techniques avancées appartiennent à la vision à long terme ; elles ne sont pas automatiquement toutes incluses dans le MVP.

## Piliers du produit

- Apprendre
- Construire
- Mémoriser

Boucle centrale visée pour le MVP : apprendre → construire → mémoriser → réviser.

## État des phases

| Phase | Intitulé                                                  | État                                                                    |
| ----- | --------------------------------------------------------- | ----------------------------------------------------------------------- |
| 0     | Cadrage et gouvernance                                    | Validée                                                                 |
| 1     | Benchmark et positionnement                               | Validée                                                                 |
| 2     | Architecture fonctionnelle                                | Validée                                                                 |
| 3     | Design system et direction artistique                     | Validée                                                                 |
| 4     | Architecture pédagogique                                  | Validée le 3 décembre 2026                                              |
| 5     | Architecture technique et dépôt                           | Active — socle frontend intégré ; persistance et sécurité à implémenter |
| 6–10  | Construction MVP, extension, stabilisation et publication | À venir                                                                 |

**Phase active : Phase 5 — Architecture technique et dépôt.** Le socle frontend initial est intégré dans `develop` ; les travaux de persistance, de sécurité et de préparation au déploiement restent ouverts.

La Phase 4 est clôturée : l'utilisateur a explicitement validé l'architecture pédagogique v0.1, y compris l'ordre initial des modules et la leçon modèle FND-02. Le document est conservé dans `docs/PEDAGOGICAL_ARCHITECTURE_v0.1.md`.

## Architecture fonctionnelle validée — six espaces

1. **Accueil** — situation, révisions dues, reprise des cours, raccourcis vers palais et entraînements.
2. **Académie** — méthodes, parcours par niveaux, leçons, démonstrations, exercices, fiches et validation des compétences.
3. **Mes palais** — palais, bâtiments, zones, pièces, itinéraires, loci, images, ordre, tags et archivage.
4. **Atelier des systèmes** — Major, Dominic, PAO, systèmes à crochets, dictionnaires et variantes personnelles.
5. **Entraînement** — nombres, cartes, mots, images, noms/visages, dates, rappel séquentiel et tests chronométrés.
6. **Révisions / Bibliothèque** — collections, éléments à mémoriser, rappel actif, programmation, historique et maîtrise.

Navigation desktop : barre latérale avec les six espaces et profil/réglages.
Navigation mobile : destinations fréquentes dans la barre inférieure et accès « Plus » pour les destinations secondaires. Le nombre exact d'onglets devra être vérifié sur maquettes.

## Référence visuelle

Les captures de l'application INES-OS sont une référence esthétique uniquement, et non une référence fonctionnelle.

Direction visuelle acceptée :

- Interface sombre, bleu nuit.
- Accent cyan.
- Or en accent secondaire.
- Cartes arrondies, bordures fines.
- Indicateurs circulaires de progression.
- Navigation persistante et adaptation mobile/desktop.

Palette de départ issue de la transcription de la référence visuelle (à ne pas considérer comme tokens finaux détaillés) :

- Fond : #050914
- Surface : #0B1426
- Surface élevée : #101C32
- Cyan : #00D5F5
- Or : #FFD34D
- Texte : #EDF4FF
- Texte secondaire : #8DA4C7
- Bordures : #12384D

## Périmètre MVP déjà défini dans la feuille de route maître

- Application responsive.
- Navigation et accueil avec progression de base.
- Académie : fondamentaux, associations, introduction aux loci.
- CRUD de palais.
- Création et réorganisation de zones et loci.
- Loci avec texte/photo et placement simple sur image de référence.
- Contenus mémorisables associés aux loci.
- Mode itinéraire.
- Mode rappel/test masquant la réponse.
- Historique simple des sessions.
- Programmation de révision simple.
- Méthode des liens/chaîne et conversion numérique élémentaire après définition du référentiel français.

Hors MVP initial : PAO 00–99 complet, bibliothèques exhaustives et dictionnaires personnels avancés, Dominic/Ben avancés, encodages hybrides, palais 3D, import IA massif de documents, compétition/multijoueur/social, applications natives iOS/Android (web responsive/PWA d'abord).

## Phase 5 — Architecture technique et dépôt

**Objectif :** définir un socle technique propre, testable et indépendant.

Travaux prévus par la feuille de route maître :

1. Documenter le README du dépôt.
2. Définir les branches main, développement et fonctionnalités.
3. Configurer lint, vérification de types, tests et build dans GitHub Actions.
4. Choisir la stratégie de persistance : prototype local contrôlé ou Supabase.
5. Décider séparément de l'hébergement frontend.
6. Définir migrations, politiques d'accès et données de démonstration.

La feuille de route mentionne React, TypeScript et Vite comme piste de socle ; ce choix reste à confirmer explicitement avant implémentation.

**Lancement de Phase 5 validé le 3 décembre 2026.** Cette validation autorise la préparation du dossier d'architecture technique v0.1 ; elle ne vaut pas validation anticipée des choix techniques qui y seront proposés.

**Livrable validé :** `docs/TECHNICAL_ARCHITECTURE_v0.1.md` — architecture technique v0.1 approuvée par l'utilisateur le 3 décembre 2026. Les décisions T-01 à T-10 sont retenues comme socle de référence. Le fournisseur d'hébergement précis (Vercel ou Netlify) reste à choisir avant déploiement.

**Jalon de sortie :** valider le socle technique, le build, les routes, les tokens, les tests et la stratégie de persistance avant d'ajouter les fonctions métier.

Les décisions d'architecture v0.1 sont validées et le socle frontend est maintenant exécuté et intégré. La PR #1 (`feature/technical-foundation` → `develop`) a été fusionnée le 3 décembre 2026 par squash, commit `074ea107d40838e225b60f2b352bbd700bf9cb21`.

Éléments exécutés et vérifiés sur GitHub Actions : React + TypeScript strict + Vite, React Router, shell responsive et routes de base, tokens CSS, `package-lock.json` (lockfileVersion 3), installation reproductible `npm ci`, Prettier, ESLint, TypeScript typecheck, tests unitaires Vitest, tests E2E Playwright desktop/mobile et build de production. La CI sur le commit d'intégration `074ea107d40838e225b60f2b352bbd700bf9cb21` a réussi.

Socle Supabase initial préparé dans `supabase/migrations/` : profils, palais, zones, loci, éléments mémorisables, placements, RLS et bucket privé ; client TypeScript typé ajouté. Restent l'exécution réelle de la migration dans un projet Supabase de développement, la vérification des politiques avec deux comptes, le câblage de l'authentification et des dépôts de données, le choix du fournisseur d'hébergement frontend et la préparation preview/production. Aucun déploiement ni aucune migration distante ne sont réputés réalisés.

Audit des dépendances : un signal npm antérieur indiquait 3 vulnérabilités (1 modérée, 2 critiques). Leur inventaire exact et leur remédiation restent à faire ; aucune mise à jour automatique ou forcée n'a été appliquée. Cet audit doit être exécuté et documenté avant clôture de Phase 5.

Gouvernance GitHub : inspection du dépôt le 3 décembre 2026 ; les branches `main` et `develop` ne disposent pas de protection active ni de contrôles requis. La protection de `main` est donc une action opérationnelle encore ouverte ; définir et activer les règles (PR obligatoire, CI requise, interdiction de push direct) depuis les paramètres GitHub avant le premier jalon stable.

## Historique des validations

| Date            | Phase / livrable                                | Décision                                                                                                                                             |
| --------------- | ----------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3 décembre 2026 | Phase 0 — Cadrage et gouvernance                | Validée par l'utilisateur                                                                                                                            |
| 3 décembre 2026 | Phase 1 — Benchmark et positionnement           | Validée par l'utilisateur                                                                                                                            |
| 3 décembre 2026 | Phase 2 — Architecture fonctionnelle            | Validée par l'utilisateur                                                                                                                            |
| 3 décembre 2026 | Phase 3 — Design system et direction artistique | Validée par l'utilisateur                                                                                                                            |
| 3 décembre 2026 | Phase 4 — Architecture pédagogique v0.1         | Validée par l'utilisateur, y compris ordre initial des modules et leçon modèle FND-02                                                                |
| 3 décembre 2026 | Dépôt GitHub et document de gouvernance         | Initialisation approuvée par l'utilisateur                                                                                                           |
| 3 décembre 2026 | Phase 5 — Lancement de l'architecture technique | Lancement validé ; décisions techniques non encore approuvées                                                                                        |
| 3 décembre 2026 | Architecture technique v0.1                     | Validée par l'utilisateur ; décisions T-01 à T-10 retenues comme référence                                                                           |
| 3 décembre 2026 | Socle technique initial                         | `package-lock.json` généré ; Prettier, ESLint, typecheck, tests unitaires, E2E et build réussis ; PR #1 fusionnée dans `develop` (commit `074ea107`) |
| 3 décembre 2026 | Cohérence du dossier technique                  | Statuts du tableau stack corrigés selon T-01 à T-10 approuvés ; PR #2 fusionnée dans `develop` (commit `914470bb`) |

## Référentiel maître

Le document « Feuille de route maître v1.0 » du 3 décembre 2026 reste la source de référence initiale du projet. Toute évolution majeure doit être proposée explicitement ; une modification de périmètre ou d'architecture doit être versionnée. Conserver les versions antérieures dans `/docs/archive/`.
