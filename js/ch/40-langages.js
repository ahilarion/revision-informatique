/* Chapitre 40 : Les langages — niveaux, langages courants, points communs, écosystème, lire du code. */
(function () {
const { esc } = PB;

/* ---------- styles propres au chapitre (préfixe lg-) ---------- */
const st = document.createElement('style');
st.textContent = `
.lg-box{border:1px solid var(--line);border-radius:14px;background:var(--card);padding:14px;display:grid;gap:14px}
.lg-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;align-items:end;padding:0 2px}
.lg-col{display:flex;flex-direction:column;align-items:stretch;justify-content:flex-end;min-width:0}
.lg-catslot{height:70px;display:flex;justify-content:center;align-items:flex-end}
.lg-catslot svg{width:62px;height:auto}
.lg-step{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:2px;border:1.5px solid #1d1a1f38;border-bottom-width:3px;border-radius:12px 12px 4px 4px;color:#1d1a1f;font:600 16px/1.15 var(--display);padding:10px 4px;cursor:pointer;min-height:44px;text-align:center;transition:filter .15s,transform .15s}
.lg-step small{font:700 11.5px/1.2 var(--text);opacity:.85}
.lg-step:hover{filter:brightness(1.06)}
.lg-step[aria-pressed=true]{box-shadow:0 0 0 3px var(--card),0 0 0 6px var(--ink)}
.lg-axis{display:flex;justify-content:space-between;font:700 13px var(--text);color:var(--soft);border-top:1px solid var(--line-strong);padding-top:6px;margin:0 2px}
.lg-panel{display:grid;gap:10px}
.lg-panel h3{font-size:21px;margin:0}
.lg-meters{display:flex;gap:16px;flex-wrap:wrap;font-size:14px;font-weight:700;color:var(--soft)}
.lg-meter{display:flex;align-items:center;gap:6px}
.lg-meter i{display:inline-block;width:16px;height:10px;border-radius:4px;background:var(--line)}
.lg-meter i.on{background:var(--tang)}
.lg-kv{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 10px;font-size:15px}
.lg-kv b{color:var(--soft);font-size:13.5px;text-transform:uppercase;letter-spacing:.03em;padding-top:2px}
.lg-chips{display:flex;gap:6px;flex-wrap:wrap}
.lg-chips .chip{min-height:44px}
.lg-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr));gap:12px}
.lg-card{border:1px solid var(--line);border-radius:14px;background:var(--card);padding:12px 14px;display:flex;flex-direction:column;gap:8px;font-size:15px;min-width:0}
.lg-card header{display:flex;gap:10px;align-items:center}
.lg-sig{flex:none;width:48px;height:48px;border-radius:12px;border:1.5px solid #1d1a1f38;display:grid;place-items:center;font:600 16px var(--display);color:#1d1a1f}
.lg-card h4{margin:0;font-size:19px}
.lg-card .muted{font-size:13.5px}
.lg-card p{margin:0}
.lg-card .codebox pre{font-size:13px;padding:10px 12px}
.lg-card .lg-tags{display:flex;gap:4px;flex-wrap:wrap}
.lg-anec{background:var(--card2);border-radius:10px;padding:8px 10px;font-size:14px}
.lg-count{font-weight:700;color:var(--soft);font-size:14px}
.lg-same{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr));gap:10px}
.lg-same .codebox pre{font-size:13px;line-height:1.55;padding:10px 0}
.lg-same code{display:inline-block;min-width:100%}
.lg-ln{display:block;padding:0 12px;white-space:pre;border-left:4px solid transparent;transition:background .2s,opacity .2s}
.lg-dim .lg-ln{opacity:.42}
.lg-dim .lg-ln.on{opacity:1;background:#ffc84733;border-left-color:#ffc847}
.lg-sum{background:var(--sun-bg);border-radius:12px;padding:10px 14px;font-size:15.5px}
.lg-guess .codebox pre{font-size:15px}
.lg-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.lg-opts .btn{width:100%}
.lg-opts .btn.good{background:var(--mint-bg);border-color:var(--mint)}
.lg-opts .btn.bad{background:var(--pink-bg);border-color:var(--pink)}
.lg-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.lg-git svg{width:100%;height:auto;display:block}
.lg-git [data-min]{transition:opacity .4s}
.lg-say{background:var(--sky-bg);border-radius:12px;padding:8px 12px;font-weight:700;font-size:15px}
.lg-read{display:grid;gap:0;background:var(--code-bg);border-radius:14px;border:1px solid #0f0d12;padding:8px 0;overflow-x:auto}
.lg-read button{all:unset;box-sizing:border-box;display:block;width:100%;min-width:max-content;padding:4px 14px;font:14px/1.6 var(--mono);color:var(--code-ink);white-space:pre;cursor:pointer;border-left:4px solid transparent;min-height:30px}
.lg-read button:hover{background:#ffffff12}
.lg-read button:focus-visible{outline:3px solid #ffc847;outline-offset:-3px}
.lg-read button[aria-pressed=true]{background:#ffc84730;border-left-color:#ffc847}
.lg-expl{border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:var(--card2);font-size:16px;min-height:90px}
@media(max-width:520px){.lg-step{font-size:12.5px;padding:8px 2px}.lg-step small{font-size:10.5px}.lg-catslot{height:54px}.lg-catslot svg{width:48px}.lg-opts{grid-template-columns:minmax(0,1fr)}}
`;
document.head.appendChild(st);

/* ---------- utilitaire : code avec commentaires « ; » (assembleur) ---------- */
const hlAsm = code => code.split('\n').map(l => {
  const i = l.indexOf(';');
  return i < 0 ? PB.hl(l, 'asm') : PB.hl(l.slice(0, i), 'asm') + `<span class="tok-c">${esc(l.slice(i))}</span>`;
}).join('\n');
const box = (inner, label) => `<div class="codebox"><div class="bar"><span class="lang">${esc(label)}</span></div><pre><code>${inner}</code></pre></div>`;

/* ============ Widget : l'escalier des niveaux ============ */
PB.widget('lang-stairs', (el) => {
  const L = [
    { nom: 'Binaire', titre: 'en binaire', sous: 'langage machine', col: '#b9b3c4', h: 64, lis: 1, ctl: 4,
      code: box(esc('10111000 00000010 00000000 00000000 00000000\n10000011 11000000 00000011'), 'Langage machine (x86-64)'),
      txt: 'La seule langue que le processeur comprend : des 0 et des 1. La première ligne veut dire « range 2 dans la case <code>eax</code> », la seconde « ajoute 3 ». En hexadécimal (plus lisible), ça donne <code>B8 02 00 00 00</code> puis <code>83 C0 03</code>.',
      qui: 'Personne ne l’écrit à la main aujourd’hui. C’est ce que produisent les outils de traduction.',
      trad: 'Rien : le processeur l’exécute directement. Mais il dépend du processeur : un Mac à puce Apple (ARM) ne comprendrait pas ce code de PC.' },
    { nom: 'Assembleur', titre: 'en assembleur', sous: 'très bas niveau', col: '#6ec6ff', h: 104, lis: 2, ctl: 4,
      code: box(hlAsm('mov eax, 2    ; range 2 dans le registre eax\nadd eax, 3    ; ajoute 3 : eax vaut maintenant 5'), 'Assembleur (x86-64)'),
      txt: 'Chaque ligne correspond à <b>une</b> instruction du processeur, avec des petits mots (<code>mov</code>, <code>add</code>) à la place des 0 et des 1. Pour afficher le résultat à l’écran, il faudrait encore une dizaine de lignes !',
      qui: 'Des spécialistes : pilotes de matériel, optimisations extrêmes, sécurité informatique, rétro-gaming.',
      trad: 'Un programme appelé lui aussi « assembleur », qui convertit chaque ligne en binaire.' },
    { nom: 'C', titre: 'en C', sous: 'bas niveau', col: '#ffc847', h: 144, lis: 3, ctl: 3,
      code: PB.codeBox('#include <stdio.h>\n\nint main(void) {\n    int resultat = 2 + 3;\n    printf("%d\\n", resultat);\n    return 0;\n}', 'c'),
      txt: 'Enfin, on écrit <code>2 + 3</code> comme en maths ! Mais il faut préciser le type (<code>int</code> = nombre entier), écrire une fonction <code>main</code>, et c’est au dev de gérer la mémoire. On le dit « bas niveau » parce qu’il reste très proche de la machine.',
      qui: 'Systèmes d’exploitation (Linux), objets connectés, moteurs de jeux et… les interpréteurs d’autres langages (l’interpréteur officiel de Python est écrit en C).',
      trad: 'Un <b>compilateur</b>, qui transforme tout le fichier en langage machine avant de le lancer.' },
    { nom: 'Python / JS', titre: 'en Python et en JavaScript', sous: 'haut niveau', col: '#3fd8b0', h: 184, lis: 4, ctl: 1,
      code: PB.codeBox('resultat = 2 + 3\nprint(resultat)', 'py') + '<div style="height:8px"></div>' + PB.codeBox('const resultat = 2 + 3;\nconsole.log(resultat);', 'js'),
      txt: 'Deux lignes. Pas de type à écrire, pas de mémoire à gérer, et l’affichage est intégré. Tu penses à <i>ce que</i> tu veux, pas à <i>comment</i> la machine le fait.',
      qui: 'L’immense majorité des devs web, data et IA.',
      trad: 'Un <b>interpréteur</b> (Python) ou le moteur JavaScript du navigateur, qui traduit pendant l’exécution (avec un compilateur JIT pour accélérer).' },
  ];
  el.innerHTML = `<div class="lg-box"><div class="lg-steps" role="group" aria-label="Niveaux de langage">${L.map((l, i) => `<div class="lg-col"><div class="lg-catslot" data-cat="${i}"></div><button type="button" class="lg-step" data-i="${i}" aria-pressed="false" style="background:${l.col};height:${l.h}px">${l.nom}<small>${l.sous}</small></button></div>`).join('')}</div>
    <div class="lg-axis"><span>← proche de la machine</span><span>proche de l’humain →</span></div>
    <div class="lg-panel" aria-live="polite"></div></div>`;
  const panel = el.querySelector('.lg-panel');
  const pips = (n, label) => `<span class="lg-meter">${label} ${[1, 2, 3, 4].map(k => `<i class="${k <= n ? 'on' : ''}"></i>`).join('')}</span>`;
  const set = i => {
    const l = L[i];
    el.querySelectorAll('.lg-step').forEach((b, j) => b.setAttribute('aria-pressed', i === j));
    el.querySelectorAll('[data-cat]').forEach((s, j) => { s.innerHTML = j === i ? PB.cat(i === 3 ? 'happy' : i === 0 ? 'oops' : 'think', { label: 'Biscotte sur la marche ' + l.nom }) : ''; });
    panel.innerHTML = `<h3>2 + 3 ${l.titre}</h3>
      <div class="lg-meters">${pips(l.lis, 'Lisible par un humain')}${pips(l.ctl, 'Contrôle sur la machine')}</div>
      ${l.code}<p style="margin:0">${l.txt}</p>
      <div class="lg-kv"><b>Qui l’écrit</b><span>${l.qui}</span><b>Traduit par</b><span>${l.trad}</span></div>`;
  };
  el.querySelectorAll('.lg-step').forEach(b => b.onclick = () => set(+b.dataset.i));
  set(0);
});

/* ============ Widget : fiches des langages courants ============ */
const LANGS = [
  { nom: 'JavaScript', sig: 'JS', col: '#ffc847', an: '1995', par: 'Brendan Eich, chez Netscape', dom: ['front', 'back', 'mobile'],
    sert: 'Le langage de programmation de tous les navigateurs : c’est lui qui rend les pages interactives. Avec Node.js, il tourne aussi sur les serveurs.',
    ou: 'Tous les sites web, les serveurs Node.js, des applis mobiles (React Native), des applis de bureau (VS Code, Slack, Figma en version bureau).',
    code: 'document.querySelector(".adopter").addEventListener("click", adopter);', lang: 'js',
    anec: 'Sa première version a été écrite en une dizaine de jours. Son nom était un coup marketing pour profiter de la mode de Java, avec qui il n’a presque rien en commun.' },
  { nom: 'TypeScript', sig: 'TS', col: '#6ec6ff', an: '2012', par: 'Microsoft (Anders Hejlsberg)', dom: ['front', 'back', 'mobile'],
    sert: 'JavaScript + des types. Le code est vérifié avant d’être lancé, puis converti (transpilé) en JavaScript classique.',
    ou: 'La plupart des projets front récents (Angular l’impose, React et Vue l’utilisent largement) et beaucoup de serveurs Node.js.',
    code: 'function adopter(chat: Chat): string {\n  return chat.nom;\n}', lang: 'ts',
    anec: 'Son créateur a aussi conçu C#. D’après le rapport Octoverse 2025 de GitHub, TypeScript est passé en tête des langages de la plateforme, en nombre de contributeurs.' },
  { nom: 'Python', sig: 'Py', col: '#3fd8b0', an: '1991', par: 'Guido van Rossum', dom: ['back', 'data'],
    sert: 'Un langage réputé très lisible, star de la data et de l’intelligence artificielle. Aussi pour les serveurs web et les scripts d’automatisation.',
    ou: 'IA et machine learning (PyTorch), analyse de données (pandas), back-end (Django, FastAPI), enseignement, scripts.',
    code: 'adultes = [c for c in chats if c.age > 2]', lang: 'py',
    anec: 'Son nom ne vient pas du serpent mais des Monty Python, la troupe comique britannique préférée de son créateur.' },
  { nom: 'PHP', sig: 'PHP', col: '#c7a6ff', an: '1995', par: 'Rasmus Lerdorf', dom: ['back'],
    sert: 'Le langage historique des serveurs web : il fabrique les pages HTML à la volée avant de les envoyer au navigateur.',
    ou: 'WordPress (une énorme part des sites du monde), Wikipédia, beaucoup de sites e-commerce ; frameworks Laravel et Symfony.',
    code: '<?php echo "Bonjour " . $chat["nom"]; ?>', lang: 'php',
    anec: 'PHP voulait d’abord dire « Personal Home Page ». Et Symfony, l’un de ses grands frameworks, est français : créé par Fabien Potencier.' },
  { nom: 'Java', sig: 'Java', col: '#ff8a65', an: '1995', par: 'James Gosling, chez Sun Microsystems', dom: ['back', 'mobile'],
    sert: 'Un langage robuste et très structuré, qui tourne partout où une machine virtuelle Java (JVM) est installée.',
    ou: 'Les gros systèmes d’entreprise (banques, assurances, administrations) avec Spring, les applis Android historiques, Minecraft (édition Java).',
    code: 'System.out.println("Miaou !");', lang: 'java',
    anec: 'Sa devise d’origine : « Write once, run anywhere » (écrire une fois, exécuter partout). Son logo est une tasse de café fumante : Java, c’est aussi un surnom du café en anglais américain.' },
  { nom: 'C#', sig: 'C#', col: '#b48cff', an: '2000', par: 'Microsoft (Anders Hejlsberg)', dom: ['back', 'jeux'],
    sert: 'Le langage phare de Microsoft et de sa plateforme .NET : logiciels Windows, serveurs web et beaucoup de jeux vidéo.',
    ou: 'Le moteur de jeu Unity (énormément de jeux indépendants et mobiles), les back-ends ASP.NET Core, les logiciels d’entreprise.',
    code: 'Console.WriteLine($"Bonjour {chat.Nom}");', lang: 'cs',
    anec: 'Se prononce « C sharp » : le dièse de la musique, une note au-dessus de do (C en notation anglaise). On l’écrit avec un croisillon #, plus simple à taper.' },
  { nom: 'C / C++', sig: 'C++', col: '#8fd0ff', an: '1972 / 1985', par: 'Dennis Ritchie (C), Bjarne Stroustrup (C++)', dom: ['systemes', 'jeux'],
    sert: 'Les langages de la performance : proches de la machine, ils gèrent la mémoire à la main. C++ ajoute au C les classes et bien d’autres outils.',
    ou: 'Systèmes d’exploitation (Linux, Windows), navigateurs (Chrome), moteurs de jeu (Unreal Engine), objets connectés, logiciels créatifs.',
    code: 'printf("%d chats à adopter\\n", nb);', lang: 'c',
    anec: 'Le moteur de dessin de Figma est écrit en C++, puis compilé en WebAssembly pour tourner à pleine vitesse dans ton navigateur.' },
  { nom: 'Swift', sig: 'Sw', col: '#ff7a45', an: '2014', par: 'Apple (Chris Lattner)', dom: ['mobile'],
    sert: 'Le langage moderne d’Apple pour toutes ses plateformes, successeur d’Objective-C.',
    ou: 'Les applis iPhone, iPad, Mac, Apple Watch, avec SwiftUI pour décrire les interfaces.',
    code: 'Text("Biscotte").font(.title)', lang: 'swift',
    anec: 'SwiftUI décrit l’interface de façon déclarative, exactement comme React : tu retrouveras les mêmes idées au chapitre suivant.' },
  { nom: 'Kotlin', sig: 'Kt', col: '#e08cff', an: '2011 (v1 en 2016)', par: 'JetBrains', dom: ['mobile', 'back'],
    sert: 'Un Java plus moderne et plus concis, compatible avec lui. Langage recommandé par Google pour Android depuis 2019.',
    ou: 'Les applis Android (avec Jetpack Compose pour les interfaces), des serveurs, du code partagé iOS/Android (Kotlin Multiplatform).',
    code: 'val chat = Chat(nom = "Biscotte", age = 3)', lang: 'kotlin',
    anec: 'Java porte le nom d’une île ; Kotlin aussi : une île russe près de Saint-Pétersbourg, où travaillait une partie de l’équipe.' },
  { nom: 'Go', sig: 'Go', col: '#7fdbff', an: '2009', par: 'Google (Robert Griesemer, Rob Pike, Ken Thompson)', dom: ['back', 'systemes'],
    sert: 'Un langage volontairement simple, compilé et très efficace pour les serveurs qui gèrent beaucoup de requêtes en même temps.',
    ou: 'L’infrastructure du cloud (Docker et Kubernetes sont écrits en Go), beaucoup d’API et de microservices.',
    code: 'fmt.Println("Miaou", chat.Nom)', lang: 'go',
    anec: 'Sa mascotte est un gopher, un petit rongeur. Et Ken Thompson, l’un de ses créateurs, avait co-créé Unix à la fin des années 1960.' },
  { nom: 'Rust', sig: 'Rs', col: '#ffab91', an: '2015 (v1)', par: 'Graydon Hoare, puis Mozilla et la communauté', dom: ['systemes', 'back'],
    sert: 'Aussi rapide que le C++, mais son compilateur empêche toute une famille de bugs de mémoire avant même de lancer le programme.',
    ou: 'Outils système, navigateurs (Firefox), le noyau Linux (qui l’accepte depuis 2022), outils web ultra-rapides, WebAssembly.',
    code: 'let nom = String::from("Biscotte");', lang: 'rust',
    anec: 'Pendant près de dix ans d’affilée, l’enquête Stack Overflow l’a classé langage le plus « aimé », puis le plus « admiré ». Ses fans s’appellent les « Rustaceans », et sa mascotte officieuse est un crabe, Ferris.' },
  { nom: 'SQL', sig: 'SQL', col: '#ffd27a', an: '1974', par: 'IBM (Donald Chamberlin et Raymond Boyce)', dom: ['bdd', 'data', 'back'],
    sert: 'Le langage pour interroger et modifier les bases de données relationnelles. On décrit ce qu’on veut, la base trouve comment le récupérer.',
    ou: 'Partout où il y a des données : PostgreSQL, MySQL, SQLite (présent dans ton téléphone), les outils d’analyse.',
    code: 'SELECT nom FROM chats WHERE age > 2;', lang: 'sql',
    anec: 'Il s’appelait d’abord SEQUEL : on entend encore les deux prononciations, « S-Q-L » et « sequel ». Plus de 50 ans, et jamais autant utilisé.' },
  { nom: 'HTML / CSS', sig: '</>', col: '#ff8fab', an: '1991 / 1996', par: 'Tim Berners-Lee (HTML), Håkon Wium Lie et Bert Bos (CSS)', dom: ['front'],
    sert: 'Pas des langages de programmation, mais les fondations de toute page : HTML structure le contenu, CSS l’habille.',
    ou: 'Chaque page web, les e-mails mis en forme, et même certaines interfaces d’applis.',
    code: '<button class="adopter">Adopter</button>', lang: 'html',
    anec: 'Le tout premier site web, créé au CERN, est toujours consultable à son adresse d’origine (info.cern.ch).' },
];
const DOMS = [['', 'Tout'], ['front', 'Web front'], ['back', 'Web back'], ['mobile', 'Mobile'], ['data', 'Data & IA'], ['jeux', 'Jeux vidéo'], ['systemes', 'Systèmes & cloud'], ['bdd', 'Bases de données']];
const DOM_NAME = Object.fromEntries(DOMS);
PB.widget('lang-cards', (el) => {
  el.innerHTML = `<div class="lg-box"><div class="lg-chips" role="group" aria-label="Filtrer par domaine">${DOMS.map(([k, n], i) => `<button type="button" class="chip" aria-pressed="${i === 0}" data-d="${k}">${n}</button>`).join('')}</div>
    <div class="lg-count" aria-live="polite"></div><div class="lg-grid"></div></div>`;
  const grid = el.querySelector('.lg-grid'), count = el.querySelector('.lg-count');
  const draw = d => {
    const list = LANGS.filter(l => !d || l.dom.includes(d));
    count.textContent = `${list.length} langage${list.length > 1 ? 's' : ''}${d ? ' pour « ' + DOM_NAME[d] + ' »' : ''}`;
    grid.innerHTML = list.map(l => `<article class="lg-card"><header><span class="lg-sig" style="background:${l.col}">${esc(l.sig)}</span><div><h4>${esc(l.nom)}</h4><div class="muted">${esc(l.an)} · ${esc(l.par)}</div></div></header>
      <div class="lg-tags">${l.dom.map(x => `<span class="tag">${DOM_NAME[x]}</span>`).join('')}</div>
      <p><b>À quoi il sert.</b> ${l.sert}</p><p><b>Où tu le croiseras.</b> ${l.ou}</p>
      ${PB.codeBox(l.code, l.lang)}
      <div class="lg-anec"><b>Le saviez-vous ?</b> ${l.anec}</div></article>`).join('');
  };
  el.querySelectorAll('.chip').forEach(c => c.onclick = () => { el.querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x === c)); draw(c.dataset.d); });
  draw('');
});

