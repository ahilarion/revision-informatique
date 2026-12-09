/* Chapitre JavaScript : syntaxe, fonctions, tableaux, objets, DOM, événements, asynchrone. */
(function () {
const { esc } = PB;
const hlJ = c => PB.hl(c, 'js');

/* ---------- styles du chapitre (préfixe jsw-) ---------- */
if (!document.getElementById('jsw-style')) {
  const st = document.createElement('style'); st.id = 'jsw-style';
  st.textContent = `
.console .l-error{color:#ff8fa3}
.jsw,.jsw *,.jsw *::before,.jsw-loop,.jsw-legend{font-variant-ligatures:none!important;font-feature-settings:"liga" 0,"calt" 0!important}
.jsw{border:1px solid var(--line);border-radius:14px;background:var(--card);overflow:hidden}
.jsw .btn.small,.jsw .chip{min-height:44px}
.jsw-bar{display:flex;gap:8px;flex-wrap:wrap;align-items:center;padding:10px 14px;border-top:1px solid var(--line)}
.jsw-bar.jsw-hd{border-top:0;border-bottom:1px solid var(--line)}
.jsw-bar .grow{flex:1 1 auto}
.jsw-lab{font-weight:700;font-size:13.5px;color:var(--soft);margin:0 0 6px}
.jsw-two{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr)}
.jsw-two.jsw-fe{grid-template-columns:minmax(0,310px) minmax(0,1fr)}
@media(max-width:760px){.jsw-two,.jsw-two.jsw-fe{grid-template-columns:minmax(0,1fr)}}
.jsw-code{background:var(--code-bg);color:var(--code-ink);font:14px/1.65 var(--mono);padding:10px 0;overflow-x:auto}
.jsw-ln{display:grid;grid-template-columns:30px minmax(0,1fr);padding:1px 12px 1px 6px;border-left:4px solid transparent;white-space:pre}
.jsw-ln i{font-style:normal;color:#8a8490;text-align:right;padding-right:10px;user-select:none}
.jsw-ln.cur{background:#ff7a4538;border-left-color:#ff7a45}
.jsw-ln.err{background:#ff8fab33;border-left-color:#ff8fab}
.jsw-side{padding:12px 14px;display:flex;flex-direction:column;gap:10px}
.jsw-mem{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;min-height:86px}
.jsw-empty{color:var(--soft);font-style:italic;font-size:15px}
.jsw-box{display:flex;flex-direction:column;align-items:flex-start;max-width:100%}
.jsw-box .nm{font:700 13px var(--mono);background:var(--sun);color:#1d1a1f;border:1.5px solid #1d1a1f38;border-bottom:0;border-radius:8px 8px 0 0;padding:1px 8px;display:flex;gap:6px;align-items:center}
.jsw-box .nm small{font:700 10.5px var(--text);text-transform:uppercase;letter-spacing:.04em;opacity:.75}
.jsw-box .val{font:600 15px var(--mono);border:1px solid var(--line-strong);border-radius:0 10px 10px 10px;padding:8px 12px;min-width:76px;background:var(--card2);overflow-wrap:anywhere;max-width:100%}
.jsw-box.t-string .val{background:var(--mint-bg)}
.jsw-box.t-number .val{background:var(--sky-bg)}
.jsw-box.t-boolean .val{background:var(--sun-bg)}
.jsw-box.t-function .val{background:var(--pink-bg)}
.jsw-box.t-vide .val{border-style:dashed;color:var(--soft)}
.jsw-box .ty{font-size:12px;font-weight:700;color:var(--soft);margin-top:2px}
.jsw-box.chg .val{animation:jsw-pop .5s ease}
@keyframes jsw-pop{0%{transform:scale(.8)}60%{transform:scale(1.08)}100%{transform:scale(1)}}
@media(prefers-reduced-motion:reduce){.jsw-box.chg .val{animation:none}}
.jsw-scope{border:2px dashed var(--pink);border-radius:14px;padding:8px 10px 10px;width:100%}
.jsw-scope>b{display:block;font-size:13px;color:var(--pink);margin-bottom:6px}
.jsw-out{background:#0f0d12;color:#e9e5df;border-radius:12px;font:14px/1.55 var(--mono);padding:8px 12px;min-height:44px;white-space:pre-wrap;overflow-wrap:anywhere}
.jsw-out .e{color:#ff8fa3}
.jsw-note{padding:12px 16px;background:var(--sun-bg);font-size:16px;border-top:1px solid var(--line)}
.jsw-note .tr{display:block;margin-top:6px;font-size:15px}
.jsw-count{font-weight:700;font-size:14px;color:var(--soft)}
.jsw [data-ed]{background:var(--code-bg)}
.jsw .ed{border-radius:0}
.jsw-sb .console{border-radius:0;min-height:100%;max-height:340px}
.jsw-tr{padding:12px 16px;background:var(--pink-bg);border-top:1px solid var(--line);display:grid;grid-template-columns:54px minmax(0,1fr);gap:10px;align-items:center;font-size:15.5px}
.jsw-tr svg{width:54px;height:54px}
.jsw-sel{display:flex;flex-direction:column;gap:4px;font-weight:700;font-size:13.5px;color:var(--soft)}
.jsw-sel select,.jsw-in{font:600 16px var(--mono);min-height:44px;padding:6px 10px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);max-width:100%}
.jsw-sel select:focus,.jsw-in:focus{border-color:var(--ink);outline:none}
.jsw-mix{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-end;padding:14px}
.jsw-res{padding:4px 14px 14px}
.jsw-res .big{font:600 clamp(17px,4vw,22px)/1.4 var(--mono);background:var(--code-bg);color:var(--code-ink);border-radius:14px;padding:12px 16px;overflow-wrap:anywhere}
.jsw-res .big .eq{color:#8a8490;margin:0 .4em}
.jsw-res p{margin:10px 0 0;font-size:16px}
.jsw-cats{display:flex;flex-wrap:wrap;gap:10px;padding:4px 0}
.jsw-cat{position:relative;width:96px;border:1px solid var(--line-strong);border-radius:14px;background:var(--card2);padding:6px 6px 8px;text-align:center;font-size:13px;line-height:1.3;transition:opacity .25s,transform .25s}
.jsw-cat svg{width:54px;height:60px;display:block;margin:0 auto}
.jsw-cat b{display:block;font-size:14px;overflow-wrap:anywhere}
.jsw-cat .ix{position:absolute;top:-10px;left:-8px;font:700 12px var(--mono);background:var(--ink);color:var(--bg);border-radius:8px;padding:1px 6px}
.jsw-cat .ad{display:inline-block;margin-top:3px;font-size:11.5px;font-weight:700;border-radius:99px;padding:0 6px;background:var(--mint-bg);border:1px solid var(--mint)}
.jsw-cat.fade{opacity:.3;transform:scale(.94)}
.jsw-cat.hit{box-shadow:0 0 0 4px var(--tang)}
.jsw-ops{display:flex;flex-wrap:wrap;gap:6px;padding:12px 14px;border-bottom:1px solid var(--line)}
.jsw-ops button{font:600 13.5px var(--mono);min-height:44px;text-align:left}
.jsw-zone{padding:12px 14px}
.jsw-chipv{display:inline-block;font:600 14px var(--mono);background:var(--mint-bg);border:1px solid var(--line-strong);border-radius:10px;padding:3px 9px;margin:3px}
.jsw-fiche{padding:14px;display:flex;align-items:flex-start;justify-content:center;background:var(--card2)}
.jsw-card{width:240px;max-width:100%;background:#fff;color:#1d1a1f;border:1.5px solid #1d1a1f38;border-radius:14px;overflow:hidden;box-shadow:var(--shadow);font-family:var(--text)}
.jsw-card .ph{aspect-ratio:1/0.8;background:#f6f4f0;display:grid;place-items:center;border-bottom:1.5px solid #1d1a1f38;overflow:hidden}
.jsw-card .ph img{width:100%;height:100%;object-fit:cover;display:block}
.jsw-card .ph span{font-weight:700;color:#69636e;font-size:14px}
.jsw-card .in{padding:10px 14px 14px}
.jsw-card h4{font:600 22px/1.15 var(--display);margin:0;overflow-wrap:anywhere}
.jsw-card .meta{font-size:14.5px;color:#69636e;margin:2px 0 6px}
.jsw-card .bd{display:inline-block;font-size:12.5px;font-weight:700;border-radius:99px;padding:1px 10px;border:1.5px solid #1d1a1f38;background:#ffc847}
.jsw-card .bd.ok{background:#3fd8b0}
.jsw-card .tg{display:inline-block;font-size:12.5px;border-radius:99px;padding:1px 8px;background:#ffe6d9;margin:4px 4px 0 0}
.jsw-jerr{padding:14px;color:var(--ink);font-size:15.5px}
.jsw-jerr>b:first-child{color:var(--pink)}
.jsw-qs{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end;padding:12px 14px}
.jsw-evpage{padding:14px;display:grid;gap:12px;background:var(--card2)}
.jsw-evpage label{display:flex;flex-direction:column;gap:4px;font-weight:700;font-size:15px}
.jsw-evpage form{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-end}
.jsw-evpage form label{flex:1 1 200px}
.jsw-evlog{border-radius:0;min-height:150px;max-height:220px}
.jsw-reload{position:absolute;inset:0;display:grid;place-items:center;background:#1d1a1fe6;color:#fff;font-weight:700;text-align:center;padding:20px;font-size:17px}
.jsw-phone{width:270px;max-width:100%;margin:0 auto;border:1.5px solid #1d1a1f38;border-radius:14px;background:#fff;color:#1d1a1f;overflow:hidden;box-shadow:var(--shadow)}
.jsw-phone .hd{background:#ff7a45;padding:12px 16px;font:600 18px var(--display);border-bottom:1.5px solid #1d1a1f38}
.jsw-phone .bd{min-height:250px;padding:12px;display:flex;flex-direction:column;gap:8px}
.jsw-row{display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:center;border:1.5px solid #1d1a1f38;border-radius:12px;padding:6px}
.jsw-row img{width:44px;height:44px;border-radius:50%;border:1.5px solid #1d1a1f38}
.jsw-row b{font-size:15px}.jsw-row small{display:block;color:#69636e;font-size:13px}
.jsw-sk{border:2px solid #eee;border-radius:12px;padding:6px;display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:center}
.jsw-sk i{display:block;height:12px;border-radius:6px;background:linear-gradient(90deg,#eee 0,#f8f8f8 50%,#eee 100%);background-size:200% 100%;animation:jsw-sh 1.1s linear infinite}
.jsw-sk i.c{width:44px;height:44px;border-radius:50%}
@keyframes jsw-sh{to{background-position:-200% 0}}
.jsw-spin{width:44px;height:44px;border-radius:50%;border:5px solid #ffe6d9;border-top-color:#ff7a45;margin:60px auto 8px;animation:jsw-rot .8s linear infinite}
@keyframes jsw-rot{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.jsw-spin,.jsw-sk i{animation-duration:3s}}
.jsw-msg{text-align:center;color:#69636e;font-size:15px;padding:10px}
.jsw-msg b{display:block;color:#1d1a1f;font-size:16px;margin-bottom:4px}
.jsw-state{display:inline-block;font-weight:700;font-size:14px;border-radius:99px;padding:4px 12px;border:1px solid var(--line-strong)}
.jsw-state.p{background:var(--sun-bg)}.jsw-state.f{background:var(--mint-bg)}.jsw-state.r{background:var(--pink-bg)}
.jsw-promise{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:10px;align-items:center}
@media(max-width:600px){.jsw-promise{grid-template-columns:minmax(0,1fr)}.jsw-promise .arr{transform:rotate(90deg);justify-self:center}}
.jsw-promise .st{border:1.5px solid #1d1a1f38;border-radius:14px;padding:12px 14px;color:#1d1a1f}
.jsw-promise .st b.pt{font:600 18px var(--display);display:block}
.jsw-promise .st code{background:#ffffffaa;border-color:#1d1a1f33}
.jsw-promise .arr{font:700 28px var(--display);color:var(--soft);text-align:center}
.jsw-promise .ends{display:grid;gap:10px}
.jsw-loop{font:600 clamp(15px,3.6vw,19px)/2 var(--mono);background:var(--code-bg);color:var(--code-ink);border-radius:14px;padding:14px 16px;overflow-x:auto;white-space:nowrap}
.jsw-loop span{border-radius:6px;padding:2px 4px;color:#1d1a1f}
.jsw-legend{display:grid;gap:8px;margin-top:10px;font-size:16px}
.jsw-legend>div{display:grid;grid-template-columns:28px minmax(0,1fr);gap:10px;align-items:start}
.jsw-legend>div>i{width:24px;height:24px;border-radius:7px;border:1.5px solid #1d1a1f38;margin-top:2px}
`;
  document.head.appendChild(st);
}

/* ---------- utilitaires d'affichage ---------- */
const typeOf = v => v && v.fn ? 'function' : v === null ? 'null' : typeof v;
const show = v => {
  if (v && v.fn) return 'ƒ ' + v.fn + '()';
  if (typeof v === 'string') return JSON.stringify(v);
  if (v === undefined) return 'undefined';
  if (Array.isArray(v)) return '[' + v.map(show).join(', ') + ']';
  if (v && typeof v === 'object') return '{ ' + Object.keys(v).map(k => k + ': ' + show(v[k])).join(', ') + ' }';
  if (typeof v === 'number' && isNaN(v)) return 'NaN';
  return String(v);
};
const TYPE_FR = { string: 'texte (string)', number: 'nombre (number)', boolean: 'booléen (boolean)', function: 'fonction', undefined: 'undefined', null: 'null', object: 'objet' };
const boxHTML = (name, kind, v, changed) => {
  const t = typeOf(v);
  return `<div class="jsw-box t-${t === 'undefined' || t === 'null' ? 'vide' : t} ${changed ? 'chg' : ''}"><span class="nm"><small>${{ const: 'const', let: 'let', fn: 'function', param: 'paramètre' }[kind] || kind}</small>${esc(name)}${kind === 'const' ? '<svg width="12" height="14" viewBox="0 0 12 14" aria-label="verrouillée"><rect x="1" y="6" width="10" height="7" rx="2" fill="#1d1a1f"/><path d="M3.5 6V4a2.5 2.5 0 0 1 5 0v2" fill="none" stroke="#1d1a1f" stroke-width="2"/></svg>' : ''}</span><span class="val">${esc(show(v))}</span><span class="ty">${TYPE_FR[t] || t}</span></div>`;
};

/* ---------- Widget : pas à pas avec des boîtes ---------- */
const PAS = {
  bases: {
    label: 'Créer et modifier',
    code: ['let nom = "Biscotte";', 'let age = 3;', 'const espece = "chat";', 'age = age + 1;', 'nom = "Biscotte la Grande";', 'console.log(nom, "a", age, "ans");'],
    steps: [
      { l: -1, n: 'Rien n’est encore exécuté : la mémoire est vide. Clique sur « Ligne suivante ».' },
      { l: 0, set: { nom: ['let', 'Biscotte'] }, n: '<code>let</code> crée une boîte, lui colle l’étiquette <code>nom</code> et range dedans le texte <code>"Biscotte"</code>. Le <code>=</code> veut dire « ranger dans », pas « est égal à ».' },
      { l: 1, set: { age: ['let', 3] }, n: 'Une deuxième boîte, <code>age</code>, qui contient le <b>nombre</b> 3 (sans guillemets : ce n’est pas du texte).' },
      { l: 2, set: { espece: ['const', 'chat'] }, n: '<code>const</code> crée une boîte <b>verrouillée</b> : on pourra la lire autant qu’on veut, mais jamais remplacer son contenu.' },
      { l: 3, set: { age: ['let', 4] }, n: 'JavaScript lit d’abord la droite : il prend l’ancienne valeur (3), calcule 3 + 1, puis range 4 dans la <b>même</b> boîte. Le 3 est écrasé.' },
      { l: 4, set: { nom: ['let', 'Biscotte la Grande'] }, n: 'On remplace le contenu de <code>nom</code>. Pas de <code>let</code> cette fois : la boîte existe déjà, on la réutilise.' },
      { l: 5, out: 'Biscotte la Grande a 4 ans', n: '<code>console.log</code> lit les boîtes (sans les modifier) et affiche leur contenu dans la console, séparé par des espaces.' },
    ],
  },
  piege: {
    label: 'Le piège du tableur',
    code: ['const croquettes = 10;', 'let mangees = 3;', 'let reste = croquettes - mangees;', 'mangees = mangees + 2;', 'console.log(reste);', 'croquettes = 20;'],
    steps: [
      { l: -1, n: 'Un exemple avec deux surprises. Avance ligne par ligne.' },
      { l: 0, set: { croquettes: ['const', 10] }, n: 'Une constante : 10 croquettes, boîte verrouillée.' },
      { l: 1, set: { mangees: ['let', 3] }, n: 'Biscotte en a mangé 3.' },
      { l: 2, set: { reste: ['let', 7] }, n: 'JavaScript calcule 10 − 3 <b>tout de suite</b> et range le résultat, 7. La boîte garde le résultat, pas la formule.' },
      { l: 3, set: { mangees: ['let', 5] }, n: '<code>mangees</code> passe à 5… mais regarde <code>reste</code> : toujours 7 ! Une variable n’est pas une cellule Excel, elle ne se recalcule pas toute seule.' },
      { l: 4, out: '7', n: 'La console affiche 7. Surprise numéro 1.' },
      { l: 5, err: 'TypeError: Assignment to constant variable.', n: 'Surprise numéro 2 : on essaie de remplacer le contenu d’une <code>const</code>. Le programme <b>s’arrête net</b> sur cette ligne.' },
    ],
  },
  condition: {
    label: 'Une condition',
    code: ['const croquettes = 0;', 'if (croquettes === 0) {', '  console.log("Gamelle vide !");', '} else {', '  console.log("Miam");', '}', 'console.log("Fin du repas");'],
    steps: [
      { l: -1, n: 'Regarde bien quelles lignes sont exécutées… et lesquelles sont sautées.' },
      { l: 0, set: { croquettes: ['const', 0] }, n: 'La gamelle contient 0 croquette.' },
      { l: 1, n: 'JavaScript évalue la condition : <code>croquettes === 0</code> → <code>0 === 0</code> → <code>true</code>. C’est vrai, donc on entre dans le premier bloc.' },
      { l: 2, out: 'Gamelle vide !', n: 'On exécute le bloc du <code>if</code>.' },
      { l: 6, out: 'Fin du repas', n: 'Le bloc <code>else</code> (lignes 4 à 6) a été <b>sauté</b> en entier : un seul des deux blocs s’exécute, jamais les deux. Puis le programme continue normalement.' },
    ],
  },
  boucle: {
    label: 'Une boucle',
    code: ['let total = 0;', 'for (let i = 1; i <= 3; i++) {', '  total = total + i;', '}', 'console.log(total);'],
    steps: [
      { l: -1, n: 'Une boucle fait remonter l’exécution vers le haut. Suis la ligne orange.' },
      { l: 0, set: { total: ['let', 0] }, n: 'On prépare une boîte <code>total</code> à 0.' },
      { l: 1, set: { i: ['let', 1] }, n: 'Départ : <code>let i = 1</code>. Puis test : <code>1 &lt;= 3</code> ? Vrai, on entre dans la boucle (tour 1).' },
      { l: 2, set: { total: ['let', 1] }, n: '<code>total</code> = 0 + 1 = 1.' },
      { l: 1, set: { i: ['let', 2] }, n: 'Fin du tour : <code>i++</code> ajoute 1 → <code>i</code> vaut 2. Test : <code>2 &lt;= 3</code> ? Vrai, tour 2.' },
      { l: 2, set: { total: ['let', 3] }, n: '<code>total</code> = 1 + 2 = 3.' },
      { l: 1, set: { i: ['let', 3] }, n: '<code>i</code> vaut 3. Test : <code>3 &lt;= 3</code> ? Vrai (égal, ça compte), tour 3.' },
      { l: 2, set: { total: ['let', 6] }, n: '<code>total</code> = 3 + 3 = 6.' },
      { l: 1, set: { i: ['let', 4] }, n: '<code>i</code> vaut 4. Test : <code>4 &lt;= 3</code> ? <b>Faux</b> : la boucle s’arrête, on saute après l’accolade fermante.' },
      { l: 4, del: ['i'], out: '6', n: 'La boîte <code>i</code> a disparu : elle n’existait que <b>dans</b> la boucle. <code>total</code>, lui, est resté : 6.' },
    ],
  },
  fonction: {
    label: 'Une fonction',
    code: ['function doubler(n) {', '  const resultat = n * 2;', '  return resultat;', '}', 'const portion = doubler(21);', 'console.log(portion);'],
    steps: [
      { l: -1, n: 'Une fonction, c’est une recette rangée pour plus tard. Observe quand elle s’exécute vraiment.' },
      { l: 0, set: { doubler: ['fn', { fn: 'doubler' }] }, n: 'La déclaration <b>range la recette</b> dans une boîte <code>doubler</code>… sans l’exécuter. Les lignes 2 et 3 sont sautées pour l’instant.' },
      { l: 4, n: 'Ici on <b>appelle</b> la recette avec <code>doubler(21)</code>. L’exécution saute dans la fonction.' },
      { l: 0, loc: { n: ['param', 21] }, n: 'Dans la fonction, le paramètre <code>n</code> reçoit la valeur 21. Sa boîte vit dans un espace privé (en pointillés).' },
      { l: 1, loc: { resultat: ['const', 42] }, n: '<code>resultat</code> = 21 × 2 = 42. Lui aussi est privé à la fonction.' },
      { l: 2, n: '<code>return</code> renvoie 42 à celui qui a appelé, et la fonction se termine.' },
      { l: 4, clear: true, set: { portion: ['const', 42] }, n: 'Retour à la ligne 5 : <code>doubler(21)</code> est remplacé par 42, rangé dans <code>portion</code>. Les boîtes privées <code>n</code> et <code>resultat</code> ont été jetées.' },
      { l: 5, out: '42', n: 'Et voilà : 42. On peut rappeler <code>doubler</code> autant de fois qu’on veut avec d’autres valeurs.' },
    ],
  },
};
PB.widget('js-pasapas', (el, block) => {
  const ids = block.demos || [block.demo || 'bases'];
  let demo, i = 0;
  el.innerHTML = `<div class="jsw">${ids.length > 1 ? `<div class="jsw-bar jsw-hd" role="group" aria-label="Exemples">${ids.map((d, k) => `<button type="button" class="chip" aria-pressed="${k === 0}" data-d="${d}">${esc(PAS[d].label)}</button>`).join('')}</div>` : ''}
    <div class="jsw-two"><div class="jsw-code" data-code></div><div class="jsw-side"><div><div class="jsw-lab">Mémoire : les boîtes étiquetées</div><div class="jsw-mem" data-mem></div></div><div><div class="jsw-lab">Console</div><div class="jsw-out" data-out></div></div></div></div>
    <div class="jsw-note" data-note aria-live="polite"></div>
    <div class="jsw-bar"><button type="button" class="btn small" data-prev>← Retour</button><button type="button" class="btn small main" data-next>Ligne suivante →</button><button type="button" class="btn small ghost" data-zero>Recommencer</button><span class="grow"></span><span class="jsw-count" data-count></span></div></div>`;
  const q = s => el.querySelector(s);
  const draw = () => {
    const st = demo.steps[i];
    // reconstruit l'état jusqu'à l'étape i
    let vars = {}, loc = null, out = [], err = null;
    demo.steps.slice(0, i + 1).forEach(s => {
      if (s.clear) loc = null;
      if (s.set) Object.assign(vars, s.set);
      if (s.del) s.del.forEach(k => delete vars[k]);
      if (s.loc) loc = Object.assign(loc || {}, s.loc);
      if (s.out) out.push(s.out);
      if (s.err) err = s.err;
    });
    const chg = Object.keys(st.set || {}).concat(Object.keys(st.loc || {}));
    q('[data-code]').innerHTML = demo.code.map((c, k) => `<div class="jsw-ln ${k === st.l ? (st.err ? 'err' : 'cur') : ''}"><i>${k + 1}</i><span>${hlJ(c)}</span></div>`).join('');
    const boxes = Object.keys(vars).map(k => boxHTML(k, vars[k][0], vars[k][1], chg.includes(k))).join('');
    const fnName = (Object.keys(vars).find(k => vars[k][0] === 'fn')) || 'la fonction';
    q('[data-mem]').innerHTML = (boxes || (loc ? '' : '<span class="jsw-empty">(vide)</span>')) + (loc ? `<div class="jsw-scope"><b>Dans ${esc(fnName)}() — boîtes privées</b><div class="jsw-mem" style="min-height:0">${Object.keys(loc).map(k => boxHTML(k, loc[k][0], loc[k][1], chg.includes(k))).join('')}</div></div>` : '');
    q('[data-out]').innerHTML = out.map(o => `<div>› ${esc(o)}</div>`).join('') + (err ? `<div class="e">✖ ${esc(err)}</div>` : '') || '<span class="jsw-empty" style="color:#8d7a99">(rien pour l’instant)</span>';
    q('[data-note]').innerHTML = PB.rich(st.n) + (st.err ? `<span class="tr"><b>Traduction de Biscotte :</b> ${esc(PB.friendly(st.err) || '')}</span>` : '');
    q('[data-count]').textContent = i === 0 ? 'Pas encore commencé' : `Étape ${i} / ${demo.steps.length - 1}`;
    q('[data-prev]').disabled = i === 0;
    q('[data-next]').disabled = i === demo.steps.length - 1;
  };
  const load = d => { demo = PAS[d]; i = 0; draw(); };
  q('[data-next]').onclick = () => { if (i < demo.steps.length - 1) { i++; draw(); } };
  q('[data-prev]').onclick = () => { if (i > 0) { i--; draw(); } };
  q('[data-zero]').onclick = () => { i = 0; draw(); q('[data-next]').focus(); };
  el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { el.querySelectorAll('[data-d]').forEach(x => x.setAttribute('aria-pressed', x === b)); load(b.dataset.d); });
  load(ids[0]);
});

/* ---------- Widget : bac à sable JavaScript (console + erreurs traduites) ---------- */
PB.widget('js-bac', (el, b) => {
  el.innerHTML = `<div class="jsw jsw-sb"><div class="jsw-two"><div data-ed></div><div class="console" aria-live="polite"><span class="empty">Clique sur « Exécuter ».</span></div></div>
    <div class="jsw-tr hidden" data-tr></div>
    <div class="jsw-bar"><button type="button" class="btn small main" data-run>▶ Exécuter</button><button type="button" class="btn small ghost" data-reset>Remettre l’exemple</button><span class="grow"></span><span class="muted" style="font-size:13.5px">${esc(b.caption || 'Bac à sable : modifie, casse, essaie. Rien n’est noté.')}</span></div></div>`;
  const cons = el.querySelector('.console'), tr = el.querySelector('[data-tr]');
  const line = (type, text) => { const e = cons.querySelector('.empty'); if (e) e.remove(); const d = document.createElement('div'); d.className = 'l-' + type; d.textContent = (type === 'error' ? '✖ ' : type === 'warn' ? '⚠ ' : '› ') + text; cons.appendChild(d); cons.scrollTop = cons.scrollHeight; };
  let busy = false;
  const run = async () => {
    if (busy) return; busy = true;
    const btn = el.querySelector('[data-run]'); btn.disabled = true;
    cons.innerHTML = ''; tr.classList.add('hidden');
    const r = await PB.runJS(ed.value, { async: b.async, mock: b.mock, wait: b.wait, onLog: d => line(d.type, d.text) });
    if (r.error) {
      line('error', r.error);
      tr.innerHTML = `${PB.cat('think')}<div><b>Traduction de Biscotte :</b> ${esc(PB.friendly(r.error) || 'Lis le type d’erreur (avant les deux-points) et le numéro de ligne : c’est par là qu’il faut chercher.')}</div>`;
      tr.classList.remove('hidden');
    } else if (!cons.children.length) cons.innerHTML = '<span class="empty">(rien n’a été affiché : il faut un console.log pour voir quelque chose)</span>';
    btn.disabled = false; busy = false;
  };
  const ed = PB.editor(el.querySelector('[data-ed]'), { lang: 'js', value: b.code || '', minLines: b.lines || 5, onRun: run, label: 'Éditeur JavaScript du bac à sable' });
  el.querySelector('[data-run]').onclick = run;
  el.querySelector('[data-reset]').onclick = () => { ed.value = b.code || ''; cons.innerHTML = '<span class="empty">Clique sur « Exécuter ».</span>'; tr.classList.add('hidden'); };
});

/* ---------- Widget : le mixeur de types (valeur, opérateur, valeur) ---------- */
const VALS = [['5', 5], ['"5"', '5'], ['3', 3], ['"2"', '2'], ['"chat"', 'chat'], ['"Anonyme"', 'Anonyme'], ['true', true], ['false', false], ['0', 0], ['""', ''], ['null', null], ['undefined', undefined]];
const OPS = {
  '+': (a, b) => a + b, '-': (a, b) => a - b, '*': (a, b) => a * b, '/': (a, b) => a / b, '%': (a, b) => a % b,
  '===': (a, b) => a === b, '!==': (a, b) => a !== b, '==': (a, b) => a == b, '>': (a, b) => a > b, '<': (a, b) => a < b,
  '&&': (a, b) => a && b, '||': (a, b) => a || b,
};
const isStr = v => typeof v === 'string';
const mixExplain = (a, op, b, r) => {
  if (typeof r === 'number' && isNaN(r)) return '<b>NaN</b> veut dire « Not a Number » : JavaScript a essayé de calculer avec quelque chose qui ne peut pas devenir un nombre. Et NaN est de type… <code>number</code>. Oui, c’est absurde.';
  if (op === '+' && (isStr(a) || isStr(b))) return 'Dès qu’il y a du <b>texte</b>, <code>+</code> ne calcule plus : il <b>colle</b> bout à bout (concaténation). L’autre valeur est transformée en texte.';
  if ('-*/%'.includes(op) && (isStr(a) || isStr(b))) return '<code>' + op + '</code> ne sait pas coller du texte : JavaScript <b>convertit</b> le texte en nombre pour calculer. Pratique… et piégeux.';
  if ('+-*/%'.includes(op) && [a, b].some(v => typeof v === 'boolean' || v === null)) return 'Pour calculer, <code>true</code> devient 1, <code>false</code> et <code>null</code> deviennent 0. Ça marche, mais c’est rarement voulu.';
  if (op === '===' || op === '!==') return typeof a !== typeof b ? '<code>' + op + '</code> compare la valeur <b>et le type</b>. Types différents → ' + (op === '===' ? 'faux' : 'vrai') + ' directement, sans conversion. C’est l’opérateur à utiliser.' : 'Même type : on compare simplement les valeurs.';
  if (op === '==' && a == null && b == null && a !== b) return 'Règle spéciale : avec <code>==</code>, <code>null</code> et <code>undefined</code> sont considérés comme égaux (et égaux à rien d’autre). Avec <code>===</code>, c’est <code>false</code> : types différents.';
  if (op === '==') return typeof a !== typeof b ? '<code>==</code> <b>convertit</b> les types avant de comparer, avec des règles compliquées. Résultat : des surprises. Utilise toujours <code>===</code>.' : 'Même type : <code>==</code> se comporte comme <code>===</code> ici. Mais par habitude, on écrit <code>===</code>.';
  if ((op === '>' || op === '<') && isStr(a) && isStr(b)) return 'Deux textes se comparent caractère par caractère, comme dans un dictionnaire (et les majuscules passent avant les minuscules).';
  if (op === '>' || op === '<') return isStr(a) || isStr(b) || typeof a !== typeof b ? 'Types différents : JavaScript convertit en nombres pour comparer.' : 'Comparaison de deux nombres.';
  if (op === '&&') return '<code>&&</code> (ET) renvoie la première valeur « fausse » qu’il croise, sinon la dernière. Avec deux booléens : vrai seulement si les deux sont vrais.';
  if (op === '||') return '<code>||</code> (OU) renvoie la première valeur « vraie » qu’il croise, sinon la dernière. Astuce classique : <code>nom || "Anonyme"</code> donne une valeur par défaut.';
  return 'Un calcul normal entre deux nombres.';
};
PB.widget('js-mixeur', (el, b) => {
  const ops = b.ops || Object.keys(OPS);
  const presets = b.presets || [];
  const opt = (list, sel) => list.map(x => `<option ${x === sel ? 'selected' : ''}>${esc(x)}</option>`).join('');
  el.innerHTML = `<div class="jsw">${presets.length ? `<div class="jsw-bar jsw-hd" role="group" aria-label="Exemples célèbres"><span class="jsw-count">Essaie :</span>${presets.map(p => `<button type="button" class="chip" aria-pressed="false" data-p="${esc(JSON.stringify(p))}">${esc(p.join(' '))}</button>`).join('')}</div>` : ''}
    <div class="jsw-mix"><label class="jsw-sel">Valeur de gauche<select data-a>${opt(VALS.map(v => v[0]), (presets[0] || ['5'])[0])}</select></label>
    <label class="jsw-sel">Opérateur<select data-o>${opt(ops, (presets[0] || [0, ops[0]])[1])}</select></label>
    <label class="jsw-sel">Valeur de droite<select data-b>${opt(VALS.map(v => v[0]), (presets[0] || [0, 0, '3'])[2])}</select></label></div>
    <div class="jsw-res" aria-live="polite"></div></div>`;
  const q = s => el.querySelector(s);
  const draw = () => {
    const A = VALS.find(v => v[0] === q('[data-a]').value), B = VALS.find(v => v[0] === q('[data-b]').value), op = q('[data-o]').value;
    const r = OPS[op](A[1], B[1]);
    const t = r === null ? 'object (oui, typeof null donne « object », un vieux bug)' : typeof r;
    q('.jsw-res').innerHTML = `<div class="big">${hlJ(A[0] + ' ' + op + ' ' + B[0])}<span class="eq">→</span>${hlJ(show(r))}</div><p><span class="tag">typeof : ${esc(t)}</span></p><p>${mixExplain(A[1], op, B[1], r)}</p>`;
    el.querySelectorAll('[data-p]').forEach(c => c.setAttribute('aria-pressed', c.dataset.p === JSON.stringify([A[0], op, B[0]])));
  };
  el.querySelectorAll('select').forEach(s => s.onchange = draw);
  el.querySelectorAll('[data-p]').forEach(c => c.onclick = () => { const [a, o, bb] = JSON.parse(c.dataset.p); q('[data-a]').value = a; q('[data-o]').value = o; q('[data-b]').value = bb; draw(); });
  draw();
});

/* ---------- Widget : un tableau de chats et ses méthodes ---------- */
const FURS = { roux: 'orange', noir: 'noir', crème: 'creme', gris: 'gris' };
const CATS0 = [
  { nom: 'Biscotte', age: 3, couleur: 'roux', adopte: false },
  { nom: 'Minuit', age: 5, couleur: 'noir', adopte: true },
  { nom: 'Caramel', age: 1, couleur: 'crème', adopte: false },
  { nom: 'Grisou', age: 8, couleur: 'gris', adopte: false },
  { nom: 'Noisette', age: 2, couleur: 'roux', adopte: true },
];
const catCard = (c, i, cls = '') => `<div class="jsw-cat ${cls}">${i !== null ? `<span class="ix">[${i}]</span>` : ''}${PB.cat('', { fur: FURS[c.couleur] || 'orange', label: c.nom })}<b>${esc(c.nom)}</b>${c.age} an${c.age > 1 ? 's' : ''}${c.adopte ? '<br><span class="ad">adopté</span>' : ''}</div>`;
PB.widget('js-tableau', (el) => {
  let chats = CATS0.map(c => ({ ...c }));
  const OPS_T = [
    { c: 'chats.length', run: () => ({ val: chats.length }), n: '<code>length</code> donne le nombre d’éléments. Attention : le dernier index vaut toujours <code>length - 1</code>, car on compte à partir de 0.' },
    { c: 'chats[0]', run: () => ({ one: 0 }), n: 'Le premier élément est à l’index <b>0</b>, pas 1. C’est LA source de bugs des débutants (et des autres).' },
    { c: 'chats[chats.length - 1]', run: () => ({ one: chats.length - 1 }), n: 'Le dernier élément. On écrit aussi <code>chats.at(-1)</code> en JavaScript moderne.' },
    { c: 'chats.push({ nom: "Pistache", … })', run: () => { chats.push({ nom: 'Pistache', age: 1, couleur: 'gris', adopte: false }); return { val: chats.length, mut: true }; }, n: '<code>push</code> ajoute à la fin et <b>modifie</b> le tableau. Il renvoie la nouvelle longueur.' },
    { c: 'chats.pop()', run: () => { const x = chats.pop(); return x ? { single: x, mut: true } : { val: undefined }; }, n: '<code>pop</code> retire le dernier élément (et le renvoie). Le tableau est modifié.' },
    { c: 'chats.map(c => c.nom)', run: () => ({ list: chats.map(c => c.nom) }), n: '<code>map</code> applique la petite fonction à <b>chaque</b> chat et range chaque résultat dans un <b>nouveau</b> tableau, de même longueur. Ici : chat → son nom.' },
    { c: 'chats.filter(c => !c.adopte)', run: () => ({ keep: chats.map(c => !c.adopte) }), n: '<code>filter</code> garde seulement les éléments pour lesquels la fonction répond <code>true</code>. Nouveau tableau, souvent plus court. L’original ne change pas.' },
    { c: 'chats.filter(c => c.age < 3)', run: () => ({ keep: chats.map(c => c.age < 3) }), n: 'Même méthode, autre test : les chats de moins de 3 ans.' },
    { c: 'chats.find(c => c.nom === "Grisou")', run: () => ({ one: chats.findIndex(c => c.nom === 'Grisou'), find: true }), n: '<code>find</code> renvoie le <b>premier</b> élément qui passe le test (un seul élément, pas un tableau).' },
    { c: 'chats.find(c => c.age > 10)', run: () => ({ val: undefined, none: true }), n: 'Aucun chat n’a plus de 10 ans : <code>find</code> renvoie <code>undefined</code>. Si on fait ensuite <code>.nom</code> dessus, c’est l’erreur « Cannot read properties of undefined ».' },
    { c: 'chats.forEach(c => console.log(c.nom))', run: () => ({ logs: chats.map(c => c.nom) }), n: '<code>forEach</code> exécute la fonction pour chaque élément, sans rien renvoyer (<code>undefined</code>). Sert à « faire quelque chose » avec chacun.' },
  ];
  el.innerHTML = `<div class="jsw"><div class="jsw-ops" role="group" aria-label="Instructions à essayer">${OPS_T.map((o, i) => `<button type="button" class="btn small ghost" data-i="${i}">${esc(o.c)}</button>`).join('')}<button type="button" class="btn small" data-r style="font-family:var(--text)">Remettre les 5 chats</button></div>
    <div class="jsw-zone"><div class="jsw-lab">Le tableau <code>chats</code></div><div class="jsw-cats" data-src></div></div>
    <div class="jsw-zone" style="border-top:1px solid var(--line)" aria-live="polite" data-res><span class="jsw-empty">Clique sur une instruction au-dessus.</span></div></div>`;
  const src = el.querySelector('[data-src]'), res = el.querySelector('[data-res]');
  const drawSrc = (cls = () => '') => { src.innerHTML = chats.length ? chats.map((c, i) => catCard(c, i, cls(i))).join('') : '<span class="jsw-empty">[] (tableau vide)</span>'; };
  drawSrc();
  el.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    const o = OPS_T[+b.dataset.i], r = o.run();
    let out = '';
    if (r.keep) { drawSrc(i => r.keep[i] ? 'hit' : 'fade'); out = `<div class="jsw-cats">${chats.filter((c, i) => r.keep[i]).map(c => catCard(c, null)).join('') || '<span class="jsw-empty">[]</span>'}</div>`; }
    else if (r.one !== undefined && r.one >= 0 && chats[r.one]) { drawSrc(i => i === r.one ? 'hit' : 'fade'); out = `<div class="jsw-cats">${catCard(chats[r.one], null)}</div>`; }
    else if (r.list) { drawSrc(); out = `<div>[ ${r.list.map(x => `<span class="jsw-chipv">${esc(JSON.stringify(x))}</span>`).join(' ')} ]</div>`; }
    else if (r.logs) { drawSrc(i => 'hit'); out = `<div class="jsw-out">${r.logs.map(x => `<div>› ${esc(x)}</div>`).join('')}</div><p class="muted" style="margin:6px 0 0;font-size:14.5px">Valeur renvoyée : <code>undefined</code></p>`; }
    else if (r.single) { drawSrc(); out = `<div class="jsw-cats">${catCard(r.single, null)}</div>`; }
    else { drawSrc(r.none ? () => 'fade' : () => ''); out = `<div class="jsw-out">${esc(show(r.val))}</div>`; }
    res.innerHTML = `<div class="jsw-lab">Résultat de <code>${esc(o.c)}</code></div>${out}<p style="margin:10px 0 0">${o.n}</p>`;
  });
  el.querySelector('[data-r]').onclick = () => { chats = CATS0.map(c => ({ ...c })); drawSrc(); res.innerHTML = '<span class="jsw-empty">Tableau remis à zéro.</span>'; };
});

