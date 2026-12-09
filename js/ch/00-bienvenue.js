/* Chapitre 0 : Bienvenue — comment marche le web + mode d'emploi du site. Sert aussi d'exemple de format. */
(function () {
const { esc } = PB;

/* Widget : les 3 couches d'une page (HTML seul, + CSS, + JS) */
PB.widget('layers', (el) => {
  const html = `<article class="profil">
  <img src="yuna.png" alt="Yuna, chatte écaille de tortue">
  <h2>Yuna</h2>
  <p>Chatte écaille de tortue, 3 ans. Aime les cartons et les leçons de CSS.</p>
  <button>Caresser</button>
  <p class="ron"></p>
</article>`;
  const css = `.profil { max-width: 260px; margin: 12px auto; padding: 18px;
  font-family: system-ui, sans-serif; text-align: center;
  background: #fff3ea; border: 3px solid #2a1a33; border-radius: 24px; }
.profil img { width: 120px; border-radius: 50%; border: 3px solid #2a1a33; }
.profil h2 { margin: 8px 0 4px; color: #d9531f; }
.profil button { font: inherit; font-weight: bold; padding: 8px 18px; border-radius: 99px;
  border: 2px solid #2a1a33; background: #ff7a45; cursor: pointer; }`;
  const js = `const bouton = document.querySelector("button");
const texte = document.querySelector(".ron");
let caresses = 0;
bouton.addEventListener("click", () => {
  caresses = caresses + 1;
  texte.textContent = "Rrrrr… (" + caresses + " caresse" + (caresses > 1 ? "s" : "") + ")";
});`;
  el.innerHTML = `<div class="demo"><div role="group" aria-label="Couches" style="display:flex;gap:6px;flex-wrap:wrap;padding:10px 12px;border-bottom:1px solid var(--line)">
    <button class="chip" aria-pressed="true" data-l="1">1. HTML seul</button><button class="chip" aria-pressed="false" data-l="2">2. + CSS</button><button class="chip" aria-pressed="false" data-l="3">3. + JavaScript</button></div>
    <div class="grid"><div data-code style="background:var(--code-bg)"></div><div data-pv style="min-height:330px"></div></div>
    <div class="cap"><span data-cap></span></div></div>`;
  const pv = PB.preview(el.querySelector('[data-pv]'));
  const caps = {
    1: '<b>HTML</b> = le squelette. Il dit <i>ce que c’est</i> : une image, un titre, un paragraphe, un bouton. Sans style, c’est brut, mais tout le contenu est là.',
    2: '<b>CSS</b> = le pelage. Il dit <i>à quoi ça ressemble</i> : couleurs, tailles, arrondis, mise en page. Le contenu n’a pas changé d’une ligne.',
    3: '<b>JavaScript</b> = le comportement. Il dit <i>ce qui se passe quand on interagit</i>. Clique sur « Caresser » dans l’aperçu !',
  };
  const set = n => {
    el.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.l == n));
    const parts = [PB.codeBox(html, 'html')];
    if (n >= 2) parts.push(PB.codeBox(css, 'css'));
    if (n >= 3) parts.push(PB.codeBox(js, 'js'));
    el.querySelector('[data-code]').innerHTML = parts.join('');
    el.querySelector('[data-code]').querySelectorAll('.codebox').forEach(c => { c.style.borderRadius = 0; c.style.border = 0; });
    pv.render(html, n >= 2 ? css : '');
    if (n >= 3) PB.runDOM(pv.root, js);
    el.querySelector('[data-cap]').innerHTML = caps[n];
  };
  el.querySelectorAll('.chip').forEach(c => c.onclick = () => set(+c.dataset.l));
  set(1);
});

/* Widget : le voyage d'une page (navigateur -> serveur -> retour) */
PB.widget('trip', (el) => {
  const steps = [
    ['Tu tapes une adresse', 'Dans le navigateur (Chrome, Firefox, Safari…), tu tapes <code>refuge-des-chats.fr</code> et tu appuies sur Entrée.'],
    ['Le navigateur cherche le serveur', 'Le nom de domaine est traduit en adresse IP (le « numéro de téléphone » de l’ordinateur qui héberge le site), grâce au [[DNS]].'],
    ['Il envoie une requête', 'Le navigateur demande : « Donne-moi la page d’accueil, s’il te plaît ». C’est une [[requête HTTP]].'],
    ['Le serveur répond', 'Le [[serveur]] renvoie des fichiers : du HTML, du CSS, du JavaScript, des images. Parfois il fabrique la page à la volée avec des données d’une [[base de données]].'],
    ['Le navigateur dessine la page', 'Il lit le HTML (structure), applique le CSS (style), exécute le JavaScript (interactions) et t’affiche le résultat. Tout ça, souvent en moins d’une seconde !'],
  ];
  el.innerHTML = `<div class="card" style="box-shadow:var(--shadow)">
    <svg viewBox="0 0 640 170" style="width:100%;height:auto;display:block" aria-hidden="true">
      <rect x="14" y="30" width="170" height="112" rx="14" fill="#fff" stroke="#1d1a1f" stroke-width="2.5"/><rect x="14" y="30" width="170" height="26" rx="12" fill="#ff7a45" stroke="#1d1a1f" stroke-width="2.5"/>
      <circle cx="32" cy="43" r="5" fill="#fff"/><circle cx="48" cy="43" r="5" fill="#fff"/><rect x="34" y="72" width="80" height="12" rx="6" fill="#ffd6c2"/><rect x="34" y="94" width="130" height="10" rx="5" fill="#eee"/><rect x="34" y="112" width="110" height="10" rx="5" fill="#eee"/>
      <text x="99" y="166" text-anchor="middle" font-family="Figtree,system-ui,sans-serif" font-weight="700" font-size="16" fill="currentColor">Ton navigateur</text>
      <g transform="translate(470 22)"><rect x="0" y="0" width="140" height="124" rx="12" fill="#2d1b3d" stroke="#1d1a1f" stroke-width="2.5"/><rect x="16" y="16" width="108" height="22" rx="6" fill="#3fd8b0"/><rect x="16" y="50" width="108" height="22" rx="6" fill="#6ec6ff"/><rect x="16" y="84" width="108" height="22" rx="6" fill="#ffc847"/><circle cx="110" cy="27" r="4" fill="#1d1a1f"/><circle cx="110" cy="61" r="4" fill="#1d1a1f"/><circle cx="110" cy="95" r="4" fill="#1d1a1f"/></g>
      <text x="540" y="166" text-anchor="middle" font-family="Figtree,system-ui,sans-serif" font-weight="700" font-size="16" fill="currentColor">Le serveur</text>
      <path d="M200 70 H450" stroke="#ff7a45" stroke-width="5" stroke-dasharray="10 10" fill="none"/><path d="M450 106 H200" stroke="#3fd8b0" stroke-width="5" stroke-dasharray="10 10" fill="none"/>
      <path d="M440 60 l12 10 l-12 10" fill="none" stroke="#ff7a45" stroke-width="5" stroke-linecap="round"/><path d="M210 96 l-12 10 l12 10" fill="none" stroke="#3fd8b0" stroke-width="5" stroke-linecap="round"/>
      <text x="325" y="58" text-anchor="middle" font-family="Figtree,system-ui,sans-serif" font-weight="700" font-size="14" fill="currentColor">requête : « la page, stp »</text>
      <text x="325" y="132" text-anchor="middle" font-family="Figtree,system-ui,sans-serif" font-weight="700" font-size="14" fill="currentColor">réponse : HTML, CSS, JS</text>
      <g data-token><circle r="13" fill="#ffc847" stroke="#1d1a1f" stroke-width="2"/></g>
    </svg>
    <ol class="steps" style="list-style:none;padding:0;margin:10px 0 0;display:grid;gap:8px"></ol>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="btn small" type="button" data-prev>← Étape précédente</button><button class="btn small main" type="button" data-next>Étape suivante →</button></div></div>`;
  const ol = el.querySelector('ol'), token = el.querySelector('[data-token]');
  const pos = [[99, 86], [325, 70], [450, 70], [450, 106], [99, 86]];
  let i = 0;
  const draw = () => {
    ol.innerHTML = steps.map((s, j) => `<li style="display:grid;grid-template-columns:34px minmax(0,1fr);gap:10px;align-items:start;opacity:${j === i ? 1 : .45}"><span style="width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:${j <= i ? 'var(--tang)' : 'var(--card2)'};border:1px solid var(--line-strong);font:600 16px var(--display);color:#2a1a33">${j + 1}</span><div><b>${s[0]}</b>${j === i ? `<div style="font-size:15.5px">${PB.rich(s[1])}</div>` : ''}</div></li>`).join('');
    token.setAttribute('transform', `translate(${pos[i][0]} ${pos[i][1]})`);
    token.style.transition = 'transform .5s ease';
  };
  el.querySelector('[data-next]').onclick = () => { i = (i + 1) % steps.length; draw(); };
  el.querySelector('[data-prev]').onclick = () => { i = (i + steps.length - 1) % steps.length; draw(); };
  draw();
});

