# Pattes & Balises

Un petit site pour réviser le développement web, patte par patte, avec Yuna et Plume (et leurs copains Grisette et Ulysse).

**Le site : https://ahilarion.github.io/revision-informatique/**

## Au programme

- **HTML** et **CSS** depuis zéro, avec des exercices qui se corrigent tout seuls
- deux jeux : *Le dortoir Flexbox* (24 niveaux) et *La chatterie Grid* (18 niveaux)
- **JavaScript** pas à pas, les **langages**, les **bibliothèques et frameworks** (jQuery, React, Vue, Angular)
- le **back-end**, les **API**, l'architecture SOA et les **bases de données** (avec un vrai bac à sable SQL)
- un projet final, un lexique de 200 termes et une antisèche

La progression est enregistrée dans le navigateur (rien n'est envoyé nulle part).

## Technique

Site 100 % statique, sans étape de build : `index.html`, `css/app.css` et les scripts de `js/`.
Pour le lancer en local, il suffit d'ouvrir `index.html` dans un navigateur.

- `js/core.js` : le moteur (navigation, éditeur, exercices, quiz, progression)
- `js/ch/*.js` : un fichier par chapitre
- `js/games/*.js` : les deux jeux
- `js/lib/sql.js` : le mini-moteur SQL du chapitre bases de données
