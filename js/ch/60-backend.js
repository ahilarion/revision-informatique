/* Chapitre 60 : Back-end & API — client/serveur, voyage d'une requête, HTTP, API REST, architectures (monolithe, SOA,
   microservices), exposition des services, impact du back-end sur l'UX. */
(function () {
const { esc } = PB;
const $ = (s, r) => r.querySelector(s);
const $$ = (s, r) => [...r.querySelectorAll(s)];
const wait = ms => new Promise(r => setTimeout(r, ms));
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- styles du chapitre ---------- */
if (!document.getElementById('bk-style')) {
  const st = document.createElement('style'); st.id = 'bk-style';
  st.textContent = `
.bk-card{border:1px solid var(--line-strong);border-radius:14px;background:var(--card);box-shadow:var(--shadow);padding:14px 16px}
.bk-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.bk-lab{font-weight:700;font-size:13.5px;color:var(--soft)}
.bk-ctl{display:grid;gap:2px;flex:1 1 200px;min-width:0}
.bk-ctl input[type=range]{width:100%;min-height:44px;accent-color:var(--tang)}
.bk-ctl output{font-weight:700}
.bk-sel{font:700 15px var(--text);min-height:44px;padding:6px 10px;border-radius:12px;border:1px solid var(--line-strong);background:var(--card);color:var(--ink)}
.bk-in{font:15px var(--mono);min-height:44px;padding:8px 10px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);min-width:0}
.bk-in:focus,.bk-sel:focus{outline:3px solid var(--sky);outline-offset:1px}
.bk-check{display:inline-flex;gap:8px;align-items:center;min-height:44px;font-weight:700;cursor:pointer}
.bk-check input{width:20px;height:20px;accent-color:var(--tang)}
.bk-phone{border:1.5px solid #1d1a1f38;border-radius:14px;background:#ffffff;color:#1d1a1f;padding:14px 12px 16px;box-shadow:var(--shadow);font-family:var(--text);position:relative;overflow:hidden}
.bk-phone .notch{width:60px;height:6px;border-radius:9px;background:#1d1a1f;margin:0 auto 10px;opacity:.8}
.bk-phone .btn{border-color:#1d1a1f;color:#1d1a1f;box-shadow:var(--shadow)}
.bk-phone .btn.main{background:#ff7a45}
.bk-phone .btn[disabled]{opacity:.65}
.bk-spin{width:18px;height:18px;border-radius:50%;border:3px solid #1d1a1f33;border-top-color:#1d1a1f;display:inline-block;animation:bk-rot .8s linear infinite;vertical-align:-3px}
@keyframes bk-rot{to{transform:rotate(360deg)}}
.bk-spin[hidden]{display:none}
.bk-trip{display:grid;grid-template-columns:230px minmax(0,1fr);gap:16px;align-items:start}
@media(max-width:760px){.bk-trip{grid-template-columns:minmax(0,1fr)}.bk-trip .bk-phone img{width:104px!important;float:left;margin-right:12px}.bk-trip .bk-phone [data-adopt]{clear:both}}
.bk-steps{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.bk-steps li{display:grid;grid-template-columns:30px minmax(0,1fr) auto;gap:8px;align-items:start;padding:6px 8px;border-radius:12px;border:2px solid transparent;transition:background .2s,border-color .2s}
.bk-steps li.on{border-color:var(--ink);background:var(--card2)}
.bk-steps li.done .n{background:var(--mint);color:#fff}
.bk-steps .n{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font:600 14px var(--display);border:1px solid var(--line-strong);background:var(--card)}
.bk-steps .ms{font:700 13px var(--mono);white-space:nowrap;color:var(--soft)}
.bk-steps .z{font-size:11.5px;font-weight:700;padding:1px 7px;border-radius:99px;margin-left:6px;color:#1d1a1f;white-space:nowrap}
.bk-steps .d{font-size:15px;margin-top:4px}
.bk-wf{height:10px;border-radius:9px;background:var(--line);margin-top:5px;overflow:hidden;position:relative}
.bk-wf i{position:absolute;top:0;bottom:0;border-radius:9px}
.bk-total{font-weight:700;font-size:17px}
.bk-verdict{padding:8px 12px;border-radius:12px;font-weight:700;font-size:15px}
.bk-codes{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
.bk-code{min-height:52px;border-radius:14px;border:1px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;font:700 14px var(--text);text-align:left;padding:6px 10px;line-height:1.2}
.bk-code b{font:600 19px var(--display);display:block}
.bk-code:hover{border-color:var(--ink)}
.bk-code.right{border-color:var(--mint);background:var(--mint-bg)}
.bk-code.wrong{border-color:var(--pink);background:var(--pink-bg)}
.bk-sit{font-size:19px;font-weight:700;margin:6px 0 12px;font-family:var(--display);font-weight:500}
.bk-pm-top{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:8px;align-items:center}
@media(max-width:560px){.bk-pm-top{grid-template-columns:auto minmax(0,1fr)}.bk-pm-top .send{grid-column:1/-1}}
.bk-url{display:flex;align-items:center;border:1px solid var(--line);border-radius:12px;background:var(--bg);min-height:44px;overflow:hidden}
.bk-url span{font:13px var(--mono);color:var(--soft);padding-left:10px;white-space:nowrap}
.bk-url input{border:0;background:transparent;flex:1;min-width:0;font:15px var(--mono);color:var(--ink);padding:8px 8px 8px 2px;outline:none}
.bk-url:focus-within{outline:3px solid var(--sky)}
.bk-status{display:inline-flex;align-items:center;gap:8px;padding:4px 12px;border-radius:99px;font:700 15px var(--mono);color:#1d1a1f;border:1.5px solid #1d1a1f38}
.bk-resp{border-top:1.5px dashed var(--line-strong);margin-top:12px;padding-top:12px;display:grid;gap:10px}
.bk-heads{font:13px/1.6 var(--mono);background:var(--card2);border-radius:12px;padding:8px 12px;overflow-x:auto;white-space:pre}
.bk-presets .chip{font-size:13.5px;text-align:left}
.bk-base{display:none;font-size:13.5px;margin-top:-4px}
@media(max-width:560px){.bk-url span{display:none}.bk-url input{padding-left:10px}.bk-base{display:block}}
.bk-diag svg{width:100%;height:auto;display:block}
.bk-phones{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}
.bk-screen{height:250px;border-radius:14px;background:#fff;border:2px solid #1d1a1f22;overflow:hidden;position:relative}
.bk-screen .hd{background:#ff7a45;color:#1d1a1f;font-weight:700;padding:8px 10px;font-size:14px}
.bk-item{display:flex;gap:10px;align-items:center;padding:8px 10px;border-bottom:1px solid #1d1a1f14}
.bk-av{width:36px;height:36px;border-radius:50%;flex:none;border:1.5px solid #1d1a1f38}
.bk-av.bk-head{border:0;border-radius:0}
.bk-av.bk-head svg{width:100%;height:100%;display:block}
.bk-item b{display:block;font-size:14px}.bk-item small{font-size:12.5px;color:#69636e}
.bk-sk{background:linear-gradient(90deg,#eeeae6 25%,#f6f4f0 50%,#eeeae6 75%);background-size:300% 100%;animation:bk-sh 1.2s linear infinite;border-radius:8px}
@keyframes bk-sh{from{background-position:100% 0}to{background-position:-50% 0}}
@media (prefers-reduced-motion: reduce){.bk-sk,.bk-spin{animation:none}}
.bk-fade{animation:bk-in .35s ease}
@keyframes bk-in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.bk-center{position:absolute;inset:36px 0 0;display:grid;place-items:center;color:#69636e;font-size:13px;text-align:center}
.bk-timer{font:700 13px var(--mono);color:var(--soft)}
.bk-heart{width:52px;height:52px;border-radius:50%;border:1.5px solid #1d1a1f38;background:#fff;display:grid;place-items:center;cursor:pointer;box-shadow:var(--shadow)}
.bk-heart svg{width:28px;height:28px}
.bk-heart:focus-visible{outline:3px solid var(--sky);outline-offset:2px}
.bk-log{font:12.5px/1.5 var(--mono);background:#0f0d12;color:#e9e5df;border-radius:10px;padding:8px 10px;min-height:92px;max-height:140px;overflow:auto}
.bk-log .bad{color:#ff8fa3}.bk-log .ok{color:#9fe5c6}
.bk-url-anat{font:clamp(13px,2.6vw,17px)/2.2 var(--mono);overflow-wrap:anywhere}
.bk-url-anat span{padding:3px 4px;border-radius:6px;color:#1d1a1f}
`;
  document.head.appendChild(st);
}
const ZONES = { front: ['Navigateur', '#ffd6c2'], net: ['Réseau', '#cfe8ff'], back: ['Serveur', '#ffe9a8'], db: ['Base', '#c9f2e3'] };
const verdict = ms => ms < 100 ? ['Instantané : l’action semble immédiate.', 'var(--mint-bg)']
  : ms < 1000 ? ['Fluide : un petit délai se remarque, mais on reste concentrée. Un retour visuel sur le bouton suffit.', 'var(--mint-bg)']
  : ms < 10000 ? ['Ça se sent : sans indicateur de chargement, on croit que c’est cassé… et on reclique.', 'var(--sun-bg)']
  : ['Trop long : l’attention décroche. Barre de progression, possibilité d’annuler, notification à la fin.', 'var(--pink-bg)'];
const fmtMs = ms => ms >= 1000 ? (ms / 1000).toFixed(ms >= 10000 ? 0 : 1).replace('.', ',') + ' s' : Math.round(ms) + ' ms';

/* =====================================================================
   Widget : le voyage d'une requête (animé, pas à pas, curseurs réseau / serveur)
   ===================================================================== */
const NETS = [['Fibre', 8], ['4G', 45], ['3G', 200], ['Wi-Fi du train', 700]];
const SRVS = [['Rapide', 1], ['Normal', 3], ['Chargé', 12], ['Saturé', 80]];
PB.widget('back-trip', (el) => {
  let net = 1, srv = 1, cur = -1, running = false, slow = false, feedback = true, clicks = 0, runId = 0;
  const STEPS = [
    { z: 'front', t: 'Clic sur « Adopter Yuna »', d: 'Le navigateur détecte le clic sur le bouton. Le JavaScript de la page prend le relais.', ms: () => 5 },
    { z: 'front', t: 'Le JavaScript prépare la requête', d: '<code>fetch("/api/adoptions", { method: "POST", … })</code> fabrique une [[requête HTTP]] : la méthode POST, l’adresse, le jeton de connexion et un corps JSON <code>{"chat_id": 1}</code>.', ms: () => 3 },
    { z: 'net', t: 'Aller : la requête voyage', d: 'Elle traverse Internet jusqu’au serveur : box, antennes, câbles, data center. C’est la [[latence]] réseau : elle dépend surtout de la connexion de l’utilisatrice.', ms: () => NETS[net][1] },
    { z: 'back', t: 'L’API reçoit et vérifie', d: 'Le routeur de l’[[API]] trouve le code qui gère <code>POST /adoptions</code>. Il vérifie le jeton : qui es-tu, as-tu le droit ? Sinon, réponse <b>401</b>.', ms: () => 4 * SRVS[srv][1] },
    { z: 'back', t: 'Logique métier', d: 'Les règles du refuge : Yuna est-elle encore disponible ? Le formulaire est-il complet ? Sinon, réponse <b>409</b> ou <b>422</b> avec un message.', ms: () => 8 * SRVS[srv][1] },
    { z: 'db', t: 'Base de données', d: 'Une transaction SQL : <code>INSERT INTO adoptions …</code> puis <code>UPDATE chats SET adopte = 1 …</code>. Tout ou rien : jamais l’un sans l’autre.', ms: () => 25 * SRVS[srv][1] },
    { z: 'net', t: 'Retour : la réponse JSON', d: 'Le serveur répond <b>201 Created</b> avec un petit JSON <code>{"id": 8, "statut": "en_attente"}</code>, qui refait le chemin inverse.', ms: () => NETS[net][1] + 5 },
    { z: 'front', t: 'Mise à jour de l’interface', d: 'Le JavaScript lit le JSON et modifie la page sans la recharger : bouton désactivé, message « Demande envoyée ! ».', ms: () => 12 },
  ];
  const POS = [[60, 40], [130, 40], [265, 26], [405, 40], [490, 40], [625, 40], [265, 54], [90, 40]];
  el.innerHTML = `<div class="bk-card">
    <svg viewBox="0 0 700 112" aria-hidden="true" style="width:100%;height:auto;display:block;margin-bottom:10px">
      <rect x="2" y="6" width="176" height="100" rx="16" fill="${ZONES.front[1]}" stroke="#1d1a1f" stroke-width="2"/>
      <rect x="182" y="6" width="166" height="100" rx="16" fill="${ZONES.net[1]}" stroke="#1d1a1f" stroke-width="2"/>
      <rect x="352" y="6" width="196" height="100" rx="16" fill="${ZONES.back[1]}" stroke="#1d1a1f" stroke-width="2"/>
      <rect x="552" y="6" width="146" height="100" rx="16" fill="${ZONES.db[1]}" stroke="#1d1a1f" stroke-width="2"/>
      <g font-family="Gabarito,Figtree,sans-serif" font-size="27" font-weight="600" fill="#1d1a1f" text-anchor="middle"><text x="90" y="96">Navigateur</text><text x="265" y="96">Internet</text><text x="450" y="96">Serveur (API)</text><text x="625" y="96">Base</text></g>
      <path d="M150 26 H520" stroke="#ff7a45" stroke-width="4" stroke-dasharray="8 8" fill="none"/><path d="M600 54 H130" stroke="#0f9f7c" stroke-width="4" stroke-dasharray="8 8" fill="none"/>
      <g data-tok style="transition:transform .35s ease"><circle r="15" fill="#ffc847" stroke="#1d1a1f" stroke-width="2"/><g transform="translate(-10 -10) scale(.5)">${PB.paw('#ff7a45', '').replace(/<\/?svg[^>]*>/g, '')}</g></g>
    </svg>
    <div class="bk-trip">
      <div>
        <div class="bk-phone" aria-label="Téléphone simulé">
          <div class="notch"></div>
          <img src="${PB.assets['yuna.png']}" alt="Yuna, chatte écaille de tortue" style="width:100%;border-radius:16px;border:2px solid #2a1a33;display:block">
          <b style="display:block;font:600 20px var(--display);margin-top:8px">Yuna</b>
          <span style="font-size:14px;color:#6c5874">3 ans · refuge de Lyon</span>
          <button class="btn main" type="button" data-adopt style="width:100%;margin-top:10px">Adopter Yuna</button>
          <div data-msg style="font-size:13.5px;margin-top:8px;min-height:38px;font-weight:700" aria-live="polite"></div>
        </div>
        <div class="bk-row" style="margin-top:10px" role="group" aria-label="Retour visuel"><span class="bk-lab">Retour visuel pendant l’attente :</span><button class="chip" type="button" aria-pressed="true" data-fb="1">Oui</button><button class="chip" type="button" aria-pressed="false" data-fb="0">Non</button></div>
      </div>
      <div>
        <div class="bk-row" style="margin-bottom:8px">
          <label class="bk-ctl"><span class="bk-lab">Réseau de l’utilisatrice : <output data-o="net"></output></span><input type="range" min="0" max="3" step="1" value="1" data-r="net"></label>
          <label class="bk-ctl"><span class="bk-lab">Serveur : <output data-o="srv"></output></span><input type="range" min="0" max="3" step="1" value="1" data-r="srv"></label>
        </div>
        <ol class="bk-steps"></ol>
        <div class="bk-row" style="justify-content:space-between;margin-top:10px"><span class="bk-total" data-total></span></div>
        <div class="bk-verdict" data-verdict style="margin-top:6px"></div>
        <div class="bk-row" style="margin-top:10px">
          <button class="btn small main" type="button" data-slow>▶ Voir au ralenti</button>
          <button class="btn small" type="button" data-prev aria-label="Étape précédente">← Étape</button>
          <button class="btn small" type="button" data-next aria-label="Étape suivante">Étape →</button>
        </div>
      </div>
    </div>
    <p class="muted" style="font-size:14px;margin-top:10px">Clique sur le bouton du téléphone (en temps réel), ou fais défiler les étapes. Les durées sont indicatives, mais les ordres de grandeur sont réalistes.</p>
  </div>`;
  const ol = $('.bk-steps', el), tok = $('[data-tok]', el), btn = $('[data-adopt]', el), msg = $('[data-msg]', el);
  const total = () => STEPS.reduce((s, x) => s + x.ms(), 0);
  const draw = () => {
    const T = total(); let acc = 0;
    $('[data-o=net]', el).textContent = NETS[net][0] + ` (${NETS[net][1]} ms par trajet)`;
    $('[data-o=srv]', el).textContent = SRVS[srv][0];
    ol.innerHTML = STEPS.map((s, i) => {
      const ms = s.ms(), left = acc / T * 100; acc += ms;
      return `<li class="${i === cur ? 'on' : ''} ${i < cur ? 'done' : ''}"><span class="n">${i + 1}</span><div><b>${s.t}</b><span class="z" style="background:${ZONES[s.z][1]}">${ZONES[s.z][0]}</span>${i === cur ? `<div class="d">${PB.rich(s.d)}</div>` : ''}<div class="bk-wf" aria-hidden="true"><i style="left:${left}%;width:${Math.max(ms / T * 100, .8)}%;background:${s.z === 'net' ? '#6ec6ff' : s.z === 'db' ? '#3fd8b0' : s.z === 'back' ? '#ffc847' : '#ff7a45'}"></i></div></div><span class="ms">${fmtMs(ms)}</span></li>`;
    }).join('');
    $('[data-total]', el).textContent = 'Total : ' + fmtMs(T);
    const [v, bg] = verdict(T); const vd = $('[data-verdict]', el); vd.textContent = v; vd.style.background = bg;
    const pi = Math.min(Math.max(cur, 0), POS.length - 1);
    tok.setAttribute('transform', `translate(${POS[pi][0]} ${POS[pi][1]})`);
  };
  const resetPhone = () => { btn.disabled = false; btn.innerHTML = 'Adopter Yuna'; msg.textContent = ''; clicks = 0; };
  const run = async (factor) => {
    const id = ++runId; running = true;
    for (let i = 0; i < STEPS.length; i++) {
      if (id !== runId) return;
      cur = i; tok.style.transitionDuration = Math.min(Math.max(STEPS[i].ms() * factor, 120), 900) + 'ms'; draw();
      await wait(STEPS[i].ms() * factor);
    }
    if (id !== runId) return;
    cur = STEPS.length; draw(); running = false;
  };
  btn.onclick = async () => {
    clicks++;
    if (running && !slow) { msg.innerHTML = `<span style="color:#c0365f">Rien ne bouge… tu as cliqué ${clicks} fois : ${clicks} demandes envoyées !</span>`; return; }
    slow = false; clicks = 1;
    const t0 = performance.now();
    if (feedback) { btn.disabled = true; btn.innerHTML = '<span class="bk-spin"></span> Envoi en cours…'; msg.textContent = ''; }
    else msg.textContent = '';
    await run(1);
    if (cur !== STEPS.length) return;
    const dt = performance.now() - t0;
    btn.disabled = true; btn.innerHTML = 'Demande envoyée ✓';
    msg.innerHTML = clicks > 1 ? `<span style="color:#c0365f">${clicks} demandes envoyées : doublon ! Sans retour visuel, on reclique.</span>` : `Le refuge va te contacter. (réponse en ${fmtMs(dt)})`;
    setTimeout(() => { if (!running) { btn.disabled = false; btn.innerHTML = 'Rejouer'; } }, 1500);
  };
  $('[data-slow]', el).onclick = () => { slow = true; resetPhone(); const T = total(); run(Math.max(7000 / T, 1)); };
  $('[data-next]', el).onclick = () => { runId++; running = false; cur = Math.min(cur + 1, STEPS.length - 1); draw(); };
  $('[data-prev]', el).onclick = () => { runId++; running = false; cur = Math.max(cur - 1, 0); draw(); };
  $$('[data-fb]', el).forEach(b => b.onclick = () => { feedback = b.dataset.fb === '1'; $$('[data-fb]', el).forEach(x => x.setAttribute('aria-pressed', x === b)); runId++; running = false; cur = -1; resetPhone(); draw(); });
  $$('input[type=range]', el).forEach(r => r.oninput = () => { if (r.dataset.r === 'net') net = +r.value; else srv = +r.value; draw(); });
  draw();
});

/* =====================================================================
   Widget : quel code de statut pour cette situation ?
   ===================================================================== */
const CODES = [
  [200, 'OK'], [201, 'Created'], [204, 'No Content'], [301, 'Moved Permanently'], [400, 'Bad Request'], [401, 'Unauthorized'],
  [403, 'Forbidden'], [404, 'Not Found'], [422, 'Unprocessable Content'], [500, 'Internal Server Error'], [503, 'Service Unavailable'],
];
const SITUATIONS = [
  [200, 'La liste des chats à adopter s’affiche normalement.', 'Tout s’est bien passé et la réponse contient les données demandées.'],
  [201, 'Le formulaire d’adoption a bien créé une nouvelle demande.', '201 Created : quelque chose de nouveau a été créé (souvent après un POST).'],
  [204, 'Tu retires Yuna de tes favoris : c’est fait, et le serveur n’a rien de plus à te dire.', '204 No Content : succès, mais réponse volontairement vide (fréquent après un DELETE).'],
  [301, 'L’ancienne adresse <code>/nos-chats</code> a définitivement déménagé vers <code>/chats</code>.', '301 : redirection permanente. Le navigateur (et Google) suivent la nouvelle adresse.'],
  [400, 'Le JSON envoyé est mal formé : il manque une accolade.', '400 Bad Request : la requête elle-même est illisible.'],
  [401, 'Tu ouvres « Mon compte » sans être connectée (ou ta session a expiré).', '401 : on ne sait pas qui tu es. Malgré son nom « Unauthorized », il veut dire « non authentifiée ».'],
  [403, 'Connectée en bénévole, tu essaies de supprimer un refuge (réservé aux admins).', '403 Forbidden : on sait qui tu es, mais tu n’as pas le droit.'],
  [404, 'Tu ouvres <code>/chats/999</code> : ce chat n’existe pas.', '404 Not Found : la ressource n’existe pas (ou plus).'],
  [422, 'L’e-mail du formulaire est « yuna@ » : le format est invalide.', '422 : la requête est bien formée, mais les données ne passent pas la validation. (Certaines API renvoient 400 ici.)'],
  [500, 'Un bug dans le code du serveur le fait planter.', '500 : erreur interne. Ce n’est pas la faute de l’utilisatrice : il faut regarder les logs du serveur.'],
  [503, 'Le serveur est en maintenance pour la nuit.', '503 Service Unavailable : indisponible pour le moment, réessaie plus tard.'],
];
PB.widget('back-codes', (el) => {
  let order, i, score, answered;
  const best = () => (PB.gameState('back-codes') || {}).best || 0;
  const start = () => { order = SITUATIONS.map((s, k) => k).sort(() => Math.random() - .5); i = 0; score = 0; answered = false; draw(); };
  const draw = () => {
    if (i >= order.length) {
      const b = Math.max(best(), score); PB.gameState('back-codes', { best: b });
      el.innerHTML = `<div class="bk-card" style="display:grid;grid-template-columns:90px minmax(0,1fr);gap:14px;align-items:center">${PB.cat(score >= 9 ? 'happy' : 'think')}<div><b style="font:600 22px var(--display)">Score : ${score} / ${order.length}</b><p>${score === order.length ? 'Parfait ! Tu parles couramment le HTTP.' : score >= 9 ? 'Très bien ! Les devs vont être impressionnés.' : 'Pas mal ! Relis le tableau des codes et retente ta chance.'} Meilleur score : ${b} / ${order.length}.</p><button class="btn main" type="button" data-again>Rejouer</button></div></div>`;
      if (score >= 9) PB.celebrate($('[data-again]', el));
      $('[data-again]', el).onclick = start;
      return;
    }
    const s = SITUATIONS[order[i]];
    el.innerHTML = `<div class="bk-card"><div class="bk-row" style="justify-content:space-between"><span class="bk-lab">Situation ${i + 1} / ${order.length}</span><span class="bk-lab">Score : ${score}${best() ? ` · record : ${best()}` : ''}</span></div>
      <p class="bk-sit">${s[1]}</p>
      <div class="bk-codes" role="group" aria-label="Codes de statut">${CODES.map(c => `<button class="bk-code" type="button" data-c="${c[0]}"><b>${c[0]}</b>${c[1]}</button>`).join('')}</div>
      <div data-fb style="margin-top:12px" aria-live="polite"></div></div>`;
    answered = false;
    $$('[data-c]', el).forEach(b => b.onclick = () => {
      if (answered) return; answered = true;
      const ok = +b.dataset.c === s[0];
      if (ok) score++;
      b.classList.add(ok ? 'right' : 'wrong');
      $(`[data-c="${s[0]}"]`, el).classList.add('right');
      $('[data-fb]', el).innerHTML = `<div class="feedback ${ok ? 'good' : 'bad'}" style="margin:0">${PB.cat(ok ? 'happy' : 'oops')}<div>${ok ? 'Exact !' : `Non : c’était <b>${s[0]}</b>.`} ${s[2]}<div style="margin-top:8px"><button class="btn small main" type="button" data-next>${i + 1 < order.length ? 'Situation suivante →' : 'Voir mon score'}</button></div></div></div>`;
      const nb = $('[data-next]', el); nb.onclick = () => { i++; draw(); }; nb.focus();
    });
  };
  start();
});

/* =====================================================================
   Widget : testeur d'API simulé (façon Postman) sur une fausse API de refuge
   ===================================================================== */
const API_SEED = () => ({
  chats: [
    { id: 1, nom: 'Yuna', couleur: 'écaille', age: 3, adopte: false, refuge_id: 1 },
    { id: 2, nom: 'Plume', couleur: 'blanc', age: 5, adopte: true, refuge_id: 1 },
    { id: 3, nom: 'Ulysse', couleur: 'siamois', age: 2, adopte: false, refuge_id: 2 },
    { id: 4, nom: 'Grisette', couleur: 'tigré', age: 1, adopte: false, refuge_id: 3 },
    { id: 7, nom: 'Réglisse', couleur: 'noir', age: 2, adopte: false, refuge_id: 2 },
    { id: 9, nom: 'Cannelle', couleur: 'roux', age: 1, adopte: false, refuge_id: 2 },
  ],
  refuges: [{ id: 1, nom: 'Les Moustaches', ville: 'Lyon' }, { id: 2, nom: 'Patte Blanche', ville: 'Nantes' }, { id: 3, nom: 'Le Grenier à chats', ville: 'Lille' }],
  adoptions: [{ id: 1, chat_id: 2, adoptant: 'Inès', statut: 'validee' }],
});
let API_DB = API_SEED();
const STATUS_TXT = { 200: 'OK', 201: 'Created', 204: 'No Content', 400: 'Bad Request', 401: 'Unauthorized', 404: 'Not Found', 405: 'Method Not Allowed', 409: 'Conflict', 422: 'Unprocessable Content', 500: 'Internal Server Error', 503: 'Service Unavailable' };
const STATUS_FR = { 200: 'Succès, voici les données.', 201: 'Créé ! La nouvelle ressource est dans le corps de la réponse.', 204: 'Succès, rien à renvoyer.', 400: 'Requête illisible (souvent un JSON mal formé).', 401: 'Non authentifiée : il manque le jeton (coche « Jeton »).', 404: 'Inexistant : cette ressource n’existe pas.', 405: 'Cette méthode n’est pas permise sur cette adresse.', 409: 'Conflit avec l’état actuel (ex. : chat déjà adopté).', 422: 'Données invalides : lis le détail des erreurs.', 500: 'Le serveur a planté : c’est un bug côté back.', 503: 'Serveur indisponible (maintenance).' };
function fakeApi(method, path, bodyText, token, maintenance) {
  const H = { 'Content-Type': 'application/json; charset=utf-8' };
  const res = (status, body, extra) => ({ status, body, headers: Object.assign({}, status === 204 ? {} : H, extra || {}) });
  if (maintenance) return res(503, { erreur: 'Maintenance en cours. Revenez dans 30 minutes.' }, { 'Retry-After': '1800' });
  const [p, qs] = path.split('?');
  const url = p.replace(/\/+$/, '') || '/';
  const query = new URLSearchParams(qs || '');
  const needAuth = () => !token ? res(401, { erreur: 'Authentification requise : envoie un jeton dans l’en-tête Authorization.' }, { 'WWW-Authenticate': 'Bearer' }) : null;
  const parseBody = () => {
    if (!bodyText.trim()) return { err: res(400, { erreur: 'Le corps de la requête est vide : envoie du JSON.' }) };
    try { const b = JSON.parse(bodyText); if (!b || typeof b !== 'object' || Array.isArray(b)) return { err: res(400, { erreur: 'Le corps doit être un objet JSON : { … }.' }) }; return { b }; }
    catch (e) { return { err: res(400, { erreur: 'JSON mal formé : vérifie les guillemets doubles, les virgules et les accolades.' }) }; }
  };
  const validCat = (b, partial) => {
    const e = {};
    if (!partial || 'nom' in b) { if (typeof b.nom !== 'string' || !b.nom.trim()) e.nom = 'Le nom est obligatoire (texte).'; else if (b.nom.length > 40) e.nom = '40 caractères maximum.'; }
    if (!partial || 'couleur' in b) { if (typeof b.couleur !== 'string' || !b.couleur.trim()) e.couleur = 'La couleur est obligatoire (texte).'; }
    if ('age' in b || !partial) { if (!Number.isInteger(b.age) || b.age < 0 || b.age > 30) e.age = 'L’âge doit être un nombre entier entre 0 et 30.'; }
    if ('adopte' in b && typeof b.adopte !== 'boolean') e.adopte = 'adopte doit valoir true ou false.';
    return Object.keys(e).length ? res(422, { erreur: 'Données invalides.', details: e }) : null;
  };
  const allow = list => res(405, { erreur: `Méthode ${method} non permise ici.` }, { Allow: list });
  let m;
  if (url === '/chats') {
    if (method === 'GET') {
      let list = API_DB.chats.slice();
      if (query.get('couleur')) list = list.filter(c => c.couleur === query.get('couleur'));
      if (query.get('adopte')) list = list.filter(c => String(c.adopte) === query.get('adopte'));
      return res(200, list, { 'Cache-Control': 'max-age=60' });
    }
    if (method === 'POST') {
      const a = needAuth(); if (a) return a;
      const { b, err } = parseBody(); if (err) return err;
      const v = validCat(b, false); if (v) return v;
      const id = Math.max(...API_DB.chats.map(c => c.id), 0) + 1;
      const chat = { id, nom: b.nom.trim(), couleur: b.couleur.trim(), age: b.age, adopte: false, refuge_id: Number.isInteger(b.refuge_id) ? b.refuge_id : 1 };
      API_DB.chats.push(chat);
      return res(201, chat, { Location: '/v1/chats/' + id });
    }
    return allow('GET, POST');
  }
  if ((m = /^\/chats\/([^/]+)$/.exec(url))) {
    const id = Number(m[1]);
    const chat = API_DB.chats.find(c => c.id === id);
    if (!['GET', 'PUT', 'PATCH', 'DELETE'].includes(method)) return allow('GET, PUT, PATCH, DELETE');
    if (method !== 'GET') { const a = needAuth(); if (a) return a; }
    if (!chat) return res(404, { erreur: `Aucun chat avec l’id ${m[1]}.` });
    if (method === 'GET') return res(200, chat, { 'Cache-Control': 'max-age=60' });
    if (method === 'DELETE') { API_DB.chats = API_DB.chats.filter(c => c !== chat); return res(204, null); }
    const { b, err } = parseBody(); if (err) return err;
    const v = validCat(b, method === 'PATCH'); if (v) return v;
    if (method === 'PUT') { for (const k of ['nom', 'couleur', 'age']) chat[k] = b[k]; chat.adopte = !!b.adopte; }
    else for (const k of ['nom', 'couleur', 'age', 'adopte']) if (k in b) chat[k] = b[k];
    return res(200, chat);
  }
  if (url === '/refuges') return method === 'GET' ? res(200, API_DB.refuges) : allow('GET');
  if ((m = /^\/refuges\/(\d+)\/chats$/.exec(url))) {
    if (method !== 'GET') return allow('GET');
    if (!API_DB.refuges.some(r => r.id === +m[1])) return res(404, { erreur: `Aucun refuge avec l’id ${m[1]}.` });
    return res(200, API_DB.chats.filter(c => c.refuge_id === +m[1]));
  }
  if (url === '/adoptions') {
    if (method === 'GET') { const a = needAuth(); if (a) return a; return res(200, API_DB.adoptions); }
    if (method !== 'POST') return allow('GET, POST');
    const a = needAuth(); if (a) return a;
    const { b, err } = parseBody(); if (err) return err;
    if (!Number.isInteger(b.chat_id)) return res(422, { erreur: 'Données invalides.', details: { chat_id: 'chat_id est obligatoire (nombre entier).' } });
    const chat = API_DB.chats.find(c => c.id === b.chat_id);
    if (!chat) return res(404, { erreur: `Aucun chat avec l’id ${b.chat_id}.` });
    if (chat.adopte) return res(409, { erreur: `${chat.nom} a déjà été adopté·e.` });
    chat.adopte = true;
    const ad = { id: Math.max(...API_DB.adoptions.map(x => x.id), 0) + 1, chat_id: chat.id, adoptant: typeof b.adoptant === 'string' ? b.adoptant : 'Toi', statut: 'en_attente' };
    API_DB.adoptions.push(ad);
    return res(201, ad, { Location: '/v1/adoptions/' + ad.id });
  }
  if (url === '/statistiques') return res(500, { erreur: 'Erreur interne du serveur.', request_id: 'req_7f3a9c' });
  return res(404, { erreur: `Aucune route ne correspond à ${method} ${url}.` });
}
PB.widget('back-postman', (el) => {
  const PRESETS = [
    ['GET', '/chats', '', false, 'Lister les chats'],
    ['GET', '/chats/1', '', false, 'Un chat par son id'],
    ['GET', '/chats/42', '', false, 'Un id qui n’existe pas'],
    ['GET', '/chats?couleur=roux', '', false, 'Filtrer'],
    ['POST', '/chats', '{\n  "nom": "Paprika",\n  "couleur": "roux",\n  "age": 2\n}', false, 'Créer, sans jeton'],
    ['POST', '/chats', '{\n  "nom": "Paprika",\n  "couleur": "roux",\n  "age": 2\n}', true, 'Créer, avec jeton'],
    ['POST', '/chats', '{\n  "nom": "",\n  "couleur": "roux",\n  "age": "deux"\n}', true, 'Données invalides'],
    ['POST', '/chats', '{ nom: "Paprika" }', true, 'JSON mal formé'],
    ['PATCH', '/chats/3', '{\n  "age": 3\n}', true, 'Modifier un champ'],
    ['POST', '/adoptions', '{\n  "chat_id": 1,\n  "adoptant": "Toi"\n}', true, 'Adopter Yuna'],
    ['DELETE', '/chats/7', '', true, 'Supprimer, avec jeton'],
    ['GET', '/statistiques', '', false, 'Route boguée'],
  ];
  el.innerHTML = `<div class="bk-card" style="display:grid;gap:10px">
    <div class="bk-pm-top">
      <label class="sr" for="pm-m">Méthode</label><select id="pm-m" class="bk-sel" data-m>${['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].map(m => `<option>${m}</option>`).join('')}</select>
      <div class="bk-url"><span>https://api.refuge.test/v1</span><label class="sr" for="pm-u">Chemin (endpoint)</label><input id="pm-u" data-u value="/chats" spellcheck="false" autocomplete="off"></div>
      <button class="btn main send" type="button" data-send>Envoyer</button>
    </div>
    <div class="bk-base muted">Adresse de base : <code>https://api.refuge.test/v1</code></div>
    <div class="bk-row">
      <label class="bk-check"><input type="checkbox" data-tok><span>Envoyer le jeton <small class="muted">(en-tête Authorization)</small></span></label>
      <label class="bk-check"><input type="checkbox" data-maint><span>Serveur en maintenance</span></label>
    </div>
    <div data-bodywrap hidden><div class="bk-lab" style="margin-bottom:4px">Corps de la requête (JSON)</div><div data-body></div></div>
    <details><summary class="bk-lab" style="cursor:pointer;min-height:32px">Exemples à essayer</summary><div class="chips bk-presets" style="margin-top:8px">${PRESETS.map((p, i) => `<button class="chip" type="button" data-p="${i}"><span style="font-family:var(--mono);font-size:12.5px">${p[0]} ${esc(p[1])}</span> · ${esc(p[4])}</button>`).join('')}</div></details>
    <div class="bk-resp" data-resp aria-live="polite"><p class="muted" style="margin:0">Choisis une méthode et un endpoint, puis clique sur <b>Envoyer</b>. Ouvre « Exemples à essayer » pour des idées.</p></div>
    <div class="bk-row" style="justify-content:space-between"><span class="muted" style="font-size:13.5px">Fausse API en mémoire : tes ajouts durent jusqu’au rechargement de la page.</span><button class="btn small ghost" type="button" data-reset>Réinitialiser les données</button></div>
  </div>`;
  const mSel = $('[data-m]', el), uIn = $('[data-u]', el), tok = $('[data-tok]', el), maint = $('[data-maint]', el), resp = $('[data-resp]', el);
  const body = PB.editor($('[data-body]', el), { lang: 'json', value: '{\n  "nom": "Paprika",\n  "couleur": "roux",\n  "age": 2\n}', minLines: 4, label: 'Corps JSON' });
  const syncBody = () => { $('[data-bodywrap]', el).hidden = !['POST', 'PUT', 'PATCH'].includes(mSel.value); };
  mSel.onchange = syncBody;
  $$('[data-p]', el).forEach(b => b.onclick = () => { const p = PRESETS[+b.dataset.p]; mSel.value = p[0]; uIn.value = p[1]; if (p[2]) body.value = p[2]; tok.checked = p[3]; syncBody(); send(); });
  const fam = s => s < 300 ? '#3fd8b0' : s < 400 ? '#6ec6ff' : s < 500 ? '#ffc847' : '#ff8fab';
  let busy = false;
  const send = async () => {
    if (busy) return; busy = true;
    const method = mSel.value; let path = uIn.value.trim() || '/';
    if (!path.startsWith('/')) path = '/' + path;
    const withBody = ['POST', 'PUT', 'PATCH'].includes(method);
    const reqLines = `${method} /v1${path} HTTP/1.1\nHost: api.refuge.test\nAccept: application/json${tok.checked ? '\nAuthorization: Bearer eyJhbGciOiJIUzI1NiJ9.ZXhlbXBsZQ.c2lnbmF0dXJl' : ''}${withBody ? '\nContent-Type: application/json\n\n' + body.value : ''}`;
    const sb = $('[data-send]', el); sb.disabled = true; sb.innerHTML = '<span class="bk-spin"></span> Envoi…';
    const ms = 60 + Math.round(Math.random() * 180);
    resp.setAttribute('aria-busy', 'true');
    await wait(ms);
    const r = fakeApi(method, path, withBody ? body.value : '', tok.checked, maint.checked);
    const json = r.body === null ? '' : JSON.stringify(r.body, null, 2);
    r.headers['Date'] = new Date().toUTCString();
    r.headers['X-Request-Id'] = 'req_' + Math.random().toString(16).slice(2, 8);
    if (json) r.headers['Content-Length'] = String(new TextEncoder().encode(json).length);
    resp.innerHTML = `<div class="bk-row"><span class="bk-status" style="background:${fam(r.status)}">${r.status} ${STATUS_TXT[r.status]}</span><span class="bk-timer">${ms} ms</span><span class="muted" style="font-size:14px">${STATUS_FR[r.status] || ''}</span></div>
      <div><div class="bk-lab">En-têtes de la réponse</div><div class="bk-heads">${Object.entries(r.headers).map(([k, v]) => `<b>${esc(k)}</b>: ${esc(v)}`).join('\n')}</div></div>
      <div><div class="bk-lab">Corps de la réponse${json ? '' : ' (vide)'}</div>${json ? PB.codeBox(json, 'json', 'JSON') : ''}</div>
      <details><summary class="bk-lab" style="cursor:pointer;min-height:32px">Voir la requête HTTP envoyée</summary>${PB.codeBox(reqLines, 'http', 'Requête')}</details>`;
    resp.removeAttribute('aria-busy');
    sb.disabled = false; sb.textContent = 'Envoyer'; busy = false;
  };
  $('[data-send]', el).onclick = send;
  uIn.onkeydown = e => { if (e.key === 'Enter') send(); };
  $('[data-reset]', el).onclick = () => { API_DB = API_SEED(); PB.toast('Données de l’API remises à zéro.'); resp.innerHTML = '<p class="muted" style="margin:0">Données réinitialisées.</p>'; };
  syncBody();
});

/* =====================================================================
   Widget : schémas d'architecture (monolithe / SOA / microservices), SVG responsive
   ===================================================================== */
const C = { client: '#cfe8ff', mono: '#ffd6c2', svc: '#ffe9a8', bus: '#ffc847', gw: '#9fe5c6', db: '#c9f2e3', ext: '#e5d8ff' };
const ARCHI = {
  mono: {
    title: 'Monolithe',
    rows: [
      { kind: 'boxes', items: [['Site web', C.client], ['Appli mobile', C.client]] },
      { kind: 'container', label: 'Application du refuge : un seul programme', fill: C.mono, items: ['Catalogue', 'Adoptions', 'Comptes', 'Dons', 'E-mails'] },
      { kind: 'dbs', items: ['Base unique'] },
    ],
    cap: 'Tout le code vit dans <b>un seul programme</b>, déployé d’un bloc, avec <b>une seule base</b>. Les modules s’appellent directement, comme des fonctions.',
    pros: 'Simple à démarrer, à tester et à déployer. Idéal pour une petite équipe ou un nouveau produit.',
    cons: 'En grandissant : un bug peut tout faire tomber, chaque petite modif redéploie tout, difficile de faire grossir une seule partie.',
  },
  soa: {
    title: 'SOA',
    rows: [
      { kind: 'boxes', items: [['Site web', C.client], ['Appli mobile', C.client], ['Logiciel véto', C.ext], ['Comptabilité', C.ext]] },
      { kind: 'bar', label: 'Bus de services (ESB) : route, traduit, orchestre', fill: C.bus },
      { kind: 'boxes', items: [['Service Catalogue', C.svc, 'contrat'], ['Service Adoptions', C.svc, 'contrat'], ['Service Clients', C.svc, 'contrat'], ['Service Paiement', C.svc, 'contrat']] },
      { kind: 'dbs', items: ['Base partagée', 'Ancien système'] },
    ],
    cap: 'L’entreprise découpe ses grandes fonctions métier en <b>services</b> réutilisables, chacun avec un <b>contrat</b>. Tout passe par un <b>bus central (ESB)</b> qui transporte, traduit et enchaîne les messages. Le même « Service Clients » sert au site, à l’appli, au logiciel du véto et à la compta.',
    pros: 'Réutilisation à l’échelle de toute l’entreprise, intégration d’anciens logiciels (le « legacy ») qui ne parlent pas le même langage.',
    cons: 'Le bus devient un point central lourd et critique : s’il tombe ou ralentit, tout est touché. Gouvernance et outillage coûteux.',
  },
  micro: {
    title: 'Microservices',
    rows: [
      { kind: 'boxes', items: [['Site web', C.client], ['Appli mobile', C.client]] },
      { kind: 'bar', label: 'Passerelle d’API (API gateway)', fill: C.gw },
      { kind: 'boxes', db: true, items: [['Catalogue', C.svc], ['Adoptions', C.svc], ['Comptes', C.svc], ['Dons', C.svc], ['Notifs', C.svc]] },
      { kind: 'note', label: 'Messages entre services (file de messages) : « adoption validée » → Notifs envoie l’e-mail' },
    ],
    cap: 'Beaucoup de <b>petits services indépendants</b>, chacun avec <b>sa propre base</b>, déployés séparément par des équipes différentes. Ils se parlent par des appels HTTP légers ou des messages. Une <b>passerelle d’API</b> sert de porte d’entrée unique.',
    pros: 'Chaque service évolue, se déploie et grossit à son rythme. Une panne reste souvent locale.',
    cons: 'Beaucoup de pièces à surveiller, des données réparties (cohérence plus difficile), du réseau partout. Souvent trop lourd pour une petite équipe.',
  },
};
function drawArchi(key, narrow) {
  const A = ARCHI[key];
  const W = narrow ? 340 : 720, pad = 10, gap = 10;
  let y = pad, out = '';
  const txt = (x, yy, s, size, w = 600) => {
    // découpe en lignes si trop long
    const max = Math.max(6, Math.floor(size.maxw / (size.px * .55)));
    const words = s.split(' '), lines = []; let l = '';
    for (const wd of words) { if ((l + ' ' + wd).trim().length > max && l) { lines.push(l); l = wd; } else l = (l + ' ' + wd).trim(); }
    lines.push(l);
    return lines.map((ln, i) => `<text x="${x}" y="${yy + (i - (lines.length - 1) / 2) * size.px * 1.15}" text-anchor="middle" dominant-baseline="middle" font-size="${size.px}" font-weight="${w}" fill="#1d1a1f" font-family="Figtree,system-ui,sans-serif">${esc(ln)}</text>`).join('');
  };
  const centers = []; // centres x des éléments de chaque rangée (pour les flèches)
  const arrow = (x1, y1, x2, y2, dash) => `<path d="M${x1} ${y1} L${x2} ${y2 - 7}" stroke="currentColor" stroke-width="2.5" fill="none" ${dash ? 'stroke-dasharray="5 5"' : ''}/><path d="M${x2 - 6} ${y2 - 10} L${x2} ${y2 - 1} L${x2 + 6} ${y2 - 10}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>`;
  const cyl = (cx, top, w, h, label, px) => `<g><path d="M${cx - w / 2} ${top + 8} v${h - 16} a${w / 2} 8 0 0 0 ${w} 0 v-${h - 16}" fill="${C.db}" stroke="#1d1a1f" stroke-width="2"/><ellipse cx="${cx}" cy="${top + 8}" rx="${w / 2}" ry="8" fill="${C.db}" stroke="#1d1a1f" stroke-width="2"/>${txt(cx, top + h / 2 + 4, label, { px, maxw: w - 8 })}</g>`;
  A.rows.forEach((row, ri) => {
    const prev = centers[ri - 1];
    const startY = y + (ri ? 26 : 0);
    let rowCenters = [];
    if (row.kind === 'boxes') {
      const perLine = narrow ? Math.min(row.items.length, row.items.length > 3 ? (row.items.length === 4 ? 2 : 3) : row.items.length) : row.items.length;
      const lines = Math.ceil(row.items.length / perLine);
      const bh = narrow ? 50 : 54, svcDb = row.db ? (narrow ? 44 : 48) : 0;
      let yy = startY;
      for (let li = 0; li < lines; li++) {
        const its = row.items.slice(li * perLine, (li + 1) * perLine);
        const bw = Math.min(narrow ? 170 : 200, (W - 2 * pad - gap * (its.length - 1)) / its.length);
        const totalW = its.length * bw + (its.length - 1) * gap, x0 = (W - totalW) / 2;
        its.forEach((it, k) => {
          const x = x0 + k * (bw + gap), cx = x + bw / 2;
          out += `<rect x="${x}" y="${yy}" width="${bw}" height="${bh}" rx="12" fill="${it[1]}" stroke="#1d1a1f" stroke-width="2"/>`;
          out += txt(cx, yy + bh / 2 - (it[2] ? 6 : 0), it[0], { px: narrow ? 13 : 15, maxw: bw - 10 }, 800);
          if (it[2]) out += `<rect x="${cx - 30}" y="${yy + bh - 20}" width="60" height="16" rx="8" fill="#fff" stroke="#1d1a1f" stroke-width="1.5"/><text x="${cx}" y="${yy + bh - 11.5}" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="700" fill="#1d1a1f" font-family="Figtree,system-ui,sans-serif">${it[2]}</text>`;
          if (row.db) out += `<path d="M${cx} ${yy + bh} v8" stroke="currentColor" stroke-width="2.5"/>` + cyl(cx, yy + bh + 8, Math.min(bw - 16, 70), svcDb - 8, 'base', 11);
          if (prev && li === 0) out += arrow(prev.length === 1 ? prev[0] : cx, startY - 26, cx, yy, false);
          if (li === lines - 1) rowCenters.push(cx);
        });
        yy += bh + svcDb + (li < lines - 1 ? 10 : 0);
      }
      y = yy;
    } else if (row.kind === 'bar') {
      const h = narrow ? 52 : 46;
      out += `<rect x="${pad}" y="${startY}" width="${W - 2 * pad}" height="${h}" rx="14" fill="${row.fill}" stroke="#1d1a1f" stroke-width="2"/>` + txt(W / 2, startY + h / 2, row.label, { px: narrow ? 14 : 16, maxw: W - 40 }, 800);
      if (prev) prev.forEach(x => { out += arrow(x, startY - 26, x, startY, false); });
      rowCenters = [W / 2];
      y = startY + h;
    } else if (row.kind === 'container') {
      const n = row.items.length, perLine = narrow ? 3 : n, lines = Math.ceil(n / perLine);
      const ch = 36, top = narrow ? 58 : 44, h = top + 2 + lines * (ch + 8) + 4;
      out += `<rect x="${pad}" y="${startY}" width="${W - 2 * pad}" height="${h}" rx="16" fill="${row.fill}" stroke="#1d1a1f" stroke-width="2"/>` + txt(W / 2, startY + (narrow ? 29 : 22), row.label, { px: narrow ? 14 : 16, maxw: W - 40 }, 800);
      for (let li = 0; li < lines; li++) {
        const its = row.items.slice(li * perLine, (li + 1) * perLine);
        const bw = Math.min(120, (W - 2 * pad - 24 - 8 * (its.length - 1)) / its.length), tw = its.length * bw + (its.length - 1) * 8, x0 = (W - tw) / 2;
        its.forEach((it, k) => { const x = x0 + k * (bw + 8), yy = startY + top + li * (ch + 8); out += `<rect x="${x}" y="${yy}" width="${bw}" height="${ch}" rx="10" fill="#fff" stroke="#1d1a1f" stroke-width="2"/>` + txt(x + bw / 2, yy + ch / 2, it, { px: narrow ? 12 : 14, maxw: bw - 6 }, 700); });
      }
      if (prev) prev.forEach(x => { out += arrow(x, startY - 26, x, startY, false); });
      rowCenters = [W / 2];
      y = startY + h;
    } else if (row.kind === 'dbs') {
      const n = row.items.length, w = narrow ? 120 : 150, h = 66, tw = n * w + (n - 1) * 30, x0 = (W - tw) / 2;
      row.items.forEach((it, k) => { const cx = x0 + k * (w + 30) + w / 2; out += cyl(cx, startY, w, h, it, narrow ? 13 : 14); rowCenters.push(cx); });
      if (prev) { if (prev.length === 1) rowCenters.forEach(cx => { out += arrow(prev[0], startY - 26, cx, startY, false); }); else prev.forEach((x, k) => { const tx = rowCenters[Math.min(rowCenters.length - 1, Math.floor(k * rowCenters.length / prev.length))]; out += arrow(x, startY - 26, tx, startY, false); }); }
      y = startY + h;
    } else if (row.kind === 'note') {
      const h = narrow ? 58 : 40;
      out += `<rect x="${pad + 20}" y="${startY - 10}" width="${W - 2 * pad - 40}" height="${h}" rx="${h / 2}" fill="${C.ext}" stroke="#1d1a1f" stroke-width="2" stroke-dasharray="6 5"/>` + txt(W / 2, startY - 10 + h / 2, row.label, { px: narrow ? 12.5 : 14, maxw: W - 90 }, 700);
      y = startY - 10 + h;
    }
    centers[ri] = rowCenters;
  });
  return `<svg viewBox="0 0 ${W} ${y + pad}" role="img" aria-label="Schéma de l’architecture ${A.title}" style="color:var(--ink)">${out}</svg>`;
}
PB.widget('back-archi', (el) => {
  let key = 'mono';
  el.innerHTML = `<div class="bk-card bk-diag"><div class="chips" role="group" aria-label="Choisir une architecture" style="margin-bottom:12px">${Object.entries(ARCHI).map(([k, a]) => `<button class="chip" type="button" data-k="${k}" aria-pressed="${k === key}">${a.title}</button>`).join('')}</div><div data-svg></div><p data-cap style="margin:12px 0 10px"></p><div class="cmp" data-pc></div></div>`;
  const draw = () => {
    const narrow = el.clientWidth < 560;
    const A = ARCHI[key];
    $('[data-svg]', el).innerHTML = drawArchi(key, narrow);
    $('[data-cap]', el).innerHTML = PB.rich(A.cap);
    $('[data-pc]', el).innerHTML = `<div><h4><i class="sw" style="background:var(--mint)"></i>Points forts</h4><p>${A.pros}</p></div><div><h4><i class="sw" style="background:var(--pink)"></i>Points faibles</h4><p>${A.cons}</p></div>`;
    $$('[data-k]', el).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === key));
  };
  $$('[data-k]', el).forEach(b => b.onclick = () => { key = b.dataset.k; draw(); });
  let lastNarrow = null;
  new ResizeObserver(() => { const n = el.clientWidth < 560; if (n !== lastNarrow) { lastNarrow = n; draw(); } }).observe(el);
  draw();
});

