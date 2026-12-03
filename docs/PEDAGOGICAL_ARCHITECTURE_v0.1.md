# SOPHIA — Architecture pédagogique v0.1

**Projet :** SOPHIA  
**Document :** Architecture pédagogique  
**Version :** 0.1 — proposition structurée pour validation  
**Date :** 3 décembre 2026  
**Phase :** 4 — Architecture pédagogique  
**Statut :** documenté dans le dépôt ; validation pédagogique finale à confirmer

---

## 0. Objet et statut des décisions

Ce document transforme le référentiel pédagogique de la _Feuille de route maître v1.0_ en une architecture de programme exploitable pour concevoir les leçons, exercices, systèmes personnels et révisions de SOPHIA.

Trois niveaux de statut sont utilisés :

- **Socle de référence** : élément explicitement présent dans la feuille de route maître ou dans la vision produit validée.
- **Organisation proposée** : structuration pédagogique déduite du socle, proposée pour rendre le programme cohérent et progressif.
- **À calibrer** : seuils, durées, volumes ou paramètres qui nécessitent des essais et ne doivent pas être présentés comme des vérités établies.

L'inscription de ce document dans GitHub ne vaut pas validation automatique de chaque choix pédagogique. Les décisions proposées restent soumises à examen.

## 1. Finalité pédagogique

SOPHIA n'est ni une encyclopédie historique, ni un simple jeu de mémoire, ni un gestionnaire générique de cartes mémoire.

Le programme doit permettre à l'apprenant de :

1. comprendre les mécanismes pratiques de l'encodage et du rappel ;
2. apprendre plusieurs familles de méthodes mnémotechniques ;
3. construire et entretenir ses propres palais et systèmes d'encodage ;
4. choisir une méthode adaptée à la nature de l'information ;
5. mémoriser des contenus artificiels d'entraînement et des connaissances réelles ;
6. mesurer la précision, la complétude, l'ordre, l'autonomie, la vitesse et la rétention ;
7. consolider les compétences par le rappel actif et les révisions différées.

La promesse centrale est une progression du débutant vers une pratique autonome et avancée, sans imposer un système unique à tous les utilisateurs.

### 1.1 Les trois piliers

| Pilier     | Fonction pédagogique                                                                         |
| ---------- | -------------------------------------------------------------------------------------------- |
| Apprendre  | Comprendre les principes, observer des démonstrations, pratiquer et valider des compétences. |
| Construire | Créer des palais, des itinéraires, des dictionnaires et des systèmes personnels.             |
| Mémoriser  | Encoder, restituer, s'entraîner, mesurer et réviser des contenus.                            |

Boucle pédagogique centrale : **apprendre → construire → mémoriser → réviser → réinvestir**.

## 2. Modèle pédagogique général

### 2.1 Unité de progression

La progression est organisée autour de compétences observables plutôt que du simple temps passé ou du nombre de leçons lues.

Une compétence comporte :

- un objectif observable ;
- des prérequis ;
- une explication ;
- une démonstration ;
- un exercice guidé ;
- un exercice autonome ;
- les erreurs fréquentes ;
- un critère de réussite ;
- une ou plusieurs révisions ;
- des sources et références.

Une compétence ne doit pas être déclarée maîtrisée sur la seule base de la lecture d'une leçon.

### 2.2 Les quatre degrés d'apprentissage proposés

| Degré                   | Description                                                                                         | Preuve attendue                                            |
| ----------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Comprendre              | L'apprenant explique le principe et reconnaît quand l'utiliser.                                     | Explication ou identification correcte.                    |
| Exécuter avec guidage   | L'apprenant applique la méthode avec une démonstration, un exemple ou des indices.                  | Exercice guidé réussi.                                     |
| Exécuter seul           | L'apprenant encode et restitue sans aide.                                                           | Rappel autonome, sans choix multiple ni indice.            |
| Transférer et maintenir | L'apprenant choisit la méthode, l'adapte à un contenu réel et conserve la compétence dans le temps. | Réussite différée et application dans un contexte nouveau. |

