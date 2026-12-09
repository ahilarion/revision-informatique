/* Chapitre 50 : Bibliothèques & frameworks front — état, jQuery, composants, React/Vue/Angular, comparatif. */
(function () {
const { esc } = PB;

/* ---------- styles propres au chapitre (préfixe fw-) ---------- */
const st = document.createElement('style');
st.textContent = `
.fw-box{border:1px solid var(--line);border-radius:14px;background:var(--card);padding:14px;display:grid;gap:14px}
.fw-chips{display:flex;gap:6px;flex-wrap:wrap}
.fw-chips .chip{min-height:44px}
.fw-two{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:14px;align-items:start}
@media(max-width:760px){.fw-two{grid-template-columns:minmax(0,1fr)}}
.fw-app{border:1.5px solid #1d1a1f38;border-radius:14px;overflow:hidden;background:var(--bg)}
.fw-bar{display:flex;justify-content:space-between;align-items:center;gap:8px;background:#ff8a65;color:#1d1a1f;padding:8px 12px;font-weight:700;border-bottom:1.5px solid #1d1a1f38}
.fw-badge{display:inline-flex;align-items:center;gap:6px;background:#fff;border:1.5px solid #1d1a1f38;border-radius:999px;padding:2px 10px;font-size:14px}
.fw-badge b{display:inline-grid;place-items:center;min-width:24px;height:24px;border-radius:999px;background:#1d1a1f;color:#fff;font-size:13px}
.fw-cats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:10px}
.fw-cat{border:1px solid var(--line);background:var(--card);border-radius:12px;padding:6px;display:grid;gap:4px;justify-items:center;text-align:center;font-weight:700;font-size:14px;min-width:0}
.fw-cat img{width:100%;max-width:84px;aspect-ratio:1;border-radius:10px;border:1.5px solid #1d1a1f38}
.fw-heart{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:44px;min-width:44px;padding:4px 8px;border-radius:999px;border:1px solid var(--line-strong);background:var(--card);color:var(--ink);font:700 13px var(--text);cursor:pointer}
.fw-heart svg{width:20px;height:20px}
.fw-heart svg path{fill:transparent;stroke:currentColor;stroke-width:2}
.fw-heart[aria-pressed=true]{background:var(--pink-bg);border-color:var(--pink)}
.fw-heart[aria-pressed=true] svg path{fill:#ff6f91;stroke:#1d1a1f}
.fw-fav{padding:0 12px 12px;font-size:15px}
.fw-fav ul{margin:4px 0 0;padding-left:1.2em}
.fw-fav p{margin:4px 0 0;color:var(--soft)}
.fw-alert{border-radius:12px;padding:10px 12px;font-weight:700;font-size:15px}
.fw-alert.bad{background:var(--pink-bg);border:2px solid var(--pink)}
.fw-alert.good{background:var(--mint-bg);border:2px solid var(--mint)}
.fw-state{font:14px/1.5 var(--mono);background:var(--code-bg);color:var(--code-ink);border-radius:12px;padding:10px 12px;border:1px solid #0f0d12;overflow-x:auto;white-space:pre}
.fw-state .lbl{display:block;font:700 12px var(--text);color:#cdc7bf;margin-bottom:2px;white-space:normal}
.fw-flash{animation:fwflash .6s}
@keyframes fwflash{from{box-shadow:0 0 0 4px #ffc847}to{box-shadow:0 0 0 0 transparent}}
.fw-formula{font:600 clamp(28px,7vw,46px) var(--display);text-align:center;padding:18px;border:1.5px dashed var(--line-strong);border-radius:14px;background:var(--card2)}
.fw-formula span{color:var(--tang-d)}
.fw-bowl{display:grid;grid-template-columns:110px minmax(0,1fr);gap:12px;align-items:center}
.fw-bowl svg.cat{width:100px;height:auto}
.fw-bowl .msg{font:600 19px var(--display)}
.fw-bowlsvg{width:100%;max-width:260px;height:auto;display:block}
.fw-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.fw-hist{display:flex;gap:6px;flex-wrap:wrap}
.fw-hist button{font:13px var(--mono);border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;padding:6px 8px;min-height:44px;cursor:pointer}
.fw-hist button[aria-current=true]{border-color:var(--ink);background:var(--sun-bg)}
.fw-props{background:var(--card2);border:1px solid var(--line);border-radius:14px;padding:12px;display:grid;gap:10px;align-content:start}
.fw-props h4{display:flex;align-items:center;gap:8px;margin:0;font-size:16px}
.fw-props label,.fw-props .fw-lab{display:grid;gap:4px;font-weight:700;font-size:13.5px;color:var(--soft)}
.fw-props input[type=text],.fw-props select{font:600 15px var(--text);min-height:44px;border:1px solid var(--line);border-radius:10px;padding:6px 10px;background:var(--card);color:var(--ink)}
.fw-props .fw-check{display:flex;grid-template-columns:none;align-items:center;gap:10px;color:var(--ink);font-size:15px;min-height:44px;cursor:pointer}
.fw-props .fw-check input{width:22px;height:22px;accent-color:#9747ff}
.fw-seg{display:flex;gap:4px;flex-wrap:wrap}
.fw-seg button{flex:1 1 auto;min-height:44px;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;font:700 14px var(--text);cursor:pointer;padding:4px 10px}
.fw-seg button[aria-pressed=true]{border-color:#9747ff;background:color-mix(in srgb,#9747ff 18%,var(--card))}
.fw-inst{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:10px;align-items:start}
.fw-card{position:relative;border:1.5px solid #1d1a1f38;border-radius:14px;background:var(--card);padding:10px;display:grid;gap:6px;justify-items:center;text-align:center}
.fw-card img{width:110px;height:110px;border-radius:14px;border:1.5px solid #1d1a1f38}
.fw-card h5{margin:0;font:600 20px var(--display)}
.fw-card p{margin:0;font-size:14px;color:var(--soft)}
.fw-card.v-urgent{border-color:var(--pink);box-shadow:0 0 0 3px var(--pink-bg)}
.fw-card.v-compact{grid-template-columns:56px minmax(0,1fr);justify-items:start;text-align:left;align-items:center}
.fw-card.v-compact img{width:56px;height:56px;grid-row:span 2}
.fw-card.v-compact .fw-acts{grid-column:1 / -1}
.fw-new{position:absolute;top:-10px;right:10px;background:#ffc847;color:#1d1a1f;border:1.5px solid #1d1a1f38;border-radius:999px;font:700 12px var(--text);padding:1px 8px}
.fw-urg{background:var(--pink-bg);color:var(--ink);border-radius:999px;font:700 12px var(--text);padding:1px 8px}
.fw-acts{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
.fw-cap{font-size:13.5px;color:var(--soft);font-weight:700}
.fw-figma{display:inline-block;width:18px;height:18px}
.fw-scn{border:1px solid var(--line);border-radius:14px;padding:12px;display:grid;gap:8px;background:var(--card)}
.fw-scn h4{margin:0;font-size:17px}
.fw-scn .fw-seg button.good{border-color:var(--mint);background:var(--mint-bg)}
.fw-scn .fw-seg button.bad{border-color:var(--pink);background:var(--pink-bg)}
.fw-scn .expl{background:var(--card2);border-radius:10px;padding:8px 12px;font-size:15px}
.fw-tree{width:100%;height:auto;display:block;max-width:680px}
@media(max-width:520px){.fw-cats{gap:5px;padding:8px}.fw-heart span{display:none}.fw-bowl{grid-template-columns:76px minmax(0,1fr)}.fw-bowl svg.cat{width:72px}.fw-bowl .msg{font-size:16px}}
`;
document.head.appendChild(st);

const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21 C5 15 2 12 2 8 a5 5 0 0 1 10 -1 a5 5 0 0 1 10 1 c0 4 -3 7 -10 13Z"/></svg>';
const FIGMA_ICON = '<svg class="fw-figma" viewBox="0 0 24 24" aria-hidden="true"><g fill="#9747ff" stroke="#1d1a1f" stroke-width="1.2"><path d="M12 2 l4 4 l-4 4 l-4 -4Z"/><path d="M6 8 l4 4 l-4 4 l-4 -4Z"/><path d="M18 8 l4 4 l-4 4 l-4 -4Z"/><path d="M12 14 l4 4 l-4 4 l-4 -4Z"/></g></svg>';
const plural = (n, w) => n + ' ' + w + (n > 1 ? 's' : '');

/* ============ Widget : impératif (désynchronisé) vs déclaratif (état -> rendu) ============ */
PB.widget('fw-sync', (el) => {
  const CATS = [['Biscotte', 'biscotte.png'], ['Minuit', 'minuit.jpg'], ['Caramel', 'caramel.jpg']];
  const CODE_IMP = `let total = 0;

bouton.addEventListener("click", () => {
  const actif = bouton.classList.toggle("actif");
  if (actif) {
    total = total + 1;
    badge.textContent = total;
    liste.insertAdjacentHTML("beforeend", "<li>" + nom + "</li>");
    messageVide.hidden = true;
  } else {
    total = total - 1;
    badge.textContent = total;
    // Oups : on a oublié de retirer le nom de la liste...
    // ... et de réafficher le message quand total vaut 0.
  }
});`;
  const CODE_DEC = `let etat = { favoris: [] };

function basculer(nom) {
  const deja = etat.favoris.includes(nom);
  etat = {
    favoris: deja
      ? etat.favoris.filter(n => n !== nom)
      : [...etat.favoris, nom],
  };
  rendu(); // on redessine TOUT à partir de l'état
}

function rendu() {
  badge.textContent = etat.favoris.length;
  boutons.forEach(b =>
    b.setAttribute("aria-pressed", etat.favoris.includes(b.dataset.nom)));
  liste.innerHTML = etat.favoris.map(n => "<li>" + n + "</li>").join("");
  messageVide.hidden = etat.favoris.length > 0;
}`;
  el.innerHTML = `<div class="fw-box"><div class="fw-chips" role="group" aria-label="Version du code"><button type="button" class="chip" aria-pressed="true" data-m="imp">1. Impératif (à la main)</button><button type="button" class="chip" aria-pressed="false" data-m="dec">2. Déclaratif (état → rendu)</button></div>
    <div class="fw-two"><div class="fw-app" aria-label="Mini-site du refuge">
      <div class="fw-bar"><span>Refuge Biscotte</span><span class="fw-badge">Favoris <b data-badge>0</b></span></div>
      <div class="fw-cats">${CATS.map(([n, img]) => `<div class="fw-cat"><img src="${PB.assets[img]}" alt="">${n}<button type="button" class="fw-heart" aria-pressed="false" data-nom="${n}" aria-label="Favori : ${n}">${HEART}<span>Favori</span></button></div>`).join('')}</div>
      <div class="fw-fav"><b>Ta liste de favoris</b><ul data-list></ul><p data-empty>Aucun favori pour l’instant.</p></div>
    </div><div style="display:grid;gap:10px"><div data-alert aria-live="polite"></div><div data-state></div><div data-code></div></div></div>
    <div class="fw-row"><span class="fw-cap" data-cap style="flex:1 1 220px"></span><button type="button" class="btn small ghost" data-reset>Tout remettre à zéro</button></div></div>`;
  const $ = s => el.querySelector(s);
  const badge = $('[data-badge]'), liste = $('[data-list]'), vide = $('[data-empty]'), alert = $('[data-alert]');
  const btns = [...el.querySelectorAll('.fw-heart')];
  let mode = 'imp', total = 0, etat = { favoris: [] };
  const check = () => {
    const nList = liste.children.length, nBadge = +badge.textContent, nOn = btns.filter(b => b.getAttribute('aria-pressed') === 'true').length;
    const ok = nList === nBadge && nBadge === nOn && vide.hidden === (nBadge > 0);
    if (mode === 'imp') alert.innerHTML = ok ? (nBadge ? '<div class="fw-alert good">Pour l’instant, tout est synchronisé. Essaie de retirer un favori…</div>' : '') :
      `<div class="fw-alert bad">Désynchronisé ! Le badge dit ${nBadge}, mais la liste affiche ${nList} nom${nList > 1 ? 's' : ''}${vide.hidden && nBadge === 0 ? ', et le message « Aucun favori » a disparu' : ''}. Le dev a oublié une mise à jour.</div>`;
    else alert.innerHTML = '<div class="fw-alert good">Toujours synchronisé : tout est recalculé à partir de l’état.</div>';
  };
  const rendu = () => {
    badge.textContent = etat.favoris.length;
    btns.forEach(b => b.setAttribute('aria-pressed', etat.favoris.includes(b.dataset.nom)));
    liste.innerHTML = etat.favoris.map(n => `<li>${n}</li>`).join('');
    vide.hidden = etat.favoris.length > 0;
    const s = $('[data-state]');
    s.innerHTML = `<div class="fw-state fw-flash"><span class="lbl">L’état, en ce moment</span>etat = { favoris: [${etat.favoris.map(n => '"' + n + '"').join(', ')}] }</div>`;
  };
  btns.forEach(b => b.onclick = () => {
    const nom = b.dataset.nom;
    if (mode === 'imp') {
      const actif = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', actif);
      if (actif) { total++; badge.textContent = total; liste.insertAdjacentHTML('beforeend', `<li>${nom}</li>`); vide.hidden = true; }
      else { total--; badge.textContent = total; }
    } else {
      const deja = etat.favoris.includes(nom);
      etat = { favoris: deja ? etat.favoris.filter(n => n !== nom) : [...etat.favoris, nom] };
      rendu();
    }
    check();
  });
  const reset = () => {
    total = 0; etat = { favoris: [] };
    badge.textContent = 0; liste.innerHTML = ''; vide.hidden = false;
    btns.forEach(b => b.setAttribute('aria-pressed', 'false'));
    $('[data-state]').innerHTML = mode === 'dec' ? `<div class="fw-state"><span class="lbl">L’état, en ce moment</span>etat = { favoris: [] }</div>` : '';
    $('[data-code]').innerHTML = PB.codeBox(mode === 'imp' ? CODE_IMP : CODE_DEC, 'js', mode === 'imp' ? 'Le code du clic (impératif)' : 'Le code (déclaratif)');
    $('[data-cap]').textContent = mode === 'imp' ? 'Ajoute deux favoris, puis retire-en un : regarde la liste.' : 'Même test : ajoute, retire… La liste suit toujours.';
    alert.innerHTML = '';
    if (mode === 'dec') check();
  };
  el.querySelectorAll('[data-m]').forEach(c => c.onclick = () => { mode = c.dataset.m; el.querySelectorAll('[data-m]').forEach(x => x.setAttribute('aria-pressed', x === c)); reset(); });
  $('[data-reset]').onclick = reset;
  reset();
});

/* ============ Widget : compteur de croquettes (état, rendu, historique) ============ */
PB.widget('fw-state', (el) => {
  const MAX = 12;
  const kib = [[70, 96], [98, 92], [126, 92], [154, 96], [84, 76], [112, 72], [140, 76], [98, 56], [126, 56], [112, 38], [56, 84], [168, 84]];
  let etat = { croquettes: 0 }, hist = [etat], cur = 0;
  el.innerHTML = `<div class="fw-box"><div class="fw-two">
    <div style="display:grid;gap:10px"><div class="fw-bowl"><div data-cat></div><div class="msg" data-msg aria-live="polite"></div></div>
      <svg class="fw-bowlsvg" viewBox="0 0 224 150" aria-hidden="true"><g data-kib></g><path d="M20 104 h184 l-18 38 h-148 Z" fill="#6ec6ff" stroke="#1d1a1f" stroke-width="2.5" stroke-linejoin="round"/><text x="112" y="132" text-anchor="middle" font-family="Gabarito,Figtree,sans-serif" font-size="17" fill="#1d1a1f">BISCOTTE</text></svg>
      <div class="fw-row"><button type="button" class="btn small main" data-a="1">+1 croquette</button><button type="button" class="btn small" data-a="-1">Biscotte en mange une</button><button type="button" class="btn small ghost" data-a="0">Vider</button></div></div>
    <div style="display:grid;gap:10px"><div data-state></div>${PB.codeBox('function rendu(etat) {\n  if (etat.croquettes === 0) return "Gamelle vide : Biscotte miaule.";\n  if (etat.croquettes < 5) return "Biscotte grignote…";\n  return "Gamelle pleine : Biscotte ronronne.";\n}', 'js', 'La fonction de rendu')}
      <div><div class="fw-cap" style="margin-bottom:4px">Historique des états (clique pour remonter le temps)</div><div class="fw-hist" data-hist></div></div></div>
  </div></div>`;
  const $ = s => el.querySelector(s);
  const msg = n => n === 0 ? 'Gamelle vide : Biscotte miaule.' : n < 5 ? 'Biscotte grignote…' : 'Gamelle pleine : Biscotte ronronne.';
  const draw = () => {
    const n = etat.croquettes;
    $('[data-kib]').innerHTML = kib.slice(0, n).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12" fill="#c9814a" stroke="#1d1a1f" stroke-width="2"/>`).join('');
    $('[data-msg]').textContent = msg(n);
    $('[data-cat]').innerHTML = PB.cat(n === 0 ? 'oops' : n < 5 ? 'think' : 'happy', { label: 'Biscotte' });
    $('[data-state]').innerHTML = `<div class="fw-state fw-flash"><span class="lbl">L’état</span>{ croquettes: ${n} }</div>`;
    $('[data-hist]').innerHTML = hist.map((h, i) => `<button type="button" data-h="${i}" aria-current="${i === cur}">#${i} · ${h.croquettes}</button>`).join('');
    el.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { cur = +b.dataset.h; etat = hist[cur]; draw(); });
    el.querySelector('[data-a="1"]').disabled = n >= MAX;
    el.querySelector('[data-a="-1"]').disabled = n <= 0;
  };
  const setEtat = nouv => {
    etat = nouv;
    hist = hist.slice(0, cur + 1); hist.push(etat);
    if (hist.length > 10) hist = hist.slice(hist.length - 10);
    cur = hist.length - 1; draw();
  };
  el.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
    const a = +b.dataset.a;
    setEtat({ croquettes: a === 0 ? 0 : Math.max(0, Math.min(MAX, etat.croquettes + a)) });
  });
  draw();
});