/* =====================================================================
   Widget : même écran, trois stratégies de chargement (latence réglable)
   ===================================================================== */
// [nom, sous-titre, pelage pour PB.cat] : l’avatar est une petite tête de chat (décorative, le nom est écrit à côté)
const LIST = [['Yuna', '3 ans · écaille', 'tortie'], ['Ulysse', '2 ans · siamois', 'siamois'], ['Grisette', '1 an · tigré', 'tigre'], ['Réglisse', '2 ans · noir', 'noir'], ['Pistache', '4 ans · tigré', 'tigre']];
const itemsHTML = () => LIST.map(c => `<div class="bk-item bk-fade"><span class="bk-av bk-head" aria-hidden="true">${PB.cat('', { fur: c[2], head: true })}</span><div><b>${c[0]}</b><small>${c[1]}</small></div></div>`).join('');
PB.widget('back-loading', (el) => {
  const S = [
    ['A. Écran vide', 'Rien ne bouge jusqu’à l’arrivée des données.', 'blank'],
    ['B. Indicateur de chargement', 'Un spinner au centre : on sait que ça charge, mais pas quoi.', 'spin'],
    ['C. Squelette', 'La forme de la page s’affiche tout de suite, le contenu la remplit.', 'skel'],
  ];
  el.innerHTML = `<div class="bk-card" style="display:grid;gap:12px">
    <div class="bk-row"><label class="bk-ctl"><span class="bk-lab">Temps de réponse du serveur : <output data-o></output></span><input type="range" min="100" max="8000" step="100" value="2500" data-lat></label><button class="btn main" type="button" data-go>Charger les trois écrans</button></div>
    <div class="bk-phones">${S.map((s, i) => `<div><div class="bk-phone" style="padding:10px"><div class="notch"></div><div class="bk-screen" data-scr="${i}"></div></div><b style="display:block;margin-top:8px">${s[0]}</b><span class="muted" style="font-size:14px">${s[1]}</span><div class="bk-timer" data-t="${i}"></div></div>`).join('')}</div>
    <div class="bk-verdict" data-v></div>
  </div>`;
  const lat = $('[data-lat]', el);
  const showV = () => { const ms = +lat.value; $('[data-o]', el).textContent = fmtMs(ms); const [v, bg] = verdict(ms); const d = $('[data-v]', el); d.innerHTML = `<b>${fmtMs(ms)}</b> : ${v}`; d.style.background = bg; };
  const header = '<div class="hd">Chats à adopter</div>';
  const idle = () => $$('[data-scr]', el).forEach(s => { s.innerHTML = header + itemsHTML(); });
  let run = 0;
  const go = async () => {
    const id = ++run, ms = +lat.value, t0 = performance.now();
    $$('[data-scr]', el).forEach((s, i) => {
      s.setAttribute('aria-busy', 'true');
      if (S[i][2] === 'blank') s.innerHTML = '';
      if (S[i][2] === 'spin') s.innerHTML = header + '<div class="bk-center"><div><span class="bk-spin" style="width:34px;height:34px;border-width:4px"></span><div style="margin-top:8px">Chargement…</div></div></div>';
      if (S[i][2] === 'skel') s.innerHTML = header + LIST.map(() => `<div class="bk-item"><span class="bk-av bk-sk" style="border-color:transparent"></span><div style="flex:1"><div class="bk-sk" style="height:12px;width:60%"></div><div class="bk-sk" style="height:10px;width:40%;margin-top:6px"></div></div></div>`).join('');
    });
    const tick = () => { if (id !== run) return; const t = performance.now() - t0; $$('[data-t]', el).forEach(x => { x.textContent = t < ms ? 'en attente… ' + fmtMs(t) : 'affiché après ' + fmtMs(ms); }); if (t < ms) requestAnimationFrame(tick); };
    tick();
    await wait(ms);
    if (id !== run) return;
    $$('[data-scr]', el).forEach(s => { s.innerHTML = header + itemsHTML(); s.removeAttribute('aria-busy'); });
    $$('[data-t]', el).forEach(x => { x.textContent = 'affiché après ' + fmtMs(ms); });
  };
  lat.oninput = showV;
  $('[data-go]', el).onclick = go;
  showV(); idle();
});