Ces degrés sont une grille pédagogique proposée. Ils ne constituent pas encore des seuils numériques de certification.

## 3. Taxonomie du référentiel

La taxonomie ci-dessous reprend les familles identifiées dans la feuille de route. Les exemples sont des contenus à enseigner, non une promesse que chaque système sera livré dans le MVP.

### 3.1 Fondamentaux de la mémorisation

**Objectif :** comprendre et manipuler les principes qui rendent les méthodes mnémotechniques utilisables.

Contenus :

- formation d'images mentales ;
- association ;
- exagération et caractère distinctif ;
- mouvement et interaction ;
- attention et observation ;
- regroupement (_chunking_) ;
- encodage et récupération ;
- oubli et consolidation ;
- rappel actif.

Compétences attendues :

- transformer une information abstraite en représentation mentale exploitable ;
- produire une association claire et distinctive ;
- distinguer encodage, reconnaissance et rappel ;
- sélectionner une stratégie de rappel adaptée.

### 3.2 Méthodes d'association et systèmes à crochets

**Objectif :** apprendre à relier des éléments entre eux ou à des repères stables.

Famille :

- méthode des liens (_Link Method_) ;
- chaîne narrative ;
- méthode de l'histoire (_Story Method_) ;
- systèmes à crochets (_Peg Systems_) ;
- système nombre-rime (_Number-Rhyme_) ;
- système nombre-forme (_Number-Shape_) ;
- alphabet à crochets (_Alphabet Peg_).

Compétences attendues :

- créer une séquence d'associations ;
- préserver l'ordre d'une liste ;
- retrouver les éléments à partir d'un repère ;
- identifier les limites d'une chaîne trop longue ou ambiguë.

### 3.3 Méthode des loci et palais de mémoire

**Objectif :** construire un support spatial stable et l'utiliser pour encoder puis restituer des informations.

Contenus :

- principe de la méthode des loci ;
- choix d'un lieu familier ou d'un environnement construit ;
- construction d'un itinéraire ;
- définition de loci stables, distincts et ordonnés ;
- organisation en zones, pièces et parcours ;
- placement d'images et d'informations ;
- rappel dans l'ordre et rappel inverse ;
- création et gestion de plusieurs palais ;
- entretien, vérification et archivage des palais.

Compétences attendues :

- concevoir un palais exploitable ;
- créer une suite de loci non ambigus ;
- placer une association sur un locus ;
- parcourir mentalement un itinéraire ;
- restituer les informations sans consulter la représentation source ;
- détecter et corriger les loci instables ou confondables.

### 3.4 Systèmes de conversion numérique et phonétique

**Objectif :** convertir des nombres en représentations mémorisables selon des règles constantes.

Contenus :

- principe de conversion phonétique ;
- Major System ;
- correspondances consonantiques et voyelles de liaison ;
- encodage de nombres en images ;
- dictionnaire personnel de 00 à 99 ;
- mémorisation des dates ;
- variantes explicites d'un système ;
- cohérence, ambiguïtés et récupération des correspondances.

Compétences attendues :

- appliquer une table de conversion donnée ;
- convertir un nombre en mot ou image ;
- créer et retrouver une entrée de dictionnaire ;
- conserver des règles stables ;
- encoder et restituer des séquences numériques.

**Règle de contenu :** le référentiel français du Major System doit être défini explicitement avant la création d'exercices notés. Les variantes doivent être documentées séparément et ne pas être mélangées implicitement.

### 3.5 Systèmes avancés : Dominic, PAO et encodages hybrides

**Objectif :** construire des systèmes de conversion riches et réutilisables.

Contenus :

- Dominic System ;
- principe Personne–Action–Objet (PAO) ;
- PAO 00–99 ;
- extensions vers 000–999 ;
- combinaison de plusieurs encodages ;
- Ben System ;
- systèmes hybrides et variantes personnelles.

Compétences attendues :

- distinguer les règles de chaque système ;
- créer, modifier et tester les correspondances ;
- convertir une séquence selon un système défini ;
- retrouver une entrée sans ambiguïté ;
- évaluer la cohérence et la charge de son dictionnaire.

