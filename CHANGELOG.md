# Historique des versions

## 2.6.8 — Gravure musicale

- remplace la vectorisation de capture par une gravure des notes, silences, liaisons et ornements ;
- conserve les 28 mesures et le septolet de la référence dans un fichier de transcription vérifiable ;
- produit sept SVG autonomes avec des symboles musicaux réguliers, sans dépendance supplémentaire dans le navigateur.

## 2.6.7 — Contours musicaux lissés

- remplace les marches de pixels des contours par des courbes vectorielles locales ;
- conserve les segments droits des portées, les trous des notes et la mise en page.

## 2.6.6 — Composition de récital lisible

- sépare les informations du stream et les partitions en deux zones sans chevauchement ;
- donne au programme toute la largeur en carré, avec le violon dans l’en-tête ;
- élargit la colonne programme en 16:9 et retire les marges blanches inutiles des SVG sans changer la musique.

## 2.6.5 — Colonne des jours préservée

- replace les partitions complètes à droite des jours et horaires dans les deux formats ;
- conserve le chevauchement autorisé derrière les titres du programme.

## 2.6.4 — Priorité à la lisibilité des partitions

- étend chaque portée complète sur toute la carte, derrière les textes ;
- élargit les cartes carrées pour agrandir les notes sans supprimer de mesures ;
- conserve les positions personnalisées lors de la migration des cartes standard.

## 2.6.3 — Partition complète et lisible

- intègre les sept portées et les 28 mesures de la nouvelle référence dans leur ordre ;
- vectorise les tracés de la capture pour conserver une partition nette à l’export ;
- réserve une bande aux partitions et agrandit les cartes carrées sans écraser les positions personnalisées.

## 2.6.2 — La partition de référence, dans l’ordre

- reprend directement les 16 mesures de la capture fournie, sans redessiner les notes ;
- répartit les mesures 9 à 24 du lundi au dimanche, dans l’ordre exact de lecture (2, 2, 2, 2, 3, 3 et 2 mesures) ;
- place « Jour star » sur le bord supérieur gauche de sa ligne, hors des notes ;
- marque l’ancien motif répétitif « A-supprimer-violinist-score.svg ».

## 2.6.1 — Violon sobre et nouveaux emojis

- renomme « Violoniste 2 » en « Violon sobre » dans la bibliothèque et le sélecteur rapide, sans modifier les plannings sauvegardés ;
- ajoute cinq emojis absents de la liste : 🎹, 🎸, 🎨, 📚 et 🦊, soit 44 au total.

## 2.6.0 — Violoniste 2

- ajoute une composition de récital originale : photographie générée d’un violon de concert, palette charbon/champagne et typographie éditoriale ;
- répartit les sept journées en programme vertical, avec une mise en page dédiée en 16:9 et carré ;
- conserve les données, images de jour, réglages et calques modifiables, ainsi que le premier modèle Partition de violon ;
- garde l’ancienne migration de « Violon v2 » distincte du nouveau modèle.
- utilise des portées et notes de musique comme grille du programme, avec un titre calligraphique et des rendez-vous en italique ;
- ajoute une famille calligraphique locale dans les réglages de typographie, sans chargement de police distant.

## 2.5.1 — En-têtes d’étape compacts

- retire les quatre sous-textes des étapes et leur code associé ;
- réduit l’espacement des en-têtes pour laisser davantage de place aux contrôles.

## 2.5.0 — Un studio mieux guidé

- retire « Rituel d’acier » de la bibliothèque et du moteur graphique ;
- convertit les anciens plannings de ce modèle vers Cloud gaming, en conservant les journées, leurs images et les calques personnels ;
- ajoute un parcours libre en quatre étapes, les boutons Précédent/Suivant et un accès à l’export en fin de parcours ;
- affiche clairement l’étape active et le nom du modèle au-dessus du planning ;
- affine les surfaces du studio, la navigation et l’état vide de l’inspecteur ;
- retire les styles du modèle supprimé et les anciens styles de recherche et de filtres inutilisés ;
- marque avec « A-supprimer- » six anciennes images de portail, le dossier de stickers vide et l’ancien dossier de métadonnées node_modules.

## 2.4.0 — Pop stage et studio simplifié

- ajoute K-pop / J-pop, un modèle original inspiré des photocards et des pochettes d’albums, disponible en 16:9 et carré ;
- harmonise les contrôles du studio, les contrastes, les tailles de texte et les états clavier ;
- replie les réglages de position, de composition et d’opacité dans l’inspecteur ;
- rend les options d’image et de transparence directement accessibles dans Design ;
- conserve les vignettes compactes, les quatre onglets, les modèles et les fonctionnalités existantes ;
- applique les recommandations adaptées des guides fournis, avec respect du mouvement réduit et sans dépendance réseau.

## 2.3.2 — Réinitialisation toujours accessible

- ajoute un bouton compact « Reset » à droite de l’aide dans la barre supérieure ;
- réutilise la même confirmation et la même fonction de réinitialisation que le bouton du panneau Contenu ;
- conserve ce raccourci dans la barre supérieure sur les petits écrans.

