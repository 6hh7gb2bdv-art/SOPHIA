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

| Phase | Intitulé | État |
|---|---|---|
| 0 | Cadrage et gouvernance | Validée |
| 1 | Benchmark et positionnement | Validée |
| 2 | Architecture fonctionnelle | Validée |
| 3 | Design system et direction artistique | Validée |
| 4 | Architecture pédagogique | Validation déclarée par l'utilisateur ; livrable détaillé à consigner |
| 5 | Architecture technique et dépôt | À venir |
| 6–10 | Construction MVP, extension, stabilisation et publication | À venir |

**Phase active : Phase 4 — Architecture pédagogique.**

L'utilisateur a explicitement déclaré « VALIDÉ ✅ » après le cadrage de la Phase 4. Toutefois, dans l'historique de travail consigné, le livrable détaillé de cette phase (taxonomie exhaustive, progression, critères de maîtrise, révision, modèle de leçon) n'a pas encore été produit dans le dépôt. Ne pas prétendre qu'il est documenté. La prochaine action est de produire et consigner ce livrable, puis de demander sa validation explicite pour clôturer proprement la Phase 4.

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

## Prochain livrable à produire

**Phase 4 — Architecture pédagogique détaillée.**

Contenu attendu :
1. Taxonomie des techniques et systèmes mnémotechniques.
2. Progression par niveaux, des fondamentaux à la maîtrise avancée.
3. Organisation des familles : associations, loci, systèmes numériques, PAO, systèmes alphabétiques, mémorisation compétitive et applications réelles.
4. Distinction entre principes, méthodes, variantes et systèmes.
5. Critères de validation des compétences.
6. Principes de révision et de consolidation.
7. Modèle type d'une leçon SOPHIA.

Critère de clôture : livrable documenté, examiné et validé explicitement par l'utilisateur. Ne pas démarrer la Phase 5 avant cette validation.

## Référentiel maître

Le document « Feuille de route maître v1.0 » du 3 décembre 2026 reste la source de référence initiale du projet. Toute évolution majeure doit être proposée explicitement ; une modification de périmètre ou d'architecture doit être versionnée. Conserver les versions antérieures dans `/docs/archive/`.