**Hors MVP initial :** PAO complet 00–99, extensions 000–999, Dominic et Ben avancés, encodages hybrides. L'architecture pédagogique les prévoit à long terme ; leur enseignement et leur implémentation seront séquencés.

### 3.6 Mémoire compétitive

**Objectif :** développer précision et vitesse sur des formats d'épreuves comparables.

Disciplines référencées :

- nombres ;
- cartes ;
- nombres binaires ;
- mots ;
- images abstraites ;
- noms et visages ;
- dates historiques ;
- nombres prononcés (_spoken numbers_) ;
- restitution chronométrée.

Compétences attendues :

- comprendre les règles d'une discipline ;
- choisir et appliquer un encodage adapté ;
- restituer selon les contraintes de temps et d'ordre ;
- analyser les erreurs ;
- comparer des tentatives comparables dans le temps.

Les scores et classements ne doivent pas remplacer l'analyse de la précision, de la complétude et de la rétention.

### 3.7 Mémorisation appliquée et connaissances réelles

**Objectif :** transférer les méthodes à des contenus choisis par l'apprenant.

Domaines :

- langues et vocabulaire ;
- cours et études ;
- histoire et chronologies ;
- sciences ;
- philosophie ;
- livres ;
- discours et présentations ;
- concepts et connaissances interconnectées.

Compétences attendues :

- analyser la structure du contenu ;
- choisir une stratégie adaptée ;
- distinguer faits isolés, séquences et réseaux de concepts ;
- créer les associations ou structures nécessaires ;
- restituer le contenu et vérifier sa fidélité ;
- planifier des révisions différées.

### 3.8 Histoire et contexte

Les anecdotes historiques ont un rôle secondaire et facultatif. Des capsules courtes peuvent évoquer l'Antiquité, Simonide, Cicéron, Quintilien, la Renaissance, Tony Buzan, Dominic O'Brien, Lynne Kelly et la mémoire compétitive contemporaine.

Elles servent à contextualiser les méthodes, pas à constituer une rubrique centrale ni un parcours obligatoire.

## 4. Progression par niveaux proposée

Les niveaux ci-dessous sont une organisation pédagogique proposée. Ils ne doivent pas être confondus avec un classement officiel ou une promesse de performance.

| Niveau | Intitulé            | Contenu dominant                                                    | Condition de progression                                                 |
| ------ | ------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| 0      | Initiation          | Attention, image mentale, association, rappel actif.                | Produire et restituer des associations simples.                          |
| 1      | Fondations          | Liens, chaînes, histoires, crochets élémentaires.                   | Mémoriser et restituer une séquence courte de façon autonome.            |
| 2      | Spatialisation      | Loci, itinéraires, zones, premiers palais.                          | Construire un palais stable et restituer son contenu sans support.       |
| 3      | Encodage structuré  | Nombre-rime, nombre-forme, alphabet, introduction au Major.         | Appliquer une règle de conversion cohérente et retrouver ses entrées.    |
| 4      | Systèmes personnels | Dictionnaires, variantes, Dominic et introduction au PAO.           | Construire un système personnel documenté et l'utiliser dans un test.    |
| 5      | Pratique avancée    | PAO étendu, encodages combinés, Ben System, palais multiples.       | Utiliser plusieurs systèmes de façon fiable et choisir entre eux.        |
| 6      | Performance         | Disciplines compétitives, vitesse, précision, volume et stratégie.  | Produire des résultats mesurables et reproductibles dans une discipline. |
| 7      | Transfert expert    | Études, langues, sciences, histoire, discours et savoirs complexes. | Concevoir une stratégie autonome et démontrer la rétention différée.     |

### 4.1 Règles de progression

- L'apprenant peut consulter les contenus déjà accessibles sans être bloqué par une logique de jeu artificielle.
- Les prérequis signalent les compétences utiles ou nécessaires.
- Une compétence fondamentale non acquise peut être recommandée à nouveau.
- Un résultat ponctuel ne suffit pas à établir une maîtrise durable.
- Les niveaux décrivent une progression de compétences, pas une hiérarchie de valeur entre utilisateurs.
- La vitesse n'est pas exigée avant la fiabilité de l'encodage et du rappel.

