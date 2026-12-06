# Historique des versions

## 2.7.1 — Alignements du studio

- affiche le modèle sur une seule ligne : « Ton planning : nom du modèle » ;
- aligne les en-têtes et les barres des colonnes ;
- rétablit les marges autour du zoom et de la date, avec retour à la ligne sur petit écran.

## 2.7.0 — Sauvegardes et outils de composition

- ajoute le menu Projet : sauvegarde complète, réouverture, copie de semaine et préparation du message Discord ;
- ajoute la sélection multiple, les groupes et leur poignée commune, avec annulation/rétablissement ;
- ajoute les repères de bord, de centre et d’espacement égal, ainsi que les favoris des modèles ;
- améliore les diagnostics à partir des dimensions et positions des textes affichés ;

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