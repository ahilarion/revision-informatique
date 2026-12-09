/* Chapitre final : projet guidé (page d'adoption du refuge) + parler avec un dev + examen blanc */
(function () {

const HTML1 = `<header>
  <img src="logo.png" alt="Refuge des Pattes Douces" class="logo">
  <nav>
    <a href="#chats">Nos chats</a>
    <a href="#adopter">Adopter</a>
    <a href="#contact">Contact</a>
  </nav>
</header>

<main>
  <h1>Ils attendent une famille</h1>
  <p class="intro">Trois boules de poils prêtes à ronronner chez toi.</p>

  <section class="cartes" id="chats">
    <article class="carte">
      <img src="yuna.png" alt="Yuna, chatte écaille de tortue assise">
      <h2>Yuna</h2>
      <p>3 ans · écaille de tortue · adore les cartons</p>
      <button>Coup de cœur</button>
    </article>
    <article class="carte">
      <img src="plume.jpg" alt="Plume, chat blanc à poils longs">
      <h2>Plume</h2>
      <p>5 ans · blanc · timide mais câlin</p>
      <button>Coup de cœur</button>
    </article>
    <article class="carte">
      <img src="ulysse.jpg" alt="Ulysse, chat siamois aux yeux bleus">
      <h2>Ulysse</h2>
      <p>2 ans · siamois · champion de la sieste</p>
      <button>Coup de cœur</button>
    </article>
  </section>
</main>

<footer>
  <p>Refuge des Pattes Douces · ouvert du mardi au samedi</p>
</footer>`;

const HTML1_START = `<!-- 1. Un en-tête <header> : le logo (logo.png) et un menu <nav> de 3 liens -->


<!-- 2. Le contenu principal <main> : un <h1>, puis une <section class="cartes">
        avec 3 <article class="carte"> (image, <h2>, <p>, <button>) -->


<!-- 3. Un pied de page <footer> avec une phrase -->
`;

const CSS2 = `:root {
  --mandarine: #ff7a45;
  --prune: #2a1a33;
  --creme: #fff6ee;
}

body {
  margin: 0;
  font-family: system-ui, sans-serif;
  background: var(--creme);
  color: var(--prune);
}

header {
  background: var(--mandarine);
  padding: 12px 20px;
}

.logo {
  width: 56px;
  border-radius: 12px;
}

nav a {
  color: var(--prune);
  font-weight: bold;
  text-decoration: none;
  margin-right: 16px;
}

main {
  padding: 20px;
}

h1 {
  color: var(--mandarine);
}

.carte {
  background: white;
  border: 3px solid var(--prune);
  border-radius: 20px;
  padding: 16px;
  text-align: center;
}

.carte img {
  width: 100%;
  border-radius: 14px;
}

footer {
  padding: 20px;
  text-align: center;
}`;

const CSS2_START = `/* 1. Tes couleurs, rangées dans des variables */
:root {

}

/* 2. La page entière */
body {

}

/* 3. La suite : header, liens du menu, titre, cartes… */
`;

const CSS3_ADD = `

/* Étape 3 : la mise en page */
header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cartes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
}

.carte button {
  background: var(--mandarine);
  border: 2px solid var(--prune);
  border-radius: 99px;
  padding: 8px 16px;
  font-weight: bold;
  cursor: pointer;
}

.carte button:hover {
  background: var(--prune);
  color: white;
}`;
const CSS3 = CSS2 + CSS3_ADD;
const CSS3_START = CSS2 + `

/* Étape 3 : la mise en page */
/* a. Le header : logo à gauche, menu à droite, centrés verticalement */

/* b. Les cartes côte à côte, avec un espace entre elles */

/* c. Un vrai bouton : fond, bords arrondis, curseur main, effet au survol */
`;

const HTML4 = HTML1.replace('<p class="intro">Trois boules de poils prêtes à ronronner chez toi.</p>', '<p class="intro">Trois boules de poils prêtes à ronronner chez toi.</p>\n  <p class="compteur">Coups de cœur : <span id="nb">0</span></p>');
const CSS4 = CSS3 + `

.carte.aime {
  border-color: #e0567f;
  box-shadow: 0 0 0 5px #ffb0c4;
}`;
const JS4 = `const boutons = document.querySelectorAll(".carte button");
const compteur = document.querySelector("#nb");

boutons.forEach((bouton) => {
  bouton.addEventListener("click", () => {
    const carte = bouton.parentElement;
    carte.classList.toggle("aime");
    compteur.textContent = document.querySelectorAll(".carte.aime").length;
  });
});`;

const sameTop = (u, a, b) => a && b && Math.abs(u.rect(a).top - u.rect(b).top) < 2;

PB.chapter({
  id: 'projet', order: 80, glyph: 'Fin', color: '#ff6f91',
  title: 'Projet final',
  subtitle: 'Construire la page d’un refuge de A à Z, puis briefer un dev comme une pro.',
  intro: 'On assemble tout : HTML, CSS, mise en page et JavaScript dans une vraie petite page. Puis on parle du métier : comment travailler avec les devs, et un examen blanc pour vérifier que tout est en place.',
  lessons: [
    {
      id: 'projet-html', title: 'Étape 1 : la structure', minutes: 15,
      summary: 'La page d’adoption du refuge des Pattes Douces, en HTML sémantique.',
      blocks: [
        { t: 'p', html: 'Le refuge des Pattes Douces veut une page pour présenter ses chats à l’adoption. Tu es à la fois la designer et la dev. On avance comme sur un vrai projet : <b>d’abord la structure</b> (HTML), <b>puis le style</b> (CSS), <b>puis la mise en page</b>, <b>puis l’interaction</b> (JavaScript).' },
        { t: 'html', html: `<div class="card" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;text-align:center;font-weight:800">
          ${[['1', 'Structure', 'HTML', '#ff7a45'], ['2', 'Style', 'CSS', '#6ec6ff'], ['3', 'Mise en page', 'Flex + Grid', '#3fd8b0'], ['4', 'Interaction', 'JavaScript', '#ffc847']].map(s => `<div style="padding:12px;border-radius:16px;background:${s[3]};color:#2a1a33;border:2px solid #2a1a33"><div style="font:600 28px var(--display)">${s[0]}</div>${s[1]}<div style="font-weight:600;font-size:14px">${s[2]}</div></div>`).join('')}</div>` },
        { t: 'ux', html: 'C’est aussi l’ordre dans lequel un navigateur « lit » ta maquette : si la structure est bonne, tout le reste devient facile. Une bonne maquette pense donc d’abord en <b>blocs de contenu</b> (en-tête, liste de cartes, pied de page), avant les couleurs.' },
        { t: 'ex', id: 'p1', kind: 'web', title: 'Le squelette de la page', edit: ['html'], lines: 16, previewHeight: 420,
          task: '<p>Écris la structure complète de la page en suivant les commentaires. Pour chaque carte : une image (<code>yuna.png</code>, <code>plume.jpg</code>, <code>ulysse.jpg</code>) avec un <code>alt</code> qui décrit le chat, un titre <code>&lt;h2&gt;</code> avec son nom, un paragraphe, et un bouton « Coup de cœur ».</p><p>Ne t’occupe pas du style : ça va être moche, c’est normal !</p>',
          html: HTML1_START,
          checks: [
            { label: 'Un <code>&lt;header&gt;</code> avec le logo (<code>logo.png</code>) et un <code>alt</code>', test: u => { const i = u.$('header img'); return !!i && u.attr(i, 'src') === 'logo.png' && (i.getAttribute('alt') || '').trim().length > 0; } },
            { label: 'Un <code>&lt;nav&gt;</code> dans le header, avec au moins 3 liens', test: u => u.count('header nav a[href]') >= 3 },
            { label: 'Un <code>&lt;main&gt;</code> qui contient le <code>&lt;h1&gt;</code>', test: u => !!u.$('main h1') && u.text(u.$('main h1')).length > 0 && u.count('h1') === 1 },
            { label: 'Une <code>&lt;section class="cartes"&gt;</code> avec 3 <code>&lt;article class="carte"&gt;</code>', test: u => u.count('main section.cartes > article.carte') === 3 },
            { label: 'Chaque carte a une image avec un <code>alt</code>, un <code>&lt;h2&gt;</code>, un <code>&lt;p&gt;</code> et un <code>&lt;button&gt;</code>', test: u => { const c = u.$$('article.carte'); return c.length === 3 && c.every(a => a.querySelector('img') && (a.querySelector('img').getAttribute('alt') || '').trim() && a.querySelector('h2') && a.querySelector('p') && a.querySelector('button')); } },
            { label: 'Les trois images de chats sont utilisées', test: u => ['yuna.png', 'plume.jpg', 'ulysse.jpg'].every(s => u.$$('article.carte img').some(i => u.attr(i, 'src') === s)) },
            { label: 'Un <code>&lt;footer&gt;</code> avec du texte', test: u => !!u.$('footer') && u.text(u.$('footer')).length > 3 },
          ],
          hint: 'Commence par les trois grands blocs vides : <code>&lt;header&gt;&lt;/header&gt;</code>, <code>&lt;main&gt;&lt;/main&gt;</code>, <code>&lt;footer&gt;&lt;/footer&gt;</code>. Écris UNE carte complète, vérifie qu’elle s’affiche, puis copie-colle-la deux fois en changeant le contenu.',
          solution: { html: HTML1 },
          success: 'La structure est solide : c’est exactement ce qu’un dev attendrait.' },
        { t: 'quiz', q: 'Pourquoi avoir utilisé <code>&lt;article&gt;</code> pour chaque carte plutôt qu’une <code>&lt;div&gt;</code> ?', choices: ['Parce que <code>&lt;div&gt;</code> est interdit dans une section', 'Parce que chaque carte est un contenu autonome : un lecteur d’écran et un moteur de recherche le comprennent', 'Parce que <code>&lt;article&gt;</code> ajoute automatiquement une bordure'], answer: 1, explain: 'Une carte de chat a du sens toute seule (on pourrait la partager) : c’est la définition d’un <code>&lt;article&gt;</code>. La balise n’a aucun effet visuel, uniquement du sens.' },
      ],
    },
    {
      id: 'projet-css', title: 'Étape 2 : les couleurs et le texte', minutes: 15,
      summary: 'Des variables de couleur, une typo lisible, des cartes qui ressemblent à des cartes.',
      blocks: [
        { t: 'p', html: 'Ta structure est prête (elle est en lecture seule dans l’exercice). Maintenant, le style. On commence par ranger les couleurs dans des <b>variables CSS</b>, exactement comme les styles de couleur dans Figma : si le refuge change de couleur demain, on modifie une seule ligne.' },
        { t: 'code', lang: 'css', title: 'Rappel : déclarer et utiliser une variable', code: `:root {\n  --mandarine: #ff7a45;\n}\n\nh1 {\n  color: var(--mandarine);\n}` },
        { t: 'ex', id: 'p2', kind: 'web', title: 'Donner une identité à la page', edit: ['css'], lines: 14, previewHeight: 460,
          task: '<p>Écris le CSS pour obtenir une page chaleureuse :</p><ul><li>au moins une variable de couleur dans <code>:root</code>, utilisée avec <code>var(…)</code> ;</li><li>une police sans empattement sur <code>body</code> (par exemple <code>system-ui, sans-serif</code>) et un fond de page coloré ;</li><li>un <code>header</code> avec une couleur de fond ;</li><li>des liens du menu sans soulignement ;</li><li>des cartes avec un fond, une bordure et des coins arrondis, et des images arrondies elles aussi.</li></ul>',
          html: HTML1, css: CSS2_START,
          checks: [
            { label: 'Une variable déclarée dans <code>:root</code> et utilisée avec <code>var()</code>', test: u => u.has(/:root\s*\{[^}]*--[\w-]+\s*:/) && u.has(/var\(\s*--[\w-]+\s*\)/) },
            { label: 'Une police sans empattement sur la page', test: u => { const f = u.css(u.$('h1'), 'font-family').toLowerCase().replace(/sans-serif/g, 'sans'); return !!f && !/(^|,)\s*(serif|["']?times[^,]*|georgia|garamond)\s*(,|$)/.test(f); } },
            { label: 'Un fond coloré sur la page (autre que blanc)', test: u => { const c = u.css(u.root, 'background-color'); return c && !['rgb(255, 255, 255)', 'rgba(0, 0, 0, 0)'].includes(c); } },
            { label: 'Le header a une couleur de fond', test: u => u.nonDefaultColor(u.$('header'), 'background-color') },
            { label: 'Les liens du menu ne sont plus soulignés', test: u => u.$$('nav a').every(a => !u.css(a, 'text-decoration-line').includes('underline')) },
            { label: 'Les cartes ont un fond, une bordure et des coins arrondis', test: u => { const c = u.$('.carte'); return u.nonDefaultColor(c, 'background-color') && u.px(c, 'border-top-width') > 0 && u.px(c, 'border-top-left-radius') > 0; } },
            { label: 'Les images des cartes ont des coins arrondis', test: u => u.px(u.$('.carte img'), 'border-top-left-radius') > 0 },
          ],
          hint: 'Une règle à la fois, et regarde l’aperçu après chacune. Pour les liens : <code>nav a { text-decoration: none; }</code>. Pour arrondir : <code>border-radius</code>.',
          solution: { css: CSS2 },
          success: 'On a déjà l’impression d’un vrai site !' },
        { t: 'tip', html: 'Les cartes sont encore empilées les unes sous les autres : c’est le comportement normal des éléments « block ». On règle ça à l’étape suivante avec Grid.' },
      ],
    },
    {
      id: 'projet-layout', title: 'Étape 3 : la mise en page', minutes: 15,
      summary: 'Flexbox pour le header, Grid pour les cartes, et un vrai bouton.',
      blocks: [
        { t: 'p', html: 'Deux outils, deux usages : <b>Flexbox</b> pour aligner des éléments sur une ligne (le logo et le menu), <b>Grid</b> pour une grille de cartes. Si tu veux réviser avant, les jeux <a href="#c-flex">Flexbox</a> et <a href="#c-grid">Grid</a> sont là pour ça.' },
        { t: 'code', lang: 'css', title: 'La ligne magique des grilles responsives', code: `grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));\n/* « Mets autant de colonnes que possible,\n   chacune d'au moins 150px, et partage l'espace restant entre elles. » */` },
        { t: 'ex', id: 'p3', kind: 'web', title: 'Tout bien ranger', edit: ['css'], lines: 14, previewHeight: 460,
          task: '<p>Ajoute à la fin du CSS :</p><ul><li>un <code>header</code> en Flexbox : logo à gauche, menu à droite, centrés verticalement ;</li><li>des cartes côte à côte dans <code>.cartes</code> (Grid ou Flexbox), avec un espace entre elles ;</li><li>un bouton digne de ce nom : fond coloré, coins arrondis, curseur en forme de main.</li></ul><p>Bonus : un effet au survol du bouton avec <code>:hover</code>.</p>',
          html: HTML1, css: CSS3_START,
          checks: [
            { label: 'Le header est en <code>display: flex</code>', test: u => u.css(u.$('header'), 'display') === 'flex' },
            { label: 'Le menu est collé à droite et le logo à gauche', test: u => { const h = u.rect(u.$('header')), n = u.rect(u.$('nav')), l = u.rect(u.$('.logo')); return h.right - n.right < 40 && l.left - h.left < 40 && n.left >= l.right - 1; } },
            { label: 'Logo et menu sont centrés verticalement', test: u => { const n = u.rect(u.$('nav')), l = u.rect(u.$('.logo')); return Math.abs((n.top + n.height / 2) - (l.top + l.height / 2)) < 4; } },
            { label: 'Les cartes se rangent côte à côte (en grille ou en ligne)', test: u => { const c = u.$$('.carte'), z = u.$('.cartes'), d = u.css(z, 'display'); return sameTop(u, c[0], c[1]) || (d === 'grid' && u.has(/grid-template-columns\s*:[^;}]*auto-(fit|fill)/)) || (d === 'flex' && u.css(z, 'flex-direction') === 'row'); } },
            { label: 'Un espace (<code>gap</code>) sépare les cartes', test: u => u.px(u.$('.cartes'), 'column-gap') > 0 || u.px(u.$('.cartes'), 'row-gap') > 0 },
            { label: 'Le bouton a un fond coloré, des coins arrondis et <code>cursor: pointer</code>', test: u => { const b = u.$('.carte button'); return u.nonDefaultColor(b, 'background-color') && u.css(b, 'background-color') !== 'rgb(239, 239, 239)' && u.px(b, 'border-top-left-radius') > 3 && u.css(b, 'cursor') === 'pointer'; } },
          ],
          hint: '<code>header { display: flex; justify-content: space-between; align-items: center; }</code> règle les trois premiers objectifs d’un coup. Pour les cartes, regarde le bloc de code juste au-dessus.',
          solution: { css: CSS3 },
          success: 'Élargis et rétrécis ta fenêtre : la grille s’adapte toute seule, sans media query.' },
        { t: 'ux', html: 'Ce que tu viens d’écrire correspond aux réglages d’<b>auto layout</b> de Figma : direction horizontale, « space between », alignement centré, espacement entre éléments. Quand tu maquettes avec l’auto layout, tu décris en fait du Flexbox, et le dev peut le reproduire fidèlement.' },
      ],
    },
    {
      id: 'projet-js', title: 'Étape 4 : l’interaction', minutes: 15,
      summary: 'Des coups de cœur qui s’allument et un compteur qui se met à jour.',
      blocks: [
        { t: 'p', html: 'Dernière couche : le comportement. Quand on clique sur « Coup de cœur », la carte doit s’entourer de rose, et le compteur en haut de la page doit afficher le nombre de cartes aimées. Un deuxième clic annule le coup de cœur.' },
        { t: 'p', html: 'On a ajouté au HTML un compteur <code>&lt;span id="nb"&gt;0&lt;/span&gt;</code> et au CSS une classe <code>.aime</code> qui dessine le contour rose. Ton travail : <b>ajouter ou retirer la classe <code>aime</code></b> au clic, et <b>mettre à jour le compteur</b>.' },
        { t: 'steps', items: [
          { title: 'Sélectionner', html: 'Tous les boutons avec <code>document.querySelectorAll(".carte button")</code>, et le compteur avec <code>document.querySelector("#nb")</code>.' },
          { title: 'Écouter', html: 'Pour chaque bouton (<code>forEach</code>), un <code>addEventListener("click", …)</code>.' },
          { title: 'Réagir', html: 'La carte est le parent du bouton : <code>bouton.parentElement</code>. On bascule sa classe avec <code>classList.toggle("aime")</code>.' },
          { title: 'Compter', html: '<code>document.querySelectorAll(".carte.aime").length</code> donne le nombre de cartes aimées, à mettre dans <code>compteur.textContent</code>.' },
        ] },
        { t: 'ex', id: 'p4', kind: 'dom', title: 'Coup de cœur !', lines: 12, previewHeight: 460,
          task: '<p>Écris le JavaScript, clique sur « Exécuter », puis teste toi-même les boutons dans l’aperçu.</p>',
          html: HTML4, css: CSS4, js: `// 1. Sélectionner les boutons et le compteur\n\n\n// 2. Pour chaque bouton, écouter le clic…\n`,
          checks: [
            { label: 'Cliquer sur le 1er bouton ajoute la classe <code>aime</code> à sa carte', test: u => { u.$$('.carte button')[0].click(); return u.$$('.carte')[0].classList.contains('aime'); } },
            { label: 'Le compteur affiche alors 1', test: u => u.text(u.$('#nb')) === '1' },
            { label: 'Après un clic sur le 2e bouton, il affiche 2', test: u => { u.$$('.carte button')[1].click(); return u.text(u.$('#nb')) === '2'; } },
            { label: 'Recliquer sur le 1er bouton annule le coup de cœur (compteur à 1)', test: u => { u.$$('.carte button')[0].click(); return !u.$$('.carte')[0].classList.contains('aime') && u.text(u.$('#nb')) === '1'; } },
          ],
          hint: 'Suis les 4 étapes au-dessus, dans l’ordre. Le compteur se recalcule à chaque clic, en comptant les cartes qui ont la classe.',
          solution: { js: JS4 },
          success: 'Ta page est complète : structure, style, mise en page et interaction. C’est exactement comme ça que se construit un vrai site.' },
        { t: 'dev', html: 'Ce que tu viens de faire, un dev l’appellerait « gérer l’<b>état</b> des favoris côté client ». Dans un vrai site, le clic enverrait aussi une <b>requête</b> à une API pour enregistrer le favori sur le serveur, sinon il disparaît au rechargement. Les chapitres <a href="#c-backend">Back-end</a> et <a href="#c-bdd">Bases de données</a> expliquent cette suite.' },
        { t: 'ux', html: 'Pense aux états de ton bouton : normal, survol, focus clavier, appuyé, actif (aimé), désactivé, chargement. Un dev te demandera tous ces états dans la maquette : les livrer d’avance évite dix allers-retours.' },
      ],
    },
    {
      id: 'projet-brief', title: 'Travailler avec les devs', minutes: 12,
      summary: 'La passation de maquette, les questions à poser, et les phrases à décoder.',
      blocks: [
        { t: 'p', html: 'Le but de tous ces chapitres : pouvoir travailler main dans la patte avec une équipe de dev. Voici ce qui fait la différence entre une maquette « jolie » et une maquette <b>livrable</b>.' },
        { t: 'h', text: 'La checklist de passation (handoff)' },
        { t: 'cards', items: [
          { title: 'Tous les états', color: '#ff7a45', html: 'Survol, focus, actif, désactivé, chargement, erreur, succès, état vide (aucun résultat), premier usage.' },
          { title: 'Les cas limites', color: '#6ec6ff', html: 'Texte très long, nom à 40 caractères, 0 élément, 1000 éléments, image manquante, traduction allemande plus longue.' },
          { title: 'Le responsive', color: '#3fd8b0', html: 'Au moins mobile et desktop, et ce qui se passe entre les deux (la grille passe à combien de colonnes ?).' },
          { title: 'Les tokens', color: '#ffc847', html: 'Couleurs, typographies, espacements, rayons nommés : ils deviennent des variables CSS. Évite les valeurs « presque pareilles ».' },
          { title: 'Les interactions', color: '#c7a6ff', html: 'Durée et courbe des animations, ce qui se passe au clic, où on est redirigé, ce qu’on peut annuler.' },
          { title: 'Les données', color: '#ff8fab', html: 'D’où vient chaque texte ? Fixe ou chargé depuis l’API ? Qui peut le modifier ? Ça change tout côté back.' },
        ] },
        { t: 'h', text: 'Décoder les phrases de devs' },
        { t: 'quiz', q: '« Ça, c’est pas possible en CSS, faut du JS. » Qu’est-ce que ça veut dire, en général ?', choices: ['Que c’est impossible à faire', 'Que l’effet dépend d’une interaction ou d’une donnée que le CSS seul ne connaît pas, et qu’il faudra un peu de logique', 'Que le dev ne connaît pas le CSS'], answer: 1, explain: 'Le CSS décrit l’apparence ; dès qu’il faut retenir quelque chose, compter, aller chercher des données ou réagir à une suite d’actions, c’est du JavaScript. Ce n’est pas un refus, c’est une estimation de coût.' },
        { t: 'quiz', q: '« On n’a pas cette donnée côté API. » Quelle est la meilleure réaction ?', choices: ['Supprimer l’info de la maquette sans rien dire', 'Demander si le back peut l’ajouter, en combien de temps, et prévoir une version de l’écran sans cette info en attendant', 'Dire au dev de l’inventer côté front'], answer: 1, explain: 'L’interface affiche ce que le serveur fournit. Si une info manque, c’est une demande au back-end : on en discute, et on prévoit un plan B dans le design.' },
        { t: 'quiz', q: '« C’est une 500 en prod. » Ça signifie…', choices: ['Le site a 500 visiteurs en production', 'Le serveur a planté sur une requête, sur le site réel utilisé par les clients', 'Il reste 500 tickets à traiter'], answer: 1, explain: 'Le code HTTP 500 = erreur interne du serveur. « Prod » = production, la version en ligne utilisée par les vrais utilisateurs. Côté UX : il faut un message d’erreur clair et humain pour ce cas.' },
        { t: 'quiz', q: '« Ton composant, il a combien de variantes ? » On te demande…', choices: ['Combien de couleurs il utilise', 'Les différentes versions du même composant (taille, style, état) pour les coder comme des props', 'Combien de fois il apparaît sur la page'], answer: 1, explain: 'Dans Figma comme dans React ou Vue, un composant a des variantes (primaire/secondaire, petit/grand, désactivé…). Côté code, ce sont des <b>props</b>.' },
        { t: 'quiz', q: '« On a de la dette technique sur ce module. »', choices: ['Le module coûte trop cher en serveur', 'Le code a été fait vite ou à l’ancienne, et toute modification y sera plus lente ou risquée', 'Le module n’est pas payé'], answer: 1, explain: 'La dette technique, ce sont les raccourcis pris dans le passé qu’il faudra « rembourser » en temps. Ça explique pourquoi un petit changement visuel peut prendre plus de temps que prévu.' },
        { t: 'dev', title: 'Les bonnes questions à poser', html: '<ul><li>« Qu’est-ce qui est le plus coûteux dans cette maquette ? »</li><li>« Ce composant existe déjà dans notre bibliothèque de composants (le design system) ? »</li><li>« Que renvoie l’API si la liste est vide ou si ça plante ? »</li><li>« Combien de temps ça met à charger, en vrai ? »</li><li>« Qu’est-ce qu’on peut sortir en premier, et améliorer ensuite ? »</li></ul>' },
      ],
    },
    {
      id: 'projet-examen', title: 'L’examen blanc', minutes: 15,
      summary: 'Douze questions qui traversent tout le parcours. Si tu les réussis, tu es prête pour tes cours.',
      blocks: [
        { t: 'p', html: 'Pas de stress : rien n’est noté pour de vrai. Si une question coince, le chapitre correspondant est dans le <a href="#accueil">parcours</a>.' },
        { t: 'quiz', q: 'Quelle balise pour le titre principal d’une page ?', choices: ['<code>&lt;title&gt;</code>', '<code>&lt;h1&gt;</code>', '<code>&lt;header&gt;</code>', '<code>&lt;head&gt;</code>'], answer: 1, explain: '<code>&lt;title&gt;</code> est le nom affiché dans l’onglet, <code>&lt;header&gt;</code> l’en-tête (bloc), <code>&lt;head&gt;</code> les infos invisibles. Le titre visible principal, c’est <code>&lt;h1&gt;</code>.' },
        { t: 'fill', q: 'Quel attribut d’une image décrit son contenu pour les personnes qui ne la voient pas ?', answer: ['alt', 'alt=""', 'alt=', 'attribut alt', 'l’attribut alt', 'texte alternatif', 'le texte alternatif'], explain: 'L’attribut <code>alt</code> est lu par les lecteurs d’écran, et affiché si l’image ne charge pas.' },
        { t: 'quiz', q: 'Quel ordre est le bon pour le modèle de boîte, de l’intérieur vers l’extérieur ?', choices: ['margin, border, padding, contenu', 'contenu, padding, border, margin', 'contenu, margin, border, padding'], answer: 1, explain: 'Le contenu, puis le rembourrage intérieur (padding), puis la bordure, puis la marge extérieure.' },
        { t: 'quiz', q: 'Dans un conteneur <code>display: flex</code> (en ligne), quelle propriété répartit les éléments horizontalement ?', choices: ['<code>align-items</code>', '<code>justify-content</code>', '<code>text-align</code>'], answer: 1, explain: '<code>justify-content</code> agit sur l’axe principal (horizontal par défaut), <code>align-items</code> sur l’axe secondaire.' },
        { t: 'quiz', q: 'Qu’affiche <code>console.log("5" + 3)</code> ?', choices: ['8', '53', 'Une erreur'], answer: 1, explain: 'Avec une chaîne de caractères, <code>+</code> colle les textes : <code>"5" + 3</code> donne <code>"53"</code>.' },
        { t: 'quiz', q: 'Quel mot-clé pour déclarer une variable qu’on ne réassignera jamais ?', choices: ['<code>let</code>', '<code>const</code>', '<code>var</code>'], answer: 1, explain: '<code>const</code> interdit de réassigner la variable. <code>let</code> sert pour une valeur qui change ; <code>var</code> est l’ancienne façon, à éviter aujourd’hui.' },
        { t: 'quiz', q: 'Lesquels sont des langages de programmation ?', choices: ['JavaScript', 'HTML', 'Python', 'CSS', 'PHP'], answer: [0, 2, 4], explain: 'HTML est un langage de balisage et CSS un langage de style : ils décrivent le contenu et son apparence, mais on n’écrit pas de programme avec (pas de boucles, pas de logique pas à pas). JavaScript, Python et PHP, eux, sont des langages de programmation.' },
        { t: 'quiz', q: 'React, Vue et Angular ont tous en commun…', choices: ['d’avoir été créés par Google', 'd’organiser l’interface en composants réutilisables', 'de remplacer le CSS'], answer: 1, explain: 'React vient de Meta, Angular de Google, Vue d’Evan You et de sa communauté. Leur point commun : les composants.' },
        { t: 'quiz', q: 'Une API REST renvoie le code <b>404</b>. Ça veut dire…', choices: ['Tout s’est bien passé', 'La ressource demandée n’existe pas', 'Le serveur a planté', 'Il faut se connecter'], answer: 1, explain: '200 = OK, 404 = introuvable, 401 = non authentifié, 500 = erreur du serveur.' },
        { t: 'quiz', q: 'Pourquoi le front-end ne se connecte-t-il pas directement à la base de données ?', choices: ['Parce que c’est trop lent', 'Parce que les identifiants de la base seraient visibles par tout le monde, et n’importe qui pourrait tout lire ou effacer', 'Parce que JavaScript ne sait pas faire de SQL'], answer: 1, explain: 'Le code front est téléchargé par chaque visiteur : tout ce qu’il contient est public. On passe par une API sur le serveur, qui contrôle qui a le droit de faire quoi.' },
        { t: 'fill', q: 'Complète la requête pour récupérer tous les chats : <code>SELECT * ____ chats;</code>', answer: ['FROM'], explain: '<code>SELECT</code> les colonnes <code>FROM</code> la table.' },
        { t: 'quiz', q: 'Dans une base relationnelle, une <b>clé étrangère</b>…', choices: ['chiffre les données', 'fait référence à la clé primaire d’une autre table pour relier les lignes', 'est la colonne qui contient les mots de passe'], answer: 1, explain: 'Par exemple, la colonne <code>refuge_id</code> de la table <code>chats</code> pointe vers l’<code>id</code> de la table <code>refuges</code>.' },
        { t: 'html', html: `<div class="card" style="display:grid;grid-template-columns:110px minmax(0,1fr);gap:16px;align-items:center;box-shadow:var(--shadow)">${PB.cat('happy')}<div><h3 style="margin-bottom:6px">Et voilà !</h3><p style="margin:0">Si tu es arrivée jusqu’ici, tu as fait le tour du web, du HTML à la base de données. Garde l’<a href="#memo">antisèche</a> et le <a href="#lexique">lexique</a> sous la patte pour tes cours. Yuna est très, très fière de toi.</p></div></div>` },
      ],
    },
  ],
});

PB.terms([
  { term: 'Handoff', cat: 'Métier', also: ['passation'], def: 'La passation d’une maquette du design au développement : specs, états, tokens, assets, interactions.', say: '« On fait le handoff jeudi » = on présente la maquette finalisée aux devs.' },
  { term: 'Dette technique', cat: 'Métier', def: 'Les raccourcis pris dans le code qu’il faudra corriger plus tard. Elle ralentit chaque nouvelle modification.' },
  { term: 'Cas limite', cat: 'Métier', also: ['edge case'], def: 'Une situation rare mais possible : liste vide, texte très long, connexion coupée. Un bon design les prévoit.' },
]);
PB.memo({ title: 'Checklist de handoff', color: '#ff6f91', rows: [
  ['états', 'Survol, focus, actif, désactivé, chargement, erreur, vide'],
  ['cas limites', 'Texte long, 0 / 1 / 1000 éléments, image absente'],
  ['responsive', 'Mobile, desktop, et le comportement entre les deux'],
  ['tokens', 'Couleurs, typos, espacements nommés'],
  ['interactions', 'Durées, courbes, redirections, annulation'],
  ['données', 'Fixe ou venant de l’API ? Qui la modifie ?'],
] });
})();