/* ============ Widget : panneau de props façon Figma ============ */
PB.widget('fw-props', (el) => {
  const PHOTOS = { 'biscotte.png': 'Biscotte (rousse)', 'minuit.jpg': 'Minuit (noir)', 'caramel.jpg': 'Caramel (crème)', 'chat.jpg': 'Gris' };
  const props = { nom: 'Biscotte', photo: 'biscotte.png', variante: 'defaut', nouveau: false };
  const etats = [{ coeurs: 0, adopte: false }, { coeurs: 0, adopte: false }];
  const autre = { nom: 'Minuit', photo: 'minuit.jpg', variante: 'defaut', nouveau: false };
  el.innerHTML = `<div class="fw-box"><div class="fw-two">
    <div class="fw-props"><h4>${FIGMA_ICON} CarteChat <span class="tag">Propriétés</span></h4>
      <label>nom (texte)<input type="text" data-p="nom" value="Biscotte" maxlength="18"></label>
      <label>photo (échange d’instance)<select data-p="photo">${Object.entries(PHOTOS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
      <div class="fw-lab">variante<div class="fw-seg" role="group" aria-label="variante">${['defaut', 'urgent', 'compact'].map(v => `<button type="button" data-v="${v}" aria-pressed="${v === 'defaut'}">${v === 'defaut' ? 'défaut' : v}</button>`).join('')}</div></div>
      <label class="fw-check"><input type="checkbox" data-p="nouveau"> nouveau (booléen)</label>
    </div>
    <div style="display:grid;gap:10px"><div class="fw-inst"><div><div class="fw-cap">Instance réglée par le panneau</div><div data-i="0"></div></div><div><div class="fw-cap">Une autre instance</div><div data-i="1"></div></div></div>
      <div data-code></div></div>
  </div><p class="fw-cap" style="margin:0">Clique sur les cœurs, puis change les props : l’état (les cœurs) de chaque carte est conservé, car il vit <b>dans</b> le composant. Les props, elles, viennent de l’extérieur.</p></div>`;
  const $ = s => el.querySelector(s);
  const card = (p, s, i) => `<article class="fw-card v-${p.variante}">${p.nouveau ? '<span class="fw-new">Nouveau</span>' : ''}
    <img src="${PB.assets[p.photo]}" alt="">
    <div><h5>${esc(p.nom || 'Sans nom')}</h5><p>${p.variante === 'urgent' ? '<span class="fw-urg">Urgent</span> cherche une famille' : 'À l’adoption'}</p></div>
    <div class="fw-acts"><button type="button" class="fw-heart" aria-pressed="${s.coeurs > 0}" data-c="${i}">${HEART}${plural(s.coeurs, 'cœur')}</button>
    <button type="button" class="btn small main" data-ad="${i}" ${s.adopte ? 'disabled' : ''}>${s.adopte ? 'Adopté !' : 'Adopter'}</button></div></article>`;
  const jsx = (p, multi) => {
    const a = [`nom="${p.nom}"`, `photo="${p.photo}"`].concat(p.variante !== 'defaut' ? [`variante="${p.variante}"`] : [], p.nouveau ? ['nouveau'] : []);
    return multi ? `<CarteChat\n  ${a.join('\n  ')}\n/>` : `<CarteChat ${a.join(' ')} />`;
  };
  const draw = () => {
    [props, autre].forEach((p, i) => { $(`[data-i="${i}"]`).innerHTML = card(p, etats[i], i); });
    el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { etats[b.dataset.c].coeurs++; draw(); });
    el.querySelectorAll('[data-ad]').forEach(b => b.onclick = () => { etats[b.dataset.ad].adopte = true; draw(); });
    const s = etats[0];
    $('[data-code]').innerHTML = PB.codeBox(`// Ce que le dev écrit pour cette instance :\n${jsx(props, true)}\n${jsx(autre)}\n\n// État interne de la 1re carte (géré par le composant) :\n// { coeurs: ${s.coeurs}, adopte: ${s.adopte} }`, 'jsx', 'En React (JSX)');
  };
  $('[data-p="nom"]').oninput = e => { props.nom = e.target.value; draw(); };
  $('[data-p="photo"]').onchange = e => { props.photo = e.target.value; draw(); };
  $('[data-p="nouveau"]').onchange = e => { props.nouveau = e.target.checked; draw(); };
  el.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { props.variante = b.dataset.v; el.querySelectorAll('[data-v]').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  draw();
});