## 5. Matrice initiale des modules

Cette matrice est un plan de programme initial. Les sources pédagogiques précises devront être renseignées et vérifiées avant publication de chaque leçon.

| ID      | Module                     | Objectif observable                                                          | Prérequis                    | Exercice principal                           | Preuve de maîtrise                              |
| ------- | -------------------------- | ---------------------------------------------------------------------------- | ---------------------------- | -------------------------------------------- | ----------------------------------------------- |
| FND-01  | Image mentale              | Produire une image mentale distinctive à partir d'une information.           | Aucun                        | Transformer des mots en images.              | Rappel libre des éléments encodés.              |
| FND-02  | Association                | Relier deux éléments par une interaction mémorable.                          | FND-01                       | Créer des associations sur une liste.        | Restituer les paires sans indice.               |
| FND-03  | Distinction et exagération | Rendre une image discriminable des autres.                                   | FND-02                       | Améliorer des associations ambiguës.         | Comparer et rappeler sans confusion.            |
| FND-04  | Rappel actif               | Récupérer une information sans la relire.                                    | FND-01                       | Rappel masqué.                               | Réponse libre enregistrée.                      |
| ASS-01  | Méthode des liens          | Enchaîner plusieurs éléments.                                                | FND-01 à FND-04              | Encoder une liste ordonnée.                  | Restitution complète et ordonnée.               |
| ASS-02  | Chaîne narrative           | Construire une histoire reliant une séquence.                                | ASS-01                       | Créer puis rappeler une histoire.            | Rappel autonome de la séquence.                 |
| PEG-01  | Nombre-rime / nombre-forme | Associer des repères fixes à des nombres.                                    | FND-02                       | Apprendre puis tester une série de crochets. | Retrouver les éléments depuis les repères.      |
| LOC-01  | Principe des loci          | Expliquer et appliquer le principe spatial.                                  | FND-01 à FND-04              | Associer une liste à des lieux familiers.    | Rappel par parcours mental.                     |
| LOC-02  | Construire un itinéraire   | Définir une suite de lieux distincts et ordonnés.                            | LOC-01                       | Définir un premier parcours.                 | Parcours reproductible sans hésitation majeure. |
| LOC-03  | Créer un palais            | Organiser zones et loci.                                                     | LOC-02                       | Créer un palais et y placer des éléments.    | Palais conservé et réutilisable.                |
| LOC-04  | Rappel dans un palais      | Restituer les éléments placés.                                               | LOC-03                       | Parcours masqué et rappel libre.             | Restitution évaluée sans image-source.          |
| NUM-01  | Conversion numérique       | Comprendre une règle de conversion.                                          | FND-02                       | Encoder des nombres simples.                 | Conversion aller-retour correcte.               |
| NUM-02  | Major System français      | Appliquer un référentiel français documenté.                                 | NUM-01                       | Convertir des nombres et mots.               | Cohérence des conversions et rappel.            |
| NUM-03  | Dictionnaire 00–99         | Construire un lexique personnel stable.                                      | NUM-02                       | Créer et réviser des entrées.                | Retrouver une entrée et l'utiliser.             |
| SYS-01  | Dominic System             | Comprendre et tester les règles Dominic.                                     | Fondamentaux, NUM-01         | Construire des correspondances.              | Conversion autonome sur un jeu de test.         |
| PAO-01  | Principe PAO               | Comprendre la séparation personne/action/objet.                              | LOC-01, NUM-01               | Construire quelques associations PAO.        | Décoder une séquence simple.                    |
| PAO-02  | PAO 00–99                  | Construire et utiliser un dictionnaire complet.                              | PAO-01, NUM-03               | Créer et tester les 100 entrées.             | Rappel et conversion sur échantillons nouveaux. |
| ADV-01  | Encodage hybride           | Combiner plusieurs systèmes avec des règles explicites.                      | PAO-02 et systèmes maîtrisés | Encoder une séquence complexe.               | Décodage fidèle et reproductible.               |
| COMP-01 | Nombres compétitifs        | Mémoriser une séquence numérique sous contrainte.                            | NUM-02 ou système personnel  | Session chronométrée.                        | Précision, complétude, temps mesurés.           |
| COMP-02 | Cartes                     | Appliquer un encodage à une séquence de cartes.                              | PAO ou autre système adapté  | Session de cartes.                           | Score et erreurs vérifiables.                   |
| COMP-03 | Mots et images             | Encoder des items indépendants et les restituer.                             | FND, LOC ou système choisi   | Session chronométrée.                        | Rappel libre et complétude.                     |
| COMP-04 | Noms et visages            | Associer des indices distinctifs à des identités présentées dans l'exercice. | FND-02                       | Encodage puis rappel différé.                | Restitution correcte des associations.          |
| APP-01  | Vocabulaire                | Mémoriser une collection de mots et traductions.                             | FND, ASS ou LOC              | Collection personnelle.                      | Rappel dans les deux sens si pertinent.         |
| APP-02  | Cours et concepts          | Structurer un contenu de cours.                                              | FND, ASS, LOC                | Encoder un extrait structuré.                | Restitution et vérification du sens.            |
| APP-03  | Chronologies               | Mémoriser dates et ordre d'événements.                                       | NUM et LOC                   | Construire une chronologie.                  | Dates et ordre restitués.                       |
| APP-04  | Réseaux de connaissances   | Relier des concepts interdépendants.                                         | APP-02                       | Construire un réseau de concepts.            | Expliquer les liens sans support.               |