PB.chapter({
  id: 'bienvenue', order: 0, glyph: 'Miaou', color: '#f9c9a3',
  title: 'Bienvenue',
  subtitle: 'Comment marche le web, et comment utiliser ce site.',
  intro: 'Avant d’écrire la moindre ligne de code, on prend dix minutes pour comprendre ce qui se passe quand tu ouvres une page web.',
  lessons: [
    {
      id: 'web-intro', title: 'Comment marche une page web', minutes: 8,
      summary: 'Navigateur, serveur, et les trois langages qui fabriquent chaque page que tu vois.',
      blocks: [
        { t: 'p', html: 'Chaque fois que tu ouvres un site, il se passe un petit voyage entre <b>ton navigateur</b> (le [[client]]) et un ordinateur quelque part dans le monde (le [[serveur]]). Clique sur « Étape suivante » pour suivre le jeton jaune.' },
        { t: 'widget', name: 'trip' },
        { t: 'h', text: 'Les trois langages du navigateur' },
        { t: 'p', html: 'Une fois les fichiers reçus, le navigateur assemble la page avec trois langages, chacun avec son rôle. Imagine Yuna : le squelette, le pelage, et le caractère.' },
        { t: 'widget', name: 'layers' },
        { t: 'cards', items: [
          { title: 'HTML', color: '#ff7a45', html: 'La <b>structure</b> et le <b>sens</b> : titres, paragraphes, images, liens, formulaires. C’est un langage de <i>balisage</i>, pas de programmation.' },
          { title: 'CSS', color: '#6ec6ff', html: 'La <b>présentation</b> : couleurs, polices, espacements, mise en page (Flexbox, Grid), adaptation au mobile.' },
          { title: 'JavaScript', color: '#ffc847', html: 'Le <b>comportement</b> : réagir aux clics, afficher/masquer, valider un formulaire, charger des données sans recharger la page.' },
        ] },
        { t: 'ux', html: 'En UX/UI, tu conçois surtout ce que le HTML et le CSS vont produire, et les interactions que le JavaScript va gérer. Comprendre ces trois couches t’aide à faire des maquettes réalistes et à savoir ce qui est « facile » ou « compliqué » pour un dev.' },
        { t: 'quiz', q: 'Ton bouton doit changer de couleur au survol de la souris. Quel langage s’en occupe le plus simplement ?', choices: ['HTML', 'CSS', 'JavaScript', 'SQL'], answer: 1, explain: 'Le CSS sait gérer le survol tout seul avec <code>:hover</code>. Pas besoin de JavaScript pour ça !' },
        { t: 'quiz', q: 'Quand on clique sur « Ajouter au panier », le compteur du panier passe de 2 à 3 sans recharger la page. Qui fait ça ?', choices: ['HTML', 'CSS', 'JavaScript'], answer: 2, explain: 'Réagir à un clic et modifier la page, c’est le rôle du JavaScript.' },
        { t: 'h', text: 'Comment utiliser ce site' },
        { t: 'steps', items: [
          { title: 'Lis, puis joue avec les exemples', html: 'Les blocs de code avec un aperçu sont modifiables : change une valeur, regarde ce qui se passe. Tu ne peux rien casser.' },
          { title: 'Fais les exercices', html: 'Écris ton code, clique sur <b>Vérifier</b> ou <b>Exécuter</b>. Les objectifs passent au vert quand c’est bon. Tu peux demander un indice ou voir la solution.' },
          { title: 'Clique sur les mots soulignés', html: 'Les mots comme [[API]] ou [[balise]] ouvrent une définition. Tous sont rassemblés dans le <a href="#lexique">Lexique</a>.' },
          { title: 'Garde l’antisèche sous la patte', html: 'L’<a href="#memo">Antisèche</a> résume chaque chapitre : parfait pendant un cours ou un TP.' },
        ] },
        { t: 'tip', html: 'Ta progression (leçons, exercices, code tapé) est gardée dans ce navigateur. Si tu changes d’ordinateur ou vides ton historique, elle repart de zéro.' },
      ],
    },
  ],
});

