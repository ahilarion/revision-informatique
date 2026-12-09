/* Jeu : La chatterie Grid — écrire des propriétés CSS Grid pour poser chaque meuble sur son emplacement.
   Même principe que le dortoir Flexbox : deux grilles identiques superposées. .grd-targets reçoit la solution et
   dessine les emplacements en pointillés ; .grd-box reçoit le code de l'élève (element.style, propriétés filtrées)
   et contient des places invisibles. Les meubles visibles glissent vers la position mesurée de leur place.
   Les cases et les numéros de lignes sont dessinés d'après les pistes calculées de la grille de l'élève. */
(function () {
'use strict';
const P = 'grd';
const O = '#2a1a33';
const fr = s => String(s || '').replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ');

/* ---------------- le mobilier ---------------- */
const ST = `stroke="${O}" stroke-width="4" stroke-linejoin="round"`;
const ITEMS = {
  panier: { name: 'le panier', tint: '#fff1c9', col: '#ffc847', vb: '0 0 100 92', svg: `<ellipse cx="50" cy="40" rx="38" ry="13" fill="#ff8fab" ${ST}/><path d="M8 42 h84 l-9 36 q-1.5 7 -8 7 h-50 q-6.5 0 -8 -7 Z" fill="#ffc847" ${ST}/><path d="M15 57 h70 M18 71 h64 M31 45 l3 38 M50 45 v39 M69 45 l-3 38" stroke="#c98a12" stroke-width="3" stroke-linecap="round"/><path d="M8 42 h84" stroke="${O}" stroke-width="4" stroke-linecap="round"/>` },
  arbre: { name: 'l’arbre à chat', tint: '#efe6ff', col: '#c7a6ff', vb: '0 0 84 124', svg: `<rect x="20" y="20" width="13" height="88" fill="#f0d2a4" ${ST}/><path d="M20 34 h13 M20 47 h13 M20 60 h13 M20 73 h13 M20 86 h13" stroke="#c9945a" stroke-width="3"/><rect x="53" y="58" width="13" height="50" fill="#f0d2a4" ${ST}/><path d="M53 72 h13 M53 86 h13" stroke="#c9945a" stroke-width="3"/><rect x="6" y="106" width="72" height="13" rx="5" fill="#c7a6ff" ${ST}/><rect x="4" y="10" width="50" height="13" rx="5" fill="#c7a6ff" ${ST}/><rect x="42" y="50" width="38" height="12" rx="5" fill="#c7a6ff" ${ST}/><path d="M48 23 v14" stroke="${O}" stroke-width="2.5"/><circle cx="48" cy="42" r="5.5" fill="#ff8fab" stroke="${O}" stroke-width="3"/>` },
  gamelle: { name: 'la gamelle', tint: '#e1f3ff', col: '#6ec6ff', vb: '0 0 100 82', svg: `<g fill="#c9814a" stroke="${O}" stroke-width="3"><circle cx="32" cy="38" r="8"/><circle cx="68" cy="38" r="8"/><circle cx="50" cy="30" r="8.5"/><circle cx="41" cy="40" r="8"/><circle cx="59" cy="40" r="8"/></g><path d="M8 44 h84 l-10 26 q-2 7 -9 7 h-46 q-7 0 -9 -7 Z" fill="#6ec6ff" ${ST}/><path d="M38 60 q10 -8 20 0 q-10 8 -20 0 Z M58 60 l7 -5 v10 Z" fill="#fff"/><path d="M8 44 h84" stroke="${O}" stroke-width="4" stroke-linecap="round"/>` },
  griffoir: { name: 'le griffoir', tint: '#ffe3ec', col: '#ff8fab', vb: '0 0 124 72', svg: `<rect x="6" y="12" width="112" height="48" rx="12" fill="#ff8fab" ${ST}/><path d="M24 16 l-6 40 M40 16 l-6 40 M56 16 l-6 40 M72 16 l-6 40 M88 16 l-6 40 M104 16 l-6 40" stroke="#d9476f" stroke-width="3.5" stroke-linecap="round"/><path d="M50 26 l18 18 M58 24 l18 18 M66 22 l18 18" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>` },
  coussin: { name: 'le coussin', tint: '#f1e9ff', col: '#c7a6ff', vb: '0 0 100 80', svg: `<path d="M14 16 Q50 4 86 16 Q97 40 86 64 Q50 76 14 64 Q3 40 14 16 Z" fill="#c7a6ff" ${ST}/><path d="M21 22 Q50 13 79 22 Q87 40 79 58 Q50 67 21 58 Q13 40 21 22 Z" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 5" opacity=".9"/><circle cx="50" cy="40" r="5.5" fill="#9b7ad9" stroke="${O}" stroke-width="3"/>` },
  pelote: { name: 'la pelote', tint: '#dcf7ee', col: '#3fd8b0', vb: '0 0 100 100', svg: `<path d="M72 70 q20 6 16 24" fill="none" stroke="#0f9f7c" stroke-width="4" stroke-linecap="round"/><circle cx="46" cy="48" r="34" fill="#3fd8b0" ${ST}/><path d="M18 36 q28 12 56 0 M13 53 q33 16 66 0 M22 70 q24 11 48 0 M34 17 q-13 31 5 63 M58 16 q15 32 -3 64" fill="none" stroke="#0f9f7c" stroke-width="3.5" stroke-linecap="round"/>` },
};
const icon = k => `<svg viewBox="${ITEMS[k].vb}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${ITEMS[k].svg}</svg>`;
const FURS = [['#ff9a52', '#ffe9d6'], ['#b9b3c4', '#f1eef5'], ['#4a3d55', '#6d5c7b'], ['#ffd8a8', '#fff5e8']];
const head = i => {
  const [f, b] = FURS[i % 4], e = i % 4 === 2 ? '#ffd84d' : O;
  return `<svg viewBox="0 0 100 78" aria-hidden="true"><path d="M20 40 L23 6 L46 24 Z M80 40 L77 6 L54 24 Z" fill="${f}" ${ST}/><path d="M26 29 L27 15 L38 24 Z M74 29 L73 15 L62 24 Z" fill="#ffb0c4"/><ellipse cx="50" cy="46" rx="33" ry="27" fill="${f}" ${ST}/><ellipse cx="50" cy="58" rx="13" ry="9" fill="${b}"/><path d="M33 46 q6 -7 12 0 M55 46 q6 -7 12 0" fill="none" stroke="${e}" stroke-width="4" stroke-linecap="round"/><circle cx="29" cy="56" r="5" fill="#ff8fab" opacity=".6"/><circle cx="71" cy="56" r="5" fill="#ff8fab" opacity=".6"/><path d="M46 53 h8 l-4 4.5 Z" fill="#ff6f91"/><path d="M43 60 q3.5 4 7 0 q3.5 4 7 0" fill="none" stroke="${O}" stroke-width="2.6" stroke-linecap="round"/></svg>`;
};

/* ---------------- les niveaux ---------------- */
const T43 = 'grid-template-columns: repeat(4, 1fr);\ngrid-template-rows: repeat(3, 1fr);';
const T33 = 'grid-template-columns: repeat(3, 1fr);\ngrid-template-rows: repeat(3, 1fr);';
const T32 = 'grid-template-columns: repeat(3, 1fr);\ngrid-template-rows: repeat(2, 1fr);';
const SIX = ['coussin', 'panier', 'gamelle', 'pelote', 'griffoir', 'coussin'];
const LEVELS = [
  { title: 'La gamelle en place', items: ['gamelle'], fixed: { box: T43 }, edit: ['gamelle'], sol: { gamelle: 'grid-column: 3;' },
    goal: 'La chatterie est une grille de 4 colonnes sur 3 rangées. Pose la gamelle dans la 3ᵉ colonne.',
    learn: 'Les cases sont délimitées par des [[Ligne de grille|lignes de grille]] numérotées à partir de 1 (regarde les petits numéros au bord). <code>grid-column: 3</code> place l’objet à partir de la ligne verticale n° 3, donc dans la 3ᵉ colonne.',
    props: [{ p: 'grid-column', on: 'gamelle', v: ['1', '2', '3', '4'] }],
    hint: 'Une seule ligne : <code>grid-column</code> suivi du numéro de la colonne.' },
  { title: 'Le panier dans son coin', items: ['panier'], fixed: { box: T43 }, edit: ['panier'], sol: { panier: 'grid-column: 4;\ngrid-row: 2;' },
    goal: 'Le panier va contre le mur de droite, dans la rangée du milieu.',
    learn: '<code>grid-row</code> fait la même chose pour les rangées : les lignes horizontales sont numérotées de haut en bas.',
    props: [{ p: 'grid-column', on: 'panier', v: ['1', '2', '3', '4'] }, { p: 'grid-row', on: 'panier', v: ['1', '2', '3'] }],
    hint: 'Deux propriétés : la colonne (la dernière) et la rangée (celle du milieu).' },
  { title: 'Le griffoir prend ses aises', items: ['griffoir'], fixed: { box: T43 }, edit: ['griffoir'], sol: { griffoir: 'grid-column: 2 / 4;\ngrid-row: 3;' },
    goal: 'Le griffoir est long : il occupe la 2ᵉ et la 3ᵉ colonne de la rangée du bas.',
    learn: 'Avec deux numéros séparés par une barre oblique, on donne la ligne de début <i>et</i> la ligne de fin. <code>grid-column: 2 / 4</code> occupe les colonnes 2 et 3 : on s’arrête <i>sur</i> la ligne 4.',
    props: [{ p: 'grid-column', on: 'griffoir', v: ['1 / 3', '2 / 4', '3 / 5'] }, { p: 'grid-row', on: 'griffoir', v: ['1', '2', '3'] }],
    hint: 'La ligne de fin, c’est celle <i>après</i> la dernière colonne occupée. Regarde les numéros en haut.' },
  { title: 'Span, la patte qui s’étire', items: ['griffoir'], fixed: { box: T43 }, edit: ['griffoir'], sol: { griffoir: 'grid-column: 2 / span 3;' },
    goal: 'Le griffoir s’étire maintenant sur trois colonnes, de la 2ᵉ jusqu’au mur de droite, dans la rangée du haut.',
    learn: '<code>span 3</code> veut dire « s’étendre sur 3 [[Piste|pistes]] ». Pas besoin de calculer la ligne de fin : <code>grid-column: 2 / span 3</code>.',
    props: [{ p: 'grid-column', on: 'griffoir', v: ['span 2', '2 / span 2', '2 / span 3'] }],
    hint: 'Début à la ligne 2, puis <code>span</code> et le nombre de colonnes.' },
  { title: 'L’arbre touche le plafond', items: ['arbre'], fixed: { box: T43 }, edit: ['arbre'], sol: { arbre: 'grid-column: 4;\ngrid-row: 1 / span 3;' },
    goal: 'L’arbre à chat est immense : dernière colonne, sur toute la hauteur de la pièce.',
    learn: '<code>span</code> marche aussi en hauteur, avec <code>grid-row</code>.',
    props: [{ p: 'grid-column', on: 'arbre', v: ['1', '4'] }, { p: 'grid-row', on: 'arbre', v: ['1 / span 2', '1 / span 3', '2 / 4'] }],
    hint: 'Colonne 4, et en hauteur : début à la ligne 1, sur 3 rangées.' },
  { title: 'Le grand tapis griffoir', items: ['griffoir'], fixed: { box: T43 }, edit: ['griffoir'], sol: { griffoir: 'grid-column: 1 / -1;\ngrid-row: 2;' },
    goal: 'Le griffoir traverse toute la rangée du milieu, d’un mur à l’autre.',
    learn: 'Les lignes se comptent aussi depuis la fin, avec des nombres négatifs : <code>-1</code> est toujours la dernière ligne. <code>1 / -1</code> = toute la largeur, même si on ajoute des colonnes plus tard.',
    props: [{ p: 'grid-column', on: 'griffoir', v: ['1 / 5', '1 / -1', '2 / -1'] }, { p: 'grid-row', on: 'griffoir', v: ['1', '2', '3'] }],
    hint: 'De la première ligne (1) à la dernière (-1), dans la rangée 2.' },
  { title: 'Deux meubles d’un coup', items: ['arbre', 'panier', 'gamelle'], fixed: { box: T43 }, edit: ['arbre', 'panier'], sol: { arbre: 'grid-column: 1;\ngrid-row: 2 / 4;', panier: 'grid-column: 2 / 5;\ngrid-row: 1;' },
    goal: 'L’arbre à chat contre le mur de gauche, sur les deux rangées du bas. Le panier en haut, sur les trois dernières colonnes. La gamelle se débrouille toute seule !',
    learn: 'Les objets qu’on ne place pas sont rangés automatiquement dans la première case libre, une fois les autres posés : c’est le <i>placement automatique</i>. Pour qu’il démarre bien en haut à gauche, donne à chaque meuble que tu places une colonne <i>et</i> une rangée.',
    props: [{ p: 'grid-column', on: 'arbre', v: ['1', '2'] }, { p: 'grid-row', on: 'arbre', v: ['2 / 4', '1 / span 2'] }, { p: 'grid-column', on: 'panier', v: ['2 / 5', '1 / span 3'] }, { p: 'grid-row', on: 'panier', v: ['1', '3'] }],
    hint: 'Arbre : colonne 1, rangées de la ligne 2 à la ligne 4. Panier : rangée 1, colonnes de la ligne 2 à la ligne 5.' },
  { title: 'grid-area, le raccourci', items: ['panier', 'pelote'], fixed: { box: T43 }, edit: ['panier'], sol: { panier: 'grid-area: 2 / 2 / 4 / 4;' },
    goal: 'Le panier géant occupe un carré de 2 × 2 : rangées 2 et 3, colonnes 2 et 3. En une seule ligne !',
    learn: '<code>grid-area</code> regroupe tout, dans cet ordre (piège !) : début de rangée / début de colonne / fin de rangée / fin de colonne. Pense « haut, gauche, bas, droite ».',
    props: [{ p: 'grid-area', on: 'panier', v: ['1 / 1 / 3 / 3', '2 / 2 / 4 / 4', '2 / 1 / 4 / 3'] }],
    hint: 'Les quatre numéros : ligne du haut, ligne de gauche, ligne du bas, ligne de droite.' },
  { title: 'Trois colonnes en fr', items: ['panier', 'arbre', 'gamelle'], edit: ['box'], sol: { box: 'grid-template-columns: 1fr 2fr 1fr;' },
    goal: 'La pièce n’a encore qu’une seule colonne. Crée-en trois, celle du milieu deux fois plus large que les autres.',
    learn: '<code>grid-template-columns</code> dessine les colonnes : une taille par piste, séparées par des espaces. L’[[Unité fr|unité fr]] partage l’espace libre : <code>1fr 2fr 1fr</code> donne une colonne du milieu deux fois plus large.',
    props: [{ p: 'grid-template-columns', v: ['1fr 1fr', '1fr 2fr 1fr', '2fr 1fr 1fr', '150px 1fr'] }],
    hint: 'Trois tailles à la suite : 1 part, 2 parts, 1 part.' },
  { title: 'repeat() pour les flemmards', items: ['pelote', 'gamelle', 'coussin', 'pelote', 'gamelle'], edit: ['box'], sol: { box: 'grid-template-columns: repeat(5, 1fr);' },
    goal: 'Cinq objets sur une seule rangée, dans cinq colonnes égales. Bonus : sans écrire cinq fois <code>1fr</code>.',
    learn: '<code>repeat(5, 1fr)</code> est la version courte de <code>1fr 1fr 1fr 1fr 1fr</code>.',
    props: [{ p: 'grid-template-columns', v: ['repeat(3, 1fr)', 'repeat(5, 1fr)', '1fr 1fr 1fr 1fr 1fr'] }],
    hint: '<code>repeat(</code>combien de fois<code>,</code> quelle taille<code>)</code>.' },
  { title: 'Des rangées sur mesure', items: SIX, fixed: { box: 'grid-template-columns: repeat(3, 1fr);' }, edit: ['box'], sol: { box: 'grid-template-rows: 1fr 2fr;' },
    goal: 'La rangée du bas, celle des lits, doit être deux fois plus haute que celle du haut.',
    learn: '<code>grid-template-rows</code> fait pareil pour les rangées, de haut en bas.',
    props: [{ p: 'grid-template-rows', v: ['1fr 1fr', '1fr 2fr', '2fr 1fr', '100px 1fr'] }],
    hint: 'Deux rangées : 1 part en haut, 2 parts en bas.' },
  { title: 'Un couloir pour les chats', items: SIX, fixed: { box: T32 }, edit: ['box'], sol: { box: 'gap: 16px;' },
    goal: 'Laisse un couloir de 16 px entre tous les meubles, pour que les pensionnaires puissent circuler.',
    learn: '<code>gap</code> crée des gouttières <i>entre</i> les pistes, jamais contre les murs. Avec deux valeurs, <code>gap: 10px 30px</code> met 10 px entre les rangées et 30 px entre les colonnes.',
    props: [{ p: 'gap', v: ['8px', '16px', '10px 30px'] }],
    hint: 'Une seule propriété, une seule valeur : celle de la consigne.' },
  { title: 'Le plan de la chatterie', items: ['arbre', 'griffoir', 'panier', 'gamelle'], fixed: { box: T33, arbre: 'grid-area: arbre;', griffoir: 'grid-area: griffoir;', panier: 'grid-area: panier;', gamelle: 'grid-area: gamelle;' }, edit: ['box'],
    sol: { box: 'grid-template-areas:\n  "arbre griffoir griffoir"\n  "arbre panier gamelle"\n  "arbre panier gamelle";' },
    goal: 'Sans plan, tout le monde s’entasse dans un coin ! Dessine-le : l’arbre sur toute la colonne de gauche, le griffoir en haut à droite sur deux cases, le panier au milieu sur deux rangées, la gamelle à droite sur deux rangées.',
    learn: '<code>grid-template-areas</code> dessine le plan avec des mots : une chaîne entre guillemets par rangée, un nom par case. Un nom répété forme une [[Zone de grille|zone]] rectangulaire, et chaque objet s’y range grâce à son <code>grid-area: nom</code> (déjà écrit pour toi). Un point <code>.</code> laisse une case vide.',
    example: 'grid-template-areas:\n  "a a b"\n  "c d b"\n  "c . b";',
    hint: 'Trois chaînes, une par rangée, trois noms par chaîne. La première : <code>"arbre griffoir griffoir"</code>. Le point-virgule vient tout à la fin, après la dernière chaîne.' },
  { title: 'Au centre de la case', items: SIX, fixed: { box: T32 }, edit: ['box'], sol: { box: 'justify-items: center;' },
    goal: 'Les meubles ne veulent plus toucher les bords de leur case : centre-les horizontalement.',
    learn: 'Par défaut, chaque objet s’étire pour remplir sa case (<code>stretch</code>). <code>justify-items</code> les aligne horizontalement <i>dans leur case</i>.',
    props: [{ p: 'justify-items', v: ['start', 'center', 'end', 'stretch'] }],
    hint: '<code>justify-items</code>, avec la valeur qui veut dire « milieu ».' },
  { title: 'Calés dans le coin', items: SIX, fixed: { box: T32 }, edit: ['box'], sol: { box: 'align-items: end;\njustify-items: start;' },
    goal: 'Chaque meuble se cale dans le coin en bas à gauche de sa case.',
    learn: '<code>align-items</code> fait pareil à la verticale. Le raccourci <code>place-items: end start</code> règle les deux d’un coup (d’abord la verticale, puis l’horizontale).',
    props: [{ p: 'align-items', v: ['start', 'center', 'end', 'stretch'] }, { p: 'justify-items', v: ['start', 'center', 'end', 'stretch'] }, { p: 'place-items', v: ['center', 'end start'] }],
    hint: 'Vertical : <code>end</code> (en bas). Horizontal : <code>start</code> (à gauche).' },
  { title: 'Le panier passe devant', items: ['gamelle', 'pelote', 'panier', 'coussin'], fixed: { box: 'grid-template-columns: repeat(4, 1fr);' }, edit: ['panier'], sol: { panier: 'order: -1;' },
    goal: 'Le panier veut être le premier en entrant dans la pièce, tout à gauche. Sans toucher au HTML.',
    learn: 'Comme en Flexbox, <code>order</code> change l’ordre de placement automatique. Tout le monde vaut 0 par défaut ; un nombre négatif passe devant.',
    props: [{ p: 'order', on: 'panier', v: ['-1', '0', '1'] }],
    hint: 'Les autres valent 0 : il faut un nombre plus petit.' },
  { title: 'Grand final : la suite de luxe', items: ['arbre', 'panier', 'gamelle', 'pelote', 'coussin'], edit: ['box', 'arbre'],
    sol: { box: 'grid-template-columns: 2fr 1fr 1fr;\ngrid-template-rows: repeat(2, 1fr);\ngap: 12px;', arbre: 'grid-row: 1 / -1;' },
    goal: 'Trois colonnes (la première deux fois plus large), deux rangées égales, 12 px de couloir partout. L’arbre à chat occupe toute la hauteur de la première colonne.',
    learn: 'Tout ensemble : les pistes et le couloir sur le conteneur, puis l’arbre qui s’étire de la première à la dernière ligne.',
    props: [{ p: 'grid-template-columns', v: ['1fr 1fr 1fr', '2fr 1fr 1fr'] }, { p: 'grid-template-rows', v: ['repeat(2, 1fr)', '1fr 2fr'] }, { p: 'gap', v: ['12px', '24px'] }, { p: 'grid-row', on: 'arbre', v: ['1 / -1', 'span 2'] }],
    hint: 'Trois propriétés sur <code>.chatterie</code>, et pour l’arbre une rangée qui va de 1 à -1.' },
  { title: 'Grand final : le plan parfait', items: ['arbre', 'griffoir', 'panier', 'gamelle'], fixed: { box: 'grid-template-columns: repeat(3, 1fr);', arbre: 'grid-area: arbre;', griffoir: 'grid-area: griffoir;', panier: 'grid-area: panier;' }, edit: ['box'],
    sol: { box: 'grid-template-rows: 1fr 2fr;\ngrid-template-areas:\n  "griffoir griffoir arbre"\n  "panier . arbre";\ngap: 10px;' },
    goal: 'Deux rangées (celle du bas deux fois plus haute). En haut : le griffoir sur deux cases, l’arbre à droite sur toute la hauteur. En bas : le panier à gauche, une case vide au milieu pour la gamelle. Et 10 px de couloir.',
    learn: 'Le grand jeu : tailles des rangées, plan dessiné et gouttières. La gamelle n’a pas de nom : elle file dans la case laissée vide par le point.',
    example: 'grid-template-areas:\n  "a a b"\n  "c . b";',
    props: [{ p: 'grid-template-rows', v: ['1fr 1fr', '1fr 2fr'] }, { p: 'gap', v: ['10px', '20px'] }],
    hint: 'Trois propriétés : <code>grid-template-rows</code>, <code>grid-template-areas</code> (deux chaînes de trois noms, avec un <code>.</code>), et <code>gap</code>.' },
];

/* ---------------- CSS de l'élève : analyse et application sûres ---------------- */
const BOX_PROPS = ['grid-gap', 'grid-row-gap', 'grid-column-gap', 'grid-template-columns', 'grid-template-rows', 'grid-template-areas', 'grid-template', 'grid-auto-flow', 'grid-auto-rows', 'grid-auto-columns', 'gap', 'row-gap', 'column-gap', 'justify-items', 'align-items', 'place-items', 'justify-content', 'align-content', 'place-content'];
const KID_PROPS = ['grid-column', 'grid-row', 'grid-area', 'grid-column-start', 'grid-column-end', 'grid-row-start', 'grid-row-end', 'justify-self', 'align-self', 'place-self', 'order'];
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
      if (prop === 'display') { warns.push('Pas besoin de <code>display</code> : <code>display: grid;</code> est déjà écrit juste au-dessus.'); continue; }
      const g = near(prop, allowed);
      const known = typeof CSS !== 'undefined' && CSS.supports && CSS.supports(prop, 'inherit');
      warns.push(g && !known ? `« ${PB.esc(prop)} » n’existe pas. Tu voulais dire <code>${g}</code> ?`
        : known ? `<code>${PB.esc(prop)}</code> est une vraie propriété, mais elle ne sert pas ici.`
          : `« ${PB.esc(prop)} » : propriété inconnue.`);
      continue;
    }
    el.style.setProperty(prop, val);
    if (!quiet && !el.style.getPropertyValue(prop)) warns.push(`<code>${PB.esc(prop)}</code> n’accepte pas la valeur « ${PB.esc(short(val))} ».${/areas/.test(prop) ? ' Vérifie que chaque chaîne a le même nombre de noms et que chaque zone forme un rectangle.' : ''}`);
  }
}

/* ---------------- styles ---------------- */
const css = `
.${P}{--${P}-room:light-dark(#f6e2d2,#18151b);--${P}-cell:light-dark(#ffffff,#26222b);--${P}-cellb:light-dark(#efd6c3,#3b3642);--${P}-dash:light-dark(#69636e,#cdc7bf);--${P}-wall:light-dark(#1d1a1f,#0f0d12);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.12fr);grid-template-areas:"bar bar" "left stage";gap:18px 28px;align-items:start}
.${P}-bar{grid-area:bar;display:flex;flex-wrap:wrap;gap:10px 16px;align-items:center;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:10px 12px}
.${P}-bar .${P}-lvl{font-family:var(--display);font-weight:600;font-size:19px;white-space:nowrap}
.${P}-bar .${P}-done{font-size:14px;font-weight:700;color:var(--soft)}
.${P}-bar .lvlnav{flex:1 1 360px;justify-content:flex-end}
.${P}-bar .lvlnav .lv{width:40px;height:40px;font-size:14px;color:var(--ink)}
.${P}-bar .lvlnav .lv.done{color:#fff;background:var(--mint);border-color:var(--mint)}
.${P}-bar .lvlnav .lv[aria-current=true]{border-color:var(--ink);background:var(--tang-bg);color:var(--ink)}
.${P}-bar .lvlnav .lv.done[aria-current=true]{background:var(--mint);color:#fff}
.${P}-arrows{display:flex;gap:6px}
.${P}-arrows .btn{min-width:44px;padding:6px 12px}
.${P}-all{display:none}
.${P}-left{grid-area:left;display:flex;flex-direction:column;gap:16px}
.${P}-work{display:flex;flex-direction:column;gap:12px}
.${P}-brief h2{font-size:clamp(23px,2.6vw,28px);margin-bottom:6px}
.${P}-brief p{margin:0;font-size:17px;font-weight:600}
.${P}-brief .${P}-kick{font-weight:700;font-size:13.5px;color:var(--soft);text-transform:uppercase;letter-spacing:.04em;margin-bottom:4px}
.${P}-learn{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px;font-size:15.5px}
.${P}-learn>p{margin:0 0 8px}
.${P}-learn .codebox{margin:4px 0 8px}
.${P}-props{display:grid;gap:8px}
.${P}-prop{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.${P}-prop>code{font-weight:700;color:var(--tang-d);margin-right:2px}
.${P}-prop>code small{font-weight:600;color:var(--soft);font-family:var(--text)}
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
.${P}-frame{position:relative;padding:24px 0 0 24px}
.${P}-rx,.${P}-ry{position:absolute;inset:0;pointer-events:none;font:700 12px/1 var(--text);color:var(--soft)}
.${P}-rx span,.${P}-ry span{position:absolute;min-width:20px;height:20px;display:grid;place-items:center;border-radius:7px;background:var(--card2);border:1.5px solid var(--line);transform:translate(-50%,-50%)}
.${P}-room{position:relative;height:400px;border:2px solid var(--${P}-wall);border-radius:14px;overflow:hidden;background:var(--${P}-room)}
.${P}-layer{position:absolute;inset:10px}
.${P}-box,.${P}-targets{display:grid}
.${P}-box{visibility:hidden}
.${P}-slot,.${P}-tg{min-width:var(--o,48px);min-height:var(--o,48px)}
.${P}-cells span{position:absolute;background:var(--${P}-cell);border:2px solid var(--${P}-cellb);border-radius:10px}
.${P}-anim .${P}-cells span{transition:left .5s ease,top .5s ease,width .5s ease,height .5s ease}
.${P}-tg{position:relative;border:3px dashed var(--${P}-dash);border-radius:14px;display:grid;place-items:center;overflow:hidden}
.${P}-tg::before{content:"";position:absolute;inset:0;background:var(--c);opacity:.28}
.${P}-tg svg,.${P}-it .${P}-ic svg{width:100%;height:100%;display:block}
.${P}-tg .${P}-ic{opacity:.32}
.${P}-ic{position:absolute;inset:12%}
.${P}-sprites{pointer-events:none}
.${P}-it{position:absolute;left:0;top:0;background:var(--t);border:2px solid ${O};border-radius:14px}
.${P}-anim .${P}-it{transition:transform .6s cubic-bezier(.4,1.45,.5,1),width .6s ease,height .6s ease}
.${P}-peek{position:absolute;right:-4px;top:-12px;width:clamp(26px,40%,46px);transform:scale(0);transform-origin:50% 100%;transition:transform .35s cubic-bezier(.4,1.8,.5,1)}
.${P}-peek svg{display:block;width:100%;height:auto}
.${P}-won .${P}-peek{transform:scale(1)}
.${P}-won .${P}-it{animation:${P}-wig .5s ease 2}
.${P}-won .${P}-it:nth-child(2n) .${P}-peek{transition-delay:.12s}
.${P}-won .${P}-it:nth-child(3n) .${P}-peek{transition-delay:.24s}
.${P}-status{margin:0;font-weight:700;font-size:15px;color:var(--soft)}
.${P}-status b{color:var(--ink)}
@keyframes ${P}-wig{0%,100%{rotate:0deg}30%{rotate:-1.2deg}70%{rotate:1.2deg}}
@media(max-width:900px){
  .${P}{grid-template-columns:minmax(0,1fr);grid-template-areas:"bar" "brief" "stage" "work";gap:14px}
  .${P}-left{display:contents}
  .${P}-brief{grid-area:brief}.${P}-work{grid-area:work}
  .${P}-stage{position:static}
  .${P}-bar .lvlnav{justify-content:flex-start;flex-basis:100%;display:none}
  .${P}-bar.open .lvlnav{display:flex}
  .${P}-all{display:inline-flex;margin-left:auto}
}
@media(max-width:520px){.${P}-code{font-size:14px}.${P}-edh{margin-left:18px;margin-right:8px}.${P}-ln{padding:0 10px}.${P}-room{border-radius:14px}.${P}-frame{padding:22px 0 0 22px}.${P}-layer{inset:7px}.${P}-cells span{border-radius:8px}}
@media(prefers-reduced-motion:reduce){
  .${P}-anim .${P}-it,.${P}-anim .${P}-cells span,.${P}-peek{transition:none}
  .${P}-won .${P}-it{animation:none}
}`;
const stEl = document.createElement('style'); stEl.textContent = css; document.head.appendChild(stEl);

/* ---------------- montage du jeu ---------------- */
const SEL = k => k === 'box' ? '.chatterie' : '.' + k;
const loadState = () => { const g = PB.gameState('grid'); return { done: Array.isArray(g && g.done) ? g.done.slice() : [], cur: g && Number.isInteger(g.cur) ? g.cur : 0, code: (g && g.code) || {} }; };
const SEP = '\u0001';
const pxList = s => (String(s).match(/-?[\d.]+px/g) || []).map(parseFloat);

function mount(host, api) {
  const st8 = loadState();
  const persist = () => api.gameState('grid', { done: st8.done, cur: st8.cur, code: st8.code });
  host.innerHTML = `<div class="${P}" data-won="0">
    <nav class="${P}-bar" aria-label="Niveaux de la chatterie">
      <span class="${P}-lvl"></span><span class="${P}-done"></span>
      <span class="${P}-arrows"><button type="button" class="btn small ghost" data-prev aria-label="Niveau précédent">←</button><button type="button" class="btn small ghost" data-next aria-label="Niveau suivant">→</button></span>
      <button type="button" class="btn small ${P}-all" data-all aria-expanded="false" aria-controls="${P}-lvls">Tous les niveaux</button>
      <div class="lvlnav" id="${P}-lvls"></div>
    </nav>
    <div class="${P}-left">
      <section class="${P}-brief" aria-live="polite"></section>
      <section class="${P}-work">
        <div class="${P}-learn"></div>
        <div class="${P}-code"></div>
        <div class="${P}-warn" aria-live="polite"></div>
        <div class="${P}-actions"><button type="button" class="btn small" data-hint>Indice</button><button type="button" class="btn small ghost" data-reset>Recommencer</button><span class="grow"></span><button type="button" class="btn" data-go>Niveau suivant →</button></div>
        <div class="${P}-hint hidden"></div>
        <div class="${P}-fb"></div>
        <p class="${P}-kbd">Astuce clavier : <kbd>Ctrl</kbd> + <kbd>Entrée</kbd> dans l’éditeur passe au niveau suivant une fois le niveau réussi.</p>
      </section>
    </div>
    <section class="${P}-stage" aria-label="La chatterie">
      <div class="${P}-frame"><div class="${P}-rx" aria-hidden="true"></div><div class="${P}-ry" aria-hidden="true"></div>
      <div class="${P}-room" role="img"><div class="${P}-layer ${P}-cells"></div><div class="${P}-layer ${P}-targets"></div><div class="${P}-layer ${P}-box chatterie"></div><div class="${P}-layer ${P}-sprites"></div></div></div>
      <p class="${P}-status"></p>
    </section>
  </div>`;
  const $ = s => host.querySelector(s);
  const root = $('.' + P), frame = $(`.${P}-frame`), room = $(`.${P}-room`), box = $(`.${P}-box`), tg = $(`.${P}-targets`), spr = $(`.${P}-sprites`), cells = $(`.${P}-cells`);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let L, eds = {}, slots = [], targets = [], sprites = [], won = false, winT, warnT, raf;

  const sizeRoom = () => {
    const w = room.clientWidth; if (!w) return;
    room.style.height = Math.max(290, Math.min(430, Math.round(w * 0.72))) + 'px';
    room.style.setProperty('--o', Math.max(34, Math.min(54, Math.floor(w / 11))) + 'px');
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
  $('.lvlnav').addEventListener('click', e => { const b = e.target.closest('[data-lv]'); if (!b) return; $(`.${P}-bar`).classList.remove('open'); $('[data-all]').setAttribute('aria-expanded', 'false'); go(+b.dataset.lv); });
  $('[data-all]').onclick = e => { const o = $(`.${P}-bar`).classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); };
  $('[data-prev]').onclick = () => go(st8.cur - 1);
  $('[data-next]').onclick = () => go(st8.cur + 1);

  const applyTargets = () => {
    const fx = L.fixed || {}, sol = L.sol || {};
    tg.removeAttribute('style'); applyDecls(tg, parseDecls(fx.box).decls, BOX_PROPS, [], true); applyDecls(tg, parseDecls(sol.box).decls, BOX_PROPS, [], true);
    for (const t of targets) { t.style.removeProperty('grid-area'); t.style.removeProperty('order'); const k = t.dataset.kind; applyDecls(t, parseDecls(fx[k]).decls, KID_PROPS, [], true); applyDecls(t, parseDecls(sol[k]).decls, KID_PROPS, [], true); }
  };
  const applyUser = () => {
    const fx = L.fixed || {}, warns = [];
    box.removeAttribute('style'); slots.forEach(s => s.removeAttribute('style'));
    applyDecls(box, parseDecls(fx.box).decls, BOX_PROPS, [], true);
    for (const s of slots) applyDecls(s, parseDecls(fx[s.dataset.kind]).decls, KID_PROPS, [], true);
    for (const k of L.edit) {
      const r = parseDecls(eds[k].value); warns.push(...r.warns);
      if (k === 'box') applyDecls(box, r.decls, BOX_PROPS, warns);
      else slots.filter(s => s.dataset.kind === k).forEach((s, i) => applyDecls(s, r.decls, KID_PROPS, i ? [] : warns));
    }
    clearTimeout(warnT);
    const wEl = $(`.${P}-warn`), uniq = [...new Set(warns)];
    if (!uniq.length) wEl.innerHTML = '';
    else warnT = setTimeout(() => { wEl.innerHTML = uniq.map(w => `<p>${w}</p>`).join(''); }, 700);
    schedule();
  };
  const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(place); };

  /* cases + numéros de lignes, d'après les pistes calculées de la grille de l'élève */
  function drawCells() {
    const cs = getComputedStyle(box);
    const cols = pxList(cs.gridTemplateColumns), rows = pxList(cs.gridTemplateRows);
    const cg = parseFloat(cs.columnGap) || 0, rg = parseFloat(cs.rowGap) || 0;
    const xs = [], ys = []; let x = 0, y = 0;
    cols.forEach(w => { xs.push([x, w]); x += w + cg; });
    rows.forEach(h => { ys.push([y, h]); y += h + rg; });
    const need = xs.length * ys.length;
    while (cells.children.length < need) cells.appendChild(document.createElement('span'));
    while (cells.children.length > need) cells.lastChild.remove();
    let i = 0;
    for (const [cy, ch] of ys) for (const [cx, cw] of xs) { const c = cells.children[i++]; c.style.left = cx + 'px'; c.style.top = cy + 'px'; c.style.width = cw + 'px'; c.style.height = ch + 'px'; }
    const fr0 = frame.getBoundingClientRect(), br = box.getBoundingClientRect();
    const ox = br.left - fr0.left, oy = br.top - fr0.top;
    const lineX = xs.map(([cx], j) => j === 0 ? cx : cx - cg / 2); if (xs.length) lineX.push(xs[xs.length - 1][0] + xs[xs.length - 1][1]);
    const lineY = ys.map(([cy], j) => j === 0 ? cy : cy - rg / 2); if (ys.length) lineY.push(ys[ys.length - 1][0] + ys[ys.length - 1][1]);
    const maxW = fr0.width - 10, maxH = fr0.height - 10;
    const labels = (pos, lo, hi, css) => { let prev = -1e9; return pos.map((p, j) => { const v = Math.max(lo, Math.min(hi, p)); if (v - prev < 22) return ''; prev = v; return `<span style="${css(v)}">${j + 1}</span>`; }).join(''); };
    $(`.${P}-rx`).innerHTML = labels(lineX.map(v => ox + v), 12, maxW, v => `left:${v}px;top:11px`);
    $(`.${P}-ry`).innerHTML = labels(lineY.map(v => oy + v), 36, maxH, v => `top:${v}px;left:11px`);
  }
  function place() {
    if (!room.isConnected || !L) return;
    drawCells();
    const br = box.getBoundingClientRect();
    slots.forEach((s, i) => {
      const r = s.getBoundingClientRect(), sp = sprites[i];
      sp.style.transform = `translate(${(r.left - br.left).toFixed(1)}px, ${(r.top - br.top).toFixed(1)}px)`;
      sp.style.width = r.width + 'px'; sp.style.height = r.height + 'px';
    });
    evaluate();
  }
  function countPlaced() {
    const used = new Set(); let n = 0;
    const tr = targets.map(c => c.getBoundingClientRect());
    for (const s of slots) {
      const r = s.getBoundingClientRect();
      const j = targets.findIndex((c, ci) => !used.has(ci) && c.dataset.kind === s.dataset.kind && Math.abs(tr[ci].left - r.left) <= 3 && Math.abs(tr[ci].top - r.top) <= 3 && Math.abs(tr[ci].width - r.width) <= 3 && Math.abs(tr[ci].height - r.height) <= 3);
      if (j >= 0) { used.add(j); n++; }
    }
    return n;
  }
  const fb = (mood, html, win) => { const f = $(`.${P}-fb`); f.classList.toggle('win', !!win); f.innerHTML = `${PB.cat(mood)}<span>${html}</span>`; };
  const WIN = ['Les pensionnaires emménagent : c’est parfait !', 'Tout est à sa place, les chats adorent.', 'Chatterie cinq étoiles. Bravo !', 'Rien ne dépasse : du travail de pro.', 'Miaou-gnifique, chaque meuble est pile sur sa case.'];
  function evaluate() {
    const n = countPlaced(), tot = slots.length, all = n === tot;
    root.dataset.won = all ? '1' : '0';
    $(`.${P}-status`).innerHTML = `<b>${n} / ${tot}</b> ${tot > 1 ? 'objets' : 'objet'} sur ${tot > 1 ? 'leur' : 'son'} emplacement`;
    if (all && !won) {
      won = true;
      if (!st8.done.includes(st8.cur)) { st8.done.push(st8.cur); st8.done.sort((a, b) => a - b); persist(); drawNav(); }
      clearTimeout(winT);
      winT = setTimeout(() => {
        if (!won) return;
        room.classList.add(`${P}-won`); api.celebrate(room);
        const last = st8.cur === LEVELS.length - 1;
        fb('happy', PB.pick(WIN) + (last ? ' Tu as terminé la chatterie : CSS Grid n’a plus de secret pour toi !' : ''), true);
        $('[data-go]').classList.add('main');
      }, reduced() ? 0 : 650);
    } else if (!all) {
      if (won) { won = false; clearTimeout(winT); room.classList.remove(`${P}-won`); $('[data-go]').classList.remove('main'); }
      const any = L.edit.some(k => eds[k] && eds[k].value.trim());
      fb(any ? 'think' : '', any ? (n ? `Encore ${tot - n} ${tot - n > 1 ? 'objets' : 'objet'} à placer. Tu chauffes !` : 'Ça bouge, mais pas encore au bon endroit. Regarde les emplacements en pointillés.') : 'Écris tes propriétés dans l’éditeur : les meubles bougent pendant que tu tapes.');
    }
  }

  const setDecl = (k, prop, val) => {
    const ed = eds[k]; if (!ed) return;
    let v = ed.value;
    const re = new RegExp('(^|[;\\n])([ \\t]*)' + prop.replace(/[-]/g, '\\-') + '\\s*:[^;]*;?', 'i');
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
    room.setAttribute('aria-label', `La chatterie : une grille avec ${L.items.length} objet${L.items.length > 1 ? 's' : ''} à poser sur ${L.items.length > 1 ? 'leurs emplacements' : 'son emplacement'} en pointillés.`);
    const props = (L.props || []).filter(p => L.edit.includes(p.on || 'box'));
    const multi = new Set(props.map(p => p.on || 'box')).size > 1;
    $(`.${P}-learn`).innerHTML = `<p>${api.rich(fr(L.learn))}</p>${L.example ? api.codeBox(L.example, 'css', 'Exemple') : ''}${props.length ? `<div class="${P}-props">${props.map(p => `<div class="${P}-prop" role="group" aria-label="Valeurs de ${p.p}"><code>${p.p}${multi ? ` <small>(${SEL(p.on || 'box')})</small>` : ''}</code>${p.v.map(v => `<button type="button" class="chip" data-on="${p.on || 'box'}" data-p="${p.p}" data-v="${PB.esc(v)}" title="Insérer ${p.p}: ${PB.esc(v)};">${PB.esc(v)}</button>`).join('')}</div>`).join('')}</div><p class="muted" style="margin:8px 0 0;font-size:14px">Clique sur une valeur pour l’essayer (elle s’écrit dans l’éditeur).</p>` : ''}`;
    const saved = String(st8.code[i] ?? '').split(SEP);
    const fx = L.fixed || {};
    const ruleKeys = ['box', ...Object.keys(fx).filter(k => k !== 'box' && !L.edit.includes(k)), ...L.edit.filter(k => k !== 'box')];
    $(`.${P}-code`).innerHTML = ruleKeys.map(k => {
      const fixedLines = (k === 'box' ? 'display: grid;\n' : '') + (fx[k] ? fx[k] + '\n' : '');
      return `<div class="${P}-rule"><div class="${P}-ln">${api.hl(SEL(k) + ' {', 'css')}</div>${fixedLines.trim().split('\n').filter(Boolean).map(l => `<div class="${P}-ln ${P}-fixed">${api.hl('  ' + l, 'css')}</div>`).join('')}${L.edit.includes(k) ? `<div class="${P}-edh" data-ed="${k}"></div>` : ''}<div class="${P}-ln">}</div></div>`;
    }).join('');
    eds = {};
    L.edit.forEach((k, j) => {
      const h = host.querySelector(`[data-ed="${k}"]`);
      eds[k] = api.editor(h, { lang: 'css', value: saved[j] || '', minLines: L.edit.length > 1 ? 2 : (L.example ? 5 : 3), label: `Propriétés CSS de ${SEL(k)}`, onInput: onEdit, onRun: () => { if (won) go(Math.min(st8.cur + 1, LEVELS.length - 1)); } });
      h.insertAdjacentHTML('beforeend', `<span class="${P}-ph ${saved[j] ? 'hidden' : ''}" data-ph="${k}" aria-hidden="true">tape ici…</span>`);
    });
    $(`.${P}-hint`).classList.add('hidden'); $(`.${P}-hint`).innerHTML = '';
    $(`.${P}-warn`).innerHTML = '';
    const g = $('[data-go]');
    g.textContent = i === LEVELS.length - 1 ? 'Retour au parcours →' : 'Niveau suivant →';
    g.classList.remove('main');
    tg.innerHTML = L.items.map(k => `<div class="${P}-tg" data-kind="${k}" style="--c:${ITEMS[k].col}"><div class="${P}-ic">${icon(k)}</div></div>`).join('');
    box.innerHTML = L.items.map(k => `<div class="${P}-slot ${k}" data-kind="${k}"></div>`).join('');
    spr.innerHTML = L.items.map((k, j) => `<div class="${P}-it" data-kind="${k}" style="--t:${ITEMS[k].tint}"><div class="${P}-ic">${icon(k)}</div><span class="${P}-peek" aria-hidden="true">${head(j)}</span></div>`).join('');
    targets = [...tg.children]; slots = [...box.children]; sprites = [...spr.children];
    sizeRoom(); applyTargets(); applyUser();
    cancelAnimationFrame(raf); place();
    requestAnimationFrame(() => requestAnimationFrame(() => room.classList.add(`${P}-anim`)));
  }

  $(`.${P}-learn`).addEventListener('click', e => { const c = e.target.closest('.chip[data-p]'); if (c) setDecl(c.dataset.on, c.dataset.p, c.dataset.v); });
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
  $('[data-go]').onclick = () => { if (st8.cur === LEVELS.length - 1) location.hash = 'accueil'; else go(st8.cur + 1); };

  go(Math.min(Math.max(0, st8.cur), LEVELS.length - 1));
}