/* =====================================================================
   Widget : UI optimiste vs pessimiste (bouton favori)
   ===================================================================== */
const heartSVG = full => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21 C5 15 2 12 2 8 a5 5 0 0 1 10 -1 a5 5 0 0 1 10 1 c0 4 -3 7 -10 13Z" fill="${full ? '#ff6f91' : 'none'}" stroke="#1d1a1f" stroke-width="2"/></svg>`;
PB.widget('back-optimistic', (el) => {
  el.innerHTML = `<div class="bk-card" style="display:grid;gap:12px">
    <div class="bk-row"><label class="bk-ctl"><span class="bk-lab">Temps de réponse : <output data-o></output></span><input type="range" min="200" max="4000" step="100" value="1500" data-lat></label><label class="bk-check"><input type="checkbox" data-fail> Le serveur échoue (erreur 500)</label></div>
    <div class="cmp">${['pess', 'opt'].map(k => `<div><h4>${k === 'pess' ? 'Pessimiste : on attend le serveur' : 'Optimiste : on affiche tout de suite'}</h4>
      <div class="bk-row" style="margin:8px 0"><button class="bk-heart" type="button" data-h="${k}" aria-pressed="false" aria-label="Ajouter Yuna aux favoris">${heartSVG(false)}</button><span style="font-weight:800">Yuna</span><span class="bk-spin" data-sp="${k}" hidden></span></div>
      <div class="bk-log" data-log="${k}" aria-live="polite"></div></div>`).join('')}</div>
  </div>`;
  const lat = $('[data-lat]', el), fail = $('[data-fail]', el);
  const show = () => { $('[data-o]', el).textContent = fmtMs(+lat.value); };
  lat.oninput = show; show();
  const state = { pess: false, opt: false }, busy = { pess: false, opt: false };
  const log = (k, t0, text, cls) => { const L = $(`[data-log="${k}"]`, el); L.innerHTML += `<div class="${cls || ''}">${fmtMs(performance.now() - t0).padStart(6)}  ${esc(text)}</div>`; L.scrollTop = L.scrollHeight; };
  const setHeart = (k, on) => { const b = $(`[data-h="${k}"]`, el); b.innerHTML = heartSVG(on); b.setAttribute('aria-pressed', on); };
  $$('[data-h]', el).forEach(b => b.onclick = async () => {
    const k = b.dataset.h; if (busy[k]) return; busy[k] = true;
    const t0 = performance.now(), target = !state[k], ms = +lat.value, ko = fail.checked;
    $(`[data-log="${k}"]`, el).innerHTML = '';
    log(k, t0, 'clic');
    if (k === 'opt') { setHeart(k, target); log(k, t0, 'cœur mis à jour tout de suite', 'ok'); }
    else { $(`[data-sp="${k}"]`, el).hidden = false; log(k, t0, 'requête envoyée, on attend…'); }
    if (k === 'opt') log(k, t0, 'requête envoyée en arrière-plan');
    await wait(ms);
    $(`[data-sp="${k}"]`, el).hidden = true;
    if (ko) {
      log(k, t0, 'réponse 500 : échec', 'bad');
      if (k === 'opt') { setHeart(k, state[k]); log(k, t0, 'on annule : le cœur revient + message', 'bad'); PB.toast('Impossible de modifier tes favoris. Réessaie dans un instant.'); }
      else log(k, t0, 'message d’erreur, rien n’a bougé', 'bad');
    } else {
      state[k] = target; log(k, t0, 'réponse 200 : c’est enregistré', 'ok');
      if (k === 'pess') { setHeart(k, target); log(k, t0, 'cœur mis à jour (enfin)', 'ok'); }
    }
    busy[k] = false;
  });
});