/* Section d'accueil : le programme du cours et où le réviser */
PB.homeExtra = () => {
  const rows = [
    ['Front', 'Syntaxe de JavaScript', 'c-js'],
    ['Front', 'Se connecter à une base de données', 'c-bdd'],
    ['Front', 'Niveaux de langage de programmation', 'c-langages'],
    ['Front', 'Les langages rencontrés couramment', 'c-langages'],
    ['Front', 'Points communs entre les langages', 'c-langages'],
    ['Front', 'Intro aux bibliothèques : jQuery, Angular, Vue, React', 'c-frameworks'],
    ['Back', 'Fonctionnement d’un système back-end et son impact sur l’UX', 'c-backend'],
    ['Back', 'Architecture SOA', 'c-backend'],
    ['Back', 'Exposition des services via API', 'c-backend'],
    ['Back', 'Introduction aux SGBD', 'c-bdd'],
    ['Back', 'Architecture de base de données relationnelle', 'c-bdd'],
  ];
  const name = id => (PB.chapters.find(c => 'c-' + c.id === id) || {}).title || 'Bientôt';
  return `<section class="section band-soft"><div class="wrap">
    <h2>Ton programme de cours, et où le réviser</h2>
    <p class="muted" style="max-width:46em">Chaque point annoncé pour les cours de développement a son chapitre ici. Le prof a dit « surtout de la théorie pour savoir parler avec un dev » : c’est exactement l’esprit des encadrés bleus <b>Pour parler avec un dev</b>.</p>
    <div class="tbl"><table><thead><tr><th>Partie</th><th>Point du programme</th><th>Où le réviser</th></tr></thead><tbody>
    ${rows.map(r => `<tr><td><span class="tag" style="background:${r[0] === 'Front' ? 'var(--tang-bg)' : 'var(--sky-bg)'}">${r[0]}</span></td><td>${esc(r[1])}</td><td><a href="#${r[2]}">${esc(name(r[2]))}</a></td></tr>`).join('')}
    </tbody></table></div>
    <p class="muted" style="margin-top:12px">Et si les bases HTML/CSS de l’an dernier sont floues : les chapitres HTML, CSS et les deux jeux sont là pour tout reprendre depuis le début.</p>
  </div></section>`;
};

PB.terms([
  { term: 'Client', cat: 'Web', def: 'Le programme qui <b>demande</b> quelque chose : en général ton navigateur. Il envoie des requêtes et affiche les réponses.', say: '« Ça tourne côté client » = ça s’exécute dans le navigateur de l’utilisateur.' },
  { term: 'Serveur', cat: 'Web', def: 'Un ordinateur (ou un programme) qui <b>répond</b> aux demandes des clients : il envoie des pages, des fichiers ou des données.', say: '« C’est géré côté serveur » = ça se passe sur la machine du site, pas chez l’utilisateur.' },
  { term: 'Navigateur', cat: 'Web', also: ['browser'], def: 'Le logiciel qui affiche les sites : Chrome, Firefox, Safari, Edge. Il lit le HTML, applique le CSS et exécute le JavaScript.' },
  { term: 'DNS', cat: 'Web', def: 'L’annuaire d’Internet : il traduit un nom de domaine (<code>exemple.fr</code>) en adresse IP (<code>93.184.216.34</code>).' },
  { term: 'Front-end', cat: 'Web', also: ['front'], def: 'Tout ce qui s’exécute dans le navigateur et que l’utilisateur voit : HTML, CSS, JavaScript, frameworks comme React ou Vue.', say: 'Les devs front sont tes interlocuteurs principaux en UI.' },
  { term: 'Back-end', cat: 'Web', also: ['back'], def: 'Tout ce qui tourne sur le serveur : logique métier, sécurité, bases de données, API. Invisible pour l’utilisateur, mais il sent sa lenteur ou ses erreurs.' },
  { term: 'Full-stack', cat: 'Web', def: 'Un·e dev qui fait à la fois du front-end et du back-end.' },
]);
PB.memo({ title: 'Le web en 6 mots', color: '#ffc847', rows: [
  ['HTML', 'Structure et sens du contenu'],
  ['CSS', 'Apparence et mise en page'],
  ['JavaScript', 'Comportement et interactions'],
  ['client', 'Le navigateur qui demande'],
  ['serveur', 'La machine qui répond'],
  ['HTTP', 'Le langage de leurs échanges'],
] });
})();