/* ============ Le même programme dans six langages (avec étiquettes par ligne) ============ */
// m = commentaire, d = données (liste), t = types écrits, f = fonction, b = boucle, c = condition, a = affichage
const PROGS = [
  { k: 'js', label: 'JavaScript', lang: 'js', src: `m|// Les chats du refuge
d|const chats = [
d|  { nom: "Biscotte", age: 3 },
d|  { nom: "Minuit", age: 1 },
d|  { nom: "Caramel", age: 5 },
d|];
|
f|function afficherAdultes(liste) {
b|  for (const chat of liste) {
c|    if (chat.age > 2) {
a|      console.log(chat.nom + " a " + chat.age + " ans");
c|    }
b|  }
f|}
|
f|afficherAdultes(chats);`,
    note: 'Des objets <code>{ nom: …, age: … }</code>, des accolades pour délimiter les blocs, un point-virgule en fin d’instruction. Aucun type écrit : JavaScript est à typage dynamique.' },
  { k: 'py', label: 'Python', lang: 'py', src: `m|# Les chats du refuge
d|chats = [
d|    {"nom": "Biscotte", "age": 3},
d|    {"nom": "Minuit", "age": 1},
d|    {"nom": "Caramel", "age": 5},
d|]
|
f|def afficher_adultes(liste):
b|    for chat in liste:
c|        if chat["age"] > 2:
a|            print(f"{chat['nom']} a {chat['age']} ans")
|
f|afficher_adultes(chats)`,
    note: 'Pas d’accolades : c’est l’<b>indentation</b> (le décalage) qui délimite les blocs, et les deux-points <code>:</code> qui les ouvrent. Les noms s’écrivent en <code>snake_case</code>.' },
  { k: 'php', label: 'PHP', lang: 'php', src: `|<?php
m|// Les chats du refuge
d|$chats = [
d|    ["nom" => "Biscotte", "age" => 3],
d|    ["nom" => "Minuit", "age" => 1],
d|    ["nom" => "Caramel", "age" => 5],
d|];
|
ft|function afficherAdultes(array $liste): void {
b|    foreach ($liste as $chat) {
c|        if ($chat["age"] > 2) {
a|            echo $chat["nom"] . " a " . $chat["age"] . " ans\\n";
c|        }
b|    }
f|}
|
f|afficherAdultes($chats);`,
    note: 'Toutes les variables commencent par <code>$</code>, le point <code>.</code> colle les textes et <code>=&gt;</code> associe une clé à une valeur. Les types (<code>array</code>, <code>void</code>) sont facultatifs.' },
  { k: 'java', label: 'Java', lang: 'java', src: `|import java.util.List;
|
|public class Refuge {
dt|    record Chat(String nom, int age) {}
|
ft|    static void afficherAdultes(List<Chat> liste) {
bt|        for (Chat chat : liste) {
c|            if (chat.age() > 2) {
a|                System.out.println(chat.nom() + " a " + chat.age() + " ans");
c|            }
b|        }
f|    }
|
ft|    public static void main(String[] args) {
m|        // Les chats du refuge
dt|        List<Chat> chats = List.of(
d|            new Chat("Biscotte", 3),
d|            new Chat("Minuit", 1),
d|            new Chat("Caramel", 5)
d|        );
f|        afficherAdultes(chats);
f|    }
|}`,
    note: 'Tout vit dans une <b>classe</b> et le programme démarre par <code>main</code>. Les types sont écrits partout : <code>int</code>, <code>String</code>, <code>List&lt;Chat&gt;</code>. Les versions récentes de Java permettent des programmes plus courts, mais tu verras surtout cette forme.' },
  { k: 'cs', label: 'C#', lang: 'cs', src: `m|// Les chats du refuge
dt|var chats = new List<Chat> {
d|    new("Biscotte", 3),
d|    new("Minuit", 1),
d|    new("Caramel", 5),
d|};
|
f|AfficherAdultes(chats);
|
ft|void AfficherAdultes(List<Chat> liste) {
b|    foreach (var chat in liste) {
c|        if (chat.Age > 2) {
a|            Console.WriteLine($"{chat.Nom} a {chat.Age} ans");
c|        }
b|    }
f|}
|
dt|record Chat(string Nom, int Age);`,
    note: 'Un cousin de Java (même famille de syntaxe). Les méthodes et propriétés prennent une majuscule : <code>AfficherAdultes</code>, <code>chat.Age</code>. <code>var</code> laisse le compilateur deviner le type.' },
  { k: 'swift', label: 'Swift', lang: 'swift', src: `m|// Les chats du refuge
dt|struct Chat {
dt|    let nom: String
dt|    let age: Int
dt|}
|
d|let chats = [
d|    Chat(nom: "Biscotte", age: 3),
d|    Chat(nom: "Minuit", age: 1),
d|    Chat(nom: "Caramel", age: 5),
d|]
|
ft|func afficherAdultes(_ liste: [Chat]) {
b|    for chat in liste {
c|        if chat.age > 2 {
a|            print("\\(chat.nom) a \\(chat.age) ans")
c|        }
b|    }
f|}
|
f|afficherAdultes(chats)`,
    note: 'On décrit d’abord la forme d’un chat avec une <code>struct</code>. Pas de point-virgule, pas de parenthèses obligatoires autour de la condition, et <code>\\(…)</code> glisse une valeur dans un texte.' },
];
const parse = src => src.split('\n').map(l => { const i = l.indexOf('|'); return { tags: l.slice(0, i), code: l.slice(i + 1) }; });
PROGS.forEach(p => { p.lines = parse(p.src); p.code = p.lines.map(l => l.code).join('\n'); });