/* ---------- Widget : du JSON à la fiche (cas limites UX) ---------- */
const FICHES = {
  'Exemple': { j: '{\n  "nom": "Caramel",\n  "age": 2,\n  "couleur": "crème",\n  "adopte": false,\n  "photo": "caramel.jpg",\n  "traits": ["câline", "gourmande"]\n}', n: 'Un objet JSON bien formé : clés entre guillemets doubles, valeurs texte, nombre, booléen, tableau. La fiche se remplit toute seule.' },
  'Nom très long': { j: '{\n  "nom": "Sa Majesté Princesse Croquette de la Grande Gouttière",\n  "age": 11,\n  "couleur": "rousse",\n  "adopte": false,\n  "photo": "biscotte.png",\n  "traits": ["royale"]\n}', n: 'Les vraies données ne ressemblent jamais à la maquette. Un nom très long doit passer à la ligne sans casser la carte : c’est à prévoir dès le design.' },
  'Sans photo': { j: '{\n  "nom": "Pistache",\n  "age": 1,\n  "adopte": true,\n  "traits": []\n}', n: 'Pas de <code>photo</code>, pas de <code>couleur</code>, aucun trait : la carte affiche un remplaçant au lieu d’une image cassée. Ton design doit prévoir cet état « vide ».' },
  'Âge manquant': { j: '{\n  "nom": "Grisou",\n  "photo": "chat.jpg",\n  "adopte": false\n}', n: 'Sans gestion, on verrait « undefined ans ». Le code teste le type de <code>age</code> et affiche « Âge inconnu ».' },
  'JSON cassé': { j: "{\n  nom: 'Minuit',\n  \"age\": 4,\n}", n: 'Trois fautes : clé sans guillemets, guillemets simples, virgule après le dernier élément. Tout est autorisé en JavaScript, mais <b>interdit en JSON</b>.' },
};
PB.widget('js-fiche', (el) => {
  const keys = Object.keys(FICHES);
  el.innerHTML = `<div class="jsw"><div class="jsw-bar jsw-hd" role="group" aria-label="Exemples de données">${keys.map((k, i) => `<button type="button" class="chip" aria-pressed="${i === 0}" data-k="${esc(k)}">${esc(k)}</button>`).join('')}</div>
    <div class="jsw-two"><div data-ed></div><div class="jsw-fiche" data-card aria-live="polite"></div></div><div class="jsw-note" data-note></div></div>`;
  const card = el.querySelector('[data-card]'), note = el.querySelector('[data-note]');
  const render = txt => {
    let d;
    try { d = JSON.parse(txt); } catch (e) {
      card.innerHTML = `<div class="jsw-jerr"><b>JSON invalide</b><br><code>${esc(e.message)}</code><br><br>Vérifie : guillemets <b>doubles</b> partout, pas de virgule après le dernier élément, accolades fermées.</div>`;
      return;
    }
    if (!d || typeof d !== 'object' || Array.isArray(d)) { card.innerHTML = '<div class="jsw-jerr">C’est du JSON valide, mais pas un objet <code>{ … }</code>.</div>'; return; }
    const img = PB.assets[d.photo];
    const age = typeof d.age === 'number' ? `${d.age} an${d.age >= 2 ? 's' : ''}` : 'Âge inconnu';
    card.innerHTML = `<div class="jsw-card"><div class="ph">${img ? `<img src="${img}" alt="Photo de ${esc(d.nom || 'chat')}">` : '<span>Pas encore de photo</span>'}</div><div class="in"><h4>${esc(d.nom || 'Sans nom')}</h4><div class="meta">${esc(age)}${d.couleur ? ' · ' + esc(d.couleur) : ''}</div><span class="bd ${d.adopte ? 'ok' : ''}">${d.adopte ? 'Déjà adopté' : 'À adopter'}</span><div>${(Array.isArray(d.traits) ? d.traits : []).map(t => `<span class="tg">${esc(t)}</span>`).join('')}</div></div></div>`;
  };
  const ed = PB.editor(el.querySelector('[data-ed]'), { lang: 'json', value: FICHES[keys[0]].j, minLines: 9, onInput: render, label: 'Données JSON du chat' });
  const pick = k => { ed.value = FICHES[k].j; render(ed.value); note.innerHTML = FICHES[k].n; el.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); };
  el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => pick(b.dataset.k));
  pick(keys[0]);
});

/* ---------- Widget : tester un sélecteur (querySelector / querySelectorAll) ---------- */
PB.widget('js-selecteur', (el) => {
  const html = `<header><h1>Refuge des Pattes Douces</h1></header>
<ul class="liste">
  <li class="chat" id="biscotte">Biscotte</li>
  <li class="chat adopte" id="minuit">Minuit</li>
  <li class="chat" id="caramel">Caramel</li>
</ul>
<p class="info">3 chats attendent une famille.</p>
<button class="btn-adopter">Adopter</button>`;
  const css = `.body{font-family:system-ui,sans-serif;padding:6px}h1{font-size:20px;margin:0 0 8px;color:#d9531f}.liste{padding-left:20px;margin:0 0 8px}.chat{padding:2px 4px}.adopte{text-decoration:line-through;color:#888}.info{margin:0 0 8px}button{font:inherit;padding:6px 14px;border-radius:99px;border:2px solid #2a1a33;background:#ffc847}[data-hit]{outline:3px solid #ff7a45;outline-offset:2px;background:#ffe6d9}`;
  const presets = ['h1', '.chat', '#minuit', '.chat.adopte', 'li', 'ul li:first-child', 'button', '.chien'];
  el.innerHTML = `<div class="jsw"><div class="jsw-bar jsw-hd" role="group" aria-label="Méthode"><button type="button" class="chip" aria-pressed="true" data-m="querySelector">querySelector</button><button type="button" class="chip" aria-pressed="false" data-m="querySelectorAll">querySelectorAll</button></div>
    <div class="jsw-qs"><label class="jsw-sel" style="flex:1 1 220px">Sélecteur CSS<input class="jsw-in" value=".chat" spellcheck="false" autocomplete="off" autocapitalize="off"></label></div>
    <div class="jsw-bar jsw-hd" role="group" aria-label="Exemples de sélecteurs" style="border-top:0"><span class="jsw-count">Exemples :</span>${presets.map(p => `<button type="button" class="btn small ghost" data-s="${esc(p)}"><code>${esc(p)}</code></button>`).join('')}</div>
    <div class="jsw-two"><div style="padding:12px 14px"><div class="jsw-lab">La page</div><div data-pv style="min-height:200px"></div></div><div style="padding:12px 14px" aria-live="polite" data-out></div></div></div>`;
  const pv = PB.preview(el.querySelector('[data-pv]'));
  pv.render(html, css);
  const inp = el.querySelector('input'), out = el.querySelector('[data-out]');
  let m = 'querySelector';
  const desc = n => `&lt;${n.tagName.toLowerCase()}${n.id ? ` id="${n.id}"` : ''}${n.className ? ` class="${n.className}"` : ''}&gt; ${esc(n.textContent.trim().slice(0, 30))}`;
  const draw = () => {
    pv.root.querySelectorAll('[data-hit]').forEach(n => n.removeAttribute('data-hit'));
    const s = inp.value.trim();
    const code = `document.${m}("${s}")`;
    let found;
    try { found = s ? [...pv.root.querySelectorAll(s)] : []; } catch (e) { out.innerHTML = `<div class="jsw-lab">Résultat de <code>${esc(code)}</code></div><div class="jsw-out"><span class="e">✖ SyntaxError</span></div><p>Ce n’est pas un sélecteur CSS valide. Vérifie le point (classe) ou le dièse (id).</p>`; return; }
    if (m === 'querySelector') found = found.slice(0, 1);
    found.forEach(n => n.setAttribute('data-hit', ''));
    let res, n;
    if (m === 'querySelector') {
      res = found[0] ? desc(found[0]) : 'null';
      n = found[0] ? 'Le <b>premier</b> élément qui correspond (même s’il y en a d’autres). On peut ensuite lire ou changer son texte, ses classes…' : '<b>null</b> : rien ne correspond. La ligne suivante, du genre <code>.textContent = …</code>, plantera avec « Cannot read properties of null ». Erreur n°1 avec le DOM !';
    } else {
      res = `NodeList(${found.length}) [${found.map(desc).join(', ')}]`;
      n = found.length ? `Une liste de <b>${found.length}</b> élément${found.length > 1 ? 's' : ''}. On la parcourt avec <code>forEach</code> ou <code>for…of</code> pour agir sur chacun.` : 'Une liste <b>vide</b> (pas null) : aucune erreur, mais une boucle dessus ne fera rien.';
    }
    out.innerHTML = `<div class="jsw-lab">Résultat de <code>${esc(code)}</code></div><div class="jsw-out">${res}</div><p style="margin:10px 0 0">${n}</p>`;
  };
  inp.oninput = draw;
  el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { m = b.dataset.m; el.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { inp.value = b.dataset.s; draw(); });
  draw();
});