## 2.3.1 — Disciplines Esport modifiables

- transforme MOBA et BATTLE ROYAL en véritables calques texte sélectionnables et modifiables ;
- ajoute les calques FPS, MMORPG, VERSUS, RACING et DANCE sous les cinq autres cartes ;
- retire le libellé CAR BALL du décor vectoriel et reconstruit automatiquement les projets Esport enregistrés en V2.3.0.

## 2.3.0 — Esport arena et bibliothèque simplifiée

- ajoute le modèle original « Esport arena », inspiré des grandes disciplines compétitives sans reprendre leurs logos ;
- rend la bibliothèque plus rapide à parcourir grâce à des vignettes plus compactes, sans ajouter de recherche ni de filtres ;
- conserve l’onglet actif après actualisation de la page ;
- enrichit Duo astral avec une carte des constellations vectorielle en arrière-plan.

## 2.2.5 — Reliquaire restauré

- corrige l’encodage UTF-8 des décorations SVG intégrées ;
- restaure l’affichage du calque « Reliquaire du rituel » à la place de l’icône d’image cassée ;
- reconstruit automatiquement les projets Rituel d’acier enregistrés avec le calque défectueux.

## 2.2.4 — Cartes du Rituel restaurées

- restaure les panneaux découpés sobres de la précédente version de Rituel d’acier ;
- retire les ornements qui réduisaient inutilement la place disponible dans chaque carte ;
- garantit l’affichage complet du nom des jours, sans ellipse comme « LUN… ».

## 2.2.3 — Reliques du Rituel d’acier

- remplace le sigil abstrait par un reliquaire original réunissant grimoire obscur, crâne, dagues croisées et chaînes ;
- transforme les cartes de jour en pages noires rituelles plus lisibles, ponctuées d’une dague, d’une chaîne et d’un sceau crânien ;
- conserve les images de jour, les réglages de texte et l’export PNG sans ressource distante.

## 2.2.2 — Rituel d’acier

- ajoute un thème original hardcore, métal et gothique inspiré des affiches de concert underground, sans cathédrale ni cadres gothiques lourds ;
- adapte sa composition aux formats 16:9 et carré, aux images de jour, aux textes détachés, au mode Random et à l’export PNG ;
- conserve une lisibilité élevée malgré une direction visuelle sombre et agressive.

## 2.2.1 — Carnet des saisons

- ajoute le modèle original « Carnet des saisons » : sept cartes organiques, cycle annuel coloré et ornements vectoriels évoquant printemps, été, automne et hiver, sans portrait intégré ;
- conserve la personnalisation complète des cartes, des images, des textes et du fond dans les formats 16:9 et carré.

## 2.2.0 — Random verrouillable et diagnostic export

- ajoute cinq verrous au générateur Random : disposition, cartes, couleurs, effets et typographie ;
- conserve les trois derniers tirages et permet de les restaurer ;
- transforme le statut d’export en diagnostic détaillé et sélectionnable ;
- détecte les débordements, textes coupés ou trop petits, contrastes faibles, images absentes, QR invalide et fortes superpositions personnalisées ;
- extrait les moteurs Random et diagnostic dans deux modules autonomes couverts par des tests comportementaux.

## 2.1.39 — Random compact

- place le générateur Random dans un petit bouton à droite du titre « Modèles » ;
- retire la grande carte descriptive pour rendre toute la place à la liste ;
- conserve le mélange aléatoire, son animation et son annulation.

## 2.1.38 — Générateur Random

- remplace les indications « Choisis une ambiance » et « Modèle actuel » par un bouton Random unique ;
- combine à chaque tirage une disposition, un style de cartes, une palette, un modificateur et une typographie issus des modèles existants ;
- conserve les contenus, images, jours visibles et calques personnalisés du planning ;
- enregistre chaque tirage en une seule étape annulable.

## 2.1.37 — Textes complets dans Grille pop et Agenda

- conserve le nom du jour en couleur sombre dans le badge blanc de Grille pop lorsqu’une image est ajoutée à la carte ;
- agrandit automatiquement un badge de jour déplacé devenu trop étroit, sans jamais le laisser sortir de sa carte ;
- élargit la zone du titre d’Agenda éditorial pour afficher « Planning de la semaine » sur une seule ligne ;
- adapte aussi la hauteur et l’espacement du titre au format carré.

## 2.1.36 — Image recentrée dans le portail

- limite l’image d’Aventure 2 à l’ouverture centrale du portail, y compris lorsqu’une carte est fortement agrandie ;
- réduit la zone de fondu de l’image à la seule jointure intérieure pour ne plus la voir sous toute l’aura ;
- conserve l’anneau vaporeux au-dessus de l’image afin de masquer proprement sa découpe.

## 2.1.35 — Jointure magique compacte

- remplace la couronne filamenteuse d’Aventure 2 par une double couche de brume bleue compacte inspirée des références fournies ;
- fait passer l’image sous l’anneau afin que celui-ci masque réellement sa découpe et forme une jointure continue ;
- supprime les rayons, éclairs et filaments qui dépassaient autour des cartes ;
- affine le contour principal sans perdre sa fonction de jointure, puis transforme les anneaux secondaires en voiles plus fins qui disparaissent progressivement vers l’extérieur ;
- retire le cadre autour du nom du jour dans les portails.