/* =====================================================================
   Illustration : qui fait quoi (front / back / base)
   ===================================================================== */
const STACK_SVG = `<svg viewBox="0 0 720 250" role="img" aria-label="Le navigateur envoie une requête au serveur, qui interroge la base de données, puis renvoie une réponse" style="width:100%;height:auto;display:block;color:var(--ink)">
  <g font-family="Figtree,system-ui,sans-serif" fill="#1d1a1f">
  <rect x="10" y="20" width="200" height="170" rx="18" fill="#ffd6c2" stroke="#1d1a1f" stroke-width="2.5"/>
  <rect x="30" y="44" width="160" height="104" rx="10" fill="#fff" stroke="#1d1a1f" stroke-width="2"/><rect x="30" y="44" width="160" height="20" rx="8" fill="#ff7a45" stroke="#1d1a1f" stroke-width="2"/>
  <rect x="44" y="76" width="70" height="10" rx="5" fill="#ffd6c2"/><rect x="44" y="94" width="120" height="8" rx="4" fill="#eee"/><rect x="44" y="110" width="96" height="8" rx="4" fill="#eee"/><rect x="44" y="124" width="56" height="16" rx="8" fill="#ff7a45" stroke="#1d1a1f" stroke-width="2"/>
  <text x="110" y="174" text-anchor="middle" font-size="20" font-weight="700">Front-end</text>
  <rect x="260" y="20" width="200" height="170" rx="18" fill="#ffe9a8" stroke="#1d1a1f" stroke-width="2.5"/>
  <rect x="300" y="44" width="120" height="100" rx="10" fill="#2d1b3d" stroke="#1d1a1f" stroke-width="2"/><rect x="314" y="58" width="92" height="16" rx="5" fill="#3fd8b0"/><rect x="314" y="84" width="92" height="16" rx="5" fill="#6ec6ff"/><rect x="314" y="110" width="92" height="16" rx="5" fill="#ffc847"/>
  <text x="360" y="174" text-anchor="middle" font-size="20" font-weight="700">Back-end</text>
  <rect x="510" y="20" width="200" height="170" rx="18" fill="#c9f2e3" stroke="#1d1a1f" stroke-width="2.5"/>
  <path d="M570 62 v66 a40 12 0 0 0 80 0 v-66" fill="#fff" stroke="#1d1a1f" stroke-width="2"/><ellipse cx="610" cy="62" rx="40" ry="12" fill="#fff" stroke="#1d1a1f" stroke-width="2"/><path d="M570 86 a40 12 0 0 0 80 0 M570 108 a40 12 0 0 0 80 0" fill="none" stroke="#1d1a1f" stroke-width="2"/>
  <text x="610" y="174" text-anchor="middle" font-size="20" font-weight="700">Base de données</text>
  <path d="M214 70 H250" stroke="#ff7a45" stroke-width="5"/><path d="M242 62 l10 8 l-10 8" fill="none" stroke="#ff7a45" stroke-width="5" stroke-linecap="round"/>
  <path d="M256 130 H220" stroke="#0f9f7c" stroke-width="5"/><path d="M228 122 l-10 8 l10 8" fill="none" stroke="#0f9f7c" stroke-width="5" stroke-linecap="round"/>
  <path d="M464 70 H500" stroke="#ff7a45" stroke-width="5"/><path d="M492 62 l10 8 l-10 8" fill="none" stroke="#ff7a45" stroke-width="5" stroke-linecap="round"/>
  <path d="M506 130 H470" stroke="#0f9f7c" stroke-width="5"/><path d="M478 122 l-10 8 l10 8" fill="none" stroke="#0f9f7c" stroke-width="5" stroke-linecap="round"/>
  <g fill="currentColor"><text x="110" y="226" text-anchor="middle" font-size="16" font-weight="700">dans le navigateur</text><text x="360" y="226" text-anchor="middle" font-size="16" font-weight="700">sur le serveur</text><text x="610" y="226" text-anchor="middle" font-size="16" font-weight="700">sur un serveur aussi</text></g>
  </g></svg>`;