### 5.1 Priorisation pédagogique et produit

**Socle MVP**

- Fondamentaux.
- Associations et méthode des liens.
- Introduction aux loci.
- Création d'un premier palais, de zones et de loci.
- Association d'éléments à des loci.
- Rappel masqué, historique et révision simple.
- Introduction à la conversion numérique élémentaire uniquement après définition du référentiel français.

**Après MVP — progression intermédiaire**

- Familles de crochets plus complètes.
- Major System et dictionnaire personnel.
- Dominic System.
- Atelier PAO progressif.
- Exercices plus riches et collections personnelles.

**Long terme — avancé**

- PAO 00–99 et extensions 000–999.
- Ben System.
- Encodages hybrides.
- Plusieurs disciplines compétitives avancées.
- Applications complexes à des documents et connaissances interconnectées.

Cette priorisation respecte la distinction entre ambition complète du produit et périmètre du premier produit utilisable.

## 6. Évaluation et critères de maîtrise

La feuille de route définit les dimensions d'évaluation suivantes :

| Dimension  | Définition                                                                 |
| ---------- | -------------------------------------------------------------------------- |
| Précision  | Part des éléments correctement restitués.                                  |
| Complétude | Part des éléments retrouvés, en tenant compte des oublis et omissions.     |
| Ordre      | Exactitude de la séquence lorsque l'ordre compte.                          |
| Temps      | Temps d'encodage et temps de restitution, mesurés séparément.              |
| Autonomie  | Réponse sans indice, sans image-source et sans choix multiple.             |
| Rétention  | Résultat après un délai, par exemple le lendemain, une semaine ou un mois. |
| Confiance  | Auto-évaluation facultative comparée au résultat réel.                     |

### 6.1 Typologie des tentatives

Chaque exercice doit préciser le type de rappel évalué :

1. **Reconnaissance** : choisir ou identifier une réponse parmi plusieurs propositions.
2. **Rappel indicé** : restituer avec un indice partiel.
3. **Rappel libre** : restituer sans indice ni proposition.
4. **Rappel séquentiel** : restituer dans l'ordre demandé.
5. **Rappel différé** : reproduire le test après un intervalle.

**Règle non négociable :** la reconnaissance n'est pas équivalente au rappel libre. Un item reconnu parmi plusieurs choix ne doit pas être enregistré comme maîtrisé au même niveau qu'un item restitué sans indice.

### 6.2 Modèle de résultat