## 2.1.34 — Aura alignée sur l’image

- recentre et réduit la couronne magique afin que ses filaments principaux chevauchent exactement la découpe de l’image ;
- transforme l’aura en véritable jointure visuelle au lieu d’un anneau placé autour de l’illustration ;
- conserve ce chevauchement sur les portails circulaires et les grandes cartes elliptiques.

## 2.1.33 — Jonction magique des portails

- remplace la couronne brumeuse par un nouvel anneau transparent inspiré de la référence fournie ;
- conserve l’image nette jusqu’au bord et masque uniquement sa jonction sous les filaments magiques ;
- retire le masque diffus qui assombrissait et délavavait une large partie de l’illustration.

## 2.1.32 — Fusion douce des portails

- retire entièrement le liseré artificiel autour des images d’Aventure 2 ;
- fond progressivement l’image sous la couronne magique grâce à un masque elliptique doux ;
- conserve cette fusion sans démarcation lorsque les portails sont étirés.

## 2.1.31 — Ouverture délimitée des portails

- ajoute un fin liseré cyan continu sur la découpe exacte de l'image ;
- renforce légèrement la matière de l'aura sans retrouver l'ancien halo électrique massif ;
- conserve la délimitation sur les portails circulaires comme sur les ellipses redimensionnées.

## 2.1.30 — Bordure des portails Aventure 2

- replace le disque intérieur sous la couronne magique pour qu'il ne dépasse jamais de l'aura ;
- conserve cet emboîtement lorsque les cartes sont agrandies ou étirées ;
- ravive légèrement le cyan sans réintroduire un halo agressif.

## 2.1.29 — Portails vaporeux Aventure 2

- affine fortement la couronne magique avec une brume peu opaque et sans effet de corde ;
- réduit la luminosité et la saturation pour retrouver un rendu fluide et vaporeux ;
- agrandit l'image intérieure jusqu'au bord du sort, sans espace vide visible.

## 2.1.28 — Portails magiques Aventure 2

- remplace l'épais anneau électrique par de fins filaments magiques tressés ;
- agrandit l'ouverture transparente afin de mieux préserver l'image et les textes du jour ;
- conserve une lueur cyan maîtrisée, ponctuée de discrètes touches violettes.

## 2.1.27 — Fonds personnalisés et transparence Aventure

- affiche désormais l’image de fond personnalisée à la place du décor plein écran sur Aventure et Aventure 2 ;
- rend réellement transparent l’arrière-plan de ces deux modèles dans l’aperçu et le PNG ;
- élargit et sécurise la fenêtre de recadrage pour empêcher l’aperçu de chevaucher ses réglages.

## 2.1.26 — Édition directe du contenu des cartes

- ajoute une sélection secondaire rose pour le jour, l'horaire, la catégorie et la note d'une carte sélectionnée ;
- déplace chaque texte directement dans sa carte sans créer de calque séparé ;
- contraint le glisser-déposer et les flèches du clavier aux limites exactes de la carte ;
- conserve les positions personnalisées dans le projet et dans l'export PNG.

## 2.1.25 — Réglages cohérents sur tous les modèles

- fait primer les positions horizontale et verticale choisies par l'utilisateur sur les styles propres aux modèles ;
- rend les cinq effets de texte réellement applicables aux cartes comme aux textes séparés ;
- fiabilise les compositions Classique, Affiche illustrée, Jour en vedette et Image seule sur les modèles très stylisés ;
- place les positions horizontale et verticale côte à côte dans l'inspecteur.

## 2.1.24 — Textes séparés fidèles et repositionnables

- conserve exactement la boîte visuelle de chaque texte lors de sa séparation, sans décalage ajouté ;
- restaure l'alignement horizontal gauche/centre/droite et la position verticale haut/centre/bas pour les calques texte ;
- applique ces réglages à l'aperçu comme à l'export PNG.

## 2.1.23 — Ouverture de portail sans interstice

- étend l'image intérieure sous le bord électrique pour supprimer tout interstice avec l'anneau ;
- descend le cartouche du jour dans l'ouverture afin qu'il ne chevauche plus les éclairs ;
- conserve ces proportions lors du redimensionnement circulaire ou ovale.

## 2.1.22 — Contenu sécurisé dans les portails

- remplace l'anneau électrique par une version nettoyée, sans brume périphérique qui se déforme à l'agrandissement ;
- maintient l'image du jeu dans l'ouverture intérieure du portail ;
- positionne le jour, l'heure, le titre et la note avec des marges proportionnelles adaptées aux portails redimensionnés.

## 2.1.21 — Anneau électrique sans halo doublé

- retire l'ancien halo circulaire derrière les portails du modèle Aventure 2 ;
- conserve uniquement l'anneau électrique détouré et sa légère lueur propre ;
- applique le même rendu dans l'éditeur et dans l'export PNG.

## 2.1.20 — Portails électriques et jours contenus

