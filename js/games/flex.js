/* Jeu : Le dortoir Flexbox — écrire des propriétés Flexbox pour que chaque chaton rejoigne le coussin de sa couleur.
   Principe : deux conteneurs flex identiques superposés. Le premier (.flx-targets) reçoit la solution et dessine les
   coussins ; le second (.flx-box) reçoit le code de l'élève (via element.style, propriétés filtrées) et contient des
   places invisibles. Les chatons visibles (.flx-sprites) glissent avec une transition vers la position mesurée de
   leur place. Victoire = chaque place coïncide (± 3 px) avec un coussin de la même couleur. */
(function () {
'use strict';
const P = 'flx';
const O = '#2a1a33';
const fr = s => String(s || '').replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ');

/* ---------------- les chatons ---------------- */
const FURS = {
  roux: { fur: '#ff9a52', dark: '#e0652a', belly: '#ffe9d6', eye: O, name: 'Paprika', label: 'roux' },
  gris: { fur: '#b9b3c4', dark: '#857c94', belly: '#f1eef5', eye: O, name: 'Nuage', label: 'gris' },
  noir: { fur: '#4a3d55', dark: '#2f2538', belly: '#6d5c7b', eye: '#ffd84d', name: 'Réglisse', label: 'noir' },
  creme: { fur: '#ffd8a8', dark: '#eeae70', belly: '#fff5e8', eye: O, name: 'Chantilly', label: 'crème' },
};
const kitten = c => {
  const f = FURS[c];
  const stripes = c === 'roux' || c === 'gris'
    ? `<path d="M50 21 v8 M42 22 l2.5 7 M58 22 l-2.5 7" stroke="${f.dark}" stroke-width="3.5" stroke-linecap="round"/><path d="M27 63 q6 3 4 9 M73 63 q-6 3 -4 9" stroke="${f.dark}" stroke-width="3" fill="none" stroke-linecap="round"/>` : '';
  const eyes = c === 'noir'
    ? `<ellipse cx="39" cy="45" rx="5.5" ry="6" fill="${f.eye}" stroke="${O}" stroke-width="2"/><ellipse cx="61" cy="45" rx="5.5" ry="6" fill="${f.eye}" stroke="${O}" stroke-width="2"/><ellipse cx="39" cy="45" rx="1.8" ry="4.2" fill="${O}"/><ellipse cx="61" cy="45" rx="1.8" ry="4.2" fill="${O}"/>`
    : `<ellipse cx="39" cy="45" rx="4.6" ry="5.6" fill="${O}"/><ellipse cx="61" cy="45" rx="4.6" ry="5.6" fill="${O}"/><circle cx="40.8" cy="42.6" r="1.8" fill="#fff"/><circle cx="62.8" cy="42.6" r="1.8" fill="#fff"/>`;
  const sleepCol = c === 'noir' ? '#ffd84d' : O;
  return `<svg class="${P}-kitsvg" viewBox="0 0 100 100" aria-hidden="true">
  <g class="${P}-tail"><path d="M68 88 C92 90 98 66 87 55 C83 51 77 55 80 59 C87 67 84 80 66 79 Z" fill="${f.fur}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>${c === 'roux' || c === 'gris' ? `<path d="M88 62 l-6 3 M89 72 l-7 1" stroke="${f.dark}" stroke-width="3" stroke-linecap="round"/>` : ''}</g>
  <g class="${P}-body"><ellipse cx="50" cy="76" rx="25" ry="19" fill="${f.fur}" stroke="${O}" stroke-width="3.5"/>
  <ellipse cx="50" cy="80" rx="13" ry="12" fill="${f.belly}"/>
  <ellipse cx="40" cy="93" rx="8" ry="5" fill="${f.belly}" stroke="${O}" stroke-width="3"/><ellipse cx="60" cy="93" rx="8" ry="5" fill="${f.belly}" stroke="${O}" stroke-width="3"/></g>
  <g class="${P}-head">
  <path d="M22 40 L24 11 L45 26 Z M78 40 L76 11 L55 26 Z" fill="${f.fur}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M27 31 L28 18 L38 26 Z M73 31 L72 18 L62 26 Z" fill="#ffb0c4"/>
  <ellipse cx="50" cy="44" rx="30" ry="24" fill="${f.fur}" stroke="${O}" stroke-width="3.5"/>
  ${stripes}
  <ellipse cx="50" cy="55" rx="12" ry="8" fill="${f.belly}"/>
  <g class="${P}-eyes">${eyes}<g class="${P}-lids" fill="${f.fur}"><rect x="32" y="37" width="14" height="15"/><rect x="54" y="37" width="14" height="15"/></g></g>
  <g class="${P}-sleep" fill="none" stroke="${sleepCol}" stroke-width="3.2" stroke-linecap="round"><path d="M34 45 q5 5 10 0"/><path d="M56 45 q5 5 10 0"/></g>
  <circle cx="30" cy="53" r="4.5" fill="#ff8fab" opacity=".6"/><circle cx="70" cy="53" r="4.5" fill="#ff8fab" opacity=".6"/>
  <path d="M46.5 51 h7 l-3.5 4 Z" fill="#ff6f91" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M44 57.5 q3 3 6 0 q3 3 6 0" fill="none" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/>
  <path d="M22 50 l-12 -2 M22 55 l-11 3 M78 50 l12 -2 M78 55 l11 3" stroke="${c === 'noir' ? '#cfc4d8' : O}" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>
  </g></svg>`;
};

/* ---------------- les niveaux ---------------- */
const JC = ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly'];
const AI = ['flex-start', 'flex-end', 'center', 'stretch'];
const FD = ['row', 'row-reverse', 'column', 'column-reverse'];
const NINE = ['roux', 'gris', 'noir', 'creme', 'roux', 'gris', 'noir', 'creme', 'roux'];
const LEVELS = [
  { title: 'Près du radiateur', items: ['roux'], edit: ['box'], sol: { box: 'justify-content: flex-end;' },
    goal: 'Paprika, le chaton roux, veut faire sa sieste tout à droite, contre le radiateur. Pousse-le jusqu’à son coussin.',
    learn: 'En <code>display: flex</code>, le dortoir range ses chatons en ligne, le long de son [[Axe principal|axe principal]] : horizontal, de gauche à droite. <code>justify-content</code> choisit où les poser sur cet axe.',
    props: [{ p: 'justify-content', v: JC }],
    hint: 'C’est bien <code>justify-content</code>. La valeur qui veut dire « à la fin » commence par <code>flex-</code>…' },
  { title: 'Pile au milieu', items: ['roux', 'gris'], edit: ['box'], sol: { box: 'justify-content: center;' },
    goal: 'Nuage, le chaton gris, rejoint Paprika. Ces deux-là dorment collés, pile au milieu de la pièce.',
    learn: '<code>center</code> regroupe les éléments au milieu de l’axe principal, sans espace entre eux.',
    props: [{ p: 'justify-content', v: JC }],
    hint: 'Une seule ligne suffit, et la valeur ressemble beaucoup au mot français.' },
  { title: 'Chacun son mur', items: ['roux', 'gris', 'noir'], edit: ['box'], sol: { box: 'justify-content: space-between;' },
    goal: 'Voici Réglisse, le chaton noir. Personne ne veut se faire marcher dessus : un chaton contre chaque mur, le troisième au milieu.',
    learn: '<code>space-between</code> colle le premier élément au début, le dernier à la fin, et partage l’espace restant <i>entre</i> eux.',
    props: [{ p: 'justify-content', v: JC }],
    hint: '« De l’espace entre » se dit <i>space between</i>.' },
  { title: 'De l’air autour', items: ['roux', 'gris', 'noir'], edit: ['box'], sol: { box: 'justify-content: space-around;' },
    goal: 'Cette fois, chacun veut un peu d’air tout autour de lui, même du côté des murs.',
    learn: '<code>space-around</code> donne à chaque élément le même espace à gauche et à droite. Entre deux voisins, ces deux espaces s’additionnent : l’espace au bord est donc deux fois plus petit qu’au milieu.',
    props: [{ p: 'justify-content', v: JC }],
    hint: '« Autour » se dit <i>around</i>. Regarde bien : les espaces au bord sont plus petits que ceux du milieu.' },
  { title: 'Égalité parfaite', items: ['roux', 'gris', 'noir', 'creme'], edit: ['box'], sol: { box: 'justify-content: space-evenly;' },
    goal: 'Chantilly, la crème de la crème, arrive. Les quatre exigent des espaces parfaitement égaux, murs compris.',
    learn: '<code>space-evenly</code> met exactement le même espace partout : avant le premier, entre chaque élément et après le dernier.',
    props: [{ p: 'justify-content', v: JC }],
    hint: '« Uniformément » se dit <i>evenly</i>.' },
  { title: 'Au ras du parquet', items: ['roux', 'gris'], edit: ['box'], sol: { box: 'align-items: flex-end;' },
    goal: 'Brrr, un courant d’air passe en haut de la pièce. Paprika et Nuage descendent tout en bas, sans bouger de gauche à droite.',
    learn: 'Perpendiculaire à l’axe principal, il y a l’[[Axe secondaire|axe secondaire]] (vertical, ici). Sur cet axe-là, on aligne avec <code>align-items</code>.',
    props: [{ p: 'align-items', v: AI }],
    hint: '<code>justify-content</code> ne marche qu’à l’horizontale ici. Pour la verticale, on aligne les <i>items</i>.' },
  { title: 'La reine au centre', items: ['creme'], edit: ['box'], sol: { box: 'justify-content: center;\nalign-items: center;' },
    goal: 'Chantilly se prend pour la reine du dortoir : elle dort pile au centre, en largeur ET en hauteur.',
    learn: 'Deux axes, deux propriétés : <code>justify-content</code> pour l’axe principal, <code>align-items</code> pour l’axe secondaire. Ce duo est le centrage le plus célèbre du CSS.',
    props: [{ p: 'justify-content', v: JC }, { p: 'align-items', v: AI }],
    hint: 'Deux lignes, chacune terminée par un point-virgule, avec la même valeur.' },
  { title: 'Le monde à l’envers', items: ['roux', 'gris', 'noir'], edit: ['box'], sol: { box: 'flex-direction: row-reverse;' },
    goal: 'Ce soir, on dort dans l’autre sens : la file part de la droite, et l’ordre des chatons s’inverse.',
    learn: '<code>flex-direction</code> choisit le sens de l’axe principal : <code>row</code> (par défaut) de gauche à droite, <code>row-reverse</code> de droite à gauche, <code>column</code> de haut en bas, <code>column-reverse</code> de bas en haut.',
    props: [{ p: 'flex-direction', v: FD }],
    hint: 'On ne touche pas au HTML : on inverse le <i>sens</i> de la rangée (<i>row</i>).' },
  { title: 'La tour de chatons', items: ['roux', 'gris', 'noir'], edit: ['box'], sol: { box: 'flex-direction: column;' },
    goal: 'Les chatons veulent dormir les uns au-dessus des autres, en colonne, contre le mur de gauche.',
    learn: 'Avec <code>column</code>, l’axe principal devient vertical : les éléments s’empilent de haut en bas.',
    props: [{ p: 'flex-direction', v: FD }],
    hint: '« Colonne » se dit <i>column</i>.' },
  { title: 'Les axes ont tourné', items: ['roux', 'gris', 'noir'], edit: ['box'], sol: { box: 'flex-direction: column;\njustify-content: flex-end;' },
    goal: 'Toujours en colonne contre le mur de gauche, mais posés tout en bas. Attention, il y a un piège…',
    learn: 'En <code>column</code>, les axes tournent : <code>justify-content</code> agit maintenant de haut en bas, et <code>align-items</code> de gauche à droite. Les propriétés suivent l’axe, pas l’écran.',
    props: [{ p: 'flex-direction', v: FD }, { p: 'justify-content', v: JC }, { p: 'align-items', v: AI }],
    hint: 'En colonne, l’axe principal est vertical. Pour descendre, c’est donc <code>justify-content</code>.' },
  { title: 'Contre le mur d’en face', items: ['roux', 'gris', 'noir', 'creme'], edit: ['box'], sol: { box: 'flex-direction: column;\njustify-content: center;\nalign-items: flex-end;' },
    goal: 'En colonne, contre le mur de droite, et centrés en hauteur.',
    learn: 'Trois propriétés, mais toujours la même logique : la direction d’abord, puis chaque axe.',
    props: [{ p: 'flex-direction', v: FD }, { p: 'justify-content', v: JC }, { p: 'align-items', v: AI }],
    hint: 'En colonne, « à droite » se règle sur l’axe secondaire, avec <code>align-items</code>.' },
  { title: 'À rebours', items: ['roux', 'gris', 'noir'], edit: ['box'], sol: { box: 'flex-direction: row-reverse;\njustify-content: flex-end;' },
    goal: 'Ordre inversé (Réglisse en premier), mais tout le monde serré contre le mur de gauche.',
    learn: '<code>flex-start</code> et <code>flex-end</code> suivent le sens de l’axe principal. En <code>row-reverse</code>, le début est à droite… donc <code>flex-end</code> envoie à gauche !',
    props: [{ p: 'flex-direction', v: FD }, { p: 'justify-content', v: JC }],
    hint: 'Inverse la rangée, puis envoie tout à la <i>fin</i> de l’axe, qui est maintenant à gauche.' },
  { title: 'La pile qui monte', items: ['roux', 'gris', 'noir', 'creme'], edit: ['box'], sol: { box: 'flex-direction: column-reverse;\nalign-items: center;' },
    goal: 'Les chatons s’empilent depuis le sol : Paprika en bas, Chantilly tout en haut de la pile, au milieu de la pièce.',
    learn: '<code>column-reverse</code> empile de bas en haut : le premier élément du HTML se retrouve en bas.',
    props: [{ p: 'flex-direction', v: FD }, { p: 'align-items', v: AI }],
    hint: 'Une colonne inversée, puis un centrage sur l’axe secondaire (horizontal en colonne).' },
  { title: 'Paprika ronfle', items: ['roux', 'gris', 'noir', 'creme'], edit: ['roux'], fixed: { box: 'justify-content: center;' }, sol: { roux: 'order: 1;' },
    goal: 'Paprika ronfle si fort que les autres l’envoient au bout de la file. Sans toucher au HTML !',
    learn: '<code>order</code> se met sur un enfant. Par défaut, tous les éléments ont <code>order: 0</code> et sont rangés du plus petit nombre au plus grand. Un nombre plus grand envoie donc vers la fin.',
    props: [{ p: 'order', on: 'roux', v: ['-1', '0', '1', '2'] }],
    hint: 'Il suffit que Paprika ait un <code>order</code> plus grand que celui des autres (qui valent 0).' },
  { title: 'Réglisse a peur du noir', items: ['roux', 'gris', 'creme', 'noir'], edit: ['noir'], fixed: { box: 'justify-content: space-around;' }, sol: { noir: 'order: -1;' },
    goal: 'Oui, un chat noir qui a peur du noir. Réglisse veut dormir en premier, près de la veilleuse.',
    learn: '<code>order</code> accepte les nombres négatifs : <code>-1</code> passe avant tous ceux qui sont restés à 0.',
    props: [{ p: 'order', on: 'noir', v: ['-1', '0', '1', '2'] }],
    hint: 'Les autres valent 0. Il faut un nombre plus petit que 0…' },
  { title: 'Nuage fait bande à part', items: ['roux', 'gris', 'noir'], edit: ['gris'], fixed: { box: 'justify-content: space-evenly;' }, sol: { gris: 'align-self: flex-end;' },
    goal: 'Nuage boude. Il reste à sa place dans la file, mais descend seul tout en bas.',
    learn: '<code>align-self</code> se met sur un enfant et remplace, pour lui seul, l’<code>align-items</code> du conteneur.',
    props: [{ p: 'align-self', on: 'gris', v: AI }],
    hint: 'C’est comme <code>align-items</code>, mais en version « moi tout seul » : <i>self</i>.' },
  { title: 'Chantilly s’étale', items: ['roux', 'creme', 'gris'], edit: ['creme'], sol: { creme: 'flex-grow: 1;' },
    goal: 'Chantilly a reçu un coussin XXL et compte bien l’occuper en entier, jusqu’à pousser Nuage contre le mur.',
    learn: '<code>flex-grow</code> dit combien d’espace libre un enfant a le droit d’avaler. À <code>1</code> (et les autres à 0, la valeur par défaut), il prend toute la place qui reste sur l’axe principal.',
    props: [{ p: 'flex-grow', on: 'creme', v: ['0', '1', '2'] }],
    hint: '« Grandir » se dit <i>grow</i>. Une valeur de 1 suffit.' },
  { title: 'Serrés comme des sardines', items: NINE, edit: ['box'], sol: { box: 'flex-wrap: wrap;' },
    goal: 'Neuf chatons sur une seule rangée : ils sont tout écrasés. Autorise-les à passer à la ligne.',
    learn: 'Par défaut, <code>flex-wrap: nowrap</code> garde tout le monde sur une seule ligne, quitte à écraser les éléments. Avec <code>wrap</code>, ceux qui ne tiennent plus passent à la ligne suivante.',
    props: [{ p: 'flex-wrap', v: ['nowrap', 'wrap', 'wrap-reverse'] }],
    hint: '« Envelopper, faire passer à la ligne » se dit <i>wrap</i>.' },
  { title: 'En colonnes, en une seule ligne', items: NINE, edit: ['box'], sol: { box: 'flex-flow: column wrap;' },
    goal: 'Même bande, mais en colonnes : quand une colonne est pleine, on passe à la suivante. Essaie de tout dire en une seule ligne.',
    learn: '<code>flex-flow</code> est un raccourci qui regroupe <code>flex-direction</code> puis <code>flex-wrap</code> : deux valeurs séparées par une espace.',
    props: [{ p: 'flex-flow', v: ['row wrap', 'column wrap', 'row-reverse wrap', 'column nowrap'] }],
    hint: 'D’abord la direction, ensuite le passage à la ligne. (Deux lignes séparées marchent aussi.)' },
  { title: 'Tout le monde en bas', items: NINE, edit: ['box'], fixed: { box: 'flex-wrap: wrap;' }, sol: { box: 'align-content: flex-end;' },
    goal: 'Les deux rangées de chatons veulent dormir en bas de la pièce, l’une juste au-dessus de l’autre.',
    learn: 'Quand il y a plusieurs lignes, <code>align-content</code> range les <i>lignes entières</i> sur l’axe secondaire. <code>align-items</code>, lui, aligne les éléments à l’intérieur de chaque ligne.',
    props: [{ p: 'align-content', v: ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'stretch'] }],
    hint: 'Ce sont les <i>lignes</i> (le contenu) qu’on aligne ici, pas les items.' },
  { title: 'Bulle de confort', items: ['roux', 'gris', 'noir', 'creme'], edit: ['box'], fixed: { box: 'justify-content: center;\nalign-items: center;' }, sol: { box: 'gap: 24px;' },
    goal: 'Les chatons restent au centre, mais chacun exige exactement 24 px entre lui et son voisin. Pas de queue dans la figure !',
    learn: '<code>gap</code> ajoute un espace fixe <i>entre</i> les éléments, jamais contre les bords. <code>row-gap</code> et <code>column-gap</code> le règlent séparément pour chaque direction.',
    props: [{ p: 'gap', v: ['8px', '24px', '40px'] }],
    hint: 'Le mot anglais pour « écart, interstice ». La valeur est donnée dans la consigne.' },
  { title: 'Grand final : la nuit agitée', items: ['roux', 'gris', 'noir', 'creme', 'roux'], edit: ['box', 'noir'],
    sol: { box: 'flex-direction: row-reverse;\njustify-content: space-around;\nalign-items: center;', noir: 'align-self: flex-end;' },
    goal: 'Ordre inversé, de l’air autour de chacun, tous centrés en hauteur… sauf Réglisse, qui dort par terre, tout en bas.',
    learn: 'On mélange tout : le conteneur règle la direction et les deux axes, l’enfant <code>.chaton-noir</code> fait exception avec <code>align-self</code>.',
    props: [{ p: 'flex-direction', v: FD }, { p: 'justify-content', v: JC }, { p: 'align-items', v: AI }, { p: 'align-self', on: 'noir', v: AI }],
    hint: 'Commence par le conteneur (trois propriétés), puis occupe-toi de Réglisse.' },
  { title: 'Grand final : les crèmes d’abord', items: NINE, edit: ['box', 'creme'],
    sol: { box: 'flex-wrap: wrap;\njustify-content: center;\nalign-content: space-evenly;\ngap: 12px;', creme: 'order: -1;' },
    goal: 'Neuf chatons sur plusieurs rangées centrées, l’espace libre partagé à parts égales au-dessus, entre et sous les rangées, un écart de 12 px entre tous les chatons (en largeur comme en hauteur)… et les deux crèmes passent en premier.',
    learn: 'Passage à la ligne, alignement des lignes, écart et ordre : tout le chapitre en un seul niveau.',
    props: [{ p: 'flex-wrap', v: ['wrap'] }, { p: 'justify-content', v: JC }, { p: 'align-content', v: ['flex-start', 'center', 'space-between', 'space-evenly'] }, { p: 'gap', v: ['12px'] }, { p: 'order', on: 'creme', v: ['-1', '1'] }],
    hint: 'Quatre propriétés sur <code>.dortoir</code> (wrap, justify-content, align-content, gap), puis un <code>order</code> négatif pour les crèmes.' },
  { title: 'Grand final : bonne nuit', items: ['roux', 'gris', 'noir', 'creme'], edit: ['box', 'gris'],
    sol: { box: 'flex-direction: column-reverse;\njustify-content: space-between;\nalign-items: flex-end;', gris: 'align-self: center;' },
    goal: 'Une colonne de bas en haut contre le mur de droite, du sol au plafond… sauf Nuage qui s’endort au milieu de la pièce.',
    learn: 'Dernier défi : en colonne, les axes sont tournés, et <code>align-self</code> suit l’axe secondaire, donc l’horizontale.',
    props: [{ p: 'flex-direction', v: FD }, { p: 'justify-content', v: JC }, { p: 'align-items', v: AI }, { p: 'align-self', on: 'gris', v: AI }],
    hint: 'Colonne inversée, <code>space-between</code> pour aller du sol au plafond, <code>flex-end</code> sur l’axe secondaire. Et Nuage se centre tout seul.' },
];

/* ---------------- CSS de l'élève : analyse et application sûres ---------------- */
const BOX_PROPS = ['justify-content', 'align-items', 'align-content', 'flex-direction', 'flex-wrap', 'flex-flow', 'gap', 'row-gap', 'column-gap', 'place-content', 'place-items'];
const KID_PROPS = ['order', 'align-self', 'flex-grow', 'flex-shrink', 'flex-basis', 'flex', 'margin', 'margin-left', 'margin-right', 'margin-top', 'margin-bottom'];
const lev = (a, b) => { const d = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; };
const near = (w, list) => { let best = null, bd = 4; for (const x of list) { const d = lev(w, x); if (d < bd) { bd = d; best = x; } } return best; };
const short = s => { s = String(s).replace(/\s+/g, ' ').trim(); return s.length > 34 ? s.slice(0, 32) + '…' : s; };
function parseDecls(src) {
  const txt = String(src || '').replace(/\/\*[\s\S]*?(?:\*\/|$)/g, ' ');
  const decls = [], warns = [];
  /* sélecteur et accolades recopiés par réflexe : on prévient, puis on les ignore */
  if (/[{}]/.test(txt)) warns.push('Pas besoin du sélecteur ni des accolades <code>{ }</code> : ils sont déjà écrits autour de ta zone. Je les ignore.');
  const chunks = txt.replace(/[^{};]*\{/g, ';').replace(/\}/g, ';').split(';');
  chunks.forEach((raw, i) => {
    const s = raw.trim(); if (!s) return;
    const last = i === chunks.length - 1;
    const m = /^([a-zA-Z-]+)\s*:\s*([\s\S]*)$/.exec(s);
    if (!m) { if (!last || /\n/.test(raw.replace(/\s+$/, ''))) warns.push(`« ${PB.esc(short(s))} » : il manque les deux-points <code>:</code> entre la propriété et sa valeur.`); return; }
    const prop = m[1].toLowerCase(); const val = m[2].trim().replace(/\s*!important\s*$/i, '');
    const nl = /\n\s*[a-zA-Z-]+\s*:/.exec(val);
    if (nl) { warns.push(`Il manque un point-virgule <code>;</code> après « ${PB.esc(short(prop + ': ' + val.slice(0, nl.index)))} ».`); return; }
    if (!val) { if (!last) warns.push(`« ${PB.esc(prop)} » n’a pas de valeur.`); return; }
    if (/[<>\\@]|url\s*\(|expression/i.test(val)) { warns.push(`Valeur refusée pour « ${PB.esc(prop)} ».`); return; }
    decls.push({ prop, val });
  });
  return { decls, warns };
}
function applyDecls(el, decls, allowed, warns, quiet) {
  for (const { prop, val } of decls) {
    if (!allowed.includes(prop)) {
      if (quiet) continue;
      if (prop === 'display') { warns.push('Pas besoin de <code>display</code> : <code>display: flex;</code> est déjà écrit juste au-dessus.'); continue; }
      const g = near(prop, allowed);
      const known = typeof CSS !== 'undefined' && CSS.supports && CSS.supports(prop, 'inherit');
      warns.push(g && !known ? `« ${PB.esc(prop)} » n’existe pas. Tu voulais dire <code>${g}</code> ?`
        : known ? `<code>${PB.esc(prop)}</code> est une vraie propriété, mais elle ne sert pas ici.`
          : `« ${PB.esc(prop)} » : propriété inconnue.`);
      continue;
    }
    el.style.setProperty(prop, val);
    if (!quiet && !el.style.getPropertyValue(prop)) warns.push(`<code>${PB.esc(prop)}</code> n’accepte pas la valeur « ${PB.esc(short(val))} ».`);
  }
}

/* ---------------- styles ---------------- */
const css = `
.${P}{--${P}-floor:light-dark(#ffe9d6,#2b2731);--${P}-plank:light-dark(#f8d9c0,#25212a);--${P}-wall:light-dark(#1d1a1f,#0f0d12);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);grid-template-areas:"bar bar" "left stage";gap:18px 28px;align-items:start}
.${P}-bar{grid-area:bar;display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px}
.${P}-bar .${P}-lvl{font-family:var(--display);font-weight:600;font-size:19px;white-space:nowrap}
.${P}-bar .${P}-done{font-size:14px;font-weight:700;color:var(--soft)}
.${P}-bar .lvlnav{flex:1 1 360px;justify-content:flex-end}
.${P}-bar .lvlnav .lv{width:40px;height:40px;font-size:14px;color:var(--ink)}
.${P}-bar .lvlnav .lv.done{color:#fff;background:var(--mint);border-color:var(--mint)}
.${P}-bar .lvlnav .lv[aria-current=true]{border-color:var(--ink);background:var(--tang-bg);color:var(--ink)}
.${P}-bar .lvlnav .lv.done[aria-current=true]{background:var(--mint);color:#fff}
.${P}-arrows{display:flex;gap:6px}
.${P}-all{display:none}
.${P}-arrows .btn{min-width:44px;padding:6px 12px}
.${P}-left{grid-area:left;display:flex;flex-direction:column;gap:16px}
.${P}-brief h2{font-size:clamp(23px,2.6vw,28px);margin-bottom:6px}
.${P}-brief p{margin:0;font-size:17px;font-weight:600}
.${P}-brief .${P}-kick{font-weight:700;font-size:13.5px;color:var(--soft);text-transform:uppercase;letter-spacing:.04em;margin-bottom:4px}
.${P}-learn{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;font-size:15.5px}
.${P}-learn>p{margin:0 0 8px}
.${P}-props{display:grid;gap:8px}
.${P}-prop{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.${P}-prop>code{font-weight:700;color:var(--tang-d);margin-right:2px}
.${P}-prop .chip{min-height:40px;font-family:var(--mono);font-size:13px;font-weight:600;padding:6px 10px}
.${P}-prop .chip:hover{border-color:var(--ink)}
.${P}-code{background:var(--code-bg);color:var(--code-ink);border:1px solid #0f0d12;border-radius:14px;padding:10px 0;font:15px/1.6 var(--mono)}
.${P}-rule+.${P}-rule{margin-top:8px}
.${P}-ln{padding:0 16px;white-space:pre-wrap;overflow-wrap:anywhere}
.${P}-ln.${P}-fixed{opacity:.62}
.${P}-edh{position:relative;margin:3px 12px 3px 26px}
.${P}-code .ed{min-height:0;background:#ffffff10;border-radius:10px;font-size:15px}
.${P}-code .ed pre,.${P}-code .ed textarea{padding:7px 10px}
.${P}-ph{position:absolute;left:11px;top:7px;color:#9a94a0;font-style:italic;pointer-events:none;font-size:14px}
.${P}-warn{display:grid;gap:4px;font-size:14.5px;font-weight:600}
.${P}-warn p{margin:0;padding:6px 12px;border-radius:12px;background:var(--pink-bg)}
.${P}-warn:empty{display:none}
.${P}-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.${P}-actions .grow{flex:1 1 auto}
.${P}-hint{padding:10px 14px;border-radius:14px;background:var(--sun-bg);font-size:15.5px}
.${P}-fb{display:grid;grid-template-columns:58px minmax(0,1fr);gap:10px;align-items:center;padding:8px 14px;border-radius:14px;background:var(--card2);font-weight:700;font-size:15.5px}
.${P}-fb svg{width:58px;height:58px}
.${P}-fb.win{background:var(--mint-bg)}
.${P}-kbd{font-size:13px;color:var(--soft);font-weight:600}
.${P}-stage{grid-area:stage;position:sticky;top:82px;display:flex;flex-direction:column;gap:8px}
.${P}-room{position:relative;height:400px;border:2px solid var(--${P}-wall);border-radius:14px;overflow:hidden;background:repeating-linear-gradient(0deg,var(--${P}-floor) 0 34px,var(--${P}-plank) 34px 37px)}
.${P}-deco{position:absolute;inset:0;pointer-events:none}
.${P}-deco svg{position:absolute;opacity:.5}
.${P}-layer{position:absolute;inset:12px}
.${P}-box,.${P}-targets{display:flex}
.${P}-box{visibility:hidden}
.${P}-slot,.${P}-cush{width:var(--k,64px);height:var(--k,64px);flex-shrink:1}
.${P}-cush{position:relative;border:2px solid ${O};border-radius:42% 42% 38% 38%;box-shadow:inset 0 -6px 0 #00000026}
.${P}-cush::before{content:"";position:absolute;inset:5px;border:2px dashed #ffffffb3;border-radius:inherit}
.${P}-cush.c-noir::before{border-color:#cdc7bf}
.${P}-cush.c-roux{background:#ff9a52}.${P}-cush.c-gris{background:#b6b0ba}.${P}-cush.c-noir{background:#4c4654}.${P}-cush.c-creme{background:#ffd8a8}
.${P}-sprites{pointer-events:none}
.${P}-kit{position:absolute;left:0;top:0;display:grid;place-items:center}
.${P}-anim .${P}-kit{transition:transform .6s cubic-bezier(.4,1.5,.5,1),width .6s ease,height .6s ease}
.${P}-kitsvg{display:block;overflow:visible}
.${P}-kit .${P}-tail{transform-origin:68px 84px;animation:${P}-tail 2.6s ease-in-out infinite}
.${P}-kit .${P}-lids{transform-origin:50px 37px;transform:scaleY(0);animation:${P}-blink 4.6s infinite}
.${P}-kit:nth-child(2n) .${P}-tail{animation-duration:3.1s;animation-delay:-.8s}
.${P}-kit:nth-child(3n) .${P}-lids{animation-delay:-1.9s}
.${P}-kit:nth-child(2n) .${P}-lids{animation-delay:-3.1s}
.${P}-sleep{display:none}
.${P}-z{position:absolute;right:4%;top:-6%;font:600 calc(var(--k,64px)*.26)/1 var(--display);color:var(--ink);opacity:0;pointer-events:none}
.${P}-won .${P}-eyes{display:none}
.${P}-won .${P}-sleep{display:inline}
.${P}-won .${P}-head{transform-origin:50px 60px;transform:rotate(-7deg) translateY(2px)}
.${P}-won .${P}-tail{animation:none}
.${P}-won .${P}-body{transform-origin:50px 95px;animation:${P}-breath 2.4s ease-in-out infinite}
.${P}-won .${P}-z{animation:${P}-z 2.4s ease-out infinite}
.${P}-won .${P}-z+.${P}-z{animation-delay:.8s;right:-6%;font-size:calc(var(--k,64px)*.2)}
.${P}-won .${P}-z+.${P}-z+.${P}-z{animation-delay:1.6s;right:10%;font-size:calc(var(--k,64px)*.17)}
.${P}-night{position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,#4b3a9a00 20%,#2b1f6a5c);opacity:0;transition:opacity .8s;pointer-events:none}
.${P}-won .${P}-night{opacity:1}
.${P}-status{margin:0;font-weight:700;font-size:15px;color:var(--soft);display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.${P}-status b{color:var(--ink)}
.${P}-legend{display:inline-flex;gap:6px;align-items:center;font-weight:700}
.${P}-legend i{width:16px;height:16px;border-radius:6px;border:2px solid ${O};display:inline-block}
@keyframes ${P}-tail{0%,100%{transform:rotate(0)}50%{transform:rotate(12deg)}}
@keyframes ${P}-blink{0%,93%,100%{transform:scaleY(0)}96%{transform:scaleY(1)}}
@keyframes ${P}-breath{0%,100%{transform:scale(1)}50%{transform:scale(1.04,.97)}}
@keyframes ${P}-z{0%{opacity:0;transform:translate(0,6px) scale(.6)}25%{opacity:1}100%{opacity:0;transform:translate(10px,-22px) scale(1.1)}}
@media(max-width:900px){
  .${P}{grid-template-columns:minmax(0,1fr);grid-template-areas:"bar" "brief" "stage" "work";gap:14px}
  .${P}-left{display:contents}
  .${P}-brief{grid-area:brief}.${P}-work{grid-area:work}
  .${P}-stage{position:static}
  .${P}-bar .lvlnav{justify-content:flex-start;flex-basis:100%;display:none}
  .${P}-bar.open .lvlnav{display:flex}
  .${P}-all{display:inline-flex;margin-left:auto}
}
.${P}-work{display:flex;flex-direction:column;gap:12px}
@media(max-width:520px){.${P}-code{font-size:14px}.${P}-edh{margin-left:18px;margin-right:8px}.${P}-ln{padding:0 10px}.${P}-room{border-radius:14px}}
@media(prefers-reduced-motion:reduce){
  .${P}-anim .${P}-kit,.${P}-night{transition:none}
  .${P}-kit .${P}-tail,.${P}-kit .${P}-lids,.${P}-won .${P}-body{animation:none}
  .${P}-won .${P}-z{animation:none;opacity:1}
}`;
const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

/* décor du dortoir : quelques empreintes et une veilleuse, discrets */
const DECO = `<svg viewBox="0 0 40 40" style="width:28px;left:6%;bottom:8%;transform:rotate(-20deg)">${PB.paw('#e9b48f', '').replace(/<\/?svg[^>]*>/g, '')}</svg>
<svg viewBox="0 0 40 40" style="width:24px;left:13%;bottom:17%;transform:rotate(-8deg)">${PB.paw('#e9b48f', '').replace(/<\/?svg[^>]*>/g, '')}</svg>
<svg viewBox="0 0 40 40" style="width:26px;right:9%;top:10%;transform:rotate(160deg)">${PB.paw('#e9b48f', '').replace(/<\/?svg[^>]*>/g, '')}</svg>`;

/* ---------------- montage du jeu ---------------- */
const SEL = k => k === 'box' ? '.dortoir' : '.chaton-' + k;
const loadState = () => { const g = PB.gameState('flex'); return { done: Array.isArray(g && g.done) ? g.done.slice() : [], cur: g && Number.isInteger(g.cur) ? g.cur : 0, code: (g && g.code) || {} }; };
const SEP = '\u0001';

function mount(host, api) {
  const st8 = loadState();
  const persist = () => api.gameState('flex', { done: st8.done, cur: st8.cur, code: st8.code });
  host.innerHTML = `<div class="${P}" data-won="0">
    <nav class="${P}-bar" aria-label="Niveaux du dortoir">
      <span class="${P}-lvl"></span><span class="${P}-done"></span>
      <span class="${P}-arrows"><button type="button" class="btn small ghost" data-prev aria-label="Niveau précédent">←</button><button type="button" class="btn small ghost" data-next aria-label="Niveau suivant">→</button></span>
      <button type="button" class="btn small ${P}-all" data-all aria-expanded="false">Tous les niveaux</button>
      <div class="lvlnav" id="${P}-lvls"></div>
    </nav>
    <div class="${P}-left">
      <section class="${P}-brief" aria-live="polite"></section>
      <section class="${P}-work">
        <div class="${P}-learn"></div>
        <div class="${P}-code"></div>
        <div class="${P}-warn" aria-live="polite"></div>
        <div class="${P}-actions"><button type="button" class="btn small" data-hint>Indice</button><button type="button" class="btn small ghost" data-reset>Recommencer</button><span class="grow"></span><button type="button" class="btn main" data-go>Niveau suivant →</button></div>
        <div class="${P}-hint hidden"></div>
        <div class="${P}-fb"></div>
        <p class="${P}-kbd">Astuce clavier : <kbd>Ctrl</kbd> + <kbd>Entrée</kbd> dans l’éditeur passe au niveau suivant une fois le niveau réussi.</p>
      </section>
    </div>
    <section class="${P}-stage" aria-label="Le dortoir">
      <div class="${P}-room" role="img"><div class="${P}-deco">${DECO}</div><div class="${P}-layer ${P}-targets"></div><div class="${P}-layer ${P}-box dortoir"></div><div class="${P}-night"></div><div class="${P}-layer ${P}-sprites"></div></div>
      <p class="${P}-status"></p>
    </section>
  </div>`;
  const $ = s => host.querySelector(s);
  const root = $('.' + P), room = $(`.${P}-room`), box = $(`.${P}-box`), tg = $(`.${P}-targets`), spr = $(`.${P}-sprites`);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let L, eds = {}, slots = [], cushes = [], sprites = [], won = false, winT, warnT, raf;

  /* taille de la pièce et des chatons, selon la largeur disponible */
  const sizeRoom = () => {
    const w = room.clientWidth; if (!w) return;
    const k = Math.max(44, Math.min(96, Math.floor((w - 24) / 8.2)));
    const h = Math.max(290, Math.min(420, Math.round(w * 0.7)));
    room.style.setProperty('--k', k + 'px'); room.style.height = h + 'px';
  };
  const ro = new ResizeObserver(() => { if (!room.isConnected) { ro.disconnect(); return; } sizeRoom(); schedule(); });
  ro.observe(room);

  const drawNav = () => {
    $('.lvlnav').innerHTML = LEVELS.map((l, i) => `<button type="button" class="lv ${st8.done.includes(i) ? 'done' : ''}" aria-current="${i === st8.cur}" data-lv="${i}" aria-label="Niveau ${i + 1}${st8.done.includes(i) ? ' (réussi)' : ''} : ${PB.esc(l.title)}" title="${PB.esc(l.title)}">${i + 1}</button>`).join('');
    $(`.${P}-lvl`).textContent = `Niveau ${st8.cur + 1} / ${LEVELS.length}`;
    $(`.${P}-done`).textContent = `${st8.done.length} réussi${st8.done.length > 1 ? 's' : ''}`;
    $('[data-prev]').disabled = st8.cur === 0;
    $('[data-next]').disabled = st8.cur === LEVELS.length - 1;
  };
  host.querySelector('.lvlnav').addEventListener('click', e => { const b = e.target.closest('[data-lv]'); if (!b) return; $(`.${P}-bar`).classList.remove('open'); $('[data-all]').setAttribute('aria-expanded', 'false'); go(+b.dataset.lv); });
  $('[data-all]').setAttribute('aria-controls', `${P}-lvls`);
  $('[data-all]').onclick = e => { const o = $(`.${P}-bar`).classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); };
  $('[data-prev]').onclick = () => go(st8.cur - 1);
  $('[data-next]').onclick = () => go(st8.cur + 1);

  const kidsOf = (list, kind) => list.filter(x => x.dataset.kind === kind);

  /* applique : solution sur les coussins, code de l'élève sur les places */
  const applyTargets = () => {
    const fx = L.fixed || {}, sol = L.sol || {};
    tg.removeAttribute('style'); applyDecls(tg, parseDecls(fx.box).decls, BOX_PROPS, [], true); applyDecls(tg, parseDecls(sol.box).decls, BOX_PROPS, [], true);
    for (const c of cushes) { c.removeAttribute('style'); const k = c.dataset.kind; applyDecls(c, parseDecls(fx[k]).decls, KID_PROPS, [], true); applyDecls(c, parseDecls(sol[k]).decls, KID_PROPS, [], true); }
  };
  const applyUser = () => {
    const fx = L.fixed || {}, warns = [];
    box.removeAttribute('style'); slots.forEach(s => s.removeAttribute('style'));
    applyDecls(box, parseDecls(fx.box).decls, BOX_PROPS, [], true);
    for (const s of slots) applyDecls(s, parseDecls(fx[s.dataset.kind]).decls, KID_PROPS, [], true);
    for (const k of L.edit) {
      const r = parseDecls(eds[k].value); warns.push(...r.warns);
      if (k === 'box') applyDecls(box, r.decls, BOX_PROPS, warns);
      else { const ks = kidsOf(slots, k); ks.forEach((s, i) => applyDecls(s, r.decls, KID_PROPS, i ? [] : warns)); }
    }
    clearTimeout(warnT);
    const wEl = $(`.${P}-warn`);
    const uniq = [...new Set(warns)];
    if (!uniq.length) wEl.innerHTML = '';
    else warnT = setTimeout(() => { wEl.innerHTML = uniq.map(w => `<p>${w}</p>`).join(''); }, 700);
    schedule();
  };
  const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(place); };

  /* positionne les chatons visibles sur leurs places mesurées, puis vérifie */
  function place() {
    if (!room.isConnected || !L) return;
    const br = box.getBoundingClientRect();
    slots.forEach((s, i) => {
      const r = s.getBoundingClientRect(), sp = sprites[i];
      sp.style.transform = `translate(${(r.left - br.left).toFixed(1)}px, ${(r.top - br.top).toFixed(1)}px)`;
      sp.style.width = r.width + 'px'; sp.style.height = r.height + 'px';
      const svg = sp.firstElementChild, sz = Math.max(8, Math.min(r.width, r.height) * 0.92);
      svg.style.width = sz + 'px'; svg.style.height = sz + 'px';
    });
    evaluate();
  }
  function countPlaced() {
    const used = new Set(); let n = 0;
    const tr = cushes.map(c => c.getBoundingClientRect());
    for (const s of slots) {
      const r = s.getBoundingClientRect();
      const j = cushes.findIndex((c, ci) => !used.has(ci) && c.dataset.kind === s.dataset.kind && Math.abs(tr[ci].left - r.left) <= 3 && Math.abs(tr[ci].top - r.top) <= 3 && Math.abs(tr[ci].width - r.width) <= 3 && Math.abs(tr[ci].height - r.height) <= 3);
      if (j >= 0) { used.add(j); n++; }
    }
    return n;
  }
  const fb = (mood, html, win) => { const f = $(`.${P}-fb`); f.classList.toggle('win', !!win); f.innerHTML = `${PB.cat(mood)}<span>${html}</span>`; };
  const WIN = ['Chut… tout le monde dort. Bravo !', 'Ronron général : c’est parfait.', 'Extinction des feux, mission réussie.', 'Pas un miaulement : tu as tout bon.', 'Les chatons rêvent déjà de croquettes. Bien joué !'];
  function evaluate() {
    const n = countPlaced(), tot = slots.length, all = n === tot;
    root.dataset.won = all ? '1' : '0';
    const w = tot > 1 ? 'chatons' : 'chaton';
    $(`.${P}-status`).innerHTML = `<span><b>${n} / ${tot}</b> ${w} sur ${tot > 1 ? 'leur' : 'son'} coussin</span>`;
    if (all && !won) {
      won = true;
      if (!st8.done.includes(st8.cur)) { st8.done.push(st8.cur); st8.done.sort((a, b) => a - b); persist(); drawNav(); }
      clearTimeout(winT);
      winT = setTimeout(() => {
        if (!won) return;
        room.classList.add(`${P}-won`); api.celebrate(room);
        const last = st8.cur === LEVELS.length - 1;
        fb('happy', PB.pick(WIN) + (last ? ' Tu as terminé le dortoir : Flexbox n’a plus de secret pour toi !' : ''), true);
        const g = $('[data-go]'); g.classList.add('main');
      }, reduced() ? 0 : 650);
    } else if (!all) {
      if (won) { won = false; clearTimeout(winT); room.classList.remove(`${P}-won`); $('[data-go]').classList.remove('main'); }
      const any = L.edit.some(k => eds[k] && eds[k].value.trim());
      fb(any ? 'think' : '', any ? (n ? `Encore ${tot - n} ${tot - n > 1 ? 'chatons' : 'chaton'} à coucher. Tu chauffes !` : 'Les chatons bougent, mais pas encore au bon endroit. Regarde les coussins.') : 'Écris tes propriétés dans l’éditeur : les chatons bougent pendant que tu tapes.');
    }
  }

  /* insertion d'une propriété depuis une pastille */
  const setDecl = (k, prop, val) => {
    const ed = eds[k]; if (!ed) return;
    let v = ed.value;
    const re = new RegExp('(^|[;\\n])([ \\t]*)' + prop.replace(/[-]/g, '\\-') + '\\s*:[^;\\n]*;?', 'i');
    if (re.test(v)) v = v.replace(re, (m, a, b) => `${a}${b}${prop}: ${val};`);
    else { v = v.replace(/\s+$/, ''); if (v && !/;$/.test(v)) v += ';'; v = (v ? v + '\n' : '') + `${prop}: ${val};`; }
    ed.value = v; onEdit();
  };
  const onEdit = () => {
    st8.code[st8.cur] = L.edit.map(k => eds[k].value).join(SEP); persist();
    L.edit.forEach(k => { const ph = host.querySelector(`[data-ph="${k}"]`); if (ph) ph.classList.toggle('hidden', !!eds[k].value); });
    applyUser();
  };

  function go(i) {
    if (i < 0 || i >= LEVELS.length) return;
    st8.cur = i; persist();
    L = LEVELS[i]; won = false; clearTimeout(winT);
    root.dataset.won = '0';
    room.classList.remove(`${P}-won`, `${P}-anim`);
    drawNav();
    $(`.${P}-brief`).innerHTML = `<div class="${P}-kick">Niveau ${i + 1}${st8.done.includes(i) ? ' · réussi ✓' : ''}</div><h2>${PB.esc(L.title)}</h2><p>${api.rich(fr(L.goal))}</p>`;
    room.setAttribute('aria-label', `Le dortoir : ${L.items.length} chaton${L.items.length > 1 ? 's' : ''} et autant de coussins de la même couleur.`);
    /* explication + pastilles */
    const props = (L.props || []).filter(p => L.edit.includes(p.on || 'box'));
    $(`.${P}-learn`).innerHTML = `<p>${api.rich(fr(L.learn))}</p>${props.length ? `<div class="${P}-props">${props.map(p => `<div class="${P}-prop" role="group" aria-label="Valeurs de ${p.p}"><code>${p.p}</code>${p.v.map(v => `<button type="button" class="chip" data-on="${p.on || 'box'}" data-p="${p.p}" data-v="${PB.esc(v)}" title="Insérer ${p.p}: ${PB.esc(v)};">${PB.esc(v)}</button>`).join('')}</div>`).join('')}</div><p class="muted" style="margin:8px 0 0;font-size:14px">Clique sur une valeur pour l’essayer (elle s’écrit dans l’éditeur).</p>` : ''}`;
    /* code */
    const saved = String(st8.code[i] ?? '').split(SEP);
    const fx = L.fixed || {};
    const blocks = [];
    const ruleKeys = ['box', ...Object.keys(fx).filter(k => k !== 'box' && !L.edit.includes(k)), ...L.edit.filter(k => k !== 'box')];
    for (const k of ruleKeys) {
      const fixedLines = (k === 'box' ? 'display: flex;\n' : '') + (fx[k] ? fx[k] + '\n' : '');
      blocks.push(`<div class="${P}-rule"><div class="${P}-ln">${api.hl(SEL(k) + ' {', 'css')}</div>${fixedLines.trim().split('\n').filter(Boolean).map(l => `<div class="${P}-ln ${P}-fixed">${api.hl('  ' + l, 'css')}</div>`).join('')}${L.edit.includes(k) ? `<div class="${P}-edh" data-ed="${k}"></div>` : ''}<div class="${P}-ln">}</div></div>`);
    }
    $(`.${P}-code`).innerHTML = blocks.join('');
    eds = {};
    L.edit.forEach((k, j) => {
      const h = host.querySelector(`[data-ed="${k}"]`);
      eds[k] = api.editor(h, { lang: 'css', value: saved[j] || '', minLines: L.edit.length > 1 ? 2 : 3, label: `Propriétés CSS de ${SEL(k)}`, onInput: onEdit, onRun: () => { if (won) go(Math.min(st8.cur + 1, LEVELS.length - 1)); } });
      h.insertAdjacentHTML('beforeend', `<span class="${P}-ph ${saved[j] ? 'hidden' : ''}" data-ph="${k}" aria-hidden="true">tape ici…</span>`);
    });
    $(`.${P}-hint`).classList.add('hidden'); $(`.${P}-hint`).innerHTML = '';
    $(`.${P}-warn`).innerHTML = '';
    const g = $('[data-go]');
    const last = i === LEVELS.length - 1;
    g.textContent = last ? 'Jeu suivant : la chatterie Grid →' : 'Niveau suivant →';
    g.classList.remove('main');
    /* scène */
    tg.innerHTML = L.items.map(k => `<div class="${P}-cush c-${k}" data-kind="${k}"></div>`).join('');
    box.innerHTML = L.items.map(k => `<div class="${P}-slot chaton-${k}" data-kind="${k}"></div>`).join('');
    spr.innerHTML = L.items.map(k => `<div class="${P}-kit" data-kind="${k}">${kitten(k)}<span class="${P}-z" aria-hidden="true">z</span><span class="${P}-z" aria-hidden="true">z</span><span class="${P}-z" aria-hidden="true">z</span></div>`).join('');
    cushes = [...tg.children]; slots = [...box.children]; sprites = [...spr.children];
    sizeRoom(); applyTargets(); applyUser();
    cancelAnimationFrame(raf); place();
    requestAnimationFrame(() => requestAnimationFrame(() => room.classList.add(`${P}-anim`)));
  }

  host.querySelector(`.${P}-learn`).addEventListener('click', e => { const c = e.target.closest('.chip[data-p]'); if (c) setDecl(c.dataset.on, c.dataset.p, c.dataset.v); });
  $('[data-hint]').onclick = () => { const h = $(`.${P}-hint`); h.innerHTML = `<b>Indice :</b> ${api.rich(fr(L.hint))} <button type="button" class="btn small ghost" data-sol style="margin-left:6px">Voir une solution</button>`; h.classList.remove('hidden'); };
  $(`.${P}-hint`).addEventListener('click', e => {
    const b = e.target.closest('[data-sol]'); if (!b) return;
    if (!b.dataset.armed) { b.dataset.armed = 1; b.textContent = 'Sûre ? Clique encore'; return; }
    L.edit.forEach(k => { eds[k].value = L.sol[k] || ''; }); onEdit();
    b.remove();
  });
  const rb = $('[data-reset]');
  rb.onclick = () => {
    if (!rb.dataset.armed) { rb.dataset.armed = 1; rb.textContent = 'Sûre ? Clique encore'; setTimeout(() => { delete rb.dataset.armed; rb.textContent = 'Recommencer'; }, 3000); return; }
    delete rb.dataset.armed; rb.textContent = 'Recommencer';
    L.edit.forEach(k => { eds[k].value = ''; }); onEdit();
  };
  $('[data-go]').onclick = () => { if (st8.cur === LEVELS.length - 1) location.hash = 'c-grid'; else go(st8.cur + 1); };

  go(Math.min(Math.max(0, st8.cur), LEVELS.length - 1));
}