/* ---------- Widget : journal des événements ---------- */
PB.widget('js-evenements', (el) => {
  el.innerHTML = `<div class="jsw"><div class="jsw-two"><div class="jsw-evpage" style="position:relative" data-page>
      <button type="button" class="btn" data-like>Caresser Biscotte</button>
      <label>Nom de ton chat<input class="jsw-in" data-nom autocomplete="off"></label>
      <form data-f><label>Ton email<input class="jsw-in" data-mail inputmode="email" autocomplete="off"></label><button class="btn main">Envoyer</button></form>
    </div><div><div class="jsw-lab" style="padding:10px 14px 0">Événements captés (le plus récent en haut)</div><div class="console jsw-evlog" aria-live="polite" data-log><span class="empty">Clique, tape, envoie le formulaire…</span></div></div></div>
    <div class="jsw-bar"><button type="button" class="chip" aria-pressed="true" data-pd>event.preventDefault() sur submit : activé</button><button type="button" class="btn small ghost" data-clear>Vider le journal</button></div></div>`;
  const log = el.querySelector('[data-log]'), page = el.querySelector('[data-page]'), pd = el.querySelector('[data-pd]');
  const add = (t, txt) => { const e = log.querySelector('.empty'); if (e) e.remove(); const d = document.createElement('div'); d.className = t === 'submit' ? 'l-warn' : t === 'click' ? 'l-info' : 'l-log'; d.textContent = `› ${t.padEnd(7)} ${txt}`; log.prepend(d); while (log.children.length > 40) log.lastChild.remove(); };
  const tag = n => '<' + n.tagName.toLowerCase() + '>';
  let caresses = 0;
  page.addEventListener('click', e => { if (e.target.closest('[data-page]') && e.target !== page) add('click', 'event.target = ' + tag(e.target)); });
  el.querySelector('[data-like]').addEventListener('click', e => { caresses++; e.currentTarget.textContent = `Caresser Biscotte (${caresses})`; });
  page.addEventListener('input', e => add('input', `event.target.value = "${e.target.value}"`));
  page.addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') add('keydown', `event.key = "${e.key}"`); });
  page.addEventListener('focusin', e => { if (e.target.tagName === 'INPUT') add('focus', tag(e.target)); });
  page.addEventListener('focusout', e => { if (e.target.tagName === 'INPUT') add('blur', tag(e.target) + ' (on quitte le champ)'); });
  el.querySelector('[data-f]').addEventListener('submit', e => {
    e.preventDefault(); // on bloque toujours pour de vrai, puis on simule
    if (pd.getAttribute('aria-pressed') === 'true') { add('submit', 'preventDefault() : on reste sur la page, le JS gère l’envoi'); PB.toast('Envoyé sans recharger la page.'); return; }
    add('submit', 'pas de preventDefault : le navigateur recharge la page !');
    const ov = document.createElement('div'); ov.className = 'jsw-reload'; ov.textContent = 'La page se recharge… tout ce que tu avais tapé est perdu.';
    page.appendChild(ov);
    setTimeout(() => { ov.remove(); page.querySelectorAll('input').forEach(i => i.value = ''); caresses = 0; el.querySelector('[data-like]').textContent = 'Caresser Biscotte'; }, 1400);
  });
  pd.onclick = () => { const on = pd.getAttribute('aria-pressed') !== 'true'; pd.setAttribute('aria-pressed', on); pd.textContent = 'event.preventDefault() sur submit : ' + (on ? 'activé' : 'désactivé'); };
  el.querySelector('[data-clear]').onclick = () => { log.innerHTML = '<span class="empty">Journal vidé.</span>'; };
});

