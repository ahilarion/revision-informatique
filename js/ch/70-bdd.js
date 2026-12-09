/* Chapitre 70 : Bases de données — SGBD, relationnel vs NoSQL, ACID, architecture relationnelle (clés, relations,
   normalisation, MCD/MLD), SQL (lecture, regroupements, jointures, écriture) avec un vrai bac à sable (PB.sql),
   exercices SQL notés, connexion à une base (drivers, ORM, injection SQL, règle d'or). */
(function () {
const { esc } = PB;
const $ = (s, r) => r.querySelector(s);
const $$ = (s, r) => [...r.querySelectorAll(s)];

if (!document.getElementById('bd-style')) {
  const st = document.createElement('style'); st.id = 'bd-style';
  st.textContent = `
.bd-box{border:1px solid var(--line-strong);border-radius:14px;background:var(--card);box-shadow:var(--shadow);overflow:hidden}
.bd-sb{display:grid;grid-template-columns:minmax(0,1fr) 250px;gap:0}
@media(max-width:820px){.bd-sb{grid-template-columns:minmax(0,1fr)}}
.bd-main{padding:12px 14px;display:grid;gap:10px;min-width:0;align-content:start}
.bd-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.bd-bar .grow{flex:1 1 auto}
.bd-schema{border-left:1px solid var(--line);background:var(--card2);padding:12px 14px;font-size:14px;min-width:0}
@media(max-width:820px){.bd-schema{border-left:0;border-top:1px solid var(--line)}}
.bd-schema h4{font:600 15px var(--display);margin:0 0 6px}
.bd-schema details{margin-bottom:6px}
.bd-schema summary{cursor:pointer;font-weight:700;min-height:30px;display:flex;align-items:center;gap:6px}
.bd-schema summary::before,.bd-ex details summary::before{content:'';width:0;height:0;border:5px solid transparent;border-left:7px solid currentColor;margin-right:2px;transition:transform .15s}
.bd-schema details[open]>summary::before,.bd-ex details[open]>summary::before{transform:rotate(90deg) translateX(2px)}
.bd-schema summary small{color:var(--soft);font-weight:700}
.bd-schema ul{list-style:none;margin:2px 0 6px;padding:0 0 0 14px;display:grid;gap:2px}
.bd-schema li{font:13px/1.5 var(--mono);overflow-wrap:anywhere}
.bd-schema li i{font-style:normal;color:var(--soft)}
.bd-pk,.bd-fkb{font:700 10.5px var(--text);padding:0 5px;border-radius:6px;margin-left:4px;color:#1d1a1f;white-space:nowrap}
.bd-pk{background:#ffc847}.bd-fkb{background:#8fd0ff}
.bd-out{padding:0 14px 14px;display:grid;gap:8px}
.bd-meta{font-size:13.5px;color:var(--soft);font-weight:700}
.bd-res{max-height:340px;overflow:auto}
.bd-res table{font-size:14px}
.bd-res th{position:sticky;top:0;z-index:1}
.bd-res td{font-family:var(--mono);font-size:13.5px;white-space:nowrap}
.bd-res td.n{text-align:right}
.bd-null{color:var(--soft);font-style:italic;opacity:.8}
.bd-err{background:var(--pink-bg);border-radius:14px;padding:10px 14px;font-weight:700;display:grid;grid-template-columns:52px minmax(0,1fr);gap:10px;align-items:center}
.bd-err svg{width:52px;height:52px}
.bd-err small{display:block;color:var(--soft);font-weight:700}
.bd-warn{background:var(--sun-bg);border-radius:12px;padding:8px 12px;font-size:14.5px;font-weight:700}
.bd-okmsg{background:var(--mint-bg);border-radius:12px;padding:8px 12px;font-weight:700}
.bd-ex .grid{align-items:start}
.bd-ex details summary{cursor:pointer;font-weight:700;font-size:13.5px;color:var(--soft);min-height:32px;display:flex;align-items:center}
.bd-db{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:12px;align-items:start}
@media(max-width:700px){.bd-db{grid-template-columns:minmax(0,1fr)}}
.bd-t{border:1px solid var(--line-strong);border-radius:14px;overflow:hidden;background:var(--card)}
.bd-t>b{display:flex;justify-content:space-between;gap:8px;padding:6px 10px;font:600 16px var(--display);border-bottom:1px solid var(--line-strong);color:#1d1a1f}
.bd-t>b small{font:700 12.5px var(--text);opacity:.8}
.bd-t .sc{overflow:auto;max-height:340px}
@media(min-width:701px){.bd-db>div:first-child .sc{max-height:none}}
.bd-t table{border-collapse:collapse;width:100%;font:13px var(--mono)}
.bd-t th{position:sticky;top:0;background:var(--card2);text-align:left;padding:4px 8px;font:700 12px var(--text);white-space:nowrap;z-index:1}
.bd-t td{padding:2px 8px;border-top:1px solid var(--line);white-space:nowrap}
.bd-t td button{font:inherit;border:2px solid transparent;border-radius:8px;padding:3px 7px;min-height:32px;min-width:36px;cursor:pointer;color:#1d1a1f;font-weight:700}
.bd-t td button.pk{background:#ffe9a8}.bd-t td button.fk{background:#cfe8ff}
.bd-t td button:hover,.bd-t td button.sel{border-color:var(--ink)}
.bd-t tr.hit td{background:var(--sun-bg)}
.bd-t tr.hit2 td{background:var(--sky-bg)}
.bd-info{min-height:48px;padding:10px 14px;border-radius:14px;background:var(--card2);font-weight:700;margin-bottom:12px}
.bd-fig svg{width:100%;height:auto;display:block}
.bd-join{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:12px}
@media(max-width:560px){.bd-join{grid-template-columns:minmax(0,1fr)}}
.bd-mini{border-collapse:collapse;font:13.5px var(--mono);width:100%}
.bd-mini th{font:700 12.5px var(--text);text-align:left;padding:4px 8px;background:var(--card2)}
.bd-mini td{padding:4px 8px;border-top:1px solid var(--line);color:#1d1a1f}
.bd-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:flex-start;align-content:flex-start}
.bd-chip{border:1px solid var(--line-strong);border-radius:99px;padding:2px 10px;font-weight:700;font-size:13.5px;color:#1d1a1f}
.bd-pile{border:1px solid var(--line-strong);border-radius:14px;padding:8px 10px;display:grid;gap:6px;background:var(--card);align-content:start}
.bd-pile b{font:600 15px var(--display)}
.bd-inj{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:14px}
@media(max-width:760px){.bd-inj{grid-template-columns:minmax(0,1fr)}}
.bd-inj label{display:grid;gap:4px;font-weight:700;font-size:14px}
.bd-inj input{font:15px var(--mono);min-height:44px;padding:8px 10px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink)}
.bd-inj input:focus{outline:3px solid var(--sky);border-color:var(--ink)}
.bd-q{background:var(--code-bg);color:var(--code-ink);border-radius:12px;padding:10px 12px;font:14px/1.6 var(--mono);white-space:pre-wrap;overflow-wrap:anywhere}
.bd-q mark{background:#ff8fab;color:#1d1a1f;border-radius:4px;padding:0 2px}
.bd-q .p{background:#8fd0ff;color:#1d1a1f;border-radius:4px;padding:0 3px}
.bd-verdict{border-radius:12px;padding:10px 12px;font-weight:700}
.bd-mld{font:14px/1.9 var(--mono);overflow-x:auto}
.bd-mld u{text-decoration-thickness:2px}
`;
  document.head.appendChild(st);
}

/* ---------- rendu d'un résultat SQL ---------- */
const cell = v => v === null || v === undefined ? '<td><span class="bd-null">NULL</span></td>' : typeof v === 'number' ? `<td class="n">${esc(PB.sql.fmt(v))}</td>` : `<td>${esc(v)}</td>`;
const tableHTML = (r, max = 200) => `<div class="tbl bd-res"><table><thead><tr>${r.columns.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${r.rows.slice(0, max).map(row => `<tr>${row.map(cell).join('')}</tr>`).join('') || `<tr><td colspan="${r.columns.length || 1}" class="bd-null">Aucune ligne.</td></tr>`}</tbody></table></div>`;
const errHTML = e => `<div class="bd-err" role="alert">${PB.cat('oops')}<div>${e.line ? `<small>Ligne ${e.line}, colonne ${e.col}</small>` : ''}${esc(e.message)}</div></div>`;
const warnHTML = ws => (ws || []).map(w => `<div class="bd-warn">${esc(w)}</div>`).join('');
const resultHTML = (r, ms) => {
  if (r.type === 'select') return `${warnHTML(r.warnings)}<div class="bd-meta">${r.rows.length} ligne${r.rows.length > 1 ? 's' : ''}${ms !== undefined ? ` · ${ms < 1 ? '< 1' : Math.round(ms)} ms` : ''}${r.rows.length > 200 ? ' (200 premières affichées)' : ''}</div>${tableHTML(r)}`;
  return `${warnHTML(r.warnings)}<div class="bd-okmsg">✓ ${esc(r.message)}</div>`;
};
const schemaHTML = db => `<h4>Schéma de la base</h4>${db.schema().map(t => `<details ${t.name === 'chats' ? 'open' : ''}><summary>${esc(t.name)} <small>${t.count} ligne${t.count > 1 ? 's' : ''}</small></summary><ul>${t.columns.map(c => `<li>${esc(c.name)} <i>${esc(c.type)}</i>${c.pk ? '<span class="bd-pk">PK</span>' : ''}${c.ref ? `<span class="bd-fkb">→ ${esc(c.ref)}</span>` : ''}</li>`).join('')}</ul><button class="btn small ghost" type="button" data-peek="${esc(t.name)}">Voir le contenu</button></details>`).join('')}`;

/* =====================================================================
   Widget : bac à sable SQL (base partagée sur tout le site)
   ===================================================================== */
PB.widget('sql-sandbox', (el, b) => {
  const examples = b.examples || [];
  el.innerHTML = `<div class="bd-box"><div class="bd-sb">
    <div class="bd-main">
      <div data-ed></div>
      <div class="bd-bar"><button class="btn main" type="button" data-run>▶ Exécuter</button><span class="muted" style="font-size:13.5px"><kbd>Ctrl</kbd> + <kbd>Entrée</kbd></span><span class="grow"></span><button class="btn small ghost" type="button" data-reset>Réinitialiser la base</button></div>
      ${examples.length ? `<div class="chips" role="group" aria-label="Exemples de requêtes">${examples.map((x, i) => `<button class="chip" type="button" data-x="${i}">${esc(x[0])}</button>`).join('')}</div>` : ''}
    </div>
    <aside class="bd-schema" data-schema></aside>
  </div><div class="bd-out" data-out aria-live="polite"><p class="muted" style="margin:0">Écris une requête puis clique sur <b>Exécuter</b>. Tu ne peux rien casser : le bouton « Réinitialiser la base » remet tout comme au départ.</p></div></div>`;
  const out = $('[data-out]', el);
  const drawSchema = () => { $('[data-schema]', el).innerHTML = schemaHTML(PB.sql.shared()); $$('[data-peek]', el).forEach(btn => btn.onclick = () => { ed.value = `SELECT * FROM ${btn.dataset.peek};`; run(); }); };
  const run = () => {
    const t0 = performance.now();
    try {
      const rs = PB.sql.shared().exec(ed.value);
      const ms = performance.now() - t0;
      out.innerHTML = rs.length > 1 ? rs.map((r, i) => `<div class="bd-meta">Requête ${i + 1}</div>${resultHTML(r)}`).join('') : resultHTML(rs[0], ms);
      if (rs.some(r => r.type === 'write')) drawSchema();
    } catch (e) {
      if (!(e instanceof PB.sql.SqlError)) console.error(e);
      out.innerHTML = errHTML(e);
    }
  };
  const ed = PB.editor($('[data-ed]', el), { lang: 'sql', value: b.sql || 'SELECT * FROM chats;', minLines: b.lines || 5, onRun: run, label: 'Éditeur SQL' });
  $('[data-run]', el).onclick = run;
  $('[data-reset]', el).onclick = () => { PB.sql.resetShared(); drawSchema(); PB.toast('Base remise à neuf : 18 chats, 3 refuges, 6 adoptants, 7 adoptions.'); out.innerHTML = '<p class="muted" style="margin:0">Base réinitialisée.</p>'; };
  $$('[data-x]', el).forEach(btn => btn.onclick = () => { ed.value = examples[+btn.dataset.x][1]; run(); });
  drawSchema();
});

/* =====================================================================
   Widget : exercice SQL noté
   options : id, title, task, sql (départ), solution (requête de référence), ordered, names, hint,
             must:[{label, re}], write:true + verify:[{label, sql}], success
   ===================================================================== */
const stripComments = s => String(s).replace(/--[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '');
PB.widget('sql-ex', (el, b, ctx) => {
  const S = PB.state();
  const key = ctx.key;
  const solved = () => !!S.ex[key];
  const saved = (S.code[key] || {}).sql;
  const checks = [{ label: 'La requête s’exécute sans erreur' }];
  if (b.write) (b.verify || []).forEach(v => checks.push({ label: v.label }));
  else {
    checks.push({ label: b.names ? 'Les bonnes colonnes, avec les bons noms' : 'Les bonnes colonnes' });
    checks.push({ label: 'Les bonnes lignes' });
    if (b.ordered) checks.push({ label: 'Dans le bon ordre' });
  }
  (b.must || []).forEach(m => checks.push({ label: m.label }));
  el.innerHTML = `<section class="ex bd-ex ${solved() ? 'solved' : ''}" aria-label="Exercice SQL">
    <div class="exhead">${PB.paw('var(--mint)')}<h3>${PB.rich(b.title || 'Exercice SQL')}</h3><span class="star">${solved() ? 'Réussi ✓' : 'À faire'}</span></div>
    <div class="task prose">${PB.rich(/^\s*</.test(b.task) ? b.task : `<p>${b.task}</p>`)}</div>
    <div class="grid">
      <div class="pane"><div class="lab">SQL <span class="tag">à modifier</span></div><div data-ed></div></div>
      <div class="pane"><div class="lab">Résultat</div><div data-out aria-live="polite"><p class="muted" style="margin:0;font-size:14.5px">Clique sur « Exécuter » pour voir le résultat de ta requête.</p></div>
        <details data-exp><summary>${b.write ? 'Voir l’état attendu de la table' : 'Voir le résultat attendu'}</summary><div data-expv style="margin-top:6px"></div></details></div>
    </div>
    <div class="lab" style="padding:0 18px;font-weight:800;font-size:13.5px;color:var(--soft)">Objectifs</div>
    <ul class="checks">${checks.map(c => `<li>${PB.rich(c.label)}</li>`).join('')}</ul>
    <div class="fb"></div><div class="hb"></div>
    <div class="exbar"><button class="btn main" type="button" data-run>▶ Exécuter</button><span class="muted" style="font-size:13.5px"><kbd>Ctrl</kbd> + <kbd>Entrée</kbd></span><span class="grow"></span>${b.hint ? '<button class="btn small ghost" type="button" data-hint>Un indice</button>' : ''}<button class="btn small ghost" type="button" data-reset>Recommencer</button><button class="btn small ghost" type="button" data-sol>Voir la solution</button></div>
  </section>`;
  const sec = $('section', el), out = $('[data-out]', el), fb = $('.fb', el), lis = $$('.checks li', el);
  const ref = () => { const d = PB.sql.refuge(); const r = d.query(b.solution); return { d, r }; };
  const exp = $('[data-exp]', el);
  exp.addEventListener('toggle', () => {
    if (!exp.open) return;
    const { d, r } = ref();
    $('[data-expv]', el).innerHTML = b.write ? tableHTML(d.query(b.show || b.verify[0].sql)) : tableHTML(r);
  });
  const setChecks = res => lis.forEach((li, i) => { li.classList.toggle('ok', res[i] === true); li.classList.toggle('ko', res[i] === false); });
  const feedback = (type, html) => { fb.innerHTML = html ? `<div class="feedback ${type}" role="status">${PB.cat(type === 'good' ? 'happy' : type === 'bad' ? 'oops' : 'think')}<div>${html}</div></div>` : ''; };
  const persist = () => { S.code[key] = { sql: ed.value }; PB.save(); };
  const run = (btn) => {
    persist();
    const src = ed.value;
    const db = PB.sql.refuge();
    let r, err = null;
    try { r = db.query(src); } catch (e) { err = e; if (!(e instanceof PB.sql.SqlError)) console.error(e); }
    const res = [!err];
    let msg = '';
    if (err) {
      out.innerHTML = errHTML(err);
      for (let i = 1; i < checks.length; i++) res.push(false);
      msg = 'Ta requête provoque une erreur : lis le message en rose, il dit souvent exactement quoi corriger.';
    } else if (b.write) {
      const { d } = ref();
      let first = true;
      for (const v of b.verify) {
        const got = db.query(v.sql), want = d.query(v.sql);
        const c = PB.sql.sameResult(got, want, { ordered: true });
        res.push(c.ok);
        if (!c.ok && first) { msg = `La requête a fonctionné, mais cet objectif n’est pas atteint : « ${v.label} ». Compare avec « Voir l’état attendu ».`; first = false; }
      }
      out.innerHTML = resultHTML(r) + `<div class="bd-meta">La table après ta requête :</div>` + tableHTML(db.query(b.show || b.verify[0].sql));
    } else {
      out.innerHTML = resultHTML(r);
      const c = PB.sql.sameResult(r, ref().r, { ordered: !!b.ordered, names: !!b.names });
      res.push(c.cols, c.rows && c.cols);
      if (b.ordered) res.push(!!(c.ok));
      if (!c.ok) msg = c.msg;
    }
    const clean = stripComments(src);
    (b.must || []).forEach(m => { const ok = m.re.test(clean); res.push(ok); if (!ok && !msg) msg = m.why || 'Il manque quelque chose dans ta requête : relis les objectifs.'; });
    setChecks(res);
    if (res.every(Boolean)) {
      const firstWin = !solved();
      S.ex[key] = 1; PB.save(); sec.classList.add('solved'); $('.star', el).textContent = 'Réussi ✓';
      feedback('good', (b.success ? PB.rich(b.success) + ' ' : '') + (firstWin ? PB.pick(PB.GOOD) : 'Toujours réussi ✓'));
      if (firstWin) PB.celebrate(btn || sec);
      ctx.onSolved && ctx.onSolved();
    } else feedback('bad', esc(msg || PB.pick(PB.BAD)));
  };
  const ed = PB.editor($('[data-ed]', el), { lang: 'sql', value: saved ?? b.sql ?? '', minLines: b.lines || 4, onRun: () => run(), onInput: () => persist(), label: 'Ta requête SQL' });
  $('[data-run]', el).onclick = e => run(e.currentTarget);
  const hint = $('[data-hint]', el);
  if (hint) hint.onclick = () => { $('.hb', el).innerHTML = `<div class="hintbox"><b>Indice :</b> ${PB.rich(b.hint)}</div>`; };
  const confirmBtn = (btn, label, fn) => {
    btn.onclick = () => {
      if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = label; fn(); return; }
      btn.dataset.armed = 1; btn.textContent = 'Sûre ? Clique encore';
      setTimeout(() => { if (btn.dataset.armed) { delete btn.dataset.armed; btn.textContent = label; } }, 3000);
    };
  };
  confirmBtn($('[data-reset]', el), 'Recommencer', () => { ed.value = b.sql || ''; persist(); setChecks([]); feedback(); out.innerHTML = '<p class="muted" style="margin:0;font-size:14.5px">Clique sur « Exécuter » pour voir le résultat de ta requête.</p>'; });
  confirmBtn($('[data-sol]', el), 'Voir la solution', () => { ed.value = b.solution; persist(); feedback('info', 'Voici une solution possible. Lis-la ligne par ligne, puis clique sur « Exécuter ».'); });
});

/* =====================================================================
   Widget : la base « refuge » en tableaux, clés cliquables
   ===================================================================== */
PB.widget('bdd-schema', (el) => {
  const db = PB.sql.refuge();
  const T = { refuges: ['id', 'nom', 'ville'], chats: ['id', 'nom', 'couleur', 'refuge_id'], adoptants: ['id', 'prenom', 'nom'], adoptions: ['id', 'chat_id', 'adoptant_id', 'date_adoption'] };
  const COL = { refuges: '#ffc847', chats: '#ff9a52', adoptants: '#c7a6ff', adoptions: '#3fd8b0' };
  const meta = Object.fromEntries(db.schema().map(t => [t.name, t]));
  const tbl = name => {
    const t = db.tables.get(name), cols = T[name];
    return `<div class="bd-t" data-t="${name}"><b style="background:${COL[name]}">${name}<small>${t.rows.length} lignes</small></b><div class="sc"><table><thead><tr>${cols.map(c => { const m = meta[name].columns.find(x => x.name === c); return `<th>${c}${m.pk ? '<span class="bd-pk">PK</span>' : ''}${m.ref ? '<span class="bd-fkb">FK</span>' : ''}</th>`; }).join('')}</tr></thead><tbody>${t.rows.map(r => `<tr data-id="${r.id}">${cols.map(c => {
      const m = meta[name].columns.find(x => x.name === c), v = r[c];
      if (m.pk) return `<td><button type="button" class="pk" data-pk="${name}" data-v="${v}" aria-label="Clé primaire ${name}.id = ${v}">${v}</button></td>`;
      if (m.ref) return `<td><button type="button" class="fk" data-fk="${name}.${c}" data-v="${v}" aria-label="Clé étrangère ${name}.${c} = ${v}">${v}</button></td>`;
      return `<td>${esc(v)}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table></div></div>`;
  };
  el.innerHTML = `<div class="bd-info" data-info aria-live="polite">Clique sur une <span class="bd-fkb">FK</span> bleue (clé étrangère) pour trouver la ligne qu’elle désigne, ou sur une <span class="bd-pk">PK</span> jaune (clé primaire) pour voir qui l’utilise.</div>
    <div class="bd-db"><div>${tbl('chats')}</div><div style="display:grid;gap:12px">${tbl('refuges')}${tbl('adoptions')}${tbl('adoptants')}</div></div>`;
  const info = $('[data-info]', el);
  const clear = () => { $$('tr.hit,tr.hit2', el).forEach(r => r.classList.remove('hit', 'hit2')); $$('button.sel', el).forEach(x => x.classList.remove('sel')); };
  const reveal = row => { const sc = row.closest('.sc'); sc.scrollTop = row.offsetTop - sc.clientHeight / 2 + row.clientHeight; };
  const label = (name, r) => name === 'chats' ? `${r.nom}` : name === 'refuges' ? `${r.nom} (${r.ville})` : name === 'adoptants' ? `${r.prenom} ${r.nom}` : `adoption n° ${r.id}`;
  $$('button.fk', el).forEach(btn => btn.onclick = () => {
    clear(); btn.classList.add('sel'); btn.closest('tr').classList.add('hit2');
    const [tn, cn] = btn.dataset.fk.split('.'); const ref = meta[tn].columns.find(c => c.name === cn).ref.split('.');
    const v = +btn.dataset.v, target = db.tables.get(ref[0]).rows.find(r => r[ref[1]] === v);
    const row = $(`[data-t="${ref[0]}"] tr[data-id="${v}"]`, el);
    if (row) { row.classList.add('hit'); reveal(row); }
    info.innerHTML = `<code>${tn}.${cn} = ${v}</code> → la ligne <code>${ref[0]}.id = ${v}</code> : <b>${esc(label(ref[0], target))}</b>. La clé étrangère est un « pointeur » vers une autre table.`;
  });
  $$('button.pk', el).forEach(btn => btn.onclick = () => {
    clear(); btn.classList.add('sel'); btn.closest('tr').classList.add('hit');
    const tn = btn.dataset.pk, v = +btn.dataset.v, users = [];
    for (const [name, t] of Object.entries(meta)) for (const c of t.columns) if (c.ref === tn + '.id') {
      db.tables.get(name).rows.filter(r => r[c.name] === v).forEach(r => { const row = $(`[data-t="${name}"] tr[data-id="${r.id}"]`, el); if (row) { row.classList.add('hit2'); reveal(row); } users.push(name); });
    }
    const me = db.tables.get(tn).rows.find(r => r.id === v);
    const counts = [...new Set(users)].map(n => `${users.filter(x => x === n).length} ligne${users.filter(x => x === n).length > 1 ? 's' : ''} de <code>${n}</code>`);
    info.innerHTML = `<code>${tn}.id = ${v}</code> (<b>${esc(label(tn, me))}</b>) ${counts.length ? `est utilisé par ${counts.join(' et ')}. Impossible de supprimer cette ligne sans s’occuper d’elles d’abord : c’est l’intégrité référentielle.` : 'n’est référencé par aucune autre ligne.'}`;
  });
});

/* =====================================================================
   Widget : injection SQL (concaténation vs requête préparée)
   ===================================================================== */
PB.widget('bdd-injection', (el) => {
  const users = () => new PB.sql.Database({ tables: [{ name: 'utilisateurs', columns: [{ name: 'id', type: 'INTEGER', pk: true }, { name: 'login', type: 'VARCHAR(40)' }, { name: 'mot_de_passe', type: 'VARCHAR(60)' }, { name: 'role', type: 'VARCHAR(20)' }], rows: [[1, 'admin', 'Chat-Pitre-2026!', 'administrateur'], [2, 'ines', 'Croquette#42', 'bénévole']] }] });
  let mode = 'concat';
  el.innerHTML = `<div class="bd-injbox" style="border:1px solid var(--line-strong);border-radius:20px;background:var(--card);box-shadow:var(--shadow);padding:14px 16px;display:grid;gap:12px">
    <div class="chips" role="group" aria-label="Façon d’écrire la requête"><button class="chip" type="button" data-m="concat" aria-pressed="true">Code vulnérable (concaténation)</button><button class="chip" type="button" data-m="prep" aria-pressed="false">Requête préparée</button></div>
    <div class="bd-inj">
      <form data-f style="display:grid;gap:10px;align-content:start">
        <b style="font:600 18px var(--display)">Espace bénévoles</b>
        <label>Identifiant<input data-l autocomplete="off" spellcheck="false" value="ines"></label>
        <label>Mot de passe<input data-p autocomplete="off" spellcheck="false" value="Croquette#42"></label>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn main" type="submit">Se connecter</button><button class="btn small" type="button" data-trap>Essayer le piège</button></div>
      </form>
      <div style="display:grid;gap:8px;align-content:start;min-width:0">
        <div class="bd-meta" data-how></div>
        <div class="bd-q" data-q></div>
        <div class="bd-verdict" data-v aria-live="polite"></div>
      </div>
    </div></div>`;
  const L = $('[data-l]', el), P = $('[data-p]', el);
  const sqlStr = s => String(s).replace(/'/g, "''");
  const draw = (exec) => {
    const l = L.value, p = P.value;
    let html, verdict = '', bg = 'var(--card2)';
    if (mode === 'concat') {
      $('[data-how]', el).innerHTML = 'Le code colle le texte tapé directement dans la requête : <code>"… WHERE login = \'" + login + "\' …"</code>';
      html = `SELECT * FROM utilisateurs\nWHERE login = '<mark>${esc(l)}</mark>'\n  AND mot_de_passe = '<mark>${esc(p)}</mark>';`;
      if (exec) {
        const sql = `SELECT * FROM utilisateurs WHERE login = '${l}' AND mot_de_passe = '${p}';`;
        try {
          const r = users().query(sql);
          if (r.rows.length) { const role = r.rows[0][3]; verdict = `Connectée en tant que <b>${esc(r.rows[0][1])}</b> (${esc(role)}).` + (l === r.rows[0][1] && p === r.rows[0][2] ? '' : ' <br>Sans connaître le mot de passe ! Le texte tapé a <b>changé le sens</b> de la requête.'); bg = l === r.rows[0][1] && p === r.rows[0][2] ? 'var(--mint-bg)' : 'var(--pink-bg)'; }
          else { verdict = 'Identifiant ou mot de passe incorrect.'; }
        } catch (e) { verdict = 'La base renvoie une erreur de syntaxe : le texte tapé a cassé la requête. (Un pirate s’en sert pour deviner la structure de la base.)'; bg = 'var(--sun-bg)'; }
      }
    } else {
      $('[data-how]', el).innerHTML = 'La requête et les valeurs partent <b>séparément</b> : les valeurs ne seront jamais lues comme du SQL.';
      html = `SELECT * FROM utilisateurs\nWHERE login = <span class="p">?</span>\n  AND mot_de_passe = <span class="p">?</span>;\n\n-- valeurs envoyées à part :\n[ <span class="p">${esc(JSON.stringify(l))}</span>, <span class="p">${esc(JSON.stringify(p))}</span> ]`;
      if (exec) {
        const r = users().query('SELECT * FROM utilisateurs WHERE login = ? AND mot_de_passe = ?', [l, p]);
        if (r.rows.length) { verdict = `Connectée en tant que <b>${esc(r.rows[0][1])}</b> (${esc(r.rows[0][3])}).`; bg = 'var(--mint-bg)'; }
        else verdict = 'Identifiant ou mot de passe incorrect. Le piège est traité comme un simple texte : il n’existe aucun utilisateur qui s’appelle comme ça.';
      }
    }
    $('[data-q]', el).innerHTML = html;
    const v = $('[data-v]', el); v.innerHTML = verdict || '<span class="muted">Clique sur « Se connecter ».</span>'; v.style.background = bg;
  };
  $('[data-f]', el).onsubmit = e => { e.preventDefault(); draw(true); };
  [L, P].forEach(i => i.oninput = () => draw(false));
  $('[data-trap]', el).onclick = () => { L.value = "admin' --"; P.value = 'nimporte quoi'; draw(true); };
  $$('[data-m]', el).forEach(btn => btn.onclick = () => { mode = btn.dataset.m; $$('[data-m]', el).forEach(x => x.setAttribute('aria-pressed', x === btn)); draw(true); });
  draw(false);
  void sqlStr;
});

/* =====================================================================
   Illustrations
   ===================================================================== */
// MCD (Merise) : responsive, horizontal ou vertical
function mcdSVG(narrow) {
  const E = (name, attrs) => ({ k: 'E', name, attrs });
  const A = (name, attrs = []) => ({ k: 'A', name, attrs });
  const items = [E('REFUGE', ['id_refuge', 'nom', 'ville', 'capacite']), A('ACCUEILLIR'), E('CHAT', ['id_chat', 'nom', 'couleur', 'age', 'sexe', 'date_arrivee']), A('ADOPTER', ['date_adoption']), E('ADOPTANT', ['id_adoptant', 'prenom', 'nom', 'ville', 'email'])];
  const cards = [['0,n', '1,1'], ['0,1', '0,n']]; // [côté entité gauche/haut, côté entité droite/bas] pour chaque association
  const ink = '#1d1a1f', F = 'font-family="Figtree,system-ui,sans-serif" fill="#1d1a1f"';
  let out = '';
  const eh = it => 36 + it.attrs.length * 21 + 8;
  const ent = (x, y, w, it) => {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${eh(it)}" rx="10" fill="#fff" stroke="${ink}" stroke-width="2"/><path d="M${x} ${y + 32} H${x + w}" stroke="${ink}" stroke-width="2"/><rect x="${x + 1.5}" y="${y + 1.5}" width="${w - 3}" height="29" rx="9" fill="#ffd6c2"/><text x="${x + w / 2}" y="${y + 21}" text-anchor="middle" font-size="16" font-weight="700" ${F}>${it.name}</text>`;
    it.attrs.forEach((a, i) => { s += `<text x="${x + 12}" y="${y + 52 + i * 21}" font-size="14" ${F} ${i === 0 ? 'text-decoration="underline" font-weight="700"' : ''}>${a}</text>`; });
    return s;
  };
  const asc = (cx, cy, it) => {
    const w = 118, h = it.attrs.length ? 64 : 42;
    return `<rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="#c9f2e3" stroke="${ink}" stroke-width="2"/><text x="${cx}" y="${cy + (it.attrs.length ? -6 : 5)}" text-anchor="middle" font-size="14" font-weight="700" ${F}>${it.name}</text>${it.attrs.map(a => `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="12.5" ${F}>${a}</text>`).join('')}`;
  };
  const card = (x, y, t, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="15" font-weight="700" font-family="Figtree,system-ui,sans-serif" fill="currentColor">${t}</text>`;
  if (!narrow) {
    const ew = 150, aw = 118, gap = 34, ly = 60;
    let x = 10; const pos = [];
    items.forEach(it => { pos.push(x); x += (it.k === 'E' ? ew : aw) + gap; });
    const W = x - gap + 10, H = Math.max(...items.filter(i => i.k === 'E').map(eh)) + 24;
    items.forEach((it, i) => {
      if (it.k === 'A') {
        const cx = pos[i] + aw / 2, ci = (i - 1) / 2;
        out += `<path d="M${pos[i - 1] + ew} ${ly} H${pos[i + 1]}" stroke="currentColor" stroke-width="2.5"/>`;
        out += card(pos[i - 1] + ew + 17, ly - 8, cards[ci][0]) + card(pos[i + 1] - 17, ly - 8, cards[ci][1]);
        out += asc(cx, ly, it);
      }
    });
    items.forEach((it, i) => { if (it.k === 'E') out += ent(pos[i], 12, ew, it); });
    return `<svg viewBox="0 0 ${W} ${H}" style="color:var(--ink)" role="img" aria-label="MCD du refuge : un refuge accueille 0 à n chats, un chat est accueilli par 1 et 1 seul refuge ; un adoptant adopte 0 à n chats, un chat est adopté 0 ou 1 fois">${out}</svg>`;
  }
  const W = 330, ew = 210, gap = 30; let y = 10; const pos = [];
  items.forEach(it => { pos.push(y); y += (it.k === 'E' ? eh(it) : (it.attrs.length ? 64 : 42)) + gap; });
  const H = y - gap + 10, cx = W / 2;
  items.forEach((it, i) => {
    if (it.k === 'A') {
      const ci = (i - 1) / 2, top = pos[i - 1] + eh(items[i - 1]), bottom = pos[i + 1], h = it.attrs.length ? 64 : 42, cy = pos[i] + h / 2;
      out += `<path d="M${cx} ${top} V${bottom}" stroke="currentColor" stroke-width="2.5"/>`;
      out += card(cx + 12, top + 18, cards[ci][0], 'start') + card(cx + 12, bottom - 7, cards[ci][1], 'start');
      out += asc(cx, cy, it);
    }
  });
  items.forEach((it, i) => { if (it.k === 'E') out += ent(cx - ew / 2, pos[i], ew, it); });
  return `<svg viewBox="0 0 ${W} ${H}" style="color:var(--ink)" role="img" aria-label="MCD du refuge (vertical) : un refuge accueille 0 à n chats, un chat est accueilli par 1 et 1 seul refuge ; un adoptant adopte 0 à n chats, un chat est adopté 0 ou 1 fois">${out}</svg>`;
}
const RULE_SVG = `<svg viewBox="0 0 680 230" style="color:var(--ink)" role="img" aria-label="Le navigateur ne parle jamais directement à la base de données : il passe par l’API du serveur">
  <g font-family="Figtree,system-ui,sans-serif" fill="#1d1a1f" font-weight="700">
  <rect x="10" y="70" width="170" height="90" rx="16" fill="#ffd6c2" stroke="#1d1a1f" stroke-width="2.5"/><text x="95" y="122" text-anchor="middle" font-size="20">Navigateur</text>
  <rect x="255" y="130" width="170" height="90" rx="16" fill="#ffe9a8" stroke="#1d1a1f" stroke-width="2.5"/><text x="340" y="170" text-anchor="middle" font-size="20">API</text><text x="340" y="196" text-anchor="middle" font-size="14" font-weight="700">vérifie tout</text>
  <path d="M530 62 v96 a65 16 0 0 0 130 0 v-96" fill="#c9f2e3" stroke="#1d1a1f" stroke-width="2.5"/><ellipse cx="595" cy="62" rx="65" ry="16" fill="#c9f2e3" stroke="#1d1a1f" stroke-width="2.5"/><text x="595" y="130" text-anchor="middle" font-size="20">Base</text>
  <path d="M185 90 C300 20 420 20 520 70" fill="none" stroke="#e0567f" stroke-width="5" stroke-dasharray="10 8"/>
  <g transform="translate(352 38)"><circle r="20" fill="#ff8fab" stroke="#1d1a1f" stroke-width="2"/><path d="M-8 -8 L8 8 M8 -8 L-8 8" stroke="#1d1a1f" stroke-width="3" stroke-linecap="round"/></g>
  <text x="352" y="14" text-anchor="middle" font-size="15" fill="currentColor">jamais en direct</text>
  <path d="M185 140 L246 166" stroke="#0f9f7c" stroke-width="5"/><path d="M236 154 l12 13 l-17 5" fill="none" stroke="#0f9f7c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M430 166 L520 140" stroke="#0f9f7c" stroke-width="5"/><path d="M506 134 l16 5 l-11 13" fill="none" stroke="#0f9f7c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  </g></svg>`;
const RULE_SVG_N = `<svg viewBox="0 0 340 400" style="color:var(--ink)" role="img" aria-label="Le navigateur ne parle jamais directement à la base de données : il passe par l’API du serveur">
  <g font-family="Figtree,system-ui,sans-serif" fill="#1d1a1f" font-weight="700">
  <rect x="10" y="10" width="160" height="70" rx="16" fill="#ffd6c2" stroke="#1d1a1f" stroke-width="2.5"/><text x="90" y="52" text-anchor="middle" font-size="19">Navigateur</text>
  <rect x="190" y="160" width="140" height="80" rx="16" fill="#ffe9a8" stroke="#1d1a1f" stroke-width="2.5"/><text x="260" y="196" text-anchor="middle" font-size="20">API</text><text x="260" y="220" text-anchor="middle" font-size="14" font-weight="700">vérifie tout</text>
  <path d="M20 312 v58 a65 16 0 0 0 130 0 v-58" fill="#c9f2e3" stroke="#1d1a1f" stroke-width="2.5"/><ellipse cx="85" cy="312" rx="65" ry="16" fill="#c9f2e3" stroke="#1d1a1f" stroke-width="2.5"/><text x="85" y="358" text-anchor="middle" font-size="19">Base</text>
  <path d="M40 84 V294" fill="none" stroke="#e0567f" stroke-width="5" stroke-dasharray="10 8"/>
  <g transform="translate(40 190)"><circle r="20" fill="#ff8fab" stroke="#1d1a1f" stroke-width="2"/><path d="M-8 -8 L8 8 M8 -8 L-8 8" stroke="#1d1a1f" stroke-width="3" stroke-linecap="round"/></g>
  <text x="68" y="184" font-size="15" fill="currentColor">jamais</text><text x="68" y="203" font-size="15" fill="currentColor">en direct</text>
  <path d="M170 50 C240 50 260 90 260 150" fill="none" stroke="#0f9f7c" stroke-width="5"/><path d="M250 138 l10 14 l10 -14" fill="none" stroke="#0f9f7c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M260 244 C260 300 220 330 158 340" fill="none" stroke="#0f9f7c" stroke-width="5"/><path d="M172 328 l-14 12 l16 8" fill="none" stroke="#0f9f7c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
  </g></svg>`;
// pastilles par couleur ; écaille (Yuna) : blanc avec une tache brune et une tache rousse, siamois (Ulysse) : crème aux extrémités foncées, tigré (Grisette) : gris rayé
const COLORS = { roux: '#ff9a52', noir: '#4a3d55', gris: '#b9b3c4', blanc: '#ffffff', 'crème': '#ffd8a8', tricolore: '#f5c27a', 'noir et blanc': '#d9d4de',
  'écaille': 'linear-gradient(90deg,#b5895f 0 9px,#fffaf3 9px calc(100% - 9px),#f2a35e calc(100% - 9px))',
  siamois: 'linear-gradient(90deg,#3d2b2f 0 9px,#f1e2cf 9px calc(100% - 9px),#3d2b2f calc(100% - 9px))',
  'tigré': 'repeating-linear-gradient(115deg,#b9b3c4 0 9px,#a19aae 9px 13px)' };
const darkFur = c => ['noir'].includes(c);

PB.chapter({
  id: 'bdd', order: 70, glyph: 'SQL', color: '#b8e986',
  title: 'Bases de données',
  subtitle: 'Où dorment les données, comment on les range, et comment on leur parle en SQL.',
  intro: 'Les chats du refuge, les adoptants, les demandes d’adoption : tout ça vit dans une [[base de données]]. On va voir comment elle est organisée, apprendre à l’interroger en [[SQL]] dans un vrai bac à sable, et comprendre comment une application s’y connecte sans danger.',
  lessons: [
    /* ---------------- 1 ---------------- */
    {
      id: 'bdd-intro', title: 'Pourquoi une base de données ?', minutes: 11,
      summary: 'Fichiers ou base, rôle d’un SGBD, relationnel ou NoSQL, et ACID sans douleur.',
      blocks: [
        { t: 'p', html: 'Le refuge a commencé avec un tableur partagé. Ça marchait… jusqu’au jour où deux bénévoles ont modifié la ligne de Yuna en même temps, où quelqu’un a tapé « Yunna », où la ville de Lyon a été écrite de trois façons, et où le fichier a été effacé par erreur, sans sauvegarde.' },
        { t: 'cards', items: [
          { title: 'Tableur ou fichiers', color: '#ff8fab', html: '<ul><li>Rien n’empêche les fautes et les doublons.</li><li>Deux personnes en même temps = conflits.</li><li>Pas de droits fins (tout ou rien).</li><li>Lent dès quelques centaines de milliers de lignes.</li><li>Liens entre feuilles fragiles.</li></ul>' },
          { title: 'Base de données', color: '#3fd8b0', html: '<ul><li>Des règles : types, champs obligatoires, valeurs uniques.</li><li>Des milliers d’accès simultanés sans se marcher dessus.</li><li>Des droits par utilisateur.</li><li>Des millions de lignes, retrouvées en millisecondes.</li><li>Des liens vérifiés entre les tables.</li></ul>' },
        ] },
        { t: 'h', text: 'Le SGBD, gardien des données' },
        { t: 'p', html: 'Le logiciel qui gère la base s’appelle un <b>[[SGBD]]</b> : Système de Gestion de Base de Données (en anglais DBMS). Ton application ne touche jamais les fichiers de données : elle envoie des demandes au SGBD, qui s’occupe de tout.' },
        { t: 'steps', items: [
          { title: 'Stocker', html: 'Écrire les données sur disque, de façon organisée et compacte.' },
          { title: 'Interroger', html: 'Retrouver vite ce qu’on cherche grâce à un langage de requête (SQL) et à des <b>[[index]]</b>.' },
          { title: 'Garantir l’intégrité', html: 'Refuser ce qui viole les règles : un âge en texte, un refuge qui n’existe pas, un e-mail en double.' },
          { title: 'Gérer la concurrence', html: 'Laisser des milliers de personnes lire et écrire en même temps sans corrompre les données.' },
          { title: 'Sécuriser', html: 'Des comptes, des mots de passe, des droits (lecture seule, écriture sur certaines tables…).' },
          { title: 'Sauvegarder et restaurer', html: 'Sauvegardes, réplication sur d’autres serveurs, retour à un état antérieur après un incident.' },
        ] },
        { t: 'table', head: ['SGBD', 'Type', 'On le croise…'], rows: [
          ['<b>MySQL</b> / <b>MariaDB</b>', 'Relationnel', 'Partout sur le web, avec PHP et WordPress. MariaDB est un « fork » (une copie devenue indépendante) de MySQL, lancé par l’un de ses créateurs.'],
          ['<b>PostgreSQL</b>', 'Relationnel', 'Open source très complet, chouchou des nouveaux projets.'],
          ['<b>SQLite</b>', 'Relationnel', 'Une base dans un simple fichier, sans serveur : dans les téléphones, les navigateurs, les applis.'],
          ['<b>Oracle Database</b>, <b>SQL Server</b>', 'Relationnel', 'Grandes entreprises, banques, administrations.'],
          ['<b>MongoDB</b>', 'NoSQL document', 'Données rangées en documents de type JSON.'],
          ['<b>Redis</b>', 'NoSQL clé-valeur', 'En mémoire, ultra rapide : cache, sessions, compteurs.'],
          ['<b>Firebase</b> (Firestore)', 'NoSQL document', 'Base hébergée par Google, appelée directement depuis les applis.'],
        ] },
        { t: 'h', text: 'Relationnel ou NoSQL ?' },
        { t: 'p', html: 'Une base <b>relationnelle</b> range les données dans des <b>tables</b> aux colonnes fixes, reliées entre elles, et on l’interroge en SQL. Les bases <b>[[NoSQL]]</b> (« Not only SQL ») choisissent d’autres formes, plus souples. Voici Yuna dans trois mondes :' },
        { t: 'tabs', items: [
          { label: 'Relationnel (tables)', lang: 'text', code: 'chats\n id | nom  | couleur | age | refuge_id\n----+------+---------+-----+----------\n  1 | Yuna | écaille |   3 |         1\n\nrefuges\n id | nom            | ville\n----+----------------+------\n  1 | Les Moustaches | Lyon', note: 'Chaque information à un seul endroit ; le lien passe par <code>refuge_id</code>.' },
          { label: 'Document (MongoDB)', lang: 'json', code: '{\n  "_id": "65f1c…",\n  "nom": "Yuna",\n  "couleur": "écaille",\n  "age": 3,\n  "refuge": { "nom": "Les Moustaches", "ville": "Lyon" },\n  "vaccins": ["typhus", "coryza"]\n}', note: 'Tout le dossier d’un chat dans un seul document, même les listes. Pratique à lire d’un coup, mais le refuge est recopié dans chaque chat.' },
          { label: 'Clé-valeur (Redis)', lang: 'text', code: 'SET session:8f3a "utilisateur=1;expire=18h00"\nGET session:8f3a\nINCR vues:chat:1', note: 'Une clé, une valeur, rien d’autre : imbattable pour le cache et les sessions.' },
        ] },
        { t: 'tip', html: 'Pas de guerre de religion : beaucoup d’applications utilisent <b>les deux</b>. Par exemple PostgreSQL pour les adoptions (données liées et précieuses) et Redis pour les sessions et le cache.' },
        { t: 'h', text: 'ACID : la promesse d’une base sérieuse' },
        { t: 'p', html: 'Adopter Yuna, c’est deux opérations : créer l’adoption <i>et</i> marquer Yuna comme adoptée. On les regroupe dans une <b>[[transaction]]</b>. Les bases relationnelles garantissent que les transactions sont <b>[[ACID]]</b> :' },
        { t: 'table', head: ['Lettre', 'Promesse', 'Au refuge'], rows: [
          ['<b>A</b>tomicité', 'Tout ou rien.', 'Si le serveur plante entre les deux étapes, rien n’est enregistré : jamais d’adoption sans chat marqué adopté.'],
          ['<b>C</b>ohérence', 'Les règles sont toujours respectées.', 'Impossible d’enregistrer une adoption pour un chat qui n’existe pas.'],
          ['<b>I</b>solation', 'Les transactions simultanées ne se mélangent pas.', 'Deux familles cliquent sur « Adopter » en même temps : une seule gagne.'],
          ['<b>D</b>urabilité', 'Ce qui est validé survit aux pannes.', 'Une fois « Adoption confirmée » affiché, même une coupure de courant ne l’efface pas.'],
        ] },
        { t: 'code', lang: 'sql', title: 'Une transaction', code: 'BEGIN;\nINSERT INTO adoptions (chat_id, adoptant_id, date_adoption)\nVALUES (1, 3, \'2026-12-09\');\nUPDATE chats SET adopte = 1 WHERE id = 1;\nCOMMIT;  -- tout est validé d’un coup (ROLLBACK annulerait tout)' },
        { t: 'dev', html: '<ul><li>« C’est <b>en base</b> » = c’est enregistré dans la base de données.</li><li>« On est sur du <b>Postgres</b> » = le SGBD est PostgreSQL.</li><li>« Il faut le faire dans une <b>transaction</b> » = ces opérations doivent réussir ou échouer ensemble.</li><li>« La <b>BDD</b> », « la DB », « le SGBD », « le moteur » : souvent utilisés comme synonymes à l’oral.</li></ul>' },
        { t: 'ux', html: 'Le modèle de données dessine en creux ton interface : un champ obligatoire en base est un champ obligatoire dans le formulaire, une liste de refuges en base devient un menu déroulant. Regarder le schéma de la base avec un dev, c’est comprendre ce que l’écran peut (et ne peut pas) afficher.' },
        { t: 'quiz', q: 'Le refuge veut garder les sessions des utilisatrices connectées, à lire et écrire très souvent et très vite. Quel type de base convient le mieux ?', choices: ['Une base clé-valeur comme Redis', 'Un tableur partagé', 'Une base relationnelle avec 12 tables liées'], answer: 0, explain: 'Une session, c’est une clé (son numéro) et une valeur : le cas idéal pour Redis.' },
        { t: 'quiz', q: 'Pendant une adoption, le serveur plante après avoir créé l’adoption mais avant de marquer le chat comme adopté. Quelle propriété d’ACID garantit qu’aucune de ces deux étapes ne reste à moitié faite ?', choices: ['Atomicité', 'Cohérence', 'Isolation', 'Durabilité'], answer: 0, explain: 'Atomicité : la transaction est indivisible, tout ou rien.' },
        { t: 'fill', q: 'Que veut dire le sigle SGBD ?', answer: ['système de gestion de base de données', 'système de gestion de bases de données', 'systeme de gestion de base de donnees', 'systeme de gestion de bases de donnees'], mono: false, placeholder: 'Système de…', explain: 'En anglais : DBMS, DataBase Management System.' },
      ],
    },
    /* ---------------- 2 ---------------- */
    {
      id: 'bdd-relationnel', title: 'L’architecture relationnelle', minutes: 15,
      summary: 'Tables, clés primaires et étrangères, relations, normalisation, MCD et MLD.',
      blocks: [
        { t: 'p', html: 'Une base relationnelle, c’est un ensemble de <b>[[table|tables]]</b>. Chaque table décrit une sorte de chose (les chats, les refuges…). Chaque <b>ligne</b> (ou enregistrement) est une chose précise, chaque <b>colonne</b> (ou champ) une caractéristique, avec un <b>type</b> imposé. Voici la base du refuge. Clique sur les numéros colorés :' },
        { t: 'widget', name: 'bdd-schema' },
        { t: 'h', text: 'Des colonnes typées' },
        { t: 'table', head: ['Type', 'Contient', 'Exemple'], rows: [
          ['<code>INTEGER</code>', 'Nombre entier', '<code>age</code> = 3'],
          ['<code>VARCHAR(40)</code>', 'Texte de 40 caractères maximum', '<code>nom</code> = \'Yuna\''],
          ['<code>TEXT</code>', 'Texte long', 'une description'],
          ['<code>DATE</code>', 'Date au format AAAA-MM-JJ', '\'2026-03-14\''],
          ['<code>BOOLEAN</code>', 'Vrai / faux (souvent stocké 1 / 0)', '<code>adopte</code> = 0'],
          ['<code>DECIMAL(10,2)</code>', 'Nombre décimal exact', 'un don de 25,50 €'],
        ] },
        { t: 'h', text: 'La clé primaire : la carte d’identité' },
        { t: 'p', html: 'Chaque ligne a une <b>[[clé primaire]]</b> (<i>primary key</i>, PK) : une valeur <b>unique</b>, <b>jamais vide</b> et qui <b>ne change pas</b>. Le plus souvent, c’est une colonne <code>id</code> numérotée automatiquement. Pourquoi pas le nom ? Parce qu’il y aura forcément deux « Plume » un jour, et qu’un chat peut être renommé.' },
        { t: 'h', text: 'La clé étrangère : le lien entre tables' },
        { t: 'p', html: 'Dans <code>chats</code>, la colonne <code>refuge_id</code> contient l’id d’un refuge : c’est une <b>[[clé étrangère]]</b> (<i>foreign key</i>, FK). Elle pointe vers la clé primaire d’une autre table. Le SGBD la surveille : impossible d’écrire <code>refuge_id = 9</code> si le refuge 9 n’existe pas, et impossible de supprimer un refuge qui accueille encore des chats (sauf si on a prévu une suppression « en cascade »).' },
        { t: 'h', text: 'Trois sortes de relations' },
        { t: 'cards', items: [
          { title: '1 – 1', color: '#ffc847', html: 'Un chat a <b>une</b> fiche d’identification (puce), une puce appartient à <b>un</b> chat. Souvent, on met simplement les colonnes dans la même table.' },
          { title: '1 – n', color: '#6ec6ff', html: 'Un refuge accueille <b>plusieurs</b> chats, un chat est dans <b>un seul</b> refuge. La clé étrangère va du côté « plusieurs » : <code>chats.refuge_id</code>.' },
          { title: 'n – n', color: '#3fd8b0', html: 'Un chat reçoit <b>plusieurs</b> vaccins, un vaccin est fait à <b>plusieurs</b> chats. Il faut une <b>[[table de liaison]]</b> : <code>vaccinations(chat_id, vaccin_id, date)</code>.' },
        ] },
        { t: 'h', text: 'La normalisation, en bref' },
        { t: 'p', html: 'Normaliser, c’est ranger pour que <b>chaque information n’existe qu’à un seul endroit</b>. Regarde cette table mal conçue :' },
        { t: 'table', head: ['nom', 'couleurs', 'refuge', 'ville_refuge'], rows: [
          ['Yuna', 'blanc, brun, roux', 'Les Moustaches', 'Lyon'],
          ['Plume', 'blanc', 'Les Moustaches', 'lyon'],
          ['Tofu', 'blanc', 'Les Moustache', 'Lyon '],
        ], caption: 'Trois couleurs dans une case, la ville recopiée (avec des fautes), le nom du refuge mal orthographié : impossible de compter proprement les chats de Lyon.' },
        { t: 'p', html: 'Les règles de base (les « formes normales ») :<ul><li><b>Une seule valeur par case</b> : pas de liste « blanc, brun, roux » (sinon, une table à part).</li><li><b>Pas de répétition</b> : la ville d’un refuge est dans la table <code>refuges</code>, une seule fois ; les chats n’ont qu’un <code>refuge_id</code>.</li><li>Chaque colonne décrit <b>la clé, toute la clé, et rien que la clé</b> de sa table.</li></ul>' },
        { t: 'h', text: 'MCD, MLD : le vocabulaire des cours' },
        { t: 'p', html: 'En France, on conçoit souvent une base avec la méthode <b>Merise</b>, en trois étapes. Le <b>[[MCD]]</b> (modèle conceptuel de données) dessine les <b>[[entité|entités]]</b> (les « choses » : CHAT, REFUGE…), les <b>[[association|associations]]</b> entre elles (ACCUEILLIR, ADOPTER) et les <b>[[cardinalité|cardinalités]]</b>.' },
        { t: 'html', html: '<div class="card bd-fig" data-mcd></div>', init: el => { const box = el.querySelector('[data-mcd]'); let last = null; const draw = () => { const n = box.clientWidth < 600; if (n !== last) { last = n; box.innerHTML = mcdSVG(n); } }; new ResizeObserver(draw).observe(box); draw(); } },
        { t: 'p', html: 'Les cardinalités se lisent depuis l’entité : « <b>un refuge</b> accueille <b>0 à n</b> chats » (0,n) et « <b>un chat</b> est accueilli par <b>1 et 1 seul</b> refuge » (1,1). De même, un adoptant adopte 0 à n chats, et un chat est adopté 0 ou 1 fois (0,1). Le premier chiffre est le minimum, le second le maximum.' },
        { t: 'p', html: 'Le <b>[[MLD]]</b> (modèle logique de données) traduit ce dessin en tables. Clé primaire soulignée, clé étrangère précédée de # :' },
        { t: 'html', html: '<div class="card bd-mld">refuges (<u>id</u>, nom, ville, capacite)<br>chats (<u>id</u>, nom, couleur, age, sexe, date_arrivee, adopte, #refuge_id)<br>adoptants (<u>id</u>, prenom, nom, ville, email)<br>adoptions (<u>id</u>, #chat_id, #adoptant_id, date_adoption)</div>' },
        { t: 'tip', html: 'Avec une cardinalité (0,1), Merise placerait <code>adoptant_id</code> et <code>date_adoption</code> directement dans <code>chats</code>, vides tant que le chat n’est pas adopté. On a préféré une table <code>adoptions</code> : pas de colonnes vides, et on pourra y ajouter un statut ou un contrat. Les deux choix se défendent. Enfin, le <b>MPD</b> (modèle physique) est le code SQL réel pour un SGBD précis (<code>CREATE TABLE</code>…). Hors de France, on parle plutôt de <b>diagramme entité-relation</b> (ERD). Outils : Looping (gratuit, très utilisé en cours), dbdiagram.io, MySQL Workbench, draw.io.' },
        { t: 'dev', html: '<ul><li>« <b>On a une contrainte de clé étrangère</b> » = la base refuse l’opération parce qu’elle casserait un lien (supprimer un refuge qui a des chats, créer une adoption pour un chat inexistant).</li><li>« C’est une relation <b>n-n</b>, il faut une <b>table de liaison</b> » (on dit aussi table pivot, ou table d’association).</li><li>« Ce champ est <b>nullable</b> ? » = peut-il rester vide ?</li><li>« Il manque un <b>index</b> sur cette colonne » = la recherche sur cette colonne est lente.</li></ul>' },
        { t: 'ux', html: 'Un formulaire reflète souvent une table : un menu « Refuge » est une clé étrangère, un champ obligatoire est une colonne NOT NULL. Et quand tu conçois un bouton « Supprimer », demande ce qui arrive aux données liées : on bloque, on supprime en cascade, ou on archive (« suppression douce ») ?' },
        { t: 'quiz', q: 'Dans la table <code>chats</code>, quelle colonne est la clé primaire ?', choices: ['<code>nom</code>', '<code>id</code>', '<code>refuge_id</code>', '<code>couleur</code>'], answer: 1, explain: '<code>id</code> est unique, jamais vide et stable. <code>refuge_id</code> est une clé étrangère.' },
        { t: 'quiz', q: 'Des adoptants peuvent mettre plusieurs chats en favoris, et un chat peut être le favori de plusieurs adoptants. Que faut-il ?', choices: ['Une colonne <code>favoris</code> avec « 1, 4, 9 » dans <code>adoptants</code>', 'Une table de liaison <code>favoris(adoptant_id, chat_id)</code>', 'Une colonne <code>adoptant_id</code> dans <code>chats</code>'], answer: 1, explain: 'Relation n-n : table de liaison avec deux clés étrangères. Une liste dans une case viole la première règle de normalisation.' },
        { t: 'fill', q: 'Cardinalité Merise : un chat est accueilli par un et un seul refuge. Comment l’écrit-on ?', answer: ['1,1', '(1,1)', '1, 1', '1-1'], placeholder: 'min,max', explain: 'Minimum 1, maximum 1 : (1,1).' },
      ],
    },
    /* ---------------- 3 ---------------- */
    {
      id: 'bdd-select', title: 'SQL : lire des données', minutes: 15,
      summary: 'SELECT, FROM, WHERE, ORDER BY, LIMIT, dans un vrai bac à sable.',
      blocks: [
        { t: 'p', html: '<b>[[SQL]]</b> (Structured Query Language), c’est la langue des bases relationnelles, inventée chez IBM dans les années 1970 et normalisée depuis. C’est un langage <b>déclaratif</b> : tu décris <i>ce que tu veux</i>, et le SGBD trouve tout seul <i>comment</i> l’obtenir. Une requête se lit presque comme une phrase en anglais.' },
        { t: 'code', lang: 'sql', code: 'SELECT nom, age      -- quelles colonnes\nFROM chats           -- dans quelle table\nWHERE couleur = \'roux\' -- quelles lignes\nORDER BY age;        -- dans quel ordre' },
        { t: 'p', html: 'Voici un bac à sable branché sur la base du refuge. Le schéma est à droite (ou en dessous sur mobile). Essaie, modifie, casse : les messages d’erreur sont là pour t’aider.' },
        { t: 'widget', name: 'sql-sandbox', sql: 'SELECT nom, couleur, age\nFROM chats\nWHERE age < 3\nORDER BY age;', examples: [['Tous les chats', 'SELECT * FROM chats;'], ['Les refuges', 'SELECT * FROM refuges;'], ['Chats roux', "SELECT nom, age FROM chats WHERE couleur = 'roux';"], ['Arrivés en 2026', "SELECT nom, date_arrivee FROM chats\nWHERE date_arrivee >= '2026-01-01'\nORDER BY date_arrivee;"], ['Une erreur exprès', 'SELECT nom age FROM chat;']] },
        { t: 'h', text: 'SELECT et FROM' },
        { t: 'p', html: '<code>SELECT</code> liste les colonnes à afficher, séparées par des virgules ; <code>*</code> veut dire « toutes ». <code>FROM</code> dit dans quelle table chercher. Les mots-clés s’écrivent souvent en majuscules par convention, mais SQL ne fait pas la différence. Le <code>;</code> termine la requête.' },
        { t: 'widget', name: 'sql-ex', id: 'sql-colonnes', title: 'Choisir ses colonnes', task: 'Affiche le <b>nom</b> et la <b>couleur</b> de tous les chats (dans cet ordre de colonnes).', sql: 'SELECT * FROM chats;', solution: 'SELECT nom, couleur FROM chats;', hint: 'Remplace l’étoile par les deux noms de colonnes, séparés par une virgule.' },
        { t: 'h', text: 'WHERE : filtrer les lignes' },
        { t: 'table', head: ['Opérateur', 'Sens', 'Exemple'], rows: [
          ['<code>=</code> <code>&lt;&gt;</code>', 'égal, différent (<code>!=</code> marche aussi)', '<code>couleur = \'gris\'</code>'],
          ['<code>&lt;</code> <code>&gt;</code> <code>&lt;=</code> <code>&gt;=</code>', 'comparaisons', '<code>age &gt;= 8</code>'],
          ['<code>AND</code> <code>OR</code> <code>NOT</code>', 'combiner des conditions', '<code>sexe = \'F\' AND age &lt; 3</code>'],
          ['<code>LIKE</code>', 'ressemble à (<code>%</code> = n’importe quoi, <code>_</code> = un caractère)', '<code>nom LIKE \'P%\'</code>'],
          ['<code>IN (…)</code>', 'fait partie de la liste', '<code>couleur IN (\'noir\', \'gris\')</code>'],
          ['<code>BETWEEN … AND …</code>', 'entre deux valeurs (incluses)', '<code>age BETWEEN 2 AND 5</code>'],
          ['<code>IS NULL</code>', 'la case est vide', '<code>age IS NULL</code>'],
        ] },
        { t: 'tip', html: 'Les <b>textes</b> et les <b>dates</b> s’écrivent entre apostrophes droites : <code>\'gris\'</code>, <code>\'2026-03-14\'</code>. Les <b>nombres</b>, sans : <code>3</code>. Et attention, <code>\'Gris\'</code> et <code>\'gris\'</code> ne sont pas le même texte pour <code>=</code>, dans ce bac à sable comme dans PostgreSQL. (MySQL, lui, ignore la casse par défaut : ne compte pas dessus.)' },
        { t: 'widget', name: 'sql-ex', id: 'sql-gris', title: 'Les chats gris', task: 'Affiche le <b>nom</b> et l’<b>âge</b> des chats dont la couleur est <code>gris</code>.', sql: 'SELECT nom, age\nFROM chats;', solution: "SELECT nom, age FROM chats WHERE couleur = 'gris';", hint: 'Ajoute une ligne <code>WHERE couleur = …</code> avant le point-virgule. N’oublie pas les apostrophes autour du texte.' },
        { t: 'widget', name: 'sql-ex', id: 'sql-and', title: 'Deux conditions', task: 'Affiche le <b>nom</b> et l’<b>âge</b> des femelles (<code>sexe</code> vaut <code>\'F\'</code>) qui ont <b>moins de 3 ans</b>.', sql: "SELECT nom, age\nFROM chats\nWHERE sexe = 'F';", solution: "SELECT nom, age FROM chats WHERE sexe = 'F' AND age < 3;", hint: 'Les deux conditions doivent être vraies en même temps : relie-les avec <code>AND</code>.' },
        { t: 'widget', name: 'sql-ex', id: 'sql-like', title: 'Commence par P', task: 'Affiche le <b>nom</b> des chats dont le nom <b>commence par la lettre P</b>.', sql: "SELECT nom\nFROM chats\nWHERE nom = 'P';", solution: "SELECT nom FROM chats WHERE nom LIKE 'P%';", hint: '<code>=</code> cherche le texte exact « P ». Il faut <code>LIKE</code> avec le joker <code>%</code> (« n’importe quoi après »).' },
        { t: 'h', text: 'NULL, la case vide' },
        { t: 'p', html: '<code>NULL</code> veut dire « pas de valeur » (inconnue ou non renseignée), ce n’est ni 0 ni un texte vide. Deux chats arrivés récemment ont un âge inconnu. Piège classique : <code>age = NULL</code> ne trouve <b>jamais</b> rien, car on ne peut pas comparer avec l’inconnu. On écrit <code>IS NULL</code> ou <code>IS NOT NULL</code>.' },
        { t: 'widget', name: 'sql-ex', id: 'sql-null', title: 'Âge inconnu', task: 'Affiche le <b>nom</b> des chats dont l’<b>âge est inconnu</b>. La requête de départ ne renvoie rien : pourquoi ?', sql: 'SELECT nom\nFROM chats\nWHERE age = NULL;', solution: 'SELECT nom FROM chats WHERE age IS NULL;', hint: 'Lis le message jaune sous le résultat : on ne compare pas avec NULL, on teste <code>IS NULL</code>.' },
        { t: 'h', text: 'ORDER BY et LIMIT : trier et limiter' },
        { t: 'p', html: '<code>ORDER BY age</code> trie du plus petit au plus grand (<code>ASC</code>, par défaut) ; <code>ORDER BY age DESC</code> fait l’inverse. On peut trier sur plusieurs colonnes : <code>ORDER BY refuge_id, nom</code>. <code>LIMIT 3</code> garde les 3 premières lignes, et <code>OFFSET 20</code> en saute 20 : c’est exactement comme ça que le back fait la <b>pagination</b>.' },
        { t: 'warn', html: 'Sans <code>ORDER BY</code>, l’ordre des lignes n’est <b>pas garanti</b> : il peut changer d’un jour à l’autre. Si l’ordre compte à l’écran, il doit être demandé explicitement.' },
        { t: 'widget', name: 'sql-ex', id: 'sql-top3', title: 'Les doyens du refuge', task: 'Affiche le <b>nom</b> et l’<b>âge</b> des <b>3 chats les plus âgés</b>, du plus vieux au plus jeune.', sql: 'SELECT nom, age\nFROM chats\nORDER BY age;', solution: 'SELECT nom, age FROM chats ORDER BY age DESC LIMIT 3;', ordered: true, hint: 'Inverse le tri avec <code>DESC</code>, puis garde seulement 3 lignes avec <code>LIMIT</code>.', success: 'Gribouille, 12 ans, attend une famille depuis décembre 2024. Les seniors aussi méritent un canapé.' },
        { t: 'dev', html: '<ul><li>« Fais un <b>SELECT</b> sur la table chats » = lis des données dans cette table.</li><li>« Évite le <b>SELECT étoile</b> en prod » = ne ramène que les colonnes utiles, c’est plus rapide et plus sûr.</li><li>« La requête remonte 18 <b>lignes</b> » (on dit aussi enregistrements, ou <i>rows</i>).</li></ul>' },
        { t: 'quiz', q: 'Que renvoie <code>SELECT nom FROM chats WHERE couleur = \'Roux\';</code> sur notre base ?', choices: ['Les deux chats roux', 'Rien du tout', 'Une erreur de syntaxe'], answer: 1, explain: 'La base contient \'roux\' en minuscules. Pour <code>=</code>, \'Roux\' est un autre texte : aucune ligne, ici comme dans PostgreSQL. (MySQL, avec sa configuration par défaut, ignore la casse et trouverait les chats roux : mieux vaut écrire la valeur exacte.)' },
      ],
    },
    /* ---------------- 4 ---------------- */
    {
      id: 'bdd-group', title: 'SQL : compter et regrouper', minutes: 11,
      summary: 'COUNT, AVG, MIN, MAX, GROUP BY, HAVING : des statistiques en une requête.',
      blocks: [
        { t: 'p', html: 'Combien de chats attendent une famille ? Quel est l’âge moyen par refuge ? Ces questions ne demandent pas des lignes, mais des <b>calculs sur des groupes de lignes</b>. Ce sont les <b>[[fonction d’agrégat|fonctions d’agrégat]]</b> :' },
        { t: 'table', head: ['Fonction', 'Calcule', 'Exemple'], rows: [
          ['<code>COUNT(*)</code>', 'le nombre de lignes', '<code>SELECT COUNT(*) FROM chats;</code> → 18'],
          ['<code>COUNT(age)</code>', 'le nombre de valeurs non vides', '16 (deux âges sont NULL)'],
          ['<code>AVG(age)</code>', 'la moyenne', 'environ 4,7 ans'],
          ['<code>SUM(capacite)</code>', 'la somme', '95 places au total'],
          ['<code>MIN(…)</code> / <code>MAX(…)</code>', 'le plus petit / le plus grand', '<code>MIN(date_arrivee)</code> = la plus ancienne arrivée'],
        ] },
        { t: 'p', html: '<code>AS</code> donne un nom (un <b>alias</b>) à une colonne du résultat : <code>SELECT COUNT(*) AS nb FROM chats;</code> affiche une colonne <code>nb</code>, plus lisible que <code>COUNT(*)</code>.' },
        { t: 'widget', name: 'sql-ex', id: 'sql-count', title: 'Combien à adopter ?', task: 'Combien de chats ne sont <b>pas encore adoptés</b> (<code>adopte</code> vaut <code>0</code>) ? Une seule case dans le résultat.', sql: 'SELECT COUNT(*)\nFROM chats;', solution: 'SELECT COUNT(*) FROM chats WHERE adopte = 0;', must: [{ label: 'La requête utilise COUNT', re: /count\s*\(/i, why: 'Il faut faire compter la base avec COUNT, pas écrire le nombre à la main !' }], hint: 'Filtre d’abord les lignes avec <code>WHERE adopte = 0</code>, COUNT compte ensuite ce qui reste.' },
        { t: 'h', text: 'GROUP BY : un calcul par groupe' },
        { t: 'p', html: '<code>GROUP BY couleur</code> range les lignes en tas, un tas par couleur, puis calcule l’agrégat <b>pour chaque tas</b>. Le résultat a une ligne par groupe :' },
        { t: 'html', html: '<div class="card" data-gb></div>', init: el => {
          const db = PB.sql.refuge(), rows = db.query('SELECT nom, couleur FROM chats ORDER BY id LIMIT 10').rows;
          const g = db.query("SELECT couleur, COUNT(*) AS nb FROM chats WHERE id <= 10 GROUP BY couleur ORDER BY nb DESC, couleur").rows;
          const chip = (n, c) => `<span class="bd-chip" style="background:${COLORS[c]};${darkFur(c) ? 'color:#fff' : ''}">${esc(n)}</span>`;
          el.querySelector('[data-gb]').innerHTML = `<div class="bd-meta" style="margin-bottom:6px">Avant : 10 chats, une ligne chacun</div><div class="bd-chips">${rows.map(r => chip(r[0], r[1])).join('')}</div>
            <div class="bd-meta" style="margin:12px 0 6px">Après <code>GROUP BY couleur</code> avec <code>COUNT(*)</code> : une ligne par couleur</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px">${g.map(([c, n]) => `<div class="bd-pile"><b>${esc(c)} : ${n}</b><div class="bd-chips">${rows.filter(r => r[1] === c).map(r => chip(r[0], c)).join('')}</div></div>`).join('')}</div>`;
        } },
        { t: 'widget', name: 'sql-ex', id: 'sql-groupby', title: 'Chats par couleur', task: 'Pour chaque <b>couleur</b>, affiche le nombre de chats. Les colonnes du résultat doivent s’appeler <code>couleur</code> et <code>nb</code>.', sql: 'SELECT couleur, COUNT(*) AS nb\nFROM chats;', solution: 'SELECT couleur, COUNT(*) AS nb FROM chats GROUP BY couleur;', names: true, must: [{ label: 'La requête utilise GROUP BY', re: /group\s+by/i }], hint: 'Lis l’erreur : la base ne sait pas quelle couleur afficher pour « tous les chats ». Ajoute <code>GROUP BY couleur</code> à la fin.' },
        { t: 'h', text: 'WHERE ou HAVING ?' },
        { t: 'p', html: '<code>WHERE</code> filtre les <b>lignes</b>, avant les regroupements. <code>HAVING</code> filtre les <b>groupes</b>, après le calcul : c’est là qu’on peut écrire une condition sur <code>COUNT(*)</code>. L’ordre d’écriture est toujours : <code>SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT</code>.' },
        { t: 'widget', name: 'sql-sandbox', sql: 'SELECT refuge_id,\n       COUNT(*) AS nb_chats,\n       ROUND(AVG(age), 1) AS age_moyen,\n       MIN(date_arrivee) AS premiere_arrivee\nFROM chats\nGROUP BY refuge_id;', lines: 6, examples: [['Âge moyen par refuge', 'SELECT refuge_id, ROUND(AVG(age), 1) AS age_moyen\nFROM chats\nGROUP BY refuge_id;'], ['Mâles / femelles', 'SELECT sexe, COUNT(*) AS nb FROM chats GROUP BY sexe;'], ['Couleurs rares', 'SELECT couleur, COUNT(*) AS nb\nFROM chats\nGROUP BY couleur\nHAVING COUNT(*) = 1;']] },
        { t: 'widget', name: 'sql-ex', id: 'sql-having', title: 'Les refuges débordés', task: 'Pour chaque refuge (<code>refuge_id</code>), compte les chats <b>pas encore adoptés</b> dans une colonne <code>nb</code>, et ne garde que les refuges qui en ont <b>au moins 4</b>.', sql: 'SELECT refuge_id, COUNT(*) AS nb\nFROM chats\nWHERE adopte = 0\nGROUP BY refuge_id;', solution: 'SELECT refuge_id, COUNT(*) AS nb FROM chats WHERE adopte = 0 GROUP BY refuge_id HAVING COUNT(*) >= 4;', names: true, must: [{ label: 'Le filtre sur le nombre est dans HAVING', re: /having/i }], hint: 'La condition porte sur le résultat de COUNT : elle va dans <code>HAVING COUNT(*) &gt;= 4</code>, après le GROUP BY.' },
        { t: 'dev', html: '<ul><li>« On fait un <b>COUNT</b> côté base plutôt que de tout ramener » = la base compte, c’est bien plus rapide que de télécharger 10 000 lignes pour les compter en JavaScript.</li><li>« C’est une requête d’<b>agrégation</b> » = avec GROUP BY et des fonctions comme COUNT ou AVG.</li></ul>' },
        { t: 'ux', html: 'Les tableaux de bord (« 11 chats à adopter », « âge moyen : 4,7 ans ») sont des requêtes d’agrégation. Quand tu dessines un indicateur, demande s’il est calculé en direct ou une fois par nuit : ça change le libellé (« mis à jour à 6 h »).' },
        { t: 'quiz', q: 'On veut les couleurs portées par plus de 2 chats. Où va la condition <code>COUNT(*) &gt; 2</code> ?', choices: ['Dans WHERE', 'Dans HAVING', 'Dans ORDER BY', 'Dans FROM'], answer: 1, explain: 'COUNT est calculé par groupe : seul HAVING peut filtrer sur son résultat.' },
      ],
    },
    /* ---------------- 5 ---------------- */
    {
      id: 'bdd-join', title: 'SQL : les jointures', minutes: 13,
      summary: 'Recoller les tables avec INNER JOIN et LEFT JOIN.',
      blocks: [
        { t: 'p', html: 'Grâce à la normalisation, la ville d’un refuge n’est écrite qu’une fois, dans <code>refuges</code>. Mais pour afficher « Yuna, à Lyon », il faut <b>recoller</b> les deux tables : c’est une <b>[[jointure]]</b>. On associe chaque chat à la ligne de <code>refuges</code> dont l’<code>id</code> vaut son <code>refuge_id</code>.' },
        { t: 'html', html: '<div class="card" data-jn></div>', init: el => {
          const db = PB.sql.refuge();
          const ch = db.query('SELECT nom, refuge_id FROM chats WHERE id IN (1, 3, 4, 5, 6) ORDER BY id').rows;
          const rf = db.query('SELECT id, ville FROM refuges').rows;
          const RC = { 1: '#ffd6c2', 2: '#cfe8ff', 3: '#c9f2e3' };
          const j = db.query('SELECT chats.nom, chats.refuge_id, refuges.ville FROM chats JOIN refuges ON chats.refuge_id = refuges.id WHERE chats.id IN (1, 3, 4, 5, 6) ORDER BY chats.id').rows;
          el.querySelector('[data-jn]').innerHTML = `<div class="bd-join"><div><div class="bd-meta">chats (extrait)</div><table class="bd-mini"><tr><th>nom</th><th>refuge_id</th></tr>${ch.map(r => `<tr style="background:${RC[r[1]]}"><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`).join('')}</table></div>
            <div><div class="bd-meta">refuges</div><table class="bd-mini"><tr><th>id</th><th>ville</th></tr>${rf.map(r => `<tr style="background:${RC[r[0]]}"><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')}</table></div></div>
            <div class="bd-meta" style="margin:12px 0 4px">Résultat de la jointure <code>ON chats.refuge_id = refuges.id</code></div>
            <table class="bd-mini"><tr><th>nom</th><th>refuge_id</th><th>ville</th></tr>${j.map(r => `<tr style="background:${RC[r[1]]}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</table>`;
        } },
        { t: 'code', lang: 'sql', code: 'SELECT chats.nom, refuges.ville\nFROM chats\nINNER JOIN refuges ON chats.refuge_id = refuges.id;' },
        { t: 'p', html: 'Quand deux tables ont une colonne du même nom (<code>nom</code> existe dans <code>chats</code> et dans <code>refuges</code>), on précise la table : <code>chats.nom</code>. Pour écrire moins, on peut donner un alias court aux tables : <code>FROM chats c JOIN refuges r ON c.refuge_id = r.id</code>, puis <code>c.nom</code>, <code>r.ville</code>.' },
        { t: 'widget', name: 'sql-ex', id: 'sql-join', title: 'Chaque chat et sa ville', task: 'Affiche, pour chaque chat, son <b>nom</b> et la <b>ville</b> de son refuge.', sql: 'SELECT chats.nom, refuges.ville\nFROM chats;', solution: 'SELECT chats.nom, refuges.ville FROM chats INNER JOIN refuges ON chats.refuge_id = refuges.id;', hint: 'Ajoute <code>JOIN refuges ON …</code> après <code>FROM chats</code>, avec l’égalité entre la clé étrangère et la clé primaire.' },
        { t: 'p', html: 'On peut enchaîner les jointures. La table <code>adoptions</code> relie un chat et un adoptant : pour savoir « qui a adopté qui », on part d’<code>adoptions</code> et on recolle les deux autres tables.' },
        { t: 'widget', name: 'sql-ex', id: 'sql-join3', title: 'Qui a adopté qui ?', task: 'Pour chaque adoption, affiche le <b>prénom</b> de l’adoptant et le <b>nom</b> du chat adopté.', sql: 'SELECT adoptants.prenom, chats.nom\nFROM adoptions\nJOIN adoptants ON adoptions.adoptant_id = adoptants.id;', solution: 'SELECT adoptants.prenom, chats.nom FROM adoptions JOIN adoptants ON adoptions.adoptant_id = adoptants.id JOIN chats ON adoptions.chat_id = chats.id;', lines: 5, hint: 'Il manque une deuxième jointure : <code>JOIN chats ON adoptions.chat_id = chats.id</code>.' },
        { t: 'h', text: 'INNER JOIN ou LEFT JOIN ?' },
        { t: 'p', html: '<code>INNER JOIN</code> (ou simplement <code>JOIN</code>) ne garde que les lignes qui ont un partenaire des deux côtés. Paul Moreau n’a encore adopté personne : avec un INNER JOIN, il <b>disparaît</b> du résultat. <code>LEFT JOIN</code> garde <b>toutes</b> les lignes de la table de gauche, et remplit avec <code>NULL</code> quand il n’y a pas de correspondance.' },
        { t: 'html', html: '<div class="card" data-lj></div>', init: el => {
          const r = PB.sql.refuge().query('SELECT adoptants.prenom, adoptions.id AS adoption_id, adoptions.date_adoption FROM adoptants LEFT JOIN adoptions ON adoptions.adoptant_id = adoptants.id');
          el.querySelector('[data-lj]').innerHTML = `<div class="bd-meta" style="margin-bottom:6px"><code>adoptants LEFT JOIN adoptions</code> : Paul est gardé, avec des NULL</div><table class="bd-mini">${'<tr>' + r.columns.map(c => `<th>${c}</th>`).join('') + '</tr>'}${r.rows.map(row => `<tr style="${row[1] === null ? 'background:#ffe9a8;font-weight:800' : ''}">${row.map(v => `<td style="color:${row[1] === null ? '#2a1a33' : 'var(--ink)'}">${v === null ? '<span class="bd-null" style="color:#6b5a75">NULL</span>' : esc(v)}</td>`).join('')}</tr>`).join('')}</table>`;
        } },
        { t: 'widget', name: 'sql-ex', id: 'sql-left', title: 'Personne n’est oublié', task: 'Affiche <b>tous</b> les adoptants (<code>prenom</code>) avec le <b>nom</b> du chat qu’ils ont adopté, <b>y compris</b> ceux qui n’ont encore adopté personne (leur chat sera <code>NULL</code>). Le résultat a 8 lignes.', sql: 'SELECT adoptants.prenom, chats.nom\nFROM adoptants\nJOIN adoptions ON adoptions.adoptant_id = adoptants.id\nJOIN chats ON adoptions.chat_id = chats.id;', solution: 'SELECT adoptants.prenom, chats.nom FROM adoptants LEFT JOIN adoptions ON adoptions.adoptant_id = adoptants.id LEFT JOIN chats ON adoptions.chat_id = chats.id;', lines: 5, must: [{ label: 'La requête utilise LEFT JOIN', re: /left\s+(outer\s+)?join/i }], hint: 'Remplace les deux <code>JOIN</code> par des <code>LEFT JOIN</code> : sinon Paul disparaît dès la première jointure.' },
        { t: 'dev', html: '<ul><li>« Il faut faire une <b>jointure</b> avec la table refuges » = recoller les données.</li><li>« Fais un <b>LEFT JOIN</b>, sinon tu perds ceux qui n’ont pas de… » : c’est souvent la cause d’éléments « qui disparaissent » d’une liste.</li><li>« On a un problème de <b>requêtes N+1</b> » = au lieu d’une jointure, le code fait une requête par élément de la liste (1 pour la liste + N pour les détails) : la page devient lente.</li></ul>' },
        { t: 'ux', html: 'Une liste où il « manque » des éléments est souvent une jointure trop stricte. Et une fiche qui affiche « undefined » ou une case vide correspond à un <code>NULL</code> venu d’un LEFT JOIN : prévois un texte de remplacement (« Pas encore adopté »).' },
        { t: 'quiz', q: 'Avec <code>FROM adoptants INNER JOIN adoptions ON …</code>, Paul (aucune adoption) apparaît-il dans le résultat ?', choices: ['Oui, avec NULL', 'Non', 'Oui, deux fois'], answer: 1, explain: 'INNER JOIN ne garde que les lignes qui ont une correspondance. Pour garder Paul, il faut un LEFT JOIN.' },
      ],
    },
    /* ---------------- 6 ---------------- */
    {
      id: 'bdd-write', title: 'SQL : ajouter, modifier, supprimer', minutes: 12,
      summary: 'INSERT, UPDATE, DELETE (et le WHERE qui sauve), CREATE TABLE et migrations.',
      blocks: [
        { t: 'p', html: 'Lire, c’est bien ; le refuge doit aussi enregistrer les nouveaux chats, noter les adoptions, corriger les erreurs. Ce sont les quatre opérations de base, le <b>[[CRUD]]</b> :' },
        { t: 'table', head: ['CRUD', 'SQL', 'HTTP (API REST)'], rows: [
          ['<b>C</b>reate (créer)', '<code>INSERT</code>', '<code>POST</code>'],
          ['<b>R</b>ead (lire)', '<code>SELECT</code>', '<code>GET</code>'],
          ['<b>U</b>pdate (modifier)', '<code>UPDATE</code>', '<code>PUT</code> / <code>PATCH</code>'],
          ['<b>D</b>elete (supprimer)', '<code>DELETE</code>', '<code>DELETE</code>'],
        ], caption: 'Une API REST est souvent une fine couche au-dessus de ces requêtes SQL.' },
        { t: 'tip', html: 'Chaque exercice ci-dessous travaille sur une <b>copie neuve</b> de la base : tu peux recommencer autant que tu veux.' },
        { t: 'h', text: 'INSERT : ajouter une ligne' },
        { t: 'code', lang: 'sql', code: "INSERT INTO refuges (nom, ville, capacite)\nVALUES ('Les Pattes de velours', 'Bordeaux', 20);" },
        { t: 'p', html: 'On liste les colonnes, puis les valeurs <b>dans le même ordre</b>. Les colonnes oubliées prennent leur valeur par défaut (ou NULL), et l’<code>id</code> se remplit tout seul.' },
        { t: 'widget', name: 'sql-ex', id: 'sql-insert', title: 'Bienvenue Paprika', task: 'Une nouvelle pensionnaire arrive ! Ajoute <b>Paprika</b> : couleur <code>roux</code>, 2 ans, sexe <code>F</code>, refuge 2, arrivée le <code>2026-12-09</code>. Laisse l’<code>id</code> et <code>adopte</code> se remplir tout seuls.', write: true, sql: 'INSERT INTO chats (nom, couleur, age, sexe, refuge_id, date_arrivee)\nVALUES ();', solution: "INSERT INTO chats (nom, couleur, age, sexe, refuge_id, date_arrivee)\nVALUES ('Paprika', 'roux', 2, 'F', 2, '2026-12-09');", lines: 4, verify: [{ label: 'Paprika est dans la table, avec les bonnes infos', sql: "SELECT nom, couleur, age, sexe, refuge_id, date_arrivee, adopte FROM chats WHERE nom = 'Paprika'" }, { label: 'Une seule ligne a été ajoutée', sql: 'SELECT COUNT(*) FROM chats' }], show: 'SELECT id, nom, couleur, age, sexe, refuge_id, date_arrivee, adopte FROM chats WHERE id >= 16 ORDER BY id', hint: 'Six valeurs dans les parenthèses, dans l’ordre des colonnes : les textes et la date entre apostrophes, les nombres sans.' },
        { t: 'h', text: 'UPDATE : modifier' },
        { t: 'code', lang: 'sql', code: 'UPDATE chats\nSET age = 4\nWHERE id = 1;' },
        { t: 'warn', title: 'Le WHERE qui sauve', html: 'Sans <code>WHERE</code>, <code>UPDATE</code> modifie <b>toutes les lignes</b> et <code>DELETE FROM chats;</code> vide <b>toute la table</b>, sans demander de confirmation. Réflexes de pro : écrire le <code>WHERE</code> en premier, tester d’abord un <code>SELECT</code> avec le même WHERE pour voir les lignes visées, travailler dans une transaction, et avoir des sauvegardes.' },
        { t: 'widget', name: 'sql-ex', id: 'sql-update', title: 'Yuna est adoptée !', task: 'Bonne nouvelle : Yuna a trouvé une famille. Passe <code>adopte</code> à <code>1</code> pour Yuna, <b>et seulement pour elle</b>. Attention, la requête de départ est dangereuse : exécute-la pour voir.', write: true, sql: 'UPDATE chats\nSET adopte = 1;', solution: "UPDATE chats\nSET adopte = 1\nWHERE nom = 'Yuna';", verify: [{ label: 'Yuna est adoptée (adopte = 1)', sql: "SELECT adopte FROM chats WHERE nom = 'Yuna'" }, { label: 'Les autres chats n’ont pas changé', sql: "SELECT id, adopte FROM chats WHERE nom <> 'Yuna' ORDER BY id" }], show: 'SELECT id, nom, adopte FROM chats ORDER BY id', hint: 'Ajoute un <code>WHERE</code> qui désigne Yuna (par son nom, ou mieux par son id : 1).' },
        { t: 'h', text: 'DELETE : supprimer' },
        { t: 'p', html: '<code>DELETE FROM adoptants WHERE id = 6;</code> supprime une ligne. Et si d’autres lignes y font référence ? La clé étrangère proteste : c’est l’intégrité référentielle qui protège tes données.' },
        { t: 'widget', name: 'sql-ex', id: 'sql-delete', title: 'Paul quitte l’aventure', task: 'Paul Moreau (id <code>6</code>) ne souhaite plus adopter. Supprime-le de la table <code>adoptants</code>, sans toucher aux autres. Exécute d’abord la requête de départ et lis l’erreur : elle t’a peut-être sauvé la mise.', write: true, sql: 'DELETE FROM adoptants;', solution: 'DELETE FROM adoptants WHERE id = 6;', verify: [{ label: 'Paul Moreau n’est plus dans la table', sql: "SELECT COUNT(*) FROM adoptants WHERE nom = 'Moreau'" }, { label: 'Les autres adoptants sont toujours là', sql: "SELECT id FROM adoptants WHERE nom <> 'Moreau' ORDER BY id" }], show: 'SELECT id, prenom, nom, ville FROM adoptants ORDER BY id', hint: 'Comme pour UPDATE : un <code>WHERE id = 6</code>.' },
        { t: 'h', text: 'CREATE TABLE, à lire' },
        { t: 'p', html: 'Les tables sont créées une fois, avec <code>CREATE TABLE</code>. Tu n’en écriras pas souvent, mais savoir le lire permet de comprendre une base en un coup d’œil :' },
        { t: 'code', lang: 'sql', code: 'CREATE TABLE chats (\n  id           INTEGER PRIMARY KEY,        -- clé primaire\n  nom          VARCHAR(40) NOT NULL,       -- obligatoire, 40 caractères max\n  couleur      VARCHAR(30),\n  age          INTEGER,                    -- peut rester vide (NULL)\n  sexe         CHAR(1),\n  refuge_id    INTEGER REFERENCES refuges(id),  -- clé étrangère\n  date_arrivee DATE,\n  adopte       BOOLEAN NOT NULL DEFAULT FALSE   -- faux par défaut\n);' },
        { t: 'p', html: 'La syntaxe varie un peu d’un SGBD à l’autre (numérotation automatique avec <code>AUTO_INCREMENT</code> en MySQL, <code>GENERATED ALWAYS AS IDENTITY</code> ou <code>SERIAL</code> en PostgreSQL…). Le bac à sable de ce site accepte aussi <code>CREATE TABLE</code> : essaie de créer une table <code>soins</code> !' },
        { t: 'widget', name: 'sql-sandbox', sql: "CREATE TABLE soins (\n  id INTEGER PRIMARY KEY,\n  chat_id INTEGER NOT NULL REFERENCES chats(id),\n  type VARCHAR(40),\n  date_soin DATE\n);\nINSERT INTO soins (chat_id, type, date_soin)\nVALUES (1, 'vaccin', '2026-04-01');\nSELECT * FROM soins;", lines: 9, examples: [['Ajouter un refuge', "INSERT INTO refuges (nom, ville, capacite)\nVALUES ('Les Pattes de velours', 'Bordeaux', 20);\nSELECT * FROM refuges;"], ['Anniversaire de Grisette', "UPDATE chats SET age = age + 1 WHERE nom = 'Grisette';\nSELECT nom, age FROM chats WHERE nom = 'Grisette';"], ['Supprimer un refuge', 'DELETE FROM refuges WHERE id = 1;']] },
        { t: 'dev', html: '<ul><li>« <b>Faut faire une migration</b> » = il faut modifier la structure de la base (ajouter une colonne, une table…) avec un petit script versionné, appliqué dans le même ordre en local, en recette puis en production. Exemple : <code>ALTER TABLE chats ADD COLUMN puce VARCHAR(15);</code></li><li>Les frameworks ont leurs outils de migrations : Laravel, Doctrine (Symfony), Prisma Migrate, Flyway…</li><li>« On fait une <b>suppression douce</b> (soft delete) » = on ne supprime pas vraiment, on remplit une colonne <code>supprime_le</code>, pour pouvoir restaurer.</li></ul>' },
        { t: 'ux', html: 'Ajouter un champ à un formulaire, c’est souvent ajouter une colonne en base, donc une migration : pas « juste un champ de plus ». Prévois aussi la confirmation et l’annulation pour toute suppression, car en base il n’y a pas de corbeille par défaut.' },
        { t: 'quiz', q: 'Que fait <code>DELETE FROM chats;</code> (si aucune clé étrangère ne bloque) ?', choices: ['Supprime le dernier chat ajouté', 'Supprime tous les chats', 'Supprime la table entière, structure comprise', 'Rien, il manque un WHERE'], answer: 1, explain: 'Toutes les lignes sont supprimées, la table reste (vide). Pour supprimer la table elle-même, ce serait <code>DROP TABLE chats;</code>.' },
        { t: 'fill', q: 'Quel mot-clé SQL ajoute une nouvelle ligne dans une table ?', answer: ['INSERT', 'INSERT INTO'], placeholder: 'Un mot-clé', explain: '<code>INSERT INTO table (colonnes) VALUES (valeurs);</code>' },
      ],
    },
    /* ---------------- 7 ---------------- */
    {
      id: 'bdd-connexion', title: 'Se connecter à une base de données', minutes: 14,
      summary: 'Chaîne de connexion, pilotes, ORM, requêtes préparées, injection SQL, et la règle d’or.',
      blocks: [
        { t: 'h', text: 'La règle d’or' },
        { t: 'p', html: 'Le front (le JavaScript du navigateur) ne se connecte <b>jamais</b> directement à la base de données. Il passe <b>toujours</b> par une API, côté serveur.' },
        { t: 'html', html: '<div class="card bd-fig" data-rule></div>', init: el => { const box = el.querySelector('[data-rule]'); let last = null; const draw = () => { const n = box.clientWidth < 520; if (n !== last) { last = n; box.innerHTML = n ? RULE_SVG_N : RULE_SVG; } }; new ResizeObserver(draw).observe(box); draw(); } },
        { t: 'p', html: 'Pourquoi ? Pour se connecter, il faut l’adresse de la base, un identifiant et un mot de passe. Tout ce qui est dans le front est lisible par n’importe qui (outils de développement du navigateur). Avec ces identifiants, n’importe qui pourrait lancer <code>DELETE FROM chats;</code>. L’API, elle, ne propose que des actions précises et vérifie les droits à chaque fois. Et la base n’est même pas accessible depuis Internet : seul le serveur peut lui parler.' },
        { t: 'h', text: 'Les ingrédients d’une connexion' },
        { t: 'p', html: 'Côté serveur, le code se connecte grâce à une <b>[[chaîne de connexion]]</b> qui rassemble toutes les infos :' },
        { t: 'code', lang: 'text', title: 'Chaîne de connexion (PostgreSQL)', code: 'postgresql://refuge_app:MotDePasseSecret@db.refuge.internal:5432/refuge\n\nSGBD          postgresql\nutilisateur   refuge_app\nmot de passe  MotDePasseSecret\nhôte          db.refuge.internal\nport          5432\nbase          refuge' },
        { t: 'p', html: 'Le port par défaut est 5432 pour PostgreSQL, 3306 pour MySQL et MariaDB. Cette chaîne contient un secret : elle est rangée dans une <b>variable d’environnement</b> (un fichier <code>.env</code> sur le serveur), jamais écrite dans le code ni envoyée sur GitHub.' },
        { t: 'p', html: 'Pour parler au SGBD, chaque langage utilise un <b>[[pilote]]</b> (driver) : une bibliothèque qui connaît le protocole de la base. <code>pg</code> ou <code>mysql2</code> en Node.js, <b>PDO</b> en PHP, JDBC en Java. Les serveurs gardent souvent un <b>pool</b> de connexions ouvertes, pour ne pas en rouvrir une à chaque requête.' },
        { t: 'tabs', items: [
          { label: 'Node.js (pg)', lang: 'js', code: 'import express from "express";\nimport pg from "pg";\n\nconst app = express();\nconst pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });\n\n// Route de l’API : GET /chats?couleur=roux\napp.get("/chats", async (req, res) => {\n  const { rows } = await pool.query(\n    "SELECT id, nom, age FROM chats WHERE couleur = $1 AND adopte = false",\n    [req.query.couleur]   // la valeur part à part : requête préparée\n  );\n  res.json(rows);\n});\n\napp.listen(3000);', note: 'Un mini-serveur Express : le front appelle <code>/chats</code>, le serveur interroge la base. PostgreSQL numérote les paramètres : <code>$1</code>, <code>$2</code>…' },
          { label: 'Node.js (mysql2)', lang: 'js', code: 'import mysql from "mysql2/promise";\nconst db = mysql.createPool({ uri: process.env.DATABASE_URL });\n\nasync function chatsParCouleur(couleur) {\n  const [rows] = await db.execute(\n    "SELECT id, nom, age FROM chats WHERE couleur = ? AND adopte = 0",\n    [couleur]   // la valeur part à part : requête préparée\n  );\n  return rows;\n}', note: 'MySQL utilise des <code>?</code> comme emplacements.' },
          { label: 'PHP (PDO)', lang: 'php', code: '$pdo = new PDO(\n  "mysql:host=localhost;dbname=refuge;charset=utf8mb4",\n  getenv("DB_USER"), getenv("DB_PASSWORD")\n);\n$stmt = $pdo->prepare("SELECT id, nom, age FROM chats WHERE couleur = :couleur");\n$stmt->execute(["couleur" => $_GET["couleur"]]);\n$chats = $stmt->fetchAll(PDO::FETCH_ASSOC);\necho json_encode($chats);', note: 'PDO accepte des paramètres nommés comme <code>:couleur</code>.' },
        ] },
        { t: 'h', text: 'Les ORM : du SQL sans écrire de SQL' },
        { t: 'p', html: 'Un <b>[[ORM]]</b> (Object-Relational Mapping) traduit les tables en objets du langage : on écrit du JavaScript ou du PHP, l’ORM génère le SQL (et les requêtes préparées). Les plus courants : <b>Prisma</b> et <b>Sequelize</b> (Node.js), <b>Doctrine</b> (Symfony) et <b>Eloquent</b> (Laravel) en PHP, Hibernate (Java), Entity Framework (C#), l’ORM de Django (Python).' },
        { t: 'tabs', items: [
          { label: 'Prisma', lang: 'js', code: 'const chats = await prisma.chat.findMany({\n  where: { couleur: "roux", adopte: false },\n  orderBy: { age: "asc" },\n});' },
          { label: 'Sequelize', lang: 'js', code: 'const chats = await Chat.findAll({\n  where: { couleur: "roux", adopte: false },\n  order: [["age", "ASC"]],\n});' },
          { label: 'Eloquent (Laravel)', lang: 'php', code: '$chats = Chat::where("couleur", "roux")\n    ->where("adopte", false)\n    ->orderBy("age")\n    ->get();' },
          { label: 'Doctrine (Symfony)', lang: 'php', code: '$chats = $chatRepository->findBy(\n    ["couleur" => "roux", "adopte" => false],\n    ["age" => "ASC"]\n);' },
          { label: 'SQL généré (simplifié)', lang: 'sql', code: 'SELECT * FROM chats\nWHERE couleur = ? AND adopte = ?\nORDER BY age ASC;' },
        ] },
        { t: 'h', text: 'L’injection SQL' },
        { t: 'p', html: 'C’est l’une des failles les plus célèbres (elle figure depuis toujours dans le Top 10 de l’OWASP). Elle arrive quand le code <b>colle</b> le texte tapé par l’utilisatrice directement dans la requête. Un texte bien choisi peut alors <b>changer le sens</b> de la requête. Essaie le piège : <code>admin\' --</code> ferme l’apostrophe, et <code>--</code> transforme la fin de la requête (la vérification du mot de passe) en commentaire.' },
        { t: 'widget', name: 'bdd-injection' },
        { t: 'p', html: 'La parade : les <b>[[requête préparée|requêtes préparées]]</b> (paramétrées). La requête part avec des emplacements (<code>?</code>, <code>$1</code>, <code>:nom</code>) et les valeurs sont envoyées <b>séparément</b> : la base ne les lit jamais comme du SQL. Les ORM le font automatiquement. Règle simple : ne <b>jamais</b> fabriquer une requête en collant des morceaux de texte venus de l’extérieur.' },
        { t: 'tip', html: 'Dans la démo, les mots de passe sont en clair pour simplifier. En vrai, on ne stocke jamais un mot de passe : on stocke son <b>empreinte</b> (hachage avec bcrypt ou Argon2), et on compare les empreintes.' },
        { t: 'h', text: 'L’exception : Firebase, Supabase et compagnie' },
        { t: 'p', html: 'Des services comme <b>Firebase</b> (Google) ou <b>Supabase</b> (basé sur PostgreSQL) sont des « back-ends en kit » (BaaS, Backend as a Service). Le front les appelle <b>directement</b> grâce à leur bibliothèque, avec une clé publique visible de tous. Ce n’est pas une entorse à la règle d’or : entre le front et les données, il y a leur API, et surtout des <b>règles de sécurité</b> écrites côté serveur, qui décident ligne par ligne qui peut lire ou écrire quoi.' },
        { t: 'code', lang: 'sql', title: 'Supabase : règle de sécurité par ligne (Row Level Security)', code: '-- active la protection ligne par ligne sur la table\nALTER TABLE adoptions ENABLE ROW LEVEL SECURITY;\n\n-- chaque personne connectée ne voit que SES demandes d’adoption\nCREATE POLICY "mes adoptions" ON adoptions\n  FOR SELECT USING (auth.uid() = adoptant_uid);' },
        { t: 'warn', html: 'Oublier ces règles revient à laisser la base ouverte au monde entier : c’est la cause de nombreuses fuites de données. Avec Firebase ou Supabase, la question à poser est toujours : « Les règles de sécurité sont-elles en place et testées ? »' },
        { t: 'dev', html: '<ul><li>« Les identifiants de la base sont dans le <b>.env</b> » = dans des variables d’environnement, hors du code.</li><li>« On passe par l’<b>ORM</b> » / « c’est une <b>requête brute</b> (raw query) ».</li><li>« Est-ce que c’est une <b>requête préparée</b> ? » : LA question sécurité à poser dès qu’un texte saisi part vers la base.</li><li>« La base n’est pas <b>exposée</b> » = pas accessible depuis Internet, seulement depuis le serveur.</li><li>« On a activé la <b>RLS</b> » = Row Level Security, les règles par ligne de PostgreSQL / Supabase.</li></ul>' },
        { t: 'ux', html: 'La sécurité se voit aussi dans l’interface : un message de connexion qui ne dit pas si c’est l’identifiant ou le mot de passe qui est faux (pour ne pas aider un pirate à deviner les comptes), un nombre d’essais limité, une double authentification proposée simplement.' },
        { t: 'quiz', q: 'Pourquoi le JavaScript du navigateur ne doit-il jamais se connecter directement à une base MySQL ?', choices: ['Parce que JavaScript ne sait pas écrire de SQL', 'Parce que les identifiants de la base seraient visibles par tout le monde, qui pourrait alors tout lire ou tout effacer', 'Parce que c’est trop lent'], answer: 1, explain: 'Tout le code front est public. L’API garde les identifiants secrets et ne permet que des actions contrôlées.' },
        { t: 'quiz', q: 'Quelle est la bonne protection contre l’injection SQL ?', choices: ['Cacher le formulaire aux pirates', 'Les requêtes préparées (paramètres envoyés séparément)', 'Mettre la requête en majuscules', 'Interdire les apostrophes dans le JavaScript du front'], answer: 1, explain: 'Les requêtes préparées (ou un ORM) séparent le code SQL des données. Un filtre côté front se contourne en une minute.' },
        { t: 'fill', q: 'Comment s’appelle l’outil qui permet de manipuler la base avec des objets du langage plutôt qu’en écrivant du SQL (ex. : Prisma, Eloquent) ?', answer: ['ORM', 'un ORM', 'object-relational mapping', 'mapping objet-relationnel'], placeholder: 'Trois lettres', explain: 'ORM : Object-Relational Mapping.' },
      ],
    },
  ],
});

/* ---------------- lexique ---------------- */
PB.terms([
  { term: 'Base de données', cat: 'Bases de données', also: ['BDD', 'DB', 'database', 'base'], def: 'Ensemble organisé de données, stocké durablement et géré par un SGBD, qu’on peut interroger très vite.', say: '« C’est en base » = c’est enregistré.' },
  { term: 'SGBD', cat: 'Bases de données', also: ['DBMS', 'système de gestion de base de données', 'moteur de base de données'], def: 'Système de Gestion de Base de Données : le logiciel qui stocke, protège et interroge les données (MySQL, PostgreSQL, SQLite, Oracle, SQL Server, MongoDB…).' },
  { term: 'SQL', cat: 'Bases de données', also: ['Structured Query Language'], def: 'Le langage des bases relationnelles : <code>SELECT</code> pour lire, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code> pour écrire. Déclaratif : on dit ce qu’on veut, pas comment.' },
  { term: 'Table', cat: 'Bases de données', also: ['tables', 'relation'], def: 'Ensemble de données d’une même sorte (les chats, les refuges), en lignes et colonnes, avec un type imposé par colonne.' },
  { term: 'Ligne', cat: 'Bases de données', also: ['enregistrement', 'row', 'tuple', 'n-uplet'], def: 'Une entrée d’une table : un chat précis, avec toutes ses valeurs.' },
  { term: 'Colonne', cat: 'Bases de données', also: ['champ', 'attribut', 'column'], def: 'Une caractéristique commune à toutes les lignes d’une table (nom, âge…), avec un type (INTEGER, VARCHAR, DATE…).' },
  { term: 'Clé primaire', cat: 'Bases de données', also: ['PK', 'primary key', 'identifiant'], def: 'Colonne (ou groupe de colonnes) qui identifie chaque ligne de façon unique, jamais vide et stable. Souvent un <code>id</code> numéroté automatiquement.' },
  { term: 'Clé étrangère', cat: 'Bases de données', also: ['FK', 'foreign key', 'contrainte de clé étrangère', 'intégrité référentielle'], def: 'Colonne qui contient la clé primaire d’une autre table (<code>chats.refuge_id</code> → <code>refuges.id</code>). Le SGBD refuse les liens cassés.', say: '« On a une contrainte de clé étrangère » = la base bloque l’opération pour ne pas casser un lien.' },
  { term: 'Table de liaison', cat: 'Bases de données', also: ['table pivot', 'table d’association', 'relation n-n', 'many-to-many'], def: 'Table qui relie deux autres tables dans une relation n-n, avec deux clés étrangères (ex. <code>favoris(adoptant_id, chat_id)</code>).' },
  { term: 'Normalisation', cat: 'Bases de données', also: ['formes normales', 'normaliser'], def: 'Ranger les données pour que chaque information n’existe qu’à un seul endroit : une valeur par case, pas de répétitions, des tables reliées par des clés.' },
  { term: 'MCD', cat: 'Bases de données', also: ['modèle conceptuel de données', 'Merise'], def: 'Modèle Conceptuel de Données (méthode Merise) : schéma des entités, de leurs associations et des cardinalités, indépendant de tout logiciel.' },
  { term: 'MLD', cat: 'Bases de données', also: ['modèle logique de données', 'MPD'], def: 'Modèle Logique de Données : la traduction du MCD en tables, avec clés primaires (soulignées) et clés étrangères (#). Le MPD est ensuite le code SQL réel.' },
  { term: 'Entité', cat: 'Bases de données', also: ['entités'], def: 'Dans un MCD, un type de « chose » à mémoriser (CHAT, REFUGE, ADOPTANT), décrit par des attributs. Devient en général une table.' },
  { term: 'Association', cat: 'Bases de données', also: ['associations'], def: 'Dans un MCD, un lien entre entités, nommé par un verbe (ACCUEILLIR, ADOPTER), qui peut porter ses propres attributs (date_adoption).' },
  { term: 'Cardinalité', cat: 'Bases de données', also: ['cardinalités'], def: 'Nombre minimum et maximum de fois qu’une entité participe à une association : (0,1), (1,1), (0,n), (1,n).' },
  { term: 'Index', cat: 'Bases de données', also: ['index'], def: 'Structure qui accélère les recherches sur une colonne, comme l’index d’un livre. Rend les lectures plus rapides et les écritures un peu plus lentes.', say: '« Il manque un index » = cette recherche est lente.' },
  { term: 'Jointure', cat: 'Bases de données', also: ['JOIN', 'INNER JOIN', 'LEFT JOIN'], def: 'Opération SQL qui recolle les lignes de deux tables grâce à une condition (souvent clé étrangère = clé primaire). LEFT JOIN garde aussi les lignes sans correspondance.' },
  { term: 'Fonction d’agrégat', cat: 'Bases de données', also: ['agrégat', 'COUNT', 'AVG', 'GROUP BY'], def: 'Fonction qui calcule une valeur sur un groupe de lignes : COUNT, SUM, AVG, MIN, MAX, souvent avec GROUP BY.' },
  { term: 'NULL', cat: 'Bases de données', also: ['nullable', 'IS NULL'], def: 'Absence de valeur (inconnue ou non renseignée). Ni 0, ni texte vide. On le teste avec <code>IS NULL</code>, jamais avec <code>= NULL</code>.' },
  { term: 'Transaction', cat: 'Bases de données', also: ['BEGIN', 'COMMIT', 'ROLLBACK'], def: 'Groupe d’opérations qui réussissent toutes ou échouent toutes (COMMIT pour valider, ROLLBACK pour annuler).' },
  { term: 'ACID', cat: 'Bases de données', def: 'Les garanties des transactions : Atomicité (tout ou rien), Cohérence (règles respectées), Isolation (pas de mélange entre transactions simultanées), Durabilité (survit aux pannes).' },
  { term: 'NoSQL', cat: 'Bases de données', also: ['base document', 'clé-valeur', 'MongoDB', 'Redis', 'Firebase'], def: 'Bases qui ne rangent pas tout en tables relationnelles : documents (MongoDB, Firestore), clé-valeur (Redis), graphes… Plus souples, mais avec moins de garanties sur les liens.' },
  { term: 'CRUD', cat: 'Bases de données', def: 'Create, Read, Update, Delete : les quatre opérations de base sur des données (INSERT, SELECT, UPDATE, DELETE en SQL ; POST, GET, PUT/PATCH, DELETE en REST).', say: '« C’est un simple CRUD » = un écran pour lister, créer, modifier et supprimer.' },
  { term: 'Migration', cat: 'Bases de données', also: ['migrations', 'ALTER TABLE'], def: 'Petit script versionné qui modifie la structure de la base (ajouter une colonne, une table), appliqué dans le même ordre sur tous les environnements.', say: '« Faut faire une migration » = la structure de la base doit changer.' },
  { term: 'Chaîne de connexion', cat: 'Bases de données', also: ['connection string', 'DATABASE_URL', 'DSN'], def: 'Texte qui rassemble tout ce qu’il faut pour se connecter à une base : type de SGBD, utilisateur, mot de passe, hôte, port, nom de la base. Secret : rangé dans une variable d’environnement.' },
  { term: 'Pilote', cat: 'Bases de données', also: ['driver', 'pilote de base de données', 'PDO', 'JDBC'], def: 'Bibliothèque qui permet à un langage de parler à un SGBD précis (<code>pg</code>, <code>mysql2</code>, PDO, JDBC…).' },
  { term: 'ORM', cat: 'Bases de données', also: ['Object-Relational Mapping', 'Prisma', 'Sequelize', 'Doctrine', 'Eloquent'], def: 'Outil qui fait correspondre tables et objets du langage, et génère le SQL à ta place (Prisma, Sequelize, Doctrine, Eloquent…).' },
  { term: 'Requête préparée', cat: 'Bases de données', also: ['requêtes préparées', 'requête paramétrée', 'prepared statement'], def: 'Requête envoyée avec des emplacements (<code>?</code>, <code>$1</code>) et des valeurs transmises séparément, que la base ne peut pas interpréter comme du SQL. La protection contre l’injection.' },
  { term: 'Injection SQL', cat: 'Bases de données', also: ['SQL injection', 'injection'], def: 'Attaque où un texte saisi, collé dans une requête, en change le sens (se connecter sans mot de passe, lire ou effacer des données). Parade : requêtes préparées ou ORM.' },
]);
PB.memo({ title: 'SQL', color: '#3fd8b0', rows: [
  ['SELECT nom, age FROM chats;', 'Lire des colonnes (* = toutes)'],
  ["WHERE couleur = 'gris' AND age < 3", 'Filtrer les lignes (textes entre apostrophes)'],
  ["LIKE 'P%' · IN (…) · BETWEEN a AND b", 'Commence par P · dans la liste · entre deux valeurs'],
  ['WHERE age IS NULL', 'Case vide (jamais = NULL)'],
  ['ORDER BY age DESC LIMIT 3 OFFSET 0', 'Trier (ASC par défaut), limiter, paginer'],
  ['COUNT(*) · SUM · AVG · MIN · MAX', 'Fonctions d’agrégat'],
  ['GROUP BY couleur HAVING COUNT(*) > 2', 'Un calcul par groupe, filtre sur les groupes'],
  ['… AS nb', 'Renommer une colonne du résultat (alias)'],
  ['JOIN refuges ON chats.refuge_id = refuges.id', 'Recoller deux tables (lignes avec partenaire)'],
  ['LEFT JOIN …', 'Garder aussi les lignes sans partenaire (NULL)'],
  ["INSERT INTO t (a, b) VALUES (1, 'x');", 'Ajouter une ligne'],
  ['UPDATE t SET a = 2 WHERE id = 1;', 'Modifier (WHERE obligatoire en pratique !)'],
  ['DELETE FROM t WHERE id = 1;', 'Supprimer (WHERE obligatoire en pratique !)'],
  ['SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT', 'L’ordre des clauses'],
] });
})();