const URL_ANAT = `<div class="card bk-url-anat"><span style="background:#ffd6c2">https://</span><span style="background:#cfe8ff">api.refuge-des-chats.fr</span><span style="background:#ffe9a8">/v1/chats</span><span style="background:#c9f2e3">?couleur=roux&amp;page=2</span>
  <ul style="font:15px/1.5 var(--text);margin:10px 0 0;padding-left:20px"><li><b style="background:#ffd6c2;color:#2a1a33;padding:0 4px;border-radius:4px">https://</b> le protocole (le « s » = chiffré, sécurisé)</li><li><b style="background:#cfe8ff;color:#2a1a33;padding:0 4px;border-radius:4px">api.refuge-des-chats.fr</b> le domaine : quelle machine</li><li><b style="background:#ffe9a8;color:#2a1a33;padding:0 4px;border-radius:4px">/v1/chats</b> le chemin, ou <i>endpoint</i> : quelle ressource</li><li><b style="background:#c9f2e3;color:#2a1a33;padding:0 4px;border-radius:4px">?couleur=roux&amp;page=2</b> les paramètres de requête (<i>query string</i>) : filtres, tri, page</li></ul></div>`;

/* =====================================================================
   Le chapitre
   ===================================================================== */
const MOCK_LIST = [
  { id: 1, nom: 'Yuna', couleur: 'écaille', age: 3, adopte: false },
  { id: 2, nom: 'Plume', couleur: 'blanc', age: 5, adopte: true },
  { id: 3, nom: 'Ulysse', couleur: 'siamois', age: 2, adopte: false },
  { id: 4, nom: 'Grisette', couleur: 'tigré', age: 1, adopte: false },
];
PB.chapter({
  id: 'backend', order: 60, glyph: 'API', color: '#8fd0ff',
  title: 'Back-end & API',
  subtitle: 'Ce qui se passe derrière l’écran, et pourquoi ça change ton design.',
  intro: 'Le [[back-end]] est invisible, mais l’utilisatrice le ressent à chaque clic : vitesse, erreurs, données à jour. Ici, on comprend comment il marche, comment il parle au front via des [[API]], et quelles questions poser aux devs.',
  lessons: [
    /* ---------------- 1 ---------------- */
    {
      id: 'back-intro', title: 'Le back-end, c’est quoi ?', minutes: 10,
      summary: 'Client et serveur, requête et réponse, ce qui tourne où, et les langages du back.',
      blocks: [
        { t: 'p', html: 'Imagine un restaurant. La <b>salle</b>, c’est ce que voit la cliente : la déco, la carte, le service. La <b>cuisine</b>, elle ne la voit jamais, mais c’est là que tout se prépare. Et la <b>réserve</b> garde les ingrédients. Sur un site web, c’est pareil : le front-end est la salle, le back-end est la cuisine, et la base de données est la réserve.' },
        { t: 'html', html: STACK_SVG },
        { t: 'h', text: 'Client, serveur, requête, réponse' },
        { t: 'p', html: 'Le [[client]] (en général ton navigateur, ou une appli mobile) <b>demande</b> quelque chose : c’est une [[requête HTTP]]. Le [[serveur]] <b>répond</b> : une page, des données, un message d’erreur. En HTTP classique, c’est toujours le client qui parle en premier : le serveur attend qu’on l’appelle.' },
        { t: 'p', html: 'Un même serveur répond à des milliers de clients à la fois. C’est pour ça qu’il ne fait confiance à personne : il revérifie tout ce qu’on lui envoie.' },
        { t: 'table', head: ['', 'Front-end', 'Back-end', 'Base de données'], rows: [
          ['Où ça tourne', 'Dans le navigateur de l’utilisatrice', 'Sur un serveur (souvent dans le cloud)', 'Sur un serveur, à côté du back'],
          ['Qui peut lire le code', 'Tout le monde (clic droit, « Inspecter »)', 'Seulement l’équipe', 'Seulement le back (et les admins)'],
          ['Son rôle', 'Afficher, réagir aux clics, valider pour le confort', 'Règles métier, sécurité, calculs, envoi d’e-mails, paiements', 'Stocker les données durablement et les retrouver vite'],
          ['Langages', 'HTML, CSS, JavaScript (React, Vue…)', 'JavaScript (Node.js), PHP, Python, Java, C#, Ruby, Go…', 'SQL (MySQL, PostgreSQL…) ou NoSQL'],
          ['Au refuge', 'La fiche de Yuna, le bouton « Adopter »', '« Yuna est-elle encore disponible ? Cette personne est-elle connectée ? »', 'La table des chats, celle des adoptions…'],
        ] },
        { t: 'warn', html: 'Tout ce qui est dans le front est <b>visible et modifiable</b> par l’utilisatrice. Un prix, une vérification de mot de passe ou une règle « réservé aux admins » ne doivent donc <b>jamais</b> être décidés uniquement dans le navigateur : c’est le travail du back.' },
        { t: 'h', text: 'Les langages et frameworks du back' },
        { t: 'p', html: 'Côté serveur, on a le choix. Chaque langage a ses <b>frameworks</b> : des boîtes à outils qui gèrent déjà les routes, la connexion à la base, la sécurité, les e-mails… pour ne pas tout réécrire.' },
        { t: 'table', head: ['Langage', 'Frameworks connus', 'On le croise…'], rows: [
          ['JavaScript / TypeScript (avec <b>Node.js</b>)', 'Express, NestJS, Fastify', 'Start-ups, équipes « full JavaScript » front + back'],
          ['PHP', 'Laravel, Symfony (français !)', 'Énormément de sites, WordPress, agences web, très répandu en France'],
          ['Python', 'Django, FastAPI, Flask', 'Data, intelligence artificielle, prototypes rapides'],
          ['Java', 'Spring (Spring Boot)', 'Banques, assurances, grandes entreprises'],
          ['C#', 'ASP.NET Core (.NET)', 'Entreprises équipées Microsoft, jeux (Unity)'],
          ['Ruby', 'Ruby on Rails', 'Beaucoup de start-ups depuis les années 2000 (GitHub, Shopify)'],
          ['Go', 'Gin, ou la bibliothèque standard', 'Services très rapides, outils du cloud'],
        ] },
        { t: 'dev', html: '<ul><li>« Node » n’est pas un langage : c’est un <b>environnement</b> qui permet d’exécuter du JavaScript sur un serveur.</li><li>« Notre [[stack]], c’est du Symfony avec du PostgreSQL » = back en PHP avec le framework Symfony, base PostgreSQL.</li><li>« C’est géré côté back » = c’est le serveur qui décide, le front ne fait qu’afficher.</li></ul>' },
        { t: 'h', text: 'L’hébergement et le cloud, en une image' },
        { t: 'p', html: 'Le serveur, c’est un vrai ordinateur, allumé jour et nuit dans un <b>data center</b> (une grande salle climatisée pleine de machines). Le <b>[[cloud]]</b>, c’est louer ces machines à la demande plutôt que de les acheter : « l’ordinateur de quelqu’un d’autre ». Les grands noms : AWS (Amazon), Google Cloud, Microsoft Azure, et en France OVHcloud ou Scaleway.' },
        { t: 'cards', items: [
          { title: 'Serveur loué (VPS)', color: '#ffc847', html: 'Une machine virtuelle à toi : tu installes et entretiens tout. Comme louer un appartement vide.' },
          { title: 'Plateforme (PaaS)', color: '#6ec6ff', html: 'Tu envoies ton code, la plateforme le fait tourner (Render, Clever Cloud, Scalingo…). Comme un appartement meublé.' },
          { title: 'Serverless', color: '#3fd8b0', html: 'Tu écris de petites fonctions, lancées seulement quand on les appelle, payées à l’usage. Comme un hôtel : tu ne paies que les nuits passées.' },
        ] },
        { t: 'p', html: 'Le même code tourne dans plusieurs [[environnement|environnements]] : en local chez le dev, en <b>recette</b> (ou préprod, staging) pour tester, puis en [[production]] pour le vrai public.' },
        { t: 'ux', html: 'Le back décide de ce que ton interface <b>peut</b> afficher : quelles données existent, à quelle vitesse elles arrivent, quelles erreurs sont possibles, qui a le droit de voir quoi. Avant de maquetter un écran, demande : « Est-ce que le back fournit déjà cette info ? En combien de temps ? »' },
        { t: 'quiz', q: 'Au refuge, où doit-on vérifier qu’une bénévole a bien le droit de supprimer la fiche d’un chat ?', choices: ['Dans le CSS du bouton « Supprimer »', 'Dans le JavaScript du navigateur seulement', 'Sur le serveur (back-end)', 'Dans le HTML, avec un attribut <code>disabled</code>'], answer: 2, explain: 'Le front peut masquer le bouton pour le confort, mais n’importe qui peut le réafficher ou envoyer la requête à la main. Seul le serveur est fiable pour les droits.' },
        { t: 'quiz', q: 'Lequel de ces langages n’est PAS utilisé pour écrire un back-end ?', choices: ['PHP', 'Python', 'CSS', 'Java'], answer: 2, explain: 'CSS sert uniquement à la mise en forme, dans le navigateur.' },
        { t: 'fill', q: 'Le programme qui envoie une requête (souvent ton navigateur) s’appelle le…', answer: ['client', 'le client'], mono: false, explain: 'Le client demande, le serveur répond.' },
      ],
    },
    /* ---------------- 2 ---------------- */
    {
      id: 'back-voyage', title: 'Le voyage d’une requête', minutes: 10,
      summary: 'Du clic sur « Adopter Yuna » jusqu’au message de confirmation, étape par étape.',
      blocks: [
        { t: 'p', html: 'Tu cliques sur un bouton, un message s’affiche. Entre les deux, en quelques dixièmes de seconde, ta demande a traversé Internet, réveillé un serveur, interrogé une base de données et fait le chemin inverse. Suis le jeton jaune.' },
        { t: 'widget', name: 'back-trip' },
        { t: 'tip', html: 'Joue avec les curseurs : avec un réseau lent, ce sont les deux trajets qui pèsent. Avec un serveur saturé, c’est la base de données. Et coupe le retour visuel, puis clique plusieurs fois sur le bouton pendant l’attente : c’est exactement comme ça qu’on se retrouve avec des commandes en double.' },
        { t: 'h', text: 'À quoi ressemblent la requête et la réponse ?' },
        { t: 'p', html: 'Ce sont de simples textes, dans un format précis. Voici ce qui part du navigateur à l’étape 2, et ce qui revient à l’étape 7 :' },
        { t: 'code', lang: 'http', title: 'Requête (aller)', code: 'POST /api/adoptions HTTP/1.1\nHost: refuge-des-chats.fr\nContent-Type: application/json\nAuthorization: Bearer eyJhbGciOiJIUzI1NiJ9…\n\n{"chat_id": 1, "message": "Je rêve d’adopter Yuna !"}' },
        { t: 'code', lang: 'http', title: 'Réponse (retour)', code: 'HTTP/1.1 201 Created\nContent-Type: application/json\n\n{"id": 8, "chat_id": 1, "statut": "en_attente"}' },
        { t: 'p', html: 'Le format des données, avec les accolades et les guillemets doubles, s’appelle [[JSON]] (JavaScript Object Notation). C’est la langue commune du front et du back : presque toutes les API parlent JSON.' },
        { t: 'dev', html: '<ul><li>« Le front <b>appelle</b> l’API » / « on <b>tape</b> sur l’endpoint /adoptions » = le JavaScript envoie une requête au serveur.</li><li>« Le temps de réponse de l’API est de 300 ms » = durée entre l’envoi et la réception (sans compter l’affichage).</li><li>« Ça bloque au niveau de la base » = l’étape 6 est lente : requête mal optimisée, table énorme, index manquant.</li><li>Bonne question à poser : « Si le serveur ne répond pas, qu’est-ce que l’interface affiche ? »</li></ul>' },
        { t: 'ux', html: 'Chaque étape peut échouer : pas de réseau (étape 3), pas connectée (4), chat déjà adopté (5), serveur en panne (6). Une maquette complète prévoit un message pour chacun de ces cas, pas seulement le « chemin heureux ».' },
        { t: 'quiz', q: 'Sur un réseau 3G avec un serveur rapide, quelles étapes prennent le plus de temps ?', choices: ['Le clic et la mise à jour de l’interface', 'Les trajets aller et retour sur le réseau', 'La vérification du jeton', 'La logique métier'], answer: 1, explain: 'Quand la connexion est lente, ce sont les allers-retours réseau qui dominent. D’où l’intérêt de limiter le nombre de requêtes et leur poids.' },
        { t: 'quiz', q: 'Où vérifie-t-on que Yuna n’a pas déjà été adoptée par quelqu’un d’autre entre-temps ?', choices: ['Dans le navigateur, avant d’envoyer', 'Sur le serveur, dans la logique métier et la base de données', 'Dans le JSON de la réponse'], answer: 1, explain: 'Seul le serveur connaît l’état réel et à jour des données. Le navigateur peut afficher une info périmée depuis plusieurs minutes.' },
      ],
    },
    /* ---------------- 3 ---------------- */
    {
      id: 'back-http', title: 'HTTP : méthodes, statuts, cookies', minutes: 13,
      summary: 'Le langage des échanges entre client et serveur, et les codes qu’on entend en réunion.',
      blocks: [
        { t: 'p', html: '<b>HTTP</b> (HyperText Transfer Protocol) est le protocole du web : la grammaire des requêtes et des réponses. <b>HTTPS</b>, c’est HTTP chiffré : personne entre toi et le serveur ne peut lire ou modifier les échanges. Aujourd’hui, tous les sites devraient être en HTTPS.' },
        { t: 'h', text: 'Une requête, quatre ingrédients' },
        { t: 'steps', items: [
          { title: 'Une méthode', html: 'Le verbe : que veut-on faire ? <code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>PATCH</code>, <code>DELETE</code>…' },
          { title: 'Une URL', html: 'L’adresse de la ressource visée, avec son chemin (l’<b>[[endpoint]]</b>) et d’éventuels paramètres.' },
          { title: 'Des en-têtes (headers)', html: 'Des métadonnées : format envoyé, langue, jeton d’identification, cookies…' },
          { title: 'Un corps (body)', html: 'Les données envoyées, en JSON le plus souvent. Facultatif : un GET n’en a pas.' },
        ] },
        { t: 'html', html: URL_ANAT },
        { t: 'table', head: ['Méthode', 'Sert à…', 'Exemple au refuge'], rows: [
          ['<code>GET</code>', 'Lire, sans rien modifier', '<code>GET /chats</code> : la liste des chats'],
          ['<code>POST</code>', 'Créer quelque chose de nouveau', '<code>POST /adoptions</code> : nouvelle demande'],
          ['<code>PUT</code>', 'Remplacer entièrement une ressource', '<code>PUT /chats/3</code> avec toute la fiche'],
          ['<code>PATCH</code>', 'Modifier une partie', '<code>PATCH /chats/3</code> avec juste <code>{"age": 3}</code>'],
          ['<code>DELETE</code>', 'Supprimer', '<code>DELETE /chats/3</code>'],
        ] },
        { t: 'tip', html: 'GET, PUT et DELETE sont <b>[[idempotent|idempotents]]</b> : les répéter donne le même résultat (supprimer deux fois le même chat, il reste supprimé). POST ne l’est pas : deux clics = deux demandes d’adoption. C’est pour ça qu’on désactive le bouton pendant l’envoi !' },
        { t: 'h', text: 'Les codes de statut' },
        { t: 'p', html: 'Chaque réponse commence par un <b>[[code de statut]]</b> à trois chiffres. Le premier chiffre donne la famille : <b>2xx</b> tout va bien, <b>3xx</b> va voir ailleurs, <b>4xx</b> la requête pose problème (côté client), <b>5xx</b> le serveur a un problème.' },
        { t: 'table', head: ['Code', 'Nom officiel', 'En clair'], rows: [
          ['<b>200</b>', 'OK', 'Succès, voici ce que tu as demandé.'],
          ['<b>201</b>', 'Created', 'Succès, j’ai créé la ressource (après un POST).'],
          ['<b>204</b>', 'No Content', 'Succès, rien à renvoyer (souvent après un DELETE).'],
          ['<b>301</b>', 'Moved Permanently', 'Cette adresse a déménagé pour toujours, voici la nouvelle.'],
          ['<b>400</b>', 'Bad Request', 'Je ne comprends pas ta requête (JSON mal formé…).'],
          ['<b>401</b>', 'Unauthorized', 'Je ne sais pas qui tu es : connecte-toi. (Malgré son nom, c’est « non authentifié ».)'],
          ['<b>403</b>', 'Forbidden', 'Je sais qui tu es, mais tu n’as pas le droit.'],
          ['<b>404</b>', 'Not Found', 'Cette ressource n’existe pas.'],
          ['<b>422</b>', 'Unprocessable Content', 'J’ai compris, mais les données sont invalides (e-mail mal écrit, champ vide…).'],
          ['<b>500</b>', 'Internal Server Error', 'J’ai planté. C’est un bug côté serveur.'],
          ['<b>503</b>', 'Service Unavailable', 'Indisponible pour l’instant (maintenance, surcharge).'],
        ], caption: 'Tu croiseras aussi 304 (pas modifié, utilise ta version en cache), 409 (conflit, ex. chat déjà adopté) et 429 (trop de requêtes).' },
        { t: 'p', html: 'À toi de jouer : pour chaque situation, choisis le bon code.' },
        { t: 'widget', name: 'back-codes' },
        { t: 'dev', html: '<ul><li>« <b>L’API renvoie une 500</b> » = le serveur a planté. Ce n’est ni la faute de l’utilisatrice ni du design : il faut lire les <b>[[logs]]</b> du serveur.</li><li>« C’est une 4xx » = la requête est mauvaise (données, droits, adresse) : souvent corrigeable côté front ou par un message clair.</li><li>« <b>C’est un problème de [[CORS]]</b> » = le navigateur refuse que le JavaScript d’un site lise la réponse d’une API située sur un autre domaine, parce que l’API ne l’a pas autorisé. Ça se règle côté serveur, avec des en-têtes comme <code>Access-Control-Allow-Origin</code>.</li></ul>' },
        { t: 'h', text: 'Cookies, sessions, jetons : rester connectée' },
        { t: 'p', html: 'HTTP est <b>sans état</b> : chaque requête est indépendante, le serveur ne se souvient pas de toi d’une fois sur l’autre. Alors comment reste-t-on connectée ? En présentant à chaque requête une preuve d’identité.' },
        { t: 'cards', items: [
          { title: '[[Cookie]]', color: '#ffc847', html: 'Un petit texte que le serveur demande au navigateur de garder (en-tête <code>Set-Cookie</code>). Le navigateur le renvoie <b>tout seul</b> à chaque requête vers ce site. Options de sécurité : <code>HttpOnly</code> (illisible par le JavaScript), <code>Secure</code> (HTTPS seulement), <code>SameSite</code>.' },
          { title: '[[Session]]', color: '#6ec6ff', html: 'Le serveur garde une fiche « session n° 8f3a… = Inès, connectée depuis 10 h ». Le cookie ne contient que ce numéro. Comme le ticket du vestiaire : le numéro seul ne dit rien, c’est le vestiaire qui garde ton manteau.' },
          { title: '[[Token|Jeton (token)]]', color: '#3fd8b0', html: 'Un jeton signé, souvent un <b>JWT</b>, qui contient lui-même « je suis Inès, valable jusqu’à 18 h ». Envoyé dans l’en-tête <code>Authorization: Bearer …</code>. Comme un bracelet de festival : les infos sont dessus, et le tampon (la signature) empêche de le falsifier.' },
        ] },
        { t: 'p', html: 'Et le bandeau cookies ? En Europe (directive ePrivacy et RGPD ; en France, ce sont les règles de la CNIL), il faut le consentement pour les cookies <b>non indispensables</b> (publicité, mesure d’audience poussée). Un cookie de session, nécessaire pour rester connectée, n’en a pas besoin.' },
        { t: 'ux', html: 'Une session expire tôt ou tard. Un bon design ne fait jamais perdre un long formulaire à cause d’une 401 : on garde la saisie, on propose de se reconnecter, puis on renvoie. Et « Se souvenir de moi », c’est simplement une session ou un jeton à durée plus longue.' },
        { t: 'quiz', q: 'Inès est connectée en tant qu’adoptante et tente d’ouvrir la page d’administration du refuge. Quel code devrait renvoyer le serveur ?', choices: ['401', '403', '404', '500'], answer: 1, explain: 'Le serveur sait qui elle est (donc pas 401), mais elle n’a pas le droit : 403 Forbidden.' },
        { t: 'quiz', q: 'Pour changer seulement l’âge d’Ulysse, quelle méthode est la plus adaptée ?', choices: ['GET', 'POST', 'PATCH', 'DELETE'], answer: 2, explain: 'PATCH modifie une partie de la ressource. PUT remplacerait toute la fiche.' },
        { t: 'fill', q: 'Quel code de statut signifie « ressource créée » ?', answer: ['201', '201 created'], placeholder: '3 chiffres', explain: '201 Created, typiquement après un POST réussi.' },
      ],
    },
    /* ---------------- 4 ---------------- */
    {
      id: 'back-api', title: 'Les API : des services qui se parlent', minutes: 15,
      summary: 'API REST, endpoints du refuge, documentation, GraphQL, API tierces… et ton premier fetch.',
      blocks: [
        { t: 'p', html: 'Au restaurant, tu ne vas pas en cuisine te servir. Tu lis <b>la carte</b>, tu passes commande au <b>serveur</b>, et il te rapporte ton plat. Tu n’as pas besoin de savoir comment la cuisine est organisée. Une <b>[[API]]</b> (Application Programming Interface), c’est ce serveur de restaurant pour les programmes.' },
        { t: 'cards', items: [
          { title: 'La carte', color: '#ffc847', html: 'La <b>documentation</b> : la liste de ce qu’on peut demander, et comment.' },
          { title: 'Le serveur du restaurant', color: '#6ec6ff', html: 'L’<b>API</b> : elle prend les commandes, vérifie qu’elles sont valides, rapporte les réponses.' },
          { title: 'La cuisine', color: '#3fd8b0', html: 'Le <b>back-end</b> et la base de données : cachés, ils peuvent changer de recette sans que la cliente le voie.' },
        ] },
        { t: 'h', text: 'REST : des ressources, des verbes, du JSON' },
        { t: 'p', html: 'Le style d’API le plus courant s’appelle <b>[[REST]]</b>. Ses idées tiennent en trois lignes :<ul><li>tout est une <b>ressource</b> désignée par une URL, avec un nom au pluriel : <code>/chats</code>, <code>/refuges</code> ;</li><li>l’<b>action</b> est donnée par la méthode HTTP (GET, POST, PATCH, DELETE), pas par l’URL ;</li><li>les données voyagent en <b>JSON</b>, et chaque requête se suffit à elle-même (sans état).</li></ul>' },
        { t: 'table', head: ['Requête', 'Ce qu’elle fait'], rows: [
          ['<code>GET /chats</code>', 'La liste des chats'],
          ['<code>GET /chats/12</code>', 'Le chat dont l’identifiant est 12'],
          ['<code>GET /chats?couleur=roux&amp;page=2</code>', 'Les chats roux, deuxième page'],
          ['<code>POST /chats</code>', 'Ajouter un chat (ses infos dans le corps)'],
          ['<code>PATCH /chats/12</code>', 'Modifier une partie de la fiche du chat 12'],
          ['<code>DELETE /chats/12</code>', 'Supprimer le chat 12'],
          ['<code>GET /refuges/2/chats</code>', 'Les chats du refuge 2'],
          ['<code>POST /adoptions</code>', 'Créer une demande d’adoption'],
        ] },
        { t: 'warn', html: 'Pas de verbe dans l’URL en REST : <code>/getChats</code> ou <code>/supprimerChat?id=12</code> sont des signes d’une API mal conçue. La méthode HTTP dit déjà ce qu’on fait.' },
        { t: 'code', lang: 'json', title: 'Réponse de GET /chats/1', code: '{\n  "id": 1,\n  "nom": "Yuna",\n  "couleur": "écaille",\n  "age": 3,\n  "adopte": false,\n  "refuge": { "id": 1, "ville": "Lyon" }\n}' },
        { t: 'h', text: 'Teste une API toi-même' },
        { t: 'p', html: 'Les devs utilisent des outils comme Postman, Insomnia ou Bruno pour envoyer des requêtes à la main. Voici une version simulée, branchée sur une fausse API de refuge. Essaie de provoquer chaque code : 200, 201, 204, 400, 401, 404, 409, 422, 500 et 503.' },
        { t: 'widget', name: 'back-postman' },
        { t: 'h', text: 'Appeler une API en JavaScript : fetch' },
        { t: 'p', html: 'Dans le navigateur, le front appelle l’API avec <code>fetch</code>. C’est <b>asynchrone</b> : la réponse arrive plus tard, alors on l’attend avec <code>await</code>.' },
        { t: 'code', lang: 'js', code: 'const reponse = await fetch("https://api.refuge.test/chats");\nconsole.log(reponse.status);        // 200\nconst chats = await reponse.json(); // le JSON devient un tableau JavaScript\nconsole.log(chats[0].nom);          // "Yuna"' },
        { t: 'ex', kind: 'js', async: true, id: 'fetch-liste', title: 'Afficher les chats de l’API',
          task: 'L’API <code>https://api.refuge.test/chats</code> renvoie un tableau de chats. Transforme la réponse en données avec <code>.json()</code>, puis affiche le <b>nom</b> de chaque chat avec <code>console.log</code>.',
          js: '// 1. Appeler l’API\nconst reponse = await fetch("https://api.refuge.test/chats");\n\n// 2. Transformer la réponse en données JavaScript\n\n\n// 3. Afficher le nom de chaque chat\n\n',
          mock: { 'https://api.refuge.test/chats': MOCK_LIST },
          checks: [{ label: 'Le nom « Yuna » est affiché', test: '__logs.some(l => l.includes("Yuna") && !/[{\\[]/.test(l))' }, { label: 'Les quatre noms sont affichés, un par ligne', test: '(() => { const i = ["Yuna", "Plume", "Ulysse", "Grisette"].map(n => __logs.findIndex(l => l.includes(n) && !/[{\\[]/.test(l))); return i.every(k => k >= 0) && new Set(i).size === 4; })()' }],
          hint: 'Écris <code>const chats = await reponse.json();</code>, puis une boucle <code>for (const chat of chats) { … }</code> qui affiche <code>chat.nom</code>.',
          solution: { js: 'const reponse = await fetch("https://api.refuge.test/chats");\nconst chats = await reponse.json();\nfor (const chat of chats) {\n  console.log(chat.nom);\n}' },
          success: 'Ton premier appel d’API : le front vient de « consommer » des données du back.' },
        { t: 'ex', kind: 'js', async: true, id: 'fetch-compte', title: 'Combien de chats à adopter ?',
          task: 'Avec la même API, compte les chats <b>pas encore adoptés</b> (<code>adopte</code> vaut <code>false</code>) et affiche exactement : <code>3 chats à adopter</code>.',
          js: 'const reponse = await fetch("https://api.refuge.test/chats");\nconst chats = await reponse.json();\n\n// garde seulement les chats non adoptés, puis affiche le message\n',
          mock: { 'https://api.refuge.test/chats': MOCK_LIST },
          checks: [{ label: 'Le nombre est calculé à partir des données (pas écrit à la main)', test: '!/["\'`]\\s*3\\s*chats/.test(__src) && /filter|for|forEach|reduce|while/.test(__src)' }, { label: 'La console affiche « 3 chats à adopter »', test: '__logs.some(l => l.trim() === "3 chats à adopter")' }],
          hint: '<code>chats.filter(c => !c.adopte)</code> renvoie un nouveau tableau ; sa longueur est dans <code>.length</code>.',
          solution: { js: 'const reponse = await fetch("https://api.refuge.test/chats");\nconst chats = await reponse.json();\nconst dispo = chats.filter(c => !c.adopte);\nconsole.log(dispo.length + " chats à adopter");' } },
        { t: 'ex', kind: 'js', async: true, id: 'fetch-404', title: 'Gérer une erreur 404',
          task: 'On demande le chat 99, qui n’existe pas : l’API répond <b>404</b>. Le code actuel affiche <code>undefined</code>, pas très sympa. Vérifie <code>reponse.ok</code> : si la réponse n’est pas OK, affiche <code>Chat inconnu (404)</code> en utilisant <code>reponse.status</code> ; sinon, affiche le nom du chat.',
          js: 'const reponse = await fetch("https://api.refuge.test/chats/99");\nconst chat = await reponse.json();\nconsole.log(chat.nom);\n',
          mock: { 'https://api.refuge.test/chats/99': { __status: 404, body: { erreur: 'Chat inconnu' } } },
          checks: [{ label: 'La console affiche « Chat inconnu (404) »', test: '__logs.includes("Chat inconnu (404)")' }, { label: 'Rien d’« undefined » n’est affiché', test: '!__logs.some(l => l.includes("undefined"))' }],
          hint: '<code>if (!reponse.ok) { console.log("Chat inconnu (" + reponse.status + ")"); } else { … }</code>',
          solution: { js: 'const reponse = await fetch("https://api.refuge.test/chats/99");\nif (!reponse.ok) {\n  console.log("Chat inconnu (" + reponse.status + ")");\n} else {\n  const chat = await reponse.json();\n  console.log(chat.nom);\n}' },
          success: 'Attention : <code>fetch</code> ne « plante » pas sur une 404 ou une 500. C’est à toi de vérifier <code>reponse.ok</code>.' },
        { t: 'h', text: 'Documenter une API : OpenAPI et Swagger' },
        { t: 'p', html: 'Une API sans documentation, c’est un restaurant sans carte. Le standard s’appelle <b>[[OpenAPI]]</b> : un fichier (YAML ou JSON) qui décrit chaque endpoint, ses paramètres et ses réponses possibles. <b>Swagger UI</b> transforme ce fichier en page web interactive, où l’on peut tester chaque requête.' },
        { t: 'code', lang: 'text', title: 'Extrait OpenAPI (YAML)', code: 'paths:\n  /chats/{id}:\n    get:\n      summary: Récupérer un chat\n      parameters:\n        - name: id\n          in: path\n          required: true\n          schema: { type: integer }\n      responses:\n        "200": { description: Le chat demandé }\n        "404": { description: Aucun chat avec cet id }' },
        { t: 'tip', html: 'Pour une designer, le Swagger est une mine d’or : il liste <b>tous les champs</b> disponibles et <b>toutes les erreurs</b> possibles. Parfait pour vérifier qu’une maquette n’invente pas une donnée qui n’existe pas.' },
        { t: 'h', text: 'GraphQL en un paragraphe' },
        { t: 'p', html: 'Avec REST, chaque ressource a son URL, et la réponse contient tous les champs prévus. <b>[[GraphQL]]</b> (créé chez Facebook, publié en 2015) prend le contre-pied : une seule adresse (<code>/graphql</code>), et le client écrit une requête qui décrit <b>exactement les champs qu’il veut</b>, même répartis sur plusieurs ressources. Moins de données inutiles et moins d’allers-retours, mais un serveur plus complexe.' },
        { t: 'code', lang: 'text', title: 'Requête GraphQL', code: 'query {\n  chat(id: 1) {\n    nom\n    refuge { ville }\n  }\n}' },
        { t: 'h', text: 'Les API des autres (API tierces)' },
        { t: 'p', html: 'Personne ne recode tout. Un site de refuge utilisera probablement :' },
        { t: 'cards', items: [
          { title: 'Paiement', color: '#ffc847', html: 'Stripe, PayPal… pour les dons. Les numéros de carte ne passent jamais par ton serveur.' },
          { title: 'Cartes', color: '#6ec6ff', html: 'Google Maps, Mapbox, ou OpenStreetMap avec Leaflet, pour situer les refuges.' },
          { title: 'Météo, adresses, e-mails', color: '#3fd8b0', html: 'Une API météo, l’autocomplétion d’adresses de la Base Adresse Nationale, un service d’envoi d’e-mails (Brevo, Mailjet…).' },
        ] },
        { t: 'p', html: 'Elles demandent en général une <b>[[clé d’API]]</b>, ont des <b>quotas</b> (nombre d’appels permis) et un coût. Et si elles tombent en panne, une partie de ton interface aussi : il faut prévoir l’état « carte indisponible ».' },
        { t: 'dev', html: '<ul><li>« Le front <b>consomme</b> l’API » = il l’utilise pour récupérer et envoyer des données.</li><li>« C’est dans le <b>Swagger</b> » = c’est dans la documentation de l’API.</li><li>« Le <b>payload</b> » = le contenu (le corps) de la requête ou de la réponse.</li><li>« L’endpoint ne renvoie pas ce champ, il faut le rajouter côté back » : ta maquette demande une donnée qui n’existe pas encore.</li></ul>' },
        { t: 'ux', html: 'Pour chaque écran qui dépend d’une API, dessine ses <b>états</b> : chargement, succès, liste vide, erreur, et parfois « partiel » (une partie a chargé, pas l’autre). Et demande au dev quels champs et quelles erreurs l’endpoint renvoie vraiment.' },
        { t: 'quiz', q: 'Quelle URL respecte le mieux le style REST pour récupérer le refuge numéro 3 ?', choices: ['<code>GET /getRefuge?id=3</code>', '<code>GET /refuges/3</code>', '<code>POST /refuges/lire/3</code>', '<code>GET /refuge-numero-trois</code>'], answer: 1, explain: 'Une ressource au pluriel, son identifiant dans le chemin, et la méthode GET pour lire.' },
        { t: 'quiz', q: 'Le formulaire « Proposer une famille d’accueil » envoie de nouvelles données. Quelle requête ?', choices: ['<code>GET /familles</code>', '<code>POST /familles</code>', '<code>DELETE /familles</code>', '<code>GET /familles/nouvelle</code>'], answer: 1, explain: 'Créer une nouvelle ressource : POST sur la collection.' },
      ],
    },
    /* ---------------- 5 ---------------- */
    {
      id: 'back-archi', title: 'Architectures : monolithe, SOA, microservices', minutes: 14,
      summary: 'Comment on organise un back-end qui grandit, et comment un service expose ses fonctions.',
      blocks: [
        { t: 'p', html: 'Au début, le site du refuge tient dans un seul programme. Puis on ajoute les dons, une appli mobile, un logiciel pour le vétérinaire, la compta… Comment organiser tout ça ? Trois grandes familles d’<b>architecture</b>. Clique pour comparer :' },
        { t: 'widget', name: 'back-archi' },
        { t: 'h', text: 'Le monolithe' },
        { t: 'p', html: 'Un <b>[[monolithe]]</b>, c’est une seule application qui contient tout : catalogue, adoptions, comptes, dons. Ce n’est pas un gros mot : beaucoup de produits à succès sont des monolithes bien rangés en modules (on parle de « monolithe modulaire »). C’est souvent le meilleur choix pour démarrer.' },
        { t: 'h', text: 'La SOA (architecture orientée services)' },
        { t: 'p', html: 'La <b>[[SOA]]</b> (Service-Oriented Architecture) s’est imposée dans les grandes entreprises au début des années 2000. L’idée : découper le système d’information en <b>services métier</b> réutilisables par toutes les applications de l’entreprise.' },
        { t: 'steps', items: [
          { title: 'Des services métier', html: '« Service Clients », « Service Facturation », « Service Adoptions » : chacun rend un service précis, pour tout le monde.' },
          { title: 'Des contrats de service', html: 'Chaque service publie un <b>contrat</b> : ce qu’il sait faire, ce qu’il attend, ce qu’il renvoie. Historiquement en SOAP/XML décrit par un fichier WSDL, aujourd’hui souvent en REST.' },
          { title: 'Un bus de services (ESB)', html: 'Un <b>[[ESB]]</b> (Enterprise Service Bus) relie tout le monde : il transporte les messages, <b>traduit</b> les formats entre vieux et nouveaux logiciels, et <b>orchestre</b> les enchaînements (« nouvelle adoption → facture → e-mail »).' },
          { title: 'La réutilisation', html: 'Le même service sert au site, à l’appli, au centre d’appels et à la compta. On ne recode pas cinq fois la gestion des clients.' },
        ] },
        { t: 'h', text: 'Les microservices' },
        { t: 'p', html: 'Les <b>[[microservices]]</b> (popularisés dans les années 2010 par Netflix ou Amazon) poussent le découpage plus loin : de <b>petits services</b>, chacun avec <b>sa propre base de données</b>, développés et déployés indépendamment par de petites équipes. Pas de bus central intelligent : des appels HTTP légers ou des messages simples, avec une <b>passerelle d’API</b> en façade.' },
        { t: 'h', text: 'SOA ou microservices : la différence, simplement' },
        { t: 'p', html: 'La SOA, c’est une grande entreprise qui met ses services en commun via un standard téléphonique central : tout le monde passe par lui. Les microservices, c’est une rue de food trucks : chacun a sa cuisine et son frigo, et ils se font passer des messages directement.' },
        { t: 'table', head: ['', 'SOA', 'Microservices'], rows: [
          ['Échelle', 'Toute l’entreprise (plusieurs applications)', 'Une application découpée finement'],
          ['Communication', 'Un bus central (ESB) qui route, traduit, orchestre', 'Appels directs légers (HTTP, messages), « tuyaux simples »'],
          ['Données', 'Souvent une base partagée', 'Une base par service'],
          ['Taille des services', 'Gros services métier', 'Petits services, une responsabilité chacun'],
          ['But principal', 'Réutiliser et intégrer l’existant', 'Livrer vite et indépendamment'],
          ['Déploiement', 'Souvent coordonné', 'Chaque service à son rythme'],
        ] },
        { t: 'h', text: 'Exposer ses services via une API' },
        { t: 'p', html: 'Quelle que soit l’architecture, un service doit <b>exposer</b> ses fonctions aux autres : les rendre accessibles, proprement et en sécurité. Voici la check-list d’une API exposée sérieusement :' },
        { t: 'steps', items: [
          { title: 'Un contrat clair', html: 'Les endpoints, les données attendues, les réponses et les erreurs, écrits noir sur blanc (en général en OpenAPI).' },
          { title: 'Un numéro de version', html: '<code>/v1/chats</code>, puis <code>/v2/chats</code> quand on change le format. Les anciennes applis continuent d’utiliser la v1 sans casser : c’est le <b>[[versionnage]]</b>.' },
          { title: 'Une documentation', html: 'Lisible par les devs des autres équipes (Swagger UI, guides, exemples).' },
          { title: 'Une passerelle d’API', html: 'Une <b>[[API gateway|passerelle d’API]]</b> (API gateway) : la porte d’entrée unique. Elle aiguille chaque requête vers le bon service et centralise sécurité, quotas et statistiques.' },
          { title: 'Une authentification', html: 'Une <b>clé d’API</b> identifie une application qui appelle (« c’est le site du refuge »). <b>[[OAuth]]</b> 2.0 permet d’agir <i>au nom d’une personne</i> sans connaître son mot de passe : c’est ce qu’il y a derrière « Se connecter avec Google ».' },
          { title: 'Des limites de débit', html: 'Le <b>[[rate limiting]]</b> : par exemple 100 requêtes par minute par clé. Au-delà, réponse <b>429 Too Many Requests</b>. Ça protège le service des abus et des bugs en boucle.' },
        ] },
        { t: 'code', lang: 'http', title: 'Une limite de débit atteinte', code: 'GET /v1/chats HTTP/1.1\nHost: api.refuge-des-chats.fr\nX-Api-Key: cle_refuge_lyon_…\n\nHTTP/1.1 429 Too Many Requests\nRetry-After: 30\nContent-Type: application/json\n\n{"erreur": "Trop de requêtes. Réessaie dans 30 secondes."}' },
        { t: 'dev', html: '<ul><li>« On va <b>découper</b> en microservices » = séparer l’application en petits services indépendants.</li><li>« C’est le service de paiement qui est <b>tombé</b> » = un seul morceau est en panne.</li><li>« On ne peut pas changer ce champ, ça <b>casserait le contrat</b> » / « il faut une v2 de l’API ».</li><li>« Ça passe par la <b>gateway</b> » ; « on a atteint le <b>rate limit</b> » (trop d’appels).</li></ul>' },
        { t: 'ux', html: 'Avec des services séparés, une page peut être <b>à moitié en panne</b> : la fiche de Yuna s’affiche, mais pas les avis ni le bouton de don. Prévois des <b>états dégradés</b> par bloc (« Les dons sont momentanément indisponibles ») plutôt qu’une page d’erreur entière.' },
        { t: 'quiz', q: 'Dans quelle architecture trouve-t-on un bus de services d’entreprise (ESB) central qui route et traduit les messages ?', choices: ['Le monolithe', 'La SOA', 'Les microservices'], answer: 1, explain: 'L’ESB est la pièce emblématique de la SOA. Les microservices préfèrent des échanges directs et légers.' },
        { t: 'quiz', q: 'Lesquelles de ces affirmations décrivent bien les microservices ?', choices: ['Chaque service a souvent sa propre base de données', 'Tout est déployé d’un seul bloc', 'Chaque service peut être mis à jour indépendamment', 'Il faut forcément un ESB'], answer: [0, 2], explain: 'Indépendance des données et des déploiements : c’est tout l’intérêt (et toute la complexité) des microservices.' },
        { t: 'fill', q: 'Une application dépasse son quota de requêtes. Quel code de statut reçoit-elle ?', answer: ['429', '429 too many requests'], placeholder: '3 chiffres', explain: '429 Too Many Requests, souvent avec un en-tête Retry-After.' },
      ],
    },
    /* ---------------- 6 ---------------- */
    {
      id: 'back-ux', title: 'L’impact du back-end sur l’UX', minutes: 15,
      summary: 'Latence, chargements, erreurs, validation, hors-ligne : ce que le back change pour l’utilisatrice.',
      blocks: [
        { t: 'p', html: 'L’utilisatrice ne voit jamais le back-end. Mais elle le <b>ressent</b> : une page qui traîne, un bouton qui ne réagit pas, un message « Erreur 500 », une liste pas à jour. Une bonne partie de l’UX se joue là, et c’est à toi de la concevoir avec les devs.' },
        { t: 'h', text: 'Latence et perception du temps' },
        { t: 'p', html: 'Les seuils popularisés par Jakob Nielsen (Nielsen Norman Group) restent la référence :' },
        { t: 'table', head: ['Délai', 'Ressenti', 'Que prévoir en design'], rows: [
          ['moins de 0,1 s', 'Instantané', 'Rien de spécial : réaction directe.'],
          ['0,1 à 1 s', 'Petit délai perçu, l’attention reste', 'Un retour immédiat sur l’élément cliqué (état « pressé »), pas besoin de spinner.'],
          ['1 à 10 s', 'L’attention vacille', 'Un indicateur de chargement : spinner, ou mieux, squelette.'],
          ['plus de 10 s', 'On décroche, on change d’onglet', 'Barre de progression avec estimation, possibilité d’annuler, notification à la fin.'],
        ] },
        { t: 'p', html: 'Google mesure aussi l’expérience avec les <b>Core Web Vitals</b> : par exemple, le plus gros élément de la page devrait s’afficher en moins de 2,5 s (LCP), et la page devrait réagir à une interaction en moins de 200 ms (INP).' },
        { t: 'h', text: 'Même écran, trois stratégies' },
        { t: 'p', html: 'Règle la latence, puis lance le chargement. Les trois écrans reçoivent les données au même moment : seule la façon d’attendre change.' },
        { t: 'widget', name: 'back-loading' },
        { t: 'p', html: 'À latence égale, le <b>[[squelette]]</b> (skeleton screen) paraît souvent plus rapide : la structure apparaît tout de suite, l’œil sait où regarder, et la page ne « saute » pas quand le contenu arrive.' },
        { t: 'h', text: 'L’interface optimiste' },
        { t: 'p', html: 'Pour les petites actions qui réussissent presque toujours (favori, j’aime, cocher une tâche), on peut afficher le résultat <b>avant</b> la réponse du serveur, et annuler en cas d’échec : c’est l’<b>[[optimistic UI]]</b>. Coche « Le serveur échoue » pour voir le retour en arrière.' },
        { t: 'widget', name: 'back-optimistic' },
        { t: 'warn', html: 'Pas d’UI optimiste pour un paiement ou une adoption : là, il faut la vraie confirmation du serveur avant d’annoncer « C’est fait ! ».' },
        { t: 'h', text: 'La boîte à outils UX côté back' },
        { t: 'cards', items: [
          { title: 'Pagination et défilement', color: '#ffc847', html: 'Le back ne renvoie pas 10 000 chats d’un coup : il <b>pagine</b> (<code>?page=2</code>, 20 par page). Côté UI : pages numérotées, bouton « Voir plus », ou défilement infini. Le défilement infini rend le pied de page inaccessible et fait perdre sa position au retour arrière : à réserver aux flux qu’on parcourt sans but précis.' },
          { title: 'Cache', color: '#6ec6ff', html: 'Garder une copie des réponses (navigateur, CDN, serveur) pour répondre plus vite. Revers : une donnée peut être un peu périmée. Afficher « mis à jour il y a 5 min » ou rafraîchir en arrière-plan.' },
          { title: 'Erreurs utiles', color: '#ff8fab', html: 'Un bon message dit <b>ce qui s’est passé</b>, <b>pourquoi</b> si possible, et <b>quoi faire</b>. Et il ne fait jamais perdre ce qui a été saisi.' },
          { title: 'Validation client ET serveur', color: '#3fd8b0', html: 'Côté navigateur, pour le confort : erreurs en direct, sans attendre. Côté serveur, pour la sécurité : n’importe qui peut contourner le front. Les deux, toujours.' },
          { title: 'États vides', color: '#c7a6ff', html: 'Aucun favori, aucun résultat de recherche, premier lancement : un écran vide doit expliquer et proposer une action (« Aucun chat roux en ce moment. Voir tous les chats »).' },
          { title: 'Hors-ligne', color: '#ff7a45', html: 'Le réseau coupe dans le métro. Détecter la coupure, garder les données déjà chargées, mettre les actions en file d’attente, prévenir sans bloquer.' },
        ] },
        { t: 'table', head: ['Situation', 'Message à éviter', 'Message utile'], rows: [
          ['500', '« Erreur 500 »', '« Oups, notre serveur a un souci. Ta demande n’est pas perdue : réessaie dans un instant. »'],
          ['422 sur l’e-mail', '« Formulaire invalide »', 'Sous le champ : « Il manque quelque chose après le @ (ex. : nom@mail.fr). »'],
          ['401 session expirée', 'Retour brutal à l’accueil', '« Ta session a expiré. Reconnecte-toi : ton message est conservé. »'],
          ['404 sur un chat', '« Not Found »', '« Ce chat a peut-être déjà trouvé une famille ! Voir les autres chats à adopter. »'],
          ['503 maintenance', 'Page blanche', '« Maintenance jusqu’à 6 h. Les demandes d’adoption reprendront juste après. »'],
        ] },
        { t: 'p', html: '<b>Sécurité perçue</b> : le cadenas HTTPS, des confirmations avant les actions irréversibles, un message de connexion qui ne révèle pas si l’e-mail existe (« Identifiants incorrects »), des droits expliqués (« Seuls les responsables du refuge peuvent modifier cette fiche »). Tout cela rassure, et protège vraiment.' },
        { t: 'dev', html: '<ul><li>« <b>Il faut paginer côté back</b> » = l’API renvoie trop de données d’un coup ; il faut qu’elle les découpe en pages (<code>LIMIT</code> / <code>OFFSET</code> en SQL).</li><li>« On peut le <b>mettre en cache</b> » ; « le cache n’était pas <b>invalidé</b> » (d’où une donnée périmée).</li><li>« On fait un <b>optimistic update</b> » = l’interface optimiste.</li><li>Questions à poser : « Quel est le temps de réponse typique de cet endpoint ? », « Que renvoie l’API en cas d’erreur ? », « Est-ce paginé ? », « La validation est-elle aussi faite côté serveur ? »</li></ul>' },
        { t: 'ux', html: 'Dans tes maquettes, chaque écran qui charge des données a au moins cinq états (la « UI stack » de Scott Hurff) : <b>idéal</b>, <b>vide</b>, <b>chargement</b>, <b>partiel</b> et <b>erreur</b>. Livrer ces cinq états aux devs, c’est éviter qu’ils les improvisent.' },
        { t: 'quiz', q: 'L’enregistrement d’un profil prend environ 300 ms. Quelle réponse UX est la plus adaptée ?', choices: ['Un spinner plein écran', 'Un retour immédiat sur le bouton (état pressé, puis « Enregistré ✓ »)', 'Une barre de progression avec estimation', 'Rien du tout'], answer: 1, explain: 'Sous une seconde, un spinner clignoterait à peine. Un retour sur le bouton suffit et rassure.' },
        { t: 'quiz', q: 'Le front vérifie déjà que l’e-mail du formulaire est bien formé. Faut-il aussi le vérifier côté serveur ?', choices: ['Non, c’est fait deux fois pour rien', 'Oui : n’importe qui peut contourner le front et envoyer une requête directement à l’API', 'Seulement si le site est gros'], answer: 1, explain: 'La validation côté client sert le confort ; seule la validation côté serveur protège réellement les données.' },
        { t: 'quiz', q: 'Lesquels de ces messages d’erreur sont utiles pour l’utilisatrice ?', choices: ['« Erreur 500 »', '« Ta session a expiré. Reconnecte-toi : ton message est conservé. »', '« Une erreur est survenue. »', '« Ce chat a peut-être déjà été adopté. Voir les autres chats. »'], answer: [1, 3], explain: 'Un bon message explique et propose une suite, dans les mots de l’utilisatrice.' },
      ],
    },
  ],
});