- Remplacement des anneaux réguliers d’Aventure 2 par une couronne électrique organique locale, composée de filaments, d’arcs et d’un halo bleu irrégulier.
- Recentrage automatique du nom du jour dans la zone intérieure du portail, y compris lorsque sa carte est fortement agrandie ou étirée.
- Conservation de l’image du jeu, des textes, du halo et de la transparence lors du redimensionnement et de l’export PNG.

## 2.1.19 — Aventure 2 : sept portails

- Ajout du modèle « Aventure 2 » sans modifier ni remplacer le modèle « Aventure » original.
- Conservation de la forêt enchantée dans un nouveau décor local débarrassé du grand portail central.
- Répartition des sept jours en sept portails de même importance, sur deux rangées équilibrées en 16:9 comme au format carré.
- Affichage de l’image du jeu à l’intérieur de chaque portail, avec jour, horaire, titre et note superposés de façon lisible.
- Reproduction d’un halo électrique bleu en plusieurs anneaux, conservé lors du déplacement, du redimensionnement et de l’export PNG.

## 2.1.18 — Images contenues dans Aventure

- Correction du mode « Remplir automatiquement » dans le modèle Aventure : les quatre coins de l’image sont désormais écrêtés selon l’arrondi de la carte.
- Conservation des halos et des ombres extérieurs du cadre, dans l’aperçu comme dans le PNG exporté.

## 2.1.17 — Aventure interdimensionnelle

- Refonte complète du modèle « Aventure » autour d’un portail de transport entre une forêt ancienne et un monde montagneux.
- Ajout d’un décor original local : anneau électrique bleu, éclairs latéraux, lumière volumétrique et destination visible au travers du portail.
- Nouvelle composition qui laisse le portail respirer et regroupe les sept destinations dans une barre de cartes en bas du format 16:9.
- Adaptation dédiée au format carré, avec deux rangées compactes sous le portail.
- Nouveau style de cartes façon interface de voyage dimensionnel, avec verre sombre, liserés cyan et halos lumineux.
- Migration automatique des projets « Aventure » existants vers cette nouvelle composition, sans supprimer les calques personnels.
- Navigation principale recalée dans le panneau latéral : les quatre étapes restent lisibles et ne chevauchent plus l’en-tête du planning dans une fenêtre étroite.

## 2.1.16 — Transparence rapide dans Tous les calques

- Ajout d’un raccourci « Fond transparent » directement dans le menu « Tous les calques ».
- Synchronisation immédiate avec le réglage équivalent du menu Design : les deux commandes pilotent le même fond.
- Conservation du damier dans l’aperçu et de la vraie transparence alpha dans le PNG exporté pour faciliter les montages.

## 2.1.15 — Interface guidée, Aventure et Cozy

- Navigation rendue plus logique avec quatre étapes numérotées : Contenu, Modèles, Design et Éléments.
- Ajout d’un indicateur du modèle actif et d’un état de sélection visible directement dans la galerie.
- Renommage de « Duel néon » en « Duo Néon » dans toute l’interface.
- Ajout du modèle « Aventure » : horizon montagneux, rose des vents, palette forêt et or, cartes de quête et ambiance d’exploration épique.
- Refonte de « Cozy desk » avec une lumière de soirée plus chaude, des guirlandes, des cartes papier, une palette crème et terracotta et des décorations plus chaleureuses.
- Adaptation des deux ambiances aux formats 16:9 et carré, aux textes séparés et à l’export PNG.
- Migration automatique des projets Cozy existants vers la nouvelle composition sans supprimer les calques personnels.

## 2.1.14 — Refonte complète de Duel néon

- Nouvelle composition inspirée d’une arène versus : fond noir texturé, séparation centrale et éclairages bleus et rouges.
- Grands noms de jours lumineux, horaires dominants, images verticales arrondies et catégories placées au pied de chaque affiche.
- Ajout de cadres hexagonaux et d’un sol quadrillé lumineux pour renforcer la profondeur de la scène.
- Adaptation dédiée aux formats 16:9 et carré, aux images de jours, aux textes séparés et à l’export PNG.
- Migration automatique des anciens projets « Duel néon » vers la nouvelle structure, sans supprimer les contenus ni les images des jours.

## 2.1.13 — Correction de la sélection des calques

- Correction de la désélection immédiate qui pouvait survenir après avoir cliqué sur un calque du planning.
- Le calque sélectionné reste maintenant visible dans le canvas et dans « Calque actif ».
- Suppression du double rendu provoqué par le même clic, afin de retrouver une interaction fluide.

## 2.1.12 — Désélection naturelle des calques

- Un clic dans la zone vide autour du planning désélectionne maintenant le calque actif.
- Le cadre de sélection et ses réglages disparaissent immédiatement, sans devoir repasser par le menu « Calque actif ».
- Les clics sur le planning et dans l’inspecteur conservent leur comportement habituel.

## 2.1.11 — Organisation du modèle Affiche

- Déplacement du modèle « Affiche » à la fin des listes de modèles, dans les modes rapide et détaillé.
- Déplacement des réglages « Contenu de l’affiche » dans l’inspecteur « Personnaliser », juste avant « Tous les calques ».
- Le menu de contenu de l’affiche est désormais replié par défaut et n’apparaît que lorsque le modèle « Affiche » est actif.