PB.chapter({
  id: 'grid', order: 26, glyph: '▦', color: '#3fd8b0',
  title: 'La chatterie Grid',
  subtitle: 'Un jeu pour maîtriser CSS Grid en aménageant une chatterie.',
  intro: 'Les pensionnaires arrivent ce soir ! Écris du CSS Grid pour poser chaque meuble sur son emplacement en pointillés. Les numéros au bord de la pièce t’indiquent les lignes de la grille.',
  badge: `Jeu · ${LEVELS.length} niveaux`, near: 'css', levels: LEVELS,
  mount,
  progress(S) { const g = S.games && S.games.grid; return g && Array.isArray(g.done) ? Math.min(1, g.done.length / LEVELS.length) : 0; },
});

const has = t => PB.glossary.some(g => [g.term, ...(g.also || [])].some(x => x.toLowerCase() === t.toLowerCase()));
PB.terms([
  { term: 'Piste', cat: 'CSS', also: ['grid track', 'piste de grille', 'track'], def: 'En CSS Grid, une colonne ou une rangée de la grille. <code>grid-template-columns: 1fr 2fr</code> crée deux pistes verticales.', say: '« Ajoute une piste de 200px à gauche pour la sidebar. »' },
  { term: 'Ligne de grille', cat: 'CSS', also: ['grid line', 'lignes de grille'], def: 'Les traits qui séparent les pistes d’une grille, numérotés à partir de 1 (et depuis la fin avec -1, -2…). On place un élément en disant de quelle ligne à quelle ligne il va : <code>grid-column: 1 / 3</code>.' },
  { term: 'Zone de grille', cat: 'CSS', also: ['grid area', 'zone'], def: 'Un rectangle de cases nommé dans <code>grid-template-areas</code>. Un élément s’y range avec <code>grid-area: nom</code>.', say: '« Le header est sur la zone header, en pleine largeur. »' },
  { term: 'Unité fr', cat: 'CSS', also: ['fr', 'fraction'], def: 'Unité propre à CSS Grid : une part de l’espace libre. <code>1fr 2fr</code> partage la largeur restante en 3 parts, 1 pour la première colonne, 2 pour la seconde.' },
].filter(t => !has(t.term)));
})();