/* ---------------- lexique ---------------- */
PB.terms([
  { term: 'API', cat: 'Back-end', also: ['interface de programmation', 'API REST', 'les API'], def: 'Application Programming Interface : la porte d’entrée qu’un programme ouvre aux autres. Comme le serveur d’un restaurant, elle prend des demandes précises et rapporte des réponses, sans montrer la cuisine.', say: '« Le front appelle l’API », « l’API renvoie une 500 », « c’est documenté dans le Swagger de l’API ».' },
  { term: 'HTTP', cat: 'Back-end', also: ['HTTPS', 'protocole HTTP', 'requête HTTP', 'requête', 'requêtes HTTP', 'request', 'réponse HTTP'], def: 'Le protocole (la grammaire) des échanges du web. Le client envoie une <b>requête</b> (méthode, URL, en-têtes, parfois un corps) ; le serveur renvoie une <b>réponse</b> avec un code de statut. HTTPS est sa version chiffrée : personne ne peut lire ou modifier les échanges en route.' },
  { term: 'Méthode HTTP', cat: 'Back-end', also: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'verbe HTTP'], def: 'Le verbe de la requête : <code>GET</code> lire, <code>POST</code> créer, <code>PUT</code> remplacer, <code>PATCH</code> modifier en partie, <code>DELETE</code> supprimer.' },
  { term: 'Code de statut', cat: 'Back-end', also: ['code HTTP', 'status code', 'codes de statut'], def: 'Nombre à trois chiffres au début de chaque réponse : 2xx succès, 3xx redirection, 4xx erreur côté client (requête), 5xx erreur côté serveur.', say: '« On a une 404 sur cette route », « c’est une 401, le token a expiré ».' },
  { term: 'Endpoint', cat: 'Back-end', also: ['route', 'point de terminaison', 'endpoints'], def: 'Une adresse précise de l’API, associée à une méthode : <code>GET /chats/12</code> est un endpoint.', say: '« Il faut un nouvel endpoint pour les favoris. »' },
  { term: 'En-tête HTTP', cat: 'Back-end', also: ['header', 'headers', 'en-têtes'], def: 'Ligne d’information jointe à une requête ou une réponse : <code>Content-Type</code> (format), <code>Authorization</code> (jeton), <code>Set-Cookie</code>, <code>Cache-Control</code>…' },
  { term: 'Payload', cat: 'Back-end', also: ['corps', 'body', 'corps de la requête'], def: 'Le contenu transporté par une requête ou une réponse, en JSON le plus souvent.' },
  { term: 'REST', cat: 'Back-end', also: ['RESTful', 'API REST'], def: 'Style d’API où chaque ressource a son URL (<code>/chats/12</code>), où la méthode HTTP dit l’action, et où les données voyagent en JSON, sans état entre deux requêtes.' },
  { term: 'Idempotent', cat: 'Back-end', also: ['idempotents', 'idempotence'], def: 'Se dit d’une opération qu’on peut répéter sans changer le résultat : GET, PUT, DELETE le sont, POST non (deux POST = deux créations).' },
  { term: 'Cookie', cat: 'Back-end', also: ['cookies'], def: 'Petit texte que le serveur fait garder au navigateur, renvoyé automatiquement à chaque requête vers ce site. Sert souvent à garder l’identifiant de session.' },
  { term: 'Session', cat: 'Back-end', also: ['sessions'], def: 'Fiche gardée côté serveur pour se souvenir d’un utilisateur connecté entre deux requêtes ; le navigateur ne garde que son numéro, dans un cookie.', say: '« La session a expiré » = il faut se reconnecter.' },
  { term: 'Token', cat: 'Back-end', also: ['jeton', 'JWT', 'Bearer', 'jeton d’accès'], def: 'Jeton signé qui prouve l’identité et les droits, envoyé dans l’en-tête <code>Authorization: Bearer …</code>. Le JWT est le format le plus courant.', say: '« Le token n’est pas passé dans le header » = la requête arrive sans preuve d’identité (401).' },
  { term: 'CORS', cat: 'Back-end', also: ['cross-origin'], def: 'Cross-Origin Resource Sharing : règle du navigateur qui empêche le JavaScript d’un site de lire la réponse d’une API d’un autre domaine, sauf si l’API l’autorise par des en-têtes.', say: '« C’est un problème de CORS » = il faut autoriser le domaine du front côté serveur.' },
  { term: 'Latence', cat: 'Back-end', also: ['temps de réponse'], def: 'Le temps d’attente entre une demande et sa réponse : trajet réseau plus traitement par le serveur. Se mesure en millisecondes (ms).' },
  { term: 'Logs', cat: 'Back-end', also: ['journaux', 'log'], def: 'Le journal de bord du serveur : chaque requête, chaque erreur, avec l’heure. Premier réflexe des devs face à une 500.', say: '« Tu peux regarder dans les logs ? »' },
  { term: 'Cloud', cat: 'Back-end', also: ['hébergement', 'data center'], def: 'Des serveurs loués à la demande dans des data centers (AWS, Google Cloud, Azure, OVHcloud, Scaleway…), plutôt qu’achetés et entretenus soi-même.' },
  { term: 'Monolithe', cat: 'Back-end', also: ['architecture monolithique'], def: 'Application dont tout le code (catalogue, comptes, paiements…) forme un seul programme, déployé d’un bloc, souvent avec une seule base.' },
  { term: 'SOA', cat: 'Back-end', also: ['architecture orientée services', 'service-oriented architecture', 'ESB', 'bus de services', 'enterprise service bus', 'bus d’entreprise'], def: 'Architecture orientée services : le système d’une entreprise est découpé en services métier réutilisables, décrits par des contrats et reliés en général par un bus de services (ESB, Enterprise Service Bus) qui transporte les messages, traduit les formats et orchestre les enchaînements.' },
  { term: 'Microservices', cat: 'Back-end', also: ['microservice'], def: 'Architecture en petits services indépendants, chacun avec sa base de données, déployés séparément et reliés par des appels légers (HTTP, messages).', say: '« Le service de notifications est tombé, mais le reste tourne. »' },
  { term: 'API gateway', cat: 'Back-end', also: ['passerelle d’API', 'gateway'], def: 'Porte d’entrée unique devant plusieurs services : elle aiguille les requêtes et centralise authentification, limites de débit et statistiques.' },
  { term: 'OpenAPI', cat: 'Back-end', also: ['Swagger', 'documentation d’API'], def: 'Format standard (YAML ou JSON) pour décrire une API REST : endpoints, paramètres, réponses, erreurs. Swagger UI en fait une page de documentation interactive.' },
  { term: 'GraphQL', cat: 'Back-end', def: 'Langage de requête pour API : une seule adresse, et le client décrit précisément les champs qu’il veut recevoir.' },
  { term: 'Clé d’API', cat: 'Back-end', also: ['API key', 'clé API'], def: 'Code secret qui identifie l’application qui appelle une API (pour les droits, les quotas et la facturation). À ne jamais publier dans du code public.' },
  { term: 'OAuth', cat: 'Back-end', also: ['OAuth 2.0', 'se connecter avec Google'], def: 'Protocole qui permet à une application d’agir au nom d’une personne sans connaître son mot de passe : c’est le mécanisme derrière « Se connecter avec Google ».' },
  { term: 'Rate limiting', cat: 'Back-end', also: ['limite de débit', 'rate limit', 'quota'], def: 'Limitation du nombre de requêtes permises (ex. : 100 par minute). Au-delà, l’API répond 429 Too Many Requests.' },
  { term: 'Versionnage', cat: 'Back-end', also: ['versionnage d’API', 'versioning', 'v1'], def: 'Numéroter une API (<code>/v1</code>, <code>/v2</code>) pour pouvoir la faire évoluer sans casser les applications qui utilisent l’ancienne version.' },
  { term: 'Cache', cat: 'Back-end', also: ['mise en cache', 'CDN'], def: 'Copie gardée d’une réponse pour la resservir plus vite (dans le navigateur, sur un CDN ou sur le serveur). Revers : elle peut être périmée.', say: '« Vide ton cache » / « le cache n’a pas été invalidé ».' },
  { term: 'Pagination', cat: 'Back-end', also: ['paginer', 'infinite scroll', 'défilement infini'], def: 'Découper une longue liste en pages côté serveur (<code>?page=2</code>), pour ne transférer que ce qui est affiché.', say: '« Il faut paginer côté back. »' },
  { term: 'Optimistic UI', cat: 'Back-end', also: ['interface optimiste', 'optimistic update'], def: 'Afficher tout de suite le résultat attendu d’une action, avant la réponse du serveur, et revenir en arrière si elle échoue.' },
  { term: 'Squelette', cat: 'Back-end', also: ['skeleton', 'skeleton screen', 'écran squelette'], def: 'Version grisée de la mise en page affichée pendant le chargement, que le contenu remplit ensuite. Paraît plus rapide qu’un spinner.' },
]);
PB.memo({ title: 'HTTP & API', color: '#8fd0ff', rows: [
  ['GET /chats', 'Lire la liste (sans rien modifier)'],
  ['GET /chats/12', 'Lire un élément par son id'],
  ['POST /chats', 'Créer (données dans le corps, en JSON)'],
  ['PUT / PATCH /chats/12', 'Remplacer entièrement / modifier en partie'],
  ['DELETE /chats/12', 'Supprimer'],
  ['200 · 201 · 204', 'OK · Créé · Succès sans contenu'],
  ['301 · 304', 'Déplacé pour toujours · Pas modifié (cache)'],
  ['400 · 422', 'Requête illisible · Données invalides'],
  ['401 · 403', 'Pas connecté·e · Pas le droit'],
  ['404 · 409 · 429', 'Inexistant · Conflit · Trop de requêtes'],
  ['500 · 503', 'Bug serveur · Indisponible (maintenance)'],
  ['Authorization: Bearer …', 'En-tête qui transporte le jeton'],
  ['0,1 s / 1 s / 10 s', 'Instantané / reste fluide / limite de l’attention'],
] });
})();