## 2.1.10 — Éditeur d’affiche événementielle

- Transformation du modèle « Affiche » en véritable composition éditable plutôt qu’en simple habillage automatique.
- Ajout de champs dédiés pour l’accroche, le mot vedette, le bandeau plateforme, le titre du programme, trois créneaux détaillés, une annonce bonus et le message de fin.
- Chaque partie de l’affiche est également un calque indépendant : déplacement, redimensionnement, typographie, couleur, effet et opacité restent personnalisables dans l’inspecteur.
- Nouvelle mise en page événementielle adaptée séparément aux formats 16:9 et carré, compatible avec les images de fond et l’export PNG local.

## 2.1.9 — Modèle Affiche

- Ajout du modèle « Affiche » pour créer une composition événementielle centrée sur une seule journée.
- Changement immédiat de la journée mise en avant en cliquant sur un autre jour, sans supprimer les contenus masqués.
- Nouvelle direction visuelle chaleureuse : grande carte illustrée, date et heure fortes, zone programme multiligne, bandeaux et décorations de live.
- Compatibilité avec le planning rapide, les images de jour, les textes séparés et l’export PNG local.

## 2.1.8 — Couleurs du fond dans Design

- Déplacement du réglage « Couleurs du fond » de l’onglet Modèles vers l’onglet Design.
- Organisation du panneau Design dans l’ordre : personnalisation du modèle, couleurs du fond, puis arrière-plan du planning.
- Conservation du menu replié par défaut et de toutes les couleurs déjà enregistrées.

## 2.1.7 — Modèles prioritaires

- Affichage immédiat de la grille des modèles à l’ouverture de l’onglet Modèles.
- Déplacement du réglage « Couleurs du fond » sous les modèles dans un menu réduit par défaut.
- Conservation d’un aperçu des couleurs dans l’en-tête du menu pour identifier le fond actif sans l’ouvrir.

## 2.1.6 — Titre commun aux deux modes

- Déplacement de « Titre principal » et « Sous-titre » avant le choix Rapide/Détaillé.
- Les deux informations restent ainsi visibles et modifiables dans les deux modes de saisie.
- Conservation de la mise à jour immédiate du planning, de la sauvegarde locale et de l’export PNG.

## 2.1.5 — Titres du planning rapide visibles

- Correction des modèles utilisant la disposition « affiche », notamment Twitch Live : le titre saisi après la catégorie est désormais visible sur la carte.
- Réorganisation du bas des cartes pour afficher séparément le jour, la catégorie et le titre sans chevauchement.
- Les titres longs restent sur une ligne avec une coupure propre afin de préserver la lisibilité du planning et du PNG.

## 2.1.4 — Couleurs de fond personnalisables

- Ajout dans l’onglet Modèles d’un sélecteur permettant de choisir entre un fond uni et un dégradé.
- Sélection directe des couleurs avec affichage de leur valeur hexadécimale et aperçu instantané.
- Réglage de l’orientation du dégradé de 0 à 360 degrés et restauration rapide des couleurs du modèle.
- Conservation des couleurs personnalisées dans le projet et dans l’export PNG.
- Retrait du modèle Violon v2 ; les anciens projets qui l’utilisaient sont automatiquement convertis vers Partition de violon.

## 2.1.3 — Alignement des mentions musicales de Violon v2

- Placement de « I. Allegro luminoso » juste au-dessus de la portée bleue.
- Placement de « II. Andante notturno » juste au-dessus de la portée rose.
- Décalage vertical distinct de « Intermezzo » pour clarifier la hiérarchie de la seconde portée.
- Placement de « Concerto pour sept jours · Opus II » entièrement sous la double ligne inférieure.

## 2.1.2 — Corrections visuelles de Violon v2

- Suppression de la barre diagonale qui traversait le filigrane du violon.
- Repositionnement des intitulés des deux mouvements pour éviter leur superposition avec les clefs et les notes.
- Déplacement et réduction du pied de page afin qu’il reste entièrement sous les cartes.
- Migration automatique des projets Violon v2 déjà enregistrés vers cette disposition corrigée.

## 2.1.1 — Choix du modèle rapide et Violon v2 recomposé

- Ajout du choix de modèle directement dans le mode Planning rapide, avec miniature et aperçu immédiat avant la création de la semaine.
- Recomposition complète de Violon v2 à partir de la logique musicale de Partition de violon : deux mouvements, deux portées, mesures numérotées, barres de mesure, notes, clefs de sol et intermezzo.
- Conservation de la palette bleu nuit, bordeaux et or, désormais associée à des cartes claires inspirées de feuilles de partition pour améliorer la lisibilité.
- Migration automatique des projets utilisant l’ancienne composition Violon v2, sans modifier le modèle Partition de violon original.

## 2.1.0 — Planning rapide et Violon v2

