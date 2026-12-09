/* Chapitre HTML : de zéro à une page propre, sémantique et accessible. */
(function () {
const { esc } = PB;
const C = s => '<code>' + esc(s) + '</code>';

/* ---------- petits outils pour les tests d'exercices ---------- */
const nrm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
const hasText = (u, el, w) => !!el && nrm(u.text(el)).includes(nrm(w));
const labelled = (u, el) => !!el && ((el.labels && el.labels.length > 0) || !!el.closest('label') || (!!el.id && !!u.$('label[for="' + CSS.escape(el.id) + '"]')));
const headingsOK = u => {
  const hs = u.$$('h1,h2,h3,h4,h5,h6'); let prev = 0;
  for (const h of hs) { const l = +h.tagName[1]; if (prev === 0 ? l !== 1 : l > prev + 1) return false; prev = l; }
  return hs.length > 0;
};
const strayText = u => [...u.root.childNodes].some(n => n.nodeType === 3 && n.textContent.trim());
const linkBy = (u, w) => u.$$('a').find(a => hasText(u, a, w));
const href = a => (a && a.getAttribute('href') || '').trim();
const part = (s, a, b) => { const i = s.search(a), j = s.search(b); return i >= 0 && j > i ? s.slice(i, j) : ''; };
const headOf = s => part(s, /<head[\s>]/i, /<\/head>/i);
const bodyOf = s => part(s, /<body[\s>]/i, /<\/body>/i);
const nTags = (s, re) => (s.match(re) || []).length;

/* ---------- styles propres au chapitre (préfixe hx-) ---------- */
const st = document.createElement('style');
st.textContent = `
.hx-wrap{border:1px solid var(--line);border-radius:14px;background:var(--card);padding:14px;display:grid;gap:12px}
.hx-row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.hx-row .chip{min-height:44px}
.hx-code{font:600 clamp(15px,3.6vw,21px)/1.5 var(--mono);background:var(--code-bg);color:var(--code-ink);border-radius:14px;padding:12px;display:flex;flex-wrap:wrap;align-items:center;gap:2px 0}
.hx-seg{font:inherit;color:var(--code-ink);background:transparent;border:0;border-radius:4px;padding:6px 0;margin:0;cursor:pointer;min-height:44px;white-space:pre}
.hx-code .tok-t{color:#ff9e7d}.hx-code .tok-a{color:#ffd27a}.hx-code .tok-s{color:#9fe5c6}.hx-code .tok-k{color:#ff94b8}.hx-code .tok-x{color:#c9c3cf}
.hx-seg:hover{background:#ffffff14}
.hx-seg:focus-visible{outline:3px solid var(--sun);outline-offset:1px}
.hx-seg.on{background:#ffffff26;box-shadow:inset 0 -4px 0 var(--sun)}
.hx-code.pick .hx-seg:not(.on){opacity:.4}
.hx-seg.sp{cursor:default}
.hx-explain{border-radius:14px;background:var(--sun-bg);padding:12px 14px;min-height:96px}
.hx-explain .hx-et{font-family:var(--display);font-weight:600;font-size:18px;display:block;margin-bottom:2px}
.hx-mini{border:1.5px dashed var(--line-strong);border-radius:12px;min-height:70px}
.hx-lab{font-weight:700;font-size:13.5px;color:var(--soft)}
.hx-boxes{font:15px var(--text)}
.hx-box{border:1px solid var(--line-strong);border-radius:12px;padding:26px 8px 8px;margin:6px 0;position:relative;background:var(--tang-bg);color:var(--ink);min-width:0}
.hx-box[data-d="1"]{background:var(--sky-bg)}.hx-box[data-d="2"]{background:var(--mint-bg)}.hx-box[data-d="3"]{background:var(--sun-bg)}.hx-box[data-d="4"]{background:var(--pink-bg)}.hx-box[data-d="5"]{background:var(--card)}
.hx-box.inl{display:inline-block;vertical-align:middle;margin:3px 2px;padding:22px 6px 4px}
.hx-box>.hx-tl{position:absolute;top:-2px;left:8px;font:700 12.5px var(--mono);background:var(--ink);color:var(--bg);padding:2px 8px;border-radius:0 0 8px 8px}
.hx-box.hl{outline:3px solid var(--tang);outline-offset:2px}
.hx-box:focus-visible{outline:3px solid var(--tang);outline-offset:2px}
.hx-txt{display:inline-block;font-size:14px;padding:2px 4px;color:var(--soft);overflow-wrap:anywhere}
.hx-path{font-size:15px;min-height:1.6em}
.hx-ord{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.hx-ord li{display:grid;grid-template-columns:minmax(0,1fr) auto auto;gap:4px;align-items:center;background:var(--code-bg);border-radius:12px;padding:3px 3px 3px 12px;border:3px solid transparent}
.hx-ord li.ok{border-color:#3fd8b0}.hx-ord li.ko{border-color:#ff8fab}
.hx-ord pre{margin:0;font:14px/1.5 var(--mono);color:var(--code-ink);overflow-x:auto;white-space:pre}
.hx-ib{width:44px;height:44px;border-radius:10px;border:2px solid #ffffff30;background:#ffffff12;color:#ece8ef;font:700 18px var(--text);cursor:pointer}
.hx-ib:hover{background:#ffffff26}.hx-ib:focus-visible{outline:3px solid var(--sun)}
.hx-ib[disabled]{opacity:.3;cursor:default}
.hx-msg{font-weight:700;min-height:1.5em}
.hx-ol{list-style:none;margin:0;padding:10px 12px;border:1px solid var(--line);border-radius:12px;display:grid;gap:4px;min-height:80px}
.hx-ol li{display:flex;gap:8px;align-items:baseline;flex-wrap:wrap}
.hx-warn{font-size:13px;font-weight:700;color:var(--pink);background:var(--pink-bg);border-radius:99px;padding:1px 9px}
.hx-wf{border:1px solid var(--line-strong);border-radius:14px;padding:10px;background:var(--card);display:grid;gap:8px}
.hx-z{border:1.5px dashed var(--line-strong);border-radius:12px;padding:8px;display:grid;gap:8px;align-content:start;min-width:0;transition:background .2s}
.hx-z.sel{border-style:solid;border-color:var(--tang);box-shadow:0 0 0 3px var(--tang-bg)}
.hx-z.good{border-style:solid;border-color:var(--mint);background:var(--mint-bg)}
.hx-z.bad{border-style:solid;border-color:var(--pink);background:var(--pink-bg)}
.hx-zb{justify-self:start;max-width:100%;overflow-wrap:anywhere;min-height:44px;min-width:44px;font:700 14px var(--mono);border:1px solid var(--line-strong);border-radius:999px;background:var(--card2);color:var(--ink);padding:4px 12px;cursor:pointer}
.hx-z.sel>.hx-zb{background:var(--tang);color:#1d1a1f}
.hx-zb:focus-visible{outline:3px solid var(--tang);outline-offset:2px}
.hx-sk{height:9px;border-radius:5px;background:var(--line)}
.hx-hd{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.hx-logo{width:34px;height:34px;border-radius:50%;background:var(--tang);border:1px solid var(--line-strong);flex:none}
.hx-mid{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,1fr);gap:8px}
.hx-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(104px,1fr));gap:8px}
.hx-pill{display:inline-block;width:46px;height:12px;border-radius:6px;background:var(--line);margin-right:6px}
@media(max-width:600px){.hx-mid{grid-template-columns:minmax(0,1fr)}}
.hx-2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
@media(max-width:700px){.hx-2{grid-template-columns:minmax(0,1fr)}}
.hx-sr{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.hx-sr li{border-radius:10px;padding:7px 10px;background:var(--card2);border:1px solid var(--line);font-size:15px}
.hx-sr li b{font-family:var(--mono);font-size:14px}
.hx-sr li small{display:block;color:var(--soft);font-size:13.5px}
.hx-sr li.bad{border-color:color-mix(in srgb,var(--pink) 55%,transparent)}
.hx-sr li.good{border-color:color-mix(in srgb,var(--mint) 55%,transparent)}
.hx-bugs{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.hx-bugs button{width:100%;text-align:left;display:grid;grid-template-columns:28px minmax(0,1fr);gap:8px;align-items:center;min-height:44px;background:var(--code-bg);color:var(--code-ink);border:3px solid transparent;border-radius:12px;padding:6px 10px;cursor:pointer;font:14px/1.5 var(--mono)}
.hx-bugs button>.c{overflow-x:auto;white-space:pre;display:block}
.hx-bugs button .n{color:#9a94a0;font-size:12.5px;text-align:right}
.hx-bugs button[aria-pressed=true]{border-color:var(--sun);background:#2c2731}
.hx-bugs button:focus-visible{outline:3px solid var(--sun);outline-offset:2px}
.hx-bugs li.ok button{border-color:#3fd8b0}.hx-bugs li.ko button{border-color:#ff8fab}
.hx-bugs .why{font-size:14.5px;padding:4px 10px 2px 46px}
.hx-fig{display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:center}
.hx-fig svg{flex:1 1 300px;max-width:460px;height:auto;display:block}
.hx-coul{flex:0 1 200px;background:#1b1820;color:#ece8ef;border:3px dashed #77707d;border-radius:14px;padding:14px;text-align:center;display:grid;gap:6px;font-weight:700;font-size:15px}
.hx-coul code{color:#ffd27a;background:none;border:0;font-size:17px}
.hx-coul b{font-family:var(--display);font-weight:600;color:#ffc847}
`;
document.head.appendChild(st);

/* ======================================================================
   Widget 1 : dissection d'une balise (survol / clic sur chaque morceau)
   ====================================================================== */
const DIS_INFO = {
  chev: ['Les chevrons < et >', 'Ils encadrent la balise. Tout ce qui est entre < et > est une instruction pour le navigateur : ce n’est jamais affiché tel quel.'],
  name: ['Le nom de la balise', 'Il dit <i>ce que c’est</i>. Collé au chevron, sans espace, en minuscules par convention.'],
  attr: ['Un attribut', 'Une information en plus sur l’élément. Les attributs vivent <b>toujours dans la balise ouvrante</b>, séparés par des espaces.'],
  eq: ['Le signe =', 'Il relie l’attribut à sa valeur. Par convention, pas d’espace autour.'],
  val: ['La valeur', 'Entre guillemets droits <code>"…"</code> (ou simples <code>\'…\'</code>). Sans guillemets, une valeur avec un espace casse tout.'],
  content: ['Le contenu', 'Ce qui est entre la balise ouvrante et la fermante : c’est ce que la personne voit à l’écran.'],
  close: ['La balise fermante', 'Le même nom, précédé d’une barre oblique (un <i>slash</i>) : <code>&lt;/…&gt;</code>. Elle indique où l’élément s’arrête.'],
  child: ['Un élément enfant', 'Une balise rangée dans une autre : <code>&lt;strong&gt;</code> est <b>l’enfant</b> de <code>&lt;p&gt;</code>, et <code>&lt;p&gt;</code> son <b>parent</b>. C’est l’imbrication.'],
};
const DIS = [
  {
    label: 'Un lien', html: '<a href="adoption.html">Adopter Biscotte</a>',
    name: '<code>a</code> vient de <i>anchor</i> (ancre) : c’est un lien.',
    attrs: { href: '<code>href</code> (<i>hypertext reference</i>) : l’adresse où mène le lien.' },
    parts: [['<', 'chev', 'o'], ['a', 'name', 'o'], [' ', 'sp', 'o'], ['href', 'attr', 'o'], ['=', 'eq', 'o'], ['"adoption.html"', 'val', 'o'], ['>', 'chev', 'o'], ['Adopter Biscotte', 'content', 'c'], ['</a>', 'close', 'f']],
  },
  {
    label: 'Une image (orpheline)', html: '<img src="biscotte.png" alt="Biscotte, chatte rousse" width="90" height="90">',
    name: '<code>img</code> = image. Elle n’a <b>ni contenu ni balise fermante</b> : c’est une balise <b>orpheline</b> (on dit aussi « élément vide »).',
    attrs: { src: '<code>src</code> (<i>source</i>) : le fichier image à afficher.', alt: '<code>alt</code> (<i>alternative</i>) : le texte lu à la place de l’image par un lecteur d’écran, ou affiché si l’image ne charge pas.' },
    parts: [['<', 'chev', 'o'], ['img', 'name', 'o'], [' ', 'sp', 'o'], ['src', 'attr', 'o'], ['=', 'eq', 'o'], ['"biscotte.png"', 'val', 'o'], [' ', 'sp', 'o'], ['alt', 'attr', 'o'], ['=', 'eq', 'o'], ['"Biscotte, chatte rousse"', 'val', 'o'], ['>', 'chev', 'o']],
  },
  {
    label: 'Des balises imbriquées', html: '<p class="intro">Bienvenue au <strong>refuge</strong> !</p>',
    name: '<code>p</code> = paragraphe.',
    attrs: { class: '<code>class</code> : un nom que tu choisis, pour cibler l’élément en CSS (ici « intro »).' },
    parts: [['<', 'chev', 'o'], ['p', 'name', 'o'], [' ', 'sp', 'o'], ['class', 'attr', 'o'], ['=', 'eq', 'o'], ['"intro"', 'val', 'o'], ['>', 'chev', 'o'], ['Bienvenue au ', 'content', 'c'], ['<strong>', 'child', 'c'], ['refuge', 'content', 'c'], ['</strong>', 'child', 'c'], [' !', 'content', 'c'], ['</p>', 'close', 'f']],
  },
];
const DIS_COL = { chev: 'tok-t', name: 'tok-t', attr: 'tok-a', eq: 'tok-x', val: 'tok-s', content: '', close: 'tok-t', child: 'tok-k', sp: '' };
const DIS_GROUPS = [
  ['o', 'Balise ouvrante', 'Tout ce qui va de <code>&lt;</code> à <code>&gt;</code> au début : le nom et les éventuels attributs.'],
  ['a', 'Attributs', 'Les réglages de l’élément : <code>nom="valeur"</code>, dans la balise ouvrante uniquement.'],
  ['c', 'Contenu', 'Ce qu’il y a entre l’ouvrante et la fermante : du texte et/ou d’autres éléments.'],
  ['f', 'Balise fermante', 'La « fin de l’élément ». Elle n’a jamais d’attribut.'],
  ['*', 'Élément entier', 'Ouvrante + contenu + fermante = un <b>élément</b>. Dans la vraie vie, beaucoup de gens disent « balise » pour tout ça, et ce n’est pas grave.'],
];
PB.widget('html-dissect', (el) => {
  el.innerHTML = `<div class="hx-wrap">
    <div class="hx-row" role="group" aria-label="Exemples">${DIS.map((d, i) => `<button type="button" class="chip" aria-pressed="${i === 0}" data-ex="${i}">${esc(d.label)}</button>`).join('')}</div>
    <div class="hx-code" data-code></div>
    <div class="hx-row" role="group" aria-label="Mettre en évidence">${DIS_GROUPS.map(g => `<button type="button" class="btn small ghost" data-g="${g[0]}">${g[1]}</button>`).join('')}</div>
    <div class="hx-explain" aria-live="polite" data-exp></div>
    <div><div class="hx-lab">Ce que le navigateur affiche</div><div class="hx-mini" data-pv></div></div>
  </div>`;
  const code = el.querySelector('[data-code]'), exp = el.querySelector('[data-exp]');
  const pv = PB.preview(el.querySelector('[data-pv]'));
  let ex = DIS[0], pinned = null;
  const segs = () => [...code.querySelectorAll('.hx-seg')];
  const mark = pred => { code.classList.toggle('pick', !!pred); segs().forEach((s, i) => s.classList.toggle('on', !!pred && pred(ex.parts[i], i))); };
  const explainSeg = i => {
    const [txt, type] = ex.parts[i]; if (type === 'sp') return;
    let [t, d] = DIS_INFO[type];
    if (type === 'name') d += ' ' + ex.name;
    if (type === 'attr' && ex.attrs[txt]) d += ' ' + ex.attrs[txt];
    exp.innerHTML = `<b class="hx-et">${esc(t)}</b><code>${esc(txt.trim() || txt)}</code> : ${d}`;
    mark((p, j) => j === i);
  };
  const explainGroup = g => {
    const G = DIS_GROUPS.find(x => x[0] === g);
    const pred = g === '*' ? p => p[1] !== 'sp' : g === 'a' ? p => ['attr', 'eq', 'val'].includes(p[1]) : p => p[2] === g;
    if (!ex.parts.some(pred)) { exp.innerHTML = `<b class="hx-et">${G[1]}</b>Il n’y en a pas dans cet exemple ! ${g === 'f' || g === 'c' ? 'Une balise orpheline comme <code>&lt;img&gt;</code> n’a ni contenu ni fermante.' : ''}`; mark(null); return; }
    exp.innerHTML = `<b class="hx-et">${G[1]}</b>${G[2]}`; mark(pred);
  };
  const rest = () => { if (pinned === null) { exp.innerHTML = '<b class="hx-et">Survole ou clique un morceau</b>Chaque bout de la balise a un rôle. Tu peux aussi utiliser les boutons ci-dessus pour mettre un groupe en évidence.'; mark(null); } else pinned(); };
  const draw = () => {
    code.innerHTML = ex.parts.map(([t, type], i) => `<button type="button" class="hx-seg ${type === 'sp' ? 'sp' : ''} ${DIS_COL[type]}" data-i="${i}" ${type === 'sp' ? 'tabindex="-1" aria-hidden="true"' : ''}>${esc(t)}</button>`).join('');
    pinned = null; rest(); pv.render(ex.html, '.body{font:17px/1.4 system-ui,sans-serif;margin:12px}img{border-radius:12px;vertical-align:middle}');
  };
  code.addEventListener('mouseover', e => { const s = e.target.closest('.hx-seg'); if (s && !s.classList.contains('sp')) explainSeg(+s.dataset.i); });
  code.addEventListener('mouseleave', rest);
  code.addEventListener('focusin', e => { const s = e.target.closest('.hx-seg'); if (s) explainSeg(+s.dataset.i); });
  code.addEventListener('click', e => { const s = e.target.closest('.hx-seg'); if (!s || s.classList.contains('sp')) return; const i = +s.dataset.i; pinned = () => explainSeg(i); explainSeg(i); });
  el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { const g = b.dataset.g; pinned = () => explainGroup(g); explainGroup(g); });
  el.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { ex = DIS[+b.dataset.ex]; el.querySelectorAll('[data-ex]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  draw();
});

/* ======================================================================
   Widget 2 : les poupées russes (code -> boîtes imbriquées)
   options : code, caption, title
   ====================================================================== */
const INLINE = new Set(['a', 'strong', 'em', 'b', 'i', 'span', 'img', 'code', 'label', 'input', 'button', 'br', 'small', 'mark']);
PB.widget('html-boxes', (el, b) => {
  const t = document.createElement('template'); t.innerHTML = b.code;
  const build = (node, d, path) => [...node.childNodes].map(n => {
    if (n.nodeType === 3) { const s = n.textContent.replace(/\s+/g, ' ').trim(); return s ? `<span class="hx-txt">« ${esc(s.length > 42 ? s.slice(0, 40) + '…' : s)} »</span>` : ''; }
    if (n.nodeType !== 1) return '';
    const tag = n.tagName.toLowerCase(), p = path.concat(tag);
    return `<div class="hx-box ${INLINE.has(tag) ? 'inl' : ''}" data-d="${d % 6}" tabindex="0" data-path="${esc(p.join(' › '))}"><span class="hx-tl">${esc('<' + tag + '>')}</span>${build(n, d + 1, p)}</div>`;
  }).join('');
  el.innerHTML = `<div class="hx-wrap">${PB.codeBox(b.code, 'html', b.title || 'Le code')}
    <div><div class="hx-lab">Les mêmes balises vues comme des boîtes rangées les unes dans les autres</div><div class="hx-boxes">${build(t.content, 0, [])}</div></div>
    <div class="hx-path" aria-live="polite" data-status>${b.caption ? PB.rich(b.caption) : 'Survole une boîte (ou parcours-les avec la touche Tab) pour voir son chemin.'}</div></div>`;
  const out = el.querySelector("[data-status]");
  const show = box => {
    el.querySelectorAll('.hx-box.hl').forEach(x => x.classList.remove('hl'));
    if (!box) return;
    box.classList.add('hl');
    const parts = box.dataset.path.split(' › ');
    const kids = [...box.children].filter(x => x.classList.contains('hx-box')).map(x => x.querySelector('.hx-tl').textContent);
    out.innerHTML = `Chemin : <code>${esc(box.dataset.path)}</code> · parent : ${parts.length > 1 ? `<code>${esc('<' + parts[parts.length - 2] + '>')}</code>` : '<i>aucun (tout en haut)</i>'} · enfants : ${kids.length ? kids.map(k => `<code>${esc(k)}</code>`).join(' ') : '<i>aucun</i>'}`;
  };
  const boxes = el.querySelector('.hx-boxes');
  boxes.addEventListener('mouseover', e => show(e.target.closest('.hx-box')));
  boxes.addEventListener('focusin', e => show(e.target.closest('.hx-box')));
});

/* ======================================================================
   Widget 3 : remettre des lignes dans l'ordre
   options : lines (ordre correct), equiv (groupes d'index interchangeables), title, success
   ====================================================================== */
PB.widget('html-order', (el, b, ctx) => {
  const good = b.lines;
  const same = (pos, idx) => idx === pos || (b.equiv || []).some(g => g.includes(idx) && g.includes(pos));
  const shuffle = () => {
    let o, guard = 0;
    do { o = good.map((_, i) => i).sort(() => Math.random() - .5); guard++; } while (guard < 50 && o.filter((x, i) => same(i, x)).length > 2);
    return o;
  };
  let order = shuffle();
  el.innerHTML = `<div class="hx-wrap"><div class="hx-lab">${esc(b.title || 'Remets les lignes dans le bon ordre')}</div><ol class="hx-ord" data-list></ol>
    <div class="hx-row"><button type="button" class="btn small main" data-check>Vérifier</button><button type="button" class="btn small ghost" data-mix>Mélanger</button><span class="hx-msg" aria-live="polite" data-msg></span></div></div>`;
  const list = el.querySelector('[data-list]'), msg = el.querySelector('[data-msg]');
  let marks = null;
  const draw = (focus) => {
    list.innerHTML = order.map((idx, pos) => `<li class="${marks ? (same(pos, idx) ? 'ok' : 'ko') : ''}"><pre>${PB.hl(good[idx], 'html')}</pre>
      <button type="button" class="hx-ib" data-up="${pos}" aria-label="Monter la ligne ${pos + 1}" ${pos === 0 ? 'disabled' : ''}>↑</button>
      <button type="button" class="hx-ib" data-down="${pos}" aria-label="Descendre la ligne ${pos + 1}" ${pos === order.length - 1 ? 'disabled' : ''}>↓</button></li>`).join('');
    if (focus) { const f = list.querySelector(focus); if (f && !f.disabled) f.focus(); else { const alt = list.querySelector(focus.replace(/up|down/, m => m === 'up' ? 'down' : 'up')); if (alt) alt.focus(); } }
  };
  list.addEventListener('click', e => {
    const bt = e.target.closest('button'); if (!bt) return;
    const up = bt.dataset.up !== undefined, pos = +(up ? bt.dataset.up : bt.dataset.down), to = up ? pos - 1 : pos + 1;
    if (to < 0 || to >= order.length) return;
    [order[pos], order[to]] = [order[to], order[pos]]; marks = null; msg.textContent = '';
    draw(`[data-${up ? 'up' : 'down'}="${to}"]`);
  });
  el.querySelector('[data-check]').onclick = e => {
    marks = true; draw();
    const n = order.filter((idx, pos) => same(pos, idx)).length;
    if (n === good.length) {
      msg.textContent = b.success || 'Parfait, tout est à sa place !';
      PB.celebrate(e.currentTarget);
      try { PB.state().quiz[ctx.key] = 1; PB.save(); } catch (err) { /* rien */ }
    } else msg.textContent = `${n} ligne${n > 1 ? 's' : ''} sur ${good.length} à la bonne place. Les bordures roses sont à déplacer.`;
  };
  el.querySelector('[data-mix]').onclick = () => { order = shuffle(); marks = null; msg.textContent = ''; draw(); };
  draw();
});

/* ======================================================================
   Widget 4 : le plan des titres (éditeur + sommaire en direct)
   ====================================================================== */
PB.widget('html-outline', (el, b) => {
  el.innerHTML = `<div class="hx-wrap"><div class="hx-2"><div><div class="hx-lab">Ton HTML (modifie-le)</div><div data-ed></div></div>
    <div><div class="hx-lab">Le plan que voit un lecteur d’écran (ou Google)</div><ol class="hx-ol" data-out></ol><p class="hx-msg" aria-live="polite" data-msg style="margin-top:8px"></p></div></div>
    <div class="hx-row"><button type="button" class="btn small ghost" data-reset>Remettre l’exemple</button></div></div>`;
  const out = el.querySelector('[data-out]'), msg = el.querySelector('[data-msg]');
  const upd = v => {
    const t = document.createElement('template'); t.innerHTML = v;
    const hs = [...t.content.querySelectorAll('h1,h2,h3,h4,h5,h6')];
    let prev = 0, pb = 0, h1 = 0;
    out.innerHTML = hs.map(h => {
      const l = +h.tagName[1]; const w = [];
      if (l === 1) { h1++; if (h1 > 1) w.push('un 2e h1'); }
      if (prev === 0 && l !== 1) w.push('la page devrait commencer par un h1');
      else if (prev && l > prev + 1) w.push(`niveau sauté : h${prev} → h${l}`);
      pb += w.length; prev = l;
      return `<li style="padding-left:${(l - 1) * 20}px"><span class="tag">h${l}</span><span>${esc(h.textContent.trim() || '(vide)')}</span>${w.map(x => `<span class="hx-warn">${esc(x)}</span>`).join('')}</li>`;
    }).join('') || '<li class="muted">Aucun titre pour l’instant.</li>';
    msg.style.color = pb ? 'var(--pink)' : 'var(--mint)';
    msg.textContent = !hs.length ? '' : pb ? `${pb} souci${pb > 1 ? 's' : ''} dans le plan. Corrige le HTML.` : 'Plan impeccable : un seul h1, aucun niveau sauté.';
  };
  const ed = PB.editor(el.querySelector('[data-ed]'), { lang: 'html', value: b.code, onInput: upd, minLines: 8 });
  el.querySelector('[data-reset]').onclick = () => { ed.value = b.code; upd(b.code); };
  upd(b.code);
});

/* ======================================================================
   Widget 5 : étiqueter les zones d'une maquette avec la bonne balise
   ====================================================================== */
const ZTAGS = ['header', 'nav', 'main', 'section', 'article', 'aside', 'footer', 'div'];
const ZWHY = {
  header: 'l’en-tête du site : logo, titre, souvent le menu.',
  nav: 'le bloc de liens de navigation principale.',
  main: 'le contenu principal, unique sur la page.',
  article: 'un contenu autonome qui aurait du sens seul (une fiche de chat, un billet de blog).',
  aside: 'un contenu complémentaire, à côté du sujet principal.',
  footer: 'le pied de page : contact, mentions légales, réseaux.',
};
PB.widget('html-zones', (el, b, ctx) => {
  const want = { z1: 'header', z2: 'nav', z3: 'main', z4: 'article', z5: 'article', z6: 'article', z7: 'aside', z8: 'footer' };
  const names = { z1: 'le haut de page', z2: 'le menu', z3: 'la zone principale', z4: 'la carte 1', z5: 'la carte 2', z6: 'la carte 3', z7: 'l’encadré de droite', z8: 'le bas de page' };
  const zb = z => `<button type="button" class="hx-zb" data-z="${z}" aria-pressed="false" aria-label="Choisir la balise pour ${names[z]}">?</button>`;
  const lines = n => Array.from({ length: n }, (_, i) => `<div class="hx-sk" style="width:${[90, 70, 80, 55][i % 4]}%"></div>`).join('');
  el.innerHTML = `<div class="hx-wrap">
    <p style="margin:0">1. Clique sur un <b>?</b> pour choisir une zone. 2. Clique sur la balise qui lui correspond. Une maquette de refuge, huit zones.</p>
    <div class="hx-wf">
      <div class="hx-z" data-zone="z1">${zb('z1')}<div class="hx-hd"><span class="hx-logo"></span><b style="font-family:var(--display)">Refuge des Pattes</b>
        <div class="hx-z" data-zone="z2" style="flex:1 1 180px">${zb('z2')}<div><span class="hx-pill"></span><span class="hx-pill"></span><span class="hx-pill"></span></div></div></div></div>
      <div class="hx-mid">
        <div class="hx-z" data-zone="z3">${zb('z3')}<div class="hx-sk" style="height:14px;width:60%;background:var(--soft)"></div>
          <div class="hx-cards">${['z4', 'z5', 'z6'].map(z => `<div class="hx-z" data-zone="${z}">${zb(z)}<div style="aspect-ratio:4/3;border-radius:8px;background:var(--tang-bg)"></div>${lines(2)}</div>`).join('')}</div></div>
        <div class="hx-z" data-zone="z7">${zb('z7')}<b style="font-size:14px">Le saviez-vous ?</b>${lines(3)}</div>
      </div>
      <div class="hx-z" data-zone="z8">${zb('z8')}${lines(1)}</div>
    </div>
    <div class="hx-row" role="group" aria-label="Balises">${ZTAGS.map(t => `<button type="button" class="chip" data-t="${t}" style="font-family:var(--mono)">${esc('<' + t + '>')}</button>`).join('')}</div>
    <div class="hx-row"><button type="button" class="btn small main" data-check>Vérifier</button><button type="button" class="btn small ghost" data-clear>Tout effacer</button></div>
    <div class="hx-msg" aria-live="polite" data-msg></div></div>`;
  const got = {}; let sel = null;
  const msg = el.querySelector('[data-msg]');
  const zoneEl = z => el.querySelector(`[data-zone="${z}"]`);
  const select = z => {
    sel = z;
    el.querySelectorAll('.hx-zb').forEach(x => x.setAttribute('aria-pressed', x.dataset.z === z));
    el.querySelectorAll('.hx-z').forEach(x => x.classList.toggle('sel', x.dataset.zone === z));
    msg.textContent = z ? `Zone choisie : ${names[z]}. Quelle balise ?` : '';
  };
  el.querySelectorAll('.hx-zb').forEach(x => x.onclick = e => { e.stopPropagation(); select(x.dataset.z); });
  el.querySelectorAll('.hx-z').forEach(x => x.addEventListener('click', e => { if (e.target.closest('.hx-z') === x && !e.target.closest('button')) select(x.dataset.zone); }));
  el.querySelectorAll('[data-t]').forEach(x => x.onclick = () => {
    if (!sel) { msg.textContent = 'Choisis d’abord une zone en cliquant sur un « ? ».'; return; }
    got[sel] = x.dataset.t;
    el.querySelector(`.hx-zb[data-z="${sel}"]`).textContent = '<' + x.dataset.t + '>';
    zoneEl(sel).classList.remove('good', 'bad');
    const next = Object.keys(want).find(z => !got[z]);
    select(next || null);
    if (!next) msg.textContent = 'Tout est étiqueté : clique sur « Vérifier ».';
  });
  el.querySelector('[data-clear]').onclick = () => { for (const z in want) { delete got[z]; el.querySelector(`.hx-zb[data-z="${z}"]`).textContent = '?'; zoneEl(z).classList.remove('good', 'bad'); } select(null); };
  el.querySelector('[data-check]').onclick = e => {
    let ok = 0; const tips = [];
    for (const z in want) {
      const g = got[z] === want[z]; ok += g;
      zoneEl(z).classList.toggle('good', g); zoneEl(z).classList.toggle('bad', !g && !!got[z]);
      if (!g && got[z] && !tips.includes(want[z])) tips.push(want[z]);
    }
    select(null);
    if (ok === 8) { msg.innerHTML = 'Les 8 zones sont justes. Tu viens de faire le « balisage sémantique » d’une maquette !'; PB.celebrate(e.currentTarget); try { PB.state().quiz[ctx.key] = 1; PB.save(); } catch (err) { /* rien */ } }
    else msg.innerHTML = `${ok} sur 8.` + (tips.length ? ' Rappel : ' + tips.slice(0, 2).map(t => `<code>&lt;${t}&gt;</code> = ${ZWHY[t]}`).join(' ') : ' Il reste des zones sans balise.');
  };
});

/* ======================================================================
   Widget 6 : ce qu'entend un lecteur d'écran (soupe de div vs sémantique)
   ====================================================================== */
const SR_CSS = `.body{margin:0;font:16px/1.4 system-ui,sans-serif;background:#fffaf6;color:#2a1a33;padding:10px}
.top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;background:#ff7a45;padding:8px 12px;border-radius:12px}
.logo{font-weight:800;margin:0}
.menu ul{list-style:none;margin:0;padding:0;display:flex;gap:12px}
.menu span,.menu a{color:#2a1a33;text-decoration:underline;margin-left:10px}
.menu li a{margin:0}
main{display:block}
.titre{font-size:20px;font-weight:800;margin:14px 0 8px}
.carte{display:flex;gap:12px;align-items:center;border:2px solid #2a1a33;border-radius:14px;padding:10px;background:#fff}
.carte img{width:72px;height:72px;border-radius:10px}
.nom{font-size:17px;font-weight:800;margin:0 0 6px}
.bouton{display:inline-block;font:inherit;font-weight:700;background:#3fd8b0;border:2px solid #2a1a33;border-radius:99px;padding:5px 14px;cursor:pointer;color:#2a1a33}`;
const SR = {
  soup: {
    code: `<div class="top">
  <div class="logo">Refuge des Pattes</div>
  <div class="menu">
    <span>Accueil</span> <span>Adopter</span> <span>Contact</span>
  </div>
</div>
<div class="titre">Nos chats à adopter</div>
<div class="carte">
  <img src="biscotte.png">
  <div>
    <div class="nom">Biscotte</div>
    <div class="bouton">Adopter Biscotte</div>
  </div>
</div>`,
    say: [
      ['« Refuge des Pattes »', 'Du texte, rien de plus.'],
      ['« Accueil » « Adopter » « Contact »', 'Trois bouts de texte : ce ne sont ni des liens, ni un menu.'],
      ['« Nos chats à adopter »', 'Pas annoncé comme un titre : impossible d’y sauter.'],
      ['« biscotte.png » ou « image »', 'Pas de alt : certains lecteurs épellent le nom du fichier.'],
      ['« Biscotte »', 'Encore du texte.'],
      ['« Adopter Biscotte »', 'Pas un bouton : ni annoncé, ni atteignable avec la touche Tab.'],
    ],
    sum: 'Repères : aucun · Titres : 0 · Liens : 0 · Atteignables au clavier : 0',
  },
  sem: {
    code: `<header class="top">
  <p class="logo">Refuge des Pattes</p>
  <nav class="menu">
    <ul>
      <li><a href="#">Accueil</a></li>
      <li><a href="#">Adopter</a></li>
      <li><a href="#">Contact</a></li>
    </ul>
  </nav>
</header>
<main>
  <h1 class="titre">Nos chats à adopter</h1>
  <article class="carte">
    <img src="biscotte.png" alt="Biscotte, chatte rousse, roulée en boule">
    <div>
      <h2 class="nom">Biscotte</h2>
      <button class="bouton" type="button">Adopter Biscotte</button>
    </div>
  </article>
</main>`,
    say: [
      ['« Bannière »', 'Le header devient un repère : on peut y sauter directement.'],
      ['« Navigation, liste, 3 éléments »', 'On sait tout de suite combien il y a de liens.'],
      ['« Lien, Accueil » …', 'Chaque lien est annoncé et atteignable au clavier.'],
      ['« Principal »', 'Le main : on peut « sauter le menu » et arriver ici.'],
      ['« Titre, niveau 1, Nos chats à adopter »', 'Navigation par titres possible (touche H dans NVDA ou JAWS).'],
      ['« Image, Biscotte, chatte rousse, roulée en boule »', 'Le alt décrit l’image.'],
      ['« Titre, niveau 2, Biscotte »', 'Le plan de la page est clair.'],
      ['« Bouton, Adopter Biscotte »', 'Annoncé comme bouton, activable avec Entrée ou Espace.'],
    ],
    sum: 'Repères : bannière, navigation, principal · Titres : 2 · Liens : 3 · Atteignables au clavier : 4',
  },
};
PB.widget('html-sr', (el) => {
  el.innerHTML = `<div class="hx-wrap">
    <div class="hx-row" role="group" aria-label="Version"><button type="button" class="chip" aria-pressed="true" data-v="soup">Version « soupe de div »</button><button type="button" class="chip" aria-pressed="false" data-v="sem">Version sémantique</button></div>
    <div class="hx-2"><div><div class="hx-lab">Ce que voient les yeux</div><div class="hx-mini" data-pv></div></div>
    <div><div class="hx-lab">Ce qu’entend un lecteur d’écran (en gros)</div><ol class="hx-sr" data-say></ol></div></div>
    <p class="hx-msg" data-sum style="margin:0"></p>
    <details><summary style="cursor:pointer;font-weight:800;min-height:44px;display:flex;align-items:center">Voir le code de cette version</summary><div data-code></div></details></div>`;
  const pv = PB.preview(el.querySelector('[data-pv]'));
  const set = v => {
    const d = SR[v];
    el.querySelectorAll('[data-v]').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === v));
    pv.render(d.code, SR_CSS);
    el.querySelector('[data-say]').innerHTML = d.say.map(s => `<li class="${v === 'sem' ? 'good' : 'bad'}"><b>${esc(s[0])}</b><small>${esc(s[1])}</small></li>`).join('');
    el.querySelector('[data-sum]').textContent = d.sum;
    el.querySelector('[data-code]').innerHTML = PB.codeBox(d.code, 'html');
  };
  el.querySelectorAll('[data-v]').forEach(x => x.onclick = () => set(x.dataset.v));
  set('soup');
});

/* ======================================================================
   Widget 7 : chasse aux erreurs (cliquer les lignes fautives)
   ====================================================================== */
const BUGS = [
  ['<h1>Le refuge des Pattes</h1>', 0, 'Correct.'],
  ['<h2>Nos chats</h3>', 1, 'Ouvert en h2, fermé en h3 : la fermante doit avoir le même nom que l’ouvrante.'],
  ['<img src="minuit.jpg">', 1, 'Il manque l’attribut alt : c’est une erreur pour le validateur, et un trou pour les lecteurs d’écran.'],
  ['<p>Minuit adore <em>les <strong>boîtes</em></strong>.</p>', 1, 'Imbrication croisée : la dernière ouverte (strong) doit être la première fermée.'],
  ['<p>Il a 5 ans.<br>Il est très doux.</p>', 0, 'Correct : <br> est une balise orpheline, pas besoin de </br>.'],
  ['<a href="adoption.html>Adopter Minuit</a>', 1, 'Guillemet fermant oublié après adoption.html : le navigateur avale la suite comme si c’était l’adresse.'],
  ['<img src="pelote.png" alt="">', 0, 'Correct : alt vide = image décorative, le lecteur d’écran l’ignore.'],
  ['<label for="email">E-mail</label> <input type="email" id="mail">', 1, 'Le for du label (« email ») ne correspond pas à l’id du champ (« mail ») : ils ne sont pas reliés.'],
  ['<ul><li>Croquettes</li><li>Litière</li></ul>', 0, 'Correct.'],
  ['<li>Pelotes</li>', 1, 'Un li tout seul : il doit toujours être dans un ul ou un ol.'],
];
PB.widget('html-bugs', (el, b, ctx) => {
  el.innerHTML = `<div class="hx-wrap"><p style="margin:0">Ce code contient <b>${BUGS.filter(l => l[1]).length} erreurs</b>. Clique sur chaque ligne fautive pour la marquer, puis vérifie. Attention aux pièges : certaines lignes un peu bizarres sont parfaitement valides.</p>
    <ol class="hx-bugs">${BUGS.map((l, i) => `<li><button type="button" aria-pressed="false" data-i="${i}"><span class="n">${i + 1}</span><span class="c">${PB.hl(l[0], "html")}</span></button><div class="why" hidden></div></li>`).join('')}</ol>
    <div class="hx-row"><button type="button" class="btn small main" data-check>Vérifier</button><button type="button" class="btn small ghost" data-clear>Effacer</button><span class="hx-msg" aria-live="polite" data-msg></span></div></div>`;
  const btns = [...el.querySelectorAll('.hx-bugs button')], msg = el.querySelector('[data-msg]');
  btns.forEach(x => x.onclick = () => x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') !== 'true'));
  el.querySelector('[data-clear]').onclick = () => { btns.forEach(x => { x.setAttribute('aria-pressed', 'false'); x.parentNode.className = ''; x.nextElementSibling.hidden = true; }); msg.textContent = ''; };
  el.querySelector('[data-check]').onclick = e => {
    let ok = 0;
    btns.forEach((x, i) => {
      const flagged = x.getAttribute('aria-pressed') === 'true', bug = !!BUGS[i][1];
      const right = flagged === bug; ok += right;
      x.parentNode.className = right ? 'ok' : 'ko';
      const why = x.nextElementSibling; why.hidden = !(bug || flagged); why.textContent = (right ? '' : bug ? 'Erreur ratée. ' : 'Fausse alerte. ') + BUGS[i][2];
    });
    if (ok === BUGS.length) { msg.textContent = `Les ${BUGS.filter(l => l[1]).length} erreurs trouvées, sans fausse alerte. Œil de lynx !`; PB.celebrate(e.currentTarget); try { PB.state().quiz[ctx.key] = 1; PB.save(); } catch (err) { /* rien */ } }
    else msg.textContent = `${ok} ligne${ok > 1 ? 's' : ''} sur ${BUGS.length} bien jugée${ok > 1 ? 's' : ''}. Lis les explications sous les lignes.`;
  };
});

const L = []; // les leçons, dans l'ordre

/* ======================================================================
   Leçon 1 : les balises
   ====================================================================== */
L.push({
  id: 'html-balises', title: 'Les balises, briques du HTML', minutes: 12,
  summary: 'Ouvrante, fermante, attributs, imbrication, orphelines, commentaires : la grammaire de base, une fois pour toutes.',
  blocks: [
    { t: 'p', html: 'HTML veut dire <i>HyperText Markup Language</i> : un langage de <b>balisage</b>. Ce n’est pas un langage de programmation (pas de calcul, pas de « si… alors »). Son seul travail : <b>étiqueter</b> chaque morceau de contenu pour dire au navigateur ce que c’est. « Ceci est un titre », « ceci est un lien », « ceci est une image ».' },
    { t: 'p', html: 'Ces étiquettes s’appellent des [[balise|balises]]. Commence par en disséquer une : survole ou clique chaque morceau.' },
    { t: 'widget', name: 'html-dissect' },
    { t: 'h', text: 'La règle de base : ouvrir, puis fermer' },
    { t: 'p', html: `La plupart des balises vont par deux : une <b>ouvrante</b> ${C('<p>')} et une <b>fermante</b> ${C('</p>')}, avec le contenu au milieu. L’ensemble forme un [[élément]].` },
    { t: 'code', lang: 'html', code: '<h1>Le refuge des Pattes</h1>\n<p>Douze chats attendent une famille.</p>\n<a href="adoption.html">Adopter un chat</a>' },
    { t: 'p', html: `Les [[attribut|attributs]] ajoutent des réglages : ${C('href')} pour la destination d’un lien, ${C('src')} pour le fichier d’une image, ${C('class')} et ${C('id')} pour donner un nom à un élément. Ils se placent toujours <b>dans la balise ouvrante</b>, jamais dans la fermante.` },
    { t: 'dev', html: 'Un dev dira « mets une balise <i>p</i> » ou « l’élément <i>p</i> » sans faire la différence : c’est normal. Le mot exact pour <code>&lt;p&gt;…&lt;/p&gt;</code> en entier est <b>élément</b>. On prononce les balises par leur nom : « un h1 », « une div », « un a », « un ul-li ». Et tu entendras souvent « le markup » ou « le balisage » pour parler du HTML d’une page.' },
    { t: 'h', text: 'Les poupées russes : l’imbrication' },
    { t: 'p', html: 'Une balise peut en contenir d’autres, qui en contiennent d’autres… comme des poupées russes. On parle d’[[imbrication]], et de relations familiales : <b>parent</b>, <b>enfant</b>, <b>frères et sœurs</b> (éléments côte à côte dans le même parent).' },
    { t: 'widget', name: 'html-boxes', code: '<article>\n  <h2>Biscotte</h2>\n  <p>Chatte <strong>rousse</strong>, 3 ans.</p>\n  <p>Adore les <em>cartons</em>.</p>\n</article>' },
    { t: 'warn', html: `La règle d’or : <b>la dernière balise ouverte est la première fermée</b>. Une poupée doit être refermée avant celle qui la contient.<br>Juste : ${C('<p>Très <strong>doux</strong></p>')}<br>Faux (balises croisées) : ${C('<p>Très <strong>doux</p></strong>')}` },
    { t: 'h', text: 'Les balises orphelines' },
    { t: 'p', html: `Certaines balises n’ont <b>pas de contenu</b>, donc pas de fermante : ce sont les balises [[balise orpheline|orphelines]] (« éléments vides » dans la doc officielle). Les plus courantes : ${C('<img>')} (image), ${C('<br>')} (retour à la ligne), ${C('<hr>')} (séparation thématique), ${C('<input>')} (champ de formulaire), ${C('<meta>')} et ${C('<link>')} (infos dans le head).` },
    { t: 'tip', html: `Tu verras parfois ${C('<br />')} ou ${C('<img … />')} avec une barre à la fin. C’est un héritage d’un vieux cousin du HTML (le XHTML). En HTML moderne, c’est <b>autorisé mais inutile</b>. Par contre, en React (JSX), cette barre est obligatoire : tu la croiseras donc chez les devs front.` },
    { t: 'h', text: 'Commentaires et indentation' },
    { t: 'p', html: `Un [[commentaire HTML|commentaire]] s’écrit entre ${C('<!--')} et ${C('-->')}. Le navigateur l’ignore complètement : c’est un post-it pour les humains qui lisent le code.` },
    { t: 'p', html: 'L’<b>indentation</b> (les espaces en début de ligne) montre visuellement qui est dans qui. Le navigateur s’en moque, mais tes collègues (et toi dans trois semaines) non. Convention courante : 2 espaces par niveau. Essaie : ajoute des espaces ou des retours à la ligne dans le texte, l’aperçu ne bouge pas.' },
    { t: 'demo', html: '<!-- Ce commentaire est invisible dans l’aperçu -->\n<p>Plusieurs      espaces\n   et des retours à la ligne\n   ne changent rien.</p>\n<p>Pour aller à la ligne<br>il faut une balise br.</p>', caption: 'Le navigateur fusionne les espaces et retours à la ligne en un seul espace.' },
    { t: 'quiz', q: 'Laquelle de ces lignes est correctement imbriquée ?', choices: [C('<p><em>Minuit dort</p></em>'), C('<p><em>Minuit dort</em></p>'), C('<em><p>Minuit dort</em></p>'), C('<p><em>Minuit dort</p>')], answer: 1, explain: 'On ouvre p, puis em ; on ferme donc em d’abord, puis p. La dernière ouverte est la première fermée.' },
    { t: 'quiz', q: 'Lesquelles sont des balises orphelines (sans fermante) ?', choices: [C('<img>'), C('<p>'), C('<br>'), C('<input>'), C('<a>')], answer: [0, 2, 3], explain: 'img, br et input n’ont pas de contenu, donc pas de fermante. p et a entourent du contenu : ils se ferment.' },
    { t: 'fill', q: `Quelle est la balise fermante de ${C('<strong>')} ?`, answer: ['</strong>'], placeholder: '</…>' },
    { t: 'ex', id: 'p1', title: 'Ton premier élément', task: `Écris un paragraphe (balise ${C('<p>')}) qui contient la phrase « Biscotte adore les cartons. » sous le commentaire.`,
      html: '<!-- Écris ton paragraphe sous ce commentaire -->\n\n', lines: 4,
      checks: [
        { label: `Il y a un élément ${C('<p>')}`, test: u => u.count('p') >= 1 },
        { label: 'Le paragraphe parle de cartons', test: u => u.$$('p').some(p => hasText(u, p, 'carton')) },
        { label: `La balise est fermée par ${C('</p>')}`, test: u => u.has(/<p(\s[^>]*)?>[\s\S]*?<\/p>/i, 'html') },
      ],
      hint: 'Une ouvrante, le texte, une fermante avec un slash : &lt;p&gt;…&lt;/p&gt;.',
      solution: { html: '<!-- Écris ton paragraphe sous ce commentaire -->\n<p>Biscotte adore les cartons.</p>\n' },
      success: 'Ton tout premier élément HTML !' },
    { t: 'ex', id: 'strong', title: 'Mettre un mot en valeur', task: `Entoure uniquement le mot « croquettes » avec la balise ${C('<strong>')} (qui signale un mot important). Le reste de la phrase ne doit pas bouger.`,
      html: '<p>Biscotte réclame ses croquettes à 6 h du matin.</p>', lines: 3,
      checks: [
        { label: `Un ${C('<strong>')} est dans le paragraphe`, test: u => !!u.$('p strong') },
        { label: `Le ${C('<strong>')} contient seulement « croquettes »`, test: u => nrm(u.text(u.$('strong'))) === 'croquettes' },
        { label: 'La phrase est intacte', test: u => nrm(u.text(u.$('p'))) === nrm('Biscotte réclame ses croquettes à 6 h du matin.') },
      ],
      hint: 'Place &lt;strong&gt; juste avant le mot et &lt;/strong&gt; juste après, à l’intérieur du paragraphe.',
      solution: { html: '<p>Biscotte réclame ses <strong>croquettes</strong> à 6 h du matin.</p>' } },
    { t: 'ex', id: 'croise', title: 'Répare les poupées russes', task: 'Les balises de ce paragraphe se croisent. Remets-les dans le bon ordre de fermeture, puis ajoute au-dessus un <b>commentaire HTML</b> (le texte que tu veux) qui explique ta correction.',
      html: '<p>Minuit est <em>très <strong>timide</em></strong> avec les inconnus.</p>', lines: 4,
      checks: [
        { label: `${C('</strong>')} est fermée avant ${C('</em>')}`, test: u => u.has(/<\/strong>\s*<\/em>/i, 'html') && !u.has(/<\/em>\s*<\/strong>/i, 'html') },
        { label: '« timide » est toujours en strong, dans le em', test: u => hasText(u, u.$('em strong'), 'timide') },
        { label: 'Il y a un commentaire HTML', test: u => u.has(/<!--[\s\S]*?-->/, 'html') },
      ],
      hint: 'On a ouvert em puis strong : on ferme donc strong, puis em. Un commentaire commence par &lt;!-- et finit par --&gt;.',
      solution: { html: '<!-- strong est fermé avant em -->\n<p>Minuit est <em>très <strong>timide</strong></em> avec les inconnus.</p>' } },
  ],
});

/* ======================================================================
   Leçon 2 : le squelette
   ====================================================================== */
const SKEL = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Refuge des Pattes – Adoption de chats à Lyon</title>
  <meta name="description" content="Adoptez un chat au refuge des Pattes, à Lyon.">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Bienvenue au refuge des Pattes</h1>
  <p>Douze chats attendent une famille.</p>
</body>
</html>`;
const BROWSER_SVG = `<div class="hx-fig"><svg viewBox="0 0 440 304" role="img" aria-label="Une fenêtre de navigateur : le title s’affiche dans l’onglet, le contenu du body dans la page.">
  <rect x="10" y="10" width="420" height="256" rx="16" fill="#fff" stroke="#1d1a1f" stroke-width="2.5"/>
  <path d="M10 60 H430" stroke="#1d1a1f" stroke-width="2.5"/>
  <path d="M30 60 V30 a8 8 0 0 1 8 -8 H200 a8 8 0 0 1 8 8 V60" fill="#ffe6d9" stroke="#1d1a1f" stroke-width="2.5"/>
  <text x="44" y="47" font-family="Figtree,system-ui,sans-serif" font-weight="700" font-size="16" fill="#1d1a1f">Refuge des Pattes…</text>
  <rect x="34" y="82" width="250" height="22" rx="6" fill="#ff7a45"/><rect x="34" y="118" width="360" height="12" rx="6" fill="#eee"/><rect x="34" y="140" width="320" height="12" rx="6" fill="#eee"/>
  <rect x="34" y="166" width="120" height="80" rx="10" fill="#ffd6c2" stroke="#1d1a1f" stroke-width="2"/><rect x="170" y="176" width="200" height="12" rx="6" fill="#eee"/><rect x="170" y="198" width="160" height="12" rx="6" fill="#eee"/>
  <path d="M212 34 C 250 12, 290 12, 310 26" fill="none" stroke="#ff7a45" stroke-width="3" stroke-dasharray="5 5"/>
  <text x="316" y="42" font-family="JetBrains Mono,monospace" font-weight="600" font-size="18" fill="#d9531f">&lt;title&gt;</text>
  <text x="220" y="296" text-anchor="middle" font-family="Figtree,system-ui,sans-serif" font-weight="700" font-size="19" fill="currentColor">&lt;body&gt; = tout ce qui s’affiche</text>
</svg><div class="hx-coul"><code>&lt;head&gt;</code><span>Invisible : encodage, réglages mobile, lien vers le CSS, description…</span><b>En coulisses</b></div></div>`;
L.push({
  id: 'html-squelette', title: 'Le squelette d’une page', minutes: 10,
  summary: 'Doctype, html, head, body : les quelques lignes que toute page web possède, et pourquoi chacune compte.',
  blocks: [
    { t: 'p', html: 'Toute page HTML complète a le même squelette. Le voici, pour la page d’accueil d’un refuge :' },
    { t: 'code', lang: 'html', code: SKEL, title: 'index.html' },
    { t: 'p', html: 'Elle se coupe en deux grandes parties : le [[head]] (les coulisses, invisibles) et le [[body]] (la scène, tout ce qui s’affiche).' },
    { t: 'html', html: BROWSER_SVG },
    { t: 'h', text: 'Ligne par ligne' },
    { t: 'table', head: ['Ligne', 'À quoi elle sert'], rows: [
      [C('<!DOCTYPE html>'), 'Dit au navigateur « c’est du HTML moderne ». Sans elle, il passe en mode de compatibilité avec les très vieux sites (le « quirks mode ») et l’affichage peut partir en vrille. Toujours en toute première ligne.'],
      [C('<html lang="fr">'), 'La racine qui contient tout. <code>lang</code> indique la langue : les lecteurs d’écran prononcent le texte avec le bon accent, les traducteurs automatiques savent quoi faire.'],
      [C('<head>'), 'Les informations <b>sur</b> la page (les [[métadonnées]]), pas affichées.'],
      [C('<meta charset="utf-8">'), 'L’encodage des caractères. Sans lui, les accents peuvent s’afficher en « Ã© ». À mettre en premier dans le head.'],
      [C('<meta name="viewport" …>'), 'Indispensable pour le mobile : « adapte la largeur à l’écran ». Sans lui, le téléphone affiche la page comme un écran d’ordinateur d’environ 980 px, en tout petit.'],
      [C('<title>'), 'Le titre de l’onglet, des favoris et du lien bleu dans les résultats Google. Unique et descriptif pour chaque page.'],
      [C('<meta name="description">'), 'Le petit résumé que Google peut afficher sous le titre dans ses résultats.'],
      [C('<link rel="stylesheet">'), 'Relie la feuille de style CSS. On y relie aussi l’icône d’onglet (<code>rel="icon"</code>).'],
      [C('<body>'), 'Tout le contenu visible : titres, textes, images, liens, formulaires…'],
    ] },
    { t: 'tip', html: 'Dans VS Code, tape <code>!</code> puis la touche Tab dans un fichier <code>.html</code> vide : l’outil [[Emmet]] écrit tout le squelette pour toi. Pense juste à remplacer <code>lang="en"</code> par <code>lang="fr"</code>.' },
    { t: 'p', html: `Et le JavaScript ? Il se relie avec ${C('<script src="app.js" defer></script>')}, soit dans le head avec <code>defer</code> (pour qu’il attende que la page soit lue), soit juste avant ${C('</body>')}. Tu le verras dans le chapitre JavaScript.` },
    { t: 'warn', html: 'Les aperçus de ce site n’affichent que le contenu du <b>body</b>, comme une page sans ses coulisses. Le head ne produit rien de visible de toute façon : c’est le cas aussi dans un vrai navigateur (à part le titre dans l’onglet).' },
    { t: 'h', text: 'À toi de remonter le squelette' },
    { t: 'widget', name: 'html-order', id: 'ordre', title: 'Remets ces lignes dans l’ordre (boutons ↑ ↓)', equiv: [[4, 5]], success: 'Squelette parfait : le doctype en haut, le head avant le body, tout bien fermé.',
      lines: ['<!DOCTYPE html>', '<html lang="fr">', '<head>', '  <meta charset="utf-8">', '  <meta name="viewport" content="width=device-width, initial-scale=1">', '  <title>Refuge des Pattes</title>', '</head>', '<body>', '  <h1>Bienvenue au refuge</h1>', '</body>', '</html>'] },
    { t: 'ux', html: 'Le <code>&lt;title&gt;</code> est un vrai sujet UX : c’est la première chose qu’annonce un lecteur d’écran à l’ouverture de la page, et ce qui distingue tes 12 onglets ouverts. Mets l’info spécifique d’abord : « Adopter Caramel – Refuge des Pattes » plutôt que « Refuge des Pattes – Adopter Caramel ».' },
    { t: 'dev', html: 'Phrases à connaître : « c’est dans le <b>head</b> », « il manque la <b>balise méta viewport</b> » (si le site est tout petit sur mobile), « ajoute une <b>méta description</b> » (SEO), « le <b>favicon</b> » (l’icône d’onglet). Quand un dev dit « le DOCTYPE », il parle de la toute première ligne.' },
    { t: 'quiz', q: `Où apparaît le texte de la balise ${C('<title>')} ?`, choices: ['Tout en haut de la page, en gros', 'Dans l’onglet du navigateur', 'Dans les résultats de recherche Google', 'Nulle part'], answer: [1, 2], explain: 'Le title ne s’affiche pas dans la page : il apparaît dans l’onglet, les favoris, et comme titre cliquable dans les résultats de recherche. Le gros titre visible, c’est le h1 dans le body.' },
    { t: 'quiz', q: 'Une page s’affiche en minuscule sur téléphone, comme une version ordinateur rétrécie. Que lui manque-t-il probablement ?', choices: [C('<meta charset="utf-8">'), C('<meta name="viewport" content="width=device-width, initial-scale=1">'), C('<!DOCTYPE html>'), C('<title>')], answer: 1, explain: 'Sans viewport, le navigateur mobile simule un écran d’environ 980 px de large puis réduit le tout. C’est LA ligne du responsive.' },
    { t: 'fill', q: `Complète pour une page en français : ${C('<html lang="…">')}`, answer: ['fr', '"fr"', "'fr'", 'fr-FR', '"fr-FR"', 'fr-CA', 'fr-BE', 'fr-CH'], placeholder: 'code de langue', explain: '<code>fr</code> suffit. <code>fr-FR</code> (français de France), <code>fr-CA</code> (Québec), <code>fr-BE</code> ou <code>fr-CH</code> sont aussi valides.' },
    { t: 'ex', id: 'skel', title: 'Complète le squelette', task: 'Ce squelette est incomplet. Ajoute le doctype, la langue française, l’encodage UTF-8, la ligne viewport et un titre d’onglet.',
      html: '<html>\n<head>\n  <title></title>\n</head>\n<body>\n  <p>Bienvenue au refuge des Pattes !</p>\n</body>\n</html>', lines: 11,
      checks: [
        { label: 'La 1re ligne est le doctype', test: u => /^\s*<!doctype html\s*>/i.test(u.src.html) },
        { label: `${C('<html>')} a l’attribut lang en français`, test: u => u.has(/<html[^>]*\slang\s*=\s*["']?fr\b/i, 'html') },
        { label: 'L’encodage UTF-8 est déclaré dans le head', test: u => /<meta[^>]*charset\s*=\s*["']?utf-8/i.test(headOf(u.src.html)) },
        { label: 'La ligne viewport est dans le head', test: u => /<meta(?=[^>]*name\s*=\s*["']?viewport)(?=[^>]*width\s*=\s*device-width)[^>]*>/i.test(headOf(u.src.html)) },
        { label: 'Le titre d’onglet n’est pas vide', test: u => /<title>\s*[^<\s][^<]*<\/title>/i.test(headOf(u.src.html)) },
      ],
      hint: 'Le doctype s’écrit &lt;!DOCTYPE html&gt;. Les deux balises meta vont dans le head, juste avant le title. Remonte dans la leçon pour l’orthographe exacte de viewport.',
      solution: { html: '<!DOCTYPE html>\n<html lang="fr">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Refuge des Pattes</title>\n</head>\n<body>\n  <p>Bienvenue au refuge des Pattes !</p>\n</body>\n</html>' } },
    { t: 'ex', id: 'place', title: 'Chaque chose à sa place', task: 'Le titre visible s’est glissé dans le head, et un paragraphe traîne après la fermeture du body. Range-les dans le body, puis ajoute dans le head une <b>méta description</b> (le résumé pour Google).',
      html: '<!DOCTYPE html>\n<html lang="fr">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Caramel – Refuge des Pattes</title>\n  <h1>Caramel cherche une famille</h1>\n</head>\n<body>\n  <p>Caramel a 2 ans et adore les genoux.</p>\n</body>\n<p>Contact : 04 12 34 56 78</p>\n</html>', lines: 14,
      checks: [
        { label: `Le ${C('<h1>')} est dans le body`, test: u => /<h1[\s>]/i.test(bodyOf(u.src.html)) && !/<h1[\s>]/i.test(headOf(u.src.html)) },
        { label: 'Tous les paragraphes sont dans le body', test: u => { const s = u.src.html; const n = nTags(s, /<p[\s>]/gi); return n >= 2 && nTags(bodyOf(s), /<p[\s>]/gi) === n; } },
        { label: 'Une méta description non vide est dans le head', test: u => /<meta(?=[^>]*name\s*=\s*["']?description)(?=[^>]*content\s*=\s*["'][^"'\s][^"']*["'])[^>]*>/i.test(headOf(u.src.html)) },
      ],
      hint: 'Coupe-colle le h1 juste après &lt;body&gt;, et le paragraphe de contact juste avant &lt;/body&gt;. La description : &lt;meta name="description" content="…"&gt;.',
      solution: { html: '<!DOCTYPE html>\n<html lang="fr">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Caramel – Refuge des Pattes</title>\n  <meta name="description" content="Caramel, 2 ans, cherche une famille au refuge des Pattes.">\n</head>\n<body>\n  <h1>Caramel cherche une famille</h1>\n  <p>Caramel a 2 ans et adore les genoux.</p>\n  <p>Contact : 04 12 34 56 78</p>\n</body>\n</html>' } },
  ],
});

/* ======================================================================
   Leçon 3 : le texte
   ====================================================================== */
L.push({
  id: 'html-texte', title: 'Titres, paragraphes et texte', minutes: 13,
  summary: 'h1 à h6, p, strong et em, br, blockquote : structurer un texte comme un sommaire, pas comme une affiche.',
  blocks: [
    { t: 'p', html: `Il existe six niveaux de titres, de ${C('<h1>')} (le plus important) à ${C('<h6>')}. Imagine le sommaire d’un livre : le h1 est le titre du livre, les h2 les chapitres, les h3 les parties d’un chapitre…` },
    { t: 'code', lang: 'html', code: '<h1>Le refuge des Pattes</h1>\n  <h2>Nos chats</h2>\n    <h3>Biscotte</h3>\n    <h3>Minuit</h3>\n  <h2>Venir nous voir</h2>\n    <h3>Horaires</h3>\n    <h3>Accès</h3>', title: 'Le plan d’une page (indenté pour la lecture)' },
    { t: 'cards', items: [
      { title: 'Un seul h1', color: '#ff7a45', html: 'Le h1, c’est le sujet de la page. Le HTML n’interdit pas d’en mettre plusieurs, mais la bonne pratique (accessibilité, SEO) est <b>un seul h1 par page</b>.' },
      { title: 'Pas de saut', color: '#6ec6ff', html: 'Après un h2, on descend en h3, pas en h5. On peut par contre remonter de plusieurs niveaux (d’un h4 à un h2).' },
      { title: 'Jamais pour la taille', color: '#3fd8b0', html: 'On choisit un niveau pour sa <b>place dans le plan</b>, pas pour sa taille. La taille, c’est le travail du CSS.' },
    ] },
    { t: 'p', html: 'Teste : le plan ci-dessous a deux soucis. Corrige le HTML et regarde le sommaire se réparer en direct.' },
    { t: 'widget', name: 'html-outline', code: '<h1>Refuge des Pattes</h1>\n<h3>Nos chats</h3>\n<p>Douze chats attendent une famille.</p>\n<h4>Biscotte</h4>\n<h4>Minuit</h4>\n<h1>Nous contacter</h1>\n<h2>Horaires</h2>' },
    { t: 'ux', html: 'Les personnes aveugles naviguent beaucoup <b>de titre en titre</b> (dans NVDA ou JAWS, la touche H saute au titre suivant), exactement comme toi tu survoles une page des yeux. Dans tes maquettes, annote les niveaux de titres (H1, H2…) : c’est un livrable précieux pour les devs, et ça t’oblige à vérifier que ta hiérarchie visuelle raconte la même chose que le plan.' },
    { t: 'h', text: 'Paragraphes et retours à la ligne' },
    { t: 'p', html: `Chaque bloc de texte va dans un ${C('<p>')}. Le navigateur ajoute un espace entre deux paragraphes. ${C('<br>')} force un retour à la ligne <i>à l’intérieur</i> d’un paragraphe : utile pour une adresse ou un poème, mais <b>jamais pour créer de l’espace</b> (ça, c’est la propriété CSS <code>margin</code>).` },
    { t: 'code', lang: 'html', code: '<p>\n  Refuge des Pattes<br>\n  12 rue des Matous<br>\n  69001 Lyon\n</p>', title: 'Un bon usage de br : une adresse' },
    { t: 'h', text: 'strong, em, b, i : même look, sens différent' },
    { t: 'table', head: ['Balise', 'Sens', 'Exemple'], rows: [
      [C('<strong>'), '<b>Importance</b> : un avertissement, une info cruciale.', 'Le chocolat est <strong>toxique</strong> pour les chats.'],
      [C('<em>'), '<b>Insistance</b> : l’accent qu’on mettrait à l’oral, qui change le sens de la phrase.', 'Ce chat est <em>vraiment</em> timide.'],
      [C('<b>'), 'Attirer l’œil sans importance particulière (mots-clés, nom de produit).', 'Croquettes <b>Miaou Premium</b>'],
      [C('<i>'), 'Un ton différent : mot étranger, nom scientifique, pensée.', 'Le chat (<i>Felis catus</i>)'],
    ] },
    { t: 'p', html: 'À l’écran, strong et b donnent du gras, em et i de l’italique. Mais le code dit <b>pourquoi</b> c’est en gras. Si c’est juste pour le style (un sous-titre en gras par exemple), on utilise du CSS.' },
    { t: 'h', text: 'Citations et petites balises utiles' },
    { t: 'code', lang: 'html', code: '<blockquote>\n  <p>Un chat, c’est un ronron et beaucoup de poils.</p>\n</blockquote>\n<p>— Lou, bénévole au refuge</p>', title: 'Une citation longue' },
    { t: 'table', head: ['Balise', 'Pour'], rows: [
      [C('<blockquote>'), 'Une citation longue, en bloc.'],
      [C('<q>'), 'Une courte citation dans une phrase (le navigateur ajoute les guillemets).'],
      [C('<mark>'), 'Surligner (ex. : le mot recherché dans des résultats).'],
      [C('<small>'), 'Les petites lignes : mentions, précisions.'],
      [C('<abbr title="…">'), 'Une abréviation, avec sa forme longue dans title.'],
      [C('<code>'), 'Un bout de code dans du texte.'],
      [C('<hr>'), 'Un changement de sujet (souvent dessiné comme un trait).'],
      [C('<sup>') + ' / ' + C('<sub>'), 'Exposant (1<sup>er</sup>) / indice (H<sub>2</sub>O).'],
    ] },
    { t: 'quiz', q: 'Ton titre de section en h2 te paraît trop gros dans la maquette. Que fais-tu ?', choices: ['Je le passe en h4, il sera plus petit', 'Je garde le h2 et je réduis sa taille en CSS', 'Je le mets dans un p en gras'], answer: 1, explain: 'Le niveau de titre décrit la structure. La taille se règle en CSS (font-size). Le passer en h4 casserait le plan de la page.' },
    { t: 'quiz', q: 'Pour espacer deux paragraphes un peu plus, la bonne méthode est…', choices: [`Ajouter des ${C('<br>')} entre eux`, 'Ajouter un paragraphe vide', 'Régler la marge en CSS'], answer: 2, explain: 'L’espace est une question de présentation : c’est le rôle du CSS (margin). Les br et paragraphes vides ajoutent du bruit pour les lecteurs d’écran.' },
    { t: 'ex', id: 'fiche', title: 'Du texte brut à une vraie fiche', task: `Ce texte n’a aucune balise. Transforme-le : « Minuit » en ${C('<h1>')}, les deux intertitres en ${C('<h2>')}, les deux phrases en paragraphes.`,
      html: 'Minuit\nSon caractère\nMinuit est un chat noir très doux, un peu timide au début.\nSes habitudes\nIl dort dans la buanderie et adore les pelotes de laine.', lines: 8,
      checks: [
        { label: 'Un seul h1, qui contient « Minuit »', test: u => u.count('h1') === 1 && hasText(u, u.$('h1'), 'minuit') },
        { label: 'Deux sous-titres h2', test: u => u.count('h2') === 2 },
        { label: 'Deux paragraphes', test: u => u.count('p') >= 2 },
        { label: 'Aucun texte ne traîne hors d’une balise', test: u => !strayText(u) },
      ],
      hint: 'Chaque ligne devient un élément : &lt;h1&gt;…&lt;/h1&gt;, puis &lt;h2&gt;…&lt;/h2&gt;, &lt;p&gt;…&lt;/p&gt;, etc.',
      solution: { html: '<h1>Minuit</h1>\n<h2>Son caractère</h2>\n<p>Minuit est un chat noir très doux, un peu timide au début.</p>\n<h2>Ses habitudes</h2>\n<p>Il dort dans la buanderie et adore les pelotes de laine.</p>' } },
    { t: 'ex', id: 'strongem', title: 'strong ou em ?', task: `Le mot « jamais » est un avertissement important : mets-le en ${C('<strong>')}. Le mot « vraiment » est une insistance : mets-le en ${C('<em>')}. N’utilise ni b ni i.`,
      html: '<p>Attention : Caramel ne doit jamais manger de chocolat.</p>\n<p>Elle adore vraiment les câlins.</p>', lines: 4,
      checks: [
        { label: '« jamais » est dans un strong', test: u => u.$$('strong').some(s => hasText(u, s, 'jamais')) },
        { label: '« vraiment » est dans un em', test: u => u.$$('em').some(s => hasText(u, s, 'vraiment')) },
        { label: 'Pas de b ni de i', test: u => u.count('b, i') === 0 },
      ],
      hint: 'strong = important, em = accent à l’oral.',
      solution: { html: '<p>Attention : Caramel ne doit <strong>jamais</strong> manger de chocolat.</p>\n<p>Elle adore <em>vraiment</em> les câlins.</p>' } },
    { t: 'ex', id: 'plan', title: 'Remets les titres dans l’ordre', task: 'Quelqu’un a choisi les titres « pour leur taille ». Répare le plan : un seul h1, et aucun niveau sauté. Ne change pas les textes.',
      html: '<h1>Refuge des Pattes</h1>\n<h4>Nos chats</h4>\n<p>Douze chats attendent une famille.</p>\n<h5>Biscotte</h5>\n<p>Rousse, 3 ans, reine des cartons.</p>\n<h1>Nous rendre visite</h1>\n<p>Ouvert le samedi, de 10 h à 18 h.</p>', lines: 8,
      checks: [
        { label: 'Un seul h1', test: u => u.count('h1') === 1 },
        { label: 'Aucun niveau de titre sauté', test: u => headingsOK(u) },
        { label: 'Les 4 titres et leurs textes sont toujours là', test: u => { const t = u.$$('h1,h2,h3,h4,h5,h6').map(h => nrm(u.text(h))).join('|'); return u.count('h1,h2,h3,h4,h5,h6') === 4 && ['nos chats', 'biscotte', 'nous rendre visite'].every(w => t.includes(w)); } },
      ],
      hint: '« Nos chats » et « Nous rendre visite » sont deux sections de même niveau, juste sous le h1. « Biscotte » est une sous-partie de « Nos chats ».',
      solution: { html: '<h1>Refuge des Pattes</h1>\n<h2>Nos chats</h2>\n<p>Douze chats attendent une famille.</p>\n<h3>Biscotte</h3>\n<p>Rousse, 3 ans, reine des cartons.</p>\n<h2>Nous rendre visite</h2>\n<p>Ouvert le samedi, de 10 h à 18 h.</p>' } },
    { t: 'ex', id: 'quote', title: 'Le mot de la bénévole', task: `Transforme la phrase de Lou en citation : place son paragraphe dans un ${C('<blockquote>')}. La signature reste en dehors.`,
      html: '<p>Un chat, c’est un ronron et beaucoup de poils.</p>\n<p>— Lou, bénévole au refuge</p>', lines: 5,
      checks: [
        { label: 'La phrase est dans un blockquote', test: u => hasText(u, u.$('blockquote'), 'ronron') },
        { label: 'La signature est hors de la citation', test: u => !!u.$('blockquote') && !hasText(u, u.$('blockquote'), 'Lou') && u.$$('p').some(p => hasText(u, p, 'Lou')) },
      ],
      hint: 'Le blockquote entoure le premier &lt;p&gt; (le p reste à l’intérieur).',
      solution: { html: '<blockquote>\n  <p>Un chat, c’est un ronron et beaucoup de poils.</p>\n</blockquote>\n<p>— Lou, bénévole au refuge</p>' } },
  ],
});

/* ======================================================================
   Leçon 4 : listes et liens
   ====================================================================== */
L.push({
  id: 'html-listes-liens', title: 'Listes et liens', minutes: 13,
  summary: 'ul, ol, li et les sous-listes ; puis a, href, adresses absolues et relatives, ancres, nouvel onglet et mailto.',
  blocks: [
    { t: 'h', text: 'Deux sortes de listes' },
    { t: 'demo', html: '<h3>À acheter</h3>\n<ul>\n  <li>Croquettes</li>\n  <li>Litière</li>\n  <li>Pelotes</li>\n</ul>\n\n<h3>Adopter en 3 étapes</h3>\n<ol>\n  <li>Remplir le formulaire</li>\n  <li>Rencontrer le chat\n    <ul>\n      <li>le samedi</li>\n      <li>ou sur rendez-vous</li>\n    </ul>\n  </li>\n  <li>Signer le contrat</li>\n</ol>', caption: 'Ajoute un li, change ul en ol : l’aperçu suit.', height: 320 },
    { t: 'cards', items: [
      { title: '<code>&lt;ul&gt;</code> : non ordonnée', color: '#ff7a45', html: '<i>Unordered list</i>. L’ordre ne compte pas : ingrédients, avantages, liens d’un menu. Puces par défaut.' },
      { title: '<code>&lt;ol&gt;</code> : ordonnée', color: '#6ec6ff', html: '<i>Ordered list</i>. L’ordre compte : étapes, classement, instructions. Numéros automatiques (<code>start="5"</code> pour commencer à 5, <code>reversed</code> pour un compte à rebours).' },
      { title: '<code>&lt;li&gt;</code> : un élément', color: '#3fd8b0', html: '<i>List item</i>. Le seul enfant direct autorisé d’un ul ou d’un ol. Une sous-liste se place <b>dans</b> un li, jamais entre deux.' },
    ] },
    { t: 'tip', html: 'Pas de puces dans ta maquette ? Garde quand même une liste en HTML si c’est une liste : les puces s’enlèvent en CSS (<code>list-style: none</code>). Le lecteur d’écran annoncera « liste, 5 éléments », très utile pour s’orienter. C’est pour ça que les menus de navigation sont presque toujours des ul de liens.' },
    { t: 'h', text: 'Les liens : la balise a' },
    { t: 'p', html: `Le « H » de HTML, c’est l’<i>hypertexte</i> : des textes reliés entre eux par des liens. Un lien, c’est ${C('<a href="destination">texte cliquable</a>')}. Tout le sel est dans le <code>href</code>.` },
    { t: 'table', head: ['href', 'Type', 'Mène à'], rows: [
      [C('https://fr.wikipedia.org/wiki/Chat'), '[[URL absolue|Absolue]]', 'Une adresse complète, avec le protocole. Obligatoire pour un autre site.'],
      [C('adoption.html'), '[[URL relative|Relative]]', 'Un fichier du même dossier que la page actuelle.'],
      [C('chats/minuit.html'), 'Relative', 'Un fichier dans le sous-dossier <code>chats</code>.'],
      [C('../index.html'), 'Relative', 'Un fichier du dossier parent (<code>..</code> = « remonte d’un cran »).'],
      [C('/contact'), 'Relative à la racine', 'Part de la racine du site, quel que soit le dossier actuel.'],
      [C('#horaires'), '[[Ancre]]', 'L’élément qui a <code>id="horaires"</code> sur la même page.'],
      [C('adoption.html#formulaire'), 'Page + ancre', 'Un endroit précis d’une autre page.'],
      [C('mailto:contact@refuge.fr'), 'E-mail', 'Ouvre la messagerie avec l’adresse pré-remplie.'],
      [C('tel:+33412345678'), 'Téléphone', 'Lance l’appel sur mobile.'],
    ] },
    { t: 'code', lang: 'html', code: '<h2 id="horaires">Horaires</h2>\n…\n<a href="#horaires">Voir les horaires</a>', title: 'Une ancre : l’id d’un côté, le # de l’autre' },
    { t: 'h', text: 'Ouvrir dans un nouvel onglet' },
    { t: 'code', lang: 'html', code: '<a href="https://fr.wikipedia.org/wiki/Chat" target="_blank" rel="noopener noreferrer">\n  Le chat sur Wikipédia (nouvel onglet)\n</a>' },
    { t: 'p', html: '<code>target="_blank"</code> ouvre un nouvel onglet. <code>rel="noopener"</code> empêche la page ouverte de prendre le contrôle de la tienne (une vieille faille de sécurité). Les navigateurs récents le font d’eux-mêmes, mais l’écrire reste l’usage ; <code>noreferrer</code> cache en plus l’adresse de ta page au site visité.' },
    { t: 'ux', html: 'Un nouvel onglet doit rester l’exception (un PDF, un site externe pendant qu’on remplit un formulaire…) et être <b>annoncé</b> : texte « (nouvel onglet) » ou icône avec texte caché. Sinon, le bouton « Retour » ne marche plus et la personne se perd. Autre règle d’or : le texte d’un lien doit dire <b>où il mène</b>. Les lecteurs d’écran permettent de lister tous les liens d’une page : une liste de dix « cliquez ici », c’est inutilisable.' },
    { t: 'dev', html: '<b>Lien ou bouton ?</b> La question qui revient en réunion. Un <b>lien</b> (<code>&lt;a&gt;</code>) <b>emmène quelque part</b> (une autre page, une ancre). Un <b>bouton</b> (<code>&lt;button&gt;</code>) <b>déclenche une action</b> (envoyer, ouvrir une fenêtre, ajouter au panier). Dans ta maquette, un élément peut <i>ressembler</i> à un bouton tout en étant un lien : précise-le au dev. On parle alors de « lien stylé en bouton ».' },
    { t: 'quiz', q: 'Quel texte de lien est le meilleur ?', choices: ['Pour adopter Minuit, <u>cliquez ici</u>.', '<u>Adopter Minuit</u>', '<u>https://refuge-des-pattes.fr/adoption/minuit</u>', '<u>Plus</u>'], answer: 1, explain: 'Le texte du lien doit avoir du sens tout seul, hors contexte. « Adopter Minuit » dit exactement où on va.' },
    { t: 'quiz', q: `Tu es sur ${C('chats/minuit.html')}. Quel href mène à ${C('index.html')}, qui est un dossier au-dessus ?`, choices: [C('index.html'), C('../index.html'), C('chats/index.html'), C('#index')], answer: 1, explain: '<code>..</code> remonte d’un dossier. <code>index.html</code> seul chercherait un fichier dans le dossier <code>chats</code>.' },
    { t: 'ex', id: 'ul', title: 'La liste de courses de Biscotte', task: `Transforme la phrase en liste à puces (${C('<ul>')}) de trois éléments : croquettes, litière, pelotes de laine.`,
      html: '<h2>À acheter pour le refuge</h2>\n<p>Croquettes, litière, pelotes de laine</p>', lines: 7,
      checks: [
        { label: `Une liste ${C('<ul>')}`, test: u => u.count('ul') >= 1 },
        { label: 'Trois éléments li dans la liste', test: u => u.count('ul > li') >= 3 },
        { label: 'Chaque produit a son propre li (plus de virgules)', test: u => { const t = u.$$('li').map(li => nrm(u.text(li))); return t.length >= 3 && t.every(x => !x.includes(',')) && ['croquette', 'litiere', 'pelote'].every(w => t.some(x => x.includes(w))); } },
      ],
      hint: 'Remplace le &lt;p&gt; par un &lt;ul&gt;, et mets chaque produit dans son &lt;li&gt;…&lt;/li&gt;.',
      solution: { html: '<h2>À acheter pour le refuge</h2>\n<ul>\n  <li>Croquettes</li>\n  <li>Litière</li>\n  <li>Pelotes de laine</li>\n</ul>' } },
    { t: 'ex', id: 'ol', title: 'Les étapes de l’adoption', task: `Crée une liste <b>numérotée</b> de 3 étapes : « Remplir le formulaire », « Rencontrer le chat », « Signer le contrat ». Dans la 3e étape, ajoute une sous-liste à puces de deux documents à apporter : « Pièce d’identité » et « Justificatif de domicile ».`,
      html: '<h2>Adopter en 3 étapes</h2>\n<!-- Ta liste numérotée ici -->\n', lines: 12,
      checks: [
        { label: `Une liste ${C('<ol>')} de 3 étapes`, test: u => u.count('ol') >= 1 && u.$$('ol > li').length === 3 },
        { label: 'Une sous-liste ul de 2 éléments dans une étape', test: u => u.count('ol > li > ul > li') >= 2 },
        { label: 'La sous-liste est rangée dans un li (pas entre deux)', test: u => u.count('ol > ul') === 0 && u.count('ul') >= 1 },
      ],
      hint: 'La sous-liste se place juste après le texte « Signer le contrat », AVANT le &lt;/li&gt; qui ferme cette étape.',
      solution: { html: '<h2>Adopter en 3 étapes</h2>\n<ol>\n  <li>Remplir le formulaire</li>\n  <li>Rencontrer le chat</li>\n  <li>Signer le contrat\n    <ul>\n      <li>Pièce d’identité</li>\n      <li>Justificatif de domicile</li>\n    </ul>\n  </li>\n</ol>' } },
    { t: 'ex', id: 'liens', title: 'Le menu du refuge', task: `Remplis les quatre <code>href</code> :<ul><li>« Adopter un chat » → la page <code>adoption.html</code> (même dossier) ;</li><li>« Nos horaires » → le titre Horaires plus bas (donne-lui un id) ;</li><li>« Tout savoir sur les chats » → <code>https://fr.wikipedia.org/wiki/Chat</code>, dans un nouvel onglet, de façon sûre ;</li><li>« Nous écrire » → un e-mail à <code>contact@refuge-des-pattes.fr</code>.</li></ul>`,
      html: '<nav>\n  <ul>\n    <li><a href="">Adopter un chat</a></li>\n    <li><a href="">Nos horaires</a></li>\n    <li><a href="">Tout savoir sur les chats (nouvel onglet)</a></li>\n    <li><a href="">Nous écrire</a></li>\n  </ul>\n</nav>\n\n<h2>Horaires</h2>\n<p>Du mercredi au dimanche, de 10 h à 18 h.</p>', lines: 12,
      checks: [
        { label: '« Adopter un chat » mène à adoption.html (lien relatif)', test: u => /^(\.\/)?adoption\.html$/i.test(href(linkBy(u, 'adopter'))) },
        { label: '« Nos horaires » mène au titre Horaires grâce à une ancre', test: u => { const h = href(linkBy(u, 'horaires')); if (!/^#.+/.test(h)) return false; const t = u.root.querySelector('[id="' + CSS.escape(decodeURIComponent(h.slice(1))) + '"]'); return !!t && hasText(u, t, 'horaires'); } },
        { label: 'Le lien Wikipédia est absolu et s’ouvre dans un nouvel onglet', test: u => { const a = linkBy(u, 'savoir'); return /^https:\/\/fr\.wikipedia\.org\/wiki\/chat\/?$/i.test(href(a)) && a.getAttribute('target') === '_blank'; } },
        { label: `… avec ${C('rel="noopener"')} (ou noreferrer)`, test: u => { const a = linkBy(u, 'savoir'); return !!a && /\bno(opener|referrer)\b/i.test(a.getAttribute('rel') || ''); } },
        { label: '« Nous écrire » ouvre un e-mail', test: u => /^mailto:contact@refuge-des-pattes\.fr$/i.test(href(linkBy(u, 'crire'))) },
      ],
      hint: 'L’ancre : id="horaires" sur le h2 et href="#horaires" sur le lien. Pour l’e-mail : href="mailto:adresse".',
      solution: { html: '<nav>\n  <ul>\n    <li><a href="adoption.html">Adopter un chat</a></li>\n    <li><a href="#horaires">Nos horaires</a></li>\n    <li><a href="https://fr.wikipedia.org/wiki/Chat" target="_blank" rel="noopener noreferrer">Tout savoir sur les chats (nouvel onglet)</a></li>\n    <li><a href="mailto:contact@refuge-des-pattes.fr">Nous écrire</a></li>\n  </ul>\n</nav>\n\n<h2 id="horaires">Horaires</h2>\n<p>Du mercredi au dimanche, de 10 h à 18 h.</p>' },
      success: 'Dans l’aperçu, les liens ne naviguent pas (pour que tu restes ici), mais ils sont justes.' },
  ],
});

/* ======================================================================
   Leçon 5 : images et médias
   ====================================================================== */
L.push({
  id: 'html-images', title: 'Images et médias', minutes: 12,
  summary: 'img, src, alt (et comment bien l’écrire), width et height, figure, formats d’image, vidéo et audio.',
  blocks: [
    { t: 'demo', html: '<img src="biscotte.png" alt="Biscotte, chatte rousse, roulée en boule" width="160" height="160">\n\n<img src="minuit.jpg" alt="Minuit, chat noir, qui fixe l’objectif" width="160" height="160">', caption: 'Change src en caramel.jpg, ou casse le nom du fichier pour voir apparaître le alt.', height: 200 },
    { t: 'p', html: `${C('<img>')} est une balise orpheline avec deux attributs obligatoires : <code>src</code> (le chemin du fichier, absolu ou relatif comme pour les liens) et <code>alt</code> (le [[texte alternatif]]).` },
    { t: 'h', text: 'Bien écrire un alt' },
    { t: 'p', html: 'Le alt remplace l’image pour les personnes qui ne la voient pas : lecteur d’écran, image qui ne charge pas, moteur de recherche. La question à se poser : <b>si je devais décrire cette image au téléphone, en une phrase, dans ce contexte, je dirais quoi ?</b>' },
    { t: 'table', head: ['Situation', 'Mauvais alt', 'Bon alt'], rows: [
      ['Photo d’un chat sur sa fiche', '<code>alt="image"</code>, <code>alt="IMG_4021.jpg"</code>', '<code>alt="Minuit, chat noir, couché sur un coussin"</code>'],
      ['Logo cliquable qui ramène à l’accueil', '<code>alt="logo"</code>', '<code>alt="Refuge des Pattes – accueil"</code> (la destination)'],
      ['Icône loupe d’un bouton de recherche', '<code>alt="loupe"</code>', '<code>alt="Rechercher"</code> (l’action)'],
      ['Pelote décorative à côté d’un titre', '<code>alt="pelote de laine rose"</code>', '<code>alt=""</code> (vide : à ignorer)'],
      ['Graphique des adoptions', '<code>alt="graphique"</code>', 'L’info clé : « Adoptions en hausse : 40 en 2025, 65 en 2026 »'],
    ] },
    { t: 'warn', html: `Ne commence pas par « Image de… » : le lecteur d’écran annonce déjà « image ». Et <b>alt vide n’est pas alt absent</b> : ${C('alt=""')} dit « décoratif, ignore-moi », alors que sans alt du tout, certains lecteurs d’écran lisent le nom du fichier à voix haute.` },
    { t: 'html', html: '<div class="card" style="display:grid;grid-template-columns:110px minmax(0,1fr);gap:14px;align-items:center;max-width:560px"><img data-src="caramel.jpg" alt="Caramel, chatte crème, allongée de tout son long" width="110" height="110" style="border-radius:14px;border:3px solid #2a1a33;width:110px;height:110px"><div><b style="font-family:var(--display);font-size:18px">Caramel, 2 ans</b><p style="margin:4px 0 0" class="muted">Championne de la sieste. Elle cherche des genoux disponibles.</p></div></div>', init: el => el.querySelectorAll('img[data-src]').forEach(i => { i.src = PB.assets[i.dataset.src]; }) },
    { t: 'quiz', q: 'Sur cette fiche d’adoption, quel alt choisir pour la photo ?', choices: [C('alt="Photo de chat"'), C('alt="Caramel, chatte crème, allongée de tout son long"'), C('alt=""'), C('alt="caramel.jpg"')], answer: 1, explain: 'La photo apporte une info (à quoi ressemble Caramel) : on la décrit, sans « photo de ». Le alt vide serait pour une image purement décorative.' },
    { t: 'h', text: 'width, height et figure' },
    { t: 'p', html: `Indique toujours <code>width</code> et <code>height</code> (en pixels, <b>sans unité</b> : ${C('width="400"')}). Le navigateur réserve ainsi la place avant que l’image arrive : le texte ne saute plus pendant le chargement. Ce décalage a un nom chez les devs, le <i>layout shift</i> (CLS), et Google le mesure. Le CSS peut ensuite redimensionner l’image librement.` },
    { t: 'code', lang: 'html', code: '<figure>\n  <img src="caramel.jpg" alt="Caramel, chatte crème, allongée de tout son long"\n       width="400" height="400" loading="lazy">\n  <figcaption>Caramel, 2 ans, championne de la sieste.</figcaption>\n</figure>', title: 'Une image avec légende' },
    { t: 'p', html: `${C('<figure>')} regroupe un contenu (image, graphique, extrait de code) et sa légende visible ${C('<figcaption>')}. Le alt reste nécessaire : la légende commente, le alt décrit. <code>loading="lazy"</code> demande de ne charger l’image que lorsqu’elle approche de l’écran (à éviter pour l’image tout en haut de page).` },
    { t: 'h', text: 'Quel format d’image ?' },
    { t: 'table', head: ['Format', 'Idéal pour', 'À savoir'], rows: [
      ['<b>JPEG</b> (.jpg)', 'Photos', 'Léger, mais pas de transparence ; la compression abîme les textes et les aplats.'],
      ['<b>PNG</b>', 'Captures d’écran, images avec transparence', 'Net, mais lourd pour une photo.'],
      ['<b>SVG</b>', 'Logos, icônes, illustrations simples', 'Vectoriel : net à toutes les tailles, très léger. C’est du code (XML) : on peut l’animer en CSS.'],
      ['<b>WebP</b>', 'Presque tout (photo, transparence, animation)', 'Plus léger que JPEG et PNG à qualité égale. Lu par tous les navigateurs actuels.'],
      ['<b>AVIF</b>', 'Photos', 'Encore plus léger que WebP ; lu par tous les navigateurs récents.'],
      ['<b>GIF</b>', 'Petites animations', 'Vieux format, lourd et limité à 256 couleurs. Une vidéo courte fait mieux.'],
    ] },
    { t: 'dev', html: 'En réunion : « l’image est trop lourde » (le poids en Ko pèse sur la vitesse), « on la passe en WebP », « on la met en lazy », « il faut des images responsive » (plusieurs tailles du même fichier, avec les attributs <code>srcset</code> et <code>sizes</code> ou la balise <code>&lt;picture&gt;</code>, pour ne pas envoyer une image de 3000 px à un téléphone). Quand tu exportes depuis Figma, propose les icônes en SVG.' },
    { t: 'h', text: 'Vidéo, audio, contenus intégrés' },
    { t: 'code', lang: 'html', code: '<video src="ronrons.mp4" controls width="640" height="360" poster="apercu.jpg">\n  <track kind="captions" src="ronrons.vtt" srclang="fr" label="Français">\n</video>\n\n<audio src="miaou.mp3" controls></audio>\n\n<iframe src="https://www.youtube.com/embed/…" title="Visite du refuge en vidéo"></iframe>' },
    { t: 'p', html: '<code>controls</code> affiche les boutons lecture/pause/volume. <code>&lt;track&gt;</code> ajoute des sous-titres (indispensables pour les personnes sourdes, et pour tous ceux qui regardent sans le son). <code>&lt;iframe&gt;</code> intègre une autre page : vidéo YouTube, carte… avec un <code>title</code> qui dit ce qu’elle contient.' },
    { t: 'quiz', q: 'Le logo du refuge, en aplats de couleur, doit être net sur tous les écrans. Quel format ?', choices: ['JPEG', 'SVG', 'GIF', 'PNG très grand'], answer: 1, explain: 'Un logo est fait de formes simples : en SVG (vectoriel), il reste net à toutes les tailles et ne pèse presque rien.' },
    { t: 'ex', id: 'img', title: 'Le portrait de Biscotte', task: `Ajoute la photo <code>biscotte.png</code> sous le titre, avec un texte alternatif utile (au moins 3 mots, sans « image de » ni « photo de »).`,
      html: '<h2>Biscotte</h2>\n<!-- La photo ici -->\n<p>Rousse, 3 ans, reine des cartons.</p>', lines: 5, previewHeight: 280,
      checks: [
        { label: 'Une image affiche biscotte.png', test: u => u.$$('img').some(i => u.attr(i, 'src') === 'biscotte.png') },
        { label: 'Elle a un alt d’au moins 3 mots', test: u => { const i = u.$$('img').find(x => u.attr(x, 'src') === 'biscotte.png'); return !!i && (i.getAttribute('alt') || '').trim().split(/\s+/).length >= 3; } },
        { label: 'Le alt ne commence pas par « image de » ou « photo de »', test: u => { const i = u.$('img'); const a = nrm(i && i.getAttribute('alt')); return !!a && !/^(une? )?(image|photo|illustration|picture)\b/.test(a); } },
      ],
      hint: 'Forme : &lt;img src="biscotte.png" alt="…"&gt;. Décris ce qu’on voit et qui c’est : couleur, posture…',
      solution: { html: '<h2>Biscotte</h2>\n<img src="biscotte.png" alt="Biscotte, chatte rousse, roulée en boule">\n<p>Rousse, 3 ans, reine des cartons.</p>' } },
    { t: 'ex', id: 'figure', title: 'Avec une légende', task: `Crée une ${C('<figure>')} contenant l’image <code>caramel.jpg</code> (avec alt, largeur et hauteur de 240) et la légende « Caramel, 2 ans, championne de la sieste. »`,
      html: '<!-- Ta figure ici -->\n', lines: 7, previewHeight: 320,
      checks: [
        { label: 'Une figure contient l’image caramel.jpg', test: u => u.$$('figure img').some(i => u.attr(i, 'src') === 'caramel.jpg') },
        { label: 'L’image a un alt non vide', test: u => { const i = u.$('figure img'); return !!i && (i.getAttribute('alt') || '').trim().length > 2; } },
        { label: 'width et height sont des nombres, sans unité', test: u => { const i = u.$('figure img'); return !!i && /^\d+$/.test((i.getAttribute('width') || '').trim()) && /^\d+$/.test((i.getAttribute('height') || '').trim()); } },
        { label: 'Une figcaption non vide est dans la figure', test: u => u.text(u.$('figure figcaption')).length > 3 },
      ],
      hint: 'figure contient deux enfants : l’img (orpheline) puis la figcaption. width="240" height="240", sans « px ».',
      solution: { html: '<figure>\n  <img src="caramel.jpg" alt="Caramel, chatte crème, allongée de tout son long" width="240" height="240">\n  <figcaption>Caramel, 2 ans, championne de la sieste.</figcaption>\n</figure>' } },
    { t: 'ex', id: 'deco', title: 'Décoratif ou utile ?', task: 'Deux images n’ont pas de alt. Le <b>logo</b> est un lien vers l’accueil : son alt doit dire où il mène. La <b>pelote</b> est purement décorative (le titre dit déjà tout) : donne-lui un alt vide.',
      html: '<a href="index.html"><img src="logo.png" width="60" height="60"></a>\n\n<h2>Atelier tricot du samedi</h2>\n<img src="pelote.png" width="80" height="80">\n<p>On fabrique des jouets en laine pour les chats du refuge.</p>', lines: 7, previewHeight: 300,
      checks: [
        { label: 'Le logo-lien a un alt qui parle de l’accueil (ou du refuge)', test: u => { const i = u.$('a img'); return !!i && /accueil|refuge|retour/i.test(i.getAttribute('alt') || ''); } },
        { label: `La pelote a un alt vide ${C('alt=""')}`, test: u => { const i = u.$$('img').find(x => u.attr(x, 'src') === 'pelote.png'); return !!i && i.hasAttribute('alt') && i.getAttribute('alt').trim() === ''; } },
      ],
      hint: 'Pour le logo : alt="Refuge des Pattes – accueil". Pour la pelote : alt="" (les deux guillemets, rien dedans).',
      solution: { html: '<a href="index.html"><img src="logo.png" alt="Refuge des Pattes – accueil" width="60" height="60"></a>\n\n<h2>Atelier tricot du samedi</h2>\n<img src="pelote.png" alt="" width="80" height="80">\n<p>On fabrique des jouets en laine pour les chats du refuge.</p>' } },
  ],
});

/* ======================================================================
   Leçon 6 : sémantique et structure
   ====================================================================== */
L.push({
  id: 'html-semantique', title: 'Sémantique et structure de page', minutes: 15,
  summary: 'header, nav, main, section, article, aside, footer, div et span : donner du sens à chaque zone, et pourquoi ça change tout.',
  blocks: [
    { t: 'p', html: 'Deux pages peuvent être <b>identiques à l’œil</b> et pourtant très différentes pour une partie de ton public. Bascule entre les deux versions :' },
    { t: 'widget', name: 'html-sr' },
    { t: 'p', html: 'La première version est une « soupe de div » : tout est rangé dans des boîtes neutres. La seconde utilise des balises qui <b>disent ce qu’elles contiennent</b> : c’est le [[balisage sémantique]].' },
    { t: 'h', text: 'Les grandes zones d’une page' },
    { t: 'widget', name: 'html-boxes', title: 'Structure typique', code: '<header>\n  <p>Refuge des Pattes</p>\n  <nav>\n    <ul>\n      <li><a href="/">Accueil</a></li>\n      <li><a href="/adopter">Adopter</a></li>\n    </ul>\n  </nav>\n</header>\n<main>\n  <h1>Nos chats</h1>\n  <article>\n    <h2>Biscotte</h2>\n    <p>Rousse, 3 ans.</p>\n  </article>\n  <aside>\n    <h2>Le saviez-vous ?</h2>\n  </aside>\n</main>\n<footer>\n  <p>12 rue des Matous, Lyon</p>\n</footer>' },
    { t: 'table', head: ['Balise', 'Rôle', 'Combien ?'], rows: [
      [C('<header>'), 'L’en-tête : logo, nom du site, souvent la navigation. (Un article peut aussi avoir son propre header.)', 'Un pour la page, plus éventuellement dans les articles'],
      [C('<nav>'), 'Un bloc de liens de navigation <b>importants</b> : menu principal, fil d’Ariane, sommaire.', 'Autant que de vrais menus'],
      [C('<main>'), 'Le contenu principal, propre à cette page (pas le menu ni le pied de page).', '<b>Un seul</b> visible'],
      [C('<section>'), 'Une partie thématique de la page, <b>avec un titre</b>.', 'Selon le contenu'],
      [C('<article>'), 'Un contenu <b>autonome</b>, qui aurait du sens seul ou ailleurs : fiche de chat, billet de blog, commentaire, carte produit.', 'Selon le contenu'],
      [C('<aside>'), 'Un contenu complémentaire : encadré, liens connexes, pub.', 'Selon le contenu'],
      [C('<footer>'), 'Le pied : contact, mentions légales, réseaux sociaux.', 'Un pour la page, plus éventuellement dans les articles'],
    ] },
    { t: 'cards', items: [
      { title: 'section ou article ?', color: '#ff7a45', html: 'Pose-toi la question : « Est-ce que ce bloc aurait du sens tout seul, copié sur un autre site ? » Oui → <code>article</code>. Non, c’est un chapitre de la page → <code>section</code>.' },
      { title: 'Et div, span ?', color: '#6ec6ff', html: '<code>&lt;div&gt;</code> (bloc) et <code>&lt;span&gt;</code> (dans une ligne de texte) ne veulent <b>rien dire</b>. Ils servent à regrouper pour la mise en page ou le style. Parfaits quand aucune balise sémantique ne convient.' },
    ] },
    { t: 'h', text: 'À toi : étiquette la maquette' },
    { t: 'widget', name: 'html-zones', id: 'zones' },
    { t: 'h', text: 'Pourquoi c’est important' },
    { t: 'steps', items: [
      { title: 'Accessibilité', html: 'Les [[lecteur d’écran|lecteurs d’écran]] transforment ces balises en <b>repères</b> ([[landmark|landmarks]]) : on peut sauter directement au menu ou au contenu principal, lister les titres, les liens. Sans eux, il faut tout écouter dans l’ordre.' },
      { title: 'Comportements gratuits', html: 'Un vrai <code>&lt;button&gt;</code> est atteignable avec Tab et s’active avec Entrée ou Espace, sans une ligne de JavaScript. Une div déguisée en bouton, il faut tout recoder (et c’est souvent oublié).' },
      { title: 'SEO', html: 'Les moteurs de recherche comprennent mieux une page bien structurée : le h1 donne le sujet, le main le contenu important, les article les contenus indépendants.' },
      { title: 'Maintenance', html: 'Un dev qui ouvre le fichier comprend la page en un coup d’œil. <code>&lt;nav&gt;</code> se lit mieux que <code>&lt;div class="nav-wrapper-2"&gt;</code>.' },
    ] },
    { t: 'dev', html: 'Quand un dev parle de <b>« balisage sémantique »</b> ou de <b>« HTML sémantique »</b>, il veut dire : choisir chaque balise pour ce que le contenu <i>est</i>, pas pour son apparence. Tu entendras aussi « c’est de la <b>divite</b> » ou « une <b>soupe de div</b> » (trop de div), « les <b>landmarks</b> » (les zones header/nav/main/footer), « un <b>skip link</b> » (lien caché « Aller au contenu » en haut de page, comme celui de ce site : appuie sur Tab tout en haut pour le voir).' },
    { t: 'ux', html: 'Ton wireframe et le HTML sémantique parlent de la même chose : des zones, une hiérarchie, des actions. Annote tes maquettes avec les zones (header, nav, main, aside, footer), les niveaux de titres et la nature des éléments cliquables (lien ou bouton). C’est ce qu’on appelle souvent une maquette « annotée pour l’accessibilité », et les devs adorent.' },
    { t: 'quiz', q: 'Une page « Blog » affiche 10 cartes d’articles, chacune avec image, titre et résumé. Quelle balise pour chaque carte ?', choices: [C('<section>'), C('<article>'), C('<aside>'), C('<nav>')], answer: 1, explain: 'Chaque carte est un contenu autonome, qui aurait du sens seul : c’est un article.' },
    { t: 'quiz', q: 'Lesquelles de ces affirmations sont vraies ?', choices: ['Il ne faut qu’un seul main visible par page', 'Une div rend la page plus accessible qu’une section', 'Un vrai bouton est utilisable au clavier sans JavaScript', 'header ne peut apparaître qu’une fois par page'], answer: [0, 2], explain: 'Un seul main visible, oui. Un button natif marche au clavier. Une div n’a aucun sens particulier. Et header peut aussi servir d’en-tête à un article.' },
    { t: 'ex', id: 'soupe', title: 'Adieu la soupe de div', task: `Remplace chaque div par la bonne balise : le haut de page en ${C('<header>')}, le menu en ${C('<nav>')}, le contenu en ${C('<main>')}, le bas en ${C('<footer>')}. Pour le logo, un ${C('<p>')} fera l’affaire.`,
      html: '<div class="haut">\n  <div class="logo">Refuge des Pattes</div>\n  <div class="menu">\n    <a href="#">Accueil</a>\n    <a href="#">Adopter</a>\n    <a href="#">Contact</a>\n  </div>\n</div>\n<div class="contenu">\n  <h1>Bienvenue au refuge</h1>\n  <p>Douze chats attendent une famille.</p>\n</div>\n<div class="bas">\n  <p>Refuge des Pattes – 12 rue des Matous, Lyon</p>\n</div>', lines: 16,
      checks: [
        { label: `Le haut de page est un ${C('<header>')}`, test: u => !!u.$('header') && hasText(u, u.$('header'), 'refuge') },
        { label: `Le menu est un ${C('<nav>')} dans le header, avec ses 3 liens`, test: u => u.count('header nav a') >= 3 },
        { label: `Un seul ${C('<main>')}, qui contient le h1`, test: u => u.count('main') === 1 && !!u.$('main h1') },
        { label: `Le bas de page est un ${C('<footer>')}`, test: u => hasText(u, u.$('footer'), 'matous') },
        { label: 'Plus aucune div', test: u => u.count('div') === 0 },
      ],
      hint: 'Change le nom dans l’ouvrante ET dans la fermante. Les class peuvent rester (elles servent au CSS).',
      solution: { html: '<header class="haut">\n  <p class="logo">Refuge des Pattes</p>\n  <nav class="menu">\n    <a href="#">Accueil</a>\n    <a href="#">Adopter</a>\n    <a href="#">Contact</a>\n  </nav>\n</header>\n<main class="contenu">\n  <h1>Bienvenue au refuge</h1>\n  <p>Douze chats attendent une famille.</p>\n</main>\n<footer class="bas">\n  <p>Refuge des Pattes – 12 rue des Matous, Lyon</p>\n</footer>' } },
    { t: 'ex', id: 'articles', title: 'Des articles et un aside', task: `Chaque fiche de chat est un contenu autonome : transforme-les en ${C('<article>')}. L’encadré « Le saviez-vous ? » est complémentaire : fais-en un ${C('<aside>')}.`,
      html: '<main>\n  <h1>Nos chats à adopter</h1>\n  <div class="carte">\n    <h2>Biscotte</h2>\n    <p>Rousse, 3 ans, reine des cartons.</p>\n  </div>\n  <div class="carte">\n    <h2>Minuit</h2>\n    <p>Noir, 5 ans, timide mais câlin.</p>\n  </div>\n  <div class="carte">\n    <h2>Caramel</h2>\n    <p>Crème, 2 ans, championne de la sieste.</p>\n  </div>\n  <div class="info">\n    <h2>Le saviez-vous ?</h2>\n    <p>Un chat adulte dort en moyenne 12 à 16 heures par jour.</p>\n  </div>\n</main>', lines: 20,
      checks: [
        { label: 'Les 3 fiches sont des article dans le main', test: u => u.count('main article') === 3 },
        { label: 'Chaque article a son titre', test: u => u.count('article') > 0 && u.$$('article').every(a => !!a.querySelector('h2,h3')) },
        { label: '« Le saviez-vous ? » est un aside', test: u => hasText(u, u.$('aside'), 'saviez') && !hasText(u, u.$('aside'), 'biscotte') },
        { label: 'Plus aucune div', test: u => u.count('div') === 0 },
      ],
      hint: 'Trois &lt;div class="carte"&gt; deviennent &lt;article class="carte"&gt;, la dernière &lt;div class="info"&gt; devient &lt;aside class="info"&gt;. N’oublie pas les fermantes.',
      solution: { html: '<main>\n  <h1>Nos chats à adopter</h1>\n  <article class="carte">\n    <h2>Biscotte</h2>\n    <p>Rousse, 3 ans, reine des cartons.</p>\n  </article>\n  <article class="carte">\n    <h2>Minuit</h2>\n    <p>Noir, 5 ans, timide mais câlin.</p>\n  </article>\n  <article class="carte">\n    <h2>Caramel</h2>\n    <p>Crème, 2 ans, championne de la sieste.</p>\n  </article>\n  <aside class="info">\n    <h2>Le saviez-vous ?</h2>\n    <p>Un chat adulte dort en moyenne 12 à 16 heures par jour.</p>\n  </aside>\n</main>' } },
    { t: 'ex', id: 'button', title: 'Un vrai bouton', task: `Ce « bouton » est une div déguisée : impossible de l’atteindre au clavier. Remplace-la par un vrai ${C('<button>')} avec <code>type="button"</code>, en gardant la classe <code>bouton</code> (le CSS, en lecture seule, s’appliquera toujours).`,
      html: '<article class="carte">\n  <h2>Minuit</h2>\n  <p>Noir, 5 ans, timide mais câlin.</p>\n  <div class="bouton">Adopter Minuit</div>\n</article>',
      css: '.carte { font-family: system-ui, sans-serif; border: 3px solid #2a1a33; border-radius: 16px; padding: 12px 16px; max-width: 280px; }\n.bouton { display: inline-block; font: bold 16px system-ui, sans-serif; padding: 10px 18px; border-radius: 99px; border: 2px solid #2a1a33; background: #ff7a45; color: #2a1a33; cursor: pointer; }',
      edit: ['html'], lines: 6,
      checks: [
        { label: 'C’est un button, avec le texte « Adopter Minuit »', test: u => u.$$('button').some(b => hasText(u, b, 'adopter minuit')) },
        { label: 'Il garde la classe bouton', test: u => !!u.$('button.bouton') },
        { label: `Il a ${C('type="button"')}`, test: u => { const b = u.$('button'); return !!b && (b.getAttribute('type') || '').trim().toLowerCase() === 'button'; } },
        { label: 'Plus de div', test: u => u.count('div') === 0 },
      ],
      hint: '&lt;button class="bouton" type="button"&gt;Adopter Minuit&lt;/button&gt;. Le type="button" dit « je ne suis pas là pour envoyer un formulaire ».',
      solution: { html: '<article class="carte">\n  <h2>Minuit</h2>\n  <p>Noir, 5 ans, timide mais câlin.</p>\n  <button class="bouton" type="button">Adopter Minuit</button>\n</article>' },
      success: 'Essaie dans l’aperçu : clique dans l’aperçu puis appuie sur Tab, le bouton reçoit le focus.' },
  ],
});

/* ======================================================================
   Leçon 7 : formulaires
   ====================================================================== */
const FORM_DEMO = `<form>
  <label for="prenom">Prénom</label>
  <input type="text" id="prenom" name="prenom" autocomplete="given-name" required>

  <label for="mail">E-mail</label>
  <input type="email" id="mail" name="email" autocomplete="email" required>

  <label for="chat">Chat qui te plaît</label>
  <select id="chat" name="chat">
    <option value="biscotte">Biscotte</option>
    <option value="minuit">Minuit</option>
  </select>

  <label for="visite">Date de visite</label>
  <input type="date" id="visite" name="visite">

  <label>
    <input type="checkbox" name="news"> Recevoir la newsletter
  </label>

  <button type="submit">Envoyer</button>
</form>`;
const FORM_CSS = `form { display: grid; gap: 6px; max-width: 320px; font: 16px system-ui, sans-serif; }
label { font-weight: bold; margin-top: 6px; }
input, select { font: inherit; padding: 8px; border: 2px solid #2a1a33; border-radius: 8px; }
input[type=checkbox] { width: 20px; height: 20px; vertical-align: middle; }
button { font: inherit; font-weight: bold; margin-top: 10px; padding: 10px; border-radius: 99px; border: 2px solid #2a1a33; background: #ff7a45; }`;
L.push({
  id: 'html-formulaires', title: 'Formulaires', minutes: 15,
  summary: 'form, label, les types d’input, select, textarea, button, required : des formulaires que tout le monde peut remplir.',
  blocks: [
    { t: 'p', html: 'Les formulaires, c’est là que l’UX se joue : inscription, commande, contact, adoption… Un formulaire mal balisé fait fuir les gens (et rend fou un lecteur d’écran). Commence par jouer avec celui-ci : clique sur un label, essaie d’envoyer avec un e-mail invalide.' },
    { t: 'demo', html: FORM_DEMO, css: FORM_CSS, height: 470, lines: 8, caption: 'Clique sur « Prénom » : le curseur saute dans le champ. Envoie vide : le navigateur bloque et explique.' },
    { t: 'h', text: 'Les pièces du puzzle' },
    { t: 'table', head: ['Balise', 'Rôle'], rows: [
      [C('<form>'), 'Le conteneur. <code>action</code> = l’adresse où envoyer les données, <code>method</code> = comment (<code>get</code> ou <code>post</code>). Le côté serveur est expliqué dans le chapitre back-end.'],
      [C('<label>'), 'Le nom visible du champ. Relié au champ par <code>for</code> = l’<code>id</code> du champ (ou en entourant le champ).'],
      [C('<input>'), 'Un champ (orpheline). Son <code>type</code> change tout : clavier, contrôle, apparence.'],
      [C('<select>') + ' + ' + C('<option>'), 'Une liste déroulante. Chaque option a une <code>value</code> (envoyée) et un texte (affiché).'],
      [C('<textarea>'), 'Un texte long sur plusieurs lignes (pas orpheline : <code>&lt;textarea&gt;&lt;/textarea&gt;</code>).'],
      [C('<button>'), 'Un bouton. Dans un form, il est <code>type="submit"</code> par défaut : il envoie. Pour autre chose, mets <code>type="button"</code>.'],
      [C('<fieldset>') + ' + ' + C('<legend>'), 'Regroupe des champs liés (des boutons radio) sous une question commune.'],
    ] },
    { t: 'code', lang: 'html', code: '<!-- 1. Avec for / id -->\n<label for="mail">E-mail</label>\n<input type="email" id="mail" name="email">\n\n<!-- 2. En entourant le champ -->\n<label>\n  <input type="checkbox" name="news"> Recevoir la newsletter\n</label>', title: 'Deux façons de relier un label' },
    { t: 'p', html: 'Un [[label]] bien relié, c’est trois cadeaux : un clic sur le texte active le champ (cible plus grande, merci les pouces sur mobile), le lecteur d’écran annonce « E-mail, champ de saisie », et le dev sait à quoi sert le champ.' },
    { t: 'h', text: 'Les types d’input' },
    { t: 'table', head: ['type', 'Pour', 'Bonus'], rows: [
      [C('text'), 'Texte court (nom, ville)', ''],
      [C('email'), 'Adresse e-mail', 'Clavier mobile avec @, vérifie le format'],
      [C('password'), 'Mot de passe', 'Caractères masqués'],
      [C('tel'), 'Téléphone', 'Pavé numérique sur mobile'],
      [C('number'), 'Une quantité (nombre de chats)', '<code>min</code>, <code>max</code>, <code>step</code>. Pas pour un code postal ou un numéro de carte !'],
      [C('date'), 'Une date', 'Calendrier natif'],
      [C('checkbox'), 'Cases à cocher : 0, 1 ou plusieurs choix', ''],
      [C('radio'), 'Un seul choix parmi plusieurs', 'Tous les radios d’un groupe ont le même <code>name</code>'],
      [C('search') + ', ' + C('url') + ', ' + C('range') + ', ' + C('file') + ', ' + C('color'), 'Recherche, adresse web, curseur, fichier, couleur', ''],
    ] },
    { t: 'p', html: `Attributs essentiels : <code>name</code> (le nom de la donnée envoyée au serveur : <b>sans name, le champ n’est pas envoyé</b>), <code>id</code> (pour le label), <code>required</code> (obligatoire), <code>value</code> (valeur), <code>autocomplete</code> (aide le navigateur à pré-remplir : <code>email</code>, <code>given-name</code>, <code>tel</code>…), <code>placeholder</code> (texte d’exemple).` },
    { t: 'warn', title: 'Le placeholder n’est pas un label', html: 'Le texte gris dans le champ disparaît dès qu’on tape : impossible de vérifier ce qu’on devait saisir. Il est souvent trop pâle pour être lisible, on le confond avec une valeur déjà remplie, et il n’est pas annoncé de façon fiable par tous les lecteurs d’écran. Garde toujours un label visible ; le [[placeholder]] sert au mieux à donner un exemple de format (« 06 12 34 56 78 »).' },
    { t: 'ux', html: 'Un bon formulaire : labels <b>visibles au-dessus</b> des champs, le bon <code>type</code> (donc le bon clavier mobile), le moins de champs possible, les champs facultatifs signalés (ou les obligatoires, mais pas les deux), des <b>messages d’erreur précis, à côté du champ</b> (« L’e-mail doit contenir un @ » plutôt que « Erreur »), et une validation au bon moment (pas d’erreur rouge avant même que la personne ait fini de taper). Un bouton d’envoi qui dit ce qu’il fait : « Envoyer ma demande » plutôt que « Valider ».' },
    { t: 'dev', html: 'Phrases de réunion : « le <b>name</b> du champ » (la clé reçue par le back-end), « la <b>validation native</b> » (required, type email… gérés par le navigateur), « on valide <b>côté client</b> ET <b>côté serveur</b> ». Retiens bien : la validation côté client, c’est pour le <b>confort</b> ; côté serveur, c’est pour la <b>sécurité</b>, car n’importe qui peut contourner le navigateur. Pour relier un message d’erreur à son champ, les devs utilisent l’attribut <code>aria-describedby</code>.' },
    { t: 'quiz', q: 'Pourquoi un placeholder ne remplace-t-il pas un label ?', choices: ['Il disparaît quand on commence à taper', 'Il est souvent trop pâle pour être bien lu', 'Il empêche l’envoi du formulaire', 'Tous les lecteurs d’écran ne l’annoncent pas de façon fiable'], answer: [0, 1, 3], explain: 'Le placeholder n’empêche rien d’être envoyé, mais il n’a aucune des qualités d’un label : il s’efface, il est pâle, et son annonce n’est pas garantie.' },
    { t: 'quiz', q: 'Quel type pour un numéro de téléphone ?', choices: [C('type="number"'), C('type="tel"'), C('type="text"'), C('type="phone"')], answer: 1, explain: '<code>tel</code> affiche le pavé numérique sur mobile. <code>number</code> est fait pour les quantités : il ajoute des flèches et refuse les espaces et le « + » (+33…). <code>phone</code> n’existe pas.' },
    { t: 'ex', id: 'news', title: 'La newsletter des moustaches', task: 'Dans le formulaire, ajoute : un label « Ton e-mail », un champ e-mail <b>obligatoire</b> relié à ce label et doté d’un <code>name</code>, puis un bouton « S’abonner ».',
      html: '<form>\n  <!-- label, champ e-mail, bouton -->\n</form>', lines: 7, previewHeight: 160,
      checks: [
        { label: `Un champ ${C('type="email"')}`, test: u => !!u.$('input[type=email]') },
        { label: 'Il a un label relié', test: u => labelled(u, u.$('input[type=email]')) },
        { label: `Il est obligatoire (${C('required')})`, test: u => { const i = u.$('input[type=email]'); return !!i && i.hasAttribute('required'); } },
        { label: `Il a un ${C('name')} (pour le serveur)`, test: u => { const i = u.$('input[type=email]'); return !!i && !!(i.getAttribute('name') || '').trim(); } },
        { label: 'Un bouton d’envoi avec un texte', test: u => u.$$('form button').some(b => (b.getAttribute('type') || 'submit').trim().toLowerCase() === 'submit' && u.text(b).length > 1) || u.$$('form input[type=submit]').some(i => (i.getAttribute('value') || '').trim().length > 1) },
      ],
      hint: 'Le for du label = l’id du champ. Exemple : &lt;label for="mail"&gt;…&lt;/label&gt; puis &lt;input type="email" id="mail" name="email" required&gt;.',
      solution: { html: '<form>\n  <label for="mail">Ton e-mail</label>\n  <input type="email" id="mail" name="email" required>\n  <button>S’abonner</button>\n</form>' },
      success: 'Essaie d’envoyer le formulaire vide dans l’aperçu : le navigateur proteste tout seul.' },
    { t: 'ex', id: 'adoption', title: 'Le formulaire d’adoption', task: `Les « étiquettes » sont de simples paragraphes. Remplace-les par de vrais labels reliés, ajoute une liste déroulante (${C('<select>')}) avec Biscotte, Minuit et Caramel, et une zone de texte (${C('<textarea>')}) pour le message.`,
      html: '<form>\n  <p>Ton prénom</p>\n  <input type="text">\n\n  <p>Le chat qui te plaît</p>\n  <!-- liste déroulante -->\n\n  <p>Ton message</p>\n  <!-- zone de texte -->\n\n  <button>Envoyer ma demande</button>\n</form>', lines: 14, previewHeight: 260,
      checks: [
        { label: 'Une liste déroulante avec 3 options', test: u => u.count('select option') >= 3 },
        { label: 'Une zone de texte textarea', test: u => !!u.$('textarea') },
        { label: 'Chaque champ (input, select, textarea) a son label relié', test: u => { const f = u.$$('input, select, textarea'); return f.length >= 3 && f.every(x => labelled(u, x)); } },
        { label: 'Plus de paragraphes qui font semblant d’être des labels', test: u => u.$$('form p').every(p => !!p.querySelector('label')) },
      ],
      hint: 'Chaque &lt;p&gt; devient &lt;label for="…"&gt;, et chaque champ reçoit l’id correspondant. Le select contient trois &lt;option&gt;.',
      solution: { html: '<form>\n  <label for="prenom">Ton prénom</label>\n  <input type="text" id="prenom" name="prenom">\n\n  <label for="chat">Le chat qui te plaît</label>\n  <select id="chat" name="chat">\n    <option value="biscotte">Biscotte</option>\n    <option value="minuit">Minuit</option>\n    <option value="caramel">Caramel</option>\n  </select>\n\n  <label for="message">Ton message</label>\n  <textarea id="message" name="message" rows="4"></textarea>\n\n  <button>Envoyer ma demande</button>\n</form>' } },
    { t: 'ex', id: 'radio', title: 'Radio ou case à cocher ?', task: 'Tout est inversé ! « Oui / Non » est un choix unique : ce doivent être <b>deux boutons radio</b> du même groupe, regroupés dans un <code>fieldset</code> avec la question en <code>legend</code>. L’accord, lui, est une <b>case à cocher obligatoire</b>. Chaque champ doit avoir son label.',
      html: '<form>\n  <p>As-tu déjà un chat ?</p>\n  <input type="checkbox"> Oui\n  <input type="checkbox"> Non\n\n  <p><input type="radio"> J’accepte d’être recontacté·e</p>\n\n  <button>Envoyer</button>\n</form>', lines: 14, previewHeight: 220,
      checks: [
        { label: 'Oui et Non sont deux boutons radio', test: u => u.count('input[type=radio]') === 2 },
        { label: 'Les deux radios ont le même name', test: u => { const r = u.$$('input[type=radio]'); return r.length === 2 && !!r[0].name && r[0].name === r[1].name; } },
        { label: 'Ils sont dans un fieldset avec une legend', test: u => u.count('fieldset input[type=radio]') === 2 && u.text(u.$('fieldset legend')).length > 2 },
        { label: 'L’accord est une case à cocher obligatoire', test: u => { const c = u.$$('input[type=checkbox]'); return c.length === 1 && c[0].hasAttribute('required'); } },
        { label: 'Chaque radio et case à cocher a son label', test: u => { const f = u.$$('input[type=radio], input[type=checkbox]'); return f.length === 3 && f.every(x => labelled(u, x)); } },
      ],
      hint: 'Le plus simple pour le label : l’entourer. &lt;label&gt;&lt;input type="radio" name="chat" value="oui"&gt; Oui&lt;/label&gt;. La question va dans &lt;legend&gt;, juste après &lt;fieldset&gt;.',
      solution: { html: '<form>\n  <fieldset>\n    <legend>As-tu déjà un chat ?</legend>\n    <label><input type="radio" name="deja-chat" value="oui"> Oui</label>\n    <label><input type="radio" name="deja-chat" value="non"> Non</label>\n  </fieldset>\n\n  <p><label><input type="checkbox" name="accord" required> J’accepte d’être recontacté·e</label></p>\n\n  <button>Envoyer</button>\n</form>' } },
  ],
});

/* ======================================================================
   Leçon 8 : tableaux
   ====================================================================== */
L.push({
  id: 'html-tableaux', title: 'Tableaux de données', minutes: 10,
  summary: 'table, caption, thead, tbody, tr, th, td : quand un tableau est le bon outil… et quand il ne l’est surtout pas.',
  blocks: [
    { t: 'demo', html: '<table>\n  <caption>Les pensionnaires du refuge</caption>\n  <thead>\n    <tr>\n      <th scope="col">Nom</th>\n      <th scope="col">Âge</th>\n      <th scope="col">Couleur</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Biscotte</td>\n      <td>3 ans</td>\n      <td>Rousse</td>\n    </tr>\n    <tr>\n      <td>Minuit</td>\n      <td>5 ans</td>\n      <td>Noir</td>\n    </tr>\n  </tbody>\n</table>', css: 'table { border-collapse: collapse; font: 15px system-ui, sans-serif; }\ncaption { font-weight: bold; margin-bottom: 6px; }\nth, td { border: 2px solid #2a1a33; padding: 6px 10px; text-align: left; }\nthead { background: #ffe6d9; }', height: 230, lines: 6, caption: 'Ajoute une ligne pour Caramel (2 ans, crème).' },
    { t: 'table', head: ['Balise', 'Rôle'], rows: [
      [C('<table>'), 'Le tableau.'],
      [C('<caption>'), 'Son titre, juste après l’ouvrante table. Annoncé par les lecteurs d’écran.'],
      [C('<thead>') + ', ' + C('<tbody>') + ', ' + C('<tfoot>'), 'En-tête, corps, pied (totaux). Si tu oublies tbody, le navigateur l’ajoute tout seul.'],
      [C('<tr>'), '<i>Table row</i> : une ligne.'],
      [C('<th>'), '<i>Table header</i> : une cellule d’en-tête. <code>scope="col"</code> (en-tête de colonne) ou <code>scope="row"</code> (en-tête de ligne).'],
      [C('<td>'), '<i>Table data</i> : une cellule de données.'],
      ['<code>colspan</code> / <code>rowspan</code>', 'Une cellule qui s’étale sur plusieurs colonnes / lignes.'],
    ] },
    { t: 'p', html: 'Grâce aux th, un lecteur d’écran peut dire « Minuit, Âge, 5 ans » quand on se déplace dans le tableau. Sans eux, il ne lit que « 5 ans »… cinq ans de quoi ?' },
    { t: 'h', text: 'Pour des données, pas pour la mise en page' },
    { t: 'cards', items: [
      { title: 'Oui', color: '#3fd8b0', html: 'Des données à <b>deux dimensions</b>, qu’on compare en lignes et en colonnes : planning, tarifs, comparatif d’offres, résultats, horaires.' },
      { title: 'Non', color: '#ff8fab', html: 'Pour placer des blocs côte à côte (une grille de cartes, une mise en page en colonnes). Ça, c’est le travail du CSS : Flexbox et Grid. Les tableaux de mise en page datent des années 1990.' },
    ] },
    { t: 'tip', html: 'Seule exception qui survit en 2026 : les <b>e-mails HTML</b> (newsletters). Les logiciels de messagerie lisent mal le CSS moderne, alors on y fait encore la mise en page avec des tableaux. Si un jour tu designes une newsletter, ton dev te le rappellera.' },
    { t: 'ux', html: 'Un tableau de 6 colonnes ne tient pas sur un téléphone. Prévois dans tes maquettes ce qui se passe en mobile : défilement horizontal du tableau (avec un indice visuel), colonnes masquées, ou transformation en cartes. Et pense aux fonctions attendues : tri par colonne, filtre, ligne d’en-tête qui reste visible (<i>sticky</i>)… Le HTML ne fait rien de tout ça seul : c’est du CSS et du JavaScript.' },
    { t: 'quiz', q: 'Dans lesquels de ces cas un tableau HTML est-il le bon choix ?', choices: ['Les horaires d’ouverture jour par jour, matin et après-midi', 'Une grille de 12 cartes de chats', 'Un comparatif des formules de parrainage (prix, avantages)', 'Mettre le menu à gauche et le contenu à droite'], answer: [0, 2], explain: 'Horaires et comparatif sont des données à deux dimensions. Une grille de cartes ou une mise en page en colonnes, c’est du CSS (Grid, Flexbox).' },
    { t: 'ex', id: 'table', title: 'Le tableau des pensionnaires', task: `Transforme les données du commentaire en vrai tableau : un ${C('<caption>')}, une ligne d’en-tête dans ${C('<thead>')} avec 3 ${C('<th>')}, puis 3 lignes de données dans ${C('<tbody>')}.`,
      html: '<!--\n  Nom      | Âge   | Couleur\n  Biscotte | 3 ans | rousse\n  Minuit   | 5 ans | noir\n  Caramel  | 2 ans | crème\n-->\n', lines: 14, previewHeight: 200,
      checks: [
        { label: 'Un tableau avec une légende (caption)', test: u => u.text(u.$('table caption')).length > 2 },
        { label: 'Une ligne d’en-tête dans thead avec 3 th', test: u => u.count('thead tr') === 1 && u.count('thead th') === 3 },
        { label: '3 lignes de données dans tbody', test: u => u.count('tbody tr') === 3 },
        { label: 'Chaque ligne de données a 3 cellules', test: u => u.count('tbody tr') > 0 && u.$$('tbody tr').every(tr => tr.querySelectorAll('td, th').length === 3) },
      ],
      hint: 'Structure : table > caption, puis thead > tr > th (×3), puis tbody > tr (×3) > td (×3).',
      solution: { html: '<table>\n  <caption>Les pensionnaires</caption>\n  <thead>\n    <tr><th scope="col">Nom</th><th scope="col">Âge</th><th scope="col">Couleur</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>Biscotte</td><td>3 ans</td><td>rousse</td></tr>\n    <tr><td>Minuit</td><td>5 ans</td><td>noir</td></tr>\n    <tr><td>Caramel</td><td>2 ans</td><td>crème</td></tr>\n  </tbody>\n</table>' } },
    { t: 'ex', id: 'scope', title: 'Le planning des bénévoles', task: `Ce tableau n’a que des td. Fais de « Samedi » et « Dimanche » des en-têtes de colonne (${C('<th scope="col">')}), et de « Matin » et « Après-midi » des en-têtes de ligne (${C('<th scope="row">')}). Range la première ligne dans un ${C('<thead>')}.`,
      html: '<table>\n  <caption>Planning des bénévoles</caption>\n  <tr>\n    <td></td>\n    <td>Samedi</td>\n    <td>Dimanche</td>\n  </tr>\n  <tr>\n    <td>Matin</td>\n    <td>Lou</td>\n    <td>Sam</td>\n  </tr>\n  <tr>\n    <td>Après-midi</td>\n    <td>Inès</td>\n    <td>Lou</td>\n  </tr>\n</table>',
      css: 'table { border-collapse: collapse; font: 15px system-ui, sans-serif; }\nth, td { border: 2px solid #2a1a33; padding: 6px 10px; }\nth { background: #ffe6d9; }', edit: ['html'], lines: 18, previewHeight: 200,
      checks: [
        { label: 'Samedi et Dimanche sont des th scope="col"', test: u => { const t = u.$$('th[scope=col]').map(x => nrm(u.text(x))); return t.includes('samedi') && t.includes('dimanche'); } },
        { label: 'Matin et Après-midi sont des th scope="row"', test: u => { const t = u.$$('th[scope=row]').map(x => nrm(u.text(x))); return t.includes('matin') && t.includes('apres-midi'); } },
        { label: 'La première ligne est dans un thead', test: u => { const r = u.$('thead tr'); return !!r && hasText(u, r, 'samedi'); } },
        { label: 'Les prénoms restent des td', test: u => u.$$('td').filter(td => u.text(td)).length === 4 },
      ],
      hint: 'Change &lt;td&gt;Samedi&lt;/td&gt; en &lt;th scope="col"&gt;Samedi&lt;/th&gt;, etc. Entoure la 1re ligne (&lt;tr&gt;…&lt;/tr&gt;) de &lt;thead&gt;…&lt;/thead&gt;. La case vide en haut à gauche peut rester un td.',
      solution: { html: '<table>\n  <caption>Planning des bénévoles</caption>\n  <thead>\n    <tr>\n      <td></td>\n      <th scope="col">Samedi</th>\n      <th scope="col">Dimanche</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope="row">Matin</th>\n      <td>Lou</td>\n      <td>Sam</td>\n    </tr>\n    <tr>\n      <th scope="row">Après-midi</th>\n      <td>Inès</td>\n      <td>Lou</td>\n    </tr>\n  </tbody>\n</table>' } },
  ],
});

/* ======================================================================
   Leçon 9 : accessibilité et bonnes pratiques
   ====================================================================== */
L.push({
  id: 'html-accessibilite', title: 'Accessibilité et bonnes pratiques', minutes: 14,
  summary: 'La check-list d’une page propre, ARIA en une phrase, le validateur, et les erreurs de débutant à repérer d’un coup d’œil.',
  blocks: [
    { t: 'p', html: 'L’[[accessibilité]] (on écrit souvent <b>a11y</b> : a, 11 lettres, y), c’est faire en sorte que tout le monde puisse utiliser un site : personnes aveugles ou malvoyantes, sourdes, qui naviguent au clavier, avec un tremblement, une dyslexie… mais aussi toi, en plein soleil sur ton téléphone, avec un bras cassé ou une connexion lente. La bonne nouvelle : <b>une grande partie du travail, c’est du HTML bien choisi</b>, et tu le sais déjà faire.' },
    { t: 'h', text: 'La check-list d’une page propre' },
    { t: 'steps', items: [
      { title: 'La langue', html: '<code>&lt;html lang="fr"&gt;</code> : le lecteur d’écran lit avec le bon accent.' },
      { title: 'Les titres', html: 'Un h1, puis une hiérarchie sans saut. On doit comprendre la page rien qu’avec ses titres.' },
      { title: 'Les zones', html: 'header, nav, main, footer : des repères pour sauter d’une zone à l’autre.' },
      { title: 'Les images', html: 'Un alt utile pour les images informatives, <code>alt=""</code> pour les décoratives.' },
      { title: 'Les liens et boutons', html: 'Un texte qui dit où ça mène ou ce que ça fait. Lien pour aller, bouton pour agir. Jamais de div cliquable.' },
      { title: 'Les formulaires', html: 'Un label relié à chaque champ, des erreurs claires à côté du champ.' },
      { title: 'L’ordre du HTML', html: 'Le lecteur d’écran et la touche Tab suivent l’ordre du <b>code</b>, pas l’ordre visuel. Si le CSS déplace un bloc, l’ordre de lecture ne change pas : écris le HTML dans l’ordre logique.' },
      { title: 'Les contrastes et le focus', html: 'Côté CSS et design : texte assez contrasté, et un contour visible sur l’élément actif au clavier (ne jamais le supprimer sans le remplacer).' },
    ] },
    { t: 'ux', html: 'Repères chiffrés des normes (WCAG 2.2, niveau AA) à connaître en tant que designer : contraste d’au moins <b>4,5:1</b> pour le texte courant et <b>3:1</b> pour le gros texte et les éléments d’interface (bordure d’un champ, icône) ; cibles cliquables d’au moins <b>24 × 24 px</b> (44 × 44 recommandé) ; ne jamais transmettre une info <b>uniquement par la couleur</b> (un champ en erreur : rouge <i>et</i> un message). En France, le référentiel officiel est le <b>RGAA</b>, et depuis juin 2025 l’<b>European Accessibility Act</b> impose l’accessibilité à de nombreux services privés (e-commerce, banque, transport…).' },
    { t: 'h', text: 'ARIA en une phrase' },
    { t: 'p', html: '[[ARIA]] est un ensemble d’attributs (<code>role</code>, <code>aria-label</code>, <code>aria-expanded</code>…) qui ajoutent des informations pour les technologies d’assistance quand le HTML seul ne suffit pas, par exemple pour un menu déroulant fait en JavaScript.' },
    { t: 'code', lang: 'html', code: '<!-- Un bouton qui ne contient qu’une icône : on lui donne un nom -->\n<button type="button" aria-label="Fermer">\n  <svg aria-hidden="true">…</svg>\n</button>\n\n<!-- Un bouton qui ouvre un menu : on dit s’il est ouvert -->\n<button type="button" aria-expanded="false">Menu</button>' },
    { t: 'warn', title: 'Première règle d’ARIA', html: 'Si une balise HTML native fait le travail, utilise-la. Un <code>&lt;button&gt;</code> vaut mieux qu’une <code>&lt;div role="button"&gt;</code> : il gère déjà le clavier et le focus. Les experts le répètent : « pas d’ARIA vaut mieux qu’un mauvais ARIA ».' },
    { t: 'h', text: 'Les outils pour vérifier' },
    { t: 'table', head: ['Outil', 'Ce qu’il vérifie'], rows: [
      ['<b>Le [[validateur]] du W3C</b> (validator.w3.org)', 'La grammaire du HTML : balises mal fermées, attributs inconnus, id en double, alt manquant.'],
      ['<b>Lighthouse</b> (dans les outils de développement de Chrome)', 'Un score d’accessibilité, de performance et de SEO, avec la liste des problèmes.'],
      ['<b>axe DevTools</b>, <b>WAVE</b> (extensions)', 'Les problèmes d’accessibilité détectables automatiquement, directement sur la page.'],
      ['<b>Ton clavier</b>', 'Débranche la souris : Tab, Maj+Tab, Entrée, Espace. Tout est atteignable ? Le focus est visible ?'],
      ['<b>Un lecteur d’écran</b>', 'NVDA (Windows, gratuit), VoiceOver (intégré aux Mac et iPhone), TalkBack (Android). Quelques minutes suffisent pour tout comprendre.'],
    ] },
    { t: 'tip', html: 'Les outils automatiques ne trouvent qu’une partie des problèmes. Ils te diront qu’un alt manque, pas que ton alt est à côté de la plaque. Rien ne remplace un test au clavier et quelques minutes avec un lecteur d’écran.' },
    { t: 'h', text: 'Les erreurs de débutant' },
    { t: 'table', head: ['Erreur', 'Faux', 'Juste'], rows: [
      ['Fermante oubliée ou mal nommée', C('<h2>Nos chats</h3>'), C('<h2>Nos chats</h2>')],
      ['Imbrication croisée', C('<em><strong>Oui</em></strong>'), C('<em><strong>Oui</strong></em>')],
      ['Guillemet oublié', C('<a href="adoption.html>'), C('<a href="adoption.html">')],
      ['Valeur avec espace sans guillemets', C('<p class=chat roux>'), C('<p class="chat roux">')],
      ['id en double (un id est unique dans la page)', C('<p id="info">') + ' ×2', 'Une <code>class</code> pour les répétitions'],
      ['li hors d’une liste', C('<li>Croquettes</li>'), C('<ul><li>Croquettes</li></ul>')],
      ['Bloc dans un paragraphe', C('<p><div>…</div></p>'), 'Un p ne contient que du texte et des éléments « en ligne »'],
      ['Lien dans un lien', C('<a …><a …>…</a></a>'), 'Deux liens séparés'],
    ] },
    { t: 'p', html: 'Le piège : le navigateur est très tolérant. Il « répare » ces erreurs en silence et la page s’affiche quand même… mais chaque navigateur répare à sa façon, et le CSS ou le JavaScript peuvent ensuite se comporter bizarrement. D’où le validateur.' },
    { t: 'widget', name: 'html-bugs', id: 'bugs' },
    { t: 'dev', html: 'Vocabulaire : « le <b>W3C</b> » et « le <b>WHATWG</b> » (les organismes qui écrivent les standards du web ; aujourd’hui c’est le WHATWG qui maintient la norme HTML, dite <i>Living Standard</i>), « ça <b>valide</b> » (zéro erreur au validateur), « un <b>audit a11y</b> », « la <b>conformité RGAA</b> », « le <b>focus</b> », « la <b>navigation clavier</b> », « le <b>lecteur d’écran</b> » (<i>screen reader</i>).' },
    { t: 'quiz', q: 'Ton dev propose : « Je mets une div avec role="button" et un onclick ». Que lui réponds-tu ?', choices: ['Parfait, c’est accessible grâce au role', 'Pourquoi pas un vrai button ? Il gère déjà le clavier et le focus', 'Il faut plutôt un lien'], answer: 1, explain: 'Première règle d’ARIA : si une balise native existe, on l’utilise. La div avec role="button" n’est toujours pas atteignable au clavier sans code en plus (tabindex, gestion d’Entrée et d’Espace).' },
    { t: 'quiz', q: 'En CSS, on affiche visuellement le bloc « Adopter » avant le bloc « Présentation », alors qu’il est après dans le HTML. Que se passe-t-il pour un lecteur d’écran ?', choices: ['Il suit l’ordre visuel', 'Il suit l’ordre du HTML : Présentation, puis Adopter', 'Il lit les deux en même temps'], answer: 1, explain: 'Les technologies d’assistance et la touche Tab suivent l’ordre du code source. D’où l’importance d’écrire le HTML dans l’ordre logique de lecture.' },
    { t: 'ex', id: 'repare', title: 'Répare ce code', task: 'Ce code s’affiche à peu près, mais il est truffé d’erreurs. Corrige-les toutes : fermante du titre, balises croisées, guillemets manquants.',
      html: '<h1>Refuge des Pattes</h2>\n<p>Biscotte cherche une famille.</p>\n<p>Elle adore <strong>les <em>boîtes</strong></em> en carton.</p>\n<a href=adoption.html class=lien principal>Adopter Biscotte</a>', lines: 6,
      checks: [
        { label: `Le h1 est fermé par ${C('</h1>')}`, test: u => u.has(/<h1(\s[^>]*)?>[^<]*<\/h1>/i, 'html') && !u.has(/<\/h2>/i, 'html') },
        { label: 'Les balises strong et em ne se croisent plus', test: u => u.has(/<\/em>\s*<\/strong>/i, 'html') && !u.has(/<\/strong>\s*<\/em>/i, 'html') },
        { label: 'Le lien a bien les deux classes « lien » et « principal »', test: u => { const a = u.$('a'); return !!a && a.classList.contains('lien') && a.classList.contains('principal'); } },
        { label: 'Toutes les valeurs d’attributs sont entre guillemets', test: u => !u.has(/\s[\w-]+\s*=\s*[^"'\s>]/, 'html') && u.has(/href\s*=\s*["']adoption\.html["']/i, 'html') },
      ],
      hint: 'Trois erreurs : &lt;/h2&gt; au lieu de &lt;/h1&gt; ; em a été ouvert en dernier, il doit donc être fermé en premier ; et href="…" class="…" ont besoin de guillemets.',
      solution: { html: '<h1>Refuge des Pattes</h1>\n<p>Biscotte cherche une famille.</p>\n<p>Elle adore <strong>les <em>boîtes</em></strong> en carton.</p>\n<a href="adoption.html" class="lien principal">Adopter Biscotte</a>' } },
    { t: 'ex', id: 'a11y', title: 'Rends cette carte accessible', task: 'Quatre problèmes d’accessibilité : une photo sans alt, un lien « cliquez ici », un champ sans label (juste un placeholder), et un faux bouton en div. Corrige-les.',
      html: '<article>\n  <img src="minuit.jpg" width="120" height="120">\n  <h2>Minuit</h2>\n  <p>Noir, 5 ans. Pour le rencontrer, <a href="minuit.html">cliquez ici</a>.</p>\n  <form>\n    <input type="email" placeholder="Ton e-mail">\n    <div class="bouton">Me prévenir</div>\n  </form>\n</article>', lines: 12, previewHeight: 330,
      checks: [
        { label: 'La photo a un alt descriptif (au moins 2 mots)', test: u => { const i = u.$('img'); return !!i && (i.getAttribute('alt') || '').trim().split(/\s+/).length >= 2; } },
        { label: 'Le lien dit où il mène (plus de « cliquez ici »)', test: u => { const a = u.$('a'); return !!a && u.text(a).length >= 8 && !/cliqu|^ici$|\bici\b/i.test(u.text(a)); } },
        { label: 'Le champ e-mail a un label relié', test: u => labelled(u, u.$('input[type=email]')) },
        { label: 'Le faux bouton est devenu un vrai button', test: u => u.$$('form button').some(b => hasText(u, b, 'prevenir')) && u.count('div') === 0 },
      ],
      hint: 'Pour le lien : rends le texte autonome, par exemple « Rencontrer Minuit ». Pour le champ : &lt;label for="…"&gt; + id. Pour le bouton : &lt;button&gt;.',
      solution: { html: '<article>\n  <img src="minuit.jpg" alt="Minuit, chat noir, assis bien droit" width="120" height="120">\n  <h2>Minuit</h2>\n  <p>Noir, 5 ans. <a href="minuit.html">Rencontrer Minuit</a></p>\n  <form>\n    <label for="mail">Ton e-mail</label>\n    <input type="email" id="mail" name="email" placeholder="nom@exemple.fr">\n    <button>Me prévenir</button>\n  </form>\n</article>' },
      success: 'Cette carte est maintenant utilisable au clavier, à la voix et à l’oreille.' },
  ],
});

/* ======================================================================
   Enregistrement
   ====================================================================== */
PB.chapter({
  id: 'html', order: 10, glyph: '</>', color: '#ff7a45',
  title: 'HTML',
  subtitle: 'La structure et le sens de chaque page web.',
  intro: 'On repart de zéro : des [[balise|balises]] à une page complète, propre, sémantique et accessible. À la fin, tu sauras lire le HTML d’un dev et en écrire toi-même.',
  lessons: L,
});

PB.terms([
  { term: 'Balise', cat: 'HTML', also: ['tag', 'balises'], def: 'Une étiquette entre chevrons, comme <code>&lt;p&gt;</code>, qui dit au navigateur ce qu’est un contenu. La plupart vont par paire : ouvrante <code>&lt;p&gt;</code> et fermante <code>&lt;/p&gt;</code>.', say: '« Mets une balise h2 » = fais de ce texte un titre de niveau 2.' },
  { term: 'Élément', cat: 'HTML', def: 'L’ensemble balise ouvrante + contenu + balise fermante. <code>&lt;p&gt;Miaou&lt;/p&gt;</code> est un élément p. Dans la pratique, on dit souvent « balise » pour « élément ».' },
  { term: 'Attribut', cat: 'HTML', also: ['attributs'], def: 'Un réglage écrit dans la balise ouvrante, sous la forme <code>nom="valeur"</code> : <code>href</code>, <code>src</code>, <code>alt</code>, <code>class</code>, <code>id</code>…', say: '« Ajoute un attribut alt sur l’image. »' },
  { term: 'Balise orpheline', cat: 'HTML', also: ['élément vide', 'void element', 'balise auto-fermante'], def: 'Une balise sans contenu ni fermante : <code>&lt;img&gt;</code>, <code>&lt;br&gt;</code>, <code>&lt;input&gt;</code>, <code>&lt;meta&gt;</code>, <code>&lt;link&gt;</code>, <code>&lt;hr&gt;</code>. La barre finale (<code>&lt;br /&gt;</code>) est facultative en HTML, obligatoire en JSX (React).' },
  { term: 'Imbrication', cat: 'HTML', also: ['nesting', 'imbriquer'], def: 'Le fait de ranger des éléments les uns dans les autres, comme des poupées russes. Règle : la dernière balise ouverte est la première fermée. On parle d’éléments parents et enfants.' },
  { term: 'Commentaire HTML', cat: 'HTML', def: 'Un texte entre <code>&lt;!--</code> et <code>--&gt;</code>, ignoré par le navigateur. Sert à laisser des notes aux humains. Attention : il reste visible dans le code source de la page.' },
  { term: 'DOCTYPE', cat: 'HTML', def: 'La toute première ligne d’une page : <code>&lt;!DOCTYPE html&gt;</code>. Elle dit au navigateur d’utiliser le HTML moderne, et non le mode de compatibilité avec les vieux sites (« quirks mode »).' },
  { term: 'Head', cat: 'HTML', also: ['<head>', 'en-tête du document'], def: 'La partie invisible de la page : encodage, viewport, titre d’onglet, description, liens vers le CSS. À ne pas confondre avec <code>&lt;header&gt;</code>, l’en-tête visible.', say: '« C’est dans le head » = dans les coulisses de la page.' },
  { term: 'Body', cat: 'HTML', also: ['<body>'], def: 'La partie visible de la page : tout ce qui s’affiche (titres, textes, images, formulaires…).' },
  { term: 'Métadonnées', cat: 'HTML', also: ['meta', 'balise meta', 'métas'], def: 'Des données sur la page elle-même (encodage, description, langue, image de partage sur les réseaux…), écrites dans le head avec des balises <code>&lt;meta&gt;</code>.', say: '« Il faut ajouter les métas Open Graph » = les infos utilisées quand on partage le lien sur un réseau social.' },
  { term: 'Emmet', cat: 'HTML', def: 'Un raccourci intégré à VS Code : tu tapes une abréviation puis Tab, il écrit le HTML. <code>!</code> donne un squelette complet, <code>ul>li*3</code> une liste de 3 éléments.' },
  { term: 'URL absolue', cat: 'HTML', also: ['lien absolu', 'chemin absolu'], def: 'Une adresse complète, avec le protocole et le domaine : <code>https://exemple.fr/chats.html</code>. Obligatoire pour pointer vers un autre site.' },
  { term: 'URL relative', cat: 'HTML', also: ['lien relatif', 'chemin relatif'], def: 'Une adresse écrite par rapport à la page actuelle : <code>adoption.html</code>, <code>chats/minuit.html</code>, <code>../index.html</code> (<code>..</code> = dossier parent).' },
  { term: 'Ancre', cat: 'HTML', also: ['anchor', 'lien d’ancre'], def: 'Un lien vers un endroit précis d’une page : <code>href="#horaires"</code> mène à l’élément qui a <code>id="horaires"</code>. (La balise <code>a</code> tient d’ailleurs son nom de l’anglais <i>anchor</i>.)' },
  { term: 'Texte alternatif', cat: 'HTML', also: ['alt', 'attribut alt'], def: 'L’attribut <code>alt</code> d’une image : le texte qui la remplace pour les lecteurs d’écran, si elle ne charge pas, et pour les moteurs de recherche. Vide (<code>alt=""</code>) pour une image purement décorative.', say: '« Pense aux alts » = écris un texte alternatif pour chaque image.' },
  { term: 'Balisage sémantique', cat: 'HTML', also: ['HTML sémantique', 'sémantique'], def: 'Choisir chaque balise pour ce que le contenu <b>est</b> (titre, menu, article, bouton) et non pour son apparence. Le contraire : la « soupe de div ».', say: '« Ce composant n’est pas sémantique » = il utilise des div là où des balises plus parlantes existent.' },
  { term: 'Landmark', cat: 'HTML', also: ['repère', 'région'], def: 'Une grande zone de la page que les lecteurs d’écran savent repérer et atteindre directement : bannière (<code>header</code>), navigation (<code>nav</code>), principal (<code>main</code>), complémentaire (<code>aside</code>), pied de page (<code>footer</code>).' },
  { term: 'Lecteur d’écran', cat: 'HTML', also: ['screen reader', 'lecteurs d’écran'], def: 'Un logiciel qui lit la page à voix haute (ou en braille) et permet de naviguer au clavier par titres, liens, zones. Exemples : NVDA et JAWS (Windows), VoiceOver (Apple), TalkBack (Android).' },
  { term: 'Label', cat: 'HTML', also: ['étiquette'], def: 'Le nom visible d’un champ de formulaire, dans <code>&lt;label&gt;</code>. Relié au champ par <code>for</code> = <code>id</code> : cliquer dessus active le champ, et le lecteur d’écran l’annonce.' },
  { term: 'Placeholder', cat: 'HTML', def: 'Le texte gris d’exemple affiché dans un champ vide. Il disparaît quand on tape : il ne remplace jamais un label.', say: '« On met juste un placeholder ? » → réponds : « Non, un label visible, et le placeholder pour un exemple de format. »' },
  { term: 'Accessibilité', cat: 'HTML', also: ['a11y', 'accessibilite numerique'], def: 'Le fait qu’un site soit utilisable par tout le monde, y compris les personnes en situation de handicap (vue, ouïe, motricité, cognition). Normes : WCAG (internationale), RGAA (France).', say: '« On fait un audit a11y » (a11y = a + 11 lettres + y).' },
  { term: 'ARIA', cat: 'HTML', also: ['aria-label', 'WAI-ARIA'], def: 'Des attributs (<code>role</code>, <code>aria-label</code>, <code>aria-expanded</code>…) qui donnent des informations supplémentaires aux technologies d’assistance quand le HTML natif ne suffit pas. Première règle : préférer une balise native quand elle existe.' },
  { term: 'Validateur', cat: 'HTML', also: ['validator', 'W3C validator'], def: 'Un outil qui vérifie la grammaire d’une page HTML (balises mal fermées, attributs manquants, id en double). Le plus connu : validator.w3.org.', say: '« Ça valide ? » = le validateur ne trouve aucune erreur.' },
]);

PB.memo({ title: 'HTML · page et texte', color: '#ff7a45', rows: [
  ['<!DOCTYPE html>', 'Première ligne : HTML moderne'],
  ['<html lang="fr">', 'Racine de la page + langue'],
  ['<head> … </head>', 'Coulisses (invisible)'],
  ['<meta charset="utf-8">', 'Encodage (accents)'],
  ['<meta name="viewport" content="width=device-width, initial-scale=1">', 'Indispensable pour le mobile'],
  ['<title>', 'Titre de l’onglet et de Google'],
  ['<meta name="description" content="…">', 'Résumé pour les moteurs de recherche'],
  ['<link rel="stylesheet" href="style.css">', 'Relier le CSS'],
  ['<script src="app.js" defer></script>', 'Relier le JavaScript'],
  ['<body>', 'Tout le contenu visible'],
  ['<h1> … <h6>', 'Titres : un seul h1, pas de niveau sauté'],
  ['<p>', 'Paragraphe'],
  ['<br>', 'Retour à la ligne dans un texte (pas pour espacer)'],
  ['<strong> / <em>', 'Important / insistance'],
  ['<b> / <i>', 'Attirer l’œil / ton différent (sans importance)'],
  ['<blockquote> / <q>', 'Citation longue / courte'],
  ['<!-- … -->', 'Commentaire'],
] });
PB.memo({ title: 'HTML · listes, liens, médias, structure', color: '#ff7a45', rows: [
  ['<ul> / <ol> + <li>', 'Liste à puces / numérotée, et ses éléments'],
  ['<a href="page.html">', 'Lien relatif (même site)'],
  ['<a href="https://…">', 'Lien absolu (autre site)'],
  ['<a href="#id">', 'Ancre vers un élément de la page'],
  ['target="_blank" rel="noopener"', 'Nouvel onglet, de façon sûre (à annoncer)'],
  ['<a href="mailto:…">', 'Écrire un e-mail (tel: pour appeler)'],
  ['<img src="…" alt="…" width="…" height="…">', 'Image : alt utile, ou alt="" si décorative'],
  ['loading="lazy"', 'Charger l’image seulement si besoin'],
  ['<figure> + <figcaption>', 'Image (ou autre) avec légende'],
  ['<video controls> / <audio controls>', 'Médias avec boutons de lecture'],
  ['<header> / <footer>', 'En-tête / pied de page'],
  ['<nav>', 'Bloc de navigation principale'],
  ['<main>', 'Contenu principal (un seul)'],
  ['<section>', 'Partie thématique, avec un titre'],
  ['<article>', 'Contenu autonome (fiche, billet, carte)'],
  ['<aside>', 'Contenu complémentaire'],
  ['<div> / <span>', 'Boîte neutre bloc / en ligne (pour le style)'],
  ['class="…" / id="…"', 'Nom réutilisable / nom unique dans la page'],
] });
PB.memo({ title: 'HTML · formulaires, tableaux, accessibilité', color: '#ff7a45', rows: [
  ['<form action="…" method="post">', 'Formulaire : où et comment envoyer'],
  ['<label for="x"> + <input id="x">', 'Un label relié à chaque champ'],
  ['type="text|email|password|tel|number|date"', 'Les types courants (et leur clavier mobile)'],
  ['type="checkbox" / type="radio"', 'Plusieurs choix / un seul (même name)'],
  ['name="…"', 'Nom de la donnée envoyée au serveur'],
  ['required / placeholder / autocomplete', 'Obligatoire / exemple de format / pré-remplissage'],
  ['<select> + <option value="…">', 'Liste déroulante'],
  ['<textarea>', 'Texte long'],
  ['<fieldset> + <legend>', 'Groupe de champs avec sa question'],
  ['<button type="submit|button">', 'Envoyer / action JavaScript'],
  ['<table> + <caption>', 'Tableau de données (jamais de mise en page)'],
  ['<thead> / <tbody> / <tr>', 'En-tête / corps / ligne'],
  ['<th scope="col|row"> / <td>', 'Cellule d’en-tête / de données'],
  ['aria-label="…"', 'Nom pour un bouton-icône (ARIA : en dernier recours)'],
  ['validator.w3.org', 'Vérifier la grammaire du HTML'],
] });
})();