/* ============ Widget : quel outil pour quel projet ? ============ */
PB.widget('fw-choose', (el) => {
  const SC = [
    { q: 'Le site vitrine du refuge tourne sous WordPress. On veut juste ajouter un carrousel de photos.', o: ['React', 'Angular', 'Rien de nouveau : JS natif (ou le jQuery déjà là)', 'Vue'], a: 2,
      e: 'Installer un framework pour un carrousel, c’est acheter un camion pour aller chercher une baguette. WordPress embarque déjà jQuery, et le JavaScript natif suffit largement (le CSS seul sait même faire défiler des photos avec <code>scroll-snap</code>).' },
    { q: 'Une banque refait son outil interne : 60 développeurs, des dizaines de formulaires complexes, une maintenance prévue sur des années.', o: ['jQuery', 'Angular', 'Svelte', 'Pas de framework'], a: 1,
      e: 'Réponse typique : Angular. Tout est fourni (formulaires, routes, requêtes HTTP, tests), TypeScript est imposé et les conventions strictes aident les grosses équipes à rester cohérentes. React ou Vue marcheraient aussi, avec des règles d’équipe solides.' },
    { q: 'Une start-up veut une web app ET des applis iOS et Android, avec une seule équipe qui connaît JavaScript.', o: ['React', 'Angular', 'jQuery', 'Vue'], a: 0,
      e: 'React, parce que React Native permet de réutiliser les mêmes compétences (et une partie du code) pour les applis mobiles. Flutter serait l’autre option courante, mais avec un autre langage (Dart).' },
    { q: 'Une appli Laravel (PHP) existante a besoin de quelques écrans plus interactifs, ajoutés petit à petit.', o: ['Angular', 'Vue', 'Next.js', 'jQuery'], a: 1,
      e: 'Vue se présente comme « progressif » : on peut l’ajouter à une seule page sans tout réécrire. Il est aussi historiquement très utilisé dans l’écosystème Laravel.' },
    { q: 'Un média veut un site très rapide et bien référencé (SEO), avec des milliers de pages d’articles.', o: ['Une appli React sans serveur, tout dans le navigateur', 'Un méta-framework avec rendu serveur : Next.js, Nuxt…', 'jQuery seul', 'Aucune importance'], a: 1,
      e: 'Pour le référencement et l’affichage rapide, on veut que le serveur envoie des pages déjà remplies : c’est le rendu côté serveur (SSR) ou la génération statique, le point fort de Next.js, Nuxt, SvelteKit ou Astro.' },
  ];
  el.innerHTML = `<div class="fw-box"><p class="fw-cap" style="margin:0">Il n’y a pas de vérité absolue : ce sont les réponses qu’on entendrait le plus souvent dans une équipe.</p>${SC.map((s, i) => `<div class="fw-scn"><h4>${i + 1}. ${s.q}</h4><div class="fw-seg" role="group" aria-label="Choix ${i + 1}">${s.o.map((o, j) => `<button type="button" data-s="${i}" data-o="${j}" aria-pressed="false">${o}</button>`).join('')}</div><div class="expl hidden" data-e="${i}" aria-live="polite"></div></div>`).join('')}<div class="fw-cap" data-score></div></div>`;
  const done = {};
  el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
    const i = +b.dataset.s, j = +b.dataset.o, s = SC[i];
    el.querySelectorAll(`[data-s="${i}"]`).forEach(x => { x.setAttribute('aria-pressed', x === b); x.classList.toggle('good', +x.dataset.o === s.a); x.classList.toggle('bad', x === b && j !== s.a); });
    const e = el.querySelector(`[data-e="${i}"]`);
    e.innerHTML = `<b>${j === s.a ? 'C’est aussi ce que dirait l’équipe.' : 'Réponse la plus courante : ' + s.o[s.a] + '.'}</b> ${s.e}`;
    e.classList.remove('hidden');
    if (done[i] === undefined) done[i] = j === s.a;
    const n = Object.keys(done).length, ok = Object.values(done).filter(Boolean).length;
    el.querySelector('[data-score]').textContent = `${ok} réponse${ok > 1 ? 's' : ''} sur ${n} comme l’équipe type (au premier essai).`;
    if (n === SC.length && ok === SC.length) PB.celebrate(b);
  });
});

/* =================== Codes : le même composant en cinq versions =================== */
const CARTE = [
  { label: 'Vanilla JS', lang: 'js', code: `function CarteChat(chat) {
  let coeurs = 0;

  const carte = document.createElement("article");
  carte.className = "carte-chat";
  carte.innerHTML = \`
    <h3>\${chat.nom}</h3>
    <button class="coeurs">0 cœur</button>
    <button class="adopter">Adopter</button>\`;

  const btnCoeurs = carte.querySelector(".coeurs");
  const btnAdopter = carte.querySelector(".adopter");

  btnCoeurs.addEventListener("click", () => {
    coeurs++;
    btnCoeurs.textContent = coeurs + (coeurs > 1 ? " cœurs" : " cœur");
  });
  btnAdopter.addEventListener("click", () => {
    btnAdopter.textContent = "Adopté !";
    btnAdopter.disabled = true;
  });
  return carte;
}

document.querySelector("#refuge").append(CarteChat({ nom: "Biscotte" }));`,
    note: 'Tout à la main : créer les éléments, les retrouver, écouter les clics, puis <b>modifier l’écran</b> à chaque fois (impératif). Ça marche très bien pour un petit composant ; ça se complique quand vingt composants partagent les mêmes données.' },
  { label: 'jQuery', lang: 'js', code: `function carteChat(chat) {
  let coeurs = 0;
  const $carte = $(\`
    <article class="carte-chat">
      <h3>\${chat.nom}</h3>
      <button class="coeurs">0 cœur</button>
      <button class="adopter">Adopter</button>
    </article>\`);

  $carte.find(".coeurs").on("click", function () {
    coeurs++;
    $(this).text(coeurs + (coeurs > 1 ? " cœurs" : " cœur"));
  });
  $carte.find(".adopter").on("click", function () {
    $(this).text("Adopté !").prop("disabled", true);
  });
  return $carte;
}

$("#refuge").append(carteChat({ nom: "Biscotte" }));`,
    note: 'Plus court grâce à <code>$</code> et aux méthodes enchaînées (<code>.text(…).prop(…)</code>), mais c’est toujours <b>impératif</b> : on dit au navigateur quoi changer, étape par étape.' },
  { label: 'React', lang: 'jsx', code: `import { useState } from "react";

function CarteChat({ nom }) {
  const [coeurs, setCoeurs] = useState(0);
  const [adopte, setAdopte] = useState(false);

  return (
    <article className="carte-chat">
      <h3>{nom}</h3>
      <button onClick={() => setCoeurs(coeurs + 1)}>
        {coeurs} {coeurs > 1 ? "cœurs" : "cœur"}
      </button>
      <button onClick={() => setAdopte(true)} disabled={adopte}>
        {adopte ? "Adopté !" : "Adopter"}
      </button>
    </article>
  );
}

// Utilisation : <CarteChat nom="Biscotte" />`,
    note: 'Une <b>fonction</b> qui reçoit des props (<code>nom</code>) et renvoie du JSX. L’état vient de <code>useState</code> ; quand on appelle <code>setCoeurs</code>, React relance la fonction et met l’écran à jour tout seul (<b>déclaratif</b>).' },
  { label: 'Vue', lang: 'vue', code: `<script setup>
import { ref } from "vue";

defineProps({ nom: String });
const coeurs = ref(0);
const adopte = ref(false);
</script>

<template>
  <article class="carte-chat">
    <h3>{{ nom }}</h3>
    <button @click="coeurs++">
      {{ coeurs }} {{ coeurs > 1 ? "cœurs" : "cœur" }}
    </button>
    <button @click="adopte = true" :disabled="adopte">
      {{ adopte ? "Adopté !" : "Adopter" }}
    </button>
  </article>
</template>

<style scoped>
.carte-chat { border: 3px solid #2a1a33; border-radius: 16px; }
</style>`,
    note: 'Un <b>Single File Component</b> (<code>CarteChat.vue</code>) : script, HTML et CSS dans un seul fichier. <code>ref()</code> crée une valeur réactive : on écrit <code>coeurs++</code> et Vue met à jour l’affichage. <code>@click</code> écoute, <code>:disabled</code> lie un attribut.' },
  { label: 'Angular', lang: 'ts', code: `import { Component, input, signal } from "@angular/core";

@Component({
  selector: "app-carte-chat",
  template: \`
    <article class="carte-chat">
      <h3>{{ nom() }}</h3>
      <button (click)="aimer()">
        {{ coeurs() }} {{ coeurs() > 1 ? "cœurs" : "cœur" }}
      </button>
      <button (click)="adopte.set(true)" [disabled]="adopte()">
        {{ adopte() ? "Adopté !" : "Adopter" }}
      </button>
    </article>
  \`,
})
export class CarteChatComponent {
  nom = input.required<string>();
  coeurs = signal(0);
  adopte = signal(false);

  aimer() {
    this.coeurs.update(n => n + 1);
  }
}

// Utilisation : <app-carte-chat nom="Biscotte" />`,
    note: 'Une <b>classe TypeScript</b> décorée par <code>@Component</code>, avec son template. Les versions récentes utilisent des <b>signals</b> (<code>signal(0)</code>) pour l’état et <code>input()</code> pour les props. <code>(click)</code> écoute un événement, <code>[disabled]</code> lie une propriété.' },
];

/* =================== Le chapitre =================== */
const C = s => `<code>${esc(s)}</code>`;

