# Guide de conception du studio

PlanningGPT est un outil de composition statique et utilisable hors ligne, pas un site vitrine. Priorité au planning, aux données conservées, aux actions lisibles et aux contrôles accessibles au clavier. Garder les quatre onglets et des vignettes compactes, sans recherche ni filtres supplémentaires.

## Références demandées

- [Emil Kowalski — Design Engineering](https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng) : retours de pression immédiats, transitions courtes et utiles, respect du mouvement réduit.
- [Jakub Krehel — Make interfaces feel better](https://github.com/jakubkrehel/make-interfaces-feel-better) : hiérarchie typographique, rayons cohérents, cibles cliquables et transitions limitées à des propriétés explicites.
- [Vercel — Web Design Guidelines](https://github.com/vercel-labs/agent-skills/tree/main/skills/web-design-guidelines) : focus visible, libellés persistants, contrôles natifs et gestion des textes longs.
- [Taste Skill](https://github.com/Leonxlnx/taste-skill) : cohérence d’ensemble et soin des alignements. Ses recettes de pages commerciales et de héros plein écran ne sont pas adaptées au studio.
- [UI Design Handbook](https://github.com/Spikesix/32-ui-design-styles) : distinction entre identité graphique d’un modèle et interface de travail ; une grille et des espacements cohérents guident cette implémentation, sans prétendre reproduire un profil complet du manuel.
- [Diagram Design](https://github.com/cathrynlavery/diagram-design) : examiné ; aucun diagramme nécessaire pour cette modification, donc aucune génération de diagramme.

## Application à la V2.4.0

Interface : surfaces neutres, accent de marque réservé aux actions et sélections, labels lisibles, groupes secondaires repliables. Ne pas appliquer ces règles aux polices et géométries des anciens modèles.

K-pop / J-pop : photocards à coins doux, rose framboise, bleu ciel, accents argentés, disque et étoiles vectoriels originaux. Aucun artiste ni logo officiel. Chaque carte conserve ses données, image personnelle, alignements et calques. Le décor n’est pas animé pour conserver la fidélité du PNG.

Les guides ont été consultés à la demande de l’utilisateur. Ils ne sont pas installés globalement et aucun de leurs scripts n’est exécuté dans le site.

## Parcours du studio — V2.5.0

Afficher en permanence l’étape active et son objectif dans la colonne de gauche. Les quatre onglets forment un parcours libre : aucun passage obligatoire ni validation artificielle. Les boutons Précédent/Suivant accompagnent la progression et le dernier réutilise l’export PNG existant. L’étape active reste mémorisée après actualisation. Au-dessus du canvas, afficher le modèle actif ; l’aperçu et l’inspecteur gardent chacun leur rôle.

Le modèle Rituel d’acier est retiré. Garder uniquement sa migration de sauvegarde ; ne pas réintroduire son graphisme. Les ressources préfixées `A-supprimer-` ne sont pas utilisées par l’application et restent récupérables.

## Violon sobre — V2.6.1

Identifiant interne `virtuoso`, distinct de l’ancien `violin2` retiré. Direction : programme de récital professionnel, charbon, ivoire et champagne ; grand portrait d’instrument, typographie serif, sept lignes de programme avec titres et horaires alignés. Conserver le premier modèle `violin`.

La référence complète est conservée dans `assets/violinist-score-complete.png`. La transcription `assets/violinist-score.json` contient les 28 mesures dans l’ordre : silences, hauteurs, durées, points, liaisons, septolet 7:4 et mordant de la mesure 22. Le script de préparation `scripts/engrave-recital.cjs` grave sept SVG autonomes avec VexFlow 4.2.5, dont les symboles sont de vrais tracés vectoriels. Le site ne charge aucune bibliothèque musicale ni police distante. Préparation uniquement : Node, VexFlow 4.2.5 et jsdom 26 ; `SCORE_MODULE_ROOT` peut viser un dossier node_modules externe. Les anciens scripts de conversion de capture sont préfixés `A-supprimer-`.

Chaque ligne réserve une colonne de 240 px aux jours, horaires, titres et notes ; la partition commence à 260 px, sans chevauchement. Le programme utilise toute la largeur en carré, avec un violon discret dans l’en-tête, et une colonne élargie en 16:9.

## Outils de composition — V2.7.0

Garder l’interface sobre : menu Projet replié, favoris directement sur les vignettes, commandes de groupe uniquement en sélection multiple. Les dates servent aux sauvegardes et au message Discord sans réécrire les textes du planning. Les repères et cadres de sélection sont des éléments d’édition, exclus de l’export. Les sauvegardes incluent les images personnelles en données embarquées et utilisent un schéma versionné ; aucun service distant n’intervient.