const NOTIONS = [
  { k: 'm', nom: 'Commentaire', sum: 'Une note pour les humains, ignorée par la machine. <code>//</code> en JavaScript, PHP, Java, C# et Swift ; <code>#</code> en Python.' },
  { k: 'd', nom: 'Liste de données', sum: 'Partout une <b>liste</b> (tableau) de chats avec un nom et un âge. Objets en JS, dictionnaires en Python, tableaux associatifs en PHP ; Java, C# et Swift décrivent d’abord la forme d’un chat (<code>record</code>, <code>struct</code>).' },
  { k: 't', nom: 'Types écrits', sum: 'JavaScript et Python : <b>aucun type écrit</b> (typage dynamique). PHP : facultatifs. Java, C# et Swift : <code>int</code>, <code>String</code>, <code>Int</code>… vérifiés avant l’exécution (typage statique).' },
  { k: 'f', nom: 'Fonction', sum: 'On définit une fonction une fois, puis on l’<b>appelle</b> par son nom. <code>function</code> (JS, PHP), <code>def</code> (Python), <code>func</code> (Swift) ; en Java et C#, le type de retour (<code>void</code> = rien) remplace le mot-clé.' },
  { k: 'b', nom: 'Boucle', sum: '« Pour chaque chat de la liste… » : <code>for…of</code> (JS), <code>for…in</code> (Python, Swift), <code>foreach…as</code> (PHP), <code>for (… : …)</code> (Java), <code>foreach…in</code> (C#). En Python, pas d’accolade fermante : le bloc s’arrête quand le décalage s’arrête.' },
  { k: 'c', nom: 'Condition', sum: '<code>if</code> partout, avec la même comparaison <code>&gt; 2</code>. Parenthèses obligatoires en JS, PHP, Java et C# ; inutiles en Python (qui ajoute <code>:</code>) et en Swift.' },
  { k: 'a', nom: 'Affichage', sum: '<code>console.log</code>, <code>print</code>, <code>echo</code>, <code>System.out.println</code>, <code>Console.WriteLine</code>, <code>print</code> : six façons de dire « écris ça ».' },
];
PB.widget('lang-same', (el) => {
  el.innerHTML = `<div class="lg-box"><div class="lg-chips" role="group" aria-label="Notion à surligner">${NOTIONS.map((n, i) => `<button type="button" class="chip" aria-pressed="false" data-k="${n.k}">${n.nom}</button>`).join('')}<button type="button" class="chip" aria-pressed="true" data-k="">Rien</button></div>
    <div class="lg-sum" aria-live="polite"></div>
    <div class="lg-same">${PROGS.map(p => `<div class="codebox"><div class="bar"><span class="lang">${p.label}</span></div><pre><code>${p.lines.map(l => `<span class="lg-ln" data-t="${l.tags}">${l.code ? (p.lang === 'swift' ? PB.hl(l.code, 'swift') : PB.hl(l.code, p.lang)) : ' '}</span>`).join('')}</code></pre></div>`).join('')}</div></div>`;
  const sum = el.querySelector('.lg-sum'), wrap = el.querySelector('.lg-same');
  const set = k => {
    el.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.k === k));
    wrap.classList.toggle('lg-dim', !!k);
    el.querySelectorAll('.lg-ln').forEach(s => s.classList.toggle('on', !!k && s.dataset.t.includes(k)));
    const n = NOTIONS.find(x => x.k === k);
    sum.innerHTML = n ? `<b>${n.nom}.</b> ${n.sum}` : 'Choisis une notion : elle s’allume dans les six programmes à la fois.';
  };
  el.querySelectorAll('.chip').forEach(c => c.onclick = () => set(c.dataset.k));
  set('');
});