PB.chapter({
  id: 'flex', order: 25, glyph: '⇆', color: '#ff9fbc',
  title: 'Le dortoir Flexbox',
  subtitle: 'Un jeu pour maîtriser Flexbox en couchant des chatons.',
  intro: 'C’est l’heure de la sieste ! Écris du CSS Flexbox pour envoyer chaque chaton sur le coussin de sa couleur. Les chatons bougent en direct pendant que tu tapes.',
  badge: `Jeu · ${LEVELS.length} niveaux`, near: 'css', levels: LEVELS,
  mount,
  progress(S) { const g = S.games && S.games.flex; return g && Array.isArray(g.done) ? Math.min(1, g.done.length / LEVELS.length) : 0; },
});

/* lexique : seulement les termes absents */
const has = t => PB.glossary.some(g => [g.term, ...(g.also || [])].some(x => x.toLowerCase() === t.toLowerCase()));
PB.terms([
  { term: 'Axe principal', cat: 'CSS', also: ['main axis'], def: 'En Flexbox, la direction dans laquelle les éléments sont rangés : horizontale par défaut (<code>flex-direction: row</code>), verticale en <code>column</code>. <code>justify-content</code> aligne sur cet axe.', say: '« Sur le main axis, mets-les en space-between. »' },
  { term: 'Axe secondaire', cat: 'CSS', also: ['cross axis', 'axe transversal'], def: 'En Flexbox, l’axe perpendiculaire à l’axe principal (vertical par défaut). <code>align-items</code>, <code>align-self</code> et <code>align-content</code> alignent sur cet axe.', say: '« Centre-les sur le cross axis avec align-items. »' },
].filter(t => !has(t.term)));
})();