- Ajout d’un mode « Rapide » dans le panneau Planning : une ligne par stream au format `Catégorie - Titre - Jour - Heure`, avec consigne et exemple visibles en permanence.
- Analyse instantanée de la saisie, messages d’erreur précis, compteur de streams et de repos, puis génération du planning en un clic dans le modèle actif.
- Les jours absents de la saisie rapide sont masqués sans effacer leurs anciennes données ; le résultat reste entièrement modifiable dans le mode détaillé.
- Les images ajoutées à un jour sont mémorisées localement pour sa catégorie et réutilisées automatiquement lors des prochaines générations, sans connexion Twitch ni dépendance distante.
- Nouveau modèle indépendant « Violon v2 » : scène nocturne bleu et bordeaux, cadres dorés, cartes façon programme de concert, portées lumineuses et filigrane de violon.
- Le modèle historique « Partition de violon » est conservé sans remplacement ni modification de son identité.

## 2.0.7 — Lisibilité pop et fidélité des textes séparés

- « Grille pop » utilise une typographie plus nette dans les cartes ; les ombres épaisses, le contour des horaires et les traits qui traversaient les textes sont supprimés, y compris sur les plannings déjà enregistrés.
- Lorsqu’un texte de jour est séparé, son fond, ses bordures, arrondis, espacements, ombres et autres attributs visuels sont copiés depuis la carte puis conservés dans le projet et le PNG.
- Les anciens calques déjà séparés retrouvent les principaux accents visuels de « RPG », « Colonnes gaming », « Grille pop », « Twitch Live », « Duel néon », « Duo astral » et « Partition de violon ».

## 2.0.6 — Partition de violon mieux espacée

- La seconde portée, sa clé, ses notes et son intitulé « II. ANDANTE » sont abaissés pour ne plus empiéter sur la première rangée.
- Les cartes Vendredi, Samedi et Dimanche suivent ce décalage ; en 16:9, leur hauteur est légèrement réduite pour garder le bas de page lisible.
- Les projets « Partition de violon » déjà enregistrés migrent uniquement leurs calques intégrés restés à leurs positions d’origine ; les déplacements personnels et les verrouillages manuels sont préservés.

## 2.0.5 — Emojis fantasy accessibles dans Éléments

- L’épée et les cœurs vert et rouge sont disponibles côte à côte en tête de la bibliothèque « Éléments ».
- La bibliothèque passe de 37 à 39 emojis ; l’épée déjà présente a été déplacée pour être plus facile à trouver, sans créer de doublon.

## 2.0.4 — RPG et textes de duo indépendants

- « Arcade night » est remplacé par « RPG », inspiré de Zelda : palette forêt et or, cartes de journal de quête, emblème triangulaire, épée, cœurs et composition en deux rangées.
- Les textes séparés des cartes « Duel néon » et « Duo astral » conservent leurs plaques, halos et accents visuels après « Séparer les textes de ce jour ».
- La clé interne du modèle remplacé reste compatible avec les projets enregistrés ; la nouvelle composition apparaît lors de la sélection du modèle.

## 2.0.3 — Grille pop et Colonnes gaming nouvelle génération

- Refonte complète du modèle « Grille pop » autour d’une direction pop-culture et gaming beaucoup plus spectaculaire.
- Nouvelle palette électrique mêlant violet profond, bleu arcade, cyan, rose, jaune, vert et orange.
- Nouvelle composition en deux rangées de quatre puis trois cartes, adaptée séparément aux formats 16:9 et carré.
- Cartes façon cases de comic avec rotations légères, bordures blanches, ombres franches, trames halftone et badges arrondis.
- Titre transformé en véritable logo d’affiche avec capitales, contraste jaune, ombre dure et sous-titre cyan.
- Ajout de rails néon, pixels colorés, pastilles, barres inclinées et slogans « POP! PLAY! REPEAT! » et « PRESS START ».
- Ajout d’ornements gaming et pop avec manette, alien pixelisé et éclair.
- Nouvel aperçu de modèle cohérent avec cette identité visuelle.
- Ajout de l’alien de Space Invaders à la bibliothèque des emojis disponibles.
- Refonte de « Colonnes gaming » en écran de sélection de joueurs coloré, avec sept cartes-univers, accents individuels, halos, badges, reliefs arcade et hauteurs rythmées.
- Nouveau titre « PLAYER SELECT », signature « 7 JOURS • 7 UNIVERS • 1 AVENTURE » et décorations manette, trophée, alien et traînées colorées.

## 2.0.2 — Refonte complète de PlanningGPT

PlanningGPT 2.0.2 transforme l’ancien générateur de planning en un studio créatif local à calques. Cette entrée regroupe la refonte et toutes les améliorations intégrées depuis son lancement. L’historique des versions antérieures à la V2 a été retiré.

### Nouveau studio créatif