Pour chaque tentative, enregistrer autant que pertinent :

- nombre d'éléments attendus ;
- nombre correct ;
- omissions ;
- erreurs ou substitutions ;
- erreurs d'ordre ;
- temps d'encodage ;
- temps de restitution ;
- type de rappel ;
- présence d'indices ;
- date et délai depuis l'encodage ;
- confiance facultative ;
- méthode et version du système utilisés.

### 6.3 Seuils

Les seuils numériques de réussite ne sont pas figés dans cette version. Ils doivent être calibrés par famille d'exercices et par type de rappel.

Ne pas appliquer un seuil unique à une liste de mots, un palais, une séquence de cartes et un contenu conceptuel. La durée, le volume, la difficulté et la tolérance aux erreurs diffèrent.

## 7. Architecture des révisions

### 7.1 Principe

La révision est déclenchée et ajustée selon la performance observée, et non uniquement selon la date de lecture d'une leçon.

Le cycle attendu :

1. apprentissage ;
2. exercice initial ;
3. rappel différé ;
4. mesure des résultats ;
5. détermination de la prochaine échéance ;
6. nouvelle tentative ;
7. consolidation ou reprise de la compétence.

### 7.2 Données qui influencent la révision

- précision ;
- complétude ;
- ordre, si applicable ;
- autonomie et niveau d'indice ;
- délai depuis la dernière tentative ;
- historique des réussites et erreurs ;
- type de contenu et famille de méthode.

Le temps peut être suivi séparément, mais ne doit pas compenser automatiquement une restitution inexacte.

### 7.3 États de compétence proposés

| État             | Sens                                                                        | Action pédagogique                              |
| ---------------- | --------------------------------------------------------------------------- | ----------------------------------------------- |
| Non commencé     | Aucun apprentissage ou test enregistré.                                     | Proposer le prérequis ou la première leçon.     |
| En apprentissage | Le contenu a été vu, mais la preuve autonome est insuffisante.              | Proposer un exercice guidé puis autonome.       |
| À réviser        | Une tentative existe et une nouvelle récupération est due.                  | Placer dans la file de révision.                |
| Consolidation    | Rappels autonomes réussis, rétention encore à confirmer.                    | Espacer progressivement les tests.              |
| Maîtrisé         | Critères de la famille satisfaits sur plusieurs preuves, dont une différée. | Maintenir par révisions d'entretien.            |
| À reprendre      | Oubli ou erreurs récurrentes observés.                                      | Réactiver les explications et exercices ciblés. |

Ces états sont une proposition de modélisation. Leur logique exacte et les intervalles seront spécifiés et testés lors de la conception du moteur de révision.

### 7.4 Règles de conception

- Le rappel libre doit être privilégié pour vérifier la maîtrise.
- Une erreur doit être explicable et reliée à une action de correction.
- Les intervalles doivent être paramétrables dans les premières versions.
- Les révisions doivent porter sur une compétence ou un contenu identifiable.
- La révision d'une leçon et la révision d'un élément mémorisé doivent pouvoir être distinguées.
- L'historique ne doit pas être écrasé par une nouvelle tentative.

## 8. Modèle standard d'une leçon SOPHIA

Chaque leçon publiée suit ce gabarit.

### 8.1 Métadonnées

- Identifiant unique.
- Titre français.
- Nom anglais ou terminologie originale, si utile.
- Famille et niveau.
- Statut : brouillon, en révision, publié, archivé.
- Durée indicative, non contractuelle.
- Prérequis.
- Objectifs observables.
- Sources et références.

### 8.2 Corps de la leçon

1. **Problème concret** — quelle difficulté de mémorisation la méthode aide-t-elle à résoudre ?
2. **Principe** — explication claire et limitée au nécessaire.
3. **Vocabulaire** — termes français et anglais utiles.
4. **Démonstration** — exemple entièrement déroulé.
5. **Exercice guidé** — application avec assistance.
6. **Exercice autonome** — application sans modèle ni indice.
7. **Erreurs fréquentes** — ambiguïtés, confusions et causes d'échec.
8. **Critère de réussite** — résultat observable attendu.
9. **Transfert** — situation réelle où la méthode peut être utilisée.
10. **Révision** — rappel ultérieur adapté à la compétence.
11. **Sources** — références consultables et attribution des idées.