PB.chapter({
  id: 'frameworks', order: 50, glyph: '<C/>', color: '#ff8a65',
  title: 'Bibliothèques & frameworks',
  subtitle: 'jQuery, React, Vue, Angular : l’état, les composants et comment choisir.',
  intro: 'Pourquoi les devs front ne codent presque plus « à la main », ce que font jQuery, React, Vue et Angular, et pourquoi tes composants Figma sont exactement la bonne façon de penser.',
  lessons: [
    /* ---------------- Leçon 1 ---------------- */
    {
      id: 'fw-pourquoi', title: 'Pourquoi des bibliothèques ? L’état et le rendu', minutes: 14,
      summary: 'Synchroniser l’écran avec les données : le problème que résolvent tous les frameworks.',
      blocks: [
        { t: 'p', html: 'Avec le JavaScript « tout seul » (on dit [[vanilla JS]], comme la glace à la vanille : la version nature), tu sais déjà modifier une page. Le problème arrive quand l’interface <b>grandit</b>.' },
        { t: 'p', html: 'Imagine le site du refuge : un bouton « Favori » sur chaque chat, un compteur dans l’en-tête, une liste de favoris en bas. Un seul clic doit mettre à jour <b>trois endroits</b>. Sur une vraie appli, c’est des centaines d’endroits à ne jamais oublier. Teste les deux versions :' },
        { t: 'widget', name: 'fw-sync' },
        { t: 'h', text: 'L’état : la source de vérité' },
        { t: 'p', html: 'L’[[état]] (<i>state</i> en anglais), ce sont les <b>données qui décrivent l’interface à un instant donné</b> : quels chats sont en favoris, si le menu est ouvert, ce qui est tapé dans la recherche, si les données sont en train de charger…' },
        { t: 'p', html: 'L’idée qui a changé le développement front tient en une formule :' },
        { t: 'html', html: '<div class="fw-formula" role="img" aria-label="UI égale f de l’état">UI = <span>f</span>(état)</div><p class="muted" style="text-align:center;margin-top:8px">L’interface est une <b>fonction</b> de l’état : même état, même écran. Toujours.</p>' },
        { t: 'p', html: 'Le dev ne touche plus l’écran directement : il modifie l’état, et une fonction de [[rendu]] redessine l’interface à partir de lui. Joue avec la gamelle, puis clique dans l’historique pour revenir à un ancien état :' },
        { t: 'widget', name: 'fw-state' },
        { t: 'tip', html: 'Tu as remarqué ? En revenant à l’état n° 2, l’écran redevient <b>exactement</b> celui de l’étape 2. C’est ce qui permet aux devs de rejouer un bug à l’identique, et c’est la force de <code>UI = f(état)</code>.' },
        { t: 'h', text: 'Impératif ou déclaratif' },
        { t: 'cards', items: [
          { title: '[[Impératif]]', color: '#ffc847', html: 'Tu donnes <b>chaque étape</b> : « prends le badge, change son texte, ajoute une ligne à la liste, cache le message… ». Comme guider un taxi rue par rue.<br><i>Le vanilla JS et jQuery.</i>' },
          { title: '[[Déclaratif]]', color: '#3fd8b0', html: 'Tu décris <b>le résultat voulu</b> pour chaque état : « s’il y a des favoris, affiche-les ; sinon, affiche le message ». Comme donner l’adresse au taxi.<br><i>React, Vue, Angular, Svelte.</i>' },
        ] },
        { t: 'tabs', items: [
          { label: 'Impératif (vanilla)', lang: 'js', code: '// On modifie l\'écran pas à pas\nbadge.textContent = favoris.length;\nif (favoris.length === 0) {\n  message.hidden = false;\n  liste.hidden = true;\n} else {\n  message.hidden = true;\n  liste.hidden = false;\n}', note: 'Il faut penser à <b>chaque transition</b> : de 0 à 1 favori, de 1 à 0, de 3 à 2… Le moindre oubli désynchronise l’écran.' },
          { label: 'Déclaratif (React)', lang: 'jsx', code: '// On décrit l\'écran pour un état donné\n<>\n  <span className="badge">{favoris.length}</span>\n  {favoris.length === 0\n    ? <p>Aucun favori pour l\'instant.</p>\n    : <ul>{favoris.map(nom => <li key={nom}>{nom}</li>)}</ul>}\n</>', note: 'On décrit <b>chaque état</b> une seule fois. Le framework calcule lui-même ce qui a changé et ne met à jour que ça.' },
        ] },
        { t: 'ux', html: 'Bonne nouvelle : en design, tu penses déjà en déclaratif ! Dans Figma, tu dessines des <b>états</b> (vide, chargement, erreur, rempli, avec 1 élément, avec 200…), pas des transitions. Pour un dev front, chaque écran est « l’interface pour tel état » : plus ta maquette couvre d’états, moins il devra improviser. Le plus souvent oublié : l’<b>état vide</b> et l’<b>état d’erreur</b>.' },
        { t: 'dev', html: '<ul><li>« C’est stocké dans le <b>state</b> » = c’est une donnée de l’état de l’interface.</li><li>« Le composant <b>re-render</b> » = il se redessine parce que son état ou ses props ont changé.</li><li>« L’affichage ne se met pas à jour, c’est un <b>problème de state</b> » = l’état n’a pas été modifié comme il faut.</li><li>« L’état est <b>global</b> » = partagé par toute l’appli (panier, utilisateur connecté), par opposition à <b>local</b> (un menu ouvert).</li></ul>' },
        { t: 'quiz', q: 'Dans un framework moderne, pour que la liste de favoris se mette à jour, le dev…', choices: ['modifie la liste HTML à la main', 'modifie l’état, et l’affichage suit tout seul', 'recharge toute la page', 'envoie un e-mail au designer'], answer: 1, explain: 'C’est tout l’intérêt : on change l’état, et le framework recalcule l’interface (UI = f(état)).' },
        { t: 'fill', q: 'Complète la formule : UI = f( … )', answer: ['état', 'etat', 'state', 'l’état', 'l\'état', 'l\'etat'], mono: false, placeholder: 'Un mot', explain: 'L’interface est une fonction de l’état. On parle aussi de <i>state</i>.' },
        { t: 'h', text: 'À toi : penser « état → rendu »' },
        { t: 'ex', kind: 'js', id: 'fw-rendu', title: 'Une fonction de rendu',
          task: 'Écris la fonction <code>afficher(etat)</code> qui <b>renvoie</b> (avec <code>return</code>) un texte selon le nombre de croquettes :<ul><li>0 → <code>"Gamelle vide"</code></li><li>1 → <code>"1 croquette"</code></li><li>plus → par exemple <code>"7 croquettes"</code></li></ul>',
          js: '// L\'état : la seule source de vérité\nlet etat = { croquettes: 0 };\n\nfunction afficher(etat) {\n  \n}\n\nconsole.log(afficher(etat));\netat = { croquettes: 3 };\nconsole.log(afficher(etat));\n',
          checks: [
            { label: '{ croquettes: 0 } → « Gamelle vide »', test: 'String(afficher({ croquettes: 0 })).trim() === "Gamelle vide"' },
            { label: '{ croquettes: 1 } → « 1 croquette »', test: 'String(afficher({ croquettes: 1 })).trim() === "1 croquette"' },
            { label: '{ croquettes: 7 } → « 7 croquettes »', test: 'String(afficher({ croquettes: 7 })).trim() === "7 croquettes"' },
          ],
          hint: 'Trois cas, donc deux <code>if</code> avec <code>return</code>, puis un dernier <code>return</code> pour le cas général : <code>return etat.croquettes + " croquettes";</code>',
          solution: { js: '// L\'état : la seule source de vérité\nlet etat = { croquettes: 0 };\n\nfunction afficher(etat) {\n  if (etat.croquettes === 0) return "Gamelle vide";\n  if (etat.croquettes === 1) return "1 croquette";\n  return etat.croquettes + " croquettes";\n}\n\nconsole.log(afficher(etat));\netat = { croquettes: 3 };\nconsole.log(afficher(etat));\n' },
          success: 'Même état, même texte : ta fonction est une vraie fonction de rendu.' },
        { t: 'ex', kind: 'js', id: 'fw-immuable', title: 'Un nouvel état, sans toucher à l’ancien',
          task: 'React, Vue et leurs amis préfèrent qu’on <b>remplace</b> l’état par un nouvel objet plutôt que de le modifier. Écris <code>ajouter(etat, n)</code> qui renvoie un <b>nouvel</b> objet avec <code>n</code> croquettes de plus, en gardant les autres propriétés (<code>chat</code>), sans modifier l’objet reçu.',
          js: 'const avant = { chat: "Biscotte", croquettes: 2 };\n\nfunction ajouter(etat, n) {\n  \n}\n\nconst apres = ajouter(avant, 3);\nconsole.log(avant);\nconsole.log(apres);\n',
          checks: [
            { label: 'ajouter({ chat: "Biscotte", croquettes: 2 }, 3) a 5 croquettes', test: 'ajouter({ chat: "Biscotte", croquettes: 2 }, 3).croquettes === 5' },
            { label: 'Le nouvel état garde le nom du chat', test: 'ajouter({ chat: "Minuit", croquettes: 0 }, 1).chat === "Minuit"' },
            { label: 'L’ancien objet n’est pas modifié et un nouvel objet est renvoyé', test: '(() => { const e = { chat: "A", croquettes: 2 }; const r = ajouter(e, 1); return e.croquettes === 2 && r !== e && r.croquettes === 3; })()' },
          ],
          hint: 'La syntaxe « spread » copie un objet : <code>{ ...etat }</code>. Tu peux remplacer une propriété dans la foulée : <code>{ ...etat, croquettes: … }</code>.',
          solution: { js: 'const avant = { chat: "Biscotte", croquettes: 2 };\n\nfunction ajouter(etat, n) {\n  return { ...etat, croquettes: etat.croquettes + n };\n}\n\nconst apres = ajouter(avant, 3);\nconsole.log(avant);\nconsole.log(apres);\n' },
          success: 'C’est exactement ce qu’on écrit dans un <code>setState</code> React : un nouvel objet, l’ancien intact.' },
      ],
    },

    /* ---------------- Leçon 2 ---------------- */
    {
      id: 'fw-jquery', title: 'jQuery, l’ancêtre toujours là', minutes: 10,
      summary: 'La bibliothèque qui a simplifié le web en 2006, pourquoi elle décline et où tu la croiseras encore.',
      blocks: [
        { t: 'p', html: 'En 2006, écrire du JavaScript était pénible : chaque navigateur (surtout Internet Explorer 6) avait ses propres façons de faire, et le même code ne marchait pas partout. Un jeune dev, <b>John Resig</b>, publie alors [[jQuery]], avec une devise : <i>« Write less, do more »</i> (écris moins, fais plus).' },
        { t: 'p', html: 'Tout passe par une fonction au nom minuscule : <code>$</code>. Tu lui donnes un sélecteur CSS, elle te renvoie les éléments correspondants, et tu enchaînes les actions.' },
        { t: 'code', lang: 'js', title: 'jQuery', code: '// Quand on clique sur un bouton .btn-adopter…\n$(".btn-adopter").on("click", function () {\n  // … on ajoute une classe, on change le texte, on fait apparaître un message\n  $(this).addClass("actif").text("Demande envoyée");\n  $(".merci").fadeIn();\n});\n\n// Charger des données depuis le serveur\n$.getJSON("/api/chats", function (chats) {\n  console.log(chats.length + " chats à adopter");\n});' },
        { t: 'p', html: 'Énorme succès : pendant une dizaine d’années, jQuery était <i>partout</i>, avec des milliers de plugins (carrousels, galeries, validation de formulaires…). Pour beaucoup de devs, « faire du JavaScript » voulait dire « faire du jQuery ».' },
        { t: 'h', text: 'Pourquoi on l’utilise moins aujourd’hui' },
        { t: 'p', html: 'Le JavaScript natif a rattrapé jQuery : <code>querySelector</code>, <code>classList</code>, <code>fetch</code> font la même chose dans tous les navigateurs modernes, sans rien installer.' },
        { t: 'table', head: ['Action', 'jQuery', 'JavaScript moderne'], rows: [
          ['Sélectionner', C('$(".chat")'), C('document.querySelectorAll(".chat")')],
          ['Écouter un clic', C('$(".btn").on("click", f)'), C('btn.addEventListener("click", f)')],
          ['Ajouter une classe', C('$(el).addClass("actif")'), C('el.classList.add("actif")')],
          ['Changer le texte', C('$(el).text("Miaou")'), C('el.textContent = "Miaou"')],
          ['Masquer', C('$(el).hide()'), C('el.hidden = true')],
          ['Charger des données', C('$.getJSON(url, f)'), C('fetch(url).then(r => r.json())')],
        ] },
        { t: 'p', html: 'Et pour les grosses interfaces, le problème de l’état (leçon précédente) reste entier : jQuery est <b>impératif</b>. GitHub a ainsi retiré jQuery de son site en 2018, et Bootstrap, le célèbre kit d’interface, n’en dépend plus depuis sa version 5 (2021).' },
        { t: 'h', text: '… mais encore partout' },
        { t: 'p', html: 'D’après les relevés de W3Techs, jQuery reste présent sur une très large part des sites web. Il est livré avec <b>WordPress</b> (qui fait tourner une énorme part du web), dans d’anciens thèmes, des plugins et des back-offices. Dans les enquêtes de développeurs, il apparaît encore haut dans les technos <i>utilisées</i>, surtout à cause des projets existants. Et le projet est toujours maintenu.' },
        { t: 'dev', html: '<ul><li>« C’est du <b>[[legacy]]</b> en jQuery » = du vieux code qui marche, mais qu’on hésite à toucher.</li><li>« On <b>migre</b> le front vers React (ou Vue) » = on réécrit petit à petit avec un outil moderne.</li><li>« Il y a un <b>plugin jQuery</b> pour ça » = un module tout prêt, souvent pour un carrousel ou une galerie.</li><li>« Il ne faut pas mélanger jQuery et React » = les deux voudraient contrôler la même partie de la page, et se marcheraient sur les pattes.</li></ul>' },
        { t: 'ux', html: 'Sur un site legacy, demande d’abord : « Ce composant existe déjà dans le site ? Avec quel plugin ? » Les vieux plugins jQuery sont souvent <b>peu accessibles</b> (clavier, lecteurs d’écran) : c’est un bon argument pour proposer une refonte du composant, maquette à l’appui.' },
        { t: 'quiz', q: 'Que fait <code>$(".chat")</code> en jQuery ?', choices: ['Crée un nouveau chat', 'Sélectionne tous les éléments qui ont la classe chat', 'Affiche le prix d’un chat en dollars', 'Supprime les chats de la page'], answer: 1, explain: '<code>$</code> prend un sélecteur CSS et renvoie les éléments correspondants, comme <code>document.querySelectorAll</code>. Le <code>$</code> n’a rien à voir avec l’argent !' },
        { t: 'quiz', q: 'Ton équipe démarre un tout nouveau projet en 2026. Faut-il partir sur jQuery ?', choices: ['Oui, c’est le standard actuel', 'Plutôt non : le JS natif et les frameworks modernes couvrent ses usages', 'Oui, sinon fetch ne marche pas'], answer: 1, explain: 'jQuery reste utile pour maintenir l’existant, mais un nouveau projet part en JavaScript natif ou avec un framework à composants.' },
        { t: 'fill', q: 'Quelle méthode jQuery sert à écouter un événement, comme un clic ? (son nom seulement)', answer: ['on', '.on', 'on()', '.on()'], placeholder: 'Nom de la méthode', explain: '<code>$(".btn").on("click", …)</code>. En JavaScript natif : <code>addEventListener</code>.' },
        { t: 'ex', kind: 'dom', id: 'fw-dejquery', title: 'Libérer le code de jQuery',
          task: 'Le site n’a plus jQuery, mais ce vieux code traîne en commentaire. Réécris-le en JavaScript moderne : au clic sur le bouton, le message apparaît, le bouton reçoit la classe <code>actif</code> et affiche « Dans tes favoris ».',
          html: '<button class="btn-favori">Ajouter aux favoris</button>\n<p class="message" hidden>Biscotte est dans tes favoris !</p>',
          css: '.btn-favori { font: inherit; padding: 10px 16px; border-radius: 99px; border: 2px solid #2a1a33; background: #fff; cursor: pointer; }\n.btn-favori.actif { background: #ff8fab; }\n.message { font-family: sans-serif; color: #2a1a33; }',
          js: '// Vieux code jQuery :\n// $(".btn-favori").on("click", function () {\n//   $(".message").show();\n//   $(this).addClass("actif").text("Dans tes favoris");\n// });\n\n// Ta version en JavaScript moderne :\n',
          checks: [
            { label: 'Au clic, le message apparaît', test: u => { u.$('.btn-favori').click(); return u.css(u.$('.message'), 'display') !== 'none'; } },
            { label: 'Le bouton a la classe actif', test: u => u.$('.btn-favori').classList.contains('actif') },
            { label: 'Le bouton affiche « Dans tes favoris »', test: u => u.text(u.$('.btn-favori')).toLowerCase() === 'dans tes favoris' },
          ],
          hint: '<code>document.querySelector</code> pour trouver les éléments, <code>addEventListener("click", …)</code> pour écouter. Pour montrer le message : <code>message.hidden = false</code>. Pour la classe : <code>classList.add</code>. Pour le texte : <code>textContent</code>.',
          solution: { js: 'const bouton = document.querySelector(".btn-favori");\nconst message = document.querySelector(".message");\n\nbouton.addEventListener("click", () => {\n  message.hidden = false;\n  bouton.classList.add("actif");\n  bouton.textContent = "Dans tes favoris";\n});\n' },
          success: 'Zéro dépendance, même résultat : c’est exactement ce qu’on fait lors d’une migration.' },
      ],
    },

    /* ---------------- Leçon 3 ---------------- */
    {
      id: 'fw-composants', title: 'Les composants : tes composants Figma, en code', minutes: 14,
      summary: 'L’idée centrale de React, Vue et Angular… que tu pratiques déjà dans Figma.',
      blocks: [
        { t: 'p', html: 'Tu connais déjà l’idée centrale de React, Vue et Angular : tu l’utilises tous les jours dans Figma. Un [[composant]], c’est un morceau d’interface réutilisable : un bouton, une carte, un champ, un menu. On le définit une fois, on l’utilise partout.' },
        { t: 'html', html: `<figure style="margin:0" role="img" aria-label="Une page découpée en composants : EnTete, ListeChats contenant trois CarteChat avec chacune un Bouton, et PiedDePage"><div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center"><svg class="fw-tree" viewBox="0 0 316 260" aria-hidden="true" style="flex:1 1 260px;max-width:360px">
          <rect x="8" y="8" width="300" height="244" rx="14" fill="#fff" stroke="#1d1a1f" stroke-width="2.5"/>
          <rect x="22" y="22" width="272" height="34" rx="8" fill="#ffc847" stroke="#1d1a1f" stroke-width="2"/>
          <rect x="22" y="68" width="272" height="128" rx="10" fill="#e9f6ff" stroke="#6ec6ff" stroke-width="3" stroke-dasharray="8 6"/>
          ${[30, 118, 206].map(x => `<rect x="${x}" y="78" width="80" height="108" rx="10" fill="#ff8a65" stroke="#1d1a1f" stroke-width="2"/><rect x="${x + 14}" y="88" width="52" height="44" rx="8" fill="#fff3ea" stroke="#1d1a1f" stroke-width="2.5"/><rect x="${x + 10}" y="142" width="60" height="10" rx="5" fill="#1d1a1f" opacity=".6"/><rect x="${x + 12}" y="160" width="56" height="18" rx="9" fill="#3fd8b0" stroke="#1d1a1f" stroke-width="2.5"/>`).join('')}
          <rect x="22" y="208" width="272" height="32" rx="8" fill="#c7a6ff" stroke="#1d1a1f" stroke-width="2"/>
          </svg><svg class="fw-tree" viewBox="330 20 260 240" aria-hidden="true" style="flex:1 1 240px;max-width:330px"><g font-family="JetBrains Mono,monospace" font-size="15" font-weight="600" fill="currentColor">
            <text x="340" y="40">&lt;App&gt;</text>
            <rect x="356" y="56" width="12" height="12" rx="3" fill="#ffc847" stroke="#1d1a1f" stroke-width="2"/><text x="376" y="67">&lt;EnTete /&gt;</text>
            <rect x="356" y="86" width="12" height="12" rx="3" fill="#e9f6ff" stroke="#6ec6ff" stroke-width="2"/><text x="376" y="97">&lt;ListeChats&gt;</text>
            <rect x="380" y="116" width="12" height="12" rx="3" fill="#ff8a65" stroke="#1d1a1f" stroke-width="2"/><text x="400" y="127">&lt;CarteChat /&gt; ×3</text>
            <rect x="404" y="146" width="12" height="12" rx="3" fill="#3fd8b0" stroke="#1d1a1f" stroke-width="2"/><text x="424" y="157">&lt;Bouton /&gt;</text>
            <text x="376" y="187">&lt;/ListeChats&gt;</text>
            <rect x="356" y="206" width="12" height="12" rx="3" fill="#c7a6ff" stroke="#1d1a1f" stroke-width="2"/><text x="376" y="217">&lt;PiedDePage /&gt;</text>
            <text x="340" y="246">&lt;/App&gt;</text>
          </g></svg></div><figcaption class="muted" style="font-size:14.5px;margin-top:6px">Une page = un arbre de composants emboîtés, comme les calques de ton fichier Figma.</figcaption></figure>` },
        { t: 'p', html: 'Chaque composant regroupe <b>sa structure</b> (HTML), <b>son style</b> (CSS) et <b>son comportement</b> (JavaScript). Et les composants s’emboîtent : une <code>ListeChats</code> contient des <code>CarteChat</code>, qui contiennent un <code>Bouton</code>.' },
        { t: 'h', text: 'De Figma au code : la grande correspondance' },
        { t: 'table', head: ['Dans Figma', 'Dans le code', 'Exemple'], rows: [
          ['Composant principal', 'La définition du composant (une fonction ou une classe)', C('function CarteChat(props) { … }')],
          ['Instance', 'Une utilisation du composant', C('<CarteChat nom="Biscotte" />')],
          ['Propriété texte', 'Une [[props|prop]] de type texte', C('nom="Biscotte"')],
          ['Propriété booléenne', 'Une prop booléenne', C('nouveau={true}') + ' ou juste ' + C('nouveau')],
          ['Propriété de variante', 'Une prop avec une liste fermée de valeurs', C('variante="urgent"')],
          ['Échange d’instance', 'Une prop qui reçoit un composant, ou les « enfants » (children, slot)', C('<Bouton icone={<Coeur />} />')],
          ['Variantes hover, pressed', 'Le plus souvent du CSS (:hover, :active)', C('.btn:hover { … }')],
          ['Prototype interactif', 'Un [[état]] + un événement', C('onClick={() => setAdopte(true)}')],
          ['Auto layout', 'Flexbox (CSS)', C('display: flex; gap: 8px;')],
          ['Variables', '[[Design token|Design tokens]], variables CSS', C('var(--couleur-primaire)')],
        ] },
        { t: 'p', html: 'Le meilleur moyen de le sentir : règle les propriétés comme dans le panneau de droite de Figma, et regarde le code qu’écrirait un dev React.' },
        { t: 'widget', name: 'fw-props' },
        { t: 'cards', items: [
          { title: 'Props : les réglages', color: '#c7a6ff', html: 'Données <b>reçues du parent</b>, comme les propriétés réglées sur une instance Figma. Le composant les <b>lit</b> mais ne les modifie pas.<br><i>Nom du chat, photo, variante.</i>' },
          { title: 'État : la mémoire', color: '#3fd8b0', html: 'Données <b>internes</b>, qui changent avec les interactions. Chaque instance a le sien.<br><i>Nombre de cœurs, menu ouvert, onglet actif.</i>' },
        ] },
        { t: 'ux', html: 'C’est pour ça qu’un fichier Figma bien rangé vaut de l’or. Si tes composants ont les <b>mêmes noms et les mêmes propriétés</b> que ceux du code (<code>Bouton</code> avec <code>variante = primaire | secondaire</code> et <code>taille = s | m | l</code>), la traduction devient directe. Les grands [[design system|design systems]] fonctionnent ainsi : Material Design (Google), Carbon (IBM), Polaris (Shopify) ou le DSFR, le Système de design de l’État français. Figma propose même <b>Code Connect</b>, qui affiche le vrai code du composant dans le mode Dev.' },
        { t: 'dev', html: '<ul><li>« C’est un <b>composant réutilisable</b> » = on le code une fois, on s’en sert partout.</li><li>« Il faut <b>passer une prop</b> » / « ajoute une prop <code>disabled</code> » = donner un réglage au composant.</li><li>« On peut <b>ajouter une variante</b> ? » = modifier le composant lui-même, pas juste une instance : ça touche tous les écrans qui l’utilisent.</li><li>« Ce composant a <b>trop de props</b> » = il fait trop de choses, il faudrait le découper.</li><li>« C’est géré dans le <b>state du parent</b> » = la donnée est gardée par le composant qui l’englobe.</li></ul>' },
        { t: 'quiz', q: 'Dans Figma, ton composant Bouton a une propriété « Taille » : Small, Medium, Large. Dans le code, ça devient le plus souvent…', choices: ['Trois composants séparés, sans lien', 'Une prop, par exemple taille="m"', 'Un état qui change au clic', 'Une table dans la base de données'], answer: 1, explain: 'Une propriété de variante devient une prop avec une liste fermée de valeurs. Le parent choisit : <code>&lt;Bouton taille="l" /&gt;</code>.' },
        { t: 'quiz', q: 'Lesquelles sont plutôt de l’<b>état</b> (et pas des props) ?', choices: ['Le texte tapé dans un champ de recherche', 'La couleur de la variante « danger » d’un bouton', 'Le fait qu’un menu déroulant soit ouvert', 'Le nom du chat affiché sur sa carte'], answer: [0, 2], explain: 'Ce qui change avec les interactions de l’utilisateur (texte tapé, menu ouvert) est de l’état. La variante et le nom sont choisis par le parent : ce sont des props.' },
        { t: 'fill', q: 'En React, comment appelle-t-on les « réglages » passés à un composant, comme <code>nom="Biscotte"</code> ?', answer: ['props', 'prop', 'les props', 'properties', 'propriétés'], mono: false, placeholder: 'Un mot', explain: 'Les <b>props</b> (abréviation de <i>properties</i>). En Angular, on parle d’<i>inputs</i>.' },
        { t: 'h', text: 'À toi : des composants… en fonctions' },
        { t: 'p', html: 'Un composant React est, au fond, une fonction : elle reçoit des props et renvoie de l’interface. Sans framework, on peut imiter l’idée avec des fonctions qui renvoient du HTML sous forme de texte.' },
        { t: 'ex', kind: 'js', id: 'fw-carte', title: 'Ton premier « composant »',
          task: 'Complète <code>CarteChat(props)</code> pour qu’elle renvoie exactement cette structure, avec le nom et le pelage reçus en props :<br><code>&lt;article class="carte"&gt;&lt;h3&gt;Biscotte&lt;/h3&gt;&lt;p&gt;Pelage : roux&lt;/p&gt;&lt;/article&gt;</code>',
          js: '// Un « composant » = une fonction qui reçoit des props\n// et renvoie de l\'interface (ici, une chaîne HTML).\nfunction CarteChat(props) {\n  return "";\n}\n\nconsole.log(CarteChat({ nom: "Biscotte", pelage: "roux" }));\nconsole.log(CarteChat({ nom: "Minuit", pelage: "noir" }));\n',
          checks: [
            { label: 'La carte commence par &lt;article class="carte"&gt; et finit par &lt;/article&gt;', test: '(s => /^\\s*<article class=["\']carte["\']>/.test(s) && /<\\/article>\\s*$/.test(s))(String(CarteChat({ nom: "Minuit", pelage: "noir" })))' },
            { label: 'Pour Minuit : &lt;h3&gt;Minuit&lt;/h3&gt;', test: '/<h3>\\s*Minuit\\s*<\\/h3>/.test(String(CarteChat({ nom: "Minuit", pelage: "noir" })))' },
            { label: 'Pour Minuit : &lt;p&gt;Pelage : noir&lt;/p&gt;', test: '/<p>\\s*Pelage\\s*:\\s*noir\\s*<\\/p>/.test(String(CarteChat({ nom: "Minuit", pelage: "noir" })))' },
          ],
          hint: 'Utilise une chaîne entre accents graves (<code>`…`</code>) et glisse les props avec <code>${props.nom}</code> et <code>${props.pelage}</code>.',
          solution: { js: '// Un « composant » = une fonction qui reçoit des props\n// et renvoie de l\'interface (ici, une chaîne HTML).\nfunction CarteChat(props) {\n  return `<article class="carte"><h3>${props.nom}</h3><p>Pelage : ${props.pelage}</p></article>`;\n}\n\nconsole.log(CarteChat({ nom: "Biscotte", pelage: "roux" }));\nconsole.log(CarteChat({ nom: "Minuit", pelage: "noir" }));\n' } },
        { t: 'ex', kind: 'js', id: 'fw-bouton', title: 'Une variante par défaut',
          task: 'Comme une propriété de variante Figma qui a une valeur par défaut : <code>Bouton</code> doit ajouter la classe <code>btn-</code> + variante, et utiliser <code>"secondaire"</code> quand aucune variante n’est donnée.<br>Exemple : <code>&lt;button class="btn btn-primaire"&gt;Adopter&lt;/button&gt;</code>',
          js: 'function Bouton({ label, variante }) {\n  return `<button class="btn">${label}</button>`;\n}\n\nconsole.log(Bouton({ label: "Adopter", variante: "primaire" }));\nconsole.log(Bouton({ label: "Annuler" }));\n',
          checks: [
            { label: 'variante "primaire" → class="btn btn-primaire"', test: '/class=["\']btn btn-primaire["\']/.test(Bouton({ label: "Adopter", variante: "primaire" }))' },
            { label: 'Sans variante → class="btn btn-secondaire"', test: '/class=["\']btn btn-secondaire["\']/.test(Bouton({ label: "Annuler" }))' },
            { label: 'Le texte du bouton est le label', test: '/>\\s*Annuler\\s*<\\/button>/.test(Bouton({ label: "Annuler" }))' },
          ],
          hint: 'On peut donner une valeur par défaut directement dans les paramètres : <code>function Bouton({ label, variante = "secondaire" })</code>.',
          solution: { js: 'function Bouton({ label, variante = "secondaire" }) {\n  return `<button class="btn btn-${variante}">${label}</button>`;\n}\n\nconsole.log(Bouton({ label: "Adopter", variante: "primaire" }));\nconsole.log(Bouton({ label: "Annuler" }));\n' } },
        { t: 'ex', kind: 'js', id: 'fw-liste', title: 'Composer des composants',
          task: 'Une <code>ListeChats</code> contient des <code>CarteChat</code>. Complète-la : elle renvoie un <code>&lt;ul&gt;</code> qui contient une <code>CarteChat</code> par chat, collées sans virgule.',
          js: 'function CarteChat({ nom }) {\n  return `<li class="carte">${nom}</li>`;\n}\n\n// Astuce : map transforme chaque chat en carte, join les colle.\nfunction ListeChats(chats) {\n  \n}\n\nconsole.log(ListeChats([{ nom: "Biscotte" }, { nom: "Minuit" }]));\n',
          checks: [
            { label: 'Renvoie un &lt;ul&gt;…&lt;/ul&gt;', test: '(s => /^\\s*<ul>/.test(s) && /<\\/ul>\\s*$/.test(s))(String(ListeChats([{ nom: "A" }])))' },
            { label: 'Trois chats → trois &lt;li class="carte"&gt;', test: '(String(ListeChats([{ nom: "Biscotte" }, { nom: "Minuit" }, { nom: "Caramel" }])).match(/<li class="carte">/g) || []).length === 3' },
            { label: 'Pas de virgule entre les cartes', test: '/<\\/li>\\s*<li/.test(String(ListeChats([{ nom: "A" }, { nom: "B" }]))) && !String(ListeChats([{ nom: "A" }, { nom: "B" }])).includes(",")' },
          ],
          hint: '<code>chats.map(CarteChat)</code> donne un tableau de chaînes ; <code>.join("")</code> les colle sans séparateur. Il reste à entourer le tout de <code>"&lt;ul&gt;"</code> et <code>"&lt;/ul&gt;"</code>.',
          solution: { js: 'function CarteChat({ nom }) {\n  return `<li class="carte">${nom}</li>`;\n}\n\nfunction ListeChats(chats) {\n  return "<ul>" + chats.map(CarteChat).join("") + "</ul>";\n}\n\nconsole.log(ListeChats([{ nom: "Biscotte" }, { nom: "Minuit" }]));\n' },
          success: 'Des composants dans des composants : c’est exactement comme ça qu’une appli React est construite.' },
      ],
    },

    /* ---------------- Leçon 4 ---------------- */
    {
      id: 'fw-trio', title: 'React, Vue, Angular : le même composant', minutes: 15,
      summary: 'Les trois grands du front, leur syntaxe, et une même carte de chat écrite de cinq façons.',
      blocks: [
        { t: 'p', html: 'Les trois grands outils du front partagent la même idée (des composants, un état, un rendu automatique), avec chacun sa personnalité. Voici leurs cartes d’identité, puis le même composant écrit de cinq façons.' },
        { t: 'h', text: 'React : « tout est JavaScript »' },
        { t: 'p', html: 'Créé chez Facebook (aujourd’hui Meta) et rendu public en 2013, React est une [[bibliothèque]] dédiée à l’interface. Sa particularité : le [[JSX]], une syntaxe qui permet d’écrire des balises <i>directement dans le JavaScript</i>. Un composant est une simple fonction qui renvoie du JSX.' },
        { t: 'code', lang: 'jsx', title: 'ListeChats.jsx (React)', code: 'import { useState } from "react";\n\nfunction ListeChats({ chats }) {\n  const [filtre, setFiltre] = useState("");\n  const visibles = chats.filter(c => c.nom.includes(filtre));\n\n  return (\n    <section>\n      <input value={filtre} onChange={e => setFiltre(e.target.value)} />\n      {visibles.length === 0 && <p>Aucun chat trouvé.</p>}\n      <ul>\n        {visibles.map(chat => (\n          <li key={chat.id}>{chat.nom}</li>\n        ))}\n      </ul>\n    </section>\n  );\n}' },
        { t: 'p', html: '<ul><li><code>{ }</code> dans le JSX = « ici, du JavaScript » : une valeur, une condition, une boucle.</li><li><code>className</code> au lieu de <code>class</code>, <code>onClick</code> au lieu de <code>onclick</code>.</li><li><code>useState</code> est un [[hook]] : il crée un état et renvoie la valeur + la fonction pour la changer. Quand on appelle <code>setFiltre</code>, React relance la fonction (le composant « re-render ») et met à jour l’écran.</li><li>Les listes se font avec <code>.map()</code>, et chaque élément reçoit une <code>key</code> unique pour que React s’y retrouve.</li></ul>' },
        { t: 'p', html: 'Autour de React : <b>React Native</b> pour les applis mobiles et <b>Next.js</b> pour les sites complets. En 2025, Meta a annoncé confier React à une fondation indépendante, la React Foundation.' },
        { t: 'h', text: 'Vue : le progressif' },
        { t: 'p', html: 'Créé en 2014 par <b>Evan You</b>, un ancien de Google, Vue se veut « progressif » : on peut l’ajouter à une seule page existante ou bâtir toute une appli avec. Il garde un HTML très classique, enrichi de [[directive|directives]] :' },
        { t: 'code', lang: 'vue', title: 'ListeChats.vue (Vue)', code: '<script setup>\nimport { ref, computed } from "vue";\n\nconst props = defineProps({ chats: Array });\nconst filtre = ref("");\nconst visibles = computed(() =>\n  props.chats.filter(c => c.nom.includes(filtre.value))\n);\n</script>\n\n<template>\n  <section>\n    <input v-model="filtre" />\n    <p v-if="visibles.length === 0">Aucun chat trouvé.</p>\n    <ul>\n      <li v-for="chat in visibles" :key="chat.id">{{ chat.nom }}</li>\n    </ul>\n  </section>\n</template>' },
        { t: 'p', html: '<ul><li><code>{{ }}</code> (les « moustaches ») affichent une valeur.</li><li><code>v-if</code>, <code>v-for</code>, <code>v-model</code> sont des directives : des attributs spéciaux pour une condition, une boucle, un lien avec un champ.</li><li><code>:attribut</code> lie une valeur JavaScript, <code>@click</code> écoute un événement.</li><li>[[Réactivité]] : <code>ref()</code> crée une valeur « surveillée » ; quand elle change, Vue met à jour exactement ce qui en dépend.</li><li>Script, template et style tiennent dans un fichier <code>.vue</code> : le [[Single File Component]].</li></ul>' },
        { t: 'h', text: 'Angular : la boîte à outils complète' },
        { t: 'p', html: 'Angular est le framework de <b>Google</b>. Attention à la confusion : <b>AngularJS</b> (2010) est l’ancêtre, aujourd’hui abandonné ; <b>Angular</b> (2016) est une réécriture totale, en <b>TypeScript</b>. C’est un vrai [[framework]] « tout compris » : navigation entre pages, formulaires, requêtes HTTP, tests… tout est fourni, avec des conventions strictes. Très apprécié des grosses équipes.' },
        { t: 'code', lang: 'ts', title: 'Un service et un composant (Angular)', code: '@Injectable({ providedIn: "root" })\nexport class ChatsService {\n  private http = inject(HttpClient);\n\n  // Renvoie un Observable (RxJS) : des données qui arriveront plus tard\n  getChats() {\n    return this.http.get<Chat[]>("/api/chats");\n  }\n}\n\n@Component({\n  selector: "app-liste-chats",\n  template: `\n    @if (chats().length === 0) {\n      <p>Aucun chat trouvé.</p>\n    }\n    <ul>\n      @for (chat of chats(); track chat.id) {\n        <li>{{ chat.nom }}</li>\n      }\n    </ul>\n  `,\n})\nexport class ListeChatsComponent {\n  private service = inject(ChatsService);\n  chats = toSignal(this.service.getChats(), { initialValue: [] });\n}' },
        { t: 'p', html: '<ul><li><b>Composants</b> : une classe TypeScript + un template HTML, décrits par le décorateur <code>@Component</code>.</li><li><b>Services</b> : des classes qui contiennent la logique partagée (aller chercher les chats sur le serveur, gérer le panier…).</li><li>[[Injection de dépendances]] : le composant ne fabrique pas son service, il le <b>demande</b> (<code>inject(ChatsService)</code>) et Angular le lui fournit. Comme un chat qui ne va pas chercher ses croquettes : on les lui apporte.</li><li>[[RxJS]] : une bibliothèque pour manier des flux de données dans le temps, les « Observables ». Puissante, réputée difficile.</li><li>Dans du code Angular plus ancien, tu verras <code>*ngIf</code>, <code>*ngFor</code> et <code>@Input()</code> : l’ancienne syntaxe de <code>@if</code>, <code>@for</code> et <code>input()</code>.</li></ul>' },
        { t: 'h', text: 'Le même composant, cinq façons' },
        { t: 'p', html: 'Mission : une carte de chat avec un compteur de cœurs et un bouton « Adopter » qui se désactive une fois cliqué. Compare surtout <b>où vit l’état</b> et <b>qui met l’écran à jour</b>.' },
        { t: 'tabs', items: CARTE },
        { t: 'table', head: ['', 'React', 'Vue', 'Angular'], rows: [
          ['Afficher une valeur', C('{nom}'), C('{{ nom }}'), C('{{ nom() }}')],
          ['Condition', C('{ok && <p>…</p>}'), C('v-if="ok"'), C('@if (ok) { … }')],
          ['Boucle', C('{chats.map(c => …)}'), C('v-for="c in chats"'), C('@for (c of chats; track c.id)')],
          ['Clic', C('onClick={f}'), C('@click="f"'), C('(click)="f()"')],
          ['Lier un attribut', C('disabled={x}'), C(':disabled="x"'), C('[disabled]="x"')],
          ['Créer un état', C('useState(0)'), C('ref(0)'), C('signal(0)')],
        ] },
        { t: 'dev', html: '<ul><li>« On est <b>sur du React</b> » = le front est écrit avec React.</li><li>« C’est un <b>hook</b> » = une fonction React qui commence par <code>use</code> (<code>useState</code>, <code>useEffect</code>…).</li><li>« Le composant <b>re-render</b> trop souvent » = il se redessine pour rien, ça ralentit l’interface.</li><li>« Il faut <b>remonter le state</b> » (<i>lift state up</i>) = placer l’état dans le parent pour que deux composants le partagent.</li><li>« C’est dans un <b>service</b> » (Angular) ; « je m’<b>abonne</b> à l’observable » (RxJS).</li></ul>' },
        { t: 'ux', html: 'Le choix du framework ne limite (presque) pas ce que tu peux designer : une animation, un formulaire, une carte interactive se font partout. Ce qui pèse vraiment sur ton travail, c’est la <b>librairie de composants</b> choisie par l’équipe (prochaine leçon).' },
        { t: 'quiz', q: 'Dans quel outil écrit-on <code>&lt;li v-for="chat in chats"&gt;</code> ?', choices: ['React', 'Vue', 'Angular', 'jQuery'], answer: 1, explain: 'Les directives <code>v-…</code> sont la signature de Vue. React utiliserait <code>chats.map(…)</code>, Angular <code>@for</code> (ou l’ancien <code>*ngFor</code>).' },
        { t: 'quiz', q: 'Quel langage Angular impose-t-il ?', choices: ['Python', 'TypeScript', 'PHP', 'Dart'], answer: 1, explain: 'Angular est écrit en TypeScript et l’utilise pour tous les projets. React et Vue le permettent sans l’imposer.' },
        { t: 'quiz', q: 'En React, que se passe-t-il quand on appelle <code>setCoeurs(coeurs + 1)</code> ?', choices: ['Rien, tant qu’on ne recharge pas la page', 'L’état change et React redessine le composant', 'Le navigateur ouvre une nouvelle page', 'Une requête part vers la base de données'], answer: 1, explain: 'La fonction de mise à jour de <code>useState</code> change l’état et déclenche un nouveau rendu du composant : UI = f(état).' },
        { t: 'fill', q: 'En Vue, quelle directive répète un élément pour chaque élément d’une liste ?', answer: ['v-for'], placeholder: 'v-…', explain: '<code>&lt;li v-for="chat in chats" :key="chat.id"&gt;</code>. Pour une condition, c’est <code>v-if</code>.' },
        { t: 'ex', kind: 'js', id: 'fw-conditionnel', title: 'Un rendu conditionnel',
          task: 'Comme <code>{adopte ? "Adopté !" : "Adopter"}</code> dans la version React : <code>BoutonAdopter</code> renvoie <code>&lt;button&gt;Adopter&lt;/button&gt;</code> si <code>adopte</code> est faux, et <code>&lt;button disabled&gt;Adopté !&lt;/button&gt;</code> s’il est vrai.',
          js: 'function BoutonAdopter({ adopte }) {\n  return "<button>Adopter</button>";\n}\n\nconsole.log(BoutonAdopter({ adopte: false }));\nconsole.log(BoutonAdopter({ adopte: true }));\n',
          checks: [
            { label: 'adopte: false → &lt;button&gt;Adopter&lt;/button&gt;', test: '/^\\s*<button>\\s*Adopter\\s*<\\/button>\\s*$/.test(BoutonAdopter({ adopte: false }))' },
            { label: 'adopte: true → le texte est « Adopté ! »', test: '/>\\s*Adopt[ée]\\s*!\\s*<\\/button>\\s*$/i.test(BoutonAdopter({ adopte: true }))' },
            { label: 'adopte: true → le bouton est désactivé (disabled)', test: '/^\\s*<button\\s+disabled(=["\']?(disabled)?["\']?)?\\s*>/i.test(BoutonAdopter({ adopte: true }))' },
          ],
          hint: 'Un <code>if (adopte) { return …; }</code> suivi du <code>return</code> actuel suffit. Ou, en une ligne, l’opérateur ternaire : <code>return adopte ? "…" : "…";</code>',
          solution: { js: 'function BoutonAdopter({ adopte }) {\n  return adopte\n    ? "<button disabled>Adopté !</button>"\n    : "<button>Adopter</button>";\n}\n\nconsole.log(BoutonAdopter({ adopte: false }));\nconsole.log(BoutonAdopter({ adopte: true }));\n' } },
      ],
    },

    /* ---------------- Leçon 5 ---------------- */
    {
      id: 'fw-choisir', title: 'Comparer, choisir, et ce que ça change pour toi', minutes: 12,
      summary: 'Le tableau comparatif, Svelte et les méta-frameworks, les librairies de composants, Storybook et les tokens.',
      blocks: [
        { t: 'p', html: 'Il n’y a pas de « meilleur » framework : il y a des outils adaptés à des équipes et à des projets. Voici de quoi suivre (et même nourrir) la discussion.' },
        { t: 'table', head: ['Outil', 'Année', 'Créé par', 'Type', 'Prise en main', 'Popularité (indicative)', 'Qui l’utilise'], rows: [
          ['<b>jQuery</b>', '2006', 'John Resig', '[[Bibliothèque]] (manipuler la page)', 'Très douce', 'En déclin pour les nouveaux projets, encore partout dans l’existant', 'WordPress, sites et back-offices anciens'],
          ['<b>React</b>', '2013', 'Facebook (Meta), puis la React Foundation (annoncée en 2025)', 'Bibliothèque d’interface', 'Moyenne', 'La plus utilisée d’après les grandes enquêtes', 'Meta, Netflix, Airbnb, Discord…'],
          ['<b>Vue</b>', '2014', 'Evan You et la communauté', 'Framework « progressif »', 'Douce', 'Très populaire, forte communauté en Asie', 'GitLab, Alibaba, écosystème Laravel…'],
          ['<b>Angular</b>', '2016 (AngularJS : 2010)', 'Google', '[[Framework]] complet', 'Raide', 'Solide, surtout en entreprise', 'Google, banques, assurances, grands groupes'],
          ['<b>Svelte</b>', '2016', 'Rich Harris', 'Framework compilé', 'Douce', 'Plus petit, mais parmi les plus appréciés', 'Médias, start-ups'],
        ], caption: 'Popularité : d’après les grandes enquêtes de développeurs (Stack Overflow, State of JavaScript). Ces classements bougent chaque année : ce sont des tendances, pas des vérités.' },
        { t: 'p', html: '<b>Svelte</b> mérite un mot : au lieu d’embarquer une bibliothèque dans le navigateur, c’est un <b>compilateur</b> qui transforme tes composants en JavaScript optimisé au moment du build. Résultat : des sites légers, et une syntaxe très proche du HTML.' },
        { t: 'h', text: 'Les méta-frameworks' },
        { t: 'p', html: 'React ou Vue seuls ne gèrent que l’interface. Pour un site complet, on les enveloppe souvent dans un [[méta-framework]] qui ajoute les pages et leurs URL, le rendu côté serveur ([[SSR]]) pour la vitesse et le référencement, l’optimisation des images…' },
        { t: 'cards', items: [
          { title: 'Next.js', color: '#ff8a65', html: 'Construit sur <b>React</b> par l’entreprise Vercel (alors appelée ZEIT), en 2016. Le choix par défaut de beaucoup de projets React.' },
          { title: 'Nuxt', color: '#3fd8b0', html: 'Construit sur <b>Vue</b> (2016). Même idée, côté Vue.' },
          { title: 'SvelteKit', color: '#ffc847', html: 'Le méta-framework officiel de <b>Svelte</b>.' },
          { title: 'Et aussi…', color: '#c7a6ff', html: 'Angular intègre directement le rendu serveur ; <b>Astro</b> est très apprécié pour les sites de contenu.' },
        ] },
        { t: 'h', text: 'Comment une équipe choisit' },
        { t: 'steps', items: [
          { title: 'Ce que l’équipe connaît déjà', html: 'Le critère n° 1, honnêtement. Une équipe experte en Vue sera plus efficace en Vue.' },
          { title: 'La taille et la durée du projet', html: 'Un petit site n’a pas besoin d’un framework complet ; une appli maintenue dix ans par cinquante personnes a besoin de conventions.' },
          { title: 'Les besoins', html: 'Référencement (SSR), applis mobiles (React Native), temps réel, performances sur petits téléphones…' },
          { title: 'L’écosystème', html: 'Librairies de composants disponibles, outils, facilité à recruter.' },
          { title: 'L’existant', html: 'On ne réécrit pas tout un site du jour au lendemain : on migre écran par écran.' },
        ] },
        { t: 'p', html: 'À toi de jouer : quel outil l’équipe choisirait-elle le plus souvent ?' },
        { t: 'widget', name: 'fw-choose' },
        { t: 'h', text: 'Ce que ça change pour toi, designer' },
        { t: 'p', html: 'Une équipe ne code presque jamais ses composants à partir de zéro : elle part d’une [[librairie de composants]], puis la personnalise aux couleurs et typographies de la marque.' },
        { t: 'table', head: ['Librairie', 'Pour', 'Style de départ', 'Bon à savoir'], rows: [
          ['<b>MUI</b> (Material UI)', 'React', 'Material Design', 'Très répandue ; des kits Figma existent.'],
          ['<b>Vuetify</b>', 'Vue', 'Material Design', 'La référence historique côté Vue.'],
          ['<b>Angular Material</b>', 'Angular', 'Material Design', 'Maintenue par l’équipe Angular de Google.'],
          ['<b>shadcn/ui</b>', 'React (+ Tailwind CSS)', 'Sobre, à personnaliser', 'Très en vogue : le code des composants est copié dans le projet, donc modifiable à volonté.'],
          ['<b>PrimeVue, PrimeNG, PrimeReact</b>', 'Vue, Angular, React', 'Plusieurs thèmes', 'Catalogue énorme (tableaux de données, calendriers…).'],
          ['<b>Bootstrap</b>', 'Tous (HTML, CSS, JS)', 'Bootstrap', 'Le grand classique, avec ou sans framework.'],
        ] },
        { t: 'ux', html: 'Avant de dessiner un écran, demande : « On utilise quelle librairie de composants ? » Si c’est MUI, partir d’un kit Material t’évite de dessiner un sélecteur de date que personne ne pourra coder sans tout réécrire. Tu restes libre de la personnaliser : couleurs, arrondis, typographies passent par les tokens.' },
        { t: 'h', text: 'Storybook : le catalogue vivant' },
        { t: 'p', html: '[[Storybook]] affiche chaque composant du code <b>isolé</b>, dans tous ses états : bouton normal, désactivé, en chargement, avec un texte très long… Chaque état s’appelle une <i>story</i>. Il fonctionne avec React, Vue, Angular, Svelte et d’autres.' },
        { t: 'code', lang: 'js', title: 'Bouton.stories.js', code: '// Chaque export = un état du composant à vérifier\nimport { Bouton } from "./Bouton";\n\nexport default { component: Bouton };\n\nexport const Primaire = { args: { label: "Adopter", variante: "primaire" } };\nexport const Desactive = { args: { label: "Adopter", disabled: true } };\nexport const TexteTresLong = { args: { label: "Adopter ce chat absolument adorable" } };' },
        { t: 'ux', html: 'Storybook est ton meilleur allié pour la <b>recette design</b> : tu compares chaque story à ta maquette, sans fouiller toute l’appli pour trouver le bon état. Demande le lien à l’équipe, et propose des stories pour les cas limites (texte long, nom vide, 0 résultat).' },
        { t: 'h', text: 'Les design tokens : le pont entre Figma et le code' },
        { t: 'p', html: 'Un [[design token]] est une décision de design nommée : <code>couleur-primaire = #ff7a45</code>, <code>espace-m = 16px</code>, <code>rayon-carte = 16px</code>. Dans Figma, ce sont tes <b>variables</b> ; dans le code, des variables CSS ou le thème de la librairie. On change le token à un seul endroit, et tout le produit suit.' },
        { t: 'code', lang: 'css', title: 'tokens.css', code: ':root {\n  --couleur-primaire: #ff7a45;\n  --couleur-texte: #2a1a33;\n  --espace-m: 16px;\n  --rayon-carte: 16px;\n}\n\n.carte-chat {\n  padding: var(--espace-m);\n  border-radius: var(--rayon-carte);\n  color: var(--couleur-texte);\n}\n.carte-chat button {\n  background: var(--couleur-primaire);\n}' },
        { t: 'p', html: 'Des outils comme Tokens Studio ou Style Dictionary font le lien entre les variables Figma et le code, et un format standard de fichier de tokens est porté par un groupe communautaire du W3C (le Design Tokens Community Group).' },
        { t: 'dev', html: '<ul><li>« On est sur MUI, on <b>surcharge le thème</b> » = on garde les composants de la librairie en changeant couleurs, typos, arrondis.</li><li>« C’est dans le <b>Storybook</b> » = tu peux voir le composant et tous ses états.</li><li>« Ce <b>token</b> n’existe pas, on le crée ? » = cette couleur ou cet espacement n’est pas encore dans le système.</li><li>« On n’a pas ce composant <b>dans la lib</b> » = il faudra le créer (et le designer avec soin).</li></ul>' },
        { t: 'quiz', q: 'Next.js est construit sur…', choices: ['Vue', 'Angular', 'React', 'jQuery'], answer: 2, explain: 'Next.js est le méta-framework le plus connu de React. Son équivalent pour Vue s’appelle Nuxt.' },
        { t: 'quiz', q: 'Ton équipe Vue veut une librairie de composants au style Material Design. Laquelle, le plus probablement ?', choices: ['MUI', 'Vuetify', 'Angular Material', 'Storybook'], answer: 1, explain: 'Vuetify pour Vue, MUI pour React, Angular Material pour Angular. Storybook n’est pas une librairie de composants mais un catalogue pour les présenter.' },
        { t: 'fill', q: 'Quel outil présente les composants du code isolés, dans tous leurs états (les « stories ») ?', answer: ['Storybook', 'story book'], mono: false, placeholder: 'Son nom', explain: 'Storybook : idéal pour comparer le code à tes maquettes, état par état.' },
      ],
    },
  ],
});