- Nouvelle interface organisée autour de trois zones : outils à gauche, canvas central et inspecteur contextuel à droite.
- Quatre panneaux spécialisés : « Planning », « Modèles », « Design » et « Éléments ».
- Déplacement et redimensionnement directs des éléments sur le canvas, avec navigation au clavier.
- Formats 16:9 et carré, zoom de 20 à 120 % et grille magnétique facultative.
- Historique Annuler/Rétablir et sauvegarde locale automatique du projet.
- Sélecteur du calque actif placé en haut de l’inspecteur pour accéder rapidement à un élément.
- Gestion de l’ordre des calques par glisser-déposer, sans pavés de flèches redondants.
- Duplication, suppression et verrouillage manuel des éléments.
- Tous les calques des modèles sont déverrouillés par défaut, y compris leurs décorations.
- Les anciens projets V2 sont migrés automatiquement pour déverrouiller leurs calques intégrés sans modifier les calques personnels.
- Les éléments personnels sont conservés lors d’un changement de modèle.
- Remise à zéro de la disposition d’un modèle sans supprimer les éléments ajoutés par l’utilisateur.
- Réinitialisation complète du planning avec confirmation, depuis un bouton sans icône placé en bas du panneau Planning.

### Ergonomie du panneau Planning

- Sélection d’un jour depuis une rangée hebdomadaire compacte ; sa carte est immédiatement sélectionnée sur le canvas.
- Affichage ou masquage individuel de chaque jour sans supprimer son contenu ni sa position.
- Compteur des jours visibles et raccourcis « Tout afficher » et « Masquer les repos ».
- Le modèle « Duo et + » accepte librement de deux à sept jours et réorganise automatiquement les cartes.
- Le passage d’un modèle Duo à un autre modèle réaffiche automatiquement toute la semaine.
- « QR Code » et « Jour star » sont regroupés côte à côte au-dessus de la réinitialisation.
- Les descriptions superflues de « QR Code » et « Jour star » ont été retirées.
- Le champ du lien QR apparaît uniquement lorsque la fonction est activée.
- « Personnaliser le modèle » et « Arrière-plan du planning » ont été déplacés dans le panneau Design afin d’éviter un défilement excessif.
- Ces deux sections sont repliées par défaut.
- Retrait des commandes de déplacement par flèches et des explications devenues inutiles.

### Jours, cartes et composition libre

- Modification indépendante du nom, de l’horaire, du statut, du jeu ou de la catégorie et de la note de chaque jour.
- Couleur de fond personnalisable séparément pour chaque carte.
- Quatre compositions de carte : classique, affiche illustrée, jour en vedette et image seule.
- Affichage indépendant du nom du jour, de l’horaire, du titre et de la note.
- Application d’une composition à toutes les cartes en un clic.
- Séparation du nom, de l’horaire, du titre et de la note en véritables calques déplaçables indépendamment de la carte.
- Les textes séparés restent synchronisés avec les données du jour et conservent la typographie calculée du modèle.
- Possibilité de regrouper à nouveau les textes dans leur carte.
- Activation de la composition libre pour un seul jour ou pour tous les jours visibles.
- Le « Jour star » met la carte choisie en avant dans l’éditeur et dans le PNG, avec une interprétation adaptée aux modificateurs.

### Images de jour et arrière-plan

- Chaque jour peut recevoir sa propre image, utilisée comme véritable fond et automatiquement adaptée à la taille et à la forme de la carte.
- L’opacité de chaque image de jour est réglable de 0 à 100 % sans modifier les textes, la bordure ou le fond de la carte.
- À 0 %, l’image et son voile de lisibilité disparaissent entièrement ; la carte retrouve exactement l’apparence et les couleurs prévues par le modèle.
- Les nouvelles images de jour sont affichées entièrement, sans découpe, par défaut.
- Trois adaptations disponibles : remplir le cadre, afficher toute l’image ou l’étirer sans zone vide.
- Éditeur de cadrage non destructif commun aux images de jour, aux images personnelles et au fond du planning.
- Déplacement libre, zoom de 10 à 300 % et étirement horizontal ou vertical sans modifier le fichier original.
- Remplacement d’une image en conservant le calque, ses dimensions et son cadrage.
- Possibilité de retirer une image ou de réinitialiser son cadrage.
- Image de fond globale réglable avec les mêmes outils que les cartes.
- Opacité de l’image de fond globale réglable de 0 à 100 % sans atténuer les autres éléments du planning.
- Mode fond transparent, conservé dans le PNG final.
- Explication des zones quadrillées visibles lorsque les proportions de l’image et du cadre diffèrent.
- Stockage des images dans IndexedDB afin d’éviter la limite de `localStorage`.
- Migration automatique des anciennes images intégrées aux sauvegardes.
- Détection des images manquantes et nettoyage automatique des ressources devenues orphelines.
- Refus explicite d’un import lorsque l’image ne peut pas être stockée durablement sur l’appareil.

### Modèles

- Dix-huit modèles complets et structurellement différents :
  - Cloud gaming ;
  - Cyber HUD ;
  - Twitch Live ;
  - Manga pop ;
  - Cozy desk ;
  - Arcade night ;
  - Agenda éditorial ;
  - Mur Polaroid ;
  - Parcours live ;
  - Résonance WuWa ;
  - Duo et + ;
  - Colonnes gaming ;
  - Grille pop ;
  - Horreur VHS ;
  - Partition de violon ;
  - Fantasy VII ;
  - Duel néon ;
  - Duo astral.
