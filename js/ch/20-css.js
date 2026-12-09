/* Chapitre CSS — de zéro à un bon niveau : syntaxe, sélecteurs, cascade, couleurs, typo, boîte, flux,
   positionnement, Flexbox, Grid, responsive, animations. Widgets maison préfixés « css- », classes « .cssx-… ». */
(function () {
'use strict';
const { esc } = PB;
const $ = (s, r) => r.querySelector(s), $$ = (s, r) => [...r.querySelectorAll(s)];
const uid = () => Math.random().toString(36).slice(2, 8);

/* ---------- outils pour les tests d'exercices ---------- */
const near = (a, b, t = 2) => Math.abs(a - b) <= t;
const cx = r => r.left + r.width / 2, cy = r => r.top + r.height / 2;
const rgbaOf = c => { const m = /rgba?\(([^)]+)\)/.exec(c || ''); if (!m) return null; const p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; };
const bpOf = css => { const m = /@media[^{]*\(\s*min-width\s*:\s*(\d+(?:\.\d+)?)px\s*\)/i.exec(css) || /@media[^{]*\(\s*width\s*>=?\s*(\d+(?:\.\d+)?)px\s*\)/i.exec(css); return m ? +m[1] : null; };
const zi = v => (v === 'auto' || v === '' ? 0 : parseInt(v, 10) || 0);
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/* compare une couleur écrite dans le code (#ffc847, rgb(…), nom…) à une référence, via le navigateur */
const sameColor = (v, ref) => {
  const d = document.createElement('i'); d.style.display = 'none'; document.body.appendChild(d);
  const norm = x => { d.style.color = ''; d.style.color = String(x || '').replace(/!important/i, '').trim(); return d.style.color ? getComputedStyle(d).color : null; };
  const a = norm(v), b = norm(ref); d.parentNode.removeChild(d); return !!a && a === b;
};
/* valeur de fond déclarée dans une règle :hover qui vise l'élément (quel que soit le sélecteur choisi) */
const hoverBg = (u, sel) => {
  const css = String(u.src.css).replace(/\/\*[\s\S]*?\*\//g, '');
  const re = /([^{}]*):hover\s*\{([^}]*)\}/g; let m;
  while ((m = re.exec(css))) {
    const base = m[1].trim();
    let hits = false; try { hits = !!base && u.$$(sel).some(e => e.matches(base)); } catch (e) { /* sélecteur pas encore valide */ }
    const bg = /background(?:-color)?\s*:\s*([^;]+)/i.exec(m[2]);
    if (hits && bg) return bg[1];
  }
  return null;
};

/* ---------- styles des widgets (une seule balise <style>) ---------- */
const STYLE = `
.cssx{border:1px solid var(--line);border-radius:14px;background:var(--card);overflow:hidden}
.cssx .chip{min-height:44px}
.cssx-pad{padding:12px 14px}
.cssx-grp{display:grid;gap:6px;padding:10px 14px 0;align-content:start}
.cssx-grp-l{font:700 13px var(--text);color:var(--soft);text-transform:uppercase;letter-spacing:.05em}
.cssx-grp .chip{font-family:var(--mono);font-weight:600;font-size:13.5px}
.cssx-say{padding:10px 16px 14px;margin:0;font-size:15.5px}
.cssx-in{font:16px var(--mono);padding:10px 12px;border-radius:12px;border:1px solid var(--line-strong);background:var(--bg);color:var(--ink);min-height:46px;width:100%}
.cssx-in:focus{outline:3px solid var(--sky);outline-offset:1px}
.cssx input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:44px;background:transparent;cursor:pointer;margin:0}
.cssx input[type=range]::-webkit-slider-runnable-track{height:12px;border-radius:99px;border:1.5px solid #1d1a1f38;background:linear-gradient(to right,var(--fill,var(--tang)) var(--pct,50%),var(--card2) var(--pct,50%))}
.cssx input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;margin-top:-9px;border-radius:50%;background:#fff;border:1.5px solid #1d1a1f38;box-shadow:var(--shadow)}
.cssx input[type=range]::-moz-range-track{height:10px;border-radius:99px;border:1.5px solid #1d1a1f38;background:var(--card2)}
.cssx input[type=range]::-moz-range-progress{height:10px;border-radius:99px;background:var(--fill,var(--tang))}
.cssx input[type=range]::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:#fff;border:1.5px solid #1d1a1f38}
.cssx input[type=range]:focus-visible{outline:3px solid var(--sky);outline-offset:2px;border-radius:8px}
.cssx .codebox{border-radius:12px}

/* anatomie d'une règle */
.cssx-ana pre{margin:0;background:var(--code-bg);color:var(--code-ink);font:clamp(15px,2.4vw,19px)/1.75 var(--mono);padding:16px 18px;overflow-x:auto}
.cssx-ana [data-p]{border-radius:5px;transition:background .2s,box-shadow .2s}
.cssx-ana [data-p].on{background:#ffc84738;box-shadow:0 0 0 2px #ffc847}
.cssx-ana .chips{padding:12px 14px 0}
.cssx-ana-res{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;padding:0 16px 14px;font-weight:700;color:var(--soft)}

/* testeur de sélecteurs */
.cssx-sel-top{display:grid;gap:10px;padding:14px;border-bottom:1px solid var(--line);background:var(--card2)}
.cssx-sel-q{display:flex;gap:10px;align-items:baseline;flex-wrap:wrap;margin:0;font-size:16.5px}
.cssx-sel-q .tag{background:var(--tang);color:#1d1a1f;border-color:#1d1a1f}
.cssx-sel-nav{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.cssx-sel-nav .btn{min-height:44px}
.cssx-sel-prog{margin-left:auto;font-weight:700;font-size:14px;color:var(--soft)}
.cssx-sel-form{display:grid;grid-template-columns:auto minmax(0,1fr);gap:10px;align-items:center;padding:12px 14px 4px}
.cssx-sel-form label{font-weight:700}
.cssx-sel-st{padding:2px 14px 10px;min-height:2.2em;font-weight:700;font-size:15px;margin:0}
.cssx-sel-st.ok{color:var(--mint)}
.cssx-sel-st.ko{color:var(--pink)}
.cssx-sel-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:12px;padding:0 14px 14px}
@media(max-width:820px){.cssx-sel-grid{grid-template-columns:minmax(0,1fr)}}
.cssx-sel-grid .preview{min-height:0}
.cssx-sel-code{background:var(--code-bg);border-radius:12px;overflow:auto;font:13px/1.65 var(--mono);color:var(--code-ink);padding:10px 0}
.cssx-sel-code .ln{display:block;padding:0 12px;white-space:pre;border-left:4px solid transparent}
.cssx-sel-code .ln.on{background:#ff3d7f33;border-left-color:#ff3d7f}

/* spécificité */
.cssx-spec-cols{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;padding:14px}
@media(max-width:640px){.cssx-spec-cols{grid-template-columns:minmax(0,1fr)}}
.cssx-spec-side{display:grid;gap:8px;align-content:start}
.cssx-spec-side label{font-weight:700}
.cssx-score{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.cssx-score span{display:grid;justify-items:center;border:1.5px solid #1d1a1f38;border-radius:12px;padding:4px 2px 6px;font:700 12px var(--text);color:#1d1a1f}
.cssx-score b{font:600 28px/1.1 var(--display)}
.cssx-score .sa{background:#ff8fab}.cssx-score .sb{background:#ffc847}.cssx-score .sc{background:#6ec6ff}
.cssx-score.win span{box-shadow:0 0 0 3px var(--mint)}
.cssx-parts{display:flex;gap:4px;flex-wrap:wrap;min-height:28px}
.cssx-parts code{font-size:13px;border:1.5px solid #1d1a1f38;color:#1d1a1f}
.cssx-parts .ka{background:#ff8fab}.cssx-parts .kb,.cssx-parts .kfn{background:#ffc847}.cssx-parts .kc{background:#6ec6ff}.cssx-parts .k0{background:#eeeae6}
.cssx-verdict{margin:0 14px 4px;padding:10px 14px;border-radius:14px;background:var(--mint-bg);font-size:15.5px}

/* contraste */
.cssx-ctr-ctl{display:flex;flex-wrap:wrap;gap:12px;padding:14px;align-items:end}
.cssx-ctr-ctl label{display:grid;gap:4px;font-weight:700;font-size:14px}
.cssx-ctr-ctl .row{display:flex;gap:6px;align-items:center}
.cssx-ctr-ctl input[type=color]{width:52px;height:46px;border:1px solid var(--line-strong);border-radius:12px;padding:2px;background:var(--card);cursor:pointer}
.cssx-ctr-ctl .cssx-in{width:8.5em}
.cssx-ctr-demo{margin:0 14px;border-radius:14px;border:1px solid var(--line-strong);padding:14px 16px}
.cssx-ctr-demo .big{font:600 26px/1.2 var(--display);margin:0 0 6px}
.cssx-ctr-demo p{margin:0}
.cssx-ctr-res{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:12px 14px 4px}
.cssx-ctr-res .ratio{font:600 30px var(--display);margin-right:6px}
.cssx-ctr-res .tag{font-size:13.5px;padding:4px 10px}
.cssx-ctr-res .tag.ok{background:var(--mint-bg);border-color:var(--mint)}
.cssx-ctr-res .tag.ko{background:var(--pink-bg);border-color:var(--pink)}

/* modèle de boîte */
.cssx-bm-ctl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:2px 16px;padding:12px 14px 0}
.cssx-bm-r label{display:flex;gap:8px;align-items:center;font:700 14px var(--mono)}
.cssx-bm-r label i{width:14px;height:14px;border-radius:4px;border:1.5px solid #1d1a1f38}
.cssx-bm-r output{margin-left:auto;font-weight:600;color:var(--soft)}
.cssx-bm-stage{display:flex;justify-content:center;align-items:center;padding:18px 12px;margin:14px 14px 0;border-radius:14px;background:repeating-conic-gradient(var(--card2) 0 25%,var(--card) 0 50%) 0 0/18px 18px;border:1.5px dashed var(--line-strong);min-height:150px;overflow:hidden}
.cssx-bm-stage div{position:relative;color:#1d1a1f}
.cssx-bm-m{background:#f9cc9d;outline:1px dashed #1d1a1f66}
.cssx-bm-b{background:#fddd9b;outline:1px solid #1d1a1f}
.cssx-bm-p{background:#c3d08b;outline:1px dashed #1d1a1f66}
.cssx-bm-c{background:#8cb6c0;outline:1px dashed #1d1a1f66;display:grid;place-items:center;font:700 13px var(--mono);overflow:hidden;white-space:nowrap}
.cssx-bm-lab{position:absolute;top:0;left:4px;font:700 10.5px/1.25 var(--mono);white-space:nowrap;pointer-events:none}
.cssx-bm-sum{margin:0;padding:10px 16px 0;font-size:15.5px}
.cssx-bm .cssx-code{padding:12px 14px 14px}

/* positionnement */
.cssx-pos-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;padding:12px 14px 14px;align-items:start}
@media(max-width:760px){.cssx-pos-grid{grid-template-columns:minmax(0,1fr)}}
.cssx-pos-frame{transform:translateZ(0);height:320px;max-width:360px;width:100%;margin:0 auto;border:1.5px solid #1d1a1f38;border-radius:14px;overflow:hidden;background:#ffffff;color:#1d1a1f;box-shadow:var(--shadow)}
.cssx-pos-scroll{height:100%;overflow:auto;overscroll-behavior:contain}
.cssx-pos-scroll:focus-visible{outline:3px solid var(--sky);outline-offset:-3px}
.cssx-pos-page{position:relative;padding:12px 14px 40px;font:14px/1.45 var(--text)}
.cssx-pos-page p{margin:0 0 10px}
.cssx-pos-head{font:600 18px var(--display);margin-bottom:6px}
.cssx-pos-carte{border:1.5px solid #1d1a1f38;border-radius:14px;padding:12px;background:#fff;margin:0 0 12px;outline:2px dashed transparent;outline-offset:4px}
.cssx-pos-carte.rel{outline-color:#2a7fc4}
.cssx-pos-carte img{width:72px;height:72px;border-radius:12px;border:1.5px solid #1d1a1f38;float:left;margin:0 10px 4px 0}
.cssx-pos-badge{display:block;width:fit-content;background:#ff8fab;border:1.5px solid #1d1a1f38;border-radius:8px;padding:2px 8px;font-weight:700;font-size:13px;z-index:2;margin-bottom:6px}
.cssx-pos-ghost{display:block;height:0}

/* flexbox */
.cssx-fx-ctl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));align-items:start;padding-bottom:4px}
.cssx-fx-axis{display:flex;gap:12px;flex-wrap:wrap;padding:12px 14px 6px;font-weight:700;font-size:14px}
.cssx-fx-axis span:first-child{color:var(--tang-d)}
.cssx-fx-axis span:last-child{color:var(--sky)}
.cssx-fx-stage{margin:0 14px;border-radius:14px;overflow:auto;border:2px dashed var(--tang);background:var(--card2)}
.cssx-fx-box{display:flex;height:260px;padding:8px;min-width:0}
.cssx-fx-box.col .cssx-fx-it{width:auto;flex-direction:row;gap:8px}
.cssx-fx-box.col .cssx-fx-it img{width:30px;height:30px}
.cssx-fx-it{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;width:76px;background:#fff;color:#1d1a1f;border:1.5px solid #1d1a1f38;border-radius:12px;font:700 12.5px var(--text);box-shadow:var(--shadow)}
.cssx-fx-it img{width:40px;height:40px;border-radius:50%;border:1.5px solid #1d1a1f38}
.cssx-fx-it.kid{background:#ffc847}
.cssx-fx .cssx-code{padding:12px 14px 14px}

/* responsive */
.cssx-rs-ctl{display:grid;gap:6px;padding:12px 14px 4px}
.cssx-rs-ctl label{font-weight:700;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.cssx-rs-stage{position:relative;overflow:hidden;margin:6px 14px 0;border-radius:12px;background:repeating-linear-gradient(45deg,var(--card2) 0 10px,var(--card) 10px 20px);border:1.5px dashed var(--line-strong)}
.cssx-rs-frame{transform-origin:0 0;border:1.5px solid #1d1a1f38;border-radius:12px;overflow:hidden;background:#ffffff}
.cssx-rs-site{container-type:inline-size;color:#1d1a1f;font:14px/1.4 var(--text)}
.cssx-rs-in{padding:0 0 14px}
.cssx-rs-head{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#ff7a45;border-bottom:1.5px solid #1d1a1f38;padding:8px 14px}
.cssx-rs-logo{font:600 17px var(--display)}
.cssx-rs-head nav{display:none;gap:16px;font-weight:700}
.cssx-rs-burger{display:grid;gap:4px;width:26px}
.cssx-rs-burger i{display:block;height:3px;border-radius:2px;background:#1d1a1f}
.cssx-rs-h{font:600 clamp(20px,6cqi,40px)/1.1 var(--display);margin:14px 14px 10px}
.cssx-rs-grid{display:grid;grid-template-columns:1fr;gap:10px;padding:0 14px}
.cssx-rs-card{display:flex;gap:10px;align-items:center;border:1.5px solid #1d1a1f38;border-radius:12px;padding:8px;background:#fff}
.cssx-rs-card img{width:54px;height:54px;border-radius:10px;border:1.5px solid #1d1a1f38;flex:none}
.cssx-rs-card b{display:block}
@container (min-width:600px){.cssx-rs-head nav{display:flex}.cssx-rs-burger{display:none}.cssx-rs-grid{grid-template-columns:repeat(2,1fr)}}
@container (min-width:1000px){.cssx-rs-grid{grid-template-columns:repeat(3,1fr)}.cssx-rs-card{flex-direction:column;text-align:center}.cssx-rs-card img{width:88px;height:88px}}
.cssx-rs-bps{display:flex;gap:6px;flex-wrap:wrap;padding:10px 14px 0}
.cssx-rs-bps .tag{opacity:.55}
.cssx-rs-bps .tag.on{opacity:1;background:var(--mint-bg);border-color:var(--mint)}
.cssx-rs .cssx-code{padding:10px 14px 14px}

/* schémas */
.cssx-fig{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px}
.cssx-fig svg{display:block;width:100%;height:auto}
.cssx-fig p{margin:6px 4px 0;font-size:14.5px;color:var(--soft)}
@media(prefers-reduced-motion:reduce){.cssx-ana [data-p]{transition:none}}
`;
if (!document.getElementById('cssx-style')) {
  const st = document.createElement('style'); st.id = 'cssx-style'; st.textContent = STYLE; document.head.appendChild(st);
}

/* boutons-puces façon « radio » */
const chips = (key, opts, cur, label) => `<div class="cssx-grp" role="group" aria-label="${esc(label || key)}"><span class="cssx-grp-l">${esc(label || key)}</span><div class="chips">${opts.map(o => `<button type="button" class="chip" data-k="${esc(key)}" data-v="${esc(o)}" aria-pressed="${o === cur}">${esc(o)}</button>`).join('')}</div></div>`;
const bindChips = (el, st, after) => $$('.chip[data-k]', el).forEach(b => b.onclick = () => {
  const k = b.dataset.k;
  st[k] = b.dataset.v;
  $$(`.chip[data-k="${k}"]`, el).forEach(x => x.setAttribute('aria-pressed', x === b));
  after();
});
const setPct = r => { r.style.setProperty('--pct', ((r.value - r.min) / (r.max - r.min) * 100) + '%'); };

/* =====================================================================
   Widget 1 : anatomie d'une règle CSS
   ===================================================================== */
PB.widget('css-anatomy', el => {
  const S = (p, inner) => `<span data-p="${p}">${inner}</span>`;
  const t = (c, s) => `<span class="tok-${c}">${esc(s)}</span>`;
  const decl = (p, v) => S('decl', S('prop', t('p', p)) + t('x', ': ') + S('val', t('n', v)) + t('x', ';'));
  const code = S('com', t('c', '/* Les chats roux, en orange */')) + '\n'
    + S('rule', S('sel', t('t', '.chat-roux')) + ' ' + S('block', t('x', '{') + '\n  ' + decl('color', '#ff7a45') + '\n  ' + decl('font-size', '20px') + '\n' + t('x', '}')));
  const PARTS = [
    ['sel', 'Sélecteur', '<b>À qui</b> on parle. Ici : tous les éléments qui portent la classe <code>chat-roux</code> (le point veut dire « classe »).'],
    ['prop', 'Propriété', '<b>Ce qu’on</b> change : la couleur du texte, la taille… Toujours en anglais, en minuscules, avec des tirets (<code>font-size</code>).'],
    ['val', 'Valeur', '<b>Comment</b> on le change : la couleur <code>#ff7a45</code>, 20 pixels. Elle vient après les deux-points.'],
    ['decl', 'Déclaration', 'Une paire <code>propriété: valeur;</code>. Le point-virgule la termine et la sépare de la suivante.'],
    ['block', 'Bloc', 'Tout ce qui est entre les accolades <code>{ }</code> : la liste des déclarations.'],
    ['rule', 'Règle', 'L’ensemble : un sélecteur + un bloc. Une feuille de style n’est qu’une longue liste de règles.'],
    ['com', 'Commentaire', 'Entre <code>/*</code> et <code>*/</code> : ignoré par le navigateur, précieux pour les humains.'],
  ];
  el.innerHTML = `<div class="cssx cssx-ana"><pre aria-label="Exemple de règle CSS">${code}</pre>
    <div class="chips" role="group" aria-label="Parties de la règle">${PARTS.map(p => `<button type="button" class="chip" data-p2="${p[0]}" aria-pressed="false">${p[1]}</button>`).join('')}</div>
    <p class="cssx-say" aria-live="polite"></p>
    <div class="cssx-ana-res">Résultat : <span style="color:#ff7a45;font:800 20px var(--text)">Paprika</span><span style="font-weight:600">(un élément avec <code>class="chat-roux"</code>)</span></div></div>`;
  const say = $('.cssx-say', el);
  const pick = k => {
    $$('[data-p]', el).forEach(s => s.classList.toggle('on', s.dataset.p === k));
    $$('[data-p2]', el).forEach(b => b.setAttribute('aria-pressed', b.dataset.p2 === k));
    const p = PARTS.find(x => x[0] === k);
    say.innerHTML = `<b>${p[1]}</b> : ${p[2]}`;
  };
  $$('[data-p2]', el).forEach(b => b.onclick = () => pick(b.dataset.p2));
  pick('sel');
});

/* =====================================================================
   Widget 2 : testeur de sélecteurs (scène + HTML + défis)
   ===================================================================== */
/* classe de pelage dans la scène → pelage de PB.cat (Yuna, Plume, Grisette, Ulysse, puis les figurants) */
const FURS = { ecaille: 'tortie', blanc: 'blanc', tigre: 'tigre', siamois: 'siamois', roux: 'orange', gris: 'gris', noir: 'noir', creme: 'creme' };
/* un chat de PB.cat figé en image autonome : on retire les calques d'humeur que la feuille de style du site masque d'habitude */
const catSvg = (fur, opt = {}) => {
  const s = PB.cat('', { fur, head: opt.head }).replace(/<svg class="[^"]*"/, '<svg xmlns="http://www.w3.org/2000/svg"' + (opt.attrs || '')).replace(/\s*role="img" aria-label="[^"]*"/, '')
    .replace('viewBox="24 10 152 150"', 'viewBox="12 10 176 150"') /* tête seule : on élargit le cadre pour les joues touffues de Plume */
    .replace(/<g class="(lids|eyes-oops|eyes-think)"[\s\S]*?<\/g>/g, '').replace(/<path class="mouth-open"[^>]*\/>/, '');
  return opt.sleep
    ? s.replace(/<g class="eyes-open">[\s\S]*?<\/g>/, '').replace(/M(\d+) 104 q10 -14 20 0/g, 'M$1 99 q10 11 20 0') /* yeux fermés */
    : s.replace(/<g class="eyes-happy"[\s\S]*?<\/g>/, '');
};
const svgUri = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
const svgUrl = s => `url("${svgUri(s)}")`;
/* portrait carré d'un figurant, au même cadrage que les images du moteur (yuna.png, plume.jpg…) */
const portrait = (fur, bg) => svgUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><rect width="240" height="240" fill="${bg}"/>${catSvg(fur, { attrs: ' x="20" y="14" width="200" height="222"' })}</svg>`);
const SCENE = `<section class="refuge">
  <h3>Refuge des Pattes</h3>
  <div class="panier" id="salon">
    <div class="chat ecaille dort">Yuna</div>
    <div class="chat tigre">Grisette</div>
    <div class="chat blanc dort">Plume</div>
  </div>
  <div class="panier" id="jardin">
    <div class="chat creme">Nougat</div>
    <div class="chat roux">Paprika</div>
    <p class="note">Adoptables !</p>
    <div class="chat roux dort">Cannelle</div>
  </div>
  <div class="chat gris dort">Mistigri</div>
</section>`;
const SCENE_CSS = `.refuge{font:14px/1.3 system-ui,sans-serif;color:#2a1a33;border:2px dashed #c9b6d2;border-radius:16px;padding:10px;display:flex;flex-direction:column;align-items:flex-start;gap:10px}
.refuge h3{margin:0;font-size:16px}
.panier{position:relative;align-self:stretch;display:flex;flex-wrap:wrap;gap:8px;align-items:center;background:#fff3ea;border:2px solid #2a1a33;border-radius:16px;padding:22px 10px 10px}
.panier::before{content:"#" attr(id);position:absolute;top:4px;left:12px;font:700 11px/1 ui-monospace,monospace;color:#8a6d7a}
.chat{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;width:66px;padding:4px 2px 5px;border-radius:12px;background:#fff;border:2px solid #2a1a33;font-weight:700;font-size:12.5px}
.chat::before{content:"";width:52px;height:44px;background:center/contain no-repeat}
${Object.entries(FURS).filter(([k]) => new RegExp(`class="chat ${k}\\b`).test(SCENE)).map(([k, fur]) => `.${k}::before{background-image:${svgUrl(catSvg(fur, { head: true }))}}.${k}.dort::before{background-image:${svgUrl(catSvg(fur, { head: true, sleep: true }))}}`).join('\n')}
.dort::after{content:"z";position:absolute;top:2px;right:6px;font:800 12px/1 ui-monospace,monospace;color:#6c5874}
.note{margin:0;font-size:12.5px;font-style:italic;background:#ffc847;border:2px solid #2a1a33;border-radius:8px;padding:4px 8px}
.hit{outline:3px solid #ff3d7f;outline-offset:3px;animation:hop .45s ease}
@keyframes hop{0%,100%{transform:translateY(0)}45%{transform:translateY(-7px)}}
@media(prefers-reduced-motion:reduce){.hit{animation:none}}`;
const DEFIS = [
  { q: 'Sélectionne <b>tous les chats</b>.', a: '.chat', h: 'Tous les chats portent la classe <code>chat</code>. Une classe s’écrit avec un point devant.' },
  { q: 'Seulement les <b>chats roux</b>.', a: '.roux', h: 'Regarde les classes dans le HTML : l’une d’elles décrit le pelage.' },
  { q: 'Le <b>panier du jardin</b> lui-même (pas les chats dedans).', a: '#jardin', h: 'Ce panier a un <code>id</code>. Un id s’écrit avec un dièse <code>#</code>.' },
  { q: 'Le chat <b>roux qui dort</b>, et seulement lui.', a: '.roux.dort', h: 'Deux classes sur le même élément : colle-les, <b>sans espace</b> entre elles.' },
  { q: 'Le chat <b>blanc</b> et la chatte <b>tigrée</b>, en un seul sélecteur.', a: '.blanc, .tigre', h: 'La virgule veut dire « et aussi ».' },
  { q: 'Les chats rangés <b>dans un panier</b> (Mistigri n’en a pas).', a: '.panier .chat', h: 'Le sélecteur descendant : un espace entre le parent et l’enfant.' },
  { q: 'Le chat qui est <b>enfant direct</b> du refuge, hors des paniers.', a: '.refuge > .chat', h: 'Le signe <code>&gt;</code> veut dire « directement dans ».' },
  { q: 'Le <b>premier élément</b> de chaque panier.', a: '.panier > :first-child', h: 'Une pseudo-classe de position : <code>:first-child</code>.' },
  { q: 'Le <b>3e élément</b> de chaque panier, quel qu’il soit.', a: '.panier > :nth-child(3)', h: '<code>:nth-child(3)</code> compte tous les enfants, chats ou pas.' },
  { q: 'Les chats <b>éveillés</b> (qui ne dorment pas).', a: '.chat:not(.dort)', h: '<code>:not(…)</code> veut dire « sauf ». Mets une classe entre les parenthèses.' },
];
PB.widget('css-sel', el => {
  const id = 'sel-' + uid();
  const saved = PB.gameState('css-selecteurs') || { ok: [] };
  let k = Math.min(DEFIS.length - 1, (saved.ok || []).length ? DEFIS.findIndex((d, i) => !saved.ok.includes(i)) : 0);
  if (k < 0) k = 0;
  el.innerHTML = `<div class="cssx cssx-sel">
    <div class="cssx-sel-top">
      <p class="cssx-sel-q"><span class="tag" data-n></span><span data-q></span></p>
      <div class="cssx-sel-nav"><button type="button" class="btn small" data-prev>← Défi précédent</button><button type="button" class="btn small" data-hint>Indice</button><button type="button" class="btn small" data-next>Défi suivant →</button><span class="cssx-sel-prog" data-prog></span></div>
      <p class="muted hidden" data-hintbox style="margin:0;font-size:15px"></p>
    </div>
    <form class="cssx-sel-form" autocomplete="off"><label for="${id}">Ton sélecteur</label><input id="${id}" class="cssx-in" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="ex. .chat"></form>
    <p class="cssx-sel-st" aria-live="polite" data-st></p>
    <div class="cssx-sel-grid"><div data-scene></div><div class="cssx-sel-code" aria-label="HTML de la scène"><div data-code></div></div></div>
  </div>`;
  const pv = PB.preview($('[data-scene]', el), { base: SCENE_CSS });
  const root = pv.render(SCENE, '');
  const lines = SCENE.split('\n');
  const tagLines = lines.map((l, i) => /<[a-z]/i.test(l) ? i : -1).filter(i => i >= 0);
  const codeEl = $('[data-code]', el), st = $('[data-st]', el), inp = $('input', el), hintbox = $('[data-hintbox]', el);
  const paint = on => { codeEl.innerHTML = lines.map((l, i) => `<span class="ln ${on.has(i) ? 'on' : ''}">${PB.hl(l, 'html') || ' '}</span>`).join(''); };
  const status = (html, cls = '') => { st.className = 'cssx-sel-st ' + cls; st.innerHTML = html; };
  let wonThis = false;
  const prog = () => { $('[data-prog]', el).textContent = `${saved.ok.length} / ${DEFIS.length} réussis`; };
  const showDefi = () => {
    $('[data-n]', el).textContent = `Défi ${k + 1}/${DEFIS.length}`;
    $('[data-q]', el).innerHTML = DEFIS[k].q + (saved.ok.includes(k) ? ' <span class="muted">(déjà réussi ✓)</span>' : '');
    hintbox.classList.add('hidden'); wonThis = false;
  };
  const run = () => {
    const s = inp.value.trim();
    $$('.hit', root).forEach(e => e.classList.remove('hit'));
    void root.offsetWidth;
    if (!s) { status('Tape un sélecteur : les éléments visés s’entourent en rose.'); paint(new Set()); return; }
    if (/::|:(before|after|first-letter|first-line)\b/i.test(s)) { status('Un pseudo-élément (<code>::before</code>…) ne vise pas un élément du HTML : il crée une boîte en plus. Rien à entourer ici.', 'ko'); paint(new Set()); return; }
    let found;
    try { found = [...root.querySelectorAll(s)]; } catch (e) { status('Ce sélecteur n’est pas valide (encore). Vérifie les points, dièses, espaces et parenthèses.', 'ko'); paint(new Set()); return; }
    found.forEach(e => e.classList.add('hit'));
    const all = [...root.querySelectorAll('*')];
    paint(new Set(found.map(e => tagLines[all.indexOf(e)]).filter(i => i !== undefined)));
    const exp = [...root.querySelectorAll(DEFIS[k].a)];
    const same = found.length === exp.length && found.every(e => exp.includes(e));
    if (same) {
      status(`Défi réussi ! ${found.length > 1 ? `${found.length} éléments, exactement les bons` : '1 élément, exactement le bon'}.`, 'ok');
      if (!wonThis) {
        wonThis = true; PB.celebrate(inp);
        if (!saved.ok.includes(k)) { saved.ok.push(k); PB.gameState('css-selecteurs', saved); prog(); }
      }
    } else {
      status(found.length ? `${found.length} élément${found.length > 1 ? 's' : ''} trouvé${found.length > 1 ? 's' : ''}${exp.length ? ', mais ce n’est pas encore la sélection du défi.' : '.'}` : 'Aucun élément ne correspond.', '');
    }
  };
  inp.addEventListener('input', run);
  $('form', el).onsubmit = e => { e.preventDefault(); run(); };
  $('[data-prev]', el).onclick = () => { k = (k + DEFIS.length - 1) % DEFIS.length; showDefi(); inp.value = ''; run(); };
  $('[data-next]', el).onclick = () => { k = (k + 1) % DEFIS.length; showDefi(); inp.value = ''; run(); };
  $('[data-hint]', el).onclick = () => { hintbox.innerHTML = '<b>Indice :</b> ' + DEFIS[k].h; hintbox.classList.remove('hidden'); };
  showDefi(); prog(); run();
});

/* =====================================================================
   Widget 3 : calculateur de spécificité
   ===================================================================== */
const splitTop = s => { const out = []; let d = 0, cur = ''; for (const ch of s) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && !d) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out.map(x => x.trim()).filter(Boolean); };
const cmp3 = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
function specOf(sel) {
  const s = sel.trim(); let i = 0; const parts = [];
  if (!s) return null;
  const ident = () => { const m = /^(?:\\.|[\w -￿-])+/.exec(s.slice(i)); if (!m) return ''; i += m[0].length; return m[0]; };
  const paren = () => { let d = 0; const start = i; for (; i < s.length; i++) { if (s[i] === '(') d++; else if (s[i] === ')') { d--; if (!d) { i++; break; } } } return s.slice(start + 1, i - 1); };
  while (i < s.length) {
    const ch = s[i];
    if (/[\s>+~]/.test(ch)) { i++; continue; }
    if (ch === ',') return { list: true };
    if (ch === '*') { parts.push({ t: '*', k: '0' }); i++; continue; }
    if (ch === '#') { i++; parts.push({ t: '#' + ident(), k: 'a' }); continue; }
    if (ch === '.') { i++; parts.push({ t: '.' + ident(), k: 'b' }); continue; }
    if (ch === '[') { const j = s.indexOf(']', i); if (j < 0) return null; parts.push({ t: s.slice(i, j + 1), k: 'b' }); i = j + 1; continue; }
    if (ch === ':') {
      if (s[i + 1] === ':') { i += 2; let t = '::' + ident(); if (s[i] === '(') t += '(' + paren() + ')'; parts.push({ t, k: 'c' }); continue; }
      i++; const n = ident().toLowerCase();
      if (['before', 'after', 'first-line', 'first-letter'].includes(n)) { parts.push({ t: ':' + n, k: 'c' }); continue; }
      if (s[i] === '(') {
        const arg = paren();
        if (n === 'where') { parts.push({ t: ':where(' + arg + ')', k: '0' }); continue; }
        if (['is', 'not', 'has'].includes(n)) {
          let best = [0, 0, 0];
          for (const sub of splitTop(arg)) { const r = specOf(sub); if (!r || r.list) return null; if (cmp3(r.score, best) > 0) best = r.score; }
          parts.push({ t: ':' + n + '(' + arg + ')', k: 'fn', score: best }); continue;
        }
        parts.push({ t: ':' + n + '(' + arg + ')', k: 'b' }); continue;
      }
      parts.push({ t: ':' + n, k: 'b' }); continue;
    }
    const w = ident(); if (w) { parts.push({ t: w, k: 'c' }); continue; }
    return null;
  }
  const score = [0, 0, 0];
  for (const p of parts) { if (p.k === 'a') score[0]++; else if (p.k === 'b') score[1]++; else if (p.k === 'c') score[2]++; else if (p.k === 'fn') p.score.forEach((v, j) => score[j] += v); }
  return { score, parts };
}
const validSel = s => { try { return CSS.supports('selector(' + s + ')'); } catch (e) { return false; } };
PB.widget('css-spec', el => {
  const PRE = [['.carte p', 'p'], ['#menu a', '.nav .lien a'], ['ul li a', '.lien'], ['a:hover', 'a.actif'], ['.btn.btn-principal', 'button.btn'], [':where(.carte) h2', 'h2']];
  const id = uid();
  el.innerHTML = `<div class="cssx cssx-spec">
    <div class="cssx-spec-cols">${['A', 'B'].map(x => `<div class="cssx-spec-side" data-side="${x}"><label for="sp-${x}-${id}">Sélecteur ${x}</label><input id="sp-${x}-${id}" class="cssx-in" spellcheck="false" autocomplete="off" autocapitalize="off"><div class="cssx-score" data-score></div><div class="cssx-parts" data-parts></div></div>`).join('')}</div>
    <p class="cssx-verdict" aria-live="polite" data-v></p>
    <div class="cssx-grp" role="group" aria-label="Exemples" style="padding-bottom:14px"><span class="cssx-grp-l">Exemples à comparer</span><div class="chips">${PRE.map((p, i) => `<button class="chip" type="button" data-i="${i}" aria-pressed="${i === 1}">${esc(p[0])} <span class="muted">vs</span> ${esc(p[1])}</button>`).join('')}</div></div>
  </div>`;
  const sides = $$('[data-side]', el), ver = $('[data-v]', el);
  const NAMES = ['ids', 'classes', 'balises'];
  const calc = () => {
    const res = sides.map(sd => {
      const v = $('input', sd).value.trim();
      const r = v && validSel(v) ? specOf(v) : null;
      const sc = r && !r.list ? r.score : null;
      $('[data-score]', sd).innerHTML = `<span class="sa"><b>${sc ? sc[0] : '–'}</b>id</span><span class="sb"><b>${sc ? sc[1] : '–'}</b>classes</span><span class="sc"><b>${sc ? sc[2] : '–'}</b>balises</span>`;
      $('[data-parts]', sd).innerHTML = r && r.parts ? r.parts.map(p => `<code class="k${p.k}" title="${p.k === 'a' ? 'id' : p.k === 'b' ? 'classe, attribut ou pseudo-classe' : p.k === 'c' ? 'balise ou pseudo-élément' : p.k === 'fn' ? 'compte comme son argument le plus fort' : 'ne compte pas'}">${esc(p.t)}</code>`).join('') : '';
      $('[data-score]', sd).classList.remove('win');
      return { v, r, sc };
    });
    const [A, B] = res;
    const bad = res.find(x => !x.v || !x.r);
    if (bad) { ver.innerHTML = !bad.v ? 'Tape un sélecteur dans chaque case.' : `<b>${esc(bad.v)}</b> n’est pas un sélecteur valide.`; return; }
    const list = res.find(x => x.r.list);
    if (list) { ver.innerHTML = 'Un sélecteur à la fois, sans virgule : dans une liste, chaque morceau a son propre score.'; return; }
    const c = cmp3(A.sc, B.sc);
    if (!c) { ver.innerHTML = `<b>Égalité parfaite</b> (${A.sc.join('-')}). C’est donc l’<b>ordre</b> qui tranche : la règle écrite en dernier dans la feuille de style gagne.`; return; }
    const w = c > 0 ? 'A' : 'B', W = c > 0 ? A : B, L = c > 0 ? B : A;
    const d = [0, 1, 2].find(j => W.sc[j] !== L.sc[j]);
    $('[data-score]', sides[c > 0 ? 0 : 1]).classList.add('win');
    ver.innerHTML = `<b>${w} gagne</b> (${W.sc.join('-')} contre ${L.sc.join('-')}). ${d ? `Égalité sur ${d === 2 ? 'les ids et les classes' : 'les ids'} ; colonne` : 'Colonne'} « ${NAMES[d]} » : ${W.sc[d]} contre ${L.sc[d]}. C’est décidé${d < 2 ? ', les colonnes suivantes ne comptent plus' : ''}.`;
  };
  const load = i => { $('input', sides[0]).value = PRE[i][0]; $('input', sides[1]).value = PRE[i][1]; $$('[data-i]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i)); calc(); };
  sides.forEach(sd => $('input', sd).addEventListener('input', () => { $$('[data-i]', el).forEach(b => b.setAttribute('aria-pressed', 'false')); calc(); }));
  $$('[data-i]', el).forEach(b => b.onclick = () => load(+b.dataset.i));
  load(1);
});

/* =====================================================================
   Widget 4 : vérificateur de contraste (WCAG 2)
   ===================================================================== */
const lum = hex => { const n = parseInt(hex.slice(1), 16); const c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const normHex = s => { s = String(s).trim().toLowerCase(); if (!s.startsWith('#')) s = '#' + s; if (/^#[0-9a-f]{3}$/.test(s)) s = '#' + s.slice(1).split('').map(x => x + x).join(''); return /^#[0-9a-f]{6}$/.test(s) ? s : null; };
PB.widget('css-contrast', el => {
  const st = { fg: '#ffffff', bg: '#ff7a45' };
  const PRE = [['Blanc sur orange', '#ffffff', '#ff7a45'], ['Prune sur orange', '#2a1a33', '#ff7a45'], ['Gris clair sur blanc', '#aaaaaa', '#ffffff'], ['Prune sur crème', '#2a1a33', '#fff3ea'], ['Orange foncé sur blanc', '#c2410c', '#ffffff']];
  const id = uid();
  el.innerHTML = `<div class="cssx cssx-ctr">
    <div class="cssx-ctr-ctl">
      <label for="fg-${id}">Couleur du texte<span class="row"><input type="color" id="fg-${id}" data-c="fg" aria-label="Choisir la couleur du texte"><input class="cssx-in" data-t="fg" aria-label="Code hexadécimal du texte" maxlength="7" spellcheck="false"></span></label>
      <label for="bg-${id}">Couleur du fond<span class="row"><input type="color" id="bg-${id}" data-c="bg" aria-label="Choisir la couleur du fond"><input class="cssx-in" data-t="bg" aria-label="Code hexadécimal du fond" maxlength="7" spellcheck="false"></span></label>
      <button type="button" class="btn small" data-swap style="min-height:46px">Inverser</button>
    </div>
    <div class="cssx-ctr-demo" data-demo><p class="big">Adopter Yuna</p><p>Texte courant en 16 px : Yuna cherche une famille calme, avec un rebord de fenêtre ensoleillé.</p></div>
    <div class="cssx-ctr-res" aria-live="polite" data-res></div>
    <div class="cssx-grp" role="group" aria-label="Exemples" style="padding-bottom:14px"><span class="cssx-grp-l">Essaie</span><div class="chips">${PRE.map((p, i) => `<button type="button" class="chip" data-i="${i}" aria-pressed="${i === 0}">${p[0]}</button>`).join('')}</div></div>
  </div>`;
  const draw = () => {
    for (const k of ['fg', 'bg']) { $(`[data-c="${k}"]`, el).value = st[k]; const t = $(`[data-t="${k}"]`, el); if (document.activeElement !== t) t.value = st[k]; }
    const demo = $('[data-demo]', el); demo.style.color = st.fg; demo.style.background = st.bg;
    const a = lum(st.fg), b = lum(st.bg), r = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const f = x => x.toFixed(2).replace('.', ',');
    const badge = (ok, txt) => `<span class="tag ${ok ? 'ok' : 'ko'}">${ok ? '✓' : '✗'} ${txt}</span>`;
    $('[data-res]', el).innerHTML = `<span class="ratio">${f(r)} : 1</span>${badge(r >= 4.5, 'AA texte courant (4,5)')}${badge(r >= 3, 'AA gros texte et icônes (3)')}${badge(r >= 7, 'AAA texte courant (7)')}`;
  };
  $$('[data-c]', el).forEach(i => i.oninput = () => { st[i.dataset.c] = i.value; $$('[data-i]', el).forEach(b => b.setAttribute('aria-pressed', 'false')); draw(); });
  $$('[data-t]', el).forEach(i => i.oninput = () => { const h = normHex(i.value); if (h) { st[i.dataset.t] = h; $$('[data-i]', el).forEach(b => b.setAttribute('aria-pressed', 'false')); draw(); } });
  $('[data-swap]', el).onclick = () => { [st.fg, st.bg] = [st.bg, st.fg]; draw(); };
  $$('[data-i]', el).forEach(b => b.onclick = () => { const p = PRE[+b.dataset.i]; st.fg = p[1]; st.bg = p[2]; $$('[data-i]', el).forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  draw();
});

/* =====================================================================
   Widget 5 : le modèle de boîte en direct
   ===================================================================== */
PB.widget('css-box', el => {
  const st = { m: 20, b: 6, p: 20, w: 200, h: 60, bs: 'content-box' };
  const Z = [['m', 'margin', 0, 40, '#f9cc9d'], ['b', 'border', 0, 16, '#fddd9b'], ['p', 'padding', 0, 40, '#c3d08b'], ['w', 'width', 60, 260, '#8cb6c0'], ['h', 'height', 30, 120, '#8cb6c0']];
  const id = uid();
  el.innerHTML = `<div class="cssx cssx-bm">
    <div class="cssx-bm-stage" data-stage aria-hidden="true"></div>
    <p class="cssx-bm-sum" data-sum aria-live="polite"></p>
    <div class="cssx-bm-ctl">${Z.map(([k, l, mn, mx, c]) => `<div class="cssx-bm-r"><label for="bm-${k}-${id}"><i style="background:${c}"></i>${l}<output data-o="${k}"></output></label><input type="range" id="bm-${k}-${id}" min="${mn}" max="${mx}" step="1" value="${st[k]}" data-k="${k}" style="--fill:${c}"></div>`).join('')}</div>
    ${chips('bs', ['content-box', 'border-box'], st.bs, 'box-sizing')}
    <div class="cssx-code" data-code></div>
  </div>`;
  const stage = $('[data-stage]', el);
  const lab = (t, v, band) => band >= 12 ? `<span class="cssx-bm-lab">${t} ${v}</span>` : '';
  const draw = () => {
    const { m, b, p, w, h, bs } = st;
    const bb = bs === 'border-box';
    const cw = bb ? Math.max(0, w - 2 * p - 2 * b) : w, ch = bb ? Math.max(0, h - 2 * p - 2 * b) : h;
    const boxW = cw + 2 * (p + b), outer = boxW + 2 * m;
    const k = Math.min(1, Math.max(120, stage.clientWidth - 28) / outer);
    const z = v => (v * k).toFixed(2) + 'px';
    stage.innerHTML = `<div class="cssx-bm-m" style="padding:${z(m)}">${lab('margin', m, m * k)}<div class="cssx-bm-b" style="padding:${z(b)}">${lab('border', b, b * k)}<div class="cssx-bm-p" style="padding:${z(p)}">${lab('padding', p, p * k)}<div class="cssx-bm-c" style="width:${z(cw)};height:${z(ch)}">${cw * k >= 60 && ch * k >= 16 ? `${cw} × ${ch}` : ''}</div></div></div></div>`;
    $$('[data-o]', el).forEach(o => { o.textContent = st[o.dataset.o] + 'px'; });
    const sum = $('[data-sum]', el);
    if (!bb) sum.innerHTML = `<b>content-box</b> (par défaut) : <code>width</code> ne compte que le contenu. La boîte visible fait ${b} + ${p} + <b>${w}</b> + ${p} + ${b} = <b>${boxW} px</b> de large, alors que tu as écrit <code>width: ${w}px</code>. Avec les marges, elle occupe ${outer} px.`;
    else sum.innerHTML = `<b>border-box</b> : la boîte visible fait exactement <b>${w} px</b>, bordure et padding compris. Le contenu se serre et garde ${cw} px. Avec les marges, elle occupe ${w + 2 * m} px.${cw === 0 ? ' <b>Attention : padding et bordure mangent toute la largeur, le contenu n’a plus de place !</b>' : ''}`;
    $('[data-code]', el).innerHTML = PB.codeBox(`.boite {\n  box-sizing: ${bs};\n  width: ${w}px;\n  height: ${h}px;\n  padding: ${p}px;\n  border: ${b}px solid #2a1a33;\n  margin: ${m}px;\n}`, 'css', 'CSS généré');
  };
  $$('input[type=range]', el).forEach(r => { setPct(r); r.oninput = () => { st[r.dataset.k] = +r.value; setPct(r); draw(); }; });
  bindChips(el, st, draw);
  new ResizeObserver(() => draw()).observe(stage);
  draw();
});

/* =====================================================================
   Widget 6 : position en démo (écran de téléphone qui défile)
   ===================================================================== */
PB.widget('css-pos', el => {
  const st = { pos: 'static', rel: true };
  const txt = 'Yuna adore les cartons, les rayons de soleil et les câlins du matin. Elle s’entend bien avec les autres chats et un peu moins avec l’aspirateur.';
  el.innerHTML = `<div class="cssx cssx-pos">
    ${chips('pos', ['static', 'relative', 'absolute', 'fixed', 'sticky'], st.pos, 'position du badge')}
    <div class="cssx-grp" role="group" aria-label="La carte, parent du badge"><span class="cssx-grp-l">la carte (parent du badge)</span><div class="chips"><button type="button" class="chip" data-rel aria-pressed="true">position: relative</button></div></div>
    <div class="cssx-pos-grid">
      <div class="cssx-pos-frame"><div class="cssx-pos-scroll" tabindex="0" aria-label="Écran de démonstration : fais-le défiler">
        <div class="cssx-pos-page">
          <div class="cssx-pos-head">Refuge des Pattes</div>
          <p>Fais défiler cet écran pour voir comment le badge se comporte.</p>
          <div class="cssx-pos-carte rel" data-carte>
            <span class="cssx-pos-badge" data-badge>Adopte-moi !</span>
            <img src="${PB.assets['yuna.png']}" alt="">
            <b>Yuna</b><p>${txt}</p><p>${txt}</p>
          </div>
          <p>Plume, Nougat et Paprika attendent aussi une famille.</p><p>Le refuge est ouvert du mardi au samedi.</p><p>Pense à prendre rendez-vous avant de venir.</p><p>Merci pour eux !</p>
        </div></div></div>
      <div><div data-code></div><p class="cssx-say" data-say aria-live="polite" style="padding:10px 2px 0"></p></div>
    </div>
  </div>`;
  const badge = $('[data-badge]', el), carte = $('[data-carte]', el), relBtn = $('[data-rel]', el);
  const SAY = {
    static: 'La valeur par défaut. Le badge suit le flux normal, à sa place en haut de la carte : <code>top</code> et <code>right</code> n’ont <b>aucun effet</b>.',
    relative: 'Le badge est décalé par rapport à <b>sa propre place</b> : 12 px vers le bas, et 12 px depuis la droite, donc vers la gauche. Sa place d’origine reste réservée : le texte ne bouge pas.',
    absoluteR: 'Le badge sort du flux (le texte remonte) et se place à 12 px du haut et de la droite de <b>la carte</b>, son ancêtre positionné. C’est la recette du badge.',
    absolute: 'Le badge sort du flux et cherche un ancêtre positionné… il n’y en a plus : il se place par rapport à <b>la page entière</b>, tout en haut à droite. Réactive <code>position: relative</code> sur la carte pour le ramener.',
    fixed: 'Le badge se place par rapport à <b>l’écran</b> et ne bouge plus, même quand on fait défiler. Utile pour un bouton d’aide ou une barre d’action en bas d’écran sur mobile.',
    sticky: 'Fais défiler : le badge défile normalement, puis <b>se colle</b> à 12 px du haut de l’écran… et repart avec sa carte quand celle-ci sort de l’écran. Il reste dans le flux, comme <code>static</code>.',
  };
  const draw = () => {
    badge.style.position = st.pos; badge.style.top = '12px'; badge.style.right = '12px';
    carte.style.position = st.rel ? 'relative' : 'static'; carte.classList.toggle('rel', st.rel);
    relBtn.setAttribute('aria-pressed', st.rel);
    const off = st.pos === 'static' ? ' /* ignorés en static */' : '';
    $('[data-code]', el).innerHTML = PB.codeBox(`.carte {\n  ${st.rel ? 'position: relative;' : '/* position: static (défaut) */'}\n}\n.badge {\n  position: ${st.pos};\n  top: 12px;${off}\n  right: 12px;\n}`, 'css', 'CSS appliqué');
    $('[data-say]', el).innerHTML = SAY[st.pos === 'absolute' && st.rel ? 'absoluteR' : st.pos];
  };
  bindChips(el, st, draw);
  relBtn.onclick = () => { st.rel = !st.rel; draw(); };
  draw();
});

/* =====================================================================
   Widget 7 : terrain de jeu Flexbox
   ===================================================================== */
PB.widget('css-flex', el => {
  const G = [
    ['flex-direction', ['row', 'row-reverse', 'column', 'column-reverse'], 'row'],
    ['justify-content', ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'], 'flex-start'],
    ['align-items', ['stretch', 'flex-start', 'center', 'flex-end'], 'stretch'],
    ['flex-wrap', ['nowrap', 'wrap'], 'nowrap'],
    ['gap', ['0', '8px', '24px'], '8px'],
  ];
  const KID = ['(rien)', 'flex-grow: 1', 'order: -1', 'align-self: flex-end'];
  const A = PB.assets;
  const CATS = [['Grisette', A['grisette.jpg']], ['Yuna', A['yuna.png']], ['Plume', A['plume.jpg']], ['Ulysse', A['ulysse.jpg']], ['Mistigri', A['chat.jpg']], ['Paprika', portrait('orange', '#dff5ea')], ['Réglisse', portrait('noir', '#fff0c9')], ['Nougat', portrait('creme', '#dfe8f5')]];
  const PAD = [6, 22, 2, 14, 10, 4, 18, 8];
  const st = Object.fromEntries(G.map(g => [g[0], g[2]]));
  st.kid = '(rien)'; st.n = '4 chats';
  el.innerHTML = `<div class="cssx cssx-fx">
    <div class="cssx-fx-axis" aria-live="polite"><span data-main></span><span data-cross></span></div>
    <div class="cssx-fx-stage"><div class="cssx-fx-box" data-box></div></div>
    <div class="cssx-fx-ctl">${G.map(g => chips(g[0], g[1], g[2])).join('')}${chips('kid', KID, st.kid, 'Yuna (2e enfant)')}${chips('n', ['4 chats', '8 chats'], st.n, 'Nombre de chats')}</div>
    <div class="cssx-code" data-code></div>
  </div>`;
  const draw = () => {
    const box = $('[data-box]', el), n = st.n.startsWith('8') ? 8 : 4;
    const col = st['flex-direction'].startsWith('column');
    box.classList.toggle('col', col);
    box.innerHTML = CATS.slice(0, n).map((c, i) => `<div class="cssx-fx-it ${i === 1 ? 'kid' : ''}" style="padding:${col ? `4px ${PAD[i] + 6}px` : `${PAD[i]}px 4px`}"><img src="${c[1]}" alt="">${c[0]}</div>`).join('');
    for (const g of G) box.style.setProperty(g[0], st[g[0]]);
    box.style.height = col ? '300px' : '260px';
    const kid = box.children[1];
    if (st.kid !== '(rien)') { const [p, v] = st.kid.split(': '); kid.style.setProperty(p, v); }
    const dir = st['flex-direction'];
    const arrows = { row: '→ horizontal', 'row-reverse': '← horizontal, de droite à gauche', column: '↓ vertical', 'column-reverse': '↑ vertical, de bas en haut' };
    $('[data-main]', el).textContent = 'Axe principal (justify-content) : ' + arrows[dir];
    $('[data-cross]', el).textContent = 'Axe secondaire (align-items) : ' + (dir.startsWith('row') ? '↓ vertical' : '→ horizontal');
    const line = (p, v, d) => `  ${p}: ${v};${v === d ? ' /* défaut */' : ''}`;
    let code = `.dortoir {\n  display: flex;\n${G.map(g => line(g[0], st[g[0]], g[0] === 'gap' ? '0' : g[2])).join('\n')}\n}`;
    if (st.kid !== '(rien)') code += `\n.yuna {\n  ${st.kid};\n}`;
    $('[data-code]', el).innerHTML = PB.codeBox(code, 'css', 'CSS appliqué');
  };
  bindChips(el, st, draw);
  draw();
});

/* =====================================================================
   Widget 8 : simulateur d'écran (responsive)
   ===================================================================== */
PB.widget('css-resp', el => {
  const id = uid();
  const CARDS = [['Yuna', 'yuna.png', 'Écaille de tortue, 3 ans'], ['Grisette', 'grisette.jpg', 'Tigrée, 1 an'], ['Plume', 'plume.jpg', 'Blanc, 5 ans'], ['Ulysse', 'ulysse.jpg', 'Siamois, 1 an']];
  el.innerHTML = `<div class="cssx cssx-rs">
    <div class="cssx-rs-ctl"><label for="rs-${id}">Largeur de l’écran simulé : <output data-w></output><span class="tag" data-dev></span></label>
      <input type="range" id="rs-${id}" min="320" max="1280" step="10" value="390">
      <div class="chips" role="group" aria-label="Largeurs types">${[360, 768, 1280].map(w => `<button type="button" class="chip" data-w2="${w}">${w} px</button>`).join('')}</div></div>
    <div class="cssx-rs-stage" data-stage><div class="cssx-rs-frame" data-frame><div class="cssx-rs-site"><div class="cssx-rs-in">
      <header class="cssx-rs-head"><span class="cssx-rs-logo">Refuge des Pattes</span><nav><span>Chats</span><span>Adopter</span><span>Dons</span></nav><span class="cssx-rs-burger" aria-hidden="true"><i></i><i></i><i></i></span></header>
      <p class="cssx-rs-h">Trouve ton futur chat</p>
      <div class="cssx-rs-grid">${CARDS.map(c => `<div class="cssx-rs-card"><img src="${PB.assets[c[1]]}" alt=""><div><b>${c[0]}</b>${c[2]}</div></div>`).join('')}</div>
    </div></div></div></div>
    <div class="cssx-rs-bps" aria-live="polite"><span class="tag" data-bp="0">Base : mobile</span><span class="tag" data-bp="600">≥ 600 px : tablette</span><span class="tag" data-bp="1000">≥ 1000 px : ordinateur</span></div>
    <div class="cssx-code" data-code></div>
  </div>`;
  const r = $('input[type=range]', el), stage = $('[data-stage]', el), frame = $('[data-frame]', el);
  $('[data-code]', el).innerHTML = PB.codeBox(`/* Base : mobile (1 colonne, menu burger) */
.grille { display: grid; grid-template-columns: 1fr; gap: 10px; }
.menu   { display: none; }

/* Tablette : à partir de 600 px */
@media (min-width: 600px) {
  .grille { grid-template-columns: repeat(2, 1fr); }
  .menu   { display: flex; }
  .burger { display: none; }
}

/* Ordinateur : à partir de 1000 px */
@media (min-width: 1000px) {
  .grille { grid-template-columns: repeat(3, 1fr); }
}

/* Titre fluide, sans media query */
h1 { font-size: clamp(20px, 6vw, 40px); }`, 'css', 'Le CSS (mobile-first) de cette mini-page');
  const draw = () => {
    const w = +r.value; setPct(r);
    $('[data-w]', el).textContent = w + ' px';
    $('[data-dev]', el).textContent = w < 600 ? 'Téléphone' : w < 1000 ? 'Tablette' : 'Ordinateur';
    $$('[data-bp]', el).forEach(t => t.classList.toggle('on', w >= +t.dataset.bp));
    frame.style.width = w + 'px';
    const avail = stage.clientWidth;
    const k = Math.min(1, avail / w);
    frame.style.transform = `scale(${k})`;
    frame.style.marginLeft = Math.max(0, (avail - w * k) / 2) + 'px';
    stage.style.height = Math.ceil(frame.offsetHeight * k) + 4 + 'px';
  };
  r.oninput = draw;
  $$('[data-w2]', el).forEach(b => b.onclick = () => { r.value = b.dataset.w2; draw(); });
  new ResizeObserver(() => draw()).observe(stage);
  draw();
});

/* ---------- schémas SVG ---------- */
const FIG_FLEX = `<figure class="cssx-fig" style="margin:0"><svg viewBox="0 0 640 214" role="img" aria-label="Schéma : un conteneur flex avec trois enfants, l’axe principal horizontal et l’axe secondaire vertical">
  <defs><marker id="cssx-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#e8692c"/></marker><marker id="cssx-ar2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="#2a7fc4"/></marker></defs>
  <rect x="14" y="14" width="530" height="190" rx="18" fill="#fff3ea" stroke="#1d1a1f" stroke-width="2.5"/>
  <text x="30" y="40" font-family="JetBrains Mono,monospace" font-size="14" font-weight="600" fill="#1d1a1f">.dortoir { display: flex; }</text>
  <g stroke="#1d1a1f" stroke-width="2"><rect x="36" y="58" width="100" height="84" rx="14" fill="#ffc847"/><rect x="150" y="58" width="100" height="84" rx="14" fill="#6ec6ff"/><rect x="264" y="58" width="100" height="84" rx="14" fill="#ff8fab"/></g>
  <g font-family="Gabarito,Figtree,sans-serif" font-size="26" font-weight="600" fill="#1d1a1f" text-anchor="middle"><text x="86" y="109">1</text><text x="200" y="109">2</text><text x="314" y="109">3</text></g>
  <path d="M36 170 H500" stroke="#e8692c" stroke-width="5" marker-end="url(#cssx-ar)"/>
  <text x="36" y="194" font-family="Figtree,system-ui,sans-serif" font-size="15" font-weight="700" fill="#c24a12">axe principal → justify-content</text>
  <path d="M520 58 V180" stroke="#2a7fc4" stroke-width="5" marker-end="url(#cssx-ar2)"/>
  <text x="560" y="80" font-family="Figtree,system-ui,sans-serif" font-size="15" font-weight="700" fill="currentColor">axe</text><text x="560" y="98" font-family="Figtree,system-ui,sans-serif" font-size="15" font-weight="700" fill="currentColor">secon-</text><text x="560" y="116" font-family="Figtree,system-ui,sans-serif" font-size="15" font-weight="700" fill="currentColor">daire</text><text x="560" y="140" font-family="JetBrains Mono,monospace" font-size="12" font-weight="600" fill="currentColor">align-</text><text x="560" y="156" font-family="JetBrains Mono,monospace" font-size="12" font-weight="600" fill="currentColor">items</text>
</svg><p>Avec <code>flex-direction: column</code>, les deux axes échangent leurs rôles : l’axe principal devient vertical.</p></figure>`;
const FIG_GRID = `<figure class="cssx-fig" style="margin:0"><svg viewBox="0 0 640 250" role="img" aria-label="Schéma : une grille de trois colonnes, ses quatre lignes verticales numérotées de 1 à 4, et un élément placé de la ligne 1 à la ligne 3">
  <g font-family="JetBrains Mono,monospace" font-size="16" font-weight="600" text-anchor="middle" fill="currentColor"><text x="50" y="34">1</text><text x="230" y="34">2</text><text x="410" y="34">3</text><text x="590" y="34">4</text></g>
  <g font-family="JetBrains Mono,monospace" font-size="14" text-anchor="middle" fill="currentColor" opacity=".75"><text x="50" y="232">-4</text><text x="230" y="232">-3</text><text x="410" y="232">-2</text><text x="590" y="232">-1</text></g>
  <rect x="50" y="46" width="540" height="160" rx="6" fill="#fff3ea" stroke="#1d1a1f" stroke-width="2"/>
  <g stroke="#e8692c" stroke-width="3" stroke-dasharray="7 6"><path d="M50 40 V212 M230 40 V212 M410 40 V212 M590 40 V212"/></g>
  <g stroke="#1d1a1f" stroke-width="2"><rect x="58" y="54" width="344" height="68" rx="12" fill="#ffc847"/><rect x="418" y="54" width="164" height="68" rx="12" fill="#6ec6ff"/><rect x="58" y="130" width="164" height="68" rx="12" fill="#dcf7ee"/><rect x="238" y="130" width="164" height="68" rx="12" fill="#dcf7ee"/><rect x="418" y="130" width="164" height="68" rx="12" fill="#dcf7ee"/></g>
  <text x="230" y="94" text-anchor="middle" font-family="JetBrains Mono,monospace" font-size="16" font-weight="600" fill="#1d1a1f">grid-column: 1 / 3</text>
  <text x="500" y="94" text-anchor="middle" font-family="Figtree,system-ui,sans-serif" font-size="15" font-weight="700" fill="#1d1a1f">auto</text>
</svg><p>Trois colonnes = quatre lignes verticales. L’élément jaune va de la ligne 1 à la ligne 3 (on peut aussi écrire <code>span 2</code>, ou <code>1 / -1</code> pour toute la largeur).</p></figure>`;

/* =====================================================================
   Les leçons
   ===================================================================== */
const L = [];

/* ---------- 1. Syntaxe ---------- */
L.push({
  id: 'css-syntaxe', title: 'Une règle CSS, pièce par pièce', minutes: 10,
  summary: 'Sélecteur, propriété, valeur, point-virgule : la grammaire du CSS, et où l’écrire.',
  blocks: [
    { t: 'p', html: 'Le HTML dit <i>ce que sont</i> les choses ; le CSS (<i>Cascading Style Sheets</i>, « feuilles de style en cascade ») dit <i>à quoi elles ressemblent</i>. Bonne nouvelle : tout le CSS du monde s’écrit avec une seule phrase type, la [[règle CSS]]. Clique sur les étiquettes pour en découvrir chaque pièce.' },
    { t: 'widget', name: 'css-anatomy' },
    { t: 'p', html: 'Lis-la comme une phrase : « <b>Pour</b> les éléments de classe <code>chat-roux</code>, <b>mets</b> la couleur du texte à orange <b>et</b> la taille à 20 pixels. » Chaque [[déclaration]] est une paire <code>propriété: valeur;</code>, et une feuille de style enchaîne les règles les unes sous les autres :' },
    { t: 'code', lang: 'css', title: 'style.css', code: `/* Le titre principal */
h1 {
  color: #2a1a33;
  font-size: 40px;
}

/* Tous les paragraphes */
p {
  color: #6c5874;
  line-height: 1.6; /* espace entre les lignes */
}` },
    { t: 'warn', title: 'Le navigateur ne te dira rien', html: 'Une faute en CSS ne fait pas planter la page : le navigateur <b>ignore en silence</b> la déclaration qu’il ne comprend pas, et passe à la suite. Les trois coupables habituels :<ul><li>un <code>;</code> oublié : la ligne suivante est « collée » à la précédente, et les deux sautent ;</li><li><code>=</code> au lieu de <code>:</code> ;</li><li>une longueur sans unité : <code>width: 200</code> ne veut rien dire, il faut <code>200px</code> (seul <code>0</code> peut s’en passer).</li></ul>' },
    { t: 'quiz', q: 'Laquelle de ces déclarations est correcte ?', choices: ['<code>color = red;</code>', '<code>color: red;</code>', '<code>color red;</code>', '<code>"color": "red";</code>'], answer: 1, explain: 'Propriété, deux-points, valeur, point-virgule. Pas de signe égal, pas de guillemets autour de la propriété (ça, c’est du JSON).' },
    { t: 'ex', id: 'ex1', kind: 'web', title: 'Ta première règle',
      task: 'Écris deux règles : le titre <code>h1</code> en orange <code>#ff7a45</code>, et les paragraphes <code>p</code> en taille <code>20px</code>.',
      html: `<h1>Refuge des Pattes</h1>
<p>Douze chats attendent une famille.</p>`,
      css: `/* Écris tes règles ici */
`, edit: ['css'],
      checks: [
        { label: 'Le titre est orange (#ff7a45)', test: u => u.isColor(u.$('h1'), 'color', '#ff7a45') },
        { label: 'Le texte du paragraphe est en 20px', test: u => u.px(u.$('p'), 'font-size') === 20 },
      ],
      hint: 'Une règle = un sélecteur, des accolades, puis <code>propriété: valeur;</code>. Les propriétés s’appellent <code>color</code> et <code>font-size</code>.',
      solution: { css: `h1 {
  color: #ff7a45;
}

p {
  font-size: 20px;
}` } },
    { t: 'ex', id: 'ex2', kind: 'web', title: 'Répare la feuille de style',
      task: 'Cette feuille de style contient trois fautes classiques : rien ne s’affiche comme prévu. Trouve-les et corrige-les : le titre doit être <code>tomato</code> en <code>40px</code>, le paragraphe <code>gray</code> avec <code>30px</code> de marge au-dessus.',
      html: `<h1>Yuna</h1>
<p>Chatte écaille de tortue, trois ans, très bavarde.</p>`,
      css: `h1 {
  color: tomato
  font-size: 40px;
}

p {
  color = gray;
  margin-top: 30;
}`, edit: ['css'],
      checks: [
        { label: 'Le titre est tomato', test: u => u.isColor(u.$('h1'), 'color', 'tomato') },
        { label: 'Le titre mesure 40px', test: u => u.px(u.$('h1'), 'font-size') === 40 },
        { label: 'Le paragraphe est gris', test: u => u.isColor(u.$('p'), 'color', 'gray') },
        { label: 'Le paragraphe a 30px de marge au-dessus', test: u => u.px(u.$('p'), 'margin-top') === 30 },
      ],
      hint: 'Il manque un point-virgule, un <code>=</code> devrait être un <code>:</code>, et une longueur n’a pas d’unité.',
      solution: { css: `h1 {
  color: tomato;
  font-size: 40px;
}

p {
  color: gray;
  margin-top: 30px;
}` } },
    { t: 'h', text: 'Trois endroits où écrire du CSS' },
    { t: 'tabs', items: [
      { label: 'Attribut style', lang: 'html', code: `<p style="color: tomato; font-size: 18px;">Yuna cherche une famille.</p>`, note: 'Le style « inline » (en ligne). Il ne touche qu’UN élément, ne se réutilise pas et écrase presque tout le reste. À éviter, sauf cas précis (une valeur calculée par JavaScript, par exemple).' },
      { label: 'Balise <style>', lang: 'html', code: `<head>
  <style>
    p { color: tomato; }
  </style>
</head>`, note: 'Le CSS vit dans la page. Pratique pour un test rapide, mais chaque page doit répéter ses styles.' },
      { label: 'Fichier .css + <link>', lang: 'html', code: `<!-- dans index.html -->
<head>
  <link rel="stylesheet" href="style.css">
</head>`, note: 'Le CSS vit dans son propre fichier, partagé par toutes les pages. Le navigateur le garde en cache : il ne le télécharge qu’une fois. <b>C’est la bonne méthode</b>, celle de tous les vrais projets.' },
    ] },
    { t: 'fill', q: 'Écris la balise qui relie la page au fichier <code>style.css</code> :', answer: ['<link rel="stylesheet" href="style.css">', '<link rel="stylesheet" href="style.css" />', '<link href="style.css" rel="stylesheet">', '<link href="style.css" rel="stylesheet" />', "<link rel='stylesheet' href='style.css'>", "<link href='style.css' rel='stylesheet'>", '<link rel=stylesheet href=style.css>', '<link href=style.css rel=stylesheet>', '<link rel="stylesheet" href="./style.css">', '<link href="./style.css" rel="stylesheet">'], placeholder: '<link …>', explain: '<code>rel="stylesheet"</code> dit « c’est une feuille de style », <code>href</code> donne le chemin du fichier. Elle se place dans le <code>&lt;head&gt;</code>.' },
    { t: 'dev', html: 'Les mots qui comptent : une <b>feuille de style</b> (le fichier .css), une <b>règle</b>, un <b>sélecteur</b>, une <b>propriété</b>, du <b>style inline</b>. Dans les gros projets, le CSS est souvent écrit avec un outil (Sass, PostCSS…) ou découpé par composant, puis assemblé automatiquement : au bout de la chaîne, le navigateur reçoit toujours du CSS ordinaire.' },
    { t: 'ux', html: 'Le panneau <i>Dev Mode</i> (ou <i>Inspect</i>) de Figma affiche du CSS pour chaque calque : ce sont exactement ces paires <code>propriété: valeur</code>. Un bon point de départ pour discuter, mais pas du code prêt à coller : Figma décrit un dessin figé (souvent en pixels et en positions absolues), alors qu’une page web doit s’adapter. Comprendre le CSS t’aide à <b>structurer tes calques</b> pour que la traduction soit simple.' },
  ],
});

/* ---------- 2. Sélecteurs ---------- */
L.push({
  id: 'css-selecteurs', title: 'Les sélecteurs : viser juste', minutes: 15,
  summary: 'Balise, classe, id, combinateurs, pseudo-classes : dire au navigateur à qui tu parles.',
  blocks: [
    { t: 'p', html: 'Le [[sélecteur]] est la partie avant les accolades. Il désigne les éléments HTML concernés par la règle. Bien viser, c’est la moitié du travail en CSS.' },
    { t: 'table', head: ['Sélecteur', 'Exemple', 'Il vise…'], rows: [
      ['Balise', '<code>p</code>', 'tous les paragraphes'],
      ['Classe', '<code>.dort</code>', 'tous les éléments avec <code>class="dort"</code> (le point = « classe »)'],
      ['Id', '<code>#jardin</code>', 'l’élément unique avec <code>id="jardin"</code> (le dièse = « id »)'],
      ['Universel', '<code>*</code>', 'absolument tous les éléments'],
      ['Groupe', '<code>h1, h2</code>', 'les h1 <b>et aussi</b> les h2'],
      ['Combiné', '<code>.chat.roux</code>', 'les éléments qui ont <b>les deux</b> classes (collées, sans espace)'],
      ['Descendant', '<code>.panier .chat</code>', 'les .chat situés <b>quelque part dans</b> un .panier (l’espace = « à l’intérieur de »)'],
      ['Enfant direct', '<code>.panier &gt; .chat</code>', 'les .chat <b>directement</b> dans un .panier, pas plus profond'],
      ['Attribut', '<code>[type="email"]</code>', 'les éléments dont l’attribut a cette valeur'],
    ] },
    { t: 'warn', html: 'Un espace change tout. <code>.chat.roux</code> = un élément qui est à la fois chat ET roux. <code>.chat .roux</code> = un élément roux rangé <i>à l’intérieur</i> d’un chat. Deux sens complètement différents.' },
    { t: 'h', text: 'À toi de viser : le testeur de sélecteurs' },
    { t: 'p', html: 'Voici la page d’un refuge. Tape un sélecteur : les éléments visés s’entourent en rose et leurs lignes s’allument dans le HTML. Relève les dix défis, ou expérimente librement.' },
    { t: 'widget', name: 'css-sel' },
    { t: 'h', text: 'Les pseudo-classes : des états et des positions' },
    { t: 'p', html: 'Une [[pseudo-classe]] commence par <code>:</code>. Elle vise un élément <b>selon son état</b> (survolé, focus, coché…) ou <b>sa position</b> parmi ses frères et sœurs.' },
    { t: 'table', head: ['Pseudo-classe', 'Vise…'], rows: [
      ['<code>:hover</code>', 'l’élément survolé par la souris (le survol n’existe pas au doigt, sur mobile !)'],
      ['<code>:focus</code>', 'l’élément qui a le focus : le champ dans lequel on tape, le bouton atteint au clavier'],
      ['<code>:focus-visible</code>', 'pareil, mais seulement quand le navigateur juge utile de montrer le focus (navigation au clavier) : idéal pour les contours de focus'],
      ['<code>:active</code>', 'pendant qu’on appuie dessus'],
      ['<code>:disabled</code>, <code>:checked</code>', 'un champ désactivé, une case cochée'],
      ['<code>:first-child</code>, <code>:last-child</code>', 'le premier, le dernier enfant de son parent'],
      ['<code>:nth-child(2)</code>, <code>(odd)</code>, <code>(even)</code>, <code>(3n)</code>', 'le 2e ; les impairs ; les pairs ; un sur trois'],
      ['<code>:not(.dort)</code>', 'tout sauf ce qui est entre parenthèses'],
    ] },
    { t: 'demo', html: `<button class="adopter">Adopter Yuna</button>
<a href="#">Voir les autres chats</a>`, css: `.adopter {
  background: #ff7a45;
  border: 2px solid #2a1a33;
  border-radius: 99px;
  padding: 10px 20px;
  font: bold 16px sans-serif;
  cursor: pointer;
}
.adopter:hover {
  background: #ffc847;
}
.adopter:active {
  transform: translateY(2px);
}
.adopter:focus-visible,
a:focus-visible {
  outline: 3px solid #2a7fc4;
  outline-offset: 3px;
}`, caption: 'Survole le bouton, appuie dessus, puis clique dans l’aperçu et navigue avec la touche Tab : chaque état a son style.', height: 120 },
    { t: 'ux', title: 'Tes variantes Figma, en CSS', html: 'Dans un composant Figma, tu dessines des variantes <i>Default, Hover, Focus, Pressed, Disabled</i>. En CSS, ce sont exactement <code>:hover</code>, <code>:focus-visible</code>, <code>:active</code> et <code>:disabled</code>. Un dev ne peut pas deviner un état que tu n’as pas dessiné : pense toujours à l’état <b>focus</b> (indispensable pour la navigation au clavier), et souviens-toi que le survol n’existe pas sur écran tactile.' },
    { t: 'h', text: 'Les pseudo-éléments : des boîtes en plus' },
    { t: 'p', html: 'Un [[pseudo-élément]] commence par <code>::</code>. Il crée une partie qui n’existe pas dans le HTML : <code>::before</code> et <code>::after</code> ajoutent une petite boîte au début ou à la fin du contenu (la propriété <code>content</code> est alors obligatoire), <code>::first-letter</code> stylise la première lettre, <code>::placeholder</code> le texte d’exemple d’un champ.' },
    { t: 'demo', html: `<p class="prix">Croquettes premium : 12</p>
<p class="nouveau">Griffoir en carton</p>`, css: `.prix::after {
  content: " €";
  color: #d9531f;
  font-weight: bold;
}
.nouveau::before {
  content: "Nouveau";
  background: #3fd8b0;
  border-radius: 6px;
  padding: 2px 6px;
  margin-right: 8px;
  font: bold 12px sans-serif;
}`, caption: 'Le texte ajouté par content n’est pas sélectionnable et pas toujours bien restitué par les lecteurs d’écran : garde-le pour la décoration.', height: 110 },
    { t: 'tip', html: 'Classe ou id ? Pour le style, utilise <b>des classes</b> : elles sont réutilisables et faciles à surcharger. Un <code>id</code> doit être unique dans la page et pèse très lourd dans la [[spécificité]] (on verra ça à la leçon suivante) : on le garde pour les ancres (<code>#contact</code>) et le JavaScript.' },
    { t: 'ex', id: 'ex1', kind: 'web', title: 'Classe, id, balise',
      task: 'Trois règles, trois types de sélecteurs :<ul><li>tous les <code>li</code> : taille <code>18px</code> ;</li><li>les éléments de classe <code>adopte</code> : couleur <code>gray</code> et texte barré (<code>text-decoration: line-through</code>) ;</li><li>l’élément d’id <code>vedette</code> : fond jaune <code>#ffc847</code>.</li></ul>',
      html: `<h2>Nos pensionnaires</h2>
<ul>
  <li>Yuna</li>
  <li class="adopte">Grisette</li>
  <li id="vedette">Plume</li>
  <li class="adopte">Nougat</li>
</ul>`,
      css: `/* 1. Tous les li */

/* 2. Les chats adoptés */

/* 3. La vedette */
`, edit: ['css'],
      checks: [
        { label: 'Tous les chats sont en 18px', test: u => u.$$('li').every(li => u.px(li, 'font-size') === 18) },
        { label: 'Grisette et Nougat sont gris et barrés', test: u => u.$$('.adopte').every(li => u.isColor(li, 'color', 'gray') && u.css(li, 'text-decoration-line').includes('line-through')) },
        { label: 'Yuna et Plume ne sont pas barrés', test: u => [0, 2].every(i => !u.css(u.$$('li')[i], 'text-decoration-line').includes('line-through')) },
        { label: 'Plume a un fond jaune #ffc847', test: u => u.isColor(u.$('#vedette'), 'background-color', '#ffc847') },
      ],
      hint: 'Une classe s’écrit avec un point (<code>.adopte</code>), un id avec un dièse (<code>#vedette</code>), une balise avec son nom tout court (<code>li</code>).',
      solution: { css: `/* 1. Tous les li */
li {
  font-size: 18px;
}

/* 2. Les chats adoptés */
.adopte {
  color: gray;
  text-decoration: line-through;
}

/* 3. La vedette */
#vedette {
  background: #ffc847;
}` } },
    { t: 'ex', id: 'ex2', kind: 'web', title: 'Seulement les liens du menu',
      task: '<ul><li>Mets <code>h1</code> et <code>h2</code> en violet <code>#6b2fa0</code> avec <b>une seule règle</b> (un sélecteur de groupe).</li><li>Retire le soulignement (<code>text-decoration: none</code>) des liens <b>du menu seulement</b> et mets-les en gras : le lien « Voir sa fiche » doit rester tel quel.</li></ul>',
      html: `<nav class="menu">
  <a href="#">Accueil</a>
  <a href="#">Adopter</a>
  <a href="#">Faire un don</a>
</nav>
<article>
  <h1>Yuna</h1>
  <h2>Son caractère</h2>
  <p>Câline et gourmande. <a href="#">Voir sa fiche</a></p>
</article>`,
      css: `/* À toi ! */
`, edit: ['css'],
      checks: [
        { label: 'Le h1 et le h2 sont violets', test: u => u.isColor(u.$('h1'), 'color', '#6b2fa0') && u.isColor(u.$('h2'), 'color', '#6b2fa0') },
        { label: 'Une seule règle avec un sélecteur de groupe (virgule)', test: u => u.has(/(h1\s*,\s*h2|h2\s*,\s*h1)\s*\{/) },
        { label: 'Les liens du menu ne sont plus soulignés', test: u => u.$$('.menu a').every(a => u.css(a, 'text-decoration-line') === 'none') },
        { label: 'Les liens du menu sont en gras', test: u => u.$$('.menu a').every(a => u.px(a, 'font-weight') >= 700) },
        { label: '« Voir sa fiche » est toujours souligné et pas en gras', test: u => u.css(u.$('article a'), 'text-decoration-line').includes('underline') && u.px(u.$('article a'), 'font-weight') < 700 },
      ],
      hint: 'Pour viser les liens qui sont <i>dans</i> le menu : le sélecteur descendant, avec un espace entre <code>.menu</code> et <code>a</code>.',
      solution: { css: `h1, h2 {
  color: #6b2fa0;
}

.menu a {
  text-decoration: none;
  font-weight: bold;
}` } },
    { t: 'ex', id: 'ex3', kind: 'web', title: 'Un planning bien rangé',
      task: '<ul><li>Une ligne sur deux (les paires : 2e, 4e…) a un fond <code>#ffe6d9</code>, grâce à <code>:nth-child</code>.</li><li>Le premier jour est en gras, grâce à <code>:first-child</code>.</li><li>Au survol, le bouton prend un fond <code>#ffc847</code> (<code>:hover</code>).</li></ul>',
      html: `<h2>Planning des soins</h2>
<ol class="planning">
  <li>Lundi : brossage</li>
  <li>Mardi : griffes</li>
  <li>Mercredi : vétérinaire</li>
  <li>Jeudi : jeux</li>
  <li>Vendredi : câlins</li>
</ol>
<button class="reserver">Réserver un créneau</button>`,
      css: `.planning li {
  padding: 6px;
}

.reserver {
  background: #ff7a45;
  border: 2px solid #2a1a33;
  padding: 8px 16px;
}
`, edit: ['css'],
      checks: [
        { label: 'Les 2e et 4e lignes ont un fond #ffe6d9', test: u => [1, 3].every(i => u.isColor(u.$$('.planning li')[i], 'background-color', '#ffe6d9')) },
        { label: 'Les lignes impaires restent sans fond', test: u => [0, 2, 4].every(i => u.css(u.$$('.planning li')[i], 'background-color') === 'rgba(0, 0, 0, 0)') },
        { label: 'Lundi est en gras, et lui seul', test: u => { const li = u.$$('.planning li'); return u.px(li[0], 'font-weight') >= 700 && li.slice(1).every(x => u.px(x, 'font-weight') < 700); } },
        { label: 'Le bouton change de fond au survol (#ffc847)', test: u => sameColor(hoverBg(u, '.reserver'), '#ffc847') },
      ],
      hint: '<code>li:nth-child(even)</code> (ou <code>2n</code>) vise les éléments pairs. Pour le survol : <code>.reserver:hover { … }</code>, sans espace avant les deux-points.',
      solution: { css: `.planning li {
  padding: 6px;
}
.planning li:nth-child(even) {
  background: #ffe6d9;
}
.planning li:first-child {
  font-weight: bold;
}

.reserver {
  background: #ff7a45;
  border: 2px solid #2a1a33;
  padding: 8px 16px;
}
.reserver:hover {
  background: #ffc847;
}` } },
    { t: 'dev', html: 'Les équipes nomment leurs classes selon une convention. La plus connue, <b>BEM</b> (Bloc, Élément, Modificateur) : <code>.carte</code>, <code>.carte__titre</code>, <code>.carte--vedette</code>. D’autres utilisent des <b>classes utilitaires</b> à la Tailwind CSS (<code>class="p-4 text-center"</code>). Si un dev te dit « on est en BEM » ou « on est sous Tailwind », tu sais de quoi il parle.' },
  ],
});

/* ---------- 3. Cascade ---------- */
L.push({
  id: 'css-cascade', title: 'Cascade, héritage et spécificité', minutes: 13,
  summary: 'Quand deux règles se disputent un élément, qui gagne ? Quelques règles simples pour ne plus jamais deviner.',
  blocks: [
    { t: 'p', html: 'Souvent, plusieurs règles visent le même élément avec des valeurs différentes. Le navigateur ne tire pas au sort : il applique la [[cascade]], un algorithme qui départage les déclarations en conflit. Observe :' },
    { t: 'demo', html: `<p class="annonce">Journée portes ouvertes samedi !</p>`, css: `p {
  color: gray;
}

.annonce {
  color: #d9531f;
}

p {
  color: teal;
}`, caption: 'Le texte est orange alors que <code>p { color: teal; }</code> est écrit en dernier : la classe est plus précise. Retire <code>class="annonce"</code> dans le HTML pour voir teal gagner.', height: 90 },
    { t: 'steps', items: [
      { title: 'L’importance', html: 'Une déclaration marquée <code>!important</code> passe devant toutes celles qui ne le sont pas.' },
      { title: 'Le style inline', html: 'Un style écrit dans l’attribut <code>style="…"</code> bat les règles des feuilles de style.' },
      { title: 'La spécificité', html: 'Entre deux règles, la plus <b>précise</b> gagne : un id bat une classe, qui bat une balise.' },
      { title: 'L’ordre', html: 'À spécificité égale, la règle écrite <b>en dernier</b> gagne.' },
    ] },
    { t: 'p', html: 'Ce « tribunal » est simplifié, mais il suffit dans 99 % des cas. Et dans tous les cas, tes styles passent devant ceux du navigateur, les styles « par défaut » qui mettent les titres en gras et les liens en bleu souligné.' },
    { t: 'h', text: 'La spécificité, comme un podium' },
    { t: 'p', html: 'Chaque sélecteur reçoit un score en trois colonnes : <b>ids</b>, <b>classes</b> (avec les pseudo-classes et les attributs), <b>balises</b> (avec les pseudo-éléments). On compare colonne par colonne, de gauche à droite, comme des médailles d’or, d’argent et de bronze : <b>un seul id bat n’importe quel nombre de classes</b>.' },
    { t: 'widget', name: 'css-spec' },
    { t: 'table', head: ['Sélecteur', 'Score', 'Pourquoi'], rows: [
      ['<code>*</code>', '0-0-0', 'l’universel ne compte pas'],
      ['<code>p</code>', '0-0-1', 'une balise'],
      ['<code>.carte</code>', '0-1-0', 'une classe'],
      ['<code>.carte p</code>', '0-1-1', 'une classe + une balise'],
      ['<code>a:hover</code>', '0-1-1', 'une pseudo-classe compte comme une classe'],
      ['<code>#menu a</code>', '1-0-1', 'un id + une balise'],
      ['<code>style="…"</code>', 'hors concours', 'le style inline bat tous les sélecteurs'],
    ] },
    { t: 'quiz', q: 'Un lien est visé par <code>nav .menu a { color: blue; }</code> et, plus bas dans le fichier, par <code>.lien-actif { color: orange; }</code>. De quelle couleur est-il ?', choices: ['Orange, car la règle est écrite après', 'Bleu, car son sélecteur est plus spécifique', 'Ça dépend du navigateur'], answer: 1, explain: '<code>nav .menu a</code> vaut 0-1-2 et <code>.lien-actif</code> vaut 0-1-0. Même nombre de classes, mais deux balises en plus : le bleu gagne. L’ordre n’intervient qu’en cas d’égalité parfaite.' },
    { t: 'h', text: 'L’héritage : les enfants prennent la couleur des parents' },
    { t: 'p', html: 'Certaines propriétés se transmettent automatiquement aux éléments enfants : c’est l’[[héritage]]. Mets une police sur <code>body</code>, et tout le texte de la page la récupère, sans la répéter partout.' },
    { t: 'cards', items: [
      { title: 'Héritées', color: '#3fd8b0', html: 'Ce qui touche au <b>texte</b> : <code>color</code>, <code>font-family</code>, <code>font-size</code>, <code>font-weight</code>, <code>line-height</code>, <code>text-align</code>, <code>letter-spacing</code>, mais aussi <code>visibility</code> et <code>cursor</code>.' },
      { title: 'Non héritées', color: '#ff8fab', html: 'Ce qui touche à la <b>boîte</b> : <code>margin</code>, <code>padding</code>, <code>border</code>, <code>background</code>, <code>width</code>, <code>height</code>, <code>display</code>, <code>position</code>.' },
    ] },
    { t: 'tip', html: 'Le mot-clé <code>inherit</code> force l’héritage. Exemple classique : les boutons et les champs de formulaire n’héritent pas de la police de la page (le navigateur leur en impose une). <code>font: inherit;</code> règle le problème.' },
    { t: 'h', text: '!important : l’arme à ne pas dégainer' },
    { t: 'warn', html: '<code>color: red !important;</code> fait passer une déclaration devant tout le monde. Pratique… jusqu’au jour où il faut la surcharger : il faut alors un autre <code>!important</code>, encore plus spécifique, et la feuille de style tourne à la guerre. Avant de l’utiliser, cherche pourquoi ta règle perd (souvent : un sélecteur trop faible, ou placé avant). Cas légitimes : une classe utilitaire qui doit toujours s’appliquer (<code>.cache { display: none !important; }</code>), ou surcharger un code externe que tu ne peux pas modifier.' },
    { t: 'ex', id: 'ex1', kind: 'web', title: 'Gagner sans tricher',
      task: 'Le texte devrait être rouge <code>crimson</code>, mais il reste gris. Calcule la spécificité des deux règles pour comprendre. Puis corrige <b>en modifiant seulement le sélecteur <code>.alerte</code></b> : interdit de toucher à la règle <code>#info</code>, interdit d’utiliser <code>!important</code>.',
      html: `<p id="info" class="alerte">Le refuge ferme exceptionnellement à 16 h samedi.</p>`,
      css: `#info {
  color: gray;
  font-size: 18px;
}

.alerte {
  color: crimson;
  font-weight: bold;
}`, edit: ['css'],
      checks: [
        { label: 'Le texte est crimson', test: u => u.isColor(u.$('p'), 'color', 'crimson') },
        { label: 'La règle #info est intacte', test: u => u.has(/#info\s*\{\s*color\s*:\s*gray\s*;\s*font-size\s*:\s*18px\s*;?\s*\}/) },
        { label: 'Pas de !important', test: u => !u.has(/!\s*important/i) },
        { label: 'Le texte est toujours en gras', test: u => u.px(u.$('p'), 'font-weight') >= 700 },
      ],
      hint: '<code>#info</code> vaut 1-0-0 et <code>.alerte</code> vaut 0-1-0. Il te faut au moins 1-1-0 : combine l’id ET la classe, collés.',
      solution: { css: `#info {
  color: gray;
  font-size: 18px;
}

#info.alerte {
  color: crimson;
  font-weight: bold;
}` } },
    { t: 'ex', id: 'ex2', kind: 'web', title: 'Une seule règle pour tout le texte',
      task: 'Grâce à l’héritage, une seule règle sur <code>body</code> suffit pour donner à tout le texte la police <code>sans-serif</code> et la couleur <code>#2a1a33</code>. N’écris aucune règle pour <code>h1</code>, <code>p</code> ou <code>li</code>. Le bouton, lui, refuse d’hériter de la police : force-le avec le mot-clé <code>inherit</code>.',
      html: `<h1>Pattes &amp; Balises</h1>
<p>Le refuge le plus geek de la ville.</p>
<ul>
  <li>Adoption</li>
  <li>Parrainage</li>
</ul>
<button>Nous contacter</button>`,
      css: `body {

}`, edit: ['css'],
      checks: [
        { label: 'Le titre, le paragraphe et la liste sont en sans-serif', test: u => ['h1', 'p', 'li'].every(s => /sans-serif/.test(u.css(u.$(s), 'font-family'))) },
        { label: 'Tout le texte est couleur #2a1a33', test: u => ['h1', 'p', 'li'].every(s => u.isColor(u.$(s), 'color', '#2a1a33')) },
        { label: 'Aucune règle pour h1, p, ul ou li : tout vient de l’héritage', test: u => !u.has(/(^|[}\s,])(h1|p|li|ul)\s*[,{]/) },
        { label: 'Le bouton utilise la même police que le texte', test: u => u.css(u.$('button'), 'font-family') === u.css(u.$('p'), 'font-family') },
      ],
      hint: 'Dans <code>body</code> : <code>font-family</code> et <code>color</code>. Puis une règle <code>button { … }</code> avec <code>font: inherit;</code> ou <code>font-family: inherit;</code>.',
      solution: { css: `body {
  font-family: sans-serif;
  color: #2a1a33;
}

button {
  font: inherit;
}` } },
    { t: 'dev', html: '« Ça se fait écraser », « c’est surchargé », « un problème de spécificité » : c’est la cascade. Pour enquêter : clic droit sur l’élément, <b>Inspecter</b>. Dans l’onglet <i>Styles</i> des DevTools, les déclarations qui ont perdu apparaissent <s>barrées</s>. Les projets récents rangent aussi leurs styles en couches avec <code>@layer</code> (reset, composants, utilitaires…) : une couche déclarée plus tard l’emporte, quelle que soit la spécificité.' },
  ],
});

/* ---------- 4. Couleurs, unités, variables ---------- */
L.push({
  id: 'css-couleurs', title: 'Couleurs, unités et variables', minutes: 14,
  summary: 'Hex, rgb, hsl, transparence ; px, rem, %, vw ; et les variables CSS, cousines de tes design tokens.',
  blocks: [
    { t: 'p', html: 'Une couleur peut s’écrire de plusieurs façons. Les quatre dernières lignes de ce tableau désignent le même orange (celui de ce site), à un chouïa près pour hsl :' },
    { t: 'table', head: ['Écriture', 'Exemple', 'À retenir'], rows: [
      ['Nom', '<code>tomato</code>', 'Environ 150 noms anglais (<code>red</code>, <code>teal</code>, <code>rebeccapurple</code>…). Pratique pour tester, rare dans un vrai projet.'],
      ['Hexadécimal', '<code>#ff7a45</code>', 'Le plus courant, celui de Figma : rouge, vert, bleu en paires de <code>00</code> à <code>ff</code>. Raccourci : <code>#f80</code> = <code>#ff8800</code>.'],
      ['rgb()', '<code>rgb(255 122 69)</code>', 'Les mêmes trois canaux, de 0 à 255. L’écriture avec virgules <code>rgb(255, 122, 69)</code> marche toujours.'],
      ['hsl()', '<code>hsl(17 100% 64%)</code>', 'Teinte (0 à 360° sur le cercle chromatique), saturation, luminosité. Idéal pour créer des nuances : on ne change que le dernier chiffre.'],
      ['Transparence', '<code>rgb(255 122 69 / 50%)</code>', 'Un 4e canal, l’alpha : 0 = invisible, 1 (ou 100 %) = opaque. Existe aussi en <code>#ff7a4580</code> et dans l’ancienne écriture <code>rgba(255, 122, 69, 0.5)</code>.'],
    ] },
    { t: 'demo', html: `<div class="nuancier">
  <div class="n1">hsl(17 100% 85%)</div>
  <div class="n2">hsl(17 100% 64%)</div>
  <div class="n3">hsl(17 100% 40%)</div>
  <div class="n4">hsl(200 100% 64%)</div>
</div>`, css: `.nuancier div {
  padding: 12px;
  margin-bottom: 6px;
  border-radius: 10px;
  font: bold 14px monospace;
}
.n1 { background: hsl(17 100% 85%); }
.n2 { background: hsl(17 100% 64%); }
.n3 { background: hsl(17 100% 40%); color: white; }
.n4 { background: hsl(200 100% 64%); }`, caption: 'Change seulement le dernier pourcentage (la luminosité) : tu obtiens une gamme de nuances cohérente. Change le premier nombre (la teinte) pour faire le tour du cercle.', height: 200 },
    { t: 'tip', html: '<code>opacity: 0.5</code> rend transparent <b>tout l’élément</b>, texte et enfants compris. Pour un fond semi-transparent avec un texte bien net, mets la transparence dans la couleur du fond : <code>background: rgb(0 0 0 / 50%)</code>. Tu croiseras aussi <code>oklch()</code>, une écriture récente dont la luminosité correspond mieux à ce que perçoit l’œil : de plus en plus de design systems l’adoptent.' },
    { t: 'h', text: 'Les variables CSS, cousines de tes design tokens' },
    { t: 'p', html: 'Répéter <code>#ff7a45</code> cinquante fois, c’est cinquante endroits à modifier le jour où la marque change d’orange. Les [[variable CSS|variables CSS]] (en anglais <i>custom properties</i>) règlent ça : on déclare la valeur une fois, on la réutilise partout avec <code>var()</code>.' },
    { t: 'code', lang: 'css', code: `:root {
  --couleur-marque: #ff7a45;
  --couleur-texte: #2a1a33;
  --rayon: 12px;
}

.bouton {
  background: var(--couleur-marque);
  color: var(--couleur-texte);
  border-radius: var(--rayon);
}

/* Une valeur de secours si la variable n'existe pas */
.badge {
  color: var(--couleur-alerte, crimson);
}` },
    { t: 'p', html: 'Le nom commence par deux tirets. <code>:root</code> désigne la racine de la page (l’élément <code>html</code>) : les variables déclarées là sont disponibles partout, car elles s’héritent. Pour un thème sombre, il suffit de redéfinir les mêmes variables avec d’autres valeurs.' },
    { t: 'ux', title: 'Tokens Figma = variables CSS', html: 'Les <b>Variables</b> de Figma (et les design tokens en général) se traduisent directement en variables CSS : <code>color/brand/primary</code> devient <code>--color-brand-primary</code>, et des outils savent même les exporter automatiquement. Nommer tes tokens par leur <b>rôle</b> (<i>primary</i>, <i>surface</i>, <i>danger</i>) plutôt que par leur apparence (<i>orange-clair</i>) facilite les thèmes et le mode sombre, côté design comme côté code.' },
    { t: 'ex', id: 'ex1', kind: 'web', title: 'Tes premiers tokens',
      task: 'Cette carte répète les mêmes couleurs en dur. Transforme-les en tokens :<ul><li>dans <code>:root</code>, déclare <code>--marque</code> (valeur <code>#ff7a45</code>) et <code>--encre</code> (valeur <code>#2a1a33</code>) ;</li><li>remplace <b>chaque</b> couleur écrite en dur dans <code>h2</code> et <code>.bouton</code> par <code>var(--marque)</code> ou <code>var(--encre)</code>.</li></ul>',
      html: `<div class="carte">
  <h2>Parrainer Yuna</h2>
  <p>Ses croquettes pour un mois : 15 €.</p>
  <button class="bouton">Je parraine</button>
</div>`,
      css: `:root {
  /* Déclare tes variables ici */

}

h2 {
  color: #2a1a33;
}

.bouton {
  background: #ff7a45;
  color: #2a1a33;
  border: 2px solid #2a1a33;
  padding: 10px 18px;
  border-radius: 99px;
}`, edit: ['css'],
      checks: [
        { label: 'Les variables --marque et --encre sont déclarées dans :root', test: u => u.css(u.root, '--marque').toLowerCase() === '#ff7a45' && u.css(u.root, '--encre').toLowerCase() === '#2a1a33' },
        { label: 'Plus aucune couleur hexadécimale en dehors de :root', test: u => { const rest = String(u.src.css).replace(/:root\s*\{[^}]*\}/, ''); return !/#[0-9a-f]{3,8}\b/i.test(rest) && /var\(\s*--marque\s*\)/.test(rest) && /var\(\s*--encre\s*\)/.test(rest); } },
        { label: 'Le bouton est toujours orange avec un texte et un contour foncés', test: u => { const b = u.$('.bouton'); return u.isColor(b, 'background-color', '#ff7a45') && u.isColor(b, 'color', '#2a1a33') && u.isColor(b, 'border-top-color', '#2a1a33'); } },
        { label: 'Le titre est toujours #2a1a33', test: u => u.isColor(u.$('h2'), 'color', '#2a1a33') },
      ],
      hint: 'Dans <code>:root</code> : <code>--marque: #ff7a45;</code>. Ensuite, partout ailleurs : <code>color: var(--encre);</code>. N’oublie pas la couleur de la bordure !',
      solution: { css: `:root {
  --marque: #ff7a45;
  --encre: #2a1a33;
}

h2 {
  color: var(--encre);
}

.bouton {
  background: var(--marque);
  color: var(--encre);
  border: 2px solid var(--encre);
  padding: 10px 18px;
  border-radius: 99px;
}` } },
    { t: 'ex', id: 'ex2', kind: 'web', title: 'Un bandeau semi-transparent',
      task: 'Le bandeau cache la photo et son texte est invisible. Corrige :<ul><li>son fond reste la couleur <code>#2a1a33</code> (soit <code>rgb(42 26 51)</code>) mais devient <b>semi-transparent</b>, avec une opacité entre 50 % et 85 % ;</li><li>le texte passe en <code>white</code> ;</li><li>sans utiliser la propriété <code>opacity</code> (sinon le texte deviendrait transparent lui aussi).</li></ul>',
      html: `<div class="affiche">
  <p class="bandeau">Yuna cherche une famille</p>
</div>`,
      css: `.affiche {
  height: 220px;
  background: url(yuna.png) center / cover;
  border-radius: 16px;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
}

.bandeau {
  margin: 0;
  width: 100%;
  padding: 12px;
  font: bold 18px sans-serif;
  background: #2a1a33;
  color: #2a1a33;
}`, edit: ['css'], previewHeight: 240,
      checks: [
        { label: 'Le fond du bandeau est #2a1a33 semi-transparent (50 à 85 %)', test: u => { const c = rgbaOf(u.css(u.$('.bandeau'), 'background-color')); return !!c && near(c[0], 42, 2) && near(c[1], 26, 2) && near(c[2], 51, 2) && c[3] >= 0.5 && c[3] <= 0.85; } },
        { label: 'Le texte est blanc', test: u => u.isColor(u.$('.bandeau'), 'color', 'white') },
        { label: 'Pas de propriété opacity', test: u => !u.has(/(^|[\s;{])opacity\s*:/) && u.css(u.$('.bandeau'), 'opacity') === '1' },
      ],
      hint: 'Ajoute un alpha à la couleur : <code>rgb(42 26 51 / 70%)</code>, ou en hexadécimal avec deux chiffres de plus.',
      solution: { css: `.affiche {
  height: 220px;
  background: url(yuna.png) center / cover;
  border-radius: 16px;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
}

.bandeau {
  margin: 0;
  width: 100%;
  padding: 12px;
  font: bold 18px sans-serif;
  background: rgb(42 26 51 / 70%);
  color: white;
}` } },
    { t: 'h', text: 'Le contraste, ce n’est pas une option' },
    { t: 'p', html: 'Une couleur jolie n’est pas forcément lisible. Les règles d’accessibilité (WCAG) demandent un rapport de [[contraste]] d’au moins <b>4,5:1</b> pour le texte courant, et <b>3:1</b> pour le gros texte (à partir de 24 px, ou 18,66 px en gras) comme pour les éléments d’interface (bordure d’un champ, icône). Teste quelques paires :' },
    { t: 'widget', name: 'css-contrast' },
    { t: 'quiz', q: 'Ton bouton orange <code>#ff7a45</code> a un texte blanc. Le contraste est d’environ 2,6:1. Que proposes-tu ?', choices: ['Rien, c’est la couleur de la marque', 'Un texte foncé (prune) sur le même orange', 'Agrandir un peu le texte, ça suffit toujours', 'Ajouter une ombre portée au bouton'], answer: 1, explain: 'Le prune sur orange atteint environ 6,3:1 : la marque est préservée et le texte devient lisible. Même en gros texte, 2,6 reste sous le minimum de 3:1. Autre piste : foncer l’orange du fond.' },
    { t: 'h', text: 'Les unités de longueur' },
    { t: 'table', head: ['Unité', 'Relative à…', 'Usage typique'], rows: [
      ['<code>px</code>', 'rien : valeur fixe', 'bordures, ombres, petits détails'],
      ['<code>%</code>', 'au parent (pour <code>width</code> : la largeur du parent)', 'largeurs fluides'],
      ['<code>em</code>', 'à la taille de texte de l’élément (pour <code>font-size</code> : celle du parent)', 'espacements qui suivent le texte (padding d’un bouton)'],
      ['<code>rem</code>', 'à la taille de texte de la racine <code>html</code> (16 px par défaut)', '<b>tailles de texte</b>, espacements globaux'],
      ['<code>vw</code> / <code>vh</code>', 'à 1 % de la largeur / hauteur de la fenêtre', 'sections plein écran, très grands titres'],
      ['<code>dvh</code>', 'à 1 % de la hauteur visible, qui suit la barre d’adresse mobile quand elle apparaît ou disparaît', 'écrans « plein écran » sur mobile'],
      ['<code>ch</code>', 'à la largeur du caractère « 0 »', 'largeur de lecture : <code>max-width: 65ch</code>'],
    ] },
    { t: 'demo', html: `<div class="boite">
  Texte à 1.5em
  <div class="boite">
    1.5em du parent…
    <div class="boite">Et encore !</div>
  </div>
</div>
<p class="stable">Moi, je suis à 1.5rem quoi qu'il arrive.</p>`, css: `.boite {
  font-size: 1.5em;
  border-left: 4px solid #ff7a45;
  padding-left: 0.5em;
}

.stable {
  font-size: 1.5rem;
}`, caption: 'Les em se multiplient en s’imbriquant : 16 × 1,5 × 1,5 × 1,5 = 54 px ! Les rem, eux, partent toujours de la racine.', height: 220 },
    { t: 'tip', html: 'Pourquoi des <code>rem</code> pour le texte ? Si une personne malvoyante augmente la taille de police par défaut dans les réglages de son navigateur, tout ce qui est en rem grandit avec. Un texte en px, lui, ignore ce réglage (le zoom de la page, lui, fonctionne dans les deux cas).' },
    { t: 'ex', id: 'ex3', kind: 'web', title: 'Des unités relatives',
      task: 'Remplace les pixels par des unités relatives :<ul><li><code>.colonne</code> : <code>50%</code> de la largeur de son parent ;</li><li><code>h1</code> : <code>2rem</code> (32 px) et <code>p</code> : <code>1.125rem</code> (18 px) ;</li><li><code>.bouton</code> : texte à <code>1.25rem</code> et padding <code>0.5em 1em</code> (le padding suit ainsi la taille du texte du bouton).</li></ul>',
      html: `<div class="colonne">
  <h1>Adopter un chat</h1>
  <p>Avant de craquer, lis bien nos conseils.</p>
  <button class="bouton">Lire les conseils</button>
</div>`,
      css: `.colonne {
  width: 300px;
  border: 2px dashed #ff7a45;
}
h1 {
  font-size: 30px;
}
p {
  font-size: 17px;
}
.bouton {
  font-size: 16px;
  padding: 8px 16px;
}`, edit: ['css'],
      checks: [
        { label: '.colonne fait la moitié de la largeur disponible (50%)', test: u => u.has(/width\s*:\s*50%/) && Math.abs(u.rect(u.$('.colonne')).width - u.rect(u.root).width / 2) <= 6 },
        { label: 'Le titre fait 2rem et le paragraphe 1.125rem', test: u => u.px(u.$('h1'), 'font-size') === 32 && u.px(u.$('p'), 'font-size') === 18 && u.has(/font-size\s*:\s*2rem/) && u.has(/font-size\s*:\s*1\.125rem/) },
        { label: 'Le bouton : texte en 1.25rem, padding 0.5em 1em', test: u => { const b = u.$('.bouton'); return u.px(b, 'font-size') === 20 && u.px(b, 'padding-top') === 10 && u.px(b, 'padding-left') === 20 && u.has(/padding\s*:\s*0?\.5em\s+1em/); } },
      ],
      hint: 'En em, le padding se calcule à partir de la taille du texte du bouton lui-même : 0.5 × 20 px = 10 px.',
      solution: { css: `.colonne {
  width: 50%;
  border: 2px dashed #ff7a45;
}
h1 {
  font-size: 2rem;
}
p {
  font-size: 1.125rem;
}
.bouton {
  font-size: 1.25rem;
  padding: 0.5em 1em;
}` } },
  ],
});

/* ---------- 5. Typographie ---------- */
L.push({
  id: 'css-typo', title: 'Texte et typographie', minutes: 11,
  summary: 'Polices, tailles, graisses, interlignage : rendre le texte agréable à lire.',
  blocks: [
    { t: 'p', html: 'Le web, c’est d’abord du texte. Tu connais déjà toutes ces notions en design : il ne te manque que le nom des propriétés. Joue avec cette fiche :' },
    { t: 'demo', html: `<article class="fiche">
  <p class="surtitre">À l'adoption</p>
  <h1>Yuna</h1>
  <p>Chatte écaille de tortue, trois ans, câline et très bavarde. Elle adore les cartons, les rayons de soleil et les leçons de CSS.</p>
  <a href="#">Rencontrer Yuna</a>
</article>`, css: `.fiche {
  font-family: "Nunito", system-ui, sans-serif;
  color: #2a1a33;
  max-width: 32em;
}
.surtitre {
  font-size: 0.8rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: #d9531f;
  margin: 0;
}
h1 {
  font-family: "Fredoka", sans-serif;
  font-size: 2.5rem;
  font-weight: 600;
  line-height: 1.1;
  margin: 0 0 8px;
}
p {
  font-size: 1.05rem;
  line-height: 1.6;
}
a {
  color: #d9531f;
  font-weight: 700;
  text-decoration-thickness: 2px;
  text-underline-offset: 4px;
}`, caption: 'Change l’interlignage, la graisse, l’espacement des lettres… L’aperçu suit.', height: 280 },
    { t: 'table', head: ['Propriété', 'Exemple', 'Effet'], rows: [
      ['<code>font-family</code>', '<code>"Nunito", system-ui, sans-serif</code>', 'La police, suivie de <b>polices de secours</b> (une « pile ») si la première manque. Termine toujours par une famille générique : <code>serif</code>, <code>sans-serif</code>, <code>monospace</code>. Guillemets si le nom contient des espaces.'],
      ['<code>font-size</code>', '<code>1.125rem</code>', 'La taille (16 px par défaut).'],
      ['<code>font-weight</code>', '<code>400</code>, <code>700</code>', 'La graisse, de 100 à 900 : <code>normal</code> = 400, <code>bold</code> = 700. Seules les graisses réellement chargées s’affichent correctement.'],
      ['<code>font-style</code>', '<code>italic</code>', 'L’italique.'],
      ['<code>line-height</code>', '<code>1.5</code>', 'L’interlignage. <b>Sans unité</b>, c’est un multiplicateur de la taille du texte (recommandé).'],
      ['<code>text-align</code>', '<code>left</code>, <code>center</code>, <code>right</code>', 'L’alignement du texte dans sa boîte.'],
      ['<code>letter-spacing</code>', '<code>0.05em</code>', 'L’approche : l’espace entre les lettres.'],
      ['<code>text-transform</code>', '<code>uppercase</code>', 'Majuscules à l’affichage, sans toucher au texte du HTML.'],
      ['<code>text-decoration</code>', '<code>underline</code>, <code>none</code>, <code>line-through</code>', 'Souligné, rien, barré. <code>none</code> retire le soulignement des liens.'],
      ['<code>color</code>', '<code>#2a1a33</code>', 'La couleur du texte (et non « font-color » !).'],
    ] },
    { t: 'quiz', q: 'Quel <code>line-height</code> est le plus recommandé pour un paragraphe ?', choices: ['<code>line-height: 16px;</code>', '<code>line-height: 1.5;</code>', '<code>line-height: 150px;</code>'], answer: 1, explain: 'Sans unité, la valeur multiplie la taille du texte : 1,5 fois, et ça s’adapte tout seul si la taille change. Pour du texte courant, on vise entre 1,4 et 1,7.' },
    { t: 'h', text: 'Charger une police' },
    { t: 'p', html: 'Une police ne s’affiche que si l’appareil du visiteur l’a déjà, ou si la page la télécharge. Deux méthodes :' },
    { t: 'tabs', items: [
      { label: 'Google Fonts', lang: 'html', code: `<!-- dans le <head> -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;800&display=swap">`, note: 'Puis, dans le CSS : <code>font-family: "Nunito", system-ui, sans-serif;</code>. Le lien est généré par le site de Google Fonts quand tu choisis les graisses.' },
      { label: 'Police hébergée soi-même', lang: 'css', code: `@font-face {
  font-family: "Nunito";
  src: url("polices/nunito.woff2") format("woff2");
  font-weight: 400 800;
  font-display: swap;
}

body {
  font-family: "Nunito", system-ui, sans-serif;
}`, note: 'Le fichier <code>.woff2</code> est sur ton propre serveur. <code>font-display: swap</code> affiche d’abord la police de secours, puis la vraie dès qu’elle est chargée.' },
    ] },
    { t: 'dev', html: 'Beaucoup d’équipes européennes <b>hébergent elles-mêmes</b> leurs polices plutôt que d’appeler Google : chaque appel transmet l’adresse IP du visiteur à un tiers, ce qui pose question avec le RGPD. Autres mots à connaître : une <b>police variable</b> (un seul fichier qui contient toutes les graisses), le <b>FOUT</b> (<i>flash of unstyled text</i> : le texte s’affiche dans la police de secours, puis « saute » quand la vraie arrive).' },
    { t: 'ux', html: 'Les réglages typo de Figma se traduisent presque mot pour mot : <i>Line height 150 %</i> → <code>line-height: 1.5</code> ; <i>Letter spacing 2 %</i> → <code>letter-spacing: 0.02em</code> ; <i>Bold</i> → <code>font-weight: 700</code>. Tes <b>styles de texte</b> (Titre 1, Corps, Légende…) deviennent des classes ou des variables chez le dev : moins il y en a, plus le code reste simple. Et pense en rem : 16 px = 1rem.' },
    { t: 'ex', id: 'ex1', kind: 'web', title: 'Une fiche lisible',
      task: '<ul><li>Toute la fiche utilise la pile de polices <code>"Nunito", system-ui, sans-serif</code> : une seule déclaration, sur <code>.fiche</code> (l’héritage fera le reste) ;</li><li>le titre : graisse <code>800</code> et taille <code>2.5rem</code> ;</li><li>le paragraphe : taille <code>1.125rem</code> et interlignage <b>sans unité</b> de <code>1.6</code>.</li></ul>',
      html: `<article class="fiche">
  <h1>Plume</h1>
  <p>Chat blanc à poils longs, cinq ans, timide au début puis très collant. Il aime dormir sur les claviers et regarder la pluie tomber derrière la fenêtre.</p>
</article>`,
      css: `.fiche {

}

h1 {

}

p {

}`, edit: ['css'],
      checks: [
        { label: 'La fiche utilise Nunito, avec des polices de secours', test: u => { const f = u.css(u.$('p'), 'font-family'); return /nunito/i.test(u.css(u.$('.fiche'), 'font-family')) && /nunito/i.test(f) && /sans-serif/.test(f); } },
        { label: 'Le titre est en graisse 800 et en 2.5rem (40px)', test: u => u.px(u.$('h1'), 'font-weight') === 800 && u.px(u.$('h1'), 'font-size') === 40 },
        { label: 'Le texte du paragraphe fait 1.125rem (18px)', test: u => u.px(u.$('p'), 'font-size') === 18 },
        { label: 'Le paragraphe a un interlignage de 1.6, sans unité', test: u => u.has(/line-height\s*:\s*1\.6\s*[;}]/) && near(u.px(u.$('p'), 'line-height'), 1.6 * u.px(u.$('p'), 'font-size'), 0.6) },
      ],
      hint: 'Les noms de police avec majuscules ou espaces se mettent entre guillemets. Pour l’interlignage : <code>line-height: 1.6;</code>, sans px ni %.',
      solution: { css: `.fiche {
  font-family: "Nunito", system-ui, sans-serif;
}

h1 {
  font-weight: 800;
  font-size: 2.5rem;
}

p {
  font-size: 1.125rem;
  line-height: 1.6;
}` } },
    { t: 'ex', id: 'ex2', kind: 'web', title: 'Un lien qui ressemble à un bouton',
      task: '<ul><li>la légende est centrée (<code>text-align</code>) et en italique ;</li><li>le lien <code>.cta</code> n’est plus souligné, s’écrit en majuscules <b>sans modifier le HTML</b>, avec un espacement des lettres de <code>0.08em</code>.</li></ul>',
      html: `<div class="encart">
  <p class="legende">Plus que 3 jours pour l'adopter !</p>
  <a class="cta" href="#">Adopter Plume</a>
</div>`,
      css: `.encart {
  font-family: sans-serif;
  padding: 16px;
  background: #fff3ea;
}

.cta {
  display: inline-block;
  padding: 10px 20px;
  background: #2a1a33;
  color: white;
  border-radius: 99px;
}`, edit: ['css'],
      checks: [
        { label: 'La légende est centrée et en italique', test: u => u.css(u.$('.legende'), 'text-align') === 'center' && u.css(u.$('.legende'), 'font-style') === 'italic' },
        { label: 'Le lien n’est plus souligné', test: u => u.css(u.$('.cta'), 'text-decoration-line') === 'none' },
        { label: 'Le lien s’affiche en majuscules grâce au CSS', test: u => u.css(u.$('.cta'), 'text-transform') === 'uppercase' },
        { label: 'Les lettres du lien sont espacées (0.08em)', test: u => near(u.px(u.$('.cta'), 'letter-spacing'), 0.08 * u.px(u.$('.cta'), 'font-size'), 0.3) },
      ],
      hint: 'Les propriétés à utiliser : <code>text-align</code>, <code>font-style</code>, <code>text-decoration</code>, <code>text-transform</code>, <code>letter-spacing</code>.',
      solution: { css: `.encart {
  font-family: sans-serif;
  padding: 16px;
  background: #fff3ea;
}
.legende {
  text-align: center;
  font-style: italic;
}

.cta {
  display: inline-block;
  padding: 10px 20px;
  background: #2a1a33;
  color: white;
  border-radius: 99px;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}` } },
  ],
});

/* ---------- 6. Modèle de boîte ---------- */
L.push({
  id: 'css-boite', title: 'Le modèle de boîte', minutes: 14,
  summary: 'Contenu, padding, bordure, marge : chaque élément est une boîte, et tout l’espace se règle ici.',
  blocks: [
    { t: 'p', html: 'Ouvre les DevTools sur n’importe quel site et survole un élément : des rectangles colorés apparaissent. Pour le navigateur, <b>chaque élément est une boîte</b>, faite de quatre couches de l’intérieur vers l’extérieur. C’est le [[modèle de boîte]].' },
    { t: 'cards', items: [
      { title: 'Contenu', color: '#8cb6c0', html: 'Le texte, l’image. Sa taille : <code>width</code> et <code>height</code>.' },
      { title: 'Padding', color: '#c3d08b', html: 'L’espace <b>intérieur</b>, entre le contenu et la bordure. Il prend la couleur de fond.' },
      { title: 'Bordure', color: '#fddd9b', html: 'Le contour : <code>border</code>.' },
      { title: 'Marge', color: '#f9cc9d', html: 'L’espace <b>extérieur</b>, qui repousse les voisins. Toujours transparente.' },
    ] },
    { t: 'p', html: 'Joue avec les curseurs : la boîte se redessine avec les couleurs des DevTools, et le CSS correspondant s’écrit en dessous. Compare surtout les deux valeurs de <code>box-sizing</code>.' },
    { t: 'widget', name: 'css-box' },
    { t: 'h', text: 'Écrire les espacements' },
    { t: 'code', lang: 'css', code: `.carte {
  padding: 16px;                /* les 4 côtés */
  padding: 8px 16px;            /* haut-bas | gauche-droite */
  padding: 8px 16px 24px 16px;  /* haut | droite | bas | gauche */
  padding-top: 8px;             /* un seul côté */

  border: 3px solid #2a1a33;    /* épaisseur | style | couleur */
  border-radius: 16px;          /* coins arrondis (50% = cercle) */
  box-shadow: 0 4px 12px rgb(0 0 0 / 15%); /* x | y | flou | couleur */

  max-width: 400px;
  margin: 0 auto;               /* centre une boîte qui a une largeur */
}` },
    { t: 'tip', html: 'Pour l’ordre à quatre valeurs, tourne dans le sens des aiguilles d’une montre en partant de midi : <b>haut, droite, bas, gauche</b>. Les anglophones retiennent « TRouBLe » (<i>Top, Right, Bottom, Left</i>).' },
    { t: 'h', text: 'box-sizing: border-box, le réglage que tout le monde met' },
    { t: 'p', html: 'Par défaut (<code>content-box</code>), <code>width</code> ne compte que le contenu : une boîte de <code>width: 200px</code> avec 20 px de padding et 5 px de bordure fait en réalité <b>250 px</b> de large. Contre-intuitif ! Avec <code>border-box</code>, <code>width</code> inclut padding et bordure : 200 px, c’est 200 px. C’est pourquoi presque toutes les feuilles de style commencent par :' },
    { t: 'code', lang: 'css', code: `*,
*::before,
*::after {
  box-sizing: border-box;
}` },
    { t: 'quiz', q: 'Une boîte a <code>width: 300px; padding: 10px; border: 2px solid;</code> et <code>box-sizing: content-box</code>. Quelle largeur fait-elle à l’écran, bordure comprise ?', choices: ['300 px', '312 px', '324 px', '320 px'], answer: 2, explain: '300 (contenu) + 2 × 10 (padding) + 2 × 2 (bordure) = 324 px. Avec <code>border-box</code>, ce serait 300 px tout rond.' },
    { t: 'warn', title: 'La fusion des marges', html: 'Deux marges <b>verticales</b> qui se touchent ne s’additionnent pas : elles fusionnent, et seule la plus grande compte (<code>margin-bottom: 20px</code> au-dessus de <code>margin-top: 30px</code> donne 30 px d’écart, pas 50). Ça n’arrive pas entre les enfants d’un conteneur flex ou grid : une raison de plus d’utiliser <code>gap</code>.' },
    { t: 'ux', html: 'Figma n’a pas de marge : l’espace entre les éléments d’un auto layout, c’est le <i>gap</i> (« Spacing between items »), et le CSS a exactement la même propriété <code>gap</code> en Flexbox et Grid. Le padding d’auto layout = <code>padding</code>. Un contour Figma en <i>Inside</i> ne change pas la taille du cadre, comme une bordure en <code>border-box</code>. Penser « boîtes imbriquées avec padding et gap » rend ta maquette directement traduisible.' },
    { t: 'ex', id: 'ex1', kind: 'web', title: 'Des cartes qui respirent',
      task: 'Fais respirer les cartes :<ul><li>un espace intérieur de <code>16px</code> sur les quatre côtés ;</li><li>une bordure de <code>3px</code>, pleine (<code>solid</code>), couleur <code>#2a1a33</code> ;</li><li>des coins arrondis de <code>16px</code> ;</li><li><code>24px</code> d’espace <b>sous</b> chaque carte ;</li><li>une ombre portée (celle que tu veux).</li></ul>',
      html: `<div class="carte">
  <h2>Nougat</h2>
  <p>Chat crème, 2 ans, adore les pelotes.</p>
</div>
<div class="carte">
  <h2>Paprika</h2>
  <p>Chatte rousse, 4 ans, reine du canapé.</p>
</div>`,
      css: `.carte {
  background: #fff3ea;
  font-family: sans-serif;
}

.carte h2,
.carte p {
  margin: 0;
}`, edit: ['css'],
      checks: [
        { label: '16px de padding sur les 4 côtés', test: u => ['top', 'right', 'bottom', 'left'].every(s => u.px(u.$('.carte'), 'padding-' + s) === 16) },
        { label: 'Une bordure de 3px, solid, #2a1a33', test: u => { const c = u.$('.carte'); return ['top', 'left'].every(s => u.px(c, `border-${s}-width`) === 3 && u.css(c, `border-${s}-style`) === 'solid' && u.isColor(c, `border-${s}-color`, '#2a1a33')); } },
        { label: 'Des coins arrondis de 16px', test: u => u.css(u.$('.carte'), 'border-top-left-radius') === '16px' },
        { label: 'Les cartes sont espacées de 24px', test: u => { const c = u.$$('.carte'); return near(u.rect(c[1]).top - u.rect(c[0]).bottom, 24, 1); } },
        { label: 'Une ombre portée', test: u => u.css(u.$('.carte'), 'box-shadow') !== 'none' },
      ],
      hint: 'Les propriétés : <code>padding</code>, <code>border</code> (en raccourci : épaisseur, style, couleur), <code>border-radius</code>, <code>margin-bottom</code>, <code>box-shadow</code>.',
      solution: { css: `.carte {
  background: #fff3ea;
  font-family: sans-serif;
  padding: 16px;
  border: 3px solid #2a1a33;
  border-radius: 16px;
  margin-bottom: 24px;
  box-shadow: 0 4px 0 #2a1a33;
}

.carte h2,
.carte p {
  margin: 0;
}` } },
    { t: 'ex', id: 'ex2', kind: 'web', title: '300 px, c’est 300 px',
      task: 'La maquette dit : « bannière de 300 px de large ». Pourtant, elle en mesure 348. Ajoute <b>une seule déclaration</b> pour que sa largeur totale (bordure comprise) fasse 300 px, sans toucher à <code>width</code>, <code>padding</code> ni <code>border</code>.',
      html: `<div class="banniere">Journée adoption : samedi de 10 h à 18 h</div>`,
      css: `.banniere {
  width: 300px;
  padding: 20px;
  border: 4px solid #ff7a45;
  font-family: sans-serif;
}`, edit: ['css'],
      checks: [
        { label: 'La bannière mesure 300px de large au total', test: u => near(u.rect(u.$('.banniere')).width, 300, 0.5) },
        { label: 'width, padding et bordure sont inchangés', test: u => u.has(/width\s*:\s*300px/) && u.px(u.$('.banniere'), 'padding-left') === 20 && u.px(u.$('.banniere'), 'border-left-width') === 4 },
      ],
      hint: 'C’est la propriété <code>box-sizing</code>, avec la valeur qui inclut la bordure.',
      solution: { css: `.banniere {
  box-sizing: border-box;
  width: 300px;
  padding: 20px;
  border: 4px solid #ff7a45;
  font-family: sans-serif;
}` } },
    { t: 'ex', id: 'ex3', kind: 'web', title: 'Un avatar rond et centré',
      task: '<ul><li>la photo devient un cercle (<code>border-radius</code>) avec une bordure de <code>4px</code> ;</li><li>la carte <code>.profil</code> est centrée horizontalement dans l’aperçu, grâce aux marges automatiques ;</li><li>la carte a des coins arrondis et une ombre.</li></ul>',
      html: `<div class="profil">
  <img src="ulysse.jpg" alt="Ulysse">
  <p>Ulysse, 1 an</p>
</div>`,
      css: `.profil {
  width: 200px;
  padding: 16px;
  background: #dcf7ee;
  text-align: center;
  font-family: sans-serif;
}

.profil img {
  width: 120px;
  height: 120px;
}`, edit: ['css'],
      checks: [
        { label: 'La photo est ronde', test: u => { const r = u.css(u.$('img'), 'border-top-left-radius'); return r.endsWith('%') ? parseFloat(r) >= 50 : parseFloat(r) >= 60; } },
        { label: 'La photo a une bordure de 4px', test: u => u.px(u.$('img'), 'border-top-width') === 4 && u.css(u.$('img'), 'border-top-style') !== 'none' },
        { label: 'La carte est centrée horizontalement', test: u => { const p = u.rect(u.$('.profil')), r = u.rect(u.root); const g1 = p.left - r.left, g2 = r.right - p.right; return g1 > 4 && near(g1, g2, 2); } },
        { label: 'La carte a des coins arrondis et une ombre', test: u => u.px(u.$('.profil'), 'border-top-left-radius') > 0 && u.css(u.$('.profil'), 'box-shadow') !== 'none' },
      ],
      hint: '<code>border-radius: 50%</code> transforme un carré en cercle. <code>margin: 0 auto</code> centre une boîte qui a une largeur.',
      solution: { css: `.profil {
  width: 200px;
  padding: 16px;
  background: #dcf7ee;
  text-align: center;
  font-family: sans-serif;
  margin: 0 auto;
  border-radius: 20px;
  box-shadow: 0 6px 16px rgb(0 0 0 / 15%);
}

.profil img {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  border: 4px solid #2a1a33;
}` } },
    { t: 'dev', html: '« Ajoute un peu de padding », « les marges fusionnent » (<i>margin collapse</i>), « ça déborde » (<i>overflow</i>) : des phrases de tous les jours. Dans les DevTools, l’onglet <i>Computed</i> (Calculé) affiche le schéma de la boîte avec ses vraies valeurs, exactement comme le widget plus haut.' },
  ],
});

/* ---------- 7. display & flux ---------- */
L.push({
  id: 'css-display', title: 'display, le flux et le débordement', minutes: 11,
  summary: 'Block, inline, inline-block, none : comment les boîtes se rangent toutes seules sur la page.',
  blocks: [
    { t: 'p', html: 'Sans mise en page particulière, le navigateur range les boîtes selon le [[flux normal]] : comme le texte d’un livre, de haut en bas et de gauche à droite. La propriété <code>display</code> décide comment chaque boîte participe à ce flux.' },
    { t: 'demo', html: `<div class="bloc">div (block)</div>
<p class="bloc">p (block)</p>
<p>Du texte avec <span class="ligne">un span</span> et <a href="#" class="ligne">un lien</a> (inline) au milieu.</p>
<p>Et des <span class="ib">inline-block</span> <span class="ib">qui ont</span> <span class="ib">une taille</span>.</p>`, css: `.bloc {
  background: #e1f1ff;
  border: 2px solid #2a7fc4;
  margin: 6px 0;
}
.ligne {
  background: #ffe6d9;
  border: 2px solid #ff7a45;
  width: 300px; /* ignoré : c'est inline ! */
}
.ib {
  display: inline-block;
  width: 90px;
  padding: 6px;
  background: #dcf7ee;
  border: 2px solid #0f9f7c;
  text-align: center;
}`, caption: 'Essaie <code>display: inline</code> sur <code>.bloc</code>, ou <code>display: block</code> sur <code>.ligne</code>.', height: 230 },
    { t: 'table', head: ['display', 'Se place…', 'width / height', 'Par défaut sur…'], rows: [
      ['<code>block</code>', 'sur sa propre ligne, et prend toute la largeur', 'respectés', '<code>div</code>, <code>p</code>, <code>h1</code>…<code>h6</code>, <code>section</code>, <code>ul</code>, <code>li</code>'],
      ['<code>inline</code>', 'dans le texte, à la suite', 'ignorés ; le padding vertical déborde sans repousser les lignes, la marge verticale est ignorée', '<code>span</code>, <code>a</code>, <code>strong</code>, <code>em</code>'],
      ['<code>inline-block</code>', 'dans le texte, à la suite', 'respectés', '<code>button</code>, <code>input</code>, <code>select</code>'],
      ['<code>none</code>', 'nulle part : l’élément disparaît', '—', '<code>head</code>, <code>script</code>'],
      ['<code>flex</code> / <code>grid</code>', 'comme un bloc, et organise ses enfants', 'respectés', 'voir les leçons Flexbox et Grid'],
    ] },
    { t: 'ex', id: 'ex1', kind: 'web', title: 'Des étiquettes qui ont du corps',
      task: 'Les étiquettes sont des <code>span</code>, donc <i>inline</i> : leur padding vertical déborde sur les lignes voisines sans les repousser, leur marge verticale est ignorée, et une largeur le serait aussi. Passe-les en <code>inline-block</code>, donne-leur une largeur minimale de <code>80px</code> (<code>min-width</code>) et centre leur texte.',
      html: `<p>Caractère :
  <span class="tag">câlin</span>
  <span class="tag">joueur</span>
  <span class="tag">bavard</span>
</p>
<p>Ce texte doit rester à bonne distance des étiquettes.</p>`,
      css: `.tag {
  background: #ffe6d9;
  border: 2px solid #ff7a45;
  border-radius: 99px;
  padding: 6px 12px;
  margin: 10px 2px;
  font-family: sans-serif;
}`, edit: ['css'],
      checks: [
        { label: 'Les étiquettes sont en inline-block', test: u => u.$$('.tag').every(t => u.css(t, 'display') === 'inline-block') },
        { label: 'Chaque étiquette fait au moins 80px de large', test: u => u.$$('.tag').every(t => u.rect(t).width >= 79.5) },
        { label: 'Le texte des étiquettes est centré', test: u => u.$$('.tag').every(t => u.css(t, 'text-align') === 'center') },
      ],
      hint: 'Trois déclarations à ajouter dans <code>.tag</code> : <code>display</code>, <code>min-width</code>, <code>text-align</code>.',
      solution: { css: `.tag {
  display: inline-block;
  min-width: 80px;
  text-align: center;
  background: #ffe6d9;
  border: 2px solid #ff7a45;
  border-radius: 99px;
  padding: 6px 12px;
  margin: 10px 2px;
  font-family: sans-serif;
}` } },
    { t: 'h', text: 'Cacher un élément : trois façons, trois effets' },
    { t: 'table', head: ['Code', 'Visible ?', 'Garde sa place ?', 'Cliquable, lu par un lecteur d’écran ?'], rows: [
      ['<code>display: none</code>', 'Non', 'Non', 'Non'],
      ['<code>visibility: hidden</code>', 'Non', 'Oui', 'Non'],
      ['<code>opacity: 0</code>', 'Non', 'Oui', '<b>Oui</b> (attention, piège !)'],
    ] },
    { t: 'ex', id: 'ex2', kind: 'web', title: 'Cacher, mais pas pareil',
      task: '<ul><li>Grisette a été adoptée : retire-la complètement de la liste, elle ne doit plus prendre de place ;</li><li>Plume est réservé : rends-le invisible, mais <b>garde sa place</b> (une ligne vide), pour qu’on voie qu’il manque quelqu’un.</li></ul>',
      html: `<ul class="chats">
  <li>Yuna</li>
  <li class="adopte">Grisette (adoptée !)</li>
  <li class="reserve">Plume (réservé)</li>
  <li>Nougat</li>
</ul>`,
      css: `.chats li {
  padding: 8px;
  border-bottom: 2px solid #f1e0d4;
  font-family: sans-serif;
}
`, edit: ['css'],
      checks: [
        { label: 'Grisette ne prend plus de place', test: u => u.css(u.$('.adopte'), 'display') === 'none' },
        { label: 'Plume est invisible', test: u => u.css(u.$('.reserve'), 'visibility') === 'hidden' },
        { label: 'Plume garde sa place', test: u => u.css(u.$('.reserve'), 'display') !== 'none' && u.rect(u.$('.reserve')).height > 10 },
        { label: 'Yuna et Nougat sont toujours visibles', test: u => { const li = u.$$('li'); return [0, 3].every(i => u.css(li[i], 'display') !== 'none' && u.css(li[i], 'visibility') === 'visible' && u.css(li[i], 'opacity') === '1'); } },
      ],
      hint: 'L’un disparaît du flux (<code>display</code>), l’autre devient juste invisible (<code>visibility</code>).',
      solution: { css: `.chats li {
  padding: 8px;
  border-bottom: 2px solid #f1e0d4;
  font-family: sans-serif;
}
.adopte {
  display: none;
}
.reserve {
  visibility: hidden;
}` } },
    { t: 'dev', html: 'Pour cacher un texte à l’écran tout en le gardant pour les lecteurs d’écran (le libellé d’un bouton icône, par exemple), les devs utilisent une classe utilitaire souvent nommée <code>.sr-only</code> ou <code>.visually-hidden</code>. Si tu dessines un bouton icône sans texte, demande : « on lui met un libellé visually-hidden ? »' },
    { t: 'h', text: 'Quand ça déborde : overflow' },
    { t: 'p', html: 'Si le contenu est plus grand que sa boîte (hauteur fixée, mot trop long…), il dépasse. <code>overflow</code> décide quoi faire : <code>visible</code> (par défaut, ça dépasse), <code>hidden</code> (on coupe), <code>scroll</code> (barres de défilement toujours affichées), <code>auto</code> (barres seulement si besoin).' },
    { t: 'demo', html: `<div class="cadre">Yuna dort dans un carton trop petit pour elle. Ses pattes dépassent, sa queue aussi, et son ronron déborde dans tout le salon.</div>`, css: `.cadre {
  width: 200px;
  height: 70px;
  padding: 8px;
  border: 3px solid #2a1a33;
  font-family: sans-serif;
  overflow: visible; /* essaie hidden, scroll, auto */
}`, height: 170 },
    { t: 'ex', id: 'ex3', kind: 'web', title: 'Des points de suspension',
      task: 'Le nom de ce chat est trop long pour sa vignette. Garde-le sur <b>une seule ligne</b>, coupe ce qui dépasse, et termine par « … ». Il faut trois propriétés : <code>white-space</code>, <code>overflow</code> et <code>text-overflow</code>.',
      html: `<div class="vignette">
  <img src="chat.jpg" alt="">
  <p class="nom">Sa Majesté Mistigri de la Grande Gouttière, troisième du nom</p>
</div>`,
      css: `.vignette {
  width: 180px;
  padding: 8px;
  border: 2px solid #2a1a33;
  border-radius: 12px;
  font-family: sans-serif;
}

.nom {
  margin: 8px 0 0;
  font-weight: bold;
}`, edit: ['css'],
      checks: [
        { label: 'Le nom tient sur une seule ligne', test: u => u.css(u.$('.nom'), 'white-space') === 'nowrap' && u.rect(u.$('.nom')).height < 30 },
        { label: 'Ce qui dépasse est caché', test: u => u.css(u.$('.nom'), 'overflow-x') === 'hidden' },
        { label: 'Le texte se termine par des points de suspension', test: u => u.css(u.$('.nom'), 'text-overflow') === 'ellipsis' },
      ],
      hint: '<code>white-space: nowrap</code> empêche le retour à la ligne. Ensuite on cache le surplus, puis on demande l’ellipse.',
      solution: { css: `.vignette {
  width: 180px;
  padding: 8px;
  border: 2px solid #2a1a33;
  border-radius: 12px;
  font-family: sans-serif;
}

.nom {
  margin: 8px 0 0;
  font-weight: bold;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}` } },
    { t: 'ux', html: 'Dans Figma, l’option <i>Clip content</i> d’un cadre, c’est <code>overflow: hidden</code> ; une zone qui défile dans un prototype, c’est <code>overflow: auto</code>. <i>Hug contents</i> ressemble à une boîte sans largeur fixe (comme un inline-block), <i>Fill container</i> à un bloc qui prend toute la place. Et pense à dire au dev ce qui se passe quand le texte est plus long que prévu : couper avec « … », passer à la ligne, défiler ? Les vrais contenus sont toujours plus longs que le « Lorem ipsum ».' },
  ],
});

/* ---------- 8. Positionnement ---------- */
L.push({
  id: 'css-position', title: 'Le positionnement', minutes: 13,
  summary: 'static, relative, absolute, fixed, sticky et z-index : sortir une boîte du flux, au pixel près.',
  blocks: [
    { t: 'p', html: 'Le flux normal suffit pour l’essentiel d’une page. Pour le reste (un badge dans un coin, un en-tête qui reste en haut, une bulle d’aide), il y a <code>position</code>, accompagnée de <code>top</code>, <code>right</code>, <code>bottom</code> et <code>left</code>. Change la valeur, puis fais défiler le petit écran :' },
    { t: 'widget', name: 'css-pos' },
    { t: 'table', head: ['position', 'Dans le flux ?', 'top / left se mesurent depuis…', 'Au défilement'], rows: [
      ['<code>static</code> (défaut)', 'Oui', '(ignorés)', 'défile avec la page'],
      ['<code>relative</code>', 'Oui, sa place d’origine est gardée', 'sa propre position d’origine', 'défile'],
      ['<code>absolute</code>', 'Non', 'le premier ancêtre positionné (pas <code>static</code>), sinon la page', 'défile avec cet ancêtre'],
      ['<code>fixed</code>', 'Non', 'la fenêtre', 'reste immobile'],
      ['<code>sticky</code>', 'Oui', 'le bord de la zone qui défile', 'défile, puis se colle au seuil indiqué tant que son parent est visible'],
    ] },
    { t: 'tip', title: 'La recette parent relatif, enfant absolu', html: 'Pour placer un élément dans le coin d’un autre : <code>position: relative</code> sur le parent (sans décalage, il ne bouge pas d’un pixel, il devient juste le repère), puis <code>position: absolute</code> avec <code>top</code> et <code>right</code> sur l’enfant. C’est LE motif à connaître.' },
    { t: 'code', lang: 'css', code: `.carte {
  position: relative; /* devient le repère */
}
.badge {
  position: absolute;
  top: 8px;
  right: 8px;
}` },
    { t: 'ex', id: 'ex1', kind: 'web', title: 'Un badge dans le coin',
      task: 'Place le badge « Nouveau » <b>par-dessus la photo</b>, dans le coin en haut à droite de la carte, à <code>8px</code> du haut et de la droite. Utilise la recette parent <code>relative</code>, enfant <code>absolute</code>.',
      html: `<div class="carte">
  <span class="badge">Nouveau</span>
  <img src="plume.jpg" alt="Plume">
  <h2>Plume</h2>
</div>`,
      css: `.carte {
  width: 220px;
  padding: 12px;
  border: 3px solid #2a1a33;
  border-radius: 16px;
  font-family: sans-serif;
}
.carte img {
  display: block;
  width: 100%;
  border-radius: 10px;
}

.badge {
  background: #ff8fab;
  border: 2px solid #2a1a33;
  border-radius: 8px;
  padding: 4px 8px;
  font-weight: bold;
}`, edit: ['css'],
      checks: [
        { label: 'La carte est le repère (position: relative)', test: u => u.css(u.$('.carte'), 'position') === 'relative' },
        { label: 'Le badge est en position absolue', test: u => u.css(u.$('.badge'), 'position') === 'absolute' },
        { label: 'Le badge est à 8px du haut et de la droite de la carte', test: u => { const c = u.rect(u.$('.carte')), b = u.rect(u.$('.badge')); return near(c.right - 3 - b.right, 8, 1.5) && near(b.top - c.top - 3, 8, 1.5); } },
        { label: 'La photo remonte en haut de la carte', test: u => near(u.rect(u.$('img')).top - u.rect(u.$('.carte')).top, 15, 1.5) },
      ],
      hint: 'Deux règles à compléter : <code>position: relative</code> sur <code>.carte</code> ; <code>position: absolute; top: …; right: …;</code> sur <code>.badge</code>.',
      solution: { css: `.carte {
  position: relative;
  width: 220px;
  padding: 12px;
  border: 3px solid #2a1a33;
  border-radius: 16px;
  font-family: sans-serif;
}
.carte img {
  display: block;
  width: 100%;
  border-radius: 10px;
}

.badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: #ff8fab;
  border: 2px solid #2a1a33;
  border-radius: 8px;
  padding: 4px 8px;
  font-weight: bold;
}` } },
    { t: 'ex', id: 'ex2', kind: 'web', title: 'Un en-tête collant',
      task: 'Quand on fait défiler la liste, le titre « Chats » doit rester collé en haut. Rends-le <code>sticky</code> à <code>top: 0</code>, et donne-lui un fond <code>#ffc847</code> pour que les noms ne se voient pas au travers.',
      html: `<div class="liste">
  <h2>Chats</h2>
  <p>Yuna</p>
  <p>Plume</p>
  <p>Nougat</p>
  <p>Paprika</p>
  <p>Grisette</p>
  <p>Ulysse</p>
  <p>Mistigri</p>
  <p>Cannelle</p>
</div>`,
      css: `.liste {
  height: 200px;
  overflow: auto;
  border: 2px solid #2a1a33;
  font-family: sans-serif;
}
.liste h2 {
  margin: 0;
  padding: 8px;
}
.liste p {
  margin: 0;
  padding: 10px 8px;
  border-bottom: 1px solid #f1e0d4;
}`, edit: ['css'],
      checks: [
        { label: 'Le titre est en position sticky', test: u => u.css(u.$('h2'), 'position') === 'sticky' },
        { label: 'Il se colle à top: 0', test: u => u.css(u.$('h2'), 'top') === '0px' },
        { label: 'Il a un fond #ffc847', test: u => u.isColor(u.$('h2'), 'background-color', '#ffc847') },
        { label: 'Il reste visible en haut quand on fait défiler', test: u => { const l = u.$('.liste'); l.scrollTop = 120; const ok = near(u.rect(u.$('h2')).top, u.rect(l).top + 2, 2); l.scrollTop = 0; return ok; } },
      ],
      hint: 'Dans <code>.liste h2</code> : <code>position</code>, <code>top</code> et <code>background</code>. Sans valeur de <code>top</code>, sticky ne colle nulle part !',
      solution: { css: `.liste {
  height: 200px;
  overflow: auto;
  border: 2px solid #2a1a33;
  font-family: sans-serif;
}
.liste h2 {
  margin: 0;
  padding: 8px;
  position: sticky;
  top: 0;
  background: #ffc847;
}
.liste p {
  margin: 0;
  padding: 10px 8px;
  border-bottom: 1px solid #f1e0d4;
}` } },
    { t: 'h', text: 'z-index : qui passe devant ?' },
    { t: 'p', html: 'Quand des boîtes se chevauchent, celle qui vient plus tard dans le HTML passe devant. [[z-index]] change cet ordre : plus le nombre est grand, plus la boîte est au-dessus. Il ne fonctionne que sur un élément positionné (pas <code>static</code>) ou sur un enfant de flex et de grid.' },
    { t: 'demo', html: `<div class="pile">
  <div class="carte rose">1. Rose</div>
  <div class="carte jaune">2. Jaune</div>
  <div class="carte bleue">3. Bleue</div>
</div>`, css: `.pile {
  position: relative;
  height: 170px;
}
.carte {
  position: absolute;
  width: 140px;
  height: 90px;
  padding: 8px;
  border: 3px solid #2a1a33;
  border-radius: 12px;
  font: bold 15px sans-serif;
}
.rose  { background: #ff8fab; top: 0;    left: 0; }
.jaune { background: #ffc847; top: 30px; left: 50px; }
.bleue { background: #6ec6ff; top: 60px; left: 100px; }

/* Essaie : z-index: 10; dans .rose */`, height: 190 },
    { t: 'warn', html: 'Un <code>z-index: 9999</code> qui « ne marche pas » ? Souvent, l’élément est enfermé dans un <b>contexte d’empilement</b> : un parent avec un <code>z-index</code>, une <code>opacity</code> inférieure à 1 ou un <code>transform</code> forme un groupe, et ses enfants ne peuvent jamais passer au-dessus des éléments extérieurs à ce groupe, quelle que soit leur valeur. Les devs gardent une petite échelle nommée (<code>--z-menu: 10</code>, <code>--z-modale: 100</code>) plutôt que des chiffres au hasard.' },
    { t: 'ex', id: 'ex3', kind: 'web', title: 'Yuna passe devant',
      task: 'La pelote cache Yuna, car elle vient après dans le HTML. Sans toucher au HTML, fais passer Yuna <b>devant</b> grâce à <code>z-index</code>.',
      html: `<div class="scene">
  <img class="yuna" src="yuna.png" alt="Yuna">
  <img class="pelote" src="pelote.png" alt="Pelote">
</div>`,
      css: `.scene {
  position: relative;
  height: 180px;
}
.scene img {
  width: 130px;
  border: 3px solid #2a1a33;
  border-radius: 20px;
}
.yuna {
  position: absolute;
  top: 10px;
  left: 10px;
}
.pelote {
  position: absolute;
  top: 40px;
  left: 90px;
}`, edit: ['css'],
      checks: [
        { label: 'Yuna a un z-index plus grand que la pelote', test: u => zi(u.css(u.$('.yuna'), 'z-index')) > zi(u.css(u.$('.pelote'), 'z-index')) },
        { label: 'Les deux images sont toujours positionnées en absolu', test: u => u.css(u.$('.yuna'), 'position') === 'absolute' && u.css(u.$('.pelote'), 'position') === 'absolute' },
      ],
      hint: 'Ajoute <code>z-index: 2;</code> (ou n’importe quel nombre positif) dans la règle <code>.yuna</code>.',
      solution: { css: `.scene {
  position: relative;
  height: 180px;
}
.scene img {
  width: 130px;
  border: 3px solid #2a1a33;
  border-radius: 20px;
}
.yuna {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 2;
}
.pelote {
  position: absolute;
  top: 40px;
  left: 90px;
}` } },
    { t: 'ux', html: 'Les <b>contraintes</b> Figma (Left, Right, Top, Bottom, Center) ressemblent à <code>position: absolute</code> avec <code>top</code>, <code>right</code>, <code>bottom</code>, <code>left</code>. Dans un auto layout, l’option <i>Absolute position</i> d’un calque correspond à un enfant en <code>absolute</code> dans un parent <code>relative</code>. Et <i>Fix position when scrolling</i> (prototype) = <code>fixed</code> ou <code>sticky</code>. Précise toujours au dev le comportement attendu : « ce bandeau reste collé en haut au défilement ».' },
  ],
});

/* ---------- 9. Flexbox ---------- */
L.push({
  id: 'css-flexbox', title: 'Flexbox', minutes: 16,
  summary: 'Aligner et répartir des éléments sur une ligne ou une colonne : la mise en page la plus utilisée du web.',
  blocks: [
    { t: 'p', html: '[[Flexbox]] organise des éléments <b>sur un axe</b> : une rangée ou une colonne. On l’active sur le <b>parent</b> (le conteneur) avec <code>display: flex</code>, et ses enfants directs deviennent des « éléments flex » qui se rangent, s’alignent et se partagent la place.' },
    { t: 'html', html: FIG_FLEX },
    { t: 'p', html: 'Deux axes à retenir : <code>justify-content</code> répartit sur l’<b>axe principal</b> (celui de <code>flex-direction</code>), <code>align-items</code> aligne sur l’<b>axe secondaire</b>, perpendiculaire. Essaie toutes les combinaisons :' },
    { t: 'widget', name: 'css-flex' },
    { t: 'h', text: 'Les propriétés du conteneur' },
    { t: 'table', head: ['Propriété', 'Valeurs courantes', 'Rôle'], rows: [
      ['<code>display</code>', '<code>flex</code>', 'Active Flexbox sur le parent.'],
      ['<code>flex-direction</code>', '<code>row</code> (défaut), <code>column</code>, <code>row-reverse</code>, <code>column-reverse</code>', 'Le sens de l’axe principal.'],
      ['<code>justify-content</code>', '<code>flex-start</code>, <code>center</code>, <code>flex-end</code>, <code>space-between</code>, <code>space-around</code>, <code>space-evenly</code>', 'Répartition sur l’<b>axe principal</b>.'],
      ['<code>align-items</code>', '<code>stretch</code> (défaut), <code>flex-start</code>, <code>center</code>, <code>flex-end</code>, <code>baseline</code>', 'Alignement sur l’<b>axe secondaire</b>.'],
      ['<code>flex-wrap</code>', '<code>nowrap</code> (défaut), <code>wrap</code>', 'Autorise le passage à la ligne.'],
      ['<code>gap</code>', '<code>16px</code> (ou <code>row-gap</code>, <code>column-gap</code>)', 'L’espace entre les éléments.'],
      ['<code>align-content</code>', '<code>flex-start</code>, <code>center</code>, <code>space-between</code>…', 'Répartit les <b>lignes</b> entre elles, quand <code>wrap</code> en crée plusieurs.'],
    ] },
    { t: 'demo', html: `<div class="mur">
  <span>Yuna</span><span>Grisette</span><span>Plume</span>
  <span>Nougat</span><span>Paprika</span><span>Mistigri</span>
  <span>Cannelle</span>
</div>`, css: `.mur {
  display: flex;
  flex-wrap: wrap;
  align-content: space-between; /* essaie center, flex-start */
  gap: 8px;
  height: 200px;
  padding: 8px;
  background: #fff3ea;
  border: 2px dashed #ff7a45;
}
.mur span {
  width: 80px;
  padding: 8px 0;
  text-align: center;
  background: #6ec6ff;
  border: 2px solid #2a1a33;
  border-radius: 10px;
  font: bold 13px sans-serif;
}`, caption: 'Avec plusieurs lignes, align-content répartit les lignes dans la hauteur du conteneur.', height: 230 },
    { t: 'h', text: 'Les propriétés des enfants' },
    { t: 'table', head: ['Propriété', 'Exemple', 'Rôle'], rows: [
      ['<code>flex-grow</code>', '<code>1</code>', 'La part de l’espace <b>libre</b> que l’élément récupère (0 par défaut : il ne grandit pas).'],
      ['<code>flex-shrink</code>', '<code>0</code>', 'Sa capacité à rétrécir si la place manque (1 par défaut ; 0 = jamais).'],
      ['<code>flex-basis</code>', '<code>200px</code>', 'Sa taille de départ sur l’axe principal, avant le partage.'],
      ['<code>flex</code>', '<code>1</code>', 'Raccourci des trois. <code>flex: 1</code> (= <code>1 1 0%</code>) veut dire « prends ta part égale de la place ».'],
      ['<code>order</code>', '<code>-1</code>', 'Change l’ordre d’affichage (0 par défaut, le plus petit passe en premier). Le lecteur d’écran et la touche Tab suivent toujours l’ordre du HTML !'],
      ['<code>align-self</code>', '<code>flex-end</code>', 'L’alignement d’un seul enfant sur l’axe secondaire.'],
    ] },
    { t: 'demo', html: `<div class="rangee">
  <div class="a">Fixe</div>
  <div class="b">flex: 1</div>
  <div class="c">flex: 2</div>
</div>`, css: `.rangee {
  display: flex;
  gap: 8px;
  padding: 8px;
  background: #fff3ea;
  border: 2px dashed #ff7a45;
}
.rangee div {
  padding: 12px 8px;
  border: 2px solid #2a1a33;
  border-radius: 10px;
  background: #ffc847;
  font: bold 14px sans-serif;
}
.a { width: 60px; }
.b { flex: 1; }
.c { flex: 2; }`, caption: '<code>.c</code> reçoit deux fois plus de place libre que <code>.b</code>. Essaie <code>flex-direction: column</code> sur <code>.rangee</code>, ou <code>flex: none</code> sur <code>.c</code>.', height: 110 },
    { t: 'quiz', q: 'Un conteneur a <code>flex-direction: column</code>. Quelle propriété centre ses enfants <b>verticalement</b> ?', choices: ['<code>align-items: center</code>', '<code>justify-content: center</code>', '<code>text-align: center</code>', '<code>vertical-align: middle</code>'], answer: 1, explain: 'En colonne, l’axe principal devient vertical. <code>justify-content</code> travaille toujours sur l’axe principal, donc ici sur la verticale ; <code>align-items</code>, lui, centrerait horizontalement.' },
    { t: 'h', text: 'Auto layout = Flexbox' },
    { t: 'table', head: ['Dans Figma (auto layout)', 'En CSS'], rows: [
      ['Direction horizontale / verticale', '<code>display: flex; flex-direction: row</code> / <code>column</code>'],
      ['Spacing between items', '<code>gap</code>'],
      ['Spacing : Auto', '<code>justify-content: space-between</code>'],
      ['Padding', '<code>padding</code>'],
      ['Alignement (la petite grille 3 × 3)', '<code>justify-content</code> + <code>align-items</code>'],
      ['Hug contents', 'pas de taille fixe : l’élément prend la taille de son contenu'],
      ['Fill container', '<code>flex: 1</code> sur l’axe principal, <code>align-self: stretch</code> sur l’autre'],
      ['Wrap', '<code>flex-wrap: wrap</code>'],
      ['Absolute position', '<code>position: absolute</code> (parent en <code>relative</code>)'],
    ] },
    { t: 'ux', html: 'Si tu maîtrises l’auto layout, tu sais déjà penser en Flexbox : ce tableau est ta pierre de Rosette. Utilise ces mots avec les devs (« c’est un flex en colonne, gap 16, aligné au centre »), ils les reconnaîtront tout de suite. Et une maquette entièrement en auto layout se code beaucoup plus fidèlement qu’une maquette en positions libres.' },
    { t: 'tip', title: 'Entraîne-toi en jouant', html: 'Le jeu <a href="#c-flex">Le dortoir Flexbox</a> te fait coucher des chatons sur leurs coussins avec <code>justify-content</code>, <code>align-items</code> et compagnie. Parfait pour que les valeurs deviennent des réflexes.' },
    { t: 'ex', id: 'ex1', kind: 'web', title: 'Une barre de navigation',
      task: '<ul><li><code>.barre</code> : le logo à gauche, les liens tout à droite, centrés verticalement entre eux ;</li><li><code>.liens</code> : les trois liens côte à côte, espacés de <code>16px</code> avec <code>gap</code>.</li></ul>Deux conteneurs flex, donc !',
      html: `<header class="barre">
  <img class="logo" src="logo.png" alt="Refuge des Pattes">
  <nav class="liens">
    <a href="#">Chats</a>
    <a href="#">Adopter</a>
    <a href="#">Dons</a>
  </nav>
</header>`,
      css: `.barre {
  background: #ff7a45;
  padding: 8px 12px;
  font-family: sans-serif;
}
.logo {
  display: block;
  width: 44px;
  border-radius: 10px;
}

.liens a {
  color: #2a1a33;
  font-weight: bold;
}`, edit: ['css'],
      checks: [
        { label: 'Le logo et les liens sont sur la même ligne, centrés verticalement', test: u => { const lo = u.rect(u.$('.logo')), a = u.rect(u.$('.liens a')); return near(cy(lo), cy(a), 2) && a.height < lo.height - 4; } },
        { label: 'Le logo est à gauche', test: u => near(u.rect(u.$('.logo')).left, u.rect(u.$('.barre')).left + 12, 2) },
        { label: 'Les liens sont tout à droite', test: u => near(u.rect(u.$('.liens')).right, u.rect(u.$('.barre')).right - 12, 2) },
        { label: 'Les liens sont espacés de 16px', test: u => { const a = u.$$('.liens a').map(x => u.rect(x)); return near(a[1].left - a[0].right, 16, 1) && near(a[2].left - a[1].right, 16, 1) && near(a[0].top, a[2].top, 1); } },
      ],
      hint: 'Sur <code>.barre</code> : <code>display: flex</code>, <code>justify-content: space-between</code>, <code>align-items: center</code>. Sur <code>.liens</code> : <code>display: flex</code> et <code>gap</code>.',
      solution: { css: `.barre {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #ff7a45;
  padding: 8px 12px;
  font-family: sans-serif;
}
.logo {
  display: block;
  width: 44px;
  border-radius: 10px;
}

.liens {
  display: flex;
  gap: 16px;
}
.liens a {
  color: #2a1a33;
  font-weight: bold;
}` } },
    { t: 'ex', id: 'ex2', kind: 'web', title: 'Yuna pile au centre',
      task: 'Centre la photo horizontalement ET verticalement dans <code>.scene</code>, avec Flexbox : trois déclarations sur le conteneur.',
      html: `<div class="scene">
  <img src="yuna.png" alt="Yuna">
</div>`,
      css: `.scene {
  height: 240px;
  background: #fff3ea;
  border: 3px dashed #ff7a45;
}

.scene img {
  width: 100px;
  border-radius: 50%;
}`, edit: ['css'], previewHeight: 260,
      checks: [
        { label: '.scene est un conteneur flex', test: u => u.css(u.$('.scene'), 'display') === 'flex' },
        { label: 'La photo est centrée horizontalement', test: u => near(cx(u.rect(u.$('img'))), cx(u.rect(u.$('.scene'))), 1.5) },
        { label: 'La photo est centrée verticalement', test: u => near(cy(u.rect(u.$('img'))), cy(u.rect(u.$('.scene'))), 1.5) },
      ],
      hint: 'Le fameux trio : <code>display</code>, <code>justify-content</code>, <code>align-items</code>.',
      solution: { css: `.scene {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 240px;
  background: #fff3ea;
  border: 3px dashed #ff7a45;
}

.scene img {
  width: 100px;
  border-radius: 50%;
}` } },
    { t: 'ex', id: 'ex3', kind: 'web', title: 'Une galerie qui passe à la ligne',
      task: '<ul><li>les cartes passent à la ligne quand la place manque (<code>flex-wrap</code>) et sont espacées de <code>12px</code> (<code>gap</code>) ;</li><li>chaque carte part d’une base de <code>120px</code> et <b>grandit</b> pour remplir sa ligne : utilise le raccourci <code>flex: 1 1 120px</code>.</li></ul>',
      html: `<div class="galerie">
  <div class="carte">Yuna</div>
  <div class="carte">Plume</div>
  <div class="carte">Nougat</div>
  <div class="carte">Paprika</div>
  <div class="carte">Grisette</div>
</div>`,
      css: `.galerie {
  display: flex;
}

.carte {
  padding: 24px 8px;
  background: #e1f1ff;
  border: 2px solid #2a1a33;
  border-radius: 12px;
  text-align: center;
  font: bold 15px sans-serif;
}`, edit: ['css'],
      checks: [
        { label: 'Les cartes passent à la ligne', test: u => { const c = u.$$('.carte').map(x => u.rect(x)); return u.css(u.$('.galerie'), 'flex-wrap') === 'wrap' && c.some(r => r.top > c[0].bottom); } },
        { label: 'Elles sont espacées de 12px', test: u => u.css(u.$('.galerie'), 'column-gap') === '12px' && u.css(u.$('.galerie'), 'row-gap') === '12px' },
        { label: 'Chaque carte fait au moins 120px de large', test: u => u.$$('.carte').every(x => u.rect(x).width >= 119.5) },
        { label: 'La première ligne est remplie jusqu’au bord', test: u => { const c = u.$$('.carte').map(x => u.rect(x)); const row = c.filter(r => near(r.top, c[0].top, 1)); return near(row[row.length - 1].right, u.rect(u.$('.galerie')).right, 1.5); } },
      ],
      hint: 'Sur le conteneur : <code>flex-wrap</code> et <code>gap</code>. Sur chaque carte : <code>flex: 1 1 120px;</code> (grandir, rétrécir, base).',
      solution: { css: `.galerie {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.carte {
  flex: 1 1 120px;
  padding: 24px 8px;
  background: #e1f1ff;
  border: 2px solid #2a1a33;
  border-radius: 12px;
  text-align: center;
  font: bold 15px sans-serif;
}` } },
    { t: 'ex', id: 'ex4', kind: 'web', title: 'La chatte de la semaine en premier',
      task: 'Sans toucher au HTML, uniquement sur <code>.vedette</code> :<ul><li>Yuna s’affiche en <b>premier</b>, grâce à <code>order</code> ;</li><li>elle seule descend en bas du podium, avec <code>align-self</code> ;</li><li>elle prend toute la place libre restante sur la ligne (<code>flex-grow</code>).</li></ul>',
      html: `<div class="podium">
  <div class="chat">Grisette</div>
  <div class="chat">Nougat</div>
  <div class="chat vedette">Yuna, chatte de la semaine</div>
  <div class="chat">Plume</div>
</div>`,
      css: `.podium {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  height: 150px;
  padding: 8px;
  background: #fff3ea;
}
.chat {
  padding: 8px 6px;
  background: white;
  border: 2px solid #2a1a33;
  border-radius: 10px;
  font: bold 13px sans-serif;
}

.vedette {
  background: #ffc847;
}`, edit: ['css'],
      checks: [
        { label: 'Yuna est la première, à gauche', test: u => { const v = u.rect(u.$('.vedette')); return u.$$('.chat:not(.vedette)').every(c => u.rect(c).left > v.left); } },
        { label: 'Yuna est alignée en bas du podium', test: u => near(u.rect(u.$('.vedette')).bottom, u.rect(u.$('.podium')).bottom - 8, 1.5) },
        { label: 'Les autres restent en haut', test: u => u.$$('.chat:not(.vedette)').every(c => near(u.rect(c).top, u.rect(u.$('.podium')).top + 8, 1.5)) },
        { label: 'La rangée est remplie jusqu’au bord droit', test: u => { const r = Math.max(...u.$$('.chat').map(c => u.rect(c).right)); return r >= u.rect(u.$('.podium')).right - 9.5 && u.px(u.$('.vedette'), 'flex-grow') > 0; } },
      ],
      hint: '<code>order: -1</code> passe avant tous les autres (qui sont à 0). Pour descendre : <code>align-self: flex-end</code>. Pour grandir : <code>flex-grow: 1</code>.',
      solution: { css: `.podium {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  height: 150px;
  padding: 8px;
  background: #fff3ea;
}
.chat {
  padding: 8px 6px;
  background: white;
  border: 2px solid #2a1a33;
  border-radius: 10px;
  font: bold 13px sans-serif;
}

.vedette {
  background: #ffc847;
  order: -1;
  align-self: flex-end;
  flex-grow: 1;
}` } },
    { t: 'dev', html: '« Mets-le en flex », « centre-le avec un flex », « ajoute un gap », « ça ne wrappe pas » : Flexbox est dans toutes les conversations. Le centrage parfait, longtemps une blague de dev, tient aujourd’hui en trois lignes : <code>display: flex; justify-content: center; align-items: center;</code>.' },
  ],
});

/* ---------- 10. Grid ---------- */
L.push({
  id: 'css-grid', title: 'CSS Grid', minutes: 15,
  summary: 'Des lignes ET des colonnes : la mise en page en deux dimensions, comme une grille de maquette.',
  blocks: [
    { t: 'p', html: 'Flexbox range sur un axe. [[Grid]] travaille sur <b>deux axes à la fois</b> : on dessine des colonnes et des rangées sur le parent, puis les enfants s’y placent, case par case ou à cheval sur plusieurs cases.' },
    { t: 'code', lang: 'css', code: `.galerie {
  display: grid;
  grid-template-columns: 200px 1fr 1fr; /* 3 colonnes */
  grid-template-rows: auto 120px;       /* 2 rangées */
  gap: 16px;                            /* la gouttière */
}` },
    { t: 'p', html: 'L’unité <code>fr</code> (fraction) partage l’espace <b>restant</b> : ici, une fois les 200 px de la première colonne servis, les deux autres se partagent le reste à parts égales. <code>repeat(4, 1fr)</code> évite d’écrire <code>1fr 1fr 1fr 1fr</code>.' },
    { t: 'demo', html: `<div class="grille">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>`, css: `.grille {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.grille div {
  padding: 16px;
  background: #6ec6ff;
  border: 2px solid #2a1a33;
  border-radius: 8px;
  font: bold 18px sans-serif;
  text-align: center;
}
/* Essaie : 1fr 2fr ; ou 100px 1fr 100px ; ou repeat(2, 1fr) */`, height: 160 },
    { t: 'quiz', q: 'Avec <code>grid-template-columns: 100px 1fr 2fr</code> dans un conteneur de 400 px (sans gap), quelle largeur fait la 3e colonne ?', choices: ['100 px', '150 px', '200 px', '266 px'], answer: 2, explain: '400 − 100 = 300 px restants, partagés en 3 fractions de 100 px. La 3e colonne en prend 2 : 200 px.' },
    { t: 'h', text: 'Placer un élément sur les lignes' },
    { t: 'p', html: 'Les colonnes sont séparées par des <b>lignes</b> numérotées à partir de 1 (et à partir de -1 en partant de la fin). <code>grid-column: 1 / 3</code> veut dire « de la ligne 1 à la ligne 3 », soit deux colonnes. <code>span 2</code> veut dire « sur deux cases », où que l’élément tombe. Même chose en hauteur avec <code>grid-row</code>.' },
    { t: 'html', html: FIG_GRID },
    { t: 'demo', html: `<div class="page">
  <div class="vedette">Yuna, chatte de la semaine</div>
  <div>Grisette</div>
  <div>Plume</div>
  <div>Nougat</div>
  <div>Paprika</div>
</div>`, css: `.page {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.page div {
  padding: 12px;
  background: #dcf7ee;
  border: 2px solid #2a1a33;
  border-radius: 8px;
  font: bold 15px sans-serif;
}
.page .vedette {
  grid-column: 1 / 3;   /* ou span 2 ; essaie 1 / -1 */
  grid-row: span 2;
  background: #ffc847;
}`, height: 170 },
    { t: 'ex', id: 'ex1', kind: 'web', title: 'Une galerie en 3 colonnes',
      task: 'Range les six images dans une grille de <b>3 colonnes égales</b> (avec <code>repeat</code> et l’unité <code>fr</code>), espacées de <code>10px</code>.',
      html: `<div class="galerie">
  <img src="yuna.png" alt="Yuna">
  <img src="grisette.jpg" alt="Grisette">
  <img src="plume.jpg" alt="Plume">
  <img src="ulysse.jpg" alt="Ulysse">
  <img src="pelote.png" alt="Pelote">
  <img src="croquettes.png" alt="Croquettes">
</div>`,
      css: `.galerie {

}

.galerie img {
  display: block;
  width: 100%;
  border-radius: 12px;
}`, edit: ['css'],
      checks: [
        { label: '.galerie est une grille', test: u => u.css(u.$('.galerie'), 'display') === 'grid' },
        { label: 'Trois colonnes égales, écrites avec repeat() et fr', test: u => { const i = u.$$('img').map(x => u.rect(x)); return u.has(/repeat\(\s*3\s*,\s*1fr\s*\)/) && near(i[0].top, i[2].top, 1) && i[3].top > i[0].bottom && near(i[3].left, i[0].left, 1) && near(i[0].width, i[2].width, 1); } },
        { label: 'Les images sont espacées de 10px', test: u => { const i = u.$$('img').map(x => u.rect(x)); return near(i[1].left - i[0].right, 10, 0.6) && near(i[3].top - i[0].bottom, 10, 0.6); } },
      ],
      hint: '<code>display: grid;</code>, <code>grid-template-columns: repeat(…, …);</code> et <code>gap</code>.',
      solution: { css: `.galerie {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.galerie img {
  display: block;
  width: 100%;
  border-radius: 12px;
}` } },
    { t: 'h', text: 'Dessiner la mise en page avec des noms' },
    { t: 'p', html: 'La propriété la plus « designer » du CSS : <code>grid-template-areas</code>. On dessine la mise en page avec des mots, une chaîne de caractères par rangée (un point <code>.</code> laisse une case vide). Puis chaque enfant annonce sa zone avec <code>grid-area</code>.' },
    { t: 'demo', html: `<div class="site">
  <header>En-tête</header>
  <nav>Menu</nav>
  <main>Les chats à adopter</main>
  <footer>Pied de page</footer>
</div>`, css: `.site {
  display: grid;
  grid-template-columns: 110px 1fr;
  grid-template-areas:
    "tete  tete"
    "menu  contenu"
    "pied  pied";
  gap: 8px;
  min-height: 240px;
}
header { grid-area: tete; }
nav    { grid-area: menu; }
main   { grid-area: contenu; }
footer { grid-area: pied; }

.site > * {
  padding: 10px;
  background: #e1f1ff;
  border: 2px solid #2a1a33;
  border-radius: 8px;
  font: bold 15px sans-serif;
}`, caption: 'Mets le menu à droite : échange « menu » et « contenu » dans les zones (et les largeurs de colonnes), sans toucher au HTML.', height: 260 },
    { t: 'ex', id: 'ex2', kind: 'web', title: 'Une page avec grid-template-areas',
      task: 'Dessine cette mise en page : <code>"tete tete"</code>, <code>"menu contenu"</code>, <code>"pied pied"</code>. La première colonne (le menu) fait <code>100px</code>, la seconde prend le reste (<code>1fr</code>). Puis place chaque élément dans sa zone avec <code>grid-area</code>.',
      html: `<div class="site">
  <header>En-tête</header>
  <nav>Menu</nav>
  <main>Les chats à adopter</main>
  <footer>Pied de page</footer>
</div>`,
      css: `.site {
  display: grid;
  gap: 8px;
}

.site > * {
  padding: 12px;
  background: #e1f1ff;
  border: 2px solid #2a1a33;
  border-radius: 8px;
  font: bold 15px sans-serif;
}`, edit: ['css'],
      checks: [
        { label: 'Les zones sont nommées (grid-template-areas et grid-area)', test: u => u.has(/grid-template-areas\s*:/) && u.has(/grid-area\s*:/) },
        { label: 'L’en-tête et le pied prennent toute la largeur', test: u => { const w = u.rect(u.$('.site')).width; return near(u.rect(u.$('header')).width, w, 1) && near(u.rect(u.$('footer')).width, w, 1); } },
        { label: 'Le menu fait 100px, à gauche du contenu, sur la même rangée', test: u => { const n = u.rect(u.$('nav')), m = u.rect(u.$('main')); return near(n.width, 100, 1) && n.right < m.left && near(n.top, m.top, 1); } },
        { label: 'De haut en bas : en-tête, menu et contenu, pied de page', test: u => u.rect(u.$('header')).bottom <= u.rect(u.$('nav')).top && u.rect(u.$('main')).bottom <= u.rect(u.$('footer')).top },
      ],
      hint: 'Sur <code>.site</code> : <code>grid-template-columns: 100px 1fr;</code> et <code>grid-template-areas</code> avec trois chaînes entre guillemets. Puis <code>header { grid-area: tete; }</code>, etc.',
      solution: { css: `.site {
  display: grid;
  grid-template-columns: 100px 1fr;
  grid-template-areas:
    "tete tete"
    "menu contenu"
    "pied pied";
  gap: 8px;
}
header { grid-area: tete; }
nav    { grid-area: menu; }
main   { grid-area: contenu; }
footer { grid-area: pied; }

.site > * {
  padding: 12px;
  background: #e1f1ff;
  border: 2px solid #2a1a33;
  border-radius: 8px;
  font: bold 15px sans-serif;
}` } },
    { t: 'ex', id: 'ex3', kind: 'web', title: 'La vedette prend quatre cases',
      task: 'Yuna doit occuper <b>2 colonnes</b> et <b>2 rangées</b>. Utilise <code>span</code> dans <code>grid-column</code> et <code>grid-row</code>.',
      html: `<div class="mur">
  <div class="vedette">Yuna</div>
  <div>Grisette</div>
  <div>Plume</div>
  <div>Nougat</div>
  <div>Paprika</div>
</div>`,
      css: `.mur {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.mur div {
  padding: 20px 8px;
  background: #dcf7ee;
  border: 2px solid #2a1a33;
  border-radius: 10px;
  text-align: center;
  font: bold 15px sans-serif;
}

.mur .vedette {
  background: #ffc847;
}`, edit: ['css'],
      checks: [
        { label: 'Yuna s’étale sur 2 colonnes', test: u => near(u.rect(u.$('.vedette')).width, 2 * u.rect(u.$$('.mur div')[1]).width + 8, 1.5) },
        { label: 'Yuna s’étale sur 2 rangées', test: u => near(u.rect(u.$('.vedette')).height, 2 * u.rect(u.$$('.mur div')[1]).height + 8, 1.5) },
        { label: 'Grisette et Plume se rangent à sa droite', test: u => { const v = u.rect(u.$('.vedette')), d = u.$$('.mur div'); return u.rect(d[1]).left > v.right && u.rect(d[2]).left > v.right; } },
      ],
      hint: '<code>grid-column: span 2;</code> et la même chose avec <code>grid-row</code>.',
      solution: { css: `.mur {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}
.mur div {
  padding: 20px 8px;
  background: #dcf7ee;
  border: 2px solid #2a1a33;
  border-radius: 10px;
  text-align: center;
  font: bold 15px sans-serif;
}

.mur .vedette {
  background: #ffc847;
  grid-column: span 2;
  grid-row: span 2;
}` } },
    { t: 'tip', html: 'Le motif magique pour une galerie qui s’adapte toute seule, sans media query : <code>grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));</code>. Traduction : « autant de colonnes d’au moins 150 px que possible, qui se partagent le reste ». Et pour t’entraîner à placer des éléments, file jouer à <a href="#c-grid">La chatterie Grid</a>.' },
    { t: 'cards', items: [
      { title: 'Flexbox', color: '#ff7a45', html: 'Une dimension. Le <b>contenu</b> décide de la taille. Idéal pour une barre de menu, une rangée de boutons, l’intérieur d’une carte, une icône à côté d’un libellé.' },
      { title: 'Grid', color: '#6ec6ff', html: 'Deux dimensions. La <b>grille</b> décide. Idéal pour la mise en page d’une page, une galerie, un tableau de bord : tout ce qui s’aligne en lignes ET en colonnes.' },
      { title: 'Les deux', color: '#3fd8b0', html: 'On les combine tout le temps : une grille pour la page, du flex dans chaque carte.' },
    ] },
    { t: 'ux', html: 'Les <i>layout grids</i> de Figma (12 colonnes, gouttière, marges) se traduisent par <code>grid-template-columns: repeat(12, 1fr)</code>, un <code>column-gap</code> et un <code>padding</code> sur le conteneur. Figma propose aussi un auto layout en mode <i>Grid</i>, calqué sur CSS Grid. Donne au dev tes colonnes et tes gouttières pour chaque breakpoint : c’est exactement ce qu’il va coder.' },
    { t: 'dev', html: 'On entend « c’est une grille 12 colonnes », « mets-le en span 2 », « une grille en auto-fill », « les zones » (<i>template areas</i>). Et la question qui revient : « flex ou grid ? ». Réponse courte : grid quand tu penses en lignes ET colonnes, flex pour aligner une suite d’éléments.' },
  ],
});

/* ---------- 11. Responsive ---------- */
L.push({
  id: 'css-responsive', title: 'Le responsive design', minutes: 15,
  summary: 'Une seule page qui s’adapte du téléphone au grand écran : viewport, media queries, mobile-first, clamp().',
  blocks: [
    { t: 'p', html: 'Ta page sera vue sur un téléphone de 360 px comme sur un écran de 2 500 px. Le [[responsive|responsive design]], c’est une seule page HTML dont le CSS <b>s’adapte</b> à la place disponible. Fais glisser le curseur :' },
    { t: 'widget', name: 'css-resp' },
    { t: 'h', text: 'Étape 0 : la balise viewport' },
    { t: 'p', html: 'Sans elle, les navigateurs mobiles affichent la page comme sur un écran d’ordinateur d’environ 980 px de large, puis la rétrécissent : tout devient minuscule. Elle se place dans le <code>&lt;head&gt;</code> de chaque page :' },
    { t: 'code', lang: 'html', code: `<meta name="viewport" content="width=device-width, initial-scale=1">` },
    { t: 'h', text: 'Les media queries' },
    { t: 'p', html: 'Une [[media query]] applique des règles <b>seulement si</b> une condition est vraie, le plus souvent sur la largeur de la fenêtre :' },
    { t: 'code', lang: 'css', code: `/* Toujours appliqué : la version mobile */
.cartes {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* À partir de 700 px de large : côte à côte */
@media (min-width: 700px) {
  .cartes {
    flex-direction: row;
  }
}

/* Écriture moderne, équivalente */
@media (width >= 700px) {
  .cartes { flex-direction: row; }
}` },
    { t: 'h', text: 'Mobile-first' },
    { t: 'p', html: 'On écrit d’abord le CSS du <b>petit écran</b>, sans media query, puis on <b>ajoute</b> des règles pour les écrans plus larges avec <code>min-width</code>. C’est le [[mobile-first]]. Pourquoi ? La version mobile est la plus simple (souvent une seule colonne) : on enrichit au lieu de défaire. L’inverse (<code>max-width</code>, « desktop-first ») existe, mais oblige à annuler beaucoup de styles.' },
    { t: 'quiz', q: 'Dans une approche mobile-first, quelle media query ajoute une mise en page à 3 colonnes pour les grands écrans ?', choices: ['<code>@media (max-width: 1024px)</code>', '<code>@media (min-width: 1024px)</code>', '<code>@media (width: 1024px)</code>', '<code>@media screen</code>'], answer: 1, explain: '<code>min-width: 1024px</code> = « à partir de 1024 px de large ». La base (sans media query) reste la version mobile.' },
    { t: 'ux', title: 'Tes frames Figma sont des breakpoints', html: 'Quand tu livres une maquette mobile (360 ou 390 px), tablette (768 px) et desktop (1280 ou 1440 px), le dev en tire ses [[breakpoint|breakpoints]] : les largeurs où la mise en page change. Mais la page doit rester belle <b>entre</b> ces largeurs ! Indique ce qui est fluide (« la grille s’étire ») et ce qui est plafonné (« le texte ne dépasse pas 680 px »). Idéalement, un breakpoint se place là où le contenu « casse », pas sur la taille d’un appareil précis.' },
    { t: 'ex', id: 'ex1', kind: 'web', title: 'Côte à côte sur grand écran',
      task: 'En mobile-first, les cartes sont empilées par défaut. Ajoute une media query <code>(min-width: 700px)</code> qui les met <b>côte à côte</b> (<code>flex-direction: row</code>). Redimensionne ensuite ta fenêtre pour voir le changement !',
      html: `<div class="cartes">
  <div class="carte">Adopter</div>
  <div class="carte">Parrainer</div>
  <div class="carte">Devenir bénévole</div>
</div>`,
      css: `/* Version mobile (par défaut) */
.cartes {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.carte {
  padding: 20px;
  background: #fff3ea;
  border: 2px solid #2a1a33;
  border-radius: 12px;
  font: bold 16px sans-serif;
}

/* Ta media query ici */
`, edit: ['css'],
      checks: [
        { label: 'Une media query min-width existe, vers 700px', test: u => { const b = bpOf(u.src.css); return b !== null && b >= 600 && b <= 800; } },
        { label: 'La version mobile (hors media query) reste en colonne', test: u => /\.cartes\s*\{[^}]*flex-direction\s*:\s*column/.test(String(u.src.css).split(/@media/)[0]) },
        { label: 'Les cartes sont empilées sous le breakpoint et côte à côte au-dessus', test: u => { const b = bpOf(u.src.css); if (b === null) return false; const c = u.$$('.carte').map(x => u.rect(x)); if (matchMedia(`(min-width: ${b}px)`).matches) return near(c[0].top, c[2].top, 1) && c[1].left > c[0].right; return /@media[^{]*\{[\s\S]*flex-direction\s*:\s*row/.test(u.src.css) && c[1].top > c[0].bottom; } },
      ],
      hint: '<code>@media (min-width: 700px) { .cartes { … } }</code> : attention aux deux paires d’accolades.',
      solution: { css: `/* Version mobile (par défaut) */
.cartes {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.carte {
  padding: 20px;
  background: #fff3ea;
  border: 2px solid #2a1a33;
  border-radius: 12px;
  font: bold 16px sans-serif;
}

/* Écrans de 700 px et plus */
@media (min-width: 700px) {
  .cartes {
    flex-direction: row;
  }
}` } },
    { t: 'h', text: 'Des tailles fluides : max-width, min(), clamp()' },
    { t: 'code', lang: 'css', code: `/* Des images qui ne débordent jamais de leur conteneur */
img {
  max-width: 100%;
  height: auto;
}

/* Un conteneur fluide, mais jamais plus large que 60rem */
.contenu {
  width: min(100% - 32px, 60rem);
  margin-inline: auto;
}

/* Un titre qui grandit avec l'écran, entre 2rem et 3.5rem */
h1 {
  font-size: clamp(2rem, 1rem + 4vw, 3.5rem);
}` },
    { t: 'p', html: '<code>min(A, B)</code> prend la plus petite des deux valeurs ; <code>clamp(MIN, IDÉAL, MAX)</code> borne une valeur idéale (souvent liée à la largeur d’écran) entre un minimum et un maximum. Une seule ligne remplace plusieurs media queries pour une typographie fluide.' },
    { t: 'ex', id: 'ex2', kind: 'web', title: 'Fluide sans media query',
      task: 'Cet article fait 600 px de large en dur : sur un téléphone, il déborde. Rends-le fluide :<ul><li><code>.article</code> : remplace la largeur par <code>min(100%, 600px)</code> ;</li><li>l’image : remplace ses deux déclarations par <code>max-width: 100%</code> et <code>height: auto</code> ;</li><li>le titre : une taille fluide avec <code>clamp()</code>, entre <code>1.5rem</code> et <code>2.5rem</code> (par exemple <code>clamp(1.5rem, 5vw, 2.5rem)</code>).</li></ul>',
      html: `<article class="article">
  <h1>Bien accueillir son chat</h1>
  <img src="ulysse.jpg" alt="Ulysse dans son panier">
  <p>Les premiers jours, laisse-lui un coin calme avec sa litière, son eau et un carton.</p>
</article>`,
      css: `.article {
  width: 600px;
  font-family: sans-serif;
}

.article img {
  width: 600px;
  max-width: none;
}

h1 {
  font-size: 40px;
}`, edit: ['css'],
      checks: [
        { label: 'L’article utilise min() et ne dépasse pas de l’aperçu', test: u => u.has(/width\s*:\s*min\(/) && u.rect(u.$('.article')).width <= u.rect(u.root).width + 0.5 },
        { label: 'L’image est fluide (max-width: 100%, height: auto)', test: u => { const i = u.$('img'); return u.css(i, 'max-width') === '100%' && u.has(/height\s*:\s*auto/) && u.rect(i).width <= u.rect(u.$('.article')).width + 0.5; } },
        { label: 'Le titre utilise clamp(), entre 24 et 40px', test: u => { const f = u.px(u.$('h1'), 'font-size'); return u.has(/font-size\s*:\s*clamp\(/) && f >= 24 && f <= 40; } },
      ],
      hint: '<code>width: min(100%, 600px);</code> ; pour l’image, supprime <code>width</code> et <code>max-width: none</code> ; pour le titre, <code>font-size: clamp(1.5rem, 5vw, 2.5rem);</code>.',
      solution: { css: `.article {
  width: min(100%, 600px);
  font-family: sans-serif;
}

.article img {
  max-width: 100%;
  height: auto;
}

h1 {
  font-size: clamp(1.5rem, 5vw, 2.5rem);
}` } },
    { t: 'tip', html: 'Pour tester : dans les DevTools, le mode appareil (icône téléphone-tablette, ou <kbd>Ctrl</kbd> + <kbd>Maj</kbd> + <kbd>M</kbd>) affiche la page à n’importe quelle largeur. Ou tout simplement : redimensionne la fenêtre de ton navigateur.' },
    { t: 'dev', html: 'Les devs parlent de <b>breakpoints</b> (« on casse à 768 »), de <b>mobile-first</b>, de <b>typo fluide</b> (avec clamp). Tu entendras aussi les <b>container queries</b> (<code>@container</code>) : comme une media query, mais qui regarde la largeur du <i>conteneur</i> au lieu de la fenêtre. Idéal pour une carte qui doit s’adapter selon qu’on la pose dans une colonne étroite ou large. Le simulateur plus haut les utilise d’ailleurs en coulisses, pour faire comme si l’écran changeait de taille.' },
  ],
});

/* ---------- 12. Transitions & animations ---------- */
L.push({
  id: 'css-animations', title: 'Transitions et animations', minutes: 13,
  summary: 'Faire bouger l’interface avec douceur : transform, transition, @keyframes, et respect des préférences.',
  blocks: [
    { t: 'p', html: 'Le mouvement guide l’œil : un bouton qui réagit, un menu qui glisse, un chargement qui tourne. En CSS, deux outils : les [[transition|transitions]] (passer en douceur d’un état à un autre) et les [[animation CSS|animations]] (des séquences qui se jouent toutes seules). Mais d’abord, l’outil qui fait bouger : <code>transform</code>.' },
    { t: 'h', text: 'transform : bouger sans déranger' },
    { t: 'p', html: '<code>transform</code> déplace, agrandit ou fait tourner une boîte <b>sans toucher au flux</b> : les voisins ne bougent pas d’un pixel. Les fonctions principales : <code>translate(x, y)</code>, <code>scale(1.1)</code>, <code>rotate(15deg)</code>.' },
    { t: 'demo', html: `<div class="rang">
  <img class="a" src="yuna.png" alt="">
  <img class="b" src="grisette.jpg" alt="">
  <img class="c" src="plume.jpg" alt="">
</div>`, css: `.rang {
  padding: 20px 10px;
}
.rang img {
  width: 80px;
  border: 3px solid #2a1a33;
  border-radius: 16px;
}
.a { transform: translateY(-10px); }
.b { transform: scale(1.2); }
.c { transform: rotate(-12deg); }`, height: 150 },
    { t: 'h', text: 'transition : entre deux états' },
    { t: 'code', lang: 'css', code: `.bouton {
  background: #ff7a45;
  transition: background-color 0.2s ease, transform 0.2s ease;
  /*          propriété        durée courbe */
}
.bouton:hover {
  background: #ffc847;
  transform: translateY(-3px);
}` },
    { t: 'demo', html: `<button class="bouton">Adopter Yuna</button>`, css: `.bouton {
  background: #ff7a45;
  border: 2px solid #2a1a33;
  border-radius: 99px;
  padding: 12px 24px;
  font: bold 16px sans-serif;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}
.bouton:hover {
  background: #ffc847;
  transform: translateY(-3px);
}`, caption: 'Survole le bouton. Puis remplace <code>0.2s</code> par <code>2s</code> pour bien voir la transition, ou essaie la courbe <code>linear</code>.', height: 110 },
    { t: 'table', head: ['Courbe (timing function)', 'Effet', 'Pour…'], rows: [
      ['<code>ease</code> (défaut)', 'accélère vite, puis ralentit en douceur', 'la plupart des cas'],
      ['<code>ease-out</code>', 'ralentit à l’arrivée', 'ce qui <b>entre</b> à l’écran (menu, toast)'],
      ['<code>ease-in</code>', 'accélère au départ', 'ce qui <b>sort</b> de l’écran'],
      ['<code>ease-in-out</code>', 'lent, rapide, lent', 'un déplacement d’un point à un autre'],
      ['<code>linear</code>', 'vitesse constante', 'une rotation de chargement'],
      ['<code>cubic-bezier(…)</code>', 'courbe sur mesure', 'reproduire une courbe de ta maquette'],
    ] },
    { t: 'ex', id: 'ex1', kind: 'web', title: 'Un bouton qui réagit en douceur',
      task: '<ul><li>au survol, le bouton monte de <code>4px</code> : ajoute <code>transform: translateY(-4px)</code> dans la règle <code>:hover</code> ;</li><li>le changement de fond et le mouvement se font en douceur : une <code>transition</code> de <code>0.2s</code> sur <code>.bouton</code> (et pas dans <code>:hover</code>, sinon l’effet ne joue qu’à l’aller).</li></ul>',
      html: `<button class="bouton">Adopter Yuna</button>`,
      css: `.bouton {
  background: #ff7a45;
  border: 2px solid #2a1a33;
  border-radius: 99px;
  padding: 12px 24px;
  font: bold 16px sans-serif;
  cursor: pointer;
}

.bouton:hover {
  background: #ffc847;
}`, edit: ['css'], previewHeight: 120,
      checks: [
        { label: 'Au survol, le bouton monte (translateY négatif)', test: u => u.has(/\.bouton\s*:hover\s*\{[^}]*transform\s*:\s*translate(y\(\s*-|\(\s*0(px)?\s*,\s*-)\s*\d/i) },
        { label: 'Le bouton a une transition d’environ 0.2s', test: u => { const d = u.css(u.$('.bouton'), 'transition-duration').split(',').map(parseFloat); return d.some(x => x >= 0.1 && x <= 0.5); } },
        { label: 'La transition est déclarée sur .bouton, pas seulement dans :hover', test: u => /\.bouton\s*\{[^}]*transition\s*:/.test(u.src.css) },
      ],
      hint: 'Dans <code>.bouton</code> : <code>transition: background-color 0.2s, transform 0.2s;</code> (ou plus simplement <code>transition: 0.2s;</code>).',
      solution: { css: `.bouton {
  background: #ff7a45;
  border: 2px solid #2a1a33;
  border-radius: 99px;
  padding: 12px 24px;
  font: bold 16px sans-serif;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.bouton:hover {
  background: #ffc847;
  transform: translateY(-4px);
}` } },
    { t: 'h', text: '@keyframes : des animations autonomes' },
    { t: 'demo', html: `<img class="chat" src="yuna.png" alt="Yuna qui ronronne">`, css: `@keyframes ronron {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.08) rotate(-3deg); }
  100% { transform: scale(1); }
}

.chat {
  width: 120px;
  border: 3px solid #2a1a33;
  border-radius: 50%;
  animation: ronron 1.5s ease-in-out infinite;
  /*         nom    durée courbe      répétitions */
}`, caption: 'On décrit les étapes clés (keyframes) en pourcentage, le navigateur calcule tout ce qu’il y a entre.', height: 160 },
    { t: 'warn', title: 'Tout le monde n’aime pas que ça bouge', html: 'Certaines personnes (troubles vestibulaires, migraines, épilepsie) activent « Réduire les animations » dans leur système. Respecte ce réglage avec la media query <code>prefers-reduced-motion</code> :' },
    { t: 'code', lang: 'css', code: `@media (prefers-reduced-motion: reduce) {
  .chat {
    animation: none;
  }
}` },
    { t: 'ex', id: 'ex2', kind: 'web', title: 'Yuna respire',
      task: '<ul><li>crée une animation <code>@keyframes respire</code> qui fait passer <code>transform</code> de <code>scale(1)</code> à <code>scale(1.1)</code> puis revient (étapes 0 %, 50 %, 100 %) ;</li><li>applique-la à <code>.chat</code> : durée <code>2s</code>, répétée à l’infini (<code>infinite</code>) ;</li><li>ajoute une media query <code>(prefers-reduced-motion: reduce)</code> qui coupe l’animation.</li></ul>',
      html: `<img class="chat" src="yuna.png" alt="Yuna qui dort">`,
      css: `.chat {
  width: 140px;
  border: 4px solid #2a1a33;
  border-radius: 50%;
}

/* 1. Écris @keyframes respire */

/* 2. Applique l'animation à .chat */

/* 3. Respecte prefers-reduced-motion */
`, edit: ['css'], previewHeight: 200,
      checks: [
        { label: 'Les @keyframes respire existent et utilisent scale', test: u => u.has(/@keyframes\s+respire\s*\{[\s\S]*scale\(/) },
        { label: 'L’animation respire est appliquée à .chat', test: u => reduced() ? /\.chat\s*\{[^}]*animation(-name)?\s*:[^;}]*respire/.test(u.src.css) : u.css(u.$('.chat'), 'animation-name') === 'respire' },
        { label: 'Durée 2s, répétée à l’infini', test: u => reduced() ? /\.chat\s*\{[^}]*animation[^;}]*\b2s\b[^;}]*infinite|\.chat\s*\{[^}]*animation[^;}]*infinite[^;}]*\b2s\b/.test(u.src.css) : u.css(u.$('.chat'), 'animation-duration') === '2s' && u.css(u.$('.chat'), 'animation-iteration-count') === 'infinite' },
        { label: 'Les préférences de mouvement sont respectées', test: u => u.has(/@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)\s*\{[\s\S]*animation(-name)?\s*:\s*none/) },
      ],
      hint: 'Inspire-toi de la démo juste au-dessus : même structure, autre nom, autres valeurs. Pour le 3, recopie le modèle donné juste sous l’encadré « Tout le monde n’aime pas que ça bouge ».',
      solution: { css: `.chat {
  width: 140px;
  border: 4px solid #2a1a33;
  border-radius: 50%;
}

/* 1. Écris @keyframes respire */
@keyframes respire {
  0%   { transform: scale(1); }
  50%  { transform: scale(1.1); }
  100% { transform: scale(1); }
}

/* 2. Applique l'animation à .chat */
.chat {
  animation: respire 2s ease-in-out infinite;
}

/* 3. Respecte prefers-reduced-motion */
@media (prefers-reduced-motion: reduce) {
  .chat {
    animation: none;
  }
}` } },
    { t: 'tip', html: 'Pour des animations fluides, anime de préférence <code>transform</code> et <code>opacity</code> : le navigateur les gère sans recalculer la mise en page. Animer <code>width</code>, <code>top</code> ou <code>margin</code> peut saccader, surtout sur mobile.' },
    { t: 'ux', html: 'Les animations de prototype Figma (Smart Animate, courbes <i>Ease out</i> ou <i>Spring</i>, durées en ms) se traduisent en <code>transition</code> et <code>animation</code>. Donne au dev la durée, la courbe, et ce qui bouge. Repères : 100 à 200 ms pour le retour d’un bouton, 200 à 400 ms pour un panneau qui s’ouvre ; au-delà, l’interface paraît lente.' },
    { t: 'dev', html: 'On parle de « micro-interactions », d’<i>easing</i> (la courbe), de durée, de <i>keyframes</i>. Pour des animations complexes (séquences, ressorts physiques), les devs utilisent parfois une bibliothèque JavaScript (GSAP, Motion). Pour animer le passage d’une page à l’autre, il existe aussi l’API <i>View Transitions</i>.' },
  ],
});

/* =====================================================================
   Chapitre, lexique, antisèche
   ===================================================================== */
PB.chapter({
  id: 'css', order: 20, glyph: '#{ }', color: '#6ec6ff',
  title: 'CSS',
  subtitle: 'Couleurs, typo, boîtes, Flexbox, Grid et responsive.',
  intro: 'Le CSS habille le HTML : couleurs, typographie, espacements, mise en page. On repart de zéro, jusqu’à Flexbox, Grid, le responsive et les animations, avec à chaque étape le lien avec tes réflexes de designer.',
  lessons: L,
});

PB.terms([
  { term: 'CSS', cat: 'CSS', also: ['Cascading Style Sheets', 'feuille de style', 'stylesheet'], def: '<i>Cascading Style Sheets</i>, « feuilles de style en cascade » : le langage qui décrit l’apparence d’une page (couleurs, polices, espacements, mise en page). Il s’écrit en général dans un fichier <code>.css</code> relié par <code>&lt;link&gt;</code>.', say: '« C’est juste du CSS » = c’est un changement d’apparence, sans toucher à la logique.' },
  { term: 'Règle CSS', cat: 'CSS', also: ['règle', 'rule'], def: 'Un sélecteur suivi d’un bloc de déclarations entre accolades : <code>h1 { color: red; }</code>. Une feuille de style est une liste de règles.' },
  { term: 'Sélecteur', cat: 'CSS', also: ['selector', 'sélecteurs'], def: 'La partie d’une règle qui désigne les éléments visés : <code>p</code>, <code>.carte</code>, <code>#menu</code>, <code>.menu a</code>…' },
  { term: 'Déclaration', cat: 'CSS', also: ['propriété CSS', 'déclarations'], def: 'Une paire <code>propriété: valeur;</code> à l’intérieur d’une règle. La propriété dit ce qu’on change, la valeur comment.' },
  { term: 'Pseudo-classe', cat: 'CSS', also: [':hover', ':focus', 'pseudo-classes'], def: 'Un mot-clé après <code>:</code> qui vise un élément selon son état ou sa position : <code>:hover</code>, <code>:focus-visible</code>, <code>:nth-child(2)</code>.', say: '« Il manque le style du :focus » = l’état clavier n’est pas dessiné.' },
  { term: 'Pseudo-élément', cat: 'CSS', also: ['::before', '::after', 'pseudo-éléments'], def: 'Une partie « virtuelle » d’un élément, après <code>::</code> : <code>::before</code> et <code>::after</code> ajoutent une boîte décorative, <code>::placeholder</code> stylise le texte d’exemple d’un champ.' },
  { term: 'Cascade', cat: 'CSS', def: 'L’algorithme qui départage les déclarations en conflit sur un même élément : importance (<code>!important</code>), style inline, spécificité, puis ordre d’écriture.', say: '« Ça se fait écraser par une autre règle » = un problème de cascade.' },
  { term: 'Spécificité', cat: 'CSS', also: ['specificity'], def: 'Le « poids » d’un sélecteur, compté en trois colonnes : ids, classes (et pseudo-classes, attributs), balises. Le plus spécifique gagne ; à égalité, le dernier écrit.', say: '« Ta règle n’est pas assez spécifique. »' },
  { term: 'Héritage', cat: 'CSS', also: ['inherit', 'hériter'], def: 'Certaines propriétés (surtout celles du texte : <code>color</code>, <code>font-family</code>…) se transmettent automatiquement aux éléments enfants. Le mot-clé <code>inherit</code> force l’héritage.' },
  { term: '!important', cat: 'CSS', also: ['important'], def: 'Un marqueur qui fait passer une déclaration devant toutes les autres. À éviter : il rend les styles très difficiles à surcharger ensuite.', say: '« Pas de !important dans le code, s’il te plaît. »' },
  { term: 'Variable CSS', cat: 'CSS', also: ['custom property', 'variables CSS', 'custom properties', 'var()'], def: 'Une valeur nommée, déclarée une fois (<code>--marque: #ff7a45;</code>) et réutilisée avec <code>var(--marque)</code>. La traduction directe des design tokens.', say: '« On passe les tokens en custom properties. »' },
  { term: 'Contraste', cat: 'CSS', also: ['ratio de contraste', 'WCAG'], def: 'Le rapport de luminosité entre un texte et son fond. Les WCAG demandent au moins 4,5:1 pour le texte courant et 3:1 pour le gros texte et les éléments d’interface.' },
  { term: 'rem', cat: 'CSS', also: ['em', 'unité relative', 'unités'], def: 'Unité relative à la taille de texte de la racine (16 px par défaut) : <code>1.5rem</code> = 24 px. <code>em</code>, elle, se rapporte à la taille de texte de l’élément (ou de son parent pour <code>font-size</code>).' },
  { term: 'Modèle de boîte', cat: 'CSS', also: ['box model'], def: 'Chaque élément est une boîte en quatre couches : contenu, padding, bordure, marge.' },
  { term: 'Padding', cat: 'CSS', also: ['marge intérieure', 'rembourrage'], def: 'L’espace <b>intérieur</b> d’une boîte, entre son contenu et sa bordure. Il prend la couleur de fond.' },
  { term: 'Marge', cat: 'CSS', also: ['margin', 'marges'], def: 'L’espace <b>extérieur</b> d’une boîte, qui repousse ses voisins. Les marges verticales qui se touchent fusionnent (<i>margin collapse</i>).' },
  { term: 'box-sizing', cat: 'CSS', also: ['border-box', 'content-box'], def: 'Décide si <code>width</code> compte seulement le contenu (<code>content-box</code>, par défaut) ou aussi le padding et la bordure (<code>border-box</code>, le réglage que tout le monde met).' },
  { term: 'Flux normal', cat: 'CSS', also: ['flux', 'normal flow', 'display'], def: 'La façon dont le navigateur range les boîtes sans mise en page particulière : les blocs les uns sous les autres, les éléments inline à la suite dans le texte.' },
  { term: 'z-index', cat: 'CSS', also: ['contexte d’empilement', 'stacking context'], def: 'L’ordre d’empilement des boîtes qui se chevauchent : la plus grande valeur passe devant. Ne marche que sur un élément positionné ou un enfant de flex et de grid.' },
  { term: 'Flexbox', cat: 'CSS', also: ['flex', 'display: flex'], def: 'Le mode de mise en page qui range des éléments sur un axe (rangée ou colonne), avec alignement et partage de la place. L’équivalent de l’auto layout de Figma.', say: '« Mets-les en flex avec un gap de 16. »' },
  { term: 'Grid', cat: 'CSS', also: ['CSS Grid', 'grille', 'display: grid'], def: 'Le mode de mise en page en deux dimensions : on définit des colonnes et des rangées (souvent en <code>fr</code>, des fractions de l’espace libre) puis on y place les éléments.', say: '« Une grille 12 colonnes, et la carte vedette en span 2. »' },
  { term: 'Media query', cat: 'CSS', also: ['media queries', '@media'], def: 'Un bloc de CSS appliqué seulement si une condition est vraie, souvent la largeur de la fenêtre : <code>@media (min-width: 700px) { … }</code>.' },
  { term: 'Breakpoint', cat: 'CSS', also: ['breakpoints', 'point de rupture'], def: 'Une largeur d’écran à partir de laquelle la mise en page change (par exemple 600 px, 1000 px). Souvent calquée sur les frames de la maquette.', say: '« On casse à 768. »' },
  { term: 'Mobile-first', cat: 'CSS', def: 'Écrire d’abord le CSS du petit écran, puis ajouter des règles pour les écrans plus larges avec des media queries <code>min-width</code>.' },
  { term: 'Responsive', cat: 'CSS', also: ['responsive design', 'adaptatif'], def: 'Une page qui s’adapte à toutes les tailles d’écran avec un seul HTML : grilles fluides, images fluides, media queries.' },
  { term: 'Transition', cat: 'CSS', also: ['transitions'], def: 'Le passage en douceur d’une valeur à une autre quand un état change (survol, focus…) : <code>transition: transform 0.2s ease;</code>.' },
  { term: 'Animation CSS', cat: 'CSS', also: ['@keyframes', 'keyframes', 'animations'], def: 'Une séquence décrite par des étapes clés (<code>@keyframes</code>) et jouée toute seule avec la propriété <code>animation</code> : durée, courbe, répétitions.' },
]);

PB.memo({ title: 'CSS : l’essentiel', color: '#6ec6ff', rows: [
  ['sélecteur { propriété: valeur; }', 'Une règle CSS'],
  ['<link rel="stylesheet" href="style.css">', 'Relier le fichier CSS (dans le head)'],
  ['p   .classe   #id', 'Balise, classe, id'],
  ['.a .b   .a > .b', 'Descendant ; enfant direct'],
  ['.a.b   h1, h2', 'Les deux classes à la fois ; groupe'],
  [':hover  :focus-visible  :nth-child(2n)', 'États et positions (pseudo-classes)'],
  ['::before { content: ""; }', 'Boîte décorative (pseudo-élément)'],
  ['id > classe > balise', 'Spécificité ; à égalité, la dernière règle gagne'],
  ['--marque: #ff7a45;  var(--marque)', 'Variable CSS (token)'],
  ['rgb(42 26 51 / 50%)', 'Couleur semi-transparente'],
  ['rem  em  %  vw', 'Racine ; texte ; parent ; fenêtre'],
  ['margin  border  padding', 'Extérieur ; contour ; intérieur'],
  ['box-sizing: border-box', 'width inclut padding et bordure'],
  ['margin: 0 auto', 'Centrer une boîte qui a une largeur'],
  ['display: none / inline-block', 'Retirer ; dans le texte mais avec une taille'],
  ['parent relative + enfant absolute', 'Placer un élément dans un coin'],
  ['position: sticky; top: 0;', 'Collé en haut au défilement'],
  ['@media (min-width: 700px) { }', 'Styles pour les écrans de 700 px et plus'],
  ['clamp(1.5rem, 5vw, 2.5rem)', 'Valeur fluide bornée'],
  ['transition: transform .2s ease', 'Changement d’état en douceur'],
  ['@media (prefers-reduced-motion: reduce)', 'Couper les animations si demandé'],
] });
PB.memo({ title: 'Flexbox & Grid', color: '#3fd8b0', rows: [
  ['display: flex', 'Active Flexbox sur le parent'],
  ['flex-direction: row | column', 'Sens de l’axe principal'],
  ['justify-content: space-between', 'Répartition sur l’axe principal'],
  ['align-items: center', 'Alignement sur l’axe secondaire'],
  ['flex-wrap: wrap', 'Passage à la ligne'],
  ['gap: 16px', 'Espace entre les éléments (flex et grid)'],
  ['flex: 1', 'L’enfant prend sa part de la place libre'],
  ['order: -1   align-self: flex-end', 'Réordonner ; aligner un seul enfant'],
  ['display: flex; justify-content: center; align-items: center;', 'Centrage parfait'],
  ['display: grid', 'Active Grid sur le parent'],
  ['grid-template-columns: repeat(3, 1fr)', '3 colonnes égales'],
  ['grid-column: 1 / 3   span 2', 'De la ligne 1 à 3 ; sur 2 cases'],
  ['grid-template-areas: "a a" "b c"', 'Mise en page dessinée avec des noms'],
  ['grid-area: a', 'Placer un enfant dans la zone a'],
  ['repeat(auto-fill, minmax(150px, 1fr))', 'Galerie qui s’adapte toute seule'],
] });
})();