/* =================== Lexique =================== */
PB.terms([
  { term: 'Bibliothèque', cat: 'Frameworks', also: ['librairie', 'library', 'lib'], def: 'Ensemble de code réutilisable qu’on appelle quand on en a besoin. C’est ton code qui garde le contrôle. React et jQuery sont des bibliothèques.', say: '« On ajoute une lib pour les dates ? » — « librairie » est un faux ami, mais tout le monde le dit.' },
  { term: 'Framework', cat: 'Frameworks', also: ['cadriciel'], def: 'Structure de travail complète qui impose son organisation et appelle ton code au bon moment (inversion de contrôle). Angular, Laravel, Django sont des frameworks.' },
  { term: 'Vanilla JS', cat: 'Frameworks', also: ['vanilla', 'JS natif'], def: 'Du JavaScript « nature », sans bibliothèque ni framework.', say: '« On le fait en vanilla » = sans dépendance, avec le JavaScript du navigateur.' },
  { term: 'État', cat: 'Frameworks', also: ['state', 'etat'], def: 'Les données qui décrivent l’interface à un instant donné (favoris, menu ouvert, texte tapé, chargement en cours). L’interface en découle : UI = f(état).', say: '« C’est stocké dans le state du composant. »' },
  { term: 'Rendu', cat: 'Frameworks', also: ['render', 're-render', 'rendering'], def: 'Le calcul de l’interface à partir de l’état et des props. Quand l’état change, le composant fait un nouveau rendu (il « re-render »).', say: '« Ça re-render trop » = le composant se redessine pour rien.' },
  { term: 'Déclaratif', cat: 'Frameworks', also: ['déclarative', 'programmation déclarative'], def: 'Style où l’on décrit <b>le résultat voulu</b> pour chaque état, et l’outil s’occupe des changements. React, Vue, Angular, SwiftUI, SQL sont déclaratifs.' },
  { term: 'Impératif', cat: 'Frameworks', also: ['impérative', 'programmation impérative'], def: 'Style où l’on donne <b>chaque étape</b> à exécuter : « change ce texte, puis cache ce bloc ». Le vanilla JS et jQuery sont impératifs.' },
  { term: 'Composant', cat: 'Frameworks', also: ['component', 'composants'], def: 'Morceau d’interface réutilisable qui regroupe structure, style et comportement : un bouton, une carte, une liste. Il reçoit des props et peut avoir un état. L’équivalent code d’un composant Figma.', say: '« C’est un composant réutilisable, on le met dans la lib. »' },
  { term: 'Props', cat: 'Frameworks', also: ['prop', 'properties', 'inputs'], def: 'Les réglages qu’un composant reçoit de son parent (nom, variante, désactivé…). Le composant les lit sans les modifier. L’équivalent des propriétés d’une instance Figma.', say: '« Il faut passer une prop disabled au bouton. »' },
  { term: 'Hook', cat: 'Frameworks', also: ['hooks', 'useState', 'useEffect'], def: 'Fonction spéciale de React qui commence par <code>use</code> : <code>useState</code> crée un état, <code>useEffect</code> lance une action après le rendu…' },
  { term: 'JSX', cat: 'Frameworks', also: ['TSX'], def: 'Syntaxe de React qui permet d’écrire des balises façon HTML dans du JavaScript : <code>&lt;h3&gt;{nom}&lt;/h3&gt;</code>. Elle est transpilée en JavaScript classique.' },
  { term: 'DOM virtuel', cat: 'Frameworks', also: ['virtual DOM', 'VDOM'], def: 'Copie légère de la page en mémoire. React (et Vue) comparent l’ancienne et la nouvelle version pour ne modifier dans la vraie page que ce qui a changé.' },
  { term: 'Directive', cat: 'Frameworks', also: ['directives', 'v-if', 'v-for', 'v-model'], def: 'Attribut spécial dans un template qui ajoute un comportement : <code>v-if</code> (condition), <code>v-for</code> (boucle), <code>v-model</code> (lien avec un champ) en Vue.' },
  { term: 'Réactivité', cat: 'Frameworks', also: ['réactif', 'reactivity', 'signal', 'signals'], def: 'Mécanisme qui met automatiquement l’affichage à jour quand une valeur change. Vue utilise <code>ref()</code>, Angular et d’autres des « signals ».' },
  { term: 'Single File Component', cat: 'Frameworks', also: ['SFC', 'fichier .vue'], def: 'Fichier <code>.vue</code> qui réunit le script, le template HTML et le style d’un composant Vue.' },
  { term: 'Injection de dépendances', cat: 'Frameworks', also: ['DI', 'dependency injection', 'service Angular'], def: 'Principe où un composant <b>demande</b> ce dont il a besoin (un service) au lieu de le fabriquer lui-même ; le framework le lui fournit. Central dans Angular.' },
  { term: 'RxJS', cat: 'Frameworks', also: ['Observable', 'observables'], def: 'Bibliothèque pour gérer des flux de données qui arrivent dans le temps (les Observables). Très utilisée par Angular.', say: '« Je m’abonne à l’observable » = je réagis à chaque nouvelle donnée.' },
  { term: 'jQuery', cat: 'Frameworks', def: 'Bibliothèque JavaScript de 2006 qui simplifiait la manipulation de la page avec la fonction <code>$</code>. En déclin pour les nouveaux projets, mais encore très présente (WordPress).', say: '« C’est du legacy en jQuery. »' },
  { term: 'Méta-framework', cat: 'Frameworks', also: ['meta-framework', 'Next.js', 'Nuxt', 'SvelteKit'], def: 'Framework construit au-dessus d’une bibliothèque d’interface pour faire un site complet : pages, URL, rendu serveur. Next.js (React), Nuxt (Vue), SvelteKit (Svelte).' },
  { term: 'SSR', cat: 'Frameworks', also: ['rendu côté serveur', 'server-side rendering'], def: 'Rendu côté serveur : le serveur envoie une page HTML déjà remplie, plus rapide à afficher et mieux référencée, que le JavaScript rend ensuite interactive.' },
  { term: 'Librairie de composants', cat: 'Frameworks', also: ['bibliothèque de composants', 'UI kit', 'MUI', 'Vuetify', 'Angular Material'], def: 'Collection de composants prêts à l’emploi (boutons, champs, modales, tableaux…) qu’une équipe personnalise : MUI, Vuetify, Angular Material, shadcn/ui…' },
  { term: 'Design system', cat: 'Frameworks', also: ['système de design', 'design systems'], def: 'Ensemble cohérent de principes, de tokens et de composants partagés entre design et code (Material Design, Carbon, DSFR…).' },
  { term: 'Storybook', cat: 'Frameworks', also: ['story', 'stories'], def: 'Outil qui présente chaque composant du code isolé, dans tous ses états (les « stories »). Idéal pour la recette design.' },
  { term: 'Design token', cat: 'Frameworks', also: ['design tokens', 'tokens', 'token'], def: 'Décision de design nommée et partagée (couleur, espacement, rayon, typo) : les variables Figma d’un côté, les variables CSS ou le thème de l’autre.', say: '« Ce token n’existe pas, on le crée ? »' },
  { term: 'Legacy', cat: 'Frameworks', also: ['code legacy', 'code hérité'], def: 'Code ancien, toujours en service, souvent écrit avec des outils dépassés. On le maintient avec prudence ou on le migre petit à petit.' },
]);

PB.memo({ title: 'Bibliothèques & frameworks', color: '#ff8a65', rows: [
  ['UI = f(état)', 'L’interface est calculée à partir des données'],
  ['props', 'Réglages reçus du parent (≈ propriétés d’instance Figma)'],
  ['state', 'Mémoire interne qui change avec les interactions'],
  ['$(".btn").on("click", f)', 'jQuery : écouter un clic (impératif)'],
  ['useState(0)', 'React : créer un état'],
  ['{nom}', 'React (JSX) : afficher une valeur'],
  ['{{ nom }}', 'Vue et Angular : afficher une valeur'],
  ['v-if · v-for', 'Vue : condition · boucle'],
  ['@if · @for', 'Angular : condition · boucle'],
  ['onClick · @click · (click)', 'Clic en React · Vue · Angular'],
  ['Next.js · Nuxt', 'Méta-frameworks de React · Vue'],
  ['MUI · Vuetify · Angular Material', 'Librairies de composants'],
  ['Storybook', 'Catalogue des composants dans tous leurs états'],
  ['design token', 'Variable de design partagée Figma ↔ code'],
] });
})();