- Réduction de 5 % de la hauteur des aperçus dans la galerie des modèles.
- Recomposition de Cloud gaming, Cyber HUD, Cozy desk et Mur Polaroid avec des formes et emojis locaux.
- Suppression du libellé décoratif « LIVE SCHEDULE » de Cyber HUD.
- Correction des lignes décoratives fines de Cyber HUD qui grossissaient lors d’un changement d’opacité.
- Refonte de Twitch Live avec logo Twitch vectoriel, identité violette et suppression du rouge, des compteurs de spectateurs et des métriques anxiogènes.
- Remplacement de Constellation par Résonance WuWa, une composition claire et techno-organique faite d’ondes, d’anneaux et de panneaux indépendants.
- Refonte structurelle de Colonnes gaming et Grille pop afin de leur donner une composition propre.
- Remplacement de Collage pastel par Horreur VHS avec scanlines, repères REC et cartes asymétriques.
- Enrichissement de Partition de violon : papier ivoire, double cadre gravé, deux mouvements, portées, barres de mesure, mesures romaines, notes, clés musicales, cartouches, archet et violon vectoriel en filigrane.
- Ajout de Fantasy VII avec une direction fantasy industrielle originale, énergie verte, panneaux asymétriques, réacteur et épée vectorielle monumentale.
- Ajout de Duel néon pour les plannings à deux jours, avec opposition bleu/rouge, cadres technologiques lumineux et séparation VS.
- Ajout de Duo astral pour les plannings à deux jours, avec univers magique bleu/rose, anneaux, astres, papillons et ornement central.

### Personnalisation des modèles

- Douze états de modificateur : original, affiche événement, ticket cinéma, menu restaurant, quête RPG, journal de bord, saison anime, marathon, sortie de jeu, subathon, découverte indépendante et challenge.
- Bandeau spécial personnalisable et libellés contextuels masquables.
- Alignement des effets des modificateurs entre l’aperçu et le PNG.
- Correction des textes doublés avec Saison anime et Subathon lorsque la typographie globale utilise le style du modèle.
- Six typographies globales distinctes : Moderne, Élégante, Machine, Manuscrite, Bande dessinée et Condensée.
- Neuf familles locales disponibles pour les calques texte, avec graisse, italique, casse et alignement.
- Cinq effets typographiques : aucun, ombre douce, ombre franche, néon et contour.
- Les réglages typographiques globaux s’appliquent explicitement à tout le planning tout en laissant les calques modifiables individuellement.
- Retrait des options inopérantes « Espacement des lettres » et « Assombrir l’image » de l’interface.
- Les contrôles sans effet pour le type de calque sélectionné sont masqués dans l’inspecteur.

### Éléments et QR Code

- Ajout libre de textes, rectangles, cercles, emojis et images personnelles.
- Bibliothèque de 36 emojis couvrant notamment le streaming, le jeu vidéo, la musique, la fantasy, l’horreur et les univers célestes.
- Suppression complète des trois illustrations bitmap d’origine et de leurs références inutilisées.
- QR Code généré entièrement en local, sans service distant.
- QR Code déplaçable, redimensionnable, recolorable et présent dans le PNG.
- Validation visible du lien avant export.

### Export PNG fidèle à l’éditeur

- Le seul format d’export proposé est le PNG.
- Remplacement de l’ancien moteur raster par la sérialisation du véritable DOM affiché dans l’éditeur.
- Clonage du canvas, intégration des styles calculés et matérialisation des pseudo-éléments avant rasterisation locale.
- Conservation des textes, polices, formes, images, recadrages, transformations, opacités, QR Code et décorations des modèles.
- Synchronisation du cadrage des images entre l’aperçu et l’export.
- Correction des familles typographiques contenant des guillemets qui produisaient un HTML invalide pendant l’export.
- Compatibilité avec une ouverture locale en `file://` grâce à un SVG autonome encodé en `data:`.
- Suppression de la dépendance à html2canvas et du canvas raster qui recouvrait auparavant l’éditeur.
- Contrôle pré-export signalant les éléments hors du planning, les textes potentiellement coupés, les images manquantes et les QR invalides.
- Blocage de l’export uniquement lorsque les erreurs critiques empêchent de produire un PNG fiable.

### Fiabilité, compatibilité et performances

- Application entièrement locale et compatible avec une publication statique sur GitHub Pages.
- Aucune ressource distante nécessaire au fonctionnement, aux modèles, aux polices ou au QR Code.
- Contenu textuel du projet conservé dans `localStorage` et ressources graphiques dans IndexedDB.
- Migration du contenu textuel des anciennes sauvegardes V1 vers le projet V2.
- Optimisation du déplacement et du redimensionnement : le canvas n’est plus entièrement reconstruit à chaque mouvement.
- Taille minimale spécifique aux formes fines afin de préserver les lignes et ornements des modèles.
- Navigation clavier, états accessibles et messages de validation améliorés.
- Versionnement du fichier CSS afin d’éviter qu’un ancien style conservé en cache casse la disposition de l’interface après une mise à jour.
- Suite de tests statiques couvrant la syntaxe, les identifiants HTML, les 18 modèles, les 36 emojis, les modificateurs, les images, le stockage, les calques, le QR Code et l’unicité du moteur PNG.