### 8.3 Exemple de leçon modèle — FND-02 : créer une association mentale

**Statut :** exemple de structure pédagogique, à tester avant publication.

**Objectif observable**  
Créer une association mentale distinctive entre deux éléments et restituer le second à partir du premier sans consulter la réponse.

**Prérequis**  
Comprendre ce qu'est une image mentale. Aucun système de conversion préalable n'est nécessaire.

**Principe**  
Une association relie deux représentations par une interaction suffisamment claire pour servir d'indice de récupération. L'apprenant doit pouvoir reconstruire mentalement la relation, pas seulement relire les deux mots.

**Démonstration**  
Éléments d'exemple : « clé » et « lune ».  
Association illustrative : une clé gigantesque tourne comme une serrure dans la surface de la lune.  
L'image combine les deux éléments dans une scène unique et dynamique.

**Exercice guidé**  
L'application présente plusieurs paires de mots. L'apprenant crée une scène pour chacune, puis vérifie si chaque élément permet de retrouver l'autre.

**Exercice autonome**  
L'application présente une nouvelle série de paires. L'apprenant encode sans exemple préconstruit, puis effectue un rappel masqué.

**Erreurs fréquentes**

- juxtaposer deux objets sans interaction ;
- produire une scène trop banale ou peu distinctive ;
- oublier un des deux éléments ;
- réutiliser des scènes presque identiques pour plusieurs paires ;
- confondre familiarité de l'image et capacité réelle de rappel.

**Critère de réussite proposé**  
Restituer correctement les deux éléments de chaque paire lors d'un rappel libre, sans indice. Le nombre de paires et le seuil chiffré sont à calibrer avec des essais.

**Révision**  
Programmer un rappel différé. Enregistrer les omissions, substitutions et confusions. Une reconnaissance correcte ne suffit pas à valider la maîtrise.

**Transfert**  
Utiliser la méthode pour retenir des termes de vocabulaire, des associations nom-définition ou des éléments de cours.

**Sources**  
Les sources de référence spécifiques à la méthode devront être sélectionnées, vérifiées et ajoutées avant publication de la leçon. Aucun ouvrage ou auteur n'est attribué ici sans vérification bibliographique.

## 9. Référentiel terminologique

La terminologie française doit être utilisée dans l'interface. Le terme anglais ou original peut être affiché entre parenthèses lors de la première occurrence ou dans une fiche de référence.

| Terme français recommandé   | Terme anglais / original   | Note                                                      |
| --------------------------- | -------------------------- | --------------------------------------------------------- |
| Méthode des loci            | Method of loci             | « Locus » au singulier, « loci » au pluriel.              |
| Palais de mémoire           | Memory palace              | Support spatial organisé en zones et loci.                |
| Lieu / emplacement mnésique | Locus                      | Emplacement stable dans un parcours.                      |
| Itinéraire / parcours       | Route                      | Séquence ordonnée de loci.                                |
| Méthode des liens           | Link Method                | Association séquentielle.                                 |
| Système à crochets          | Peg System                 | Repères fixes associés à des éléments.                    |
| Système nombre-rime         | Number-Rhyme               | Crochets fondés sur des rimes.                            |
| Système nombre-forme        | Number-Shape               | Crochets fondés sur des ressemblances visuelles.          |
| Système majeur              | Major System               | Système de conversion phonétique des nombres.             |
| Système Dominic             | Dominic System             | Système de conversion associé à des personnes et actions. |
| Personne–Action–Objet       | Person–Action–Object (PAO) | Trois catégories distinctes d'encodage.                   |
| Rappel actif                | Active recall              | Tentative de récupération sans simple relecture.          |
| Répétition espacée          | Spaced repetition          | Révisions réparties dans le temps.                        |
| Rappel libre                | Free recall                | Restitution sans indice.                                  |
| Rappel indicé               | Cued recall                | Restitution à partir d'un indice.                         |
| Reconnaissance              | Recognition                | Identification parmi des options ou stimuli.              |