/* ---------- Widget : simulateur de chargement (fetch + états d'interface) ---------- */
PB.widget('js-fetch', (el) => {
  const code = ['async function chargerChats() {', '  afficherChargement();', '  try {', '    const reponse = await fetch(URL_CHATS);', '    if (!reponse.ok) throw new Error(reponse.status);', '    const chats = await reponse.json();', '    afficherListe(chats);', '  } catch (erreur) {', '    afficherErreur(erreur);', '  } finally {', '    masquerChargement();', '  }', '}'];
  const NETS = { rapide: ['Rapide', 400], lent: ['Lent (3G)', 2800], e404: ['Erreur 404', 900], off: ['Hors ligne', 1200] };
  const WAITS = { rien: 'Rien', spin: 'Spinner', skel: 'Squelette' };
  let net = 'rapide', wait = 'skel', tok = 0;
  el.innerHTML = `<div class="jsw"><div class="jsw-bar jsw-hd" role="group" aria-label="Réseau"><span class="jsw-count">Réseau :</span>${Object.keys(NETS).map(k => `<button type="button" class="chip" aria-pressed="${k === net}" data-n="${k}">${NETS[k][0]}</button>`).join('')}</div>
    <div class="jsw-bar jsw-hd" role="group" aria-label="Affichage pendant l’attente"><span class="jsw-count">Pendant l’attente :</span>${Object.keys(WAITS).map(k => `<button type="button" class="chip" aria-pressed="${k === wait}" data-w="${k}">${WAITS[k]}</button>`).join('')}</div>
    <div class="jsw-two jsw-fe"><div style="padding:14px;background:var(--card2)"><div class="jsw-phone"><div class="hd">Le Refuge</div><div class="bd" data-screen aria-live="polite"></div></div></div>
    <div><div class="jsw-code" data-code></div><div style="padding:10px 14px"><span class="jsw-count">La promesse de fetch : </span><span class="jsw-state" data-st>pas encore lancée</span></div></div></div>
    <div class="jsw-note" data-note>Choisis un réseau et un affichage, puis lance le chargement.</div>
    <div class="jsw-bar"><button type="button" class="btn small main" data-go>Charger les chats</button></div></div>`;
  const q = s => el.querySelector(s), scr = q('[data-screen]');
  const line = (...ls) => { q('[data-code]').innerHTML = code.map((c, k) => `<div class="jsw-ln ${ls.includes(k) ? (k === 8 ? 'err' : 'cur') : ''}"><i>${k + 1}</i><span>${hlJ(c)}</span></div>`).join(''); };
  const state = (c, t) => { const s = q('[data-st]'); s.className = 'jsw-state ' + c; s.textContent = t; };
  const list = [['Biscotte', '3 ans · rousse', 'biscotte.png'], ['Minuit', '5 ans · noir', 'minuit.jpg'], ['Caramel', '1 an · crème', 'caramel.jpg'], ['Grisou', '8 ans · gris', 'chat.jpg']];
  line();
  const go = () => {
    const my = ++tok, [, ms] = NETS[net];
    const later = (f, t) => setTimeout(() => { if (my === tok) f(); }, t);
    line(1, 3); state('p', 'pending (en attente)');
    scr.innerHTML = wait === 'spin' ? '<div class="jsw-spin" role="img" aria-label="Chargement"></div><div class="jsw-msg">Chargement des chats…</div>' : wait === 'skel' ? Array(4).fill('<div class="jsw-sk"><i class="c"></i><div><i style="width:70%"></i><i style="width:45%;margin-top:8px"></i></div></div>').join('') : '';
    q('[data-note]').innerHTML = wait === 'rien' ? 'L’écran reste <b>vide</b> pendant l’attente : l’utilisatrice ne sait pas si l’app charge ou si elle est cassée. À éviter !' : wait === 'spin' ? 'Un spinner dit « je travaille ». Correct pour une attente courte, mais la page « saute » quand le contenu arrive.' : 'Un <b>squelette</b> montre la forme du contenu à venir : l’attente paraît plus courte et rien ne saute à l’arrivée des données.';
    if (net === 'off') {
      later(() => { line(8, 10); state('r', 'rejected (rompue)'); scr.innerHTML = '<div class="jsw-msg" style="margin-top:50px"><b>Pas de connexion</b>Vérifie ton wifi, puis réessaie.</div><button type="button" class="btn small main" style="align-self:center" data-retry>Réessayer</button>'; q('[data-note]').innerHTML = 'Hors ligne, la promesse de <code>fetch</code> est <b>rompue</b> : on saute directement dans <code>catch</code>. Un bon écran d’erreur explique quoi faire et propose de réessayer.'; }, ms);
    } else if (net === 'e404') {
      later(() => { line(4, 8, 10); state('f', 'fulfilled… avec un statut 404'); scr.innerHTML = '<div class="jsw-msg" style="margin-top:50px"><b>Liste indisponible</b>Ce n’est pas toi, c’est nous. Réessaie plus tard.</div><button type="button" class="btn small main" style="align-self:center" data-retry>Réessayer</button>'; q('[data-note]').innerHTML = 'Piège : avec une erreur 404, la promesse est <b>tenue</b> (le serveur a bien répondu… « je n’ai pas ça »). C’est pour ça qu’on vérifie <code>reponse.ok</code> et qu’on lance nous-mêmes une erreur.'; }, ms);
    } else {
      later(() => { line(5, 6, 10); state('f', 'fulfilled (tenue)'); scr.innerHTML = list.map(c => `<div class="jsw-row"><img src="${PB.assets[c[2]]}" alt=""><div><b>${c[0]}</b><small>${c[1]}</small></div></div>`).join(''); q('[data-note]').innerHTML = (net === 'lent' ? 'Presque 3 secondes : sans état de chargement, beaucoup de gens auraient déjà quitté la page. ' : '') + 'La promesse est <b>tenue</b>, <code>reponse.ok</code> vaut <code>true</code> : on lit le JSON et on affiche la liste. <code>finally</code> s’exécute dans tous les cas.'; }, ms);
    }
  };
  el.addEventListener('click', e => { if (e.target.closest('[data-retry]')) go(); });
  q('[data-go]').onclick = go;
  el.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { net = b.dataset.n; el.querySelectorAll('[data-n]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  el.querySelectorAll('[data-w]').forEach(b => b.onclick = () => { wait = b.dataset.w; el.querySelectorAll('[data-w]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
});

/* ---------- Illustrations HTML ---------- */
const LOOP_ANATOMY = `<div class="jsw-loop" aria-label="Anatomie d’une boucle for">for (<span style="background:#3fd8b0">let i = 0</span>; <span style="background:#ffc847">i &lt; 3</span>; <span style="background:#ff8fab">i++</span>) {</div>
<div class="jsw-legend">
<div><i style="background:#3fd8b0"></i><span><b>Le départ</b> : exécuté une seule fois, avant le premier tour. On crée un compteur <code>i</code> à 0.</span></div>
<div><i style="background:#ffc847"></i><span><b>La condition</b> : vérifiée <i>avant chaque tour</i>. Si elle est vraie, on fait un tour ; si elle est fausse, la boucle s’arrête.</span></div>
<div><i style="background:#ff8fab"></i><span><b>L’incrément</b> : exécuté <i>après chaque tour</i>. <code>i++</code> veut dire « ajoute 1 à i ».</span></div></div>`;
const PROMISE_IMG = `<div class="jsw-promise" role="img" aria-label="Une promesse commence en attente, puis est tenue avec une valeur ou rompue avec une erreur">
<div class="st" style="background:#ffe9a8"><b class="pt">En attente</b><code>pending</code><br>Le bipeur est dans ta main. La commande est partie, la réponse n’est pas encore là.</div>
<div class="arr">→</div>
<div class="ends"><div class="st" style="background:#c9f3e4"><b class="pt">Tenue</b><code>fulfilled</code><br>Ça bipe : ta commande est prête, tu récupères la <b>valeur</b> (les données).</div>
<div class="st" style="background:#ffd3df"><b class="pt">Rompue</b><code>rejected</code><br>Ça bipe en rouge : problème en cuisine. Tu récupères une <b>erreur</b>.</div></div></div>`;

const API = 'https://api.refuge-biscotte.test';
const CHATS_API = [{ id: 1, nom: 'Biscotte', age: 3 }, { id: 2, nom: 'Minuit', age: 5 }, { id: 3, nom: 'Caramel', age: 1 }];

PB.chapter({
  id: 'js', order: 30, glyph: 'JS', color: '#ffc847',
  title: 'JavaScript',
  subtitle: 'La syntaxe, pas à pas, jusqu’aux interfaces qui réagissent.',
  intro: 'Le cœur du programme : variables, conditions, boucles, fonctions, tableaux, objets, puis le [[DOM]], les [[Événement|événements]] et <code>fetch</code>. À la fin, tu sais lire le code d’un·e dev et écrire tes propres petits scripts d’interface.',
  lessons: [
    /* ======================= 1. Programmer ======================= */
    {
      id: 'js-programmer', title: 'Programmer, c’est quoi ?', minutes: 10,
      summary: 'Des instructions exécutées dans l’ordre, la console pour voir ce qui se passe, et des erreurs qui ne mordent pas.',
      blocks: [
        { t: 'p', html: 'Un programme, c’est une <b>liste d’instructions</b> qu’un ordinateur exécute <b>une par une, de haut en bas</b>. Comme une recette : « ouvrir le sachet », puis « remplir la gamelle », puis « appeler Biscotte ». Si tu inverses deux lignes, le résultat change.' },
        { t: 'p', html: 'L’ordinateur est très rapide mais <b>parfaitement littéral</b> : il fait exactement ce qui est écrit, pas ce que tu voulais dire. Une majuscule en trop, un guillemet oublié, et il s’arrête. Ce n’est pas toi qui es nulle, c’est lui qui est pointilleux.' },
        { t: 'h', text: 'La console : la fenêtre sur ton programme' },
        { t: 'p', html: 'Le JavaScript qui tourne dans une page est invisible. Pour voir ce qu’il fait, on lui demande d’écrire dans la [[console]] avec <code>console.log(…)</code>. C’est l’outil n°1 des devs, du premier jour à la retraite.' },
        { t: 'code', lang: 'js', code: `console.log("Miaou !");      // affiche un texte (entre guillemets)
console.log(2 + 3);           // affiche le résultat d'un calcul : 5
console.log("Total :", 2 + 3); // plusieurs choses, séparées par des virgules` },
        { t: 'p', html: 'Chaque instruction se termine par un point-virgule <code>;</code>, comme un point à la fin d’une phrase. JavaScript le tolère souvent quand on l’oublie, mais la plupart des équipes le mettent. Essaie : modifie le code puis clique sur <b>Exécuter</b> (ou <kbd>Ctrl</kbd> + <kbd>Entrée</kbd>).' },
        { t: 'widget', name: 'js-bac', code: `console.log("Miaou !");\nconsole.log(2 + 3);\nconsole.log("Biscotte a", 3, "ans");` },
        { t: 'tip', html: 'Dans un vrai navigateur, la console est dans les outils de développement : <kbd>F12</kbd> (ou <kbd>Cmd</kbd> + <kbd>Option</kbd> + <kbd>I</kbd> sur Mac), onglet « Console ». Ouvre-la sur n’importe quel site : tu y verras parfois des messages laissés par les devs… et des erreurs.' },
        { t: 'h', text: 'Les commentaires : des notes pour les humains' },
        { t: 'p', html: 'Tout ce qui suit <code>//</code> sur une ligne est ignoré par l’ordinateur. Pour plusieurs lignes, on encadre avec <code>/* … */</code>. Les commentaires expliquent le <i>pourquoi</i> du code, ou désactivent une ligne le temps d’un test.' },
        { t: 'code', lang: 'js', code: `// Le refuge ferme à 18 h : on affiche un rappel
console.log("Fermeture à 18 h");

/* Ligne désactivée pour le moment :
console.log("Promo croquettes !"); */` },
        { t: 'h', text: 'Les erreurs : lis-les, elles sont gentilles' },
        { t: 'p', html: 'Quand JavaScript ne comprend pas, il s’arrête et affiche une <b>erreur</b> en rouge. Elle a toujours la même forme : un <b>type</b>, deux-points, un <b>message</b> (en anglais), et souvent un <b>numéro de ligne</b>. Ici, le site ajoute une traduction en français. Lance ce code cassé :' },
        { t: 'widget', name: 'js-bac', code: `console.log("Ligne 1 : tout va bien");\nconsol.log("Ligne 2 : il manque une lettre");\nconsole.log("Ligne 3 : jamais atteinte");`, caption: 'Observe : la ligne 1 s’affiche, puis tout s’arrête à l’erreur.' },
        { t: 'table', head: ['Type d’erreur', 'Ce que ça veut dire', 'Exemple'], rows: [
          ['<code>SyntaxError</code>', 'La « grammaire » est cassée : guillemet, parenthèse ou accolade oubliée. Le code ne démarre même pas.', '<code>console.log("Miaou);</code>'],
          ['<code>ReferenceError</code><br><small>x is not defined</small>', 'Ce nom n’existe pas : faute de frappe, majuscule, ou variable jamais créée.', '<code>consol.log("Hey");</code>'],
          ['<code>TypeError</code><br><small>x is not a function</small>', 'On utilise une valeur d’une façon impossible, par exemple « appeler » quelque chose qui n’est pas une fonction.', '<code>"Biscotte"();</code>'],
          ['<code>TypeError</code><br><small>Cannot read properties of undefined</small>', 'On cherche une information sur « rien » (une valeur vide).', '<code>chat.nom</code> alors que <code>chat</code> est vide'],
        ], caption: 'Méthode : 1) lis le type, 2) va à la ligne indiquée, 3) corrige une erreur à la fois, 4) relance.' },
        { t: 'dev', html: '<ul><li>« <b>Ça plante</b> » / « <b>ça crashe</b> » : le programme s’arrête sur une erreur.</li><li>« <b>Mets un log</b> » : ajoute un <code>console.log</code> pour voir une valeur.</li><li>« <b>La stack trace</b> » : la liste des lignes par lesquelles le programme est passé avant l’erreur. On la colle dans le ticket de bug.</li><li>« <b>Le debugger</b> » : un outil du navigateur qui met le code en pause ligne par ligne. On le déclenche avec un point d’arrêt (<i>breakpoint</i>) ou le mot-clé <code>debugger;</code>.</li></ul>Quand tu signales un bug : capture d’écran + étapes pour le reproduire + l’erreur de la console. Les devs t’adoreront.' },
        { t: 'quiz', q: 'Que va afficher ce code ?<br><code>console.log("A");</code><br><code>console.log("B")</code><br><code>console.lg("C");</code><br><code>console.log("D");</code>', choices: ['A, B, C, D', 'A, B, puis une erreur', 'Seulement une erreur', 'A, B, D'], answer: 1, explain: 'Le code s’exécute de haut en bas : A et B s’affichent (le point-virgule oublié après B est toléré). À la ligne 3, <code>console.lg</code> n’existe pas : <code>TypeError: console.lg is not a function</code>, et tout s’arrête. D n’est jamais affiché.' },
        { t: 'ex', kind: 'js', title: 'Tes premières lignes', task: 'Affiche dans la console le texte <code>Bonjour Biscotte</code>, puis, sur une autre ligne, le résultat de <code>7 * 6</code> (l’étoile veut dire « multiplié par »). Laisse JavaScript faire le calcul : n’écris pas le résultat toi-même !',
          js: '// Écris tes deux lignes sous ce commentaire\n',
          checks: [
            { label: 'La console affiche « Bonjour Biscotte »', test: '__logs.some(l => /^bonjour,? biscotte ?[!.]?$/i.test(l.trim()))' },
            { label: 'La console affiche le résultat du calcul : 42', test: '__logs.some(l => /(^|[^\\d.])42$/.test(l.trim()))' },
          ],
          hint: 'Le texte va entre guillemets : <code>console.log("…");</code>. Le calcul, lui, s’écrit <b>sans</b> guillemets, sinon c’est juste du texte.',
          solution: { js: '// Écris tes deux lignes sous ce commentaire\nconsole.log("Bonjour Biscotte");\nconsole.log(7 * 6);' } },
        { t: 'ex', kind: 'js', title: 'Répare le code', task: 'Ce code contient <b>deux erreurs</b>. Exécute-le, lis le message rouge, corrige, relance. Recommence jusqu’à ce que « Miaou » et « Ronron » s’affichent.',
          js: '// Deux erreurs se cachent ici.\nconsol.log("Miaou");\nconsole.log("Ronron);\n',
          checks: [
            { label: 'La console affiche « Miaou »', test: '__logs.some(l => /^miaou\\b/i.test(l.trim()))' },
            { label: 'La console affiche « Ronron »', test: '__logs.some(l => /^ronron\\b/i.test(l.trim()))' },
          ],
          hint: 'La première erreur signalée est une <code>SyntaxError</code> : un texte doit être fermé par un guillemet. Ensuite, regarde bien l’orthographe de <code>console</code>.',
          solution: { js: '// Deux erreurs se cachent ici.\nconsole.log("Miaou");\nconsole.log("Ronron");\n' },
          success: 'Tu as remarqué ? La SyntaxError arrive en premier : JavaScript relit tout le code avant de démarrer.' },
        { t: 'ex', kind: 'js', title: 'Dans le bon ordre', task: 'Les étapes du repas s’affichent dans le désordre. Déplace les lignes (couper-coller) pour qu’elles s’affichent dans l’ordre 1, 2, 3. Ajoute aussi un commentaire au-dessus, pour le plaisir.',
          js: 'console.log("3. Appeler Biscotte");\nconsole.log("1. Ouvrir le sachet");\nconsole.log("2. Remplir la gamelle");\n',
          checks: [
            { label: '« 1. Ouvrir le sachet » s’affiche en premier', test: '__logs[0] === "1. Ouvrir le sachet"' },
            { label: 'Les trois étapes s’affichent dans l’ordre 1, 2, 3', test: '__logs.join("|") === "1. Ouvrir le sachet|2. Remplir la gamelle|3. Appeler Biscotte"' },
          ],
          hint: 'Sélectionne une ligne entière, <kbd>Ctrl</kbd> + <kbd>X</kbd>, place le curseur, <kbd>Ctrl</kbd> + <kbd>V</kbd>.',
          solution: { js: '// Le repas de Biscotte, étape par étape\nconsole.log("1. Ouvrir le sachet");\nconsole.log("2. Remplir la gamelle");\nconsole.log("3. Appeler Biscotte");\n' } },
      ],
    },

    /* ======================= 2. Variables ======================= */
    {
      id: 'js-variables', title: 'Les variables : des boîtes étiquetées', minutes: 12,
      summary: 'Ranger des valeurs, les relire, les changer. let, const, et des noms en camelCase.',
      blocks: [
        { t: 'p', html: 'Un programme doit se souvenir de choses : le nom d’un chat, un nombre de croquettes, si une case est cochée. Pour ça, on utilise des [[variable|variables]] : des <b>boîtes</b> avec une <b>étiquette</b> (le nom) et un <b>contenu</b> (la valeur).' },
        { t: 'p', html: 'Avance ligne par ligne et regarde les boîtes se remplir. Puis essaie le deuxième exemple : il contient deux pièges classiques.' },
        { t: 'widget', name: 'js-pasapas', demos: ['bases', 'piege'] },
        { t: 'h', text: 'Déclarer, affecter, réaffecter' },
        { t: 'code', lang: 'js', code: `let croquettes = 10;      // déclarer + affecter une première valeur
croquettes = 7;           // réaffecter (sans let : la boîte existe déjà)
croquettes = croquettes - 2; // lire l'ancienne valeur, calculer, ranger : 5

const nom = "Biscotte";   // constante : impossible de la réaffecter` },
        { t: 'cards', items: [
          { title: 'const', color: '#ffc847', html: 'La boîte est verrouillée après la première valeur. <b>C’est le choix par défaut</b> : la plupart des valeurs ne changent pas, et ça évite les accidents.' },
          { title: 'let', color: '#3fd8b0', html: 'Pour une valeur qui <b>va changer</b> : un compteur, un total, un état (ouvert/fermé). Si tu hésites : <code>const</code>, et passe à <code>let</code> si JavaScript râle.' },
          { title: 'var', color: '#ff8fab', html: 'L’ancienne façon (avant 2015). Elle a des comportements surprenants (portée, « hoisting »). Tu la croiseras dans du vieux code et des vieux tutos : ne l’utilise pas.' },
        ] },
        { t: 'warn', html: 'Le <code>=</code> en JavaScript n’est <b>pas</b> le « égal » des maths. Il veut dire « range la valeur de droite dans la boîte de gauche ». <code>age = age + 1</code> est absurde en maths, mais parfaitement logique ici. Pour <i>comparer</i>, on utilisera <code>===</code> (leçon 4).' },
        { t: 'h', text: 'Bien nommer ses variables' },
        { t: 'p', html: 'Un nom de variable ne contient <b>ni espace ni tiret</b>, ne commence <b>pas par un chiffre</b>, et JavaScript fait la différence entre majuscules et minuscules (<code>nom</code> et <code>Nom</code> sont deux boîtes différentes). Pour coller plusieurs mots, la convention est le [[camelCase]] : on enlève les espaces et on met une majuscule à chaque nouveau mot, comme les bosses d’un chameau.' },
        { t: 'table', head: ['Nom', 'Verdict', 'Pourquoi'], rows: [
          ['<code>nombreDeChats</code>', 'Parfait', 'camelCase, clair, en un coup d’œil on sait ce que c’est.'],
          ['<code>estAdopte</code>', 'Parfait', 'Les booléens (vrai/faux) commencent souvent par <code>est</code>, <code>a</code>, <code>is</code>, <code>has</code>.'],
          ['<code>x</code>, <code>truc</code>, <code>data2</code>', 'Valide mais nul', 'Dans trois semaines, personne ne saura ce que c’est. Toi non plus.'],
          ['<code>nom-du-chat</code>', 'Erreur', 'Le tiret est lu comme un « moins » : <code>nom - du - chat</code>.'],
          ['<code>2chats</code>', 'Erreur', 'Un nom ne peut pas commencer par un chiffre.'],
          ['<code>let</code>, <code>if</code>, <code>function</code>', 'Erreur', 'Mots réservés du langage.'],
        ], caption: 'Les accents sont techniquement autorisés (<code>prénom</code>), mais les équipes les évitent, comme les noms en franglais mélangé. Beaucoup d’entreprises codent tout en anglais : <code>catName</code>, <code>isAdopted</code>.' },
        { t: 'dev', html: '<ul><li>« <b>Déclarer</b> une variable » : la créer avec <code>let</code> ou <code>const</code>.</li><li>« <b>Assigner</b> / <b>affecter</b> » : mettre une valeur dedans avec <code>=</code>.</li><li>« <b>Initialiser</b> » : lui donner sa toute première valeur.</li><li>« <b>C’est en dur</b> » (<i>hardcodé</i>) : une valeur écrite directement dans le code au lieu de venir de données. Ex. : « le nom du chat est en dur dans la maquette ».</li></ul>' },
        { t: 'quiz', q: 'Après ces lignes, que vaut <code>b</code> ?<br><code>let a = 2;</code><br><code>let b = a * 10;</code><br><code>a = 5;</code>', choices: ['20', '50', '2', 'Une erreur'], answer: 0, explain: '<code>b</code> a été calculé une fois, quand <code>a</code> valait 2 : 2 × 10 = 20. Changer <code>a</code> ensuite ne recalcule pas <code>b</code>. Une variable garde un résultat, pas une formule.' },
        { t: 'ex', kind: 'js', title: 'La fiche d’identité', task: 'Crée une <b>constante</b> <code>nom</code> qui contient le texte <code>"Biscotte"</code>, puis une variable <code>age</code> (avec <code>let</code>, elle va vieillir) qui contient le nombre <code>3</code>. Affiche les deux avec <code>console.log</code>.',
          js: '// 1. La constante nom\n\n// 2. La variable age\n\n// 3. Affiche-les\n',
          checks: [
            { label: '<code>nom</code> contient le texte <code>"Biscotte"</code>', test: 'nom === "Biscotte"' },
            { label: '<code>age</code> contient le nombre <code>3</code> (sans guillemets)', test: 'age === 3' },
            { label: 'La console affiche le nom et l’âge', test: '__logs.some(l => l.includes("Biscotte")) && __logs.some(l => /\\b3\\b/.test(l))' },
            { label: '<code>nom</code> est bien une constante (<code>const</code>)', test: '(() => { try { nom = "Autre"; return false; } catch (e) { return true; } })()' },
          ],
          hint: 'Forme : <code>const nom = "…";</code> et <code>let age = …;</code>. Puis <code>console.log(nom, age);</code>.',
          solution: { js: '// 1. La constante nom\nconst nom = "Biscotte";\n// 2. La variable age\nlet age = 3;\n// 3. Affiche-les\nconsole.log(nom, age);\n' } },
        { t: 'ex', kind: 'js', title: 'Le compteur de croquettes', task: 'Exécute ce code : il plante. Lis l’erreur (et sa traduction), puis corrige <b>un seul mot</b> pour que le compteur fonctionne et affiche 12.',
          js: 'const croquettes = 10;\n// Biscotte en mange 3 :\ncroquettes = croquettes - 3;\n// On en rajoute 5 :\ncroquettes = croquettes + 5;\nconsole.log(croquettes);\n',
          checks: [
            { label: 'croquettes vaut 12 à la fin', test: 'croquettes === 12' },
            { label: 'La console affiche 12', test: '__logs.includes("12")' },
          ],
          hint: '« Assignment to constant variable » : une <code>const</code> ne peut pas changer. Quel mot-clé permet de changer la valeur ?',
          solution: { js: 'let croquettes = 10;\n// Biscotte en mange 3 :\ncroquettes = croquettes - 3;\n// On en rajoute 5 :\ncroquettes = croquettes + 5;\nconsole.log(croquettes);\n' } },
        { t: 'ex', kind: 'js', title: 'Des noms en camelCase', task: 'Aucun de ces noms n’est valide. Renomme-les (partout !) en <code>nombreChats</code>, <code>nomDuChat</code> et <code>couleurDuPelage</code>.',
          js: 'let 2chats = 2;\nlet nom-du-chat = "Minuit";\nlet couleur du pelage = "noir";\nconsole.log(nom-du-chat, 2chats, couleur du pelage);\n',
          checks: [
            { label: 'nombreChats vaut 2', test: 'nombreChats === 2' },
            { label: '<code>nomDuChat</code> vaut <code>"Minuit"</code>', test: 'nomDuChat === "Minuit"' },
            { label: '<code>couleurDuPelage</code> vaut <code>"noir"</code>', test: 'couleurDuPelage === "noir"' },
            { label: 'La console affiche « Minuit 2 noir »', test: '__logs.includes("Minuit 2 noir")' },
          ],
          hint: 'N’oublie pas la dernière ligne : elle utilise aussi les trois noms.',
          solution: { js: 'let nombreChats = 2;\nlet nomDuChat = "Minuit";\nlet couleurDuPelage = "noir";\nconsole.log(nomDuChat, nombreChats, couleurDuPelage);\n' } },
      ],
    },

    /* ======================= 3. Types ======================= */
    {
      id: 'js-types', title: 'Les types de valeurs', minutes: 12,
      summary: 'Texte, nombre, vrai/faux, vide : chaque valeur a un type, et les mélanger réserve des surprises.',
      blocks: [
        { t: 'p', html: 'Toutes les valeurs ne sont pas de la même famille. JavaScript en a quelques-unes de base, qu’on appelle des [[type|types]]. Les cinq à connaître :' },
        { t: 'table', head: ['Type', 'Exemples', 'Sert à…'], rows: [
          ['<b>string</b> (chaîne de caractères)', '<code>"Biscotte"</code>, <code>\'miaou\'</code>, <code>"42"</code>', 'Tout texte. Toujours entre guillemets (doubles, simples ou accents graves).'],
          ['<b>number</b> (nombre)', '<code>3</code>, <code>-12</code>, <code>4.5</code>', 'Les calculs. Virgule = point en code : <code>4.5</code>.'],
          ['<b>boolean</b> (booléen)', '<code>true</code>, <code>false</code>', 'Vrai ou faux : adopté ? connecté ? case cochée ?'],
          ['<b>undefined</b>', '<code>undefined</code>', '« Pas encore de valeur » : une boîte créée mais jamais remplie.'],
          ['<b>null</b>', '<code>null</code>', '« Vide, exprès » : on dit clairement qu’il n’y a rien (pas de photo, par exemple).'],
        ], caption: 'Il existe aussi les objets et les tableaux (leçons 8 et 9), qui regroupent plusieurs valeurs.' },
        { t: 'p', html: 'Le mot-clé <code>typeof</code> donne le type d’une valeur :' },
        { t: 'code', lang: 'js', code: `console.log(typeof "Biscotte"); // "string"
console.log(typeof 3);          // "number"
console.log(typeof "3");        // "string" : des guillemets = du texte !
console.log(typeof true);       // "boolean"
let photo;
console.log(photo);             // undefined` },
        { t: 'h', text: 'Assembler du texte' },
        { t: 'p', html: 'Pour fabriquer une phrase avec des variables, il y a deux façons. L’ancienne, la <b>concaténation</b> avec <code>+</code>. La moderne, le [[template literal]] : un texte entre <b>accents graves</b> <code>`…`</code> (backticks), dans lequel on glisse des variables avec <code>${…}</code>.' },
        { t: 'tabs', items: [
          { label: 'Template literal', lang: 'js', code: 'const nom = "Caramel";\nconst age = 2;\nconst phrase = `${nom} a ${age} ans`;\nconsole.log(phrase); // Caramel a 2 ans', note: 'Plus lisible, les espaces sont là où on les voit. C’est ce qu’on écrit aujourd’hui.' },
          { label: 'Concaténation', lang: 'js', code: 'const nom = "Caramel";\nconst age = 2;\nconst phrase = nom + " a " + age + " ans";\nconsole.log(phrase); // Caramel a 2 ans', note: 'Il faut penser aux espaces dans les morceaux de texte. Un oubli et on obtient « Caramel a2ans ».' },
        ] },
        { t: 'tip', html: 'L’accent grave sur un clavier français : <kbd>AltGr</kbd> + <kbd>7</kbd> puis <kbd>Espace</kbd> sur Windows ; sur Mac, la touche <kbd>`</kbd> à gauche de <kbd>Entrée</kbd>, puis <kbd>Espace</kbd>.' },
        { t: 'h', text: 'Le grand mixeur à surprises' },
        { t: 'p', html: 'Que se passe-t-il quand on mélange des types ? JavaScript essaie de « rendre service » en convertissant. Choisis deux valeurs et un opérateur :' },
        { t: 'widget', name: 'js-mixeur', ops: ['+', '-', '*', '/'], presets: [['"5"', '+', '3'], ['"5"', '-', '3'], ['5', '+', '3'], ['"chat"', '*', '3'], ['true', '+', '3'], ['undefined', '+', '3']] },
        { t: 'warn', title: 'Le piège n°1 des formulaires', html: 'Tout ce qu’on lit dans un champ de formulaire est du <b>texte</b>, même si l’utilisatrice a tapé un nombre. <code>"5" + 3</code> donne <code>"53"</code>. Avant de calculer, on convertit : <code>Number("5") + 3</code> donne <code>8</code>.' },
        { t: 'ux', html: 'Tu as déjà vu « Bonjour undefined », « NaN € » ou « null articles » dans une app ? Ce sont des bugs de types : une donnée manquait. En maquette, prévois toujours ce qu’on affiche quand une donnée est <b>absente</b> (nom vide, prix inconnu, pas de photo). Les devs te remercieront de l’avoir anticipé.' },
        { t: 'quiz', q: 'Quel est le type de <code>"false"</code> (avec les guillemets) ?', choices: ['boolean', 'string', 'undefined', 'null'], answer: 1, explain: 'Les guillemets transforment n’importe quoi en texte. <code>"false"</code> est une chaîne de 5 lettres, pas le booléen <code>false</code>.' },
        { t: 'fill', q: 'Que vaut <code>"4" + 4</code> ? (écris le résultat comme JavaScript l’afficherait dans du code)', answer: ['"44"', "'44'", '`44`', '44'], explain: 'Avec du texte, <code>+</code> colle : <code>"4"</code> suivi de <code>"4"</code> donne le texte <code>"44"</code>.' },
        { t: 'ex', kind: 'js', title: 'Le bug du « 53 »', task: 'Le refuge veut le total de croquettes du jour, mais la console affiche 53 au lieu de 8. La valeur du matin vient d’un formulaire : c’est du texte. <b>Sans modifier la ligne 2</b>, corrige le calcul.',
          js: '// La valeur d\'un champ de formulaire est TOUJOURS du texte :\nconst croquettesMatin = "5";\nconst croquettesSoir = 3;\nconst total = croquettesMatin + croquettesSoir;\nconsole.log("Total du jour :", total);\n',
          checks: [
            { label: '<code>croquettesMatin</code> reste le texte <code>"5"</code> (on ne touche pas à la donnée)', test: 'croquettesMatin === "5"' },
            { label: 'total vaut le nombre 8', test: 'total === 8' },
            { label: 'La console affiche « Total du jour : 8 »', test: '__logs.includes("Total du jour : 8")' },
          ],
          hint: '<code>Number(…)</code> transforme un texte en nombre. Où faut-il l’utiliser ?',
          solution: { js: '// La valeur d\'un champ de formulaire est TOUJOURS du texte :\nconst croquettesMatin = "5";\nconst croquettesSoir = 3;\nconst total = Number(croquettesMatin) + croquettesSoir;\nconsole.log("Total du jour :", total);\n' } },
        { t: 'ex', kind: 'js', title: 'Une phrase avec ${}', task: 'La phrase s’affiche « Caramel a 2ans » (espace manquant). Réécris la ligne 3 avec un <b>template literal</b> (accents graves et <code>${…}</code>) pour obtenir exactement <code>Caramel a 2 ans</code>, puis affiche <code>phrase</code>.',
          js: 'const nom = "Caramel";\nconst age = 2;\nconst phrase = nom + " a " + age + "ans";\n',
          checks: [
            { label: 'phrase vaut « Caramel a 2 ans »', test: 'phrase === "Caramel a 2 ans"' },
            { label: 'La console affiche la phrase', test: '__logs.includes("Caramel a 2 ans")' },
          ],
          hint: 'Forme : <code>`${nom} a …`</code>. Tout ce qui est entre les accents graves est du texte, sauf ce qui est dans <code>${ }</code>.',
          solution: { js: 'const nom = "Caramel";\nconst age = 2;\nconst phrase = `${nom} a ${age} ans`;\nconsole.log(phrase);\n' } },
        { t: 'ex', kind: 'js', title: 'Un de chaque', task: 'Crée quatre constantes pour la fiche de Minuit : <code>prenom</code> (le texte <code>"Minuit"</code>), <code>poids</code> (le nombre 4.2), <code>vaccine</code> (vrai) et <code>puce</code> (vide exprès : il n’est pas encore pucé). Puis affiche <code>typeof prenom</code>.',
          js: '// Tes quatre constantes ici\n\n',
          checks: [
            { label: 'prenom est un texte (string)', test: 'typeof prenom === "string" && prenom === "Minuit"' },
            { label: 'poids est le nombre 4.2', test: 'poids === 4.2' },
            { label: 'vaccine est le booléen true', test: 'vaccine === true' },
            { label: 'puce vaut null', test: 'puce === null' },
            { label: 'La console affiche « string »', test: '__logs.some(l => /\\bstring\\b/.test(l))' },
          ],
          hint: 'Un nombre à virgule s’écrit avec un point. <code>true</code> et <code>null</code> s’écrivent sans guillemets.',
          solution: { js: 'const prenom = "Minuit";\nconst poids = 4.2;\nconst vaccine = true;\nconst puce = null;\nconsole.log(typeof prenom);\n' } },
      ],
    },

    /* ======================= 4. Opérateurs ======================= */
    {
      id: 'js-operateurs', title: 'Calculer et comparer', minutes: 11,
      summary: 'Les opérateurs arithmétiques, les comparaisons (=== plutôt que ==) et la logique ET / OU / NON.',
      blocks: [
        { t: 'h', text: 'Les calculs' },
        { t: 'table', head: ['Opérateur', 'Rôle', 'Exemple → résultat'], rows: [
          ['<code>+ - * /</code>', 'Addition, soustraction, multiplication, division', '<code>10 / 4</code> → <code>2.5</code>'],
          ['<code>%</code>', 'Le <b>reste</b> de la division (modulo)', '<code>17 % 5</code> → <code>2</code> (17 = 3 × 5 + <b>2</b>)'],
          ['<code>**</code>', 'Puissance', '<code>2 ** 3</code> → <code>8</code>'],
          ['<code>+=</code> <code>-=</code>', 'Raccourci : modifier une variable', '<code>total += 5</code> = <code>total = total + 5</code>'],
          ['<code>++</code> <code>--</code>', 'Ajouter ou enlever 1', '<code>likes++</code>'],
        ], caption: 'Le modulo sert plus qu’on ne croit : une ligne sur deux en couleur (<code>i % 2 === 0</code>), répartir des éléments en colonnes, savoir s’il reste des croquettes après le partage.' },
        { t: 'h', text: 'Les comparaisons' },
        { t: 'p', html: 'Une comparaison répond toujours par un booléen, <code>true</code> ou <code>false</code>. Les opérateurs : <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code> (supérieur ou égal), <code>&lt;=</code>, <code>===</code> (strictement égal) et <code>!==</code> (strictement différent).' },
        { t: 'cards', items: [
          { title: '=== (triple égal)', color: '#3fd8b0', html: 'Compare la valeur <b>et</b> le type. <code>5 === "5"</code> → <code>false</code>. Prévisible : c’est celui qu’on utilise.' },
          { title: '== (double égal)', color: '#ff8fab', html: 'Convertit les types avant de comparer. <code>5 == "5"</code> → <code>true</code>, <code>0 == ""</code> → <code>true</code>… À éviter : la plupart des équipes l’interdisent.' },
          { title: '= (simple égal)', color: '#ffc847', html: 'Ce n’est pas une comparaison du tout ! C’est l’affectation : « range dans la boîte ».' },
        ] },
        { t: 'h', text: 'La logique : ET, OU, NON' },
        { t: 'table', head: ['Opérateur', 'Se lit', 'Vrai quand…'], rows: [
          ['<code>a && b</code>', 'a <b>ET</b> b', 'les deux sont vrais'],
          ['<code>a || b</code>', 'a <b>OU</b> b', 'au moins un des deux est vrai'],
          ['<code>!a</code>', '<b>NON</b> a', 'a est faux (ça inverse)'],
        ] },
        { t: 'code', lang: 'js', code: `const age = 24;
const aUnJardin = false;
console.log(age >= 18 && aUnJardin);  // false : il manque le jardin
console.log(age >= 18 || aUnJardin);  // true : la majorité suffit
console.log(!aUnJardin);              // true

const pseudo = "";
console.log(pseudo || "Anonyme");     // "Anonyme" : valeur par défaut` },
        { t: 'p', html: 'La dernière ligne utilise une astuce : <code>||</code> renvoie la première valeur « vraie ». Or un texte vide, <code>0</code>, <code>null</code>, <code>undefined</code> et <code>NaN</code> comptent comme « faux » (les devs disent <b>falsy</b>). Teste tout ça dans le mixeur :' },
        { t: 'widget', name: 'js-mixeur', presets: [['5', '===', '"5"'], ['5', '==', '"5"'], ['0', '==', '""'], ['null', '==', 'undefined'], ['""', '||', '"Anonyme"'], ['true', '&&', '"chat"'], ['"chat"', '>', '"Anonyme"']] },
        { t: 'dev', html: '<ul><li>« <b>Strictement égal</b> » : <code>===</code>. Un dev qui relit ton code te demandera de remplacer <code>==</code> par <code>===</code>.</li><li>« <b>Truthy / falsy</b> » : une valeur qui compte comme vraie / fausse dans une condition.</li><li>« <b>Le linter</b> » : un outil (ESLint…) qui relit le code et signale les mauvaises pratiques, comme <code>==</code>.</li></ul>' },
        { t: 'quiz', q: 'Quelles expressions valent <code>true</code> ?', choices: ['<code>3 === "3"</code>', '<code>10 % 2 === 0</code>', '<code>!(4 > 2)</code>', '<code>"" || "chat"</code> est une valeur « vraie »', '<code>true && false</code>'], answer: [1, 3], explain: '<code>10 % 2</code> vaut 0, donc l’égalité est vraie. <code>"" || "chat"</code> donne <code>"chat"</code>, un texte non vide, donc truthy. Les autres : types différents ; <code>!(true)</code> = false ; ET avec un faux = faux.' },
        { t: 'ex', kind: 'js', title: 'Le budget croquettes', task: 'Le refuge a 4 chats qui mangent 60 g chacun par jour. Calcule <code>parSemaine</code> (grammes pour tous les chats sur 7 jours) avec des opérateurs, puis <code>enKilos</code> (divise par 1000).',
          js: 'const nbChats = 4;\nconst grammesParJour = 60; // par chat\n\nconst parSemaine = 0;\nconst enKilos = 0;\nconsole.log(parSemaine, "g, soit", enKilos, "kg");\n',
          checks: [
            { label: 'parSemaine vaut 1680', test: 'parSemaine === 1680' },
            { label: 'enKilos vaut 1.68', test: 'Math.abs(enKilos - 1.68) < 1e-9' },
            { label: 'La console affiche « 1680 g, soit 1.68 kg »', test: '__logs.some(l => l.replace(/\\s+/g, "") === "1680g,soit1.68kg")' },
          ],
          hint: 'Utilise les variables plutôt que les nombres : <code>nbChats * grammesParJour * 7</code>.',
          solution: { js: 'const nbChats = 4;\nconst grammesParJour = 60; // par chat\n\nconst parSemaine = nbChats * grammesParJour * 7;\nconst enKilos = parSemaine / 1000;\nconsole.log(parSemaine, "g, soit", enKilos, "kg");\n' } },
        { t: 'ex', kind: 'js', title: 'Partage équitable', task: '17 friandises pour 5 chats. Combien chacun en reçoit (un nombre entier) et combien en reste-t-il ? Remplace les 0 par des calculs. Outil utile : <code>Math.floor(…)</code> arrondit un nombre à l’entier inférieur (<code>Math.floor(3.7)</code> donne <code>3</code>).',
          js: 'const friandises = 17;\nconst chats = 5;\n\nconst parChat = 0; // nombre entier !\nconst reste = 0;\nconsole.log(parChat, "chacun, il en reste", reste);\n',
          checks: [
            { label: 'parChat vaut 3', test: 'parChat === 3' },
            { label: 'reste vaut 2', test: 'reste === 2' },
          ],
          hint: '<code>friandises / chats</code> donne 3.4 : passe-le dans <code>Math.floor(…)</code>. Pour le reste, pense au modulo <code>%</code>.',
          solution: { js: 'const friandises = 17;\nconst chats = 5;\n\nconst parChat = Math.floor(friandises / chats); // nombre entier !\nconst reste = friandises % chats;\nconsole.log(parChat, "chacun, il en reste", reste);\n' } },
        { t: 'ex', kind: 'js', title: 'Peut-on adopter ?', task: 'Une personne peut adopter si elle a <b>18 ans ou plus</b>, <b>ET</b> un logement, <b>ET</b> n’a <b>PAS</b> déjà cinq chats. Écris l’expression de <code>peutAdopter</code> avec les trois variables (pas juste <code>true</code> !).',
          js: 'const age = 24;\nconst aUnLogement = true;\nconst aDejaCinqChats = false;\n\nconst peutAdopter = false;\nconsole.log("Peut adopter :", peutAdopter);\n',
          checks: [
            { label: 'peutAdopter vaut true', test: 'peutAdopter === true' },
            { label: 'peutAdopter est calculé avec les trois variables et <code>&&</code> (pas écrit à la main)', test: '(() => { const m = __src.match(/peutAdopter\\s*=([^;]*)/); return !!m && ["age", "aUnLogement", "aDejaCinqChats"].every(v => m[1].includes(v)) && m[1].includes("&&"); })()' },
            { label: 'La console affiche « Peut adopter : true »', test: '__logs.includes("Peut adopter : true")' },
          ],
          hint: 'Trois morceaux reliés par <code>&&</code> : <code>age &gt;= 18</code>, <code>aUnLogement</code>, et l’inverse de <code>aDejaCinqChats</code> (avec <code>!</code>).',
          solution: { js: 'const age = 24;\nconst aUnLogement = true;\nconst aDejaCinqChats = false;\n\nconst peutAdopter = age >= 18 && aUnLogement && !aDejaCinqChats;\nconsole.log("Peut adopter :", peutAdopter);\n' },
          success: 'Change <code>age</code> en 16 et relance : tu verras <code>false</code>.' },
      ],
    },

    /* ======================= 5. Conditions ======================= */
    {
      id: 'js-conditions', title: 'Conditions : si… sinon…', minutes: 12,
      summary: 'if, else if, else, le ternaire et switch : faire des choix selon la situation.',
      blocks: [
        { t: 'p', html: 'Une interface passe son temps à décider : afficher « Connexion » ou « Mon compte » ? Le message d’erreur ou de succès ? Pour ça, on utilise une [[condition]] : <code>if</code> (si), <code>else</code> (sinon).' },
        { t: 'code', lang: 'js', code: `if (condition) {
  // exécuté seulement si la condition est vraie
} else {
  // exécuté seulement si elle est fausse
}` },
        { t: 'p', html: 'La condition, entre parenthèses, est une expression qui donne <code>true</code> ou <code>false</code> (une comparaison, le plus souvent). Les <b>accolades</b> <code>{ }</code> délimitent un <b>bloc</b> : un paquet de lignes qui s’exécutent ensemble. Regarde quelles lignes sont sautées :' },
        { t: 'widget', name: 'js-pasapas', demo: 'condition' },
        { t: 'h', text: 'Plusieurs cas : else if' },
        { t: 'p', html: 'On enchaîne autant de <code>else if</code> qu’on veut. JavaScript teste les conditions <b>dans l’ordre</b> et s’arrête à la <b>première vraie</b>. L’ordre compte donc !' },
        { t: 'code', lang: 'js', title: 'Exemple UX : le message sous un champ email', code: `const email = "biscotte.fr";
let message;

if (email === "") {
  message = "Ce champ est obligatoire.";
} else if (!email.includes("@")) {
  message = "Il manque le @ dans l'adresse.";
} else {
  message = "Parfait, merci !";
}
console.log(message); // "Il manque le @ dans l'adresse."` },
        { t: 'p', html: '<code>email.includes("@")</code> pose une question au texte : « contiens-tu un @ ? ». La réponse est <code>true</code> ou <code>false</code>, parfait pour une condition. Le <code>!</code> devant inverse la réponse : « ne contient <b>pas</b> de @ ».' },
        { t: 'ux', html: 'Ce petit <code>if</code> correspond exactement aux <b>états</b> que tu dessines pour un champ : vide, erreur, valide. Quand tu livres une maquette, liste tous les cas (et leurs messages) : c’est littéralement la structure du code que le dev va écrire. Un état oublié en design = une branche <code>else</code> que le dev inventera seul.' },
        { t: 'h', text: 'Le ternaire : un if en une ligne' },
        { t: 'p', html: 'Pour choisir entre <b>deux valeurs</b>, on peut écrire <code>condition ? siVrai : siFaux</code>. On le croise partout dans le code des interfaces, notamment dans React.' },
        { t: 'code', lang: 'js', code: `const connecte = true;
const libelle = connecte ? "Mon compte" : "Se connecter";

const nb = 3;
const texte = \`\${nb} chat\${nb > 1 ? "s" : ""} à adopter\`; // "3 chats à adopter"` },
        { t: 'h', text: 'switch : choisir parmi des valeurs fixes' },
        { t: 'p', html: 'Quand on compare <b>une</b> variable à une liste de valeurs précises, <code>switch</code> est plus lisible qu’une file de <code>else if</code>. N’oublie pas <code>break</code> à la fin de chaque cas, sinon l’exécution « tombe » dans le cas suivant.' },
        { t: 'code', lang: 'js', code: `const statut = "reserve";
switch (statut) {
  case "disponible":
    console.log("Badge vert : À adopter");
    break;
  case "reserve":
    console.log("Badge jaune : Réservé");
    break;
  default:
    console.log("Badge gris : Déjà adopté");
}` },
        { t: 'quiz', q: 'Avec <code>const note = 15;</code>, qu’affiche ce code ?<br><code>if (note &gt;= 10) { console.log("Passable"); }</code><br><code>else if (note &gt;= 14) { console.log("Bien"); }</code><br><code>else { console.log("Raté"); }</code>', choices: ['Passable', 'Bien', 'Passable puis Bien', 'Raté'], answer: 0, explain: 'La première condition vraie gagne : 15 ≥ 10, donc « Passable », et le reste est ignoré. Pour que « Bien » soit possible, il faudrait tester <code>&gt;= 14</code> en premier. L’ordre des conditions compte !' },
        { t: 'ex', kind: 'js', title: 'Gamelle vide ?', task: 'Si <code>croquettes</code> vaut 0, affiche <code>Gamelle vide !</code>. Sinon, affiche <code>Miam</code>. Ensuite, change la valeur en 5 pour vérifier que l’autre branche marche aussi… puis remets 0.',
          js: 'const croquettes = 0;\n\n// Ton if / else ici\n',
          checks: [
            { label: 'La console affiche « Gamelle vide ! »', test: '__logs.some(l => /gamelle vide/i.test(l))' },
            { label: '« Miam » n’est pas affiché en même temps', test: '!__logs.some(l => /miam/i.test(l))' },
          ],
          hint: 'Pour comparer : <code>croquettes === 0</code>. Chaque <code>console.log</code> va dans son bloc <code>{ }</code>.',
          solution: { js: 'const croquettes = 0;\n\nif (croquettes === 0) {\n  console.log("Gamelle vide !");\n} else {\n  console.log("Miam");\n}\n' } },
        { t: 'ex', kind: 'js', title: 'Le message du formulaire', task: 'Ton code est rangé dans une <b>fonction</b> (on verra ça en leçon 7) pour qu’on puisse le tester avec plusieurs adresses. Écris seulement les conditions : si <code>email</code> est vide → <code>"Champ obligatoire"</code> ; sinon, s’il ne contient pas <code>@</code> → <code>"Adresse invalide"</code> ; sinon → <code>"Merci !"</code>.',
          js: 'function messageEmail(email) {\n  let message = "";\n\n  // Tes conditions ici : range le bon texte dans message\n\n  return message;\n}\n\nconsole.log(messageEmail(""));\nconsole.log(messageEmail("biscotte.fr"));\nconsole.log(messageEmail("biscotte@refuge.fr"));\n',
          checks: [
            { label: 'Champ vide → « Champ obligatoire »', test: '/obligatoire/i.test(messageEmail("")) && !/invalide/i.test(messageEmail(""))' },
            { label: 'Sans @ → « Adresse invalide »', test: '/invalide/i.test(messageEmail("biscotte.fr")) && /invalide/i.test(messageEmail("minuit"))' },
            { label: 'Adresse correcte → « Merci ! »', test: '/merci/i.test(messageEmail("biscotte@refuge.fr")) && /merci/i.test(messageEmail("a@b.c"))' },
          ],
          hint: '<code>texte.includes("@")</code> vaut <code>true</code> si le texte contient un @. Pour « ne contient pas », mets un <code>!</code> devant. Et teste le cas vide en premier.',
          solution: { js: 'function messageEmail(email) {\n  let message = "";\n\n  if (email === "") {\n    message = "Champ obligatoire";\n  } else if (!email.includes("@")) {\n    message = "Adresse invalide";\n  } else {\n    message = "Merci !";\n  }\n\n  return message;\n}\n\nconsole.log(messageEmail(""));\nconsole.log(messageEmail("biscotte.fr"));\nconsole.log(messageEmail("biscotte@refuge.fr"));\n' } },
        { t: 'ex', kind: 'js', title: 'Un chat, des chats', task: 'En français, on écrit « 0 chat », « 1 chat », mais « 4 chats » : le pluriel commence à 2. Modifie la ligne <code>const texte = …</code> avec un <b>ternaire</b> pour que <code>libelleChats</code> respecte la règle.',
          js: 'function libelleChats(n) {\n  // condition ? siVrai : siFaux\n  const texte = n + " chats";\n  return texte;\n}\n\nconsole.log(libelleChats(0));\nconsole.log(libelleChats(1));\nconsole.log(libelleChats(4));\n',
          checks: [
            { label: 'libelleChats(1) donne « 1 chat »', test: 'libelleChats(1) === "1 chat"' },
            { label: 'libelleChats(0) donne « 0 chat »', test: 'libelleChats(0) === "0 chat"' },
            { label: 'libelleChats(4) et (12) prennent un s', test: 'libelleChats(4) === "4 chats" && libelleChats(12) === "12 chats"' },
          ],
          hint: 'La question à poser : <code>n &gt;= 2</code> ? Si oui, <code>n + " chats"</code>, sinon…',
          solution: { js: 'function libelleChats(n) {\n  // condition ? siVrai : siFaux\n  const texte = n >= 2 ? n + " chats" : n + " chat";\n  return texte;\n}\n\nconsole.log(libelleChats(0));\nconsole.log(libelleChats(1));\nconsole.log(libelleChats(4));\n' },
          success: 'Ce genre de détail, c’est de l’UX writing codé en dur. En vrai projet multilingue, on utilise <code>Intl.PluralRules</code> ou une bibliothèque de traduction.' },
      ],
    },

    /* ======================= 6. Boucles ======================= */
    {
      id: 'js-boucles', title: 'Les boucles : répéter sans se répéter', minutes: 12,
      summary: 'for, while et for…of pour traiter des listes entières, et comment éviter la boucle infinie.',
      blocks: [
        { t: 'p', html: 'Afficher 3 chats, on peut écrire 3 lignes. Afficher les 240 chats du refuge, non. Une [[boucle]] répète un bloc de code tant qu’une condition est vraie.' },
        { t: 'h', text: 'La boucle for, pièce par pièce' },
        { t: 'html', html: LOOP_ANATOMY },
        { t: 'code', lang: 'js', code: `for (let i = 0; i < 3; i++) {
  console.log("Tour numéro", i);
}
// Tour numéro 0
// Tour numéro 1
// Tour numéro 2` },
        { t: 'p', html: 'Le compteur commence à 0 par habitude (tu verras pourquoi avec les tableaux). Suis l’exécution d’une boucle qui additionne 1 + 2 + 3 :' },
        { t: 'widget', name: 'js-pasapas', demo: 'boucle' },
        { t: 'h', text: 'while : tant que…' },
        { t: 'p', html: '<code>while</code> répète tant que la condition est vraie, sans compteur intégré. Pratique quand on ne sait pas d’avance combien de tours il faudra.' },
        { t: 'code', lang: 'js', code: `let pelote = 10; // mètres de laine
while (pelote > 0) {
  pelote = pelote - 3; // Biscotte déroule 3 m à chaque coup de patte
}
console.log(pelote); // -2 : 4 coups de patte` },
        { t: 'h', text: 'for…of : pour chaque élément d’une liste' },
        { t: 'p', html: 'La boucle la plus utilisée au quotidien. Elle parcourt une liste (un [[tableau]], leçon 8) sans compteur à gérer : à chaque tour, la variable contient l’élément suivant.' },
        { t: 'code', lang: 'js', code: `const noms = ["Biscotte", "Minuit", "Caramel"];
for (const nom of noms) {
  console.log(\`Bonne nuit \${nom}\`);
}` },
        { t: 'h', text: 'La boucle infinie' },
        { t: 'p', html: 'Si la condition ne devient jamais fausse, la boucle ne s’arrête jamais et la page se fige. Sur ce site, le code est coupé au bout de 3 secondes. Dans un vrai navigateur, l’onglet finit par afficher « Cette page ne répond pas ». Essaie (pas de panique) :' },
        { t: 'widget', name: 'js-bac', code: `let i = 0;\nlet total = 0;\nwhile (i < 5) {\n  total = total + 10;\n  // oups : on a oublié i++ !\n}\nconsole.log(total);`, caption: 'Ajoute i++; dans la boucle pour la réparer.' },
        { t: 'dev', html: '<ul><li>« <b>Itérer</b> sur un tableau » / « <b>boucler</b> dessus » : le parcourir élément par élément.</li><li>« <b>Une itération</b> » : un tour de boucle.</li><li>« <b>Off-by-one</b> » : l’erreur d’un tour en trop ou en moins (<code>&lt;</code> au lieu de <code>&lt;=</code>). Très fréquente.</li><li>« <b>Ça freeze</b> » : souvent une boucle infinie ou un traitement trop long.</li></ul>' },
        { t: 'quiz', q: 'Combien de fois « Miaou » s’affiche-t-il ?<br><code>for (let i = 1; i &lt; 4; i++) { console.log("Miaou"); }</code>', choices: ['3 fois', '4 fois', '5 fois', 'À l’infini'], answer: 0, explain: '<code>i</code> prend les valeurs 1, 2, 3. Quand <code>i</code> vaut 4, <code>4 &lt; 4</code> est faux : stop. Donc 3 tours.' },
        { t: 'ex', kind: 'js', title: 'L’appel des chats', task: 'Avec une boucle <code>for</code>, affiche <code>Chat 1</code>, <code>Chat 2</code>… jusqu’à <code>Chat 5</code> (une ligne chacun).',
          js: '// Ta boucle for ici\n',
          checks: [
            { label: 'Commence par « Chat 1 »', test: '__logs[0] === "Chat 1"' },
            { label: 'Affiche exactement Chat 1 à Chat 5, dans l’ordre', test: '__logs.join("|") === "Chat 1|Chat 2|Chat 3|Chat 4|Chat 5"' },
          ],
          hint: 'Fais démarrer <code>i</code> à 1 et continue tant que <code>i &lt;= 5</code>. Dans la boucle : <code>console.log("Chat", i)</code> ou un template literal.',
          solution: { js: 'for (let i = 1; i <= 5; i++) {\n  console.log(`Chat ${i}`);\n}\n' } },
        { t: 'ex', kind: 'js', title: 'Le total des rations', task: 'Avec une boucle <code>for…of</code>, ajoute chaque ration au <code>total</code>.',
          js: 'const rations = [40, 35, 50, 45]; // grammes, une par chat\nlet total = 0;\n\n// Ta boucle for…of ici\n\nconsole.log("Total :", total, "g");\n',
          checks: [
            { label: 'total vaut 170', test: 'total === 170' },
            { label: 'La console affiche « Total : 170 g »', test: '__logs.includes("Total : 170 g")' },
          ],
          hint: '<code>for (const ration of rations) { … }</code>, et dedans : <code>total = total + ration;</code> (ou <code>total += ration;</code>).',
          solution: { js: 'const rations = [40, 35, 50, 45]; // grammes, une par chat\nlet total = 0;\n\nfor (const ration of rations) {\n  total += ration;\n}\n\nconsole.log("Total :", total, "g");\n' } },
        { t: 'ex', kind: 'js', title: 'Compte à rebours', task: 'Avec une boucle <code>while</code>, affiche 3, puis 2, puis 1. La ligne « Croquettes ! » est déjà là, après la boucle.',
          js: 'let secondes = 3;\n\n// Tant que secondes est plus grand que 0 :\n// affiche secondes, puis enlève 1\n\nconsole.log("Croquettes !");\n',
          checks: [
            { label: 'La console affiche 3, 2, 1 puis « Croquettes ! »', test: '__logs.join("|") === "3|2|1|Croquettes !"' },
            { label: 'secondes vaut 0 à la fin', test: 'secondes === 0' },
          ],
          hint: '<code>while (secondes &gt; 0) { … }</code>. N’oublie pas <code>secondes--</code>, sinon… boucle infinie !',
          solution: { js: 'let secondes = 3;\n\nwhile (secondes > 0) {\n  console.log(secondes);\n  secondes--;\n}\n\nconsole.log("Croquettes !");\n' } },
        { t: 'ex', kind: 'js', title: 'Répare la boucle infinie', task: 'Biscotte déroule 2 mètres de pelote par tour, pendant 4 tours. Mais ce code tourne à l’infini (le site le coupe au bout de 3 secondes). Trouve ce qui manque.',
          js: 'let tours = 0;\nlet metres = 0;\nwhile (tours < 4) {\n  metres = metres + 2;\n}\nconsole.log(metres, "mètres déroulés");\n',
          checks: [
            { label: 'metres vaut 8', test: 'metres === 8' },
            { label: 'tours vaut 4 à la fin', test: 'tours === 4' },
            { label: 'La console affiche « 8 mètres déroulés »', test: '__logs.includes("8 mètres déroulés")' },
          ],
          hint: 'La condition dépend de <code>tours</code>. Est-ce que <code>tours</code> change un jour dans la boucle ?',
          solution: { js: 'let tours = 0;\nlet metres = 0;\nwhile (tours < 4) {\n  metres = metres + 2;\n  tours++;\n}\nconsole.log(metres, "mètres déroulés");\n' } },
      ],
    },

    /* ======================= 7. Fonctions ======================= */
    {
      id: 'js-fonctions', title: 'Les fonctions : des recettes réutilisables', minutes: 14,
      summary: 'Déclarer une fonction, lui passer des paramètres, récupérer un résultat avec return. Et la version fléchée.',
      blocks: [
        { t: 'p', html: 'Une [[fonction]], c’est une <b>recette</b> qu’on écrit une fois et qu’on utilise autant qu’on veut. Elle a un <b>nom</b>, des <b>ingrédients</b> (les [[paramètre|paramètres]]) et elle produit un <b>plat</b> (la valeur de retour, avec [[return]]).' },
        { t: 'code', lang: 'js', code: `// 1. On écrit la recette (rien ne se passe encore)
function saluer(nom) {
  return "Bonjour " + nom + " !";
}

// 2. On l'utilise : on dit qu'on « appelle » la fonction
const message = saluer("Biscotte");   // "Bonjour Biscotte !"
console.log(saluer("Minuit"));        // Bonjour Minuit !` },
        { t: 'steps', items: [
          { title: 'function saluer(nom)', html: 'On déclare une fonction nommée <code>saluer</code> qui attend un ingrédient. <code>nom</code> est un <b>paramètre</b> : une boîte vide qui sera remplie à chaque appel.' },
          { title: 'saluer("Biscotte")', html: 'On <b>appelle</b> la fonction avec des parenthèses. <code>"Biscotte"</code> est l’<b>argument</b> : la valeur concrète qu’on donne. Ici, <code>nom</code> vaut <code>"Biscotte"</code>.' },
          { title: 'return', html: 'La fonction <b>renvoie</b> un résultat et s’arrête. L’appel <code>saluer("Biscotte")</code> est remplacé par ce résultat, qu’on peut ranger ou afficher.' },
        ] },
        { t: 'widget', name: 'js-pasapas', demo: 'fonction' },
        { t: 'warn', title: 'return ≠ console.log', html: '<code>console.log</code> <b>montre</b> une valeur à un humain, dans la console. <code>return</code> <b>donne</b> une valeur au programme, pour qu’il continue à s’en servir. Une fonction sans <code>return</code> renvoie <code>undefined</code>. C’est la confusion la plus courante du début, l’exercice 2 est là pour ça.' },
        { t: 'h', text: 'Plusieurs paramètres' },
        { t: 'code', lang: 'js', code: `function prixTotal(prix, quantite) {
  return prix * quantite;
}
console.log(prixTotal(12, 3)); // 36 : l'ordre des arguments compte !

// Une valeur par défaut, si l'argument est oublié :
function bienvenue(nom = "inconnu·e") {
  return \`Bienvenue, \${nom} !\`;
}
console.log(bienvenue()); // Bienvenue, inconnu·e !` },
        { t: 'h', text: 'Les fonctions fléchées' },
        { t: 'p', html: 'Depuis 2015, on écrit souvent les fonctions de façon plus courte, avec une flèche <code>=&gt;</code>. On les range dans une <code>const</code>. Tu les verras partout dans le code moderne (React, tableaux, événements).' },
        { t: 'tabs', items: [
          { label: 'Classique', lang: 'js', code: 'function doubler(n) {\n  return n * 2;\n}' },
          { label: 'Fléchée', lang: 'js', code: 'const doubler = (n) => {\n  return n * 2;\n};', note: 'Le mot <code>function</code> disparaît, la flèche apparaît après les paramètres.' },
          { label: 'Fléchée courte', lang: 'js', code: 'const doubler = n => n * 2;', note: 'Un seul paramètre : parenthèses facultatives. Une seule expression : pas d’accolades, et le <code>return</code> est implicite.' },
        ] },
        { t: 'h', text: 'La portée : ce qui se passe dans la fonction reste dans la fonction' },
        { t: 'p', html: 'Une variable créée <b>dans</b> une fonction (ou dans n’importe quel bloc <code>{ }</code>) n’existe que là-dedans. C’est la [[portée]] (<i>scope</i>). Elle protège : deux fonctions peuvent avoir chacune leur variable <code>total</code> sans se marcher dessus.' },
        { t: 'code', lang: 'js', code: `function preparer() {
  const gamelle = "pleine";
  console.log(gamelle);   // "pleine"
}
preparer();
console.log(gamelle);     // ReferenceError: gamelle is not defined` },
        { t: 'dev', html: '<ul><li>« <b>Appeler</b> une fonction » : l’exécuter, avec des parenthèses <code>()</code>.</li><li>« <b>Passer</b> un paramètre / un argument » : lui donner une valeur.</li><li>« <b>Ça retourne</b> quoi ? » : quelle valeur la fonction renvoie.</li><li>« <b>Un callback</b> » : une fonction qu’on donne à une autre fonction, pour qu’elle l’appelle plus tard (au clic, à l’arrivée des données…). Tu en écriras dès la leçon suivante.</li><li>« <b>undefined is not a function</b> » : on a mis des parenthèses après quelque chose qui n’est pas une fonction (souvent une faute dans le nom d’une méthode).</li></ul>' },
        { t: 'quiz', q: 'Que vaut <code>resultat</code> ?<br><code>function ajouter(a, b) { console.log(a + b); }</code><br><code>const resultat = ajouter(2, 3);</code>', choices: ['<code>5</code>', '<code>"5"</code>', '<code>undefined</code>', 'Une erreur'], answer: 2, explain: 'La fonction <b>affiche</b> 5, mais ne le <b>renvoie</b> pas (pas de <code>return</code>). Toute fonction sans <code>return</code> renvoie <code>undefined</code>.' },
        { t: 'ex', kind: 'js', title: 'Ta première fonction', task: 'Crée une fonction <code>saluer</code> qui reçoit un nom et <b>renvoie</b> (<code>return</code>) le texte <code>Bonjour</code> + le nom + <code> !</code>. La ligne qui l’appelle est déjà écrite.',
          js: '// Ta fonction saluer ici\n\n\nconsole.log(saluer("Minuit"));\n',
          checks: [
            { label: 'saluer est une fonction', test: 'typeof saluer === "function"' },
            { label: '<code>saluer("Minuit")</code> renvoie « Bonjour Minuit ! »', test: '/^Bonjour,? Minuit ?!$/.test(saluer("Minuit"))' },
            { label: 'Ça marche avec n’importe quel nom', test: '/^Bonjour,? Caramel ?!$/.test(saluer("Caramel"))' },
          ],
          hint: '<code>function saluer(nom) { return …; }</code>. Utilise le paramètre <code>nom</code>, pas le texte <code>"Minuit"</code>.',
          solution: { js: 'function saluer(nom) {\n  return `Bonjour ${nom} !`;\n}\n\nconsole.log(saluer("Minuit"));\n' } },
        { t: 'ex', kind: 'js', title: 'return, pas console.log', task: 'Le refuge calcule le total de deux adoptions, mais obtient <code>NaN</code>. Exécute, observe, puis corrige la fonction pour qu’elle <b>renvoie</b> le prix au lieu de l’afficher.',
          js: 'function prixAdoption(age) {\n  if (age < 2) {\n    console.log(150);\n  } else {\n    console.log(90);\n  }\n}\n\nconst total = prixAdoption(1) + prixAdoption(10);\nconsole.log("Total :", total, "€");\n',
          checks: [
            { label: 'prixAdoption(1) renvoie 150', test: 'prixAdoption(1) === 150' },
            { label: 'prixAdoption(10) renvoie 90', test: 'prixAdoption(10) === 90' },
            { label: 'total vaut 240', test: 'total === 240' },
          ],
          hint: 'Sans <code>return</code>, chaque appel vaut <code>undefined</code>, et <code>undefined + undefined</code> donne <code>NaN</code>.',
          solution: { js: 'function prixAdoption(age) {\n  if (age < 2) {\n    return 150;\n  } else {\n    return 90;\n  }\n}\n\nconst total = prixAdoption(1) + prixAdoption(10);\nconsole.log("Total :", total, "€");\n' } },
        { t: 'ex', kind: 'js', title: 'Ration du refuge', task: 'Règle du refuge : <b>15 g par kilo + 20 g</b>, et <b>10 g de plus</b> si le chat est très actif. Complète la fonction <code>ration(poids, actif)</code>.',
          js: 'function ration(poids, actif) {\n  \n}\n\nconsole.log(ration(4, false)); // attendu : 80\nconsole.log(ration(4, true));  // attendu : 90\n',
          checks: [
            { label: 'ration(4, false) renvoie 80', test: 'ration(4, false) === 80' },
            { label: 'ration(4, true) renvoie 90', test: 'ration(4, true) === 90' },
            { label: 'Marche pour d’autres chats (6 kg calme, 2 kg actif)', test: 'ration(6, false) === 110 && ration(2, true) === 60' },
          ],
          hint: 'Calcule d’abord <code>let grammes = poids * 15 + 20;</code>, puis <code>if (actif) { … }</code>, et enfin <code>return grammes;</code>.',
          solution: { js: 'function ration(poids, actif) {\n  let grammes = poids * 15 + 20;\n  if (actif) {\n    grammes += 10;\n  }\n  return grammes;\n}\n\nconsole.log(ration(4, false)); // attendu : 80\nconsole.log(ration(4, true));  // attendu : 90\n' } },
        { t: 'ex', kind: 'js', title: 'En version fléchée', task: 'Réécris <code>enMois</code> en <b>fonction fléchée</b> rangée dans une <code>const</code>, si possible en version courte (une ligne).',
          js: 'function enMois(ans) {\n  return ans * 12;\n}\n\nconsole.log(enMois(3)); // 36\n',
          checks: [
            { label: 'enMois(3) renvoie toujours 36', test: 'enMois(3) === 36 && enMois(0.5) === 6' },
            { label: 'enMois est une fonction fléchée', test: 'typeof enMois === "function" && !Object.prototype.hasOwnProperty.call(enMois, "prototype")' },
            { label: 'Elle est rangée dans une const', test: '(() => { try { enMois = 0; return false; } catch (e) { return true; } })()' },
          ],
          hint: 'Forme : <code>const enMois = ans =&gt; …;</code>',
          solution: { js: 'const enMois = ans => ans * 12;\n\nconsole.log(enMois(3)); // 36\n' } },
      ],
    },

    /* ======================= 8. Tableaux ======================= */
    {
      id: 'js-tableaux', title: 'Les tableaux : des listes de chats', minutes: 14,
      summary: 'Ranger plusieurs valeurs dans l’ordre, y accéder par index, et les transformer avec map, filter, find et forEach.',
      blocks: [
        { t: 'p', html: 'Un [[tableau]] (<i>array</i>) est une liste ordonnée de valeurs, entre crochets, séparées par des virgules. Chaque élément a une position, son <b>index</b>, qui commence à <b>0</b>.' },
        { t: 'code', lang: 'js', code: `const chats = ["Biscotte", "Minuit", "Caramel"];
console.log(chats[0]);        // "Biscotte" : le premier est à l'index 0 !
console.log(chats[2]);        // "Caramel"
console.log(chats.length);    // 3 : le nombre d'éléments
console.log(chats[3]);        // undefined : il n'y a rien à l'index 3

chats.push("Pistache");       // ajoute à la fin → 4 éléments
chats.pop();                  // retire le dernier → 3 éléments
console.log(chats.includes("Minuit")); // true
console.log(chats.indexOf("Caramel")); // 2` },
        { t: 'tip', html: 'Un tableau déclaré avec <code>const</code> peut quand même changer de contenu (<code>push</code>, <code>pop</code>…) : c’est la <b>boîte</b> qui est verrouillée, pas ce qu’il y a dedans. On ne peut juste pas mettre un autre tableau à la place.' },
        { t: 'h', text: 'Les méthodes modernes' },
        { t: 'p', html: 'Au lieu d’écrire des boucles à la main, on utilise des [[méthode|méthodes]] de tableau qui prennent une petite fonction fléchée en paramètre : un [[callback]]. La méthode l’appelle pour <b>chaque</b> élément. Essaie-les sur les pensionnaires du refuge (des objets, qu’on détaille à la leçon suivante) :' },
        { t: 'widget', name: 'js-tableau' },
        { t: 'table', head: ['Méthode', 'Renvoie', 'Question qu’elle pose'], rows: [
          ['<code>map(x =&gt; …)</code>', 'Un nouveau tableau, même longueur', '« Transforme chaque élément en… »'],
          ['<code>filter(x =&gt; …)</code>', 'Un nouveau tableau, souvent plus court', '« Garde seulement ceux qui… »'],
          ['<code>find(x =&gt; …)</code>', 'Un seul élément (ou <code>undefined</code>)', '« Trouve le premier qui… »'],
          ['<code>forEach(x =&gt; …)</code>', 'Rien (<code>undefined</code>)', '« Pour chacun, fais… »'],
          ['<code>includes(valeur)</code>', '<code>true</code> / <code>false</code>', '« Est-ce que la liste contient… ? »'],
        ], caption: '<code>map</code>, <code>filter</code> et <code>find</code> ne modifient pas le tableau d’origine. <code>push</code> et <code>pop</code>, si.' },
        { t: 'p', html: 'Dans les exemples ci-dessous, les textes ont aussi leurs petits outils : <code>nom.length</code> donne le nombre de lettres, <code>nom.toUpperCase()</code> le met en MAJUSCULES (<code>toLowerCase()</code> en minuscules), <code>nom.startsWith("C")</code> répond <code>true</code> s’il commence par C, et <code>nom.includes("mi")</code> s’il contient « mi ».' },
        { t: 'code', lang: 'js', code: `const noms = ["Biscotte", "Minuit", "Caramel"];

const enMajuscules = noms.map(nom => nom.toUpperCase());
// ["BISCOTTE", "MINUIT", "CARAMEL"]

const courts = noms.filter(nom => nom.length <= 6);
// ["Minuit"]

const avecC = noms.find(nom => nom.startsWith("C"));
// "Caramel"

noms.forEach((nom, index) => console.log(index, nom)); // 2 paramètres : parenthèses obligatoires
// 0 Biscotte / 1 Minuit / 2 Caramel` },
        { t: 'ux', html: 'Une liste qu’on filtre, trie ou transforme, c’est l’essentiel des interfaces : résultats de recherche, filtres de catalogue, onglets « Tous / Disponibles / Adoptés ». Derrière chaque filtre que tu dessines, il y a un <code>filter</code>. Pense aussi à l’<b>état vide</b> : que voit-on quand le filtre renvoie <code>[]</code> ?' },
        { t: 'dev', html: '<ul><li>« <b>Un array</b> » : un tableau.</li><li>« <b>Mapper</b> les données » : les transformer avec <code>map</code>, par exemple des objets chats en cartes d’interface.</li><li>« <b>L’index</b> » : la position (à partir de 0). « <b>Out of bounds</b> » : un index qui n’existe pas.</li><li>« <b>Muter</b> un tableau » : le modifier sur place (<code>push</code>, <code>pop</code>…). Beaucoup d’équipes préfèrent créer un nouveau tableau.</li></ul>' },
        { t: 'quiz', q: 'Avec <code>const c = ["A", "B", "C", "D"];</code> comment obtenir <code>"D"</code> ?', choices: ['<code>c[4]</code>', '<code>c[3]</code>', '<code>c[c.length - 1]</code>', '<code>c.length</code>'], answer: [1, 2], explain: 'Le dernier index vaut <code>length - 1</code>, ici 3. <code>c[4]</code> donne <code>undefined</code> et <code>c.length</code> donne 4.' },
        { t: 'ex', kind: 'js', title: 'La liste du refuge', task: 'Ajoute <code>"Pistache"</code> à la fin du tableau, puis affiche le nombre de chats et le <b>premier</b> chat de la liste.',
          js: 'const chats = ["Biscotte", "Minuit", "Caramel"];\n\n// 1. Ajoute "Pistache" à la fin\n\n// 2. Affiche le nombre de chats\n\n// 3. Affiche le premier chat\n',
          checks: [
            { label: 'Le tableau contient 4 chats, Pistache en dernier', test: 'chats.length === 4 && chats[3] === "Pistache"' },
            { label: 'La console affiche 4', test: '__logs.some(l => /\\b4\\b/.test(l))' },
            { label: 'La console affiche « Biscotte »', test: '__logs.some(l => l.includes("Biscotte") && !l.includes("Minuit"))' },
          ],
          hint: '<code>chats.push(…)</code>, <code>chats.length</code>, et le premier est à l’index… 0.',
          solution: { js: 'const chats = ["Biscotte", "Minuit", "Caramel"];\n\n// 1. Ajoute "Pistache" à la fin\nchats.push("Pistache");\n// 2. Affiche le nombre de chats\nconsole.log(chats.length);\n// 3. Affiche le premier chat\nconsole.log(chats[0]);\n' } },
        { t: 'ex', kind: 'js', title: 'includes et map', task: 'Remplace les valeurs de départ : <code>estAuRefuge</code> doit dire si <code>"Caramel"</code> est dans la liste (avec <code>includes</code>), et <code>majuscules</code> doit être un <b>nouveau</b> tableau des noms en majuscules (avec <code>map</code> et <code>toUpperCase()</code>).',
          js: 'const noms = ["Biscotte", "Minuit", "Caramel", "Moustache", "Mimi"];\n\nconst estAuRefuge = false;\nconst majuscules = [];\n\nconsole.log(estAuRefuge, majuscules);\n',
          checks: [
            { label: 'estAuRefuge vaut true (calculé avec includes)', test: 'estAuRefuge === true' },
            { label: 'majuscules contient les 5 noms en majuscules', test: 'Array.isArray(majuscules) && majuscules.join() === "BISCOTTE,MINUIT,CARAMEL,MOUSTACHE,MIMI"' },
            { label: 'noms n’a pas été modifié', test: 'noms.join() === "Biscotte,Minuit,Caramel,Moustache,Mimi"' },
          ],
          hint: '<code>noms.includes("Caramel")</code> et <code>noms.map(nom =&gt; nom.toUpperCase())</code>.',
          solution: { js: 'const noms = ["Biscotte", "Minuit", "Caramel", "Moustache", "Mimi"];\n\nconst estAuRefuge = noms.includes("Caramel");\nconst majuscules = noms.map(nom => nom.toUpperCase());\n\nconsole.log(estAuRefuge, majuscules);\n' } },
        { t: 'ex', kind: 'js', title: 'filter et find', task: 'Crée <code>enM</code> : les noms qui commencent par « M » (avec <code>filter</code> et <code>startsWith</code>). Puis <code>long</code> : le <b>premier</b> nom de plus de 8 lettres (avec <code>find</code> et <code>length</code>). Affiche les deux.',
          js: 'const noms = ["Biscotte", "Minuit", "Caramel", "Moustache", "Mimi"];\n\n// enM, puis long\n\n',
          checks: [
            { label: '<code>enM</code> vaut <code>["Minuit", "Moustache", "Mimi"]</code>', test: 'Array.isArray(enM) && enM.join() === "Minuit,Moustache,Mimi"' },
            { label: '<code>long</code> vaut <code>"Moustache"</code> (un texte, pas un tableau)', test: 'long === "Moustache"' },
            { label: 'Les deux sont affichés dans la console', test: '__logs.join(" ").includes("Mimi") && (__logs.join(" ").match(/Moustache/g) || []).length >= 2' },
          ],
          hint: '<code>nom.startsWith("M")</code> vaut true ou false. « Plus de 8 lettres » : <code>nom.length &gt; 8</code>. Biscotte en a 8 pile.',
          solution: { js: 'const noms = ["Biscotte", "Minuit", "Caramel", "Moustache", "Mimi"];\n\nconst enM = noms.filter(nom => nom.startsWith("M"));\nconst long = noms.find(nom => nom.length > 8);\nconsole.log(enM);\nconsole.log(long);\n' } },
      ],
    },

    /* ======================= 9. Objets ======================= */
    {
      id: 'js-objets', title: 'Les objets : une fiche par chat', minutes: 13,
      summary: 'Regrouper les informations d’une même chose, lire avec le point, combiner avec des tableaux, et passer au JSON.',
      blocks: [
        { t: 'p', html: 'Un chat, ce n’est pas une seule valeur : un nom, un âge, une couleur, adopté ou pas. Plutôt que quatre variables séparées, on les range dans un [[objet]] : une fiche avec des <b>propriétés</b> (une clé et une valeur).' },
        { t: 'code', lang: 'js', code: `const chat = {
  nom: "Biscotte",      // clé: valeur,
  age: 3,
  couleur: "roux",
  adopte: false,
  traits: ["joueuse", "bavarde"],
};

console.log(chat.nom);         // "Biscotte" : la notation point
console.log(chat["couleur"]);  // "roux" : la notation crochets (rare)
chat.age = 4;                  // modifier une propriété
chat.puce = "250269812345678"; // en ajouter une
console.log(chat.poids);       // undefined : elle n'existe pas` },
        { t: 'p', html: 'Une propriété peut contenir n’importe quoi : texte, nombre, tableau, autre objet… et même une fonction. Une fonction rangée dans un objet s’appelle une [[méthode]] : <code>console.log</code>, c’est la méthode <code>log</code> de l’objet <code>console</code> !' },
        { t: 'h', text: 'Des tableaux d’objets' },
        { t: 'p', html: 'C’est LA structure des données d’une interface : une liste de fiches. Les méthodes de la leçon précédente prennent tout leur sens :' },
        { t: 'code', lang: 'js', code: `const chats = [
  { nom: "Biscotte", age: 3, adopte: false },
  { nom: "Minuit", age: 5, adopte: true },
  { nom: "Caramel", age: 1, adopte: false },
];

const dispos = chats.filter(chat => !chat.adopte);   // 2 objets
const noms = dispos.map(chat => chat.nom);           // ["Biscotte", "Caramel"]
const minuit = chats.find(chat => chat.nom === "Minuit");
console.log(minuit.age);                             // 5` },
        { t: 'h', text: 'JSON : les objets qui voyagent' },
        { t: 'p', html: 'Quand le serveur envoie des données au navigateur (via une [[API]]), il ne peut pas envoyer un objet JavaScript : il envoie du <b>texte</b>. Le format presque universel est le [[JSON]] (<i>JavaScript Object Notation</i>). Il ressemble à un objet JS, avec des règles plus strictes : clés <b>entre guillemets doubles</b>, pas de virgule finale, pas de fonctions, pas de commentaires.' },
        { t: 'code', lang: 'js', code: `const texte = '{"nom":"Minuit","age":5}';  // du JSON = du texte
const objet = JSON.parse(texte);           // texte → objet
console.log(objet.nom);                    // "Minuit"

const envoi = JSON.stringify({ nom: "Caramel", age: 1 }); // objet → texte
console.log(envoi);                        // {"nom":"Caramel","age":1}` },
        { t: 'p', html: 'Modifie le JSON ci-dessous, ou choisis un cas : la fiche est générée à partir des données, comme dans une vraie app. Regarde ce qui se passe avec des données « imparfaites ».' },
        { t: 'widget', name: 'js-fiche' },
        { t: 'ux', html: 'Quand tu conçois une carte, demande au dev : « <b>À quoi ressemble l’objet ?</b> Quels champs sont obligatoires, lesquels peuvent manquer ? Quelle longueur maximale ? » Avec un exemple de JSON réel, tu dessines des cartes qui résistent aux vraies données (noms à rallonge, photo absente, liste vide) au lieu d’une maquette parfaite qui casse en production.' },
        { t: 'dev', html: '<ul><li>« <b>Une propriété</b> », « <b>une clé</b> », « <b>un champ</b> » : les trois désignent <code>nom</code> dans <code>{ nom: "Biscotte" }</code>.</li><li>« <b>Le payload</b> » : les données envoyées ou reçues dans une requête.</li><li>« <b>Parser</b> le JSON » : le transformer en objet avec <code>JSON.parse</code>. « <b>Sérialiser</b> » : l’inverse.</li><li>« <b>Le champ est nullable</b> » : il peut valoir <code>null</code>. Information précieuse pour ton design !</li></ul>' },
        { t: 'quiz', q: 'Lequel est du JSON <b>valide</b> ?', choices: ['<code>{ nom: "Minuit" }</code>', '<code>{ "nom": \'Minuit\' }</code>', '<code>{ "nom": "Minuit", "age": 5 }</code>', '<code>{ "nom": "Minuit", }</code>'], answer: 2, explain: 'En JSON, clés <b>et</b> textes sont entre guillemets doubles, et pas de virgule après le dernier élément. Les trois autres sont du JavaScript valide, mais du JSON invalide.' },
        { t: 'ex', kind: 'js', title: 'La fiche de Caramel', task: 'Crée un objet <code>chat</code> avec <code>nom</code> = <code>"Caramel"</code>, <code>age</code> = <code>2</code> et <code>adopte</code> = <code>false</code>. C’est son anniversaire : passe son âge à 3 <b>avec la notation point</b>. Enfin, affiche <code>Caramel a 3 ans</code> en utilisant <code>chat.nom</code> et <code>chat.age</code>.',
          js: '// 1. L\'objet chat\n\n// 2. Joyeux anniversaire !\n\n// 3. La phrase\n',
          checks: [
            { label: '<code>chat</code> est un objet avec <code>nom</code> = <code>"Caramel"</code>', test: 'typeof chat === "object" && chat !== null && chat.nom === "Caramel"' },
            { label: 'chat.age vaut 3', test: 'chat.age === 3' },
            { label: 'chat.adopte vaut false', test: 'chat.adopte === false' },
            { label: 'La console affiche « Caramel a 3 ans »', test: '__logs.includes("Caramel a 3 ans")' },
          ],
          hint: 'Objet : <code>const chat = { nom: "Caramel", … };</code>. Anniversaire : <code>chat.age = …</code> (ou <code>chat.age++</code>). Phrase : un template literal avec <code>${chat.nom}</code>.',
          solution: { js: '// 1. L\'objet chat\nconst chat = { nom: "Caramel", age: 2, adopte: false };\n// 2. Joyeux anniversaire !\nchat.age = chat.age + 1;\n// 3. La phrase\nconsole.log(`${chat.nom} a ${chat.age} ans`);\n' } },
        { t: 'ex', kind: 'js', title: 'Qui attend une famille ?', task: 'Crée <code>aAdopter</code> : les chats <b>pas encore adoptés</b> (<code>filter</code>). Puis <code>nomsAAdopter</code> : seulement leurs noms (<code>map</code>). Affiche <code>nomsAAdopter</code>.',
          js: 'const chats = [\n  { nom: "Biscotte", age: 3, adopte: false },\n  { nom: "Minuit", age: 5, adopte: true },\n  { nom: "Caramel", age: 1, adopte: false },\n  { nom: "Grisou", age: 8, adopte: false },\n];\n\n',
          checks: [
            { label: 'aAdopter contient les 3 chats non adoptés (des objets)', test: 'Array.isArray(aAdopter) && aAdopter.length === 3 && aAdopter.every(c => c && c.adopte === false)' },
            { label: '<code>nomsAAdopter</code> vaut <code>["Biscotte", "Caramel", "Grisou"]</code>', test: 'Array.isArray(nomsAAdopter) && nomsAAdopter.join() === "Biscotte,Caramel,Grisou"' },
            { label: 'La console affiche les trois noms', test: '["Biscotte", "Caramel", "Grisou"].every(n => __logs.join(" ").includes(n)) && !__logs.join(" ").includes("Minuit")' },
          ],
          hint: '<code>chats.filter(chat =&gt; !chat.adopte)</code>, puis <code>.map(chat =&gt; chat.nom)</code> sur le résultat.',
          solution: { js: 'const chats = [\n  { nom: "Biscotte", age: 3, adopte: false },\n  { nom: "Minuit", age: 5, adopte: true },\n  { nom: "Caramel", age: 1, adopte: false },\n  { nom: "Grisou", age: 8, adopte: false },\n];\n\nconst aAdopter = chats.filter(chat => !chat.adopte);\nconst nomsAAdopter = aAdopter.map(chat => chat.nom);\nconsole.log(nomsAAdopter);\n' } },
        { t: 'ex', kind: 'js', title: 'Du JSON au chat, et retour', task: 'Le serveur a envoyé du texte JSON. 1) Transforme-le en objet <code>chat</code> avec <code>JSON.parse</code> et affiche son nom et son <b>premier</b> trait. 2) Crée <code>envoi</code> : le texte JSON de l’objet <code>{ nom: "Grisou", age: 8 }</code> (avec <code>JSON.stringify</code>).',
          js: 'const reponse = \'{"nom":"Minuit","age":5,"traits":["calme","curieux"]}\';\n\nconsole.log(reponse.nom); // undefined : reponse est du TEXTE !\n',
          checks: [
            { label: '<code>chat</code> est un objet dont le nom est <code>"Minuit"</code>', test: 'typeof chat === "object" && chat !== null && chat.nom === "Minuit"' },
            { label: 'La console affiche « Minuit » et « calme »', test: '__logs.some(l => l.includes("Minuit")) && __logs.some(l => l.includes("calme"))' },
            { label: 'envoi est du texte JSON qui représente Grisou', test: 'typeof envoi === "string" && JSON.parse(envoi).nom === "Grisou" && JSON.parse(envoi).age === 8' },
          ],
          hint: 'Le premier trait : <code>chat.traits[0]</code>. Pour <code>envoi</code> : <code>JSON.stringify({ … })</code>.',
          solution: { js: 'const reponse = \'{"nom":"Minuit","age":5,"traits":["calme","curieux"]}\';\n\nconst chat = JSON.parse(reponse);\nconsole.log(chat.nom, chat.traits[0]);\n\nconst envoi = JSON.stringify({ nom: "Grisou", age: 8 });\nconsole.log(envoi);\n' } },
      ],
    },

    /* ======================= 10. DOM ======================= */
    {
      id: 'js-dom', title: 'Le DOM : JavaScript touche la page', minutes: 14,
      summary: 'Sélectionner un élément, changer son texte, ses classes, son style, et créer de nouveaux éléments.',
      blocks: [
        { t: 'p', html: 'Quand le navigateur lit ton HTML, il le transforme en un arbre d’objets en mémoire : le [[DOM]] (<i>Document Object Model</i>). Chaque balise devient un objet que JavaScript peut lire et modifier. Changer le DOM, c’est changer la page affichée, instantanément, sans recharger.' },
        { t: 'h', text: '1. Sélectionner' },
        { t: 'p', html: 'Avant d’agir sur un élément, il faut l’attraper. <code>document.querySelector</code> prend un <b>sélecteur CSS</b>, exactement comme dans ta feuille de style, et renvoie le premier élément trouvé. Teste :' },
        { t: 'widget', name: 'js-selecteur' },
        { t: 'code', lang: 'js', code: `const titre = document.querySelector("h1");           // par balise
const carte = document.querySelector("#minuit");       // par id
const premier = document.querySelector(".chat");       // par classe (le 1er)
const tous = document.querySelectorAll(".chat");       // tous → une liste
const parId = document.getElementById("minuit");       // variante, sans le #` },
        { t: 'h', text: '2. Lire et modifier' },
        { t: 'table', head: ['Code', 'Effet'], rows: [
          ['<code>el.textContent = "Adopté !"</code>', 'Remplace le texte de l’élément.'],
          ['<code>el.classList.add("actif")</code>', 'Ajoute une classe (le CSS fait le reste).'],
          ['<code>el.classList.remove("actif")</code>', 'Retire une classe.'],
          ['<code>el.classList.toggle("actif")</code>', 'Ajoute si absente, retire si présente (interrupteur).'],
          ['<code>el.classList.contains("actif")</code>', '<code>true</code> / <code>false</code> : la classe est-elle là ?'],
          ['<code>el.style.backgroundColor = "gold"</code>', 'Style en ligne. Les propriétés CSS passent en camelCase : <code>background-color</code> → <code>backgroundColor</code>.'],
          ['<code>img.src = "minuit.jpg"</code>, <code>img.alt = "…"</code>', 'Change un attribut (aussi : <code>setAttribute("alt", "…")</code>).'],
          ['<code>el.hidden = true</code>', 'Cache l’élément.'],
        ] },
        { t: 'ux', html: 'Bonne pratique : JavaScript <b>change des classes</b>, le CSS décide du <b>rendu</b>. Tu définis les états dans le design (<code>.est-ouvert</code>, <code>.a-une-erreur</code>, <code>.est-selectionne</code>), le dev ne fait que les allumer et les éteindre. Le jour où tu changes la couleur d’erreur, on modifie une ligne de CSS, pas le code JS. C’est aussi l’esprit des <i>design tokens</i> et des design systems.' },
        { t: 'warn', html: '<code>innerHTML</code> permet d’injecter du HTML (<code>el.innerHTML = "&lt;b&gt;Hey&lt;/b&gt;"</code>). Pratique, mais dangereux avec du texte tapé par un utilisateur : quelqu’un pourrait y glisser un script malveillant (une faille <b>XSS</b>). Pour du texte, utilise toujours <code>textContent</code>.' },
        { t: 'h', text: '3. Créer des éléments' },
        { t: 'code', lang: 'js', code: `const liste = document.querySelector("#liste");

const li = document.createElement("li");  // 1. créer (en mémoire, invisible)
li.textContent = "Pistache";              // 2. remplir
li.classList.add("chat");
liste.append(li);                         // 3. accrocher à la page : il apparaît !

li.remove();                              // et pour le retirer` },
        { t: 'dev', html: '<ul><li>« <b>Manipuler le DOM</b> » : modifier la page avec JavaScript.</li><li>« <b>Un nœud</b> » (<i>node</i>) : un élément de l’arbre.</li><li>« <b>Le sélecteur ne matche pas</b> » : <code>querySelector</code> renvoie <code>null</code>, et la ligne suivante plante avec « Cannot read properties of null ».</li><li>« <b>Le re-render</b> » : redessiner une partie de la page. Avec React ou Vue, on ne touche presque plus le DOM à la main : le framework le fait (chapitre suivant).</li></ul>' },
        { t: 'quiz', q: '<code>document.querySelector(".carte")</code> renvoie <code>null</code>. Pourquoi ?', choices: ['Il n’y a aucun élément avec la classe carte', 'Il y a plusieurs cartes', 'Il fallait écrire <code>"carte"</code> sans le point', 'Le CSS de <code>.carte</code> est vide'], answer: 0, explain: '<code>null</code> veut dire « rien trouvé ». S’il y a plusieurs cartes, <code>querySelector</code> renvoie la première. Et sans le point, on chercherait une balise <code>&lt;carte&gt;</code>.' },
        { t: 'ex', kind: 'dom', title: 'Changer des textes', task: 'Sélectionne le titre <code>h1</code> et remplace son texte par <code>Refuge des Pattes Douces</code>. Puis change le paragraphe <code>.compteur</code> en <code>3 chats à adopter</code>.',
          html: '<h1>Refuge</h1>\n<p class="compteur">0 chat à adopter</p>',
          css: 'body { font-family: system-ui, sans-serif; }\nh1 { color: #d9531f; }',
          js: '// Sélectionne le titre, puis change son textContent\n',
          checks: [
            { label: 'Le titre affiche « Refuge des Pattes Douces »', test: u => u.text(u.$('h1')).toLowerCase() === 'refuge des pattes douces' },
            { label: 'Le paragraphe affiche « 3 chats à adopter »', test: u => u.text(u.$('.compteur')) === '3 chats à adopter' },
          ],
          hint: '<code>const titre = document.querySelector("h1");</code> puis <code>titre.textContent = "…";</code>. Même chose avec <code>".compteur"</code>.',
          solution: { js: 'const titre = document.querySelector("h1");\ntitre.textContent = "Refuge des Pattes Douces";\n\nconst compteur = document.querySelector(".compteur");\ncompteur.textContent = "3 chats à adopter";\n' } },
        { t: 'ex', kind: 'dom', title: 'Minuit est adopté', task: 'Sur la carte <code>#minuit</code>, ajoute la classe <code>adopte</code> et retire la classe <code>nouveau</code>. Le CSS s’occupe du reste (regarde l’aperçu).',
          html: '<article class="carte nouveau" id="minuit">\n  <h2>Minuit</h2>\n  <p>5 ans, très calme, adore les genoux.</p>\n</article>',
          css: 'body { font-family: system-ui, sans-serif; }\n.carte { border: 3px solid #2a1a33; border-radius: 16px; padding: 10px 16px; }\n.carte h2 { margin: 0 0 4px; }\n.nouveau { background: #fff3cf; }\n.nouveau h2::after { content: " · nouveau"; color: #d9531f; }\n.adopte { background: #dcf7ee; }\n.adopte h2::after { content: " · adopté !"; color: #0f7f5f; }',
          js: 'const carte = document.querySelector("#minuit");\n\n',
          checks: [
            { label: 'La carte a la classe « adopte »', test: u => u.$('#minuit').classList.contains('adopte') },
            { label: 'La carte n’a plus la classe « nouveau »', test: u => !u.$('#minuit').classList.contains('nouveau') },
          ],
          hint: '<code>carte.classList.add("…")</code> et <code>carte.classList.remove("…")</code>. Pas de point devant le nom de classe ici : ce n’est pas un sélecteur.',
          solution: { js: 'const carte = document.querySelector("#minuit");\ncarte.classList.add("adopte");\ncarte.classList.remove("nouveau");\n' } },
        { t: 'ex', kind: 'dom', title: 'Un peu de style', task: 'Avec <code>style</code>, donne au bandeau un fond <code>#ffc847</code> et une taille de texte de <code>24px</code>. Attention à l’écriture camelCase des propriétés.',
          html: '<div class="bandeau">Journée portes ouvertes samedi !</div>',
          css: 'body { font-family: system-ui, sans-serif; }\n.bandeau { padding: 12px 16px; border: 3px solid #2a1a33; border-radius: 12px; }',
          js: 'const bandeau = document.querySelector(".bandeau");\n',
          checks: [
            { label: 'Le fond du bandeau est #ffc847', test: u => u.isColor(u.$('.bandeau'), 'background-color', '#ffc847') && u.$('.bandeau').style.backgroundColor !== '' },
            { label: 'Le texte fait 24px', test: u => u.px(u.$('.bandeau'), 'font-size') === 24 },
          ],
          hint: '<code>bandeau.style.backgroundColor = "…";</code> et <code>bandeau.style.fontSize = "24px";</code> (avec l’unité, entre guillemets).',
          solution: { js: 'const bandeau = document.querySelector(".bandeau");\nbandeau.style.backgroundColor = "#ffc847";\nbandeau.style.fontSize = "24px";\n' } },
        { t: 'ex', kind: 'dom', title: 'Générer la liste', task: 'Pour chaque nom du tableau, crée un <code>&lt;li&gt;</code> avec la classe <code>chat</code>, mets le nom dedans et ajoute-le à la liste <code>#liste</code>. C’est exactement ce que fait une app avec des données reçues du serveur.',
          html: '<h2>Nos pensionnaires</h2>\n<ul id="liste"></ul>',
          css: 'body { font-family: system-ui, sans-serif; }\n.chat { padding: 6px 10px; margin: 4px 0; background: #ffe6d9; border-radius: 10px; list-style: none; }',
          js: 'const chats = ["Biscotte", "Minuit", "Caramel"];\nconst liste = document.querySelector("#liste");\n\n// Pour chaque chat : créer un li, le remplir, l\'ajouter\n',
          checks: [
            { label: 'La liste contient 3 éléments <code>&lt;li&gt;</code>', test: u => u.count('#liste li') === 3 },
            { label: 'Ils affichent Biscotte, Minuit, Caramel dans l’ordre', test: u => u.$$('#liste li').map(li => u.text(li)).join() === 'Biscotte,Minuit,Caramel' },
            { label: 'Chaque <code>&lt;li&gt;</code> a la classe « chat »', test: u => u.count('#liste li.chat') === 3 },
          ],
          hint: 'Une boucle <code>for (const nom of chats) { … }</code> ou <code>chats.forEach(nom =&gt; { … })</code>, et dedans les 4 étapes : <code>createElement</code>, <code>textContent</code>, <code>classList.add</code>, <code>append</code>.',
          solution: { js: 'const chats = ["Biscotte", "Minuit", "Caramel"];\nconst liste = document.querySelector("#liste");\n\nfor (const nom of chats) {\n  const li = document.createElement("li");\n  li.textContent = nom;\n  li.classList.add("chat");\n  liste.append(li);\n}\n' } },
      ],
    },

    /* ======================= 11. Événements ======================= */
    {
      id: 'js-evenements', title: 'Les événements : réagir à l’utilisatrice', minutes: 15,
      summary: 'addEventListener, l’objet event, preventDefault, et quatre mini-projets : like, mode sombre, validation, filtre.',
      blocks: [
        { t: 'p', html: 'Jusqu’ici, le code s’exécutait d’un bout à l’autre, tout de suite. Une interface, elle, <b>attend</b> : un clic, une frappe au clavier, un envoi de formulaire. Ce sont des [[événement|événements]]. On demande à un élément de les écouter avec [[addEventListener]] :' },
        { t: 'code', lang: 'js', code: `const bouton = document.querySelector("#like");

bouton.addEventListener("click", () => {
  console.log("Quelqu'un aime Biscotte !");
});
// La fonction fléchée est un callback : elle n'est PAS exécutée maintenant,
// mais à chaque clic, aussi longtemps que la page est ouverte.` },
        { t: 'p', html: 'Joue avec cette mini-page et regarde quels événements se déclenchent, et dans quel ordre :' },
        { t: 'widget', name: 'js-evenements' },
        { t: 'table', head: ['Événement', 'Quand ?', 'Usage typique'], rows: [
          ['<code>"click"</code>', 'Clic (ou Entrée/Espace sur un bouton au clavier)', 'Boutons, liens, cartes'],
          ['<code>"input"</code>', 'À chaque modification d’un champ', 'Recherche en direct, compteur de caractères, validation'],
          ['<code>"change"</code>', 'Quand la valeur est validée (case cochée, liste choisie, champ quitté)', 'Filtres, réglages'],
          ['<code>"submit"</code>', 'Envoi d’un formulaire (bouton ou Entrée)', 'Valider avant d’envoyer'],
          ['<code>"keydown"</code>', 'Touche enfoncée', 'Raccourcis clavier, Échap pour fermer'],
          ['<code>"focus"</code> / <code>"blur"</code>', 'On entre dans / on quitte un champ', 'Valider à la sortie du champ'],
        ] },
        { t: 'h', text: 'L’objet event' },
        { t: 'p', html: 'Le callback reçoit automatiquement un paramètre : l’objet <b>event</b>, qui décrit ce qui s’est passé. Les plus utiles : <code>event.target</code> (l’élément concerné), <code>event.target.value</code> (le texte d’un champ), <code>event.key</code> (la touche).' },
        { t: 'code', lang: 'js', code: `const champ = document.querySelector("#recherche");
champ.addEventListener("input", (event) => {
  console.log("Tapé :", event.target.value);
});

const formulaire = document.querySelector("form");
formulaire.addEventListener("submit", (event) => {
  event.preventDefault(); // empêche le rechargement de la page
  // … on vérifie les champs, on envoie avec fetch, on affiche un message
});` },
        { t: 'p', html: 'Par défaut, envoyer un formulaire <b>recharge la page</b> (c’est le comportement historique du web). <code>event.[[preventDefault]]()</code> annule ce comportement pour que JavaScript gère tout lui-même. Désactive-le dans le widget au-dessus et envoie le formulaire pour voir la différence.' },
        { t: 'ux', html: '<ul><li><b>Quand valider ?</b> Pendant la frappe (<code>input</code>), on aide (« 8 caractères minimum : 5/8 »), mais on n’affiche pas d’erreur rouge dès la première lettre. Les erreurs, plutôt à la sortie du champ (<code>blur</code>) ou à l’envoi (<code>submit</code>).</li><li><b>Un clic, c’est un <code>&lt;button&gt;</code></b>, pas un <code>&lt;div&gt;</code> : le bouton reçoit le focus, réagit à Entrée et Espace, et il est annoncé par les lecteurs d’écran. Un div cliquable exclut les personnes au clavier.</li><li><b>Chaque action mérite un retour visible</b> : le compteur qui monte, le bouton qui change d’état, le message de confirmation.</li></ul>' },
        { t: 'dev', html: '<ul><li>« <b>Un listener</b> » / « <b>un écouteur</b> » / « <b>un handler</b> » : la fonction qui réagit à l’événement.</li><li>« <b>Brancher un événement</b> » / « <b>binder</b> » : ajouter l’écouteur.</li><li>« <b>Le bubbling</b> » : un événement « remonte » vers les parents. Un clic sur un bouton est aussi un clic sur la carte qui le contient.</li><li>« <b>Debounce</b> » : attendre que l’utilisatrice ait fini de taper avant de lancer une recherche, pour ne pas envoyer une requête par lettre.</li></ul>' },
        { t: 'quiz', q: 'Dans <code>bouton.addEventListener("click", afficher)</code>, pourquoi n’écrit-on pas <code>afficher()</code> avec des parenthèses ?', choices: ['C’est une faute de frappe, il faut les parenthèses', 'Avec les parenthèses, afficher serait exécutée tout de suite, au lieu d’être donnée pour plus tard', 'Les parenthèses sont interdites avec addEventListener', 'Aucune différence'], answer: 1, explain: '<code>afficher</code> = la recette, qu’on confie au bouton. <code>afficher()</code> = exécuter la recette immédiatement et donner son <i>résultat</i> (souvent <code>undefined</code>) au bouton. Classique source de bug !' },
        { t: 'ex', kind: 'dom', title: 'Le bouton J’aime', task: 'À chaque clic sur le bouton, ajoute 1 à <code>likes</code> et affiche la nouvelle valeur dans <code>#compteur</code>. Ajoute aussi la classe <code>aime</code> au bouton (le cœur devient plein). Clique dans l’aperçu pour tester.',
          html: '<button id="like" type="button">♡ J’aime</button>\n<p><span id="compteur">0</span> personnes aiment Biscotte</p>',
          css: 'body { font-family: system-ui, sans-serif; }\n#like { font: inherit; font-weight: bold; padding: 10px 18px; border-radius: 99px; border: 2px solid #2a1a33; background: #fff; cursor: pointer; }\n#like.aime { background: #ff8fab; }',
          js: 'const bouton = document.querySelector("#like");\nconst compteur = document.querySelector("#compteur");\nlet likes = 0;\n\nbouton.addEventListener("click", () => {\n  // ajoute 1 à likes, puis affiche-le dans compteur\n\n});\n',
          checks: [
            { label: 'Après 1 clic, le compteur affiche 1', test: u => { u.$('#like').click(); return u.text(u.$('#compteur')) === '1'; } },
            { label: 'Après un 2e clic, il affiche 2', test: u => { u.$('#like').click(); return u.text(u.$('#compteur')) === '2'; } },
            { label: 'Le bouton a la classe « aime » après un clic', test: u => u.$('#like').classList.contains('aime') },
          ],
          hint: 'Dans le callback : <code>likes++;</code>, puis <code>compteur.textContent = likes;</code>, puis <code>bouton.classList.add("aime");</code>.',
          solution: { js: 'const bouton = document.querySelector("#like");\nconst compteur = document.querySelector("#compteur");\nlet likes = 0;\n\nbouton.addEventListener("click", () => {\n  likes++;\n  compteur.textContent = likes;\n  bouton.classList.add("aime");\n});\n' } },
        { t: 'ex', kind: 'dom', title: 'Le mode sombre', task: 'Au clic sur le bouton, bascule (<code>toggle</code>) la classe <code>sombre</code> sur <code>document.body</code> (c’est la balise <code>&lt;body&gt;</code> de la page, déjà toute prête : pas besoin de <code>querySelector</code>). Bonus exigé : le bouton affiche <code>Mode clair</code> quand le mode sombre est actif, et <code>Mode sombre</code> sinon.',
          html: '<button id="theme" type="button">Mode sombre</button>\n<h1>Refuge des Pattes Douces</h1>\n<p>Biscotte, Minuit et Caramel t’attendent.</p>',
          css: 'body { font-family: system-ui, sans-serif; padding: 12px; transition: background .3s, color .3s; }\nbody.sombre { background: #2a1a33; color: #fff3ea; }\n#theme { font: inherit; padding: 8px 16px; border-radius: 99px; border: 2px solid currentColor; background: transparent; color: inherit; cursor: pointer; }',
          js: 'const bouton = document.querySelector("#theme");\n\n// Au clic : bascule la classe "sombre" sur document.body\n// puis change le texte du bouton\n',
          checks: [
            { label: 'Un clic active le mode sombre', test: u => { u.$('#theme').click(); return u.root.classList.contains('sombre'); } },
            { label: 'En mode sombre, le bouton affiche « Mode clair »', test: u => u.root.classList.contains('sombre') && /mode clair/i.test(u.text(u.$('#theme'))) },
            { label: 'Un 2e clic revient au clair, le bouton affiche « Mode sombre »', test: u => { u.$('#theme').click(); return !u.root.classList.contains('sombre') && /mode sombre/i.test(u.text(u.$('#theme'))); } },
          ],
          hint: '<code>document.body.classList.toggle("sombre")</code>, puis un <code>if (document.body.classList.contains("sombre"))</code> pour choisir le texte (ou un ternaire).',
          solution: { js: 'const bouton = document.querySelector("#theme");\n\nbouton.addEventListener("click", () => {\n  document.body.classList.toggle("sombre");\n  const estSombre = document.body.classList.contains("sombre");\n  bouton.textContent = estSombre ? "Mode clair" : "Mode sombre";\n});\n' },
          success: 'En vrai projet, on ajoute <code>aria-pressed</code> sur le bouton et on respecte le réglage du système (<code>prefers-color-scheme</code>).' },
        { t: 'ex', kind: 'dom', title: 'Validation en direct', task: 'À chaque frappe dans le champ (événement <code>input</code>) : si la valeur contient <code>@</code>, affiche <code>Adresse valide</code> dans <code>#message</code> avec la classe <code>ok</code> ; sinon <code>Adresse invalide</code> avec la classe <code>erreur</code>. Une seule des deux classes à la fois !',
          html: '<label for="email">Ton email</label>\n<input id="email" type="text" autocomplete="email">\n<p id="message"></p>',
          css: 'body { font-family: system-ui, sans-serif; }\nlabel { display: block; font-weight: bold; margin-bottom: 4px; }\ninput { font: inherit; padding: 8px; border: 2px solid #2a1a33; border-radius: 8px; width: 100%; max-width: 280px; }\n.erreur { color: #b3261e; }\n.ok { color: #0f7f5f; }',
          js: 'const champ = document.querySelector("#email");\nconst message = document.querySelector("#message");\n\nchamp.addEventListener("input", (event) => {\n  const valeur = event.target.value;\n  // ton if / else ici\n\n});\n',
          checks: [
            { label: 'Taper « biscotte » affiche « Adresse invalide »', test: u => { const i = u.$('#email'); i.value = 'biscotte'; i.dispatchEvent(new Event('input', { bubbles: true })); return /adresse invalide/i.test(u.text(u.$('#message'))); } },
            { label: 'Taper « biscotte@refuge.fr » affiche « Adresse valide »', test: u => { const i = u.$('#email'); i.value = 'biscotte@refuge.fr'; i.dispatchEvent(new Event('input', { bubbles: true })); return /^adresse valide/i.test(u.text(u.$('#message'))); } },
            { label: 'Le message a la classe « ok » ou « erreur » (jamais les deux)', test: u => { const i = u.$('#email'), m = u.$('#message'); const ok1 = m.classList.contains('ok') && !m.classList.contains('erreur'); i.value = 'minuit'; i.dispatchEvent(new Event('input', { bubbles: true })); return ok1 && m.classList.contains('erreur') && !m.classList.contains('ok'); } },
          ],
          hint: '<code>valeur.includes("@")</code>. Pour les classes : <code>message.className = "ok";</code> remplace toutes les classes d’un coup (ou <code>classList.add</code> + <code>classList.remove</code>).',
          solution: { js: 'const champ = document.querySelector("#email");\nconst message = document.querySelector("#message");\n\nchamp.addEventListener("input", (event) => {\n  const valeur = event.target.value;\n  if (valeur.includes("@")) {\n    message.textContent = "Adresse valide";\n    message.className = "ok";\n  } else {\n    message.textContent = "Adresse invalide";\n    message.className = "erreur";\n  }\n});\n' } },
        { t: 'ex', kind: 'dom', title: 'Filtrer la liste des chats', task: 'Le mini-projet final : à chaque frappe dans le champ, cache les <code>&lt;li&gt;</code> dont le nom ne contient pas la recherche (<code>li.hidden = true</code>) et montre les autres (<code>li.hidden = false</code>). La recherche doit ignorer les majuscules.',
          html: '<label for="filtre">Chercher un chat</label>\n<input id="filtre" type="search">\n<ul id="chats">\n  <li>Biscotte</li>\n  <li>Minuit</li>\n  <li>Caramel</li>\n  <li>Mimi</li>\n  <li>Pistache</li>\n</ul>',
          css: 'body { font-family: system-ui, sans-serif; }\nlabel { display: block; font-weight: bold; margin-bottom: 4px; }\ninput { font: inherit; padding: 8px; border: 2px solid #2a1a33; border-radius: 8px; }\nli { padding: 4px 0; }',
          js: 'const champ = document.querySelector("#filtre");\nconst items = document.querySelectorAll("#chats li");\n\nchamp.addEventListener("input", () => {\n  const recherche = champ.value.toLowerCase();\n  // pour chaque li : le cacher ou le montrer\n\n});\n',
          lines: 10,
          checks: [
            { label: 'Taper « mi » ne laisse que Minuit et Mimi', test: u => { const i = u.$('#filtre'); i.value = 'mi'; i.dispatchEvent(new Event('input', { bubbles: true })); return u.$$('#chats li').filter(li => u.css(li, 'display') !== 'none').map(li => u.text(li)).join() === 'Minuit,Mimi'; } },
            { label: '« CARA » (en majuscules) trouve Caramel', test: u => { const i = u.$('#filtre'); i.value = 'CARA'; i.dispatchEvent(new Event('input', { bubbles: true })); return u.$$('#chats li').filter(li => u.css(li, 'display') !== 'none').map(li => u.text(li)).join() === 'Caramel'; } },
            { label: 'Vider le champ réaffiche les 5 chats', test: u => { const i = u.$('#filtre'); i.value = ''; i.dispatchEvent(new Event('input', { bubbles: true })); return u.$$('#chats li').filter(li => u.css(li, 'display') !== 'none').length === 5; } },
          ],
          hint: '<code>items.forEach(li =&gt; { … })</code>. Le nom en minuscules : <code>li.textContent.toLowerCase()</code>. Et <code>li.hidden = !nom.includes(recherche);</code> fait tout en une ligne.',
          solution: { js: 'const champ = document.querySelector("#filtre");\nconst items = document.querySelectorAll("#chats li");\n\nchamp.addEventListener("input", () => {\n  const recherche = champ.value.toLowerCase();\n  items.forEach(li => {\n    const nom = li.textContent.toLowerCase();\n    li.hidden = !nom.includes(recherche);\n  });\n});\n' },
          success: 'Tu viens de coder un filtre de recherche en direct. Pense à l’état vide : que devrait afficher la page si aucun chat ne correspond ?' },
      ],
    },

    /* ======================= 12. Asynchrone ======================= */
    {
      id: 'js-async', title: 'Asynchrone et fetch : attendre les données', minutes: 15,
      summary: 'Pourquoi le réseau oblige à attendre, les promesses, async/await, fetch, et les états de chargement et d’erreur.',
      blocks: [
        { t: 'p', html: 'Charger la liste des chats depuis le serveur prend du temps : 50 millisecondes en fibre, 3 secondes dans le train, jamais si le wifi coupe. Si JavaScript attendait sans rien faire, toute la page serait figée : plus de clic, plus de défilement. Alors il fait autrement : il lance la demande, <b>continue son travail</b>, et revient s’occuper de la réponse quand elle arrive. C’est le code [[asynchrone]].' },
        { t: 'widget', name: 'js-bac', code: `console.log("1. Je commande des croquettes");\n\nsetTimeout(() => {\n  console.log("3. Livraison arrivée !");\n}, 1000); // dans 1000 ms = 1 seconde\n\nconsole.log("2. En attendant, je joue avec la pelote");`, wait: 1500, caption: 'Regarde l’ordre d’affichage : le 3 arrive en dernier, une seconde plus tard.' },
        { t: 'h', text: 'Les promesses en une image' },
        { t: 'p', html: 'Une opération asynchrone renvoie une [[promesse]] (<i>Promise</i>) : un objet qui dit « je n’ai pas encore le résultat, mais je te préviendrai ». Comme le bipeur qu’on te donne au comptoir d’un food-court.' },
        { t: 'html', html: PROMISE_IMG },
        { t: 'h', text: 'async / await : attendre proprement' },
        { t: 'p', html: 'Le mot-clé <code>await</code> devant une promesse veut dire « attends qu’elle soit tenue et donne-moi la valeur ». Il ne s’utilise que dans une fonction marquée <code>async</code> (ou au premier niveau d’un module). Pendant l’attente, le reste de la page continue de vivre.' },
        { t: 'h', text: 'fetch : demander des données au serveur' },
        { t: 'p', html: '<code>fetch(adresse)</code> envoie une [[requête HTTP]] à une [[API]] et renvoie une promesse. La réponse arrive en deux temps : d’abord l’enveloppe (le <b>statut</b> : 200 OK, 404 non trouvé, 500 erreur serveur…), puis le contenu, qu’on lit avec <code>.json()</code>, lui aussi asynchrone.' },
        { t: 'code', lang: 'js', code: `async function chargerChats() {
  try {
    const reponse = await fetch("https://api.refuge-biscotte.test/chats");
    if (!reponse.ok) {                     // 404, 500… : la promesse est tenue quand même !
      throw new Error("Erreur " + reponse.status);
    }
    const chats = await reponse.json();    // texte JSON → tableau d'objets
    console.log(chats.length, "chats");
  } catch (erreur) {                       // réseau coupé, ou erreur lancée au-dessus
    console.log("Oups :", erreur.message);
  }
}
chargerChats();` },
        { t: 'p', html: '<p>Trois mots-clés nouveaux dans ce code, pour gérer les erreurs :</p><ul><li><code>try { … }</code> : « essaie ce bloc ». Si une erreur survient dedans, le programme ne plante pas : il saute directement dans le <code>catch</code>.</li><li><code>catch (erreur) { … }</code> : « si ça a raté, fais plutôt ça ». <code>erreur.message</code> contient le texte de l’erreur.</li><li><code>throw new Error("…")</code> : on déclenche <b>soi-même</b> une erreur (ici, quand le statut n’est pas bon), ce qui envoie aussi dans le <code>catch</code>.</li></ul><p>On peut ajouter un bloc <code>finally { … }</code>, exécuté dans tous les cas, succès ou erreur : parfait pour cacher un spinner.</p>' },
        { t: 'p', html: 'Essaie : ce bac à sable parle à une fausse API du refuge, qui répond en un tiers de seconde. Ici, le code fonctionne comme un module : tu peux écrire <code>await</code> directement, sans fonction <code>async</code> autour (pareil dans les exercices).' },
        { t: 'widget', name: 'js-bac', async: true, mock: { [API + '/chats']: CHATS_API }, code: `const reponse = await fetch("${API}/chats");\nconsole.log("Statut :", reponse.status, reponse.ok);\nconst chats = await reponse.json();\nconsole.log(chats);\nconsole.log("Premier chat :", chats[0].nom);`, lines: 6, caption: 'Essaie de retirer le second await (devant reponse.json()) : tu obtiens une Promise au lieu des données, puis une erreur.' },
        { t: 'h', text: 'Chargement, succès, erreur : les trois états' },
        { t: 'p', html: 'Toute donnée qui vient du réseau passe par ces états, et chacun a besoin d’un design. Simule différents réseaux et différents affichages d’attente :' },
        { t: 'widget', name: 'js-fetch' },
        { t: 'ux', html: '<ul><li><b>Jamais d’écran blanc</b> : dès qu’une requête part, montre quelque chose (squelette, spinner, bouton désactivé « Envoi… »).</li><li>Le <b>squelette</b> (<i>skeleton screen</i>) reprend la forme du contenu : pas de saut de mise en page à l’arrivée des données.</li><li>Un <b>écran d’erreur</b> dit ce qui s’est passé en langage humain, et propose une action (« Réessayer »). « Error 500 » seul, c’est un abandon.</li><li>L’<b>UI optimiste</b> : afficher tout de suite le résultat attendu (le like est compté) et corriger en cas d’échec. Très bonne sensation de vitesse.</li><li>Dans tes maquettes, dessine pour chaque écran : <b>chargement, vide, erreur, succès</b>. Les devs vont te poser la question de toute façon.</li></ul>' },
        { t: 'dev', html: '<ul><li>« <b>Un appel API</b> » / « <b>une requête</b> » : un <code>fetch</code> vers le serveur.</li><li>« <b>L’endpoint</b> » : l’adresse précise d’une API (<code>/chats</code>, <code>/chats/12</code>).</li><li>« <b>C’est en pending</b> » : la promesse attend encore sa réponse.</li><li>« <b>Une 404 / une 500</b> » : le code de statut HTTP de la réponse. 4xx = erreur côté demande (page introuvable, pas autorisé…), 5xx = erreur côté serveur.</li><li>« <b>Le front attend le back</b> » : l’interface est prête mais l’API pas encore. On travaille alors avec des données simulées (un <b>mock</b>), comme dans les exercices ci-dessous.</li></ul>' },
        { t: 'quiz', q: 'Le serveur répond avec le statut 404. Que se passe-t-il avec <code>await fetch(url)</code> ?', choices: ['La promesse est rompue et on saute directement dans catch', 'La promesse est tenue : il faut vérifier reponse.ok soi-même', 'La page se recharge', 'fetch renvoie undefined'], answer: 1, explain: 'Piège classique : pour <code>fetch</code>, une 404 est une réponse comme une autre (le serveur a bien répondu : « non trouvé »). Seul un vrai échec de la requête (réseau coupé, adresse injoignable) rompt la promesse. D’où le test <code>if (!reponse.ok)</code>.' },
        { t: 'ex', kind: 'js', async: true, mock: { [API + '/chats']: CHATS_API }, title: 'Ton premier fetch', task: 'Récupère la liste des chats à l’adresse <code>URL_CHATS</code> : <code>fetch</code>, puis <code>.json()</code> (deux <code>await</code> !). Range le résultat dans une constante <code>chats</code> et affiche <code>3 chats au refuge</code> en utilisant <code>chats.length</code>.',
          js: 'const URL_CHATS = "' + API + '/chats";\n\n// 1. La requête\n\n// 2. Les données\n\n// 3. Le message\n',
          checks: [
            { label: 'chats est un tableau de 3 chats', test: 'Array.isArray(chats) && chats.length === 3' },
            { label: 'La console affiche « 3 chats au refuge »', test: '__logs.includes("3 chats au refuge")' },
          ],
          hint: '<code>const reponse = await fetch(URL_CHATS);</code> puis <code>const chats = await reponse.json();</code>. Pour le message, un template literal avec <code>${chats.length}</code>.',
          solution: { js: 'const URL_CHATS = "' + API + '/chats";\n\n// 1. La requête\nconst reponse = await fetch(URL_CHATS);\n// 2. Les données\nconst chats = await reponse.json();\n// 3. Le message\nconsole.log(`${chats.length} chats au refuge`);\n' } },
        { t: 'ex', kind: 'js', async: true, mock: { [API + '/chats']: CHATS_API }, title: 'Chargement, puis la liste', task: 'Affiche d’abord <code>Chargement…</code> (avant le <code>fetch</code> : c’est l’état de chargement !), puis, une fois les données reçues, le nom de chaque chat sur sa propre ligne, avec <code>forEach</code>.',
          js: 'const URL_CHATS = "' + API + '/chats";\n\n',
          checks: [
            { label: '« Chargement… » s’affiche en premier', test: '/^chargement/i.test(__logs[0] || "")' },
            { label: 'Puis Biscotte, Minuit et Caramel, une ligne chacun', test: '["Biscotte", "Minuit", "Caramel"].every(n => __logs.indexOf(n) > 0)' },
          ],
          hint: '<code>console.log("Chargement…");</code>, les deux <code>await</code>, puis <code>chats.forEach(chat =&gt; console.log(chat.nom));</code>',
          solution: { js: 'const URL_CHATS = "' + API + '/chats";\n\nconsole.log("Chargement…");\nconst reponse = await fetch(URL_CHATS);\nconst chats = await reponse.json();\nchats.forEach(chat => console.log(chat.nom));\n' } },
        { t: 'ex', kind: 'js', async: true, mock: { [API + '/chats/1']: CHATS_API[0], [API + '/chats/99']: { __status: 404, body: { erreur: 'Chat inconnu' } } }, title: 'Le chat qui n’existe pas (404)', task: 'La fiche du chat 99 n’existe pas : le serveur répond 404, et le code affiche « Fiche de undefined ». Dans la fonction, teste <code>reponse.ok</code> : si c’est faux, affiche <code>Chat inconnu</code> et arrête la fonction avec <code>return</code>.',
          js: 'async function afficherChat(id) {\n  const reponse = await fetch(`' + API + '/chats/${id}`);\n  const chat = await reponse.json();\n  console.log(`Fiche de ${chat.nom}`);\n}\n\nawait afficherChat(1);\nawait afficherChat(99);\n',
          checks: [
            { label: 'Le chat 1 affiche « Fiche de Biscotte »', test: '__logs.includes("Fiche de Biscotte")' },
            { label: 'Plus aucun « undefined » dans la console', test: '!__logs.some(l => l.includes("undefined"))' },
            { label: 'Le chat 99 affiche « Chat inconnu »', test: '__logs.some(l => /inconnu/i.test(l))' },
          ],
          hint: 'Juste après le <code>fetch</code> : <code>if (!reponse.ok) { console.log("…"); return; }</code>',
          solution: { js: 'async function afficherChat(id) {\n  const reponse = await fetch(`' + API + '/chats/${id}`);\n  if (!reponse.ok) {\n    console.log("Chat inconnu");\n    return;\n  }\n  const chat = await reponse.json();\n  console.log(`Fiche de ${chat.nom}`);\n}\n\nawait afficherChat(1);\nawait afficherChat(99);\n' } },
        { t: 'ex', kind: 'js', async: true, mock: {}, title: 'Quand le wifi coupe', task: 'Cette adresse ne répond pas, comme quand le réseau tombe : <code>fetch</code> lance une erreur et tout plante. Entoure le code d’un <code>try { } catch { }</code> : dans le <code>catch</code>, affiche <code>Pas de connexion, réessaie.</code>. Et mets <code>chargement = false</code> dans un bloc <code>finally</code> (exécuté dans tous les cas, pour cacher le spinner).',
          js: 'let chargement = true;\n\nconst reponse = await fetch("' + API + '/hors-ligne");\nconsole.log("Reçu :", reponse.status);\n\nchargement = false;\n',
          checks: [
            { label: 'Le code ne plante plus (pas d’erreur rouge)', test: 'true' },
            { label: 'La console affiche « Pas de connexion, réessaie. »', test: '__logs.some(l => /pas de connexion/i.test(l))' },
            { label: 'chargement vaut false à la fin', test: 'chargement === false' },
          ],
          hint: 'Structure : <code>try { …le fetch et le log… } catch (erreur) { console.log("…"); } finally { chargement = false; }</code>. La variable <code>chargement</code> reste déclarée tout en haut, hors du try.',
          solution: { js: 'let chargement = true;\n\ntry {\n  const reponse = await fetch("' + API + '/hors-ligne");\n  console.log("Reçu :", reponse.status);\n} catch (erreur) {\n  console.log("Pas de connexion, réessaie.");\n} finally {\n  chargement = false;\n}\n' },
          success: 'Chargement, succès, erreur : tu viens de coder les trois états que tu dessines dans tes maquettes. Bravo, tu parles couramment JavaScript !' },
      ],
    },
  ],
});

/* ---------- Lexique ---------- */
PB.terms([
  { term: 'Variable', cat: 'JavaScript', also: ['variables', 'let', 'const', 'constante'], def: 'Une boîte étiquetée qui garde une valeur en mémoire. On la crée avec <code>let</code> (valeur qui peut changer) ou <code>const</code> (valeur fixe, à préférer par défaut). <code>var</code> est l’ancienne façon, à éviter.', say: '« Mets ça dans une variable » = range la valeur pour la réutiliser plus loin.' },
  { term: 'camelCase', cat: 'JavaScript', also: ['camel case'], def: 'Convention de nommage : mots collés, majuscule à chaque nouveau mot (<code>nombreDeChats</code>). Standard en JavaScript pour les variables et fonctions.' },
  { term: 'Type', cat: 'JavaScript', also: ['types', 'typeof', 'type de données'], def: 'La famille d’une valeur : <code>string</code> (texte), <code>number</code>, <code>boolean</code>, <code>undefined</code>, <code>null</code>, objet… <code>typeof valeur</code> donne le type. Mélanger des types crée des surprises (<code>"5" + 3</code> → <code>"53"</code>).' },
  { term: 'Chaîne de caractères', cat: 'JavaScript', also: ['string', 'chaîne', 'chaine'], def: 'Une valeur de type texte, entre guillemets : <code>"Biscotte"</code>. Ce qu’on lit dans un champ de formulaire est toujours une chaîne, même « 42 ».' },
  { term: 'Booléen', cat: 'JavaScript', also: ['boolean', 'true', 'false'], def: 'Une valeur qui ne peut être que <code>true</code> (vrai) ou <code>false</code> (faux). Résultat de toute comparaison.', say: 'On nomme souvent les booléens <code>estOuvert</code>, <code>isLoading</code>, <code>hasError</code>.' },
  { term: 'undefined', cat: 'JavaScript', also: ['undefined is not a function'], def: '« Pas de valeur » : une variable jamais remplie, une propriété qui n’existe pas, une fonction sans <code>return</code>. Source du fameux « Bonjour undefined » à l’écran.', say: '« undefined is not a function » : on a appelé avec <code>()</code> quelque chose qui n’existe pas, souvent un nom mal écrit.' },
  { term: 'null', cat: 'JavaScript', def: 'Valeur « vide, exprès » : on indique volontairement qu’il n’y a rien (pas de photo, aucun élément trouvé par <code>querySelector</code>).', say: '« Le champ est nullable » = il peut être vide : prévois ce cas dans le design.' },
  { term: 'Template literal', cat: 'JavaScript', also: ['template string', 'backticks', 'gabarit'], def: 'Un texte entre accents graves <code>`…`</code> dans lequel on insère des valeurs avec <code>${…}</code> : <code>`${nom} a ${age} ans`</code>.' },
  { term: 'Opérateur', cat: 'JavaScript', also: ['opérateurs', '===', 'modulo'], def: 'Symbole qui calcule ou compare : <code>+ - * / %</code>, <code>=== !== &gt; &lt;</code>, <code>&& || !</code>. On compare toujours avec <code>===</code> (valeur et type), jamais <code>==</code>.' },
  { term: 'Condition', cat: 'JavaScript', also: ['conditions', 'if', 'else', 'ternaire', 'switch'], def: 'Instruction qui choisit quoi exécuter selon qu’une expression est vraie ou fausse : <code>if (…) { … } else { … }</code>, le ternaire <code>c ? a : b</code>, ou <code>switch</code>.' },
  { term: 'Boucle', cat: 'JavaScript', also: ['boucles', 'for', 'while', 'itérer', 'itération', 'boucle infinie'], def: 'Répète un bloc de code : <code>for</code> (avec compteur), <code>while</code> (tant que…), <code>for…of</code> (chaque élément d’une liste). Si la condition ne devient jamais fausse : boucle infinie, la page se fige.' },
  { term: 'Fonction', cat: 'JavaScript', also: ['fonctions', 'function'], def: 'Une recette nommée et réutilisable : elle reçoit des paramètres, exécute du code et peut renvoyer un résultat. On l’<b>appelle</b> avec des parenthèses : <code>saluer("Biscotte")</code>.', say: '« Fais-en une fonction » = évite de copier-coller ce code à plusieurs endroits.' },
  { term: 'Paramètre', cat: 'JavaScript', also: ['paramètres', 'argument', 'arguments'], def: 'Une entrée d’une fonction. Dans <code>function saluer(nom)</code>, <code>nom</code> est le paramètre ; dans l’appel <code>saluer("Minuit")</code>, <code>"Minuit"</code> est l’<b>argument</b>.' },
  { term: 'return', cat: 'JavaScript', also: ['valeur de retour', 'retourner', 'renvoyer'], def: 'Mot-clé qui termine une fonction et <b>renvoie</b> une valeur à l’endroit où elle a été appelée. Sans <code>return</code>, une fonction renvoie <code>undefined</code>. À ne pas confondre avec <code>console.log</code>, qui ne fait qu’afficher.' },
  { term: 'Fonction fléchée', cat: 'JavaScript', also: ['arrow function', '=>', 'fléchée'], def: 'Écriture courte d’une fonction avec <code>=&gt;</code> : <code>const doubler = n =&gt; n * 2;</code>. Omniprésente dans le code moderne, surtout comme callback.' },
  { term: 'Callback', cat: 'JavaScript', also: ['fonction de rappel', 'callbacks'], def: 'Une fonction qu’on donne à une autre fonction pour qu’elle l’appelle plus tard : à chaque élément (<code>map</code>, <code>filter</code>), à chaque clic (<code>addEventListener</code>), à l’arrivée d’une réponse.', say: '« Tu passes un callback au listener » = tu donnes au bouton la fonction à exécuter au clic.' },
  { term: 'Portée', cat: 'JavaScript', also: ['scope'], def: 'La zone du code où une variable existe. Une variable créée dans une fonction ou un bloc <code>{ }</code> n’est pas visible à l’extérieur.', say: '« Elle n’est pas dans le scope » = la variable n’existe pas à cet endroit du code.' },
  { term: 'Tableau', cat: 'JavaScript', also: ['tableaux', 'array', 'index', 'indice', 'map', 'filter', 'find', 'forEach'], def: 'Une liste ordonnée de valeurs : <code>["Biscotte", "Minuit"]</code>. Chaque élément a un <b>index</b> qui commence à 0. Méthodes clés : <code>push</code>, <code>pop</code>, <code>includes</code>, <code>map</code>, <code>filter</code>, <code>find</code>, <code>forEach</code>.' },
  { term: 'Objet', cat: 'JavaScript', also: ['objets', 'object', 'propriété', 'propriétés', 'clé'], def: 'Une fiche qui regroupe des <b>propriétés</b> (clé : valeur) : <code>{ nom: "Biscotte", age: 3 }</code>. On lit une propriété avec un point : <code>chat.nom</code>.' },
  { term: 'Méthode', cat: 'JavaScript', also: ['méthodes'], def: 'Une fonction rangée dans un objet, appelée avec un point : <code>console.log()</code>, <code>chats.push()</code>, <code>el.classList.add()</code>.' },
  { term: 'JSON', cat: 'JavaScript', def: '<i>JavaScript Object Notation</i> : format texte pour échanger des données (objets, tableaux) entre serveur et navigateur. Clés entre guillemets doubles, pas de virgule finale. <code>JSON.parse</code> (texte → objet), <code>JSON.stringify</code> (objet → texte).', say: '« L’API renvoie du JSON » = les données arrivent sous ce format texte.' },
  { term: 'DOM', cat: 'JavaScript', also: ['document object model', 'querySelector'], def: '<i>Document Object Model</i> : la représentation de la page en arbre d’objets, que JavaScript peut lire et modifier (<code>document.querySelector</code>, <code>textContent</code>, <code>classList</code>, <code>createElement</code>).', say: '« Manipuler le DOM » = modifier la page avec JavaScript.' },
  { term: 'Événement', cat: 'JavaScript', also: ['événements', 'event', 'evenement'], def: 'Quelque chose qui se passe dans la page et auquel on peut réagir : <code>click</code>, <code>input</code>, <code>submit</code>, <code>keydown</code>… La fonction qui réagit reçoit un objet <code>event</code> (<code>event.target</code>, <code>event.key</code>…).' },
  { term: 'addEventListener', cat: 'JavaScript', also: ['écouteur', 'listener', 'handler'], def: 'Méthode qui branche une fonction sur un événement : <code>bouton.addEventListener("click", () =&gt; { … })</code>.', say: '« On met un listener sur le bouton. »' },
  { term: 'preventDefault', cat: 'JavaScript', also: ['event.preventDefault'], def: 'Annule le comportement par défaut du navigateur pour un événement, par exemple le rechargement de la page à l’envoi d’un formulaire.' },
  { term: 'Console', cat: 'JavaScript', also: ['la console', 'console.log', 'log', 'logs'], def: 'Panneau des outils de développement (<kbd>F12</kbd>) où s’affichent les messages <code>console.log</code> et les erreurs. Le premier endroit où regarder quand « ça ne marche pas ».', say: '« Qu’est-ce que tu as dans la console ? » = quelle erreur rouge s’affiche ?' },
  { term: 'Débogueur', cat: 'JavaScript', also: ['debugger', 'déboguer', 'debug', 'bug', 'breakpoint', 'stack trace'], def: 'Outil du navigateur qui met le code en pause sur une ligne (point d’arrêt) pour inspecter les variables pas à pas. La <b>stack trace</b> est la liste des appels qui ont mené à une erreur.', say: '« Je mets un breakpoint et je regarde » = je vais suivre l’exécution ligne par ligne.' },
  { term: 'Asynchrone', cat: 'JavaScript', also: ['async', 'await', 'async/await'], def: 'Se dit d’une opération qui prend du temps (réseau, minuteur) : JavaScript la lance et continue, puis traite le résultat plus tard. <code>async</code>/<code>await</code> permettent d’écrire ce code comme s’il était dans l’ordre.' },
  { term: 'Promesse', cat: 'JavaScript', also: ['promise', 'pending', 'fulfilled', 'rejected'], def: 'Objet qui représente un résultat à venir. Trois états : en attente (<i>pending</i>), tenue avec une valeur (<i>fulfilled</i>), rompue avec une erreur (<i>rejected</i>).', say: '« La promesse est rejetée » = l’opération a échoué, il faut un <code>catch</code>.' },
  { term: 'fetch', cat: 'JavaScript', also: ['fetch()'], def: 'Fonction du navigateur qui envoie une requête HTTP et renvoie une promesse de réponse. On vérifie <code>reponse.ok</code>, puis on lit les données avec <code>await reponse.json()</code>.', say: '« On fetch les données » = on les demande au serveur.' },
]);

/* ---------- Antisèche ---------- */
PB.memo({ title: 'JavaScript : la syntaxe', color: '#ffc847', rows: [
  ['const nom = "Biscotte";', 'Constante (choix par défaut)'],
  ['let age = 3;  age = 4;', 'Variable qui peut changer'],
  ['console.log(a, b);', 'Afficher dans la console'],
  ['// …   /* … */', 'Commentaires'],
  ['typeof x', '<code>"string"</code>, <code>"number"</code>, <code>"boolean"</code>, <code>"undefined"</code>…'],
  ['`${nom} a ${age} ans`', 'Template literal (texte + variables)'],
  ['Number("5")', 'Texte → nombre (les champs de formulaire sont du texte)'],
  ['=== !== > < >= <=', 'Comparer (toujours <code>===</code>, jamais <code>==</code>)'],
  ['&& || !', 'ET, OU, NON'],
  ['if (c) { } else if (d) { } else { }', 'Conditions (la première vraie gagne)'],
  ['c ? siVrai : siFaux', 'Ternaire'],
  ['for (let i = 0; i < n; i++) { }', 'Boucle avec compteur'],
  ['for (const x of liste) { }', 'Pour chaque élément'],
  ['while (c) { }', 'Tant que (attention à la boucle infinie)'],
  ['function f(a, b) { return a + b; }', 'Fonction'],
  ['const f = (a) => a * 2;', 'Fonction fléchée'],
  ['liste[0]   liste.length', 'Premier élément, nombre d’éléments'],
  ['liste.push(x)   liste.pop()', 'Ajouter / retirer à la fin'],
  ['liste.map(x => …)', 'Transformer chaque élément'],
  ['liste.filter(x => …)', 'Garder ceux qui passent le test'],
  ['liste.find(x => …)', 'Le premier qui passe le test'],
  ['{ nom: "Minuit", age: 5 }', 'Objet ; <code>chat.nom</code> pour lire'],
] });
PB.memo({ title: 'JavaScript : page, événements, réseau', color: '#ffc847', rows: [
  ['document.querySelector(".x")', 'Premier élément trouvé (ou <code>null</code>)'],
  ['document.querySelectorAll(".x")', 'Tous les éléments (une liste)'],
  ['el.textContent = "…"', 'Changer le texte'],
  ['el.classList.add / remove / toggle("c")', 'Gérer les classes (le CSS fait le rendu)'],
  ['el.style.backgroundColor = "…"', 'Style en ligne (propriétés en camelCase)'],
  ['document.createElement("li")', 'Créer un élément'],
  ['parent.append(el)', 'L’ajouter à la page'],
  ['el.addEventListener("click", (e) => { })', 'Réagir à un événement'],
  ['e.target.value', 'Valeur d’un champ'],
  ['e.preventDefault()', 'Empêcher le rechargement au submit'],
  ['const r = await fetch(url);', 'Requête réseau'],
  ['if (!r.ok) …', 'Gérer 404, 500…'],
  ['const data = await r.json();', 'Lire le JSON reçu'],
  ['try { } catch (e) { } finally { }', 'Attraper une erreur, nettoyer'],
  ['JSON.parse(t)   JSON.stringify(o)', 'Texte JSON ↔ objet'],
] });
})();