/* ============ Widget : devine le langage ============ */
const GUESS = [
  { code: 'print(f"Bonjour {nom} !")', lang: 'py', ans: 'Python', why: '<code>print</code> sans point-virgule et la chaîne <code>f"…"</code> : du Python.' },
  { code: 'echo "Bonjour " . $nom . " !";', lang: 'php', ans: 'PHP', why: 'Le <code>$</code> devant la variable et le point <code>.</code> qui colle les textes : la signature de PHP.' },
  { code: 'console.log(`Bonjour ${nom} !`);', lang: 'js', ans: 'JavaScript', why: '<code>console.log</code> et les accents graves avec <code>${…}</code> : JavaScript.' },
  { code: 'System.out.println("Bonjour " + nom + " !");', lang: 'java', ans: 'Java', why: '<code>System.out.println</code> : impossible de faire plus Java.' },
  { code: 'Console.WriteLine($"Bonjour {nom} !");', lang: 'cs', ans: 'C#', why: '<code>Console.WriteLine</code> avec une majuscule et la chaîne <code>$"…"</code> : C#.' },
  { code: 'fmt.Println("Bonjour", nom)', lang: 'go', ans: 'Go', why: 'Le paquet <code>fmt</code> et sa fonction <code>Println</code> : du Go.' },
  { code: 'println!("Bonjour {} !", nom);', lang: 'rust', ans: 'Rust', why: 'Le point d’exclamation de <code>println!</code> signale une « macro » : typique de Rust.' },
  { code: 'SELECT nom FROM chats WHERE age > 2;', lang: 'sql', ans: 'SQL', why: '<code>SELECT … FROM … WHERE</code> : on interroge une base de données en SQL.' },
  { code: 'let nom: string = "Biscotte";', lang: 'ts', ans: 'TypeScript', why: '<code>: string</code> (en minuscules) après le nom : un type ajouté à du JavaScript. Swift écrirait <code>String</code> avec une majuscule.' },
  { code: 'printf("Bonjour %s !\\n", nom);', lang: 'c', ans: 'C', why: '<code>printf</code> avec <code>%s</code> et <code>\\n</code> : le bon vieux C.' },
  { code: 'val nom = "Biscotte"', lang: 'kotlin', ans: 'Kotlin', why: '<code>val</code> pour une valeur qui ne change pas, sans point-virgule : Kotlin.' },
  { code: 'print("Bonjour \\(nom) !")', lang: 'swift', ans: 'Swift', why: '<code>\\(…)</code> pour glisser une variable dans un texte : la marque de Swift.' },
];
PB.widget('lang-guess', (el) => {
  const names = [...new Set(GUESS.map(g => g.ans))];
  const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let order, i, score, answered;
  const start = () => { order = shuffle(GUESS).slice(0, 8); i = 0; score = 0; show(); };
  const show = () => {
    answered = false;
    if (i >= order.length) {
      el.innerHTML = `<div class="lg-box lg-guess"><div class="lg-row" style="justify-content:space-between"><b style="font-size:19px">Score : ${score} / ${order.length}</b></div>
        <p style="margin:0">${score === order.length ? 'Sans faute ! Tu as l’œil d’une vraie dev polyglotte.' : score >= 5 ? 'Très bien ! Les détails qui te restent viendront en croisant du code.' : 'C’est normal au début : relis les explications, puis retente ta chance.'}</p>
        <div><button type="button" class="btn main" data-again>Rejouer (nouvelles questions)</button></div></div>`;
      el.querySelector('[data-again]').onclick = start;
      if (score === order.length) PB.celebrate(el.querySelector('[data-again]'));
      return;
    }
    const g = order[i];
    const opts = shuffle([g.ans, ...shuffle(names.filter(n => n !== g.ans)).slice(0, 3)]);
    el.innerHTML = `<div class="lg-box lg-guess"><div class="lg-row" style="justify-content:space-between"><b>Question ${i + 1} / ${order.length}</b><span class="tag">Score : ${score}</span></div>
      ${PB.codeBox(g.code, g.lang, 'Quel langage ?')}
      <div class="lg-opts">${opts.map(o => `<button type="button" class="btn" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>
      <div data-fb aria-live="polite"></div></div>`;
    el.querySelectorAll('[data-o]').forEach(b => b.onclick = () => {
      if (answered) return; answered = true;
      const ok = b.dataset.o === g.ans; if (ok) score++;
      el.querySelector('.tag').textContent = 'Score : ' + score;
      el.querySelectorAll('[data-o]').forEach(x => { x.classList.toggle('good', x.dataset.o === g.ans); if (x === b && !ok) x.classList.add('bad'); x.setAttribute('aria-disabled', 'true'); });
      el.querySelector('[data-fb]').innerHTML = `<p style="margin:0 0 10px"><b>${ok ? 'Bien vu !' : 'Raté : c’était ' + esc(g.ans) + '.'}</b> ${g.why}</p><button type="button" class="btn main small" data-next>${i + 1 < order.length ? 'Question suivante →' : 'Voir mon score'}</button>`;
      const nx = el.querySelector('[data-next]'); nx.onclick = () => { i++; show(); }; nx.focus();
    });
  };
  start();
});

/* ============ Widget : Git en 5 étapes ============ */
PB.widget('lang-git', (el) => {
  const S = [
    ['Le dépôt et ses commits', 'Un <b>dépôt</b> (<i>repository</i>, ou « repo ») contient le projet et tout son historique. Chaque rond est un <b>commit</b> : une photo du projet à un instant, avec un message comme « Ajoute la page d’adoption ». La ligne principale s’appelle <code>main</code>.', '« Je commit » = j’enregistre une étape.'],
    ['Une branche pour travailler tranquille', 'Pour développer ton nouveau bouton « Adopter » sans casser la version principale, le dev crée une <b>branche</b> : une ligne de travail parallèle, avec son propre nom.', '« Je crée une branche pour ce ticket. »'],
    ['Des commits sur la branche', 'Il code, enregistre des commits sur sa branche, puis les envoie sur GitHub : c’est le <b>push</b>. L’inverse, récupérer le travail des autres, c’est le <b>pull</b>.', '« J’ai push ma branche, tu peux regarder. »'],
    ['La pull request', 'Il ouvre une <b>pull request</b> (PR ; « merge request » sur GitLab) : une demande pour fusionner sa branche dans <code>main</code>. Les collègues relisent le code, commentent, approuvent : c’est la <b>review</b>.', '« Tu peux review ma PR ? » … « LGTM ! » (<i>Looks Good To Me</i> : ça me va).'],
    ['Le merge', 'La PR est acceptée : la branche est <b>fusionnée</b> (mergée) dans <code>main</code>. Des robots ont déjà lancé les tests automatiques sur la PR ; après le merge, ils mettent souvent le site à jour tout seuls : c’est la CI/CD (intégration et déploiement continus).', '« C’est mergé, ça part en prod ce soir. »'],
  ];
  const c = (x, y, col, min, r = 13) => `<circle data-min="${min}" cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="#1d1a1f" stroke-width="2.5"/>`;
  el.innerHTML = `<div class="lg-box lg-git"><svg viewBox="0 0 640 210" role="img" aria-label="Schéma des branches Git">
    <line x1="24" y1="160" x2="616" y2="160" stroke="#ff7a45" stroke-width="7" stroke-linecap="round"/>
    <text x="24" y="196" font-family="Figtree,system-ui,sans-serif" font-weight="700" font-size="17" fill="currentColor">main</text>
    <path data-min="1" d="M230 160 C260 160 262 70 300 70 L430 70" fill="none" stroke="#6ec6ff" stroke-width="7" stroke-linecap="round"/>
    <text data-min="1" x="262" y="44" font-family="JetBrains Mono,monospace" font-weight="600" font-size="15" fill="currentColor">feature/bouton-adopter</text>
    <path data-min="3" d="M430 70 C480 70 490 160 530 160" fill="none" stroke="#3fd8b0" stroke-width="5" stroke-dasharray="9 8"/>
    <g data-min="3"><rect x="436" y="96" width="122" height="32" rx="10" fill="#fff3cf" stroke="#1d1a1f" stroke-width="2"/><text x="497" y="118" text-anchor="middle" font-family="Figtree,system-ui,sans-serif" font-weight="700" font-size="15" fill="#1d1a1f">PR #42</text></g>
    <path data-min="4" d="M430 70 C480 70 490 160 530 160" fill="none" stroke="#3fd8b0" stroke-width="7"/>
    ${c(70, 160, '#ffc847', 0)}${c(150, 160, '#ffc847', 0)}${c(230, 160, '#ffc847', 0)}
    ${c(340, 70, '#8fd0ff', 2)}${c(430, 70, '#8fd0ff', 2)}
    ${c(530, 160, '#3fd8b0', 4, 16)}
    <text data-min="4" x="530" y="196" text-anchor="middle" font-family="Figtree,system-ui,sans-serif" font-weight="700" font-size="15" fill="currentColor">merge</text>
  </svg>
  <div><b data-t style="font-size:18px"></b><p data-x style="margin:6px 0 8px"></p><div class="lg-say" data-s></div></div>
  <div class="lg-row"><button type="button" class="btn small" data-prev>← Précédent</button><span class="tag" data-n></span><button type="button" class="btn small main" data-next>Suivant →</button></div></div>`;
  let i = 0;
  const draw = () => {
    el.querySelectorAll('[data-min]').forEach(n => { n.style.opacity = +n.dataset.min <= i ? 1 : 0; });
    el.querySelector('[data-t]').textContent = (i + 1) + '. ' + S[i][0];
    el.querySelector('[data-x]').innerHTML = S[i][1];
    el.querySelector('[data-s]').innerHTML = 'Ce que tu entendras : ' + S[i][2];
    el.querySelector('[data-n]').textContent = `Étape ${i + 1} / ${S.length}`;
    el.querySelector('[data-prev]').disabled = i === 0;
    el.querySelector('[data-next]').textContent = i === S.length - 1 ? 'Recommencer ↺' : 'Suivant →';
  };
  el.querySelector('[data-prev]').onclick = () => { if (i > 0) { i--; draw(); } };
  el.querySelector('[data-next]').onclick = () => { i = (i + 1) % S.length; draw(); };
  draw();
});

/* ============ Widget : lecture guidée de code inconnu (Kotlin) ============ */
PB.widget('lang-read', (el) => {
  const lines = [
    ['data class Chat(val nom: String, val age: Int, val adopte: Boolean)', '<b>Repère les noms.</b> <code>data class Chat</code> décrit la forme d’un chat, un peu comme un composant Figma et ses propriétés : un nom (du texte, <code>String</code>), un âge (un nombre entier, <code>Int</code>), adopté ou non (<code>Boolean</code> = vrai/faux). <code>val</code> = une valeur qui ne changera pas.'],
    ['', 'Une ligne vide : elle sépare deux idées, comme un paragraphe.'],
    ['fun chatsDisponibles(chats: List<Chat>): List<String> {', '<b>Trouve l’entrée et la sortie.</b> <code>fun</code> = fonction (oui, en Kotlin, les fonctions sont <i>fun</i>). Elle s’appelle <code>chatsDisponibles</code>, reçoit une liste de chats et renvoie une liste de textes (<code>List&lt;String&gt;</code>) : sans doute des prénoms.'],
    ['    return chats', '<b>Suis la donnée.</b> On va renvoyer la liste des chats… après trois transformations, une par ligne. Les lignes qui commencent par un point s’enchaînent comme sur un tapis roulant.'],
    ['        .filter { !it.adopte }', '<code>filter</code> garde seulement les éléments qui respectent la condition. <code>it</code> = « l’élément en cours », <code>!</code> = « pas ». Donc : on garde les chats <b>non adoptés</b>.'],
    ['        .sortedBy { it.age }', '<code>sortedBy</code> trie par âge, du plus petit au plus grand.'],
    ['        .map { it.nom }', '<code>map</code> transforme chaque chat en… son nom. On passe d’une liste de chats à une liste de prénoms.'],
    ['}', 'L’accolade ferme la fonction. En une phrase : « les noms des chats encore à adopter, du plus jeune au plus âgé ». Tu viens de lire du Kotlin !'],
  ];
  el.innerHTML = `<div class="lg-box"><div class="lg-read" role="group" aria-label="Code Kotlin, une ligne par bouton">${lines.map((l, i) => `<button type="button" aria-pressed="false" data-i="${i}">${l[0] ? PB.hl(l[0], 'kotlin') : ' '}</button>`).join('')}</div>
    <div class="lg-expl" aria-live="polite">Clique sur une ligne du code (commence par la première).</div></div>`;
  const ex = el.querySelector('.lg-expl');
  el.querySelectorAll('.lg-read button').forEach(b => b.onclick = () => {
    el.querySelectorAll('.lg-read button').forEach(x => x.setAttribute('aria-pressed', x === b));
    ex.innerHTML = `<span class="tag" style="margin-bottom:6px">Ligne ${+b.dataset.i + 1}</span><div style="margin-top:6px">${lines[b.dataset.i][1]}</div>`;
  });
});

/* =================== Le chapitre =================== */
const C = s => `<code>${esc(s)}</code>`;

PB.chapter({
  id: 'langages', order: 40, glyph: '01', color: '#c7a6ff',
  title: 'Les langages',
  subtitle: 'Niveaux, langages courants, points communs et outils du quotidien.',
  intro: 'Du binaire à Python, de PHP à Swift : comprendre la grande famille des langages, ce qui les distingue et, surtout, tout ce qu’ils ont en commun. De quoi suivre n’importe quelle conversation technique.',
  lessons: [
    /* ---------------- Leçon 1 ---------------- */
    {
      id: 'lang-niveaux', title: 'Les niveaux de langage', minutes: 13,
      summary: 'Du binaire au Python, compilé ou interprété, typé ou pas : la carte du monde des langages.',
      blocks: [
        { t: 'p', html: 'Ton ordinateur est très fort, mais il ne parle qu’une seule langue : le <b>binaire</b>, des 0 et des 1. Tous les langages que tu vas croiser (Python, JavaScript, PHP…) sont des façons plus humaines d’écrire des ordres, qui seront <b>traduits</b> en binaire avant d’être exécutés.' },
        { t: 'p', html: 'On les range par <b>niveau</b> : plus un langage est « bas », plus il est proche de la machine ; plus il est « haut », plus il est proche de notre façon de penser. Grimpe l’escalier avec Biscotte : à chaque marche, la même opération, <b>2 + 3</b>.' },
        { t: 'widget', name: 'lang-stairs' },
        { t: 'h', text: 'L’abstraction : oublier les détails' },
        { t: 'p', html: 'Chaque marche <b>cache</b> les détails de la marche du dessous : c’est l’[[abstraction]]. Quand tu écris <code>2 + 3</code> en Python, tu ne penses ni aux registres du processeur, ni à la mémoire. D’autres s’en sont occupés pour toi.' },
        { t: 'p', html: 'C’est comme dire « Biscotte, à table ! » au lieu de décrire chaque mouvement de ta main pour secouer la boîte de croquettes. Le résultat est le même, mais tu penses au <i>quoi</i>, pas au <i>comment</i>.' },
        { t: 'cards', items: [
          { title: '[[Bas niveau]] (assembleur, C)', color: '#6ec6ff', html: '<ul><li>Très rapide, très économe en mémoire</li><li>Contrôle total du matériel</li><li>Long à écrire, erreurs graves faciles</li><li>Pour : systèmes d’exploitation, pilotes, objets connectés, moteurs de jeux</li></ul>' },
          { title: '[[Haut niveau]] (Python, JavaScript, PHP…)', color: '#3fd8b0', html: '<ul><li>Lisible, rapide à écrire</li><li>Mémoire gérée automatiquement</li><li>Un peu moins performant, moins de contrôle</li><li>Pour : sites et applis web, data, IA, scripts, prototypes</li></ul>' },
        ] },
        { t: 'tip', html: '« Bas niveau » n’a rien de péjoratif : ça veut juste dire « proche de la machine ». Les devs qui écrivent du C ou du Rust font souvent un travail très pointu.' },
        { t: 'quiz', q: 'Lequel de ces codes est le plus proche de la machine ?', choices: [C('print(2 + 3)'), C('add eax, 3'), C('int resultat = 2 + 3;'), C('console.log(2 + 3)')], answer: 1, explain: '<code>add eax, 3</code> est de l’assembleur : une instruction directe pour le processeur. Le C (<code>int resultat…</code>) est juste au-dessus, Python et JavaScript tout en haut.' },

        { t: 'h', text: 'Compilé, interprété… ou les deux' },
        { t: 'p', html: 'Il faut bien traduire le code en langage machine. Il existe deux grandes méthodes, et une troisième qui mélange les deux. Imagine un livre écrit en anglais qu’on veut faire lire à des francophones.' },
        { t: 'cards', items: [
          { title: 'Compilé : le livre traduit', color: '#ffc847', html: 'Un traducteur traduit <b>tout le livre</b> avant sa sortie. Ensuite, les lecteurs lisent la version traduite, très vite. C’est le [[compilateur]] : il transforme tout le programme en fichier exécutable.<br><i>C, C++, Rust, Go, Swift.</i>' },
          { title: 'Interprété : l’interprète simultané', color: '#3fd8b0', html: 'Un interprète traduit <b>phrase par phrase</b>, en direct. Aucune préparation, mais c’est plus lent. C’est l’[[interpréteur]].<br><i>Python, PHP, et à l’origine JavaScript.</i>' },
          { title: 'JIT : l’interprète qui prend des notes', color: '#6ec6ff', html: 'Il commence en direct, repère les phrases qui reviennent souvent et les <b>prépare à l’avance</b> pour aller plus vite. C’est la compilation « juste à temps » ([[JIT]]).<br><i>JavaScript dans les navigateurs, Java, C#.</i>' },
        ] },
        { t: 'table', head: ['Langage', 'Comment il est traduit', 'Conséquence'], rows: [
          ['C, C++, Rust, Go, Swift', 'Compilé en code machine, pour un processeur et un système donnés', 'Très rapide ; il faut recompiler pour chaque plateforme'],
          ['Java, Kotlin, C#', 'Compilé en [[bytecode]], puis exécuté (et compilé JIT) par une machine virtuelle : la JVM pour Java et Kotlin, .NET pour C#', 'Le même fichier tourne partout où la machine virtuelle est installée'],
          ['JavaScript', 'Lu par le moteur du navigateur (V8 dans Chrome, SpiderMonkey dans Firefox, JavaScriptCore dans Safari), interprété puis compilé JIT', 'Pas d’étape de compilation à faire : on recharge la page et ça tourne'],
          ['Python, PHP', 'Interprétés (via un bytecode interne) ; des JIT existent mais restent optionnels ou expérimentaux', 'On modifie, on relance, c’est tout'],
          ['TypeScript', '[[Transpiler|Transpilé]] en JavaScript avant d’être exécuté', 'Les erreurs de type sont repérées avant même de lancer'],
        ] },
        { t: 'dev', html: '<ul><li>« <b>Ça compile ?</b> » = le code passe-t-il l’étape de traduction sans erreur ?</li><li>« <b>Le build</b> » = l’étape qui prépare le code pour la mise en ligne (compilation, transpilation, compression…). « Le build est cassé » : plus rien ne peut partir en ligne tant que ce n’est pas réparé.</li><li>« <b>C’est transpilé</b> » = le code d’origine (TypeScript, JSX…) est converti en JavaScript que le navigateur comprend.</li></ul>' },
        { t: 'fill', q: 'Le programme qui traduit TOUT le code en langage machine, avant de le lancer, s’appelle un…', answer: ['compilateur', 'un compilateur', 'compiler'], mono: false, placeholder: 'Un mot', explain: 'Le compilateur traduit tout d’avance (le livre traduit). L’interpréteur traduit au fur et à mesure (l’interprète simultané).' },

        { t: 'h', text: 'Typage statique ou dynamique' },
        { t: 'p', html: 'Chaque valeur a un <b>type</b> : nombre, texte (on dit « chaîne »), booléen (vrai/faux), liste… La vraie question : <i>quand</i> le langage vérifie-t-il qu’on ne mélange pas tout ?' },
        { t: 'tabs', items: [
          { label: 'TypeScript (statique)', lang: 'ts', code: 'let age: number = 3;\nage = "trois ans";\n// Erreur AVANT de lancer le programme :\n// Type \'string\' is not assignable to type \'number\'.', note: '<b>[[Typage statique]]</b> : les types sont vérifiés avant l’exécution, dès l’éditeur. Java, C#, Swift, Kotlin, Go, Rust, C, TypeScript.' },
          { label: 'JavaScript (dynamique)', lang: 'js', code: 'let age = 3;\nage = "trois ans"; // aucun souci pour JavaScript…\nconsole.log(age + 1); // "trois ans1" (oups !)', note: '<b>[[Typage dynamique]]</b> : une variable peut changer de type ; les erreurs n’apparaissent qu’à l’exécution, parfois chez l’utilisateur. JavaScript, Python, PHP, Ruby.' },
          { label: 'Python (dynamique, mais strict)', lang: 'py', code: 'age = 3\nage = "trois ans"   # Python accepte\nprint(age + 1)      # TypeError : texte + nombre, refusé !', note: 'Python est dynamique mais <b>strict</b> : il refuse d’additionner un texte et un nombre, là où JavaScript « devine » et colle les deux.' },
        ] },
        { t: 'ux', html: 'Le typage ressemble aux <b>propriétés de composants</b> dans Figma : une propriété booléenne n’accepte que vrai/faux, une propriété de variante n’accepte qu’une liste fermée de valeurs. Moins d’erreurs, plus de clarté. C’est pour ça que tant d’équipes front sont passées à TypeScript.' },
        { t: 'quiz', q: 'Ton équipe annonce : « on passe le projet en TypeScript ». Qu’est-ce que ça change surtout ?', choices: ['Le site devient plus joli', 'Les types sont vérifiés avant l’exécution, ce qui évite des bugs', 'Le site n’utilise plus du tout JavaScript', 'Le code devient du Python'], answer: 1, explain: 'TypeScript ajoute des types à JavaScript et les vérifie avant l’exécution. Le navigateur, lui, reçoit toujours du JavaScript : TypeScript est transpilé.' },

        { t: 'h', text: 'Tous les « langages » ne programment pas' },
        { t: 'p', html: 'Dans le web, on dit « langage » pour beaucoup de choses. Mais ils n’ont pas tous le même rôle :' },
        { t: 'table', head: ['Famille', 'Exemples', 'Ce qu’il fait'], rows: [
          ['Programmation', 'JavaScript, Python, PHP, Java…', 'Donne des <b>instructions</b> : calculer, décider (si… alors), répéter, mémoriser.'],
          ['[[Langage de balisage|Balisage]]', 'HTML, XML, Markdown', '<b>Décrit</b> et structure un contenu : « ceci est un titre, ceci est un lien ».'],
          ['Style', 'CSS (et Sass)', 'Décrit l’<b>apparence</b> : couleurs, tailles, mise en page.'],
          ['Requête', 'SQL', '<b>Interroge</b> une base de données : « donne-moi les chats de plus de 2 ans ».'],
          ['Données', 'JSON, YAML, CSV', '<b>Stocke ou échange</b> des données, sans aucune logique.'],
        ] },
        { t: 'p', html: 'D’où le grand classique des discussions de devs : « HTML n’est pas un langage de programmation ». C’est vrai : HTML n’a ni variables, ni conditions, ni boucles. Il ne <i>calcule</i> rien, il <i>décrit</i>. CSS non plus… même si, avec ses variables, <code>calc()</code> et <code>@media</code>, la frontière devient un peu floue.' },
        { t: 'dev', html: 'Si un dev te taquine avec « HTML, c’est pas un vrai langage », souris : c’est une blague de dev aussi vieille que le web. Écrire un bon HTML (sémantique, accessible) est un vrai savoir-faire, et beaucoup de sites en manquent ! Réponse possible : « C’est un langage de balisage, et je le maîtrise. »' },
        { t: 'quiz', q: 'Lesquels sont des langages de <b>programmation</b> ?', choices: ['HTML', 'Python', 'CSS', 'JavaScript', 'JSON', 'PHP'], answer: [1, 3, 5], explain: 'Python, JavaScript et PHP permettent d’écrire des instructions, des conditions et des boucles. HTML (balisage), CSS (style) et JSON (données) décrivent sans programmer.' },
      ],
    },

    /* ---------------- Leçon 2 ---------------- */
    {
      id: 'lang-courants', title: 'Les langages que tu croiseras', minutes: 12,
      summary: 'JavaScript, Python, PHP, Java, Swift… à quoi sert chacun et où on le rencontre.',
      blocks: [
        { t: 'p', html: 'Il existe des centaines de langages, mais une petite douzaine couvre l’essentiel de ce que tu croiseras en entreprise. Filtre par domaine pour voir qui fait quoi, et lis les anecdotes : elles aident à retenir.' },
        { t: 'widget', name: 'lang-cards' },
        { t: 'h', text: 'Un projet, plusieurs langages' },
        { t: 'p', html: 'Un produit numérique mélange presque toujours plusieurs langages. Exemple avec l’appli d’adoption du refuge, et sa [[stack]] (la liste de ses technologies) :' },
        { t: 'cards', items: [
          { title: 'Le site (front)', color: '#ffc847', html: 'HTML, CSS et TypeScript, avec un framework comme React ou Vue.' },
          { title: 'Le serveur (back)', color: '#c7a6ff', html: 'PHP avec Laravel, ou JavaScript avec Node.js, ou Java, C#, Python, Go…' },
          { title: 'La base de données', color: '#ffd27a', html: 'SQL, avec PostgreSQL ou MySQL.' },
          { title: 'L’appli mobile', color: '#ff7a45', html: 'Swift (iPhone) et Kotlin (Android) en <b>natif</b> ; ou une seule base de code <b>cross-platform</b> avec React Native (JavaScript) ou Flutter (langage Dart).' },
        ] },
        { t: 'dev', html: '<ul><li>« <b>C’est quoi, la stack ?</b> » = avec quelles technologies le projet est-il construit ?</li><li>« On est <b>full TypeScript</b> » = front et back sont écrits en TypeScript.</li><li>« Le back est en <b>Java Spring</b> » = serveur en Java, avec le framework Spring.</li><li>« L’app est en <b>natif</b> » (Swift/Kotlin) ou « en <b>cross-platform</b> » (React Native, Flutter).</li></ul>Bonne question à poser en début de projet : « Le front est fait avec quoi, et il y a une librairie de composants ? »' },
        { t: 'ux', html: 'Une appli <b>native</b> colle plus facilement aux conventions de chaque système : les Human Interface Guidelines d’Apple, Material Design chez Google. En <b>cross-platform</b>, une seule interface sert les deux : décide avec l’équipe ce qui doit rester spécifique à chaque plateforme (navigation, bouton retour, sélecteurs de date…).' },
        { t: 'quiz', q: 'Java et JavaScript, c’est…', choices: ['Le même langage, en deux versions', 'Deux langages différents, malgré le nom', 'JavaScript est la version web de Java'], answer: 1, explain: 'Aucun lien de parenté ! En 1995, Netscape a choisi le nom JavaScript pour profiter de la popularité de Java. Comme on dit : Java et JavaScript, c’est comme chat et château.' },
        { t: 'quiz', q: 'Tu conçois une appli iPhone <b>native</b> pour le refuge. Dans quel langage sera-t-elle très probablement écrite ?', choices: ['Kotlin', 'Swift', 'PHP', 'SQL'], answer: 1, explain: 'Swift est le langage d’Apple pour iOS, avec SwiftUI pour les interfaces. Kotlin, c’est le pendant côté Android.' },
        { t: 'quiz', q: 'Le site WordPress du refuge : quel langage tourne côté serveur ?', choices: ['PHP', 'Python', 'C#', 'Rust'], answer: 0, explain: 'WordPress est écrit en PHP et stocke ses contenus dans une base MySQL (ou MariaDB), interrogée en SQL.' },
        { t: 'fill', q: 'Quel langage, créé par Microsoft en 2012, ajoute des types à JavaScript ?', answer: ['TypeScript', 'ts', 'type script'], mono: false, placeholder: 'Son nom', explain: 'TypeScript = JavaScript + types. Angular l’impose, et la plupart des projets React et Vue récents l’utilisent.' },
      ],
    },

    /* ---------------- Leçon 3 ---------------- */
    {
      id: 'lang-communs', title: 'Ce que tous les langages partagent', minutes: 15,
      summary: 'Variables, conditions, boucles, fonctions : le même programme dans six langages.',
      blocks: [
        { t: 'p', html: 'Bonne nouvelle : apprendre un deuxième langage est bien plus facile que le premier. Comme le français, l’espagnol et l’italien, les langages de programmation partagent les mêmes idées, avec des mots un peu différents.' },
        { t: 'table', head: ['Notion', 'À quoi ça sert', 'JavaScript', 'Python', 'PHP'], rows: [
          ['Variable', 'Une boîte étiquetée qui garde une valeur', C('let nom = "Biscotte";'), C('nom = "Biscotte"'), C('$nom = "Biscotte";')],
          ['Types', 'Nombre, texte, booléen…', C('3, "Minou", true'), C('3, "Minou", True'), C('3, "Minou", true')],
          ['Condition', 'Décider', C('if (age > 2) { … }'), C('if age > 2:'), C('if ($age > 2) { … }')],
          ['Boucle', 'Répéter', C('for (const c of chats)'), C('for c in chats:'), C('foreach ($chats as $c)')],
          ['Fonction', 'Regrouper des instructions réutilisables', C('function miauler() { … }'), C('def miauler():'), C('function miauler() { … }')],
          ['Liste', 'Plusieurs valeurs dans l’ordre', C('["Biscotte", "Minuit"]'), C('["Biscotte", "Minuit"]'), C('["Biscotte", "Minuit"]')],
          ['Commentaire', 'Une note pour les humains', C('// note'), C('# note'), C('// note')],
        ] },
        { t: 'h', text: 'Le même programme, six langages' },
        { t: 'p', html: 'Mission : <b>afficher les chats de plus de 2 ans</b> d’une liste. Passe d’un onglet à l’autre : la structure ne change presque pas.' },
        { t: 'tabs', items: PROGS.map(p => ({ label: p.label, lang: p.lang, code: p.code, note: p.note })) },
        { t: 'p', html: 'Maintenant, choisis une notion : le surligneur la retrouve dans les six langages en même temps.' },
        { t: 'widget', name: 'lang-same' },
        { t: 'tip', html: '<p>Les pièges classiques quand on change de langage :</p><ul><li><code>=</code> range une valeur, <code>==</code> compare (et en JavaScript et PHP, préfère <code>===</code>, qui compare aussi le type) ;</li><li>presque tous les langages comptent à partir de <b>0</b> : le premier élément d’une liste est <code>chats[0]</code> ;</li><li>la casse compte : <code>Chat</code> et <code>chat</code> sont deux noms différents.</li></ul>' },
        { t: 'h', text: 'Devine le langage' },
        { t: 'p', html: 'Chaque langage a sa « signature » visuelle : un <code>$</code> par-ci, un <code>:</code> par-là. Entraîne ton œil :' },
        { t: 'widget', name: 'lang-guess' },
        { t: 'fill', q: 'En Python, quel mot-clé ouvre la définition d’une fonction ?', answer: ['def'], placeholder: 'Un mot-clé', explain: '<code>def afficher_adultes(liste):</code>. En JavaScript et PHP, c’est <code>function</code> ; en Swift, <code>func</code> ; en Kotlin, <code>fun</code>.' },
        { t: 'h', text: 'À toi de traduire' },
        { t: 'p', html: 'Tu connais (un peu) JavaScript : traduis ces bouts de code venus d’autres langages. C’est exactement ce que font les devs quand ils changent de projet.' },
        { t: 'ex', kind: 'js', id: 'lang-trad-boucle', title: 'Du Python au JavaScript',
          task: 'Le code Python en commentaire affiche le nom des chats de plus de 2 ans. Écris la même chose en JavaScript, sous la liste <code>chats</code>.',
          js: '// Version Python, pour t\'inspirer :\n// for chat in chats:\n//     if chat["age"] > 2:\n//         print(chat["nom"])\n\nconst chats = [\n  { nom: "Biscotte", age: 3 },\n  { nom: "Minuit", age: 1 },\n  { nom: "Caramel", age: 5 },\n];\n\n// Ta version JavaScript ici :\n',
          checks: [
            { label: 'Affiche « Biscotte »', test: '__logs.some(l => l.includes("Biscotte"))' },
            { label: 'Affiche « Caramel »', test: '__logs.some(l => l.includes("Caramel"))' },
            { label: 'N’affiche pas « Minuit » (1 an)', test: '__logs.length > 0 && !__logs.some(l => l.includes("Minuit"))' },
          ],
          hint: 'La boucle <code>for chat in chats:</code> devient <code>for (const chat of chats) { … }</code>, et <code>chat["age"]</code> peut s’écrire <code>chat.age</code>. Pour afficher : <code>console.log</code>.',
          solution: { js: '// Version Python, pour t\'inspirer :\n// for chat in chats:\n//     if chat["age"] > 2:\n//         print(chat["nom"])\n\nconst chats = [\n  { nom: "Biscotte", age: 3 },\n  { nom: "Minuit", age: 1 },\n  { nom: "Caramel", age: 5 },\n];\n\nfor (const chat of chats) {\n  if (chat.age > 2) {\n    console.log(chat.nom);\n  }\n}\n' },
          success: 'Même logique, autre langue : tu viens de faire ta première traduction !' },
        { t: 'ex', kind: 'js', id: 'lang-trad-fonction', title: 'Du PHP au JavaScript',
          task: 'Traduis la fonction PHP <code>estAdulte</code> en JavaScript : elle reçoit un chat et <b>renvoie</b> <code>true</code> s’il a plus de 2 ans, <code>false</code> sinon.',
          js: '// Version PHP :\n// function estAdulte(array $chat): bool {\n//     return $chat["age"] > 2;\n// }\n\nfunction estAdulte(chat) {\n  \n}\n\nconsole.log(estAdulte({ nom: "Caramel", age: 5 }));\n',
          checks: [
            { label: 'estAdulte est une fonction', test: 'typeof estAdulte === "function"' },
            { label: 'Caramel (5 ans) → true', test: 'estAdulte({ nom: "Caramel", age: 5 }) === true' },
            { label: 'Minuit (1 an) et un chat de 2 ans → false', test: 'estAdulte({ nom: "Minuit", age: 1 }) === false && estAdulte({ nom: "Pelote", age: 2 }) === false' },
          ],
          hint: 'Enlève les <code>$</code> et les types, garde le <code>return</code>. <code>$chat["age"]</code> devient <code>chat.age</code>.',
          solution: { js: '// Version PHP :\n// function estAdulte(array $chat): bool {\n//     return $chat["age"] > 2;\n// }\n\nfunction estAdulte(chat) {\n  return chat.age > 2;\n}\n\nconsole.log(estAdulte({ nom: "Caramel", age: 5 }));\n' } },
        { t: 'ex', kind: 'js', id: 'lang-trad-compter', title: 'Du Java au JavaScript',
          task: 'Traduis la méthode Java <code>compterAdultes</code> : elle renvoie le <b>nombre</b> de chats de plus de 2 ans dans une liste.',
          js: '// Version Java :\n// static int compterAdultes(List<Chat> liste) {\n//     int total = 0;\n//     for (Chat chat : liste) {\n//         if (chat.age() > 2) {\n//             total++;\n//         }\n//     }\n//     return total;\n// }\n\nfunction compterAdultes(liste) {\n  \n}\n\nconst chats = [\n  { nom: "Biscotte", age: 3 },\n  { nom: "Minuit", age: 1 },\n  { nom: "Caramel", age: 5 },\n];\nconsole.log(compterAdultes(chats));\n',
          checks: [
            { label: 'Avec Biscotte, Minuit et Caramel → 2', test: 'compterAdultes([{ nom: "Biscotte", age: 3 }, { nom: "Minuit", age: 1 }, { nom: "Caramel", age: 5 }]) === 2' },
            { label: 'Avec une liste vide → 0', test: 'compterAdultes([]) === 0' },
            { label: 'Marche avec une autre liste (3 adultes sur 4)', test: 'compterAdultes([{ age: 4 }, { age: 9 }, { age: 2 }, { age: 3 }]) === 3' },
          ],
          hint: '<code>int total = 0;</code> devient <code>let total = 0;</code> ; <code>for (Chat chat : liste)</code> devient <code>for (const chat of liste)</code> ; <code>chat.age()</code> devient <code>chat.age</code>. N’oublie pas le <code>return total;</code> à la fin.',
          solution: { js: '// Version Java :\n// static int compterAdultes(List<Chat> liste) { … }\n\nfunction compterAdultes(liste) {\n  let total = 0;\n  for (const chat of liste) {\n    if (chat.age > 2) {\n      total++;\n    }\n  }\n  return total;\n}\n\nconst chats = [\n  { nom: "Biscotte", age: 3 },\n  { nom: "Minuit", age: 1 },\n  { nom: "Caramel", age: 5 },\n];\nconsole.log(compterAdultes(chats));\n' } },
      ],
    },

    /* ---------------- Leçon 4 ---------------- */
    {
      id: 'lang-ecosysteme', title: 'L’écosystème : outils et mots du quotidien', minutes: 14,
      summary: 'Bibliothèque ou framework, npm, VS Code, Git et GitHub, environnements : le vocabulaire des réunions.',
      blocks: [
        { t: 'p', html: 'Un langage seul ne suffit jamais. Autour de lui gravite tout un <b>écosystème</b> : des morceaux de code tout prêts, des outils pour les installer, un éditeur, et un système pour travailler à plusieurs sans s’écraser.' },
        { t: 'h', text: 'Langage, bibliothèque, framework' },
        { t: 'cards', items: [
          { title: 'Langage', color: '#c7a6ff', html: 'La <b>langue</b> elle-même : son vocabulaire et sa grammaire.<br><i>JavaScript, Python, PHP.</i>' },
          { title: '[[Bibliothèque]]', color: '#3fd8b0', html: 'Une <b>boîte à outils</b> : tu prends l’outil dont tu as besoin, quand tu veux. C’est <b>ton code</b> qui l’appelle.<br><i>date-fns (dates), Chart.js (graphiques), React (interfaces).</i>' },
          { title: '[[Framework]]', color: '#ff8a65', html: 'Une <b>maison en kit</b>, plans compris : la structure est imposée, tu aménages les pièces. C’est <b>lui</b> qui appelle ton code au bon moment.<br><i>Angular, Laravel (PHP), Django (Python), Spring (Java).</i>' },
        ] },
        { t: 'p', html: 'La différence tient en une phrase, le « principe d’Hollywood » : avec un framework, « ne nous appelez pas, c’est nous qui vous appellerons ». Les devs parlent d’<b>inversion de contrôle</b>.' },
        { t: 'dev', html: 'Tu entendras très souvent « <b>librairie</b> » (de l’anglais <i>library</i>) au lieu de « bibliothèque ». C’est un faux ami, mais tout le monde le dit : aucun souci pour l’employer en réunion.' },
        { t: 'quiz', q: 'Tu utilises une fonction de la bibliothèque date-fns pour afficher « il y a 3 jours ». Qui appelle qui ?', choices: ['Ton code appelle la bibliothèque', 'La bibliothèque appelle ton code', 'Personne : c’est automatique'], answer: 0, explain: 'Avec une bibliothèque, c’est toi qui décides quand l’utiliser. Avec un framework, c’est l’inverse : il appelle ton code au bon moment.' },

        { t: 'h', text: 'Les gestionnaires de paquets' },
        { t: 'p', html: 'Personne ne réécrit un sélecteur de date ou un carrousel à chaque projet. Les devs installent des <b>paquets</b> (des bibliothèques partagées) depuis un catalogue en ligne, en une commande. L’outil qui fait ça s’appelle un [[gestionnaire de paquets]], et ce qu’il installe, ce sont des [[dépendance|dépendances]].' },
        { t: 'code', lang: 'bash', title: 'Terminal', code: '# JavaScript : installer la bibliothèque date-fns\nnpm install date-fns\n\n# Python\npip install requests\n\n# PHP\ncomposer require monolog/monolog' },
        { t: 'table', head: ['Langage', 'Gestionnaire', 'Fichier qui liste les paquets', 'Catalogue'], rows: [
          ['JavaScript', '<b>npm</b> (ou pnpm, Yarn)', C('package.json'), 'npmjs.com'],
          ['Python', '<b>pip</b> (ou uv)', C('requirements.txt') + ', ' + C('pyproject.toml'), 'PyPI'],
          ['PHP', '<b>Composer</b>', C('composer.json'), 'Packagist'],
          ['Java', 'Maven, Gradle', C('pom.xml') + ', ' + C('build.gradle'), 'Maven Central'],
          ['C#', 'NuGet', C('.csproj'), 'nuget.org'],
          ['Rust', 'Cargo', C('Cargo.toml'), 'crates.io'],
        ] },
        { t: 'code', lang: 'json', title: 'package.json (extrait)', code: '{\n  "name": "refuge-biscotte",\n  "version": "1.0.0",\n  "scripts": {\n    "dev": "vite",\n    "build": "vite build"\n  },\n  "dependencies": {\n    "react": "^19.2.0",\n    "date-fns": "^4.1.0"\n  }\n}' },
        { t: 'p', html: 'Dans ce fichier : le nom du projet, des <b>scripts</b> (<code>npm run dev</code> lance le site en local, <code>npm run build</code> prépare la version en ligne) et les <b>dépendances</b> avec leur version.' },
        { t: 'warn', html: 'Le dossier <code>node_modules</code>, où npm installe tout ça, peut peser des centaines de mégaoctets : c’est une blague récurrente chez les devs. On ne l’envoie jamais sur Git : n’importe qui le régénère avec <code>npm install</code>.' },
        { t: 'ex', kind: 'js', id: 'lang-package', title: 'Lire un package.json',
          task: 'Voici le <code>package.json</code> du refuge, sous forme d’objet JavaScript. Affiche avec <code>console.log</code> : <ol><li>le <b>nombre</b> de dépendances ;</li><li>leurs <b>noms</b>, séparés par des virgules.</li></ol>',
          js: 'const paquet = {\n  name: "refuge-biscotte",\n  dependencies: {\n    "react": "^19.2.0",\n    "react-dom": "^19.2.0",\n    "date-fns": "^4.1.0",\n  },\n};\n\n// Astuce : Object.keys(objet) renvoie la liste des clés d\'un objet.\n',
          checks: [
            { label: 'Affiche le nombre de dépendances (3)', test: '__logs.some(l => /(^|\\D)3(\\D|$)/.test(l))' },
            { label: 'Affiche les trois noms sur une même ligne', test: '__logs.some(l => l.includes("react") && l.includes("react-dom") && l.includes("date-fns"))' },
          ],
          hint: '<code>const noms = Object.keys(paquet.dependencies);</code> te donne un tableau. Sa longueur : <code>noms.length</code>. Pour les coller : <code>noms.join(", ")</code>.',
          solution: { js: 'const paquet = {\n  name: "refuge-biscotte",\n  dependencies: {\n    "react": "^19.2.0",\n    "react-dom": "^19.2.0",\n    "date-fns": "^4.1.0",\n  },\n};\n\nconst noms = Object.keys(paquet.dependencies);\nconsole.log(noms.length);\nconsole.log(noms.join(", "));\n' } },

        { t: 'h', text: 'L’éditeur de code (IDE)' },
        { t: 'p', html: 'Les devs écrivent dans un [[IDE]] : un éditeur de texte surpuissant qui colore le code, complète les mots, signale les erreurs et lance les tests. Le plus répandu, d’après les grandes enquêtes de développeurs, est <b>VS Code</b> (Visual Studio Code, gratuit, édité par Microsoft). On croise aussi les IDE de JetBrains (IntelliJ IDEA, WebStorm, PhpStorm), <b>Xcode</b> pour les applis Apple et <b>Android Studio</b>. De plus en plus, ils intègrent des assistants IA qui proposent ou expliquent du code.' },
        { t: 'tip', html: 'Installe VS Code toi aussi : c’est parfait pour tes TP. L’extension « Live Server » recharge ta page dans le navigateur à chaque sauvegarde.' },

        { t: 'h', text: 'Git et GitHub en une page' },
        { t: 'p', html: '[[Git]] garde <b>tout l’historique</b> d’un projet, un peu comme l’historique des versions d’un fichier Figma, mais pour le code et en bien plus précis. [[GitHub]] (comme GitLab ou Bitbucket) est un site qui héberge ces projets en ligne et ajoute des outils pour travailler en équipe. Git est l’outil, GitHub est le service.' },
        { t: 'widget', name: 'lang-git' },
        { t: 'dev', html: '<ul><li>« Je <b>commit</b> et je <b>push</b> » = j’enregistre une étape, puis je l’envoie sur GitHub.</li><li>« Tu peux relire ma <b>PR</b> ? » = valider ma [[pull request]].</li><li>« C’est <b>mergé</b> sur main » = c’est intégré à la version principale.</li><li>« J’ai un <b>conflit</b> » = deux personnes ont modifié la même ligne ; il faut choisir laquelle garder.</li><li>« Je crée une <b>branche</b> pour ton ticket » = je commence à travailler sur ta demande.</li></ul>' },
        { t: 'ux', html: 'Beaucoup d’équipes publient automatiquement chaque pull request sur une adresse de test (une « preview »). Demande le lien : tu peux vérifier ton design en vrai, sur ton téléphone, <b>avant</b> le merge. Et tu peux commenter la PR comme tu commentes une maquette.' },
        { t: 'quiz', q: '« Git » et « GitHub », c’est…', choices: ['La même chose', 'Git est l’outil d’historique ; GitHub, un site qui héberge des projets Git', 'GitHub est la version payante de Git'], answer: 1, explain: 'Git est un logiciel libre qui tourne sur l’ordinateur du dev. GitHub, GitLab ou Bitbucket hébergent les dépôts en ligne et ajoutent pull requests, tickets, automatisations…' },

        { t: 'h', text: 'Les environnements : du chantier à la vitrine' },
        { t: 'p', html: 'Un site n’existe pas en un seul exemplaire. Il vit dans plusieurs [[environnement|environnements]], du plus brouillon au plus officiel :' },
        { t: 'steps', items: [
          { title: 'Local (la machine du dev)', html: 'Le site tourne sur son ordinateur, à une adresse comme <code>localhost:5173</code>. Lui seul le voit. « Chez moi, ça marche ! »' },
          { title: 'Développement / intégration', html: 'Un serveur partagé où l’on assemble le travail de toute l’équipe. Souvent instable : c’est un chantier.' },
          { title: 'Recette (staging, préprod)', html: 'Une copie fidèle de la production, pour <b>tester avant de publier</b> : cheffe de projet, testeurs… et toi, pour valider l’interface. « C’est dispo en recette ! »' },
          { title: 'Production (la prod)', html: 'Le vrai site, avec les vrais utilisateurs et les vraies données. La « mise en prod », c’est la publication. Un bug ici, c’est sérieux : on fait un <i>hotfix</i> (correctif urgent) ou un <i>rollback</i> (retour à la version précédente).' },
        ] },
        { t: 'quiz', q: 'Un dev te dit : « ta nouvelle page d’adoption est en recette ». Ça veut dire…', choices: ['Elle est en ligne pour tout le monde', 'Elle est sur un environnement de test, à vérifier avant publication', 'Elle a été supprimée', 'Elle est dans un livre de cuisine'], answer: 1, explain: 'La recette (ou staging, préprod) sert à tester et valider avant la [[production]]. C’est le bon moment pour ta revue design !' },
        { t: 'fill', q: 'Comment s’appelle le fichier qui liste les dépendances d’un projet JavaScript ?', answer: ['package.json'], placeholder: 'nom-du-fichier.extension', explain: 'Le <code>package.json</code>. Son équivalent PHP est <code>composer.json</code>.' },
      ],
    },

    /* ---------------- Leçon 5 ---------------- */
    {
      id: 'lang-lire', title: 'Lire du code qu’on ne connaît pas', minutes: 9,
      summary: 'Une méthode concrète pour comprendre l’essentiel d’un code, même dans un langage inconnu.',
      blocks: [
        { t: 'p', html: 'Un jour, un dev te montrera un écran de code pour t’expliquer un problème. Pas de panique : pas besoin de tout comprendre pour en tirer l’essentiel. Voici une méthode en six réflexes.' },
        { t: 'steps', items: [
          { title: 'Lis les noms d’abord', html: 'Les noms de fonctions et de variables racontent l’histoire : <code>chatsDisponibles</code>, <code>prixTotal</code>, <code>estConnecte</code>. Un code bien écrit se lit presque comme une phrase.' },
          { title: 'Repère la forme', html: 'L’indentation montre ce qui est « à l’intérieur » de quoi. Les blocs <code>{ }</code> ou les décalages de Python, c’est le plan du texte.' },
          { title: 'Trouve l’entrée et la sortie', html: 'Qu’est-ce qui entre (les paramètres entre parenthèses) ? Qu’est-ce qui sort (le <code>return</code>, un affichage) ?' },
          { title: 'Ignore le décor', html: 'Les <code>import</code>, les types compliqués, les annotations <code>@…</code> : passe-les en première lecture.' },
          { title: 'Suis une donnée', html: 'Prends un exemple concret (« Biscotte, 3 ans ») et suis-le ligne par ligne, comme un chat qui suit une pelote.' },
          { title: 'Demande !', html: '« Tu peux m’expliquer ce que fait cette fonction ? » est une excellente question : les devs aiment expliquer leur code. Les assistants IA savent aussi commenter un extrait ligne par ligne.' },
        ] },
        { t: 'h', text: 'Essaie sur un langage que tu n’as jamais vu' },
        { t: 'p', html: 'Voici du <b>Kotlin</b>, le langage des applis Android. Clique sur chaque ligne pour la décortiquer.' },
        { t: 'widget', name: 'lang-read' },
        { t: 'quiz', q: 'Avec Biscotte (3 ans, non adoptée), Minuit (1 an, non adopté) et Caramel (5 ans, adoptée), que renvoie <code>chatsDisponibles</code> ?', choices: [C('["Biscotte", "Minuit"]'), C('["Minuit", "Biscotte"]'), C('["Minuit", "Biscotte", "Caramel"]'), C('["Caramel"]')], answer: 1, explain: '<code>filter</code> écarte Caramel (adoptée), <code>sortedBy</code> range par âge (Minuit, 1 an, d’abord), <code>map</code> garde les prénoms.' },
        { t: 'p', html: 'Encore un, en <b>Ruby</b> cette fois. Même méthode : les noms, la forme, ce qui entre, ce qui sort.' },
        { t: 'code', lang: 'ruby', code: 'chats = [{ nom: "Biscotte", age: 3 }, { nom: "Minuit", age: 1 }]\njeunes = chats.select { |c| c[:age] < 2 }\nputs jeunes.map { |c| c[:nom] }.join(", ")' },
        { t: 'quiz', q: 'Qu’affiche ce code Ruby ?', choices: ['Biscotte', 'Minuit', 'Biscotte, Minuit', 'Rien du tout'], answer: 1, explain: '<code>select</code> garde les chats de moins de 2 ans (Minuit), <code>map</code> prend leur nom, <code>join</code> les colle, <code>puts</code> affiche. Les mêmes idées que <code>filter</code> et <code>map</code> en JavaScript !' },
        { t: 'dev', html: 'Des questions qui marchent à tous les coups : « Ça prend quoi en entrée, et ça renvoie quoi ? », « Où est-ce que cette donnée est modifiée ? », « Qu’est-ce qui se passe si la liste est vide ? ». Cette dernière fait souvent découvrir un <b>état vide</b> oublié… que tu pourras designer.' },
        { t: 'fill', q: 'Dans la méthode de lecture, quel mot-clé cherches-tu pour savoir ce qu’une fonction <b>renvoie</b> ?', answer: ['return'], placeholder: 'Un mot-clé', explain: 'Le <code>return</code> indique la sortie de la fonction (en Kotlin, en JavaScript, en PHP, en Java…). En Ruby, la dernière ligne est renvoyée automatiquement.' },
      ],
    },
  ],
});

/* =================== Lexique =================== */
PB.terms([
  { term: 'Langage machine', cat: 'Langages', also: ['code machine', 'binaire'], def: 'Les instructions en 0 et 1 que le processeur exécute directement. Il dépend du type de processeur (x86 pour la plupart des PC, ARM pour les téléphones et les Mac récents).' },
  { term: 'Assembleur', cat: 'Langages', also: ['assembly', 'asm'], def: 'Langage de très bas niveau : chaque ligne (<code>mov</code>, <code>add</code>…) correspond à une instruction du processeur. Désigne aussi l’outil qui le traduit en binaire.' },
  { term: 'Bas niveau', cat: 'Langages', def: 'Se dit d’un langage proche de la machine (assembleur, C) : rapide et précis, mais long à écrire. Ce n’est pas péjoratif.', say: '« C’est du code bas niveau » = ça touche directement au matériel ou à la mémoire.' },
  { term: 'Haut niveau', cat: 'Langages', def: 'Se dit d’un langage proche de la pensée humaine (Python, JavaScript, PHP) : il cache les détails de la machine, comme la gestion de la mémoire.' },
  { term: 'Abstraction', cat: 'Langages', def: 'Le fait de cacher des détails compliqués derrière quelque chose de simple. Écrire <code>2 + 3</code> en Python est une abstraction de dizaines d’instructions machine.', say: '« On ajoute une couche d’abstraction » = on simplifie l’usage en cachant la complexité.' },
  { term: 'Compilateur', cat: 'Langages', also: ['compilation', 'compiler', 'compilé'], def: 'Programme qui traduit tout le code source en langage machine (ou en bytecode) <b>avant</b> l’exécution. C, C++, Rust, Go, Swift sont compilés.', say: '« Ça compile ? » = la traduction passe-t-elle sans erreur ?' },
  { term: 'Interpréteur', cat: 'Langages', also: ['interprété', 'interprétation'], def: 'Programme qui lit et exécute le code <b>au fur et à mesure</b>, sans fabriquer d’exécutable à l’avance. Python et PHP sont interprétés.' },
  { term: 'JIT', cat: 'Langages', also: ['just-in-time', 'compilation juste à temps'], def: 'Compilation « juste à temps » : pendant l’exécution, le moteur repère le code souvent utilisé et le compile en langage machine pour l’accélérer. Utilisé par les moteurs JavaScript, Java et .NET.' },
  { term: 'Bytecode', cat: 'Langages', def: 'Code intermédiaire, entre le code source et le langage machine, exécuté par une machine virtuelle (la JVM pour Java et Kotlin, .NET pour C#).' },
  { term: 'Typage statique', cat: 'Langages', also: ['statiquement typé'], def: 'Les types sont vérifiés <b>avant</b> l’exécution : une erreur de type empêche de lancer le programme. Java, C#, TypeScript, Swift, Kotlin, Rust, Go, C.' },
  { term: 'Typage dynamique', cat: 'Langages', also: ['dynamiquement typé'], def: 'Les types sont vérifiés <b>pendant</b> l’exécution : une variable peut changer de type. JavaScript, Python, PHP, Ruby.' },
  { term: 'Transpiler', cat: 'Langages', also: ['transpilation', 'transpilé'], def: 'Traduire un code vers un autre langage de niveau comparable : TypeScript ou JSX vers JavaScript, par exemple.', say: '« C’est transpilé au build » = converti en JavaScript pendant la préparation du site.' },
  { term: 'Langage de balisage', cat: 'Langages', also: ['balisage', 'markup'], def: 'Langage qui décrit et structure un contenu avec des balises, sans logique de calcul : HTML, XML, Markdown.' },
  { term: 'Stack', cat: 'Langages', also: ['stack technique', 'pile technique', 'pile'], def: 'L’ensemble des technologies d’un projet : langages, frameworks, base de données, hébergement.', say: '« C’est quoi la stack ? » — « Du React en front, du Laravel en back, du PostgreSQL. »' },
  { term: 'Gestionnaire de paquets', cat: 'Langages', also: ['npm', 'pip', 'composer', 'package manager'], def: 'Outil qui installe et met à jour les bibliothèques d’un projet depuis un catalogue en ligne : npm (JavaScript), pip (Python), Composer (PHP)…', say: '« Fais un npm install » = installe toutes les dépendances du projet.' },
  { term: 'Dépendance', cat: 'Langages', also: ['dépendances', 'paquet', 'package'], def: 'Bibliothèque externe dont un projet a besoin pour fonctionner, listée dans un fichier comme <code>package.json</code>.', say: '« On ajoute une dépendance pour ça ? » = on installe une bibliothèque plutôt que de tout coder.' },
  { term: 'IDE', cat: 'Langages', also: ['éditeur de code', 'VS Code'], def: 'Environnement de développement : éditeur de code avec coloration, autocomplétion, détection d’erreurs, débogage. VS Code est le plus répandu.' },
  { term: 'Git', cat: 'Langages', def: 'Logiciel de gestion de versions : il garde tout l’historique d’un projet et permet de travailler à plusieurs sur le même code.' },
  { term: 'GitHub', cat: 'Langages', also: ['GitLab', 'Bitbucket'], def: 'Site qui héberge des dépôts Git en ligne et ajoute des outils d’équipe : pull requests, revues de code, tickets, automatisations.' },
  { term: 'Commit', cat: 'Langages', also: ['commiter'], def: 'Une étape enregistrée dans l’historique Git : une photo du projet avec un message qui décrit le changement.', say: '« Je commit et je push » = j’enregistre puis j’envoie sur le serveur.' },
  { term: 'Branche', cat: 'Langages', also: ['branch', 'main'], def: 'Une ligne de travail parallèle dans Git, pour développer une fonctionnalité sans toucher à la version principale (<code>main</code>).' },
  { term: 'Pull request', cat: 'Langages', also: ['PR', 'merge request', 'MR', 'review'], def: 'Demande de fusion d’une branche dans une autre, avec relecture (la « review ») et commentaires de l’équipe avant validation.', say: '« Tu peux review ma PR ? » — « LGTM ! » (Looks Good To Me).' },
  { term: 'Merge', cat: 'Langages', also: ['merger', 'fusion', 'conflit'], def: 'Fusion d’une branche dans une autre. S’il y a un <b>conflit</b> (la même ligne modifiée des deux côtés), un humain doit choisir.', say: '« C’est mergé » = c’est intégré à la branche principale.' },
  { term: 'Environnement', cat: 'Langages', also: ['recette', 'staging', 'préprod', 'local'], def: 'Une copie du site qui sert à une étape : local (chez le dev), développement, recette (staging, pour tester et valider), production.', say: '« C’est dispo en recette » = tu peux tester avant la mise en ligne.' },
  { term: 'Production', cat: 'Langages', also: ['prod', 'mise en prod'], def: 'L’environnement réel, utilisé par le public. Une « mise en prod » est une publication ; un « hotfix » une correction urgente ; un « rollback » un retour arrière.' },
]);

PB.memo({ title: 'Les langages', color: '#c7a6ff', rows: [
  ['0101…', 'Langage machine : le seul que comprend le processeur'],
  ['mov eax, 2', 'Assembleur : une ligne = une instruction'],
  ['C, C++, Rust, Go', 'Compilés en code machine : rapides, proches de la machine'],
  ['Java, Kotlin, C#', 'Compilés en bytecode, exécutés (JIT) par une machine virtuelle'],
  ['JS, Python, PHP', 'Haut niveau, interprétés (JS : compilé JIT par le navigateur)'],
  ['TypeScript', 'JavaScript + types, transpilé en JS'],
  ['statique / dynamique', 'Types vérifiés avant / pendant l’exécution'],
  ['HTML · CSS · SQL', 'Balisage · style · requête (pas de la programmation)'],
  ['if · for · function', 'Condition, boucle, fonction : présentes dans tous les langages'],
  ['npm · pip · composer', 'Gestionnaires de paquets JS · Python · PHP'],
  ['commit · branche', 'Étape enregistrée · ligne de travail parallèle'],
  ['PR · review · merge', 'Demande de fusion · relecture · fusion'],
  ['local → recette → prod', 'Les environnements, du chantier au public'],
] });
})();