Les traductions peuvent être ajustées si une terminologie française plus précise est retenue. Toute modification devra être cohérente dans les leçons, l'interface et les données.

## 10. Sources et politique éditoriale

La feuille de route exige une source pour chaque leçon. La présente architecture ne remplace pas la recherche bibliographique.

Pour chaque leçon :

- identifier les sources primaires ou ouvrages de référence pertinents ;
- vérifier l'exactitude des règles décrites ;
- distinguer méthode historique, variante, système moderne et format compétitif ;
- indiquer les limites et divergences lorsqu'elles existent ;
- ne pas attribuer une technique à une personne sans preuve ;
- distinguer les principes pédagogiques généraux des règles propres à un système ;
- conserver les références et la date de vérification.

Les anecdotes historiques restent secondaires. Les exercices et critères de maîtrise doivent être évaluables indépendamment du récit historique.

## 11. Règles de conception pédagogique

1. Une leçon correspond à un objectif principal vérifiable.
2. Chaque exercice mesure explicitement une compétence.
3. L'apprenant sait s'il est en reconnaissance, rappel indicé ou rappel libre.
4. La restitution est évaluée séparément de la vitesse.
5. Les règles d'un système sont explicites, versionnées et cohérentes.
6. Les variantes ne sont jamais fusionnées sans avertissement.
7. Les exemples ne doivent pas être confondus avec des réponses universelles.
8. La progression favorise d'abord la fiabilité, puis la vitesse et le volume.
9. L'application réelle est une compétence de transfert, pas un simple catalogue de contenus.
10. Une compétence est validée par une preuve, et non par la seule consultation d'une page.

## 12. Livrables pédagogiques et critères de sortie de phase

### Livrables de la Phase 4

- [x] Taxonomie initiale des familles et techniques.
- [x] Progression pédagogique par niveaux proposée.
- [x] Matrice initiale leçons / objectifs / prérequis / exercices / maîtrise.
- [x] Dimensions d'évaluation.
- [x] Architecture de révision proposée.
- [x] Gabarit standard de leçon.
- [x] Exemple de leçon modèle.
- [x] Référentiel terminologique initial.
- [ ] Vérification bibliographique détaillée des leçons prioritaires.
- [ ] Essai utilisateur de la leçon modèle.
- [ ] Validation explicite de l'ordre des premiers modules et de la leçon modèle par l'utilisateur.

### Jalon de validation

Conformément à la feuille de route maître v1.0, la Phase 4 peut être clôturée lorsque :

1. l'ordre des premiers modules est validé ;
2. une leçon modèle est examinée et jugée suffisamment claire et testable ;
3. la matrice pédagogique est approuvée.

La rédaction de toute la bibliothèque de cours n'est pas requise pour clôturer cette phase.

## 13. Décisions restant ouvertes

Les points suivants ne sont pas considérés comme décidés par ce document :

- seuils numériques de maîtrise par famille ;
- durée et volume exacts des exercices ;
- algorithme et intervalles du moteur de révision ;
- référentiel français final du Major System et ses variantes ;
- contenu exact du premier parcours publié ;
- sélection bibliographique détaillée et droits d'utilisation des contenus ;
- validation utilisateur de la leçon modèle ;
- ordre définitif des modules initiaux.

## 14. Prochaine étape

**Toujours en Phase 4 — Architecture pédagogique.**

Prochain travail : examiner et ajuster l'ordre des premiers modules, puis valider la leçon modèle FND-02. Les points ouverts doivent être résolus ou explicitement reportés.

La Phase 5 — Architecture technique et dépôt — ne doit pas commencer avant la validation explicite du jalon pédagogique.

---

**Référence de fond :** _Feuille de route maître — Application d'art de la mémoire_, version 1.0, 3 décembre 2026, notamment le référentiel pédagogique (section 4), la définition du MVP (section 5), les phases 4 et 5, et les critères de maîtrise et de révision.

**Fin du document.**
