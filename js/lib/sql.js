/* Pattes & Balises — mini moteur SQL pédagogique, en JavaScript pur (aucune dépendance).
   Usage : const db = PB.sql.refuge();  db.query("SELECT nom FROM chats WHERE age < 3")
   -> { type:'select', columns:['nom'], rows:[['Ulysse'], …], warnings:[] }
   Les erreurs sont des PB.sql.SqlError avec un message en français (+ line/col). */
(function (root) {
'use strict';

class SqlError extends Error {
  constructor(msg, off) { super(msg); this.name = 'SqlError'; this.off = off; }
}
const fail = (msg, off) => { throw new SqlError(msg, off); };

/* ---------- petits outils ---------- */
const lc = s => String(s).toLowerCase();
const fold = s => lc(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// distance d'édition (avec transpositions : « form » -> « from » = 1)
function dist(a, b) {
  const m = a.length, n = b.length;
  const d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) {
    const c = a[i - 1] === b[j - 1] ? 0 : 1;
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
    if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
  }
  return d[m][n];
}
function suggest(word, cands, max) {
  const w = fold(word); let best = null, bd = 99;
  for (const c of cands) {
    const f = fold(c);
    let d = f === w ? 0 : dist(w, f);
    if (d && Math.min(f.length, w.length) >= 3 && (f.startsWith(w) || w.startsWith(f))) d = Math.min(d, 1);
    if (d < bd) { bd = d; best = c; }
  }
  const lim = max != null ? max : (w.length <= 3 ? 1 : w.length <= 6 ? 2 : 3);
  if (best === null || best === word || bd > lim) return null;
  return best;
}

const RESERVED = new Set(('select from where group order by having limit offset join inner left right full outer cross natural on and or not as in is null like between distinct all insert into values value update set delete create table drop asc desc union case when then else end exists true false primary key foreign references unique default using with').split(' '));
const CLAUSES = ['FROM', 'WHERE', 'GROUP', 'HAVING', 'ORDER', 'LIMIT', 'JOIN'];
const STARTS = ['SELECT', 'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'DROP'];
const ALL_KW = [...RESERVED].map(w => w.toUpperCase());
const AGG = new Set(['COUNT', 'SUM', 'AVG', 'MIN', 'MAX']);
const FR_FN = {
  MOYENNE: 'la moyenne, c’est AVG(colonne).', AVERAGE: 'la moyenne, c’est AVG(colonne).', MEAN: 'la moyenne, c’est AVG(colonne).',
  SOMME: 'la somme, c’est SUM(colonne).', TOTAL: 'la somme, c’est SUM(colonne).', COMPTE: 'pour compter, c’est COUNT(*).', NOMBRE: 'pour compter, c’est COUNT(*).', COMPTER: 'pour compter, c’est COUNT(*).',
  MAXIMUM: 'le maximum, c’est MAX(colonne).', MINIMUM: 'le minimum, c’est MIN(colonne).', MAJUSCULE: 'pour mettre en majuscules, c’est UPPER(colonne).',
};

/* ---------- valeurs ---------- */
const numLike = v => typeof v === 'string' && /^\s*-?\d+(\.\d+)?\s*$/.test(v);
const coll = typeof Intl !== 'undefined' ? new Intl.Collator('fr') : { compare: (a, b) => (a < b ? -1 : a > b ? 1 : 0) };
function cmpVals(a, b) {
  if (typeof a === 'number' && typeof b === 'number') return a < b ? -1 : a > b ? 1 : 0;
  if (typeof a === 'number' && numLike(b)) return cmpVals(a, +b);
  if (typeof b === 'number' && numLike(a)) return cmpVals(+a, b);
  const x = String(a), y = String(b);
  if (x === y) return 0;
  return coll.compare(x, y) || (x < y ? -1 : 1);
}
const sortCmp = (a, b) => (a === null ? (b === null ? 0 : -1) : b === null ? 1 : cmpVals(a, b));
const fmt = v => (v === null || v === undefined ? 'NULL' : typeof v === 'number' ? String(Math.round(v * 10000) / 10000) : String(v));
const quote = v => (v === null ? 'NULL' : typeof v === 'number' ? String(v) : `'${v}'`);
function toNum(v) {
  if (v === null) return null;
  if (typeof v === 'number') return v;
  if (numLike(v)) return +v;
  fail(`Impossible de faire un calcul avec le texte '${v}' : ce n’est pas un nombre.`);
}
const truth = v => (v === null || v === undefined ? null : typeof v === 'number' ? (v !== 0 ? 1 : 0) : numLike(v) ? (+v !== 0 ? 1 : 0) : 0);
const B = x => (x ? 1 : 0);
const normParam = v => (v === undefined ? null : typeof v === 'boolean' ? B(v) : v);

/* ---------- découpage en jetons ---------- */
function tokenize(src) {
  const T = []; let i = 0; const n = src.length;
  const push = (t, v, pos, end, extra) => T.push(Object.assign({ t, v, pos, end }, extra));
  while (i < n) {
    const c = src[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '-' && src[i + 1] === '-') { while (i < n && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { const e = src.indexOf('*/', i + 2); if (e < 0) fail('Commentaire /* jamais fermé : il manque */.', i); i = e + 2; continue; }
    if (c === "'") {
      let j = i + 1, s = '';
      for (;;) {
        if (j >= n) fail(`Il manque l’apostrophe fermante ' du texte qui commence par ${src.slice(i, i + 14)}${n - i > 14 ? '…' : ''}`, i);
        if (src[j] === "'") { if (src[j + 1] === "'") { s += "'"; j += 2; continue; } break; }
        s += src[j++];
      }
      push('str', s, i, j + 1); i = j + 1; continue;
    }
    if (c === '"' || c === '`') {
      const e = src.indexOf(c, i + 1);
      if (e < 0) fail(`Il manque le ${c} fermant.`, i);
      push(c === '"' ? 'dq' : 'qid', src.slice(i + 1, e), i, e + 1); i = e + 1; continue;
    }
    if ('‘’«»“”'.includes(c)) fail(`Le caractère ${c} n’est pas compris par SQL : pour un texte, utilise l’apostrophe droite ' (touche 4 du clavier AZERTY).`, i);
    let m;
    if ((m = /^\d+(\.\d+)?/.exec(src.slice(i, i + 40)))) { push('num', +m[0], i, i + m[0].length); i += m[0].length; continue; }
    if ((m = /^[A-Za-z_\u00C0-\u017F][\w\u00C0-\u017F$]*/.exec(src.slice(i, i + 200)))) { push('id', m[0], i, i + m[0].length, { u: m[0].toUpperCase() }); i += m[0].length; continue; }
    const two = src.slice(i, i + 2);
    if (['<=', '>=', '<>', '!=', '==', '||'].includes(two)) { push('op', two, i, i + 2); i += 2; continue; }
    if ('=<>+-*/%(),.;?'.includes(c)) { push('op', c, i, i + 1); i++; continue; }
    fail(`Caractère inattendu « ${c} ».`, i);
  }
  T.push({ t: 'eof', v: '', pos: n, end: n });
  return T;
}

/* ---------- analyse syntaxique ---------- */
function parse(src) {
  const T = tokenize(src);
  let i = 0, nParam = 0;
  const pk = (k = 0) => T[Math.min(i + k, T.length - 1)];
  const nx = () => { const t = T[i]; if (t.t !== 'eof') i++; return t; };
  const prev = () => T[i - 1];
  const isKw = (w, k = 0) => { const t = pk(k); return t.t === 'id' && t.u === w; };
  const acc = w => (isKw(w) ? nx() : null);
  const isOp = (o, k = 0) => { const t = pk(k); return t.t === 'op' && t.v === o; };
  const accOp = o => (isOp(o) ? nx() : null);
  const reserved = t => t.t === 'id' && RESERVED.has(lc(t.v));
  const show = t => (!t || t.t === 'eof' ? 'la fin de la requête' : `« ${src.slice(t.pos, t.end)} »`);
  const isVal = t => t && (t.t === 'num' || t.t === 'str' || t.t === 'dq' || t.t === 'qid' || (t.t === 'id' && !reserved(t)) || (t.t === 'op' && t.v === ')'));
  const startsVal = t => t && (t.t === 'num' || t.t === 'str' || t.t === 'dq' || t.t === 'qid' || (t.t === 'id' && !reserved(t)) || (t.t === 'op' && t.v === '('));
  const typo = (t, list, min = 4) => (t && t.t === 'id' && t.v.length >= min ? suggest(t.v, list, 1) : null);
  const expKw = (w, msg) => { if (isKw(w)) return nx(); const t = pk(); fail(msg || `Il manque ${w} ici (j’ai trouvé ${show(t)}).`, t.pos); };
  const expOp = (o, msg) => { if (isOp(o)) return nx(); const t = pk(); fail(msg || `Il manque « ${o} » ici (j’ai trouvé ${show(t)}).`, t.pos); };
  const ident = msg => { const t = pk(); if ((t.t === 'id' && !reserved(t)) || t.t === 'qid' || t.t === 'dq') { nx(); return t; } fail(msg, t.pos); };

  function leftover() {
    const t = pk(), p = prev();
    if (t.t === 'id' && STARTS.includes(t.u)) fail(`Il manque un point-virgule ; avant ${t.u} pour séparer les deux requêtes.`, t.pos);
    if (t.t === 'id' && (CLAUSES.includes(t.u) || ['INNER', 'LEFT'].includes(t.u))) fail(`${t.u} n’est pas à sa place. L’ordre est toujours : SELECT … FROM … JOIN … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT.`, t.pos);
    const s = typo(t, [...CLAUSES, 'AND', 'LIKE', 'BETWEEN', 'OFFSET']) || typo(t, ['DESC', 'ASC'], 3);
    if (s) fail(`Je ne comprends pas « ${t.v} ». Voulais-tu écrire ${s} ?`, t.pos);
    if (isVal(p) && startsVal(t)) fail(`Il manque quelque chose entre ${show(p)} et ${show(t)} : une virgule, un opérateur (=, >…) ou un mot comme AND ?`, t.pos);
    if (isOp(')')) fail('Parenthèse fermante ) en trop.', t.pos);
    fail(`Je ne comprends pas ${show(t)} à cet endroit.`, t.pos);
  }

  /* expressions */
  const expr = () => orE();
  function orE() { let a = andE(); while (isKw('OR')) { const t = nx(); a = { k: 'or', a, b: andE(), p: t.pos }; } return a; }
  function andE() { let a = notE(); while (isKw('AND')) { const t = nx(); a = { k: 'and', a, b: notE(), p: t.pos }; } return a; }
  function notE() { if (isKw('NOT')) { const t = nx(); return { k: 'not', e: notE(), p: t.pos }; } return cmpE(); }
  function cmpE() {
    let a = addE();
    for (;;) {
      const t = pk();
      if (t.t === 'op' && ['=', '==', '!=', '<>', '<', '>', '<=', '>='].includes(t.v)) {
        nx(); const op = t.v === '==' ? '=' : t.v === '!=' ? '<>' : t.v;
        if (pk().t === 'op' && ['=', '<', '>'].includes(pk().v)) fail(`Opérateur bizarre « ${t.v}${pk().v} » : on écrit =, <>, <, >, <= ou >=.`, t.pos);
        a = { k: 'cmp', op, a, b: addE(), p: t.pos }; continue;
      }
      if (isKw('IS')) {
        nx(); const not = !!acc('NOT');
        if (acc('NULL')) { a = { k: 'isnull', e: a, not, p: t.pos }; continue; }
        if (isKw('TRUE') || isKw('FALSE')) { const v = nx().u === 'TRUE' ? 1 : 0; a = { k: 'istrue', e: a, v, not, p: t.pos }; continue; }
        fail('Après IS, on écrit NULL ou NOT NULL : WHERE age IS NULL.', pk().pos);
      }
      let not = false;
      if (isKw('NOT') && (isKw('LIKE', 1) || isKw('IN', 1) || isKw('BETWEEN', 1))) { nx(); not = true; }
      if (acc('LIKE')) {
        const q = pk(), raw = src.slice(q.pos).split(/\s/)[0];
        if (q.t !== 'str' && q.t !== 'dq' && /[%_]/.test(raw) && !/^\w+\.\w+$/.test(raw)) fail(`Le motif de LIKE s’écrit entre apostrophes : LIKE '${raw.replace(/'/g, '')}'.`, q.pos);
        a = { k: 'like', e: a, pat: addE(), not, p: t.pos }; continue;
      }
      if (acc('IN')) {
        if (!isOp('(')) fail('Après IN, mets la liste entre parenthèses : IN (\'gris\', \'noir\').', pk().pos);
        nx();
        if (isKw('SELECT')) fail('Les sous-requêtes (un SELECT dans un SELECT) ne sont pas gérées dans ce bac à sable : utilise plutôt une jointure.', pk().pos);
        if (isOp(')')) fail('La liste après IN est vide.', pk().pos);
        const list = []; do list.push(expr()); while (accOp(','));
        if (!accOp(')')) { const q = pk(); if (startsVal(q)) fail(`Il manque une virgule entre ${show(prev())} et ${show(q)} dans la liste IN.`, q.pos); fail('Il manque la parenthèse fermante ) de la liste IN.', q.pos); }
        a = { k: 'in', e: a, list, not, p: t.pos }; continue;
      }
      if (acc('BETWEEN')) {
        const lo = addE();
        expKw('AND', 'BETWEEN s’écrit avec AND : age BETWEEN 2 AND 5.');
        a = { k: 'between', e: a, lo, hi: addE(), not, p: t.pos }; continue;
      }
      if (not) fail('NOT doit être suivi de LIKE, IN ou BETWEEN ici.', t.pos);
      return a;
    }
  }
  function addE() { let a = mulE(); for (;;) { const t = pk(); if (t.t === 'op' && (t.v === '+' || t.v === '-' || t.v === '||')) { nx(); a = { k: t.v === '||' ? 'cat' : 'bin', op: t.v, a, b: mulE(), p: t.pos }; } else return a; } }
  function mulE() { let a = unE(); for (;;) { const t = pk(); if (t.t === 'op' && (t.v === '*' || t.v === '/' || t.v === '%')) { nx(); a = { k: 'bin', op: t.v, a, b: unE(), p: t.pos }; } else return a; } }
  function unE() { const t = pk(); if (isOp('-')) { nx(); return { k: 'neg', e: unE(), p: t.pos }; } if (isOp('+')) { nx(); return unE(); } return prim(); }
  function prim() {
    const t = pk(), p = prev();
    if (t.t === 'num') { nx(); return { k: 'lit', v: t.v, p: t.pos }; }
    if (t.t === 'str') { nx(); return { k: 'lit', v: t.v, p: t.pos }; }
    if (t.t === 'dq') { nx(); return { k: 'dq', v: t.v, p: t.pos }; }
    if (isOp('?')) { nx(); return { k: 'param', i: nParam++, p: t.pos }; }
    if (isOp('(')) {
      nx();
      if (isKw('SELECT')) fail('Les sous-requêtes (un SELECT dans un SELECT) ne sont pas gérées dans ce bac à sable : utilise plutôt une jointure.', pk().pos);
      const e = expr();
      if (!accOp(')')) { const q = pk(); if (startsVal(q)) fail(`Il manque quelque chose entre ${show(prev())} et ${show(q)}.`, q.pos); fail('Il manque une parenthèse fermante ).', q.pos); }
      return e;
    }
    if (t.t === 'eof') fail(`La requête s’arrête trop tôt${p ? ` après ${show(p)}` : ''} : il manque une valeur ou une colonne.`, t.pos);
    if (isOp('*')) fail('L’étoile * toute seule ne s’utilise que juste après SELECT (ou dans COUNT(*)).', t.pos);
    if (t.t === 'qid') { nx(); return colAfter(t); }
    if (t.t === 'id') {
      if (t.u === 'NULL') { nx(); return { k: 'lit', v: null, p: t.pos }; }
      if (t.u === 'TRUE' || t.u === 'FALSE') { nx(); return { k: 'lit', v: t.u === 'TRUE' ? 1 : 0, p: t.pos }; }
      if (t.u === 'CASE') return caseE();
      if (t.u === 'SELECT' || t.u === 'EXISTS') fail('Les sous-requêtes ne sont pas gérées dans ce bac à sable : utilise plutôt une jointure.', t.pos);
      if (reserved(t)) {
        if (p && p.t === 'op' && p.v === ',') fail(`Virgule en trop juste avant ${t.u}.`, p.pos);
        fail(`Il manque une valeur ou une colonne avant ${t.u}${p ? ` (juste après ${show(p)})` : ''}.`, t.pos);
      }
      nx();
      if (isOp('(')) return call(t);
      return colAfter(t);
    }
    if (t.t === 'op' && t.v === ',' && p && p.t === 'op' && p.v === ',') fail('Deux virgules à la suite.', t.pos);
    if (t.t === 'op' && (t.v === ',' || t.v === ')' || t.v === ';')) fail(`Il manque une valeur ou une colonne avant ${show(t)}${p ? ` (après ${show(p)})` : ''}.`, t.pos);
    fail(`Je ne comprends pas ${show(t)} à cet endroit.`, t.pos);
  }
  function colAfter(t) {
    if (accOp('.')) {
      const c = pk();
      if (isOp('*')) fail(`${t.v}.* ne s’utilise que dans la liste juste après SELECT.`, c.pos);
      if (!((c.t === 'id') || c.t === 'qid' || c.t === 'dq')) fail(`Après « ${t.v}. », il faut un nom de colonne.`, c.pos);
      nx(); return { k: 'col', table: t.v, name: c.v, p: t.pos };
    }
    return { k: 'col', name: t.v, p: t.pos };
  }
  function caseE() {
    const t = nx(); const n = { k: 'case', whens: [], p: t.pos };
    if (!isKw('WHEN')) n.base = expr();
    if (!isKw('WHEN')) fail('CASE doit contenir au moins un WHEN … THEN ….', pk().pos);
    while (acc('WHEN')) { const c = expr(); expKw('THEN', 'Il manque THEN après la condition du WHEN.'); n.whens.push([c, expr()]); }
    if (acc('ELSE')) n.else = expr();
    expKw('END', 'Il manque END à la fin du CASE.');
    return n;
  }
  function call(t) {
    const name = t.u; nx();
    const closeMsg = `Il manque la parenthèse fermante ) de ${name}(…).`;
    if (AGG.has(name)) {
      if (accOp('*')) { if (name !== 'COUNT') fail(`${name}(*) n’existe pas : seul COUNT accepte l’étoile. Écris ${name}(colonne), par exemple ${name}(age).`, t.pos); expOp(')', closeMsg); return { k: 'agg', fn: name, star: true, p: t.pos }; }
      const distinct = !!acc('DISTINCT');
      if (isOp(')')) fail(`${name}() attend une colonne entre les parenthèses, par exemple ${name}(${name === 'COUNT' ? '*' : 'age'}).`, pk().pos);
      const e = expr();
      if (isOp(',')) fail(`${name}() n’accepte qu’une seule colonne.`, pk().pos);
      expOp(')', closeMsg);
      return { k: 'agg', fn: name, e, distinct, p: t.pos };
    }
    if (FR_FN[name]) fail(`${t.v}() n’existe pas en SQL : ${FR_FN[name]}`, t.pos);
    if (!SCALAR[name]) { const s = suggest(name, [...AGG, ...Object.keys(SCALAR)]); fail(`La fonction ${t.v}() n’existe pas${s ? ` : voulais-tu dire ${s}() ?` : ' (ou n’est pas gérée dans ce bac à sable).'}`, t.pos); }
    const args = [];
    if (!isOp(')')) do args.push(expr()); while (accOp(','));
    expOp(')', closeMsg);
    const [mn, mx] = SCALAR[name].n;
    if (args.length < mn || args.length > mx) fail(`${name}() attend ${mn === mx ? mn : mx === 99 ? 'au moins ' + mn : mn + ' ou ' + mx} valeur(s), pas ${args.length}.`, t.pos);
    return { k: 'fn', fn: name, args, p: t.pos };
  }

  /* SELECT */
  function select() {
    const st = nx();
    const q = { k: 'select', items: [], joins: [], groupBy: [], orderBy: [], p: st.pos };
    if (acc('DISTINCT')) q.distinct = true; else acc('ALL');
    if (isKw('FROM') || pk().t === 'eof' || isOp(';')) fail('Après SELECT, indique les colonnes à afficher (ou * pour toutes) : SELECT nom FROM chats.', pk().pos);
    for (;;) {
      q.items.push(selItem());
      if (!isOp(',')) break;
      const c = nx();
      if (isKw('FROM') || pk().t === 'eof') fail(`Virgule en trop juste avant ${show(pk())}.`, c.pos);
    }
    const t = pk();
    if (startsVal(t) && !isOp('(')) {
      const s = typo(t, ['FROM']);
      if (s) fail(`Je ne comprends pas « ${t.v} ». Voulais-tu écrire FROM ?`, t.pos);
      fail(`Il manque une virgule entre ${show(prev())} et ${show(t)}.`, t.pos);
    }
    if (acc('FROM')) {
      q.from = tableRef();
      for (;;) {
        if (accOp(',')) { q.joins.push({ type: 'cross', ref: tableRef() }); continue; }
        let type = null; const jt = pk();
        if (isKw('JOIN')) { nx(); type = 'inner'; }
        else if (isKw('INNER')) { nx(); expKw('JOIN', 'Après INNER, il faut JOIN : INNER JOIN refuges ON ….'); type = 'inner'; }
        else if (isKw('LEFT')) { nx(); acc('OUTER'); expKw('JOIN', 'Après LEFT, il faut JOIN : LEFT JOIN adoptions ON ….'); type = 'left'; }
        else if (isKw('CROSS')) { nx(); expKw('JOIN'); type = 'cross'; }
        else if (isKw('RIGHT') || isKw('FULL')) fail(`${jt.u} JOIN n’est pas géré dans ce bac à sable. Astuce : inverse l’ordre des deux tables et utilise LEFT JOIN, c’est équivalent.`, jt.pos);
        else if (isKw('NATURAL')) fail('NATURAL JOIN n’est pas géré ici (et il est déconseillé) : écris JOIN … ON … avec la condition complète.', jt.pos);
        else break;
        const ref = tableRef(); let on = null;
        if (type !== 'cross') {
          if (isKw('USING')) fail(`USING n’est pas géré ici : écris la condition complète, par exemple ON chats.refuge_id = refuges.id.`, pk().pos);
          if (!acc('ON')) fail(`Il manque la condition de jointure après ${type === 'left' ? 'LEFT ' : ''}JOIN ${ref.name} : ajoute ON table1.colonne = ${ref.alias || ref.name}.colonne.`, pk().pos);
          on = expr();
        }
        q.joins.push({ type, ref, on, p: jt.pos });
      }
    }
    if (acc('WHERE')) q.where = expr();
    if (isKw('GROUP')) { nx(); expKw('BY', 'Il manque BY : on écrit GROUP BY colonne.'); do q.groupBy.push(expr()); while (accOp(',')); }
    if (acc('HAVING')) q.having = expr();
    if (isKw('ORDER')) {
      nx(); expKw('BY', 'Il manque BY : on écrit ORDER BY colonne.');
      do { const e = expr(); let desc = false; if (acc('DESC')) desc = true; else acc('ASC'); q.orderBy.push({ e, desc }); } while (accOp(','));
    }
    if (acc('LIMIT')) { const a = expr(); if (accOp(',')) { q.offset = a; q.limit = expr(); } else { q.limit = a; if (acc('OFFSET')) q.offset = expr(); } }
    if (isKw('UNION')) fail('UNION n’est pas géré dans ce bac à sable.', pk().pos);
    return q;
  }
  function selItem() {
    const t = pk();
    if (isOp('*')) { nx(); return { star: true, p: t.pos }; }
    if ((t.t === 'id' || t.t === 'qid') && !reserved(t) && isOp('.', 1) && isOp('*', 2)) { nx(); nx(); nx(); return { star: true, table: t.v, p: t.pos }; }
    const e = expr();
    const text = src.slice(t.pos, prev().end);
    let alias = null, implicit = null;
    if (acc('AS')) {
      const a = pk();
      if (!(['qid', 'dq', 'str'].includes(a.t) || (a.t === 'id' && !reserved(a)))) fail('Après AS, il faut un nom pour la colonne (un alias), par exemple AS nb.', a.pos);
      nx(); alias = a.v;
    } else {
      const a = pk();
      if ((a.t === 'id' && !reserved(a)) || a.t === 'qid' || a.t === 'dq') {
        const s = typo(a, CLAUSES);
        if (s) fail(`Je ne comprends pas « ${a.v} ». Voulais-tu écrire ${s} ?`, a.pos);
        nx(); alias = a.v; implicit = a;
      }
    }
    return { e, text, alias, implicit, p: t.pos };
  }
  function tableRef() {
    const t = pk();
    if (isOp('(')) fail('Les sous-requêtes ne sont pas gérées dans ce bac à sable.', t.pos);
    if (!(t.t === 'id' || t.t === 'qid' || t.t === 'dq') || reserved(t)) fail(t.t === 'eof' ? 'Il manque le nom de la table.' : `Il manque le nom de la table (j’ai trouvé ${show(t)}).`, t.pos);
    nx();
    let alias = null;
    if (acc('AS')) alias = ident('Après AS, donne un petit nom à la table, par exemple AS c.').v;
    else if ((pk().t === 'id' && !reserved(pk())) || pk().t === 'qid') {
      const s = typo(pk(), [...CLAUSES, 'INNER', 'LEFT']);
      if (s) fail(`Je ne comprends pas « ${pk().v} ». Voulais-tu écrire ${s} ?`, pk().pos);
      alias = nx().v;
    }
    return { name: t.v, alias, p: t.pos };
  }

  /* INSERT / UPDATE / DELETE / CREATE / DROP */
  function insert() {
    const st = nx();
    expKw('INTO', 'Il manque INTO : on écrit INSERT INTO chats (colonnes…) VALUES (valeurs…).');
    const tt = ident('Il manque le nom de la table après INSERT INTO.');
    const q = { k: 'insert', table: tt.v, tp: tt.pos, cols: null, rows: null, p: st.pos };
    if (accOp('(')) {
      q.cols = [];
      for (;;) {
        const c = ident(`Dans la liste des colonnes, j’attends un nom de colonne (j’ai trouvé ${show(pk())}).`);
        q.cols.push({ name: c.v, p: c.pos });
        if (accOp(',')) continue;
        if (accOp(')')) break;
        const n = pk();
        if (startsVal(n)) fail(`Il manque une virgule entre ${show(prev())} et ${show(n)}.`, n.pos);
        fail('Il manque la parenthèse fermante ) après la liste des colonnes.', n.pos);
      }
    }
    if (acc('VALUES') || acc('VALUE')) {
      q.rows = [];
      do {
        expOp('(', 'Après VALUES, mets les valeurs entre parenthèses : VALUES (\'Paprika\', 2).');
        if (isOp(')')) fail('Parenthèses vides : mets les valeurs dedans.', pk().pos);
        const r = []; do r.push(expr()); while (accOp(','));
        if (!accOp(')')) { const n = pk(); if (startsVal(n)) fail(`Il manque une virgule entre ${show(prev())} et ${show(n)}.`, n.pos); fail('Il manque la parenthèse fermante ) à la fin des valeurs.', n.pos); }
        q.rows.push(r);
      } while (accOp(','));
    } else if (isKw('SELECT')) q.select = select();
    else { const s = typo(pk(), ['VALUES']); fail(s ? `Je ne comprends pas « ${pk().v} ». Voulais-tu écrire VALUES ?` : `Après INSERT INTO ${tt.v} (…), il faut VALUES (…).`, pk().pos); }
    return q;
  }
  function update() {
    const st = nx();
    const tt = ident('Il manque le nom de la table après UPDATE.');
    const q = { k: 'update', table: tt.v, tp: tt.pos, sets: [], p: st.pos };
    if (!acc('SET')) { const s = typo(pk(), ['SET']); fail(s ? `Je ne comprends pas « ${pk().v} ». Voulais-tu écrire SET ?` : `Il manque SET : UPDATE ${tt.v} SET colonne = valeur WHERE ….`, pk().pos); }
    do {
      const c = ident(`Après SET, j’attends un nom de colonne (j’ai trouvé ${show(pk())}).`);
      expOp('=', 'Dans SET, on écrit colonne = nouvelle valeur.');
      q.sets.push({ name: c.v, p: c.pos, e: expr() });
    } while (accOp(','));
    if (startsVal(pk()) && pk().t === 'id' && !typo(pk(), ['WHERE'])) fail(`Il manque une virgule entre deux modifications (avant ${show(pk())}).`, pk().pos);
    if (acc('WHERE')) q.where = expr();
    return q;
  }
  function del() {
    const st = nx();
    if (isOp('*')) fail('Pas d’étoile avec DELETE : on écrit DELETE FROM chats WHERE ….', pk().pos);
    expKw('FROM', 'Il manque FROM : on écrit DELETE FROM table WHERE condition.');
    const tt = ident('Il manque le nom de la table après DELETE FROM.');
    const q = { k: 'delete', table: tt.v, tp: tt.pos, p: st.pos };
    if (acc('WHERE')) q.where = expr();
    return q;
  }
  function create() {
    const st = nx();
    if (!acc('TABLE')) fail('Ce bac à sable ne sait créer que des tables : CREATE TABLE nom (…).', pk().pos);
    let ifNot = false;
    if (isKw('IF')) { nx(); expKw('NOT'); expKw('EXISTS'); ifNot = true; }
    const tt = ident('Il manque le nom de la nouvelle table.');
    const q = { k: 'create', table: tt.v, tp: tt.pos, cols: [], pk: [], fks: [], ifNot, p: st.pos };
    expOp('(', `Après CREATE TABLE ${tt.v}, ouvre une parenthèse pour lister les colonnes.`);
    do {
      if (isKw('PRIMARY')) { nx(); expKw('KEY'); expOp('('); do q.pk.push(ident('Nom de colonne attendu.').v); while (accOp(',')); expOp(')'); continue; }
      if (isKw('FOREIGN')) {
        nx(); expKw('KEY'); expOp('('); const c = ident('Nom de colonne attendu.').v; expOp(')');
        expKw('REFERENCES', 'Il manque REFERENCES table(colonne).'); const rt = ident('Nom de table attendu.').v; expOp('('); const rc = ident('Nom de colonne attendu.').v; expOp(')');
        q.fks.push({ col: c, table: rt, ref: rc }); continue;
      }
      if (isKw('UNIQUE') || isKw('CHECK') || isKw('CONSTRAINT')) fail(`${pk().u} au niveau de la table n’est pas géré dans ce bac à sable.`, pk().pos);
      const c = ident(`J’attends un nom de colonne (j’ai trouvé ${show(pk())}).`);
      const ty = pk();
      if (ty.t !== 'id') fail(`Il manque le type de la colonne ${c.v} (INTEGER, VARCHAR(50), DATE…).`, ty.pos);
      nx(); let type = ty.u, len = null;
      if (accOp('(')) { const nTok = nx(); if (nTok.t !== 'num') fail('Taille attendue, par exemple VARCHAR(50).', nTok.pos); len = nTok.v; type += '(' + len; if (accOp(',')) { type += ',' + nx().v; } expOp(')'); type += ')'; }
      if (!/^(INT|INTEGER|SMALLINT|BIGINT|TINYINT|SERIAL|TEXT|VARCHAR|CHAR|DATE|DATETIME|TIMESTAMP|BOOLEAN|BOOL|REAL|FLOAT|DOUBLE|DECIMAL|NUMERIC)(\(|$)/.test(type)) { const s = suggest(ty.v, ['INTEGER', 'VARCHAR', 'TEXT', 'DATE', 'BOOLEAN', 'DECIMAL']); fail(`Type inconnu « ${ty.v} »${s ? ` : voulais-tu dire ${s} ?` : '.'}`, ty.pos); }
      const col = { name: c.v, type, len: /CHAR/.test(type) ? len : null };
      for (;;) {
        if (isKw('PRIMARY')) { nx(); expKw('KEY'); col.pk = true; continue; }
        if (isKw('NOT')) { nx(); expKw('NULL', 'Après NOT, il faut NULL : NOT NULL.'); col.notNull = true; continue; }
        if (acc('NULL')) continue;
        if (acc('UNIQUE')) { col.unique = true; continue; }
        if (isKw('AUTO_INCREMENT') || isKw('AUTOINCREMENT')) { nx(); continue; }
        if (acc('DEFAULT')) { const v = prim(); if (v.k !== 'lit') fail('DEFAULT attend une valeur simple.', v.p); col.def = v.v; continue; }
        if (acc('REFERENCES')) { const rt = ident('Nom de table attendu.').v; expOp('('); const rc = ident('Nom de colonne attendu.').v; expOp(')'); col.ref = { table: rt, col: rc }; continue; }
        if (isKw('CHECK')) fail('CHECK n’est pas géré dans ce bac à sable.', pk().pos);
        break;
      }
      q.cols.push(col);
    } while (accOp(','));
    if (!accOp(')')) { const n = pk(); if (n.t === 'id') fail(`Il manque une virgule avant ${show(n)}.`, n.pos); fail('Il manque la parenthèse fermante ) à la fin de CREATE TABLE.', n.pos); }
    return q;
  }
  function drop() {
    const st = nx();
    expKw('TABLE', 'Ce bac à sable ne sait supprimer que des tables : DROP TABLE nom.');
    let ifEx = false; if (isKw('IF')) { nx(); expKw('EXISTS'); ifEx = true; }
    const tt = ident('Il manque le nom de la table.');
    return { k: 'drop', table: tt.v, tp: tt.pos, ifEx, p: st.pos };
  }

  const out = [];
  while (pk().t !== 'eof') {
    if (accOp(';')) continue;
    const t = pk(); let st;
    if (t.t === 'id' && t.u === 'SELECT') st = select();
    else if (t.t === 'id' && t.u === 'INSERT') st = insert();
    else if (t.t === 'id' && t.u === 'UPDATE') st = update();
    else if (t.t === 'id' && t.u === 'DELETE') st = del();
    else if (t.t === 'id' && t.u === 'CREATE') st = create();
    else if (t.t === 'id' && t.u === 'DROP') st = drop();
    else if (t.t === 'id' && (t.u === 'WITH' || t.u === 'ALTER' || t.u === 'TRUNCATE')) fail(`${t.u} n’est pas géré dans ce bac à sable.`, t.pos);
    else {
      const pv = prev();
      if (pv && pv.t === 'op' && pv.v === ';' && reserved(t)) fail(`Le point-virgule ; termine une requête : ici, il coupe la tienne en deux juste avant ${t.u}. Retire-le.`, pv.pos);
      const s = t.t === 'id' && !reserved(t) ? suggest(t.v, STARTS) : null;
      fail(`Une requête commence par SELECT, INSERT, UPDATE, DELETE ou CREATE${s ? ` : voulais-tu dire ${s} ?` : ` (j’ai trouvé ${show(t)}).`}`, t.pos);
    }
    st.nParams = nParam;
    out.push(st);
    if (pk().t === 'eof') break;
    if (!accOp(';')) leftover();
  }
  return out;
}

/* ---------- fonctions scalaires ---------- */
const S1 = f => v => (v === null ? null : f(v));
const SCALAR = {
  UPPER: { n: [1, 1], f: S1(v => String(v).toUpperCase()) },
  LOWER: { n: [1, 1], f: S1(v => String(v).toLowerCase()) },
  LENGTH: { n: [1, 1], f: S1(v => [...String(v)].length) },
  TRIM: { n: [1, 1], f: S1(v => String(v).trim()) },
  ABS: { n: [1, 1], f: S1(v => Math.abs(toNum(v))) },
  ROUND: { n: [1, 2], f: (v, d) => { if (v === null) return null; const k = Math.pow(10, d == null ? 0 : toNum(d)); return Math.round(toNum(v) * k) / k; } },
  COALESCE: { n: [1, 99], f: (...a) => { for (const v of a) if (v !== null) return v; return null; } },
  IFNULL: { n: [2, 2], f: (a, b) => (a === null ? b : a) },
  NULLIF: { n: [2, 2], f: (a, b) => (a !== null && b !== null && cmpVals(a, b) === 0 ? null : a) },
  CONCAT: { n: [1, 99], f: (...a) => (a.some(v => v === null) ? null : a.map(fmt).join('')) },
  SUBSTR: { n: [2, 3], f: (s, a, l) => { if (s === null) return null; const t = [...String(s)]; const st = toNum(a) - 1; return t.slice(Math.max(0, st), l == null ? undefined : Math.max(0, st) + toNum(l)).join(''); } },
  REPLACE: { n: [3, 3], f: (s, a, b) => (s === null ? null : String(s).split(String(a)).join(String(b))) },
  YEAR: { n: [1, 1], f: S1(v => { const m = /^(\d{4})-/.exec(String(v)); return m ? +m[1] : null; }) },
  MONTH: { n: [1, 1], f: S1(v => { const m = /^\d{4}-(\d{2})/.exec(String(v)); return m ? +m[1] : null; }) },
};
SCALAR.SUBSTRING = SCALAR.SUBSTR;

/* ---------- évaluation ---------- */
const likeRe = pat => new RegExp('^' + String(pat).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$', 'is');
function ev(n, env) {
  switch (n.k) {
    case 'lit': return n.v;
    case 'param': {
      if (!env.params || n.i >= env.params.length) fail(`Il manque une valeur pour le paramètre ? n° ${n.i + 1}.`, n.p);
      return normParam(env.params[n.i]);
    }
    case 'col': { const r = env.row ? env.row[n.si] : null; return r ? (r[n.cn] === undefined ? null : r[n.cn]) : null; }
    case 'alias': return env.out[n.i];
    case 'neg': { const v = toNum(ev(n.e, env)); return v === null ? null : -v; }
    case 'bin': {
      const a = toNum(ev(n.a, env)), b = toNum(ev(n.b, env));
      if (a === null || b === null) return null;
      switch (n.op) { case '+': return a + b; case '-': return a - b; case '*': return a * b; case '/': return b === 0 ? null : a / b; case '%': return b === 0 ? null : a % b; }
      return null;
    }
    case 'cat': { const a = ev(n.a, env), b = ev(n.b, env); return a === null || b === null ? null : fmt(a) + fmt(b); }
    case 'cmp': {
      const a = ev(n.a, env), b = ev(n.b, env);
      if (a === null || b === null) return null;
      const c = cmpVals(a, b);
      switch (n.op) { case '=': return B(c === 0); case '<>': return B(c !== 0); case '<': return B(c < 0); case '>': return B(c > 0); case '<=': return B(c <= 0); case '>=': return B(c >= 0); }
      return null;
    }
    case 'and': { const a = truth(ev(n.a, env)); if (a === 0) return 0; const b = truth(ev(n.b, env)); if (b === 0) return 0; return a === null || b === null ? null : 1; }
    case 'or': { const a = truth(ev(n.a, env)); if (a === 1) return 1; const b = truth(ev(n.b, env)); if (b === 1) return 1; return a === null || b === null ? null : 0; }
    case 'not': { const a = truth(ev(n.e, env)); return a === null ? null : 1 - a; }
    case 'isnull': { const v = ev(n.e, env); return B((v === null) !== n.not); }
    case 'istrue': { const v = truth(ev(n.e, env)); return B((v === n.v) !== n.not); }
    case 'like': {
      const v = ev(n.e, env), p = ev(n.pat, env);
      if (v === null || p === null) return null;
      return B(likeRe(p).test(fmt(v)) !== n.not);
    }
    case 'in': {
      const v = ev(n.e, env); if (v === null) return null;
      let sawNull = false;
      for (const x of n.list) { const w = ev(x, env); if (w === null) { sawNull = true; continue; } if (cmpVals(v, w) === 0) return B(!n.not); }
      return sawNull ? null : B(n.not);
    }
    case 'between': {
      const v = ev(n.e, env), lo = ev(n.lo, env), hi = ev(n.hi, env);
      if (v === null || lo === null || hi === null) return null;
      return B((cmpVals(v, lo) >= 0 && cmpVals(v, hi) <= 0) !== n.not);
    }
    case 'case': {
      const base = n.base ? ev(n.base, env) : undefined;
      for (const [c, r] of n.whens) {
        if (n.base) { const w = ev(c, env); if (base !== null && w !== null && cmpVals(base, w) === 0) return ev(r, env); }
        else if (truth(ev(c, env)) === 1) return ev(r, env);
      }
      return n.else ? ev(n.else, env) : null;
    }
    case 'fn': return SCALAR[n.fn].f(...n.args.map(a => ev(a, env)));
    case 'agg': {
      const g = env.group || [];
      if (n.star) return g.length;
      let vals = [];
      for (const r of g) { const v = ev(n.e, { row: r, params: env.params }); if (v !== null) vals.push(v); }
      if (n.distinct) { const seen = new Set(); vals = vals.filter(v => { const k = typeof v + ':' + v; if (seen.has(k)) return false; seen.add(k); return true; }); }
      switch (n.fn) {
        case 'COUNT': return vals.length;
        case 'SUM': return vals.length ? vals.reduce((s, v) => s + toNum(v), 0) : null;
        case 'AVG': return vals.length ? vals.reduce((s, v) => s + toNum(v), 0) / vals.length : null;
        case 'MIN': return vals.length ? vals.reduce((m, v) => (cmpVals(v, m) < 0 ? v : m)) : null;
        case 'MAX': return vals.length ? vals.reduce((m, v) => (cmpVals(v, m) > 0 ? v : m)) : null;
      }
    }
  }
  fail('Expression non gérée.', n.p);
}
const kids = n => [n.a, n.b, n.e, n.pat, n.lo, n.hi, n.base, n.else, ...(n.args || []), ...(n.list || []), ...((n.whens || []).flat())].filter(Boolean);
const hasAgg = n => !!n && (n.k === 'agg' || kids(n).some(hasAgg));
const sig = n => JSON.stringify(n, (k, v) => (k === 'p' || k === 'label' ? undefined : v));

/* ---------- résolution des noms (colonnes, alias) ---------- */
const colOf = (t, name) => t.columns.find(c => lc(c.name) === lc(name));
function bind(n, sc) {
  switch (n.k) {
    case 'dq': {
      const hit = sc.sources.some(s => colOf(s.t, n.v));
      return hit ? bind({ k: 'col', name: n.v, p: n.p }, sc) : { k: 'lit', v: n.v, p: n.p };
    }
    case 'col': return resolveCol(n, sc);
    case 'agg': {
      if (sc.inAgg) fail(`On ne peut pas mettre une fonction d’agrégat dans une autre (${n.fn} dans un autre calcul de groupe).`, n.p);
      if (!sc.aggOk) {
        if (sc.ctx === 'WHERE') fail(`${n.fn}() ne peut pas aller dans WHERE : WHERE filtre les lignes une par une, avant le calcul des groupes. Utilise HAVING (après GROUP BY).`, n.p);
        fail(`${n.fn}() n’est pas permis dans ${sc.ctx}.`, n.p);
      }
      return Object.assign({}, n, { e: n.e ? bind(n.e, Object.assign({}, sc, { inAgg: true, mode: sc.mode === 'first' ? 'none' : sc.mode })) : undefined });
    }
    default: {
      const m = Object.assign({}, n);
      for (const k of ['a', 'b', 'e', 'pat', 'lo', 'hi', 'base', 'else']) if (m[k]) m[k] = bind(m[k], sc);
      if (m.args) m.args = m.args.map(x => bind(x, sc));
      if (m.list) m.list = m.list.map(x => bind(x, sc));
      if (m.whens) m.whens = m.whens.map(([c, r]) => [bind(c, sc), bind(r, sc)]);
      if (n.k === 'cmp' && (m.a.k === 'lit' && m.a.v === null || m.b.k === 'lit' && m.b.v === null)) sc.warn(`« ${n.op === '=' ? '= NULL' : '<> NULL'} » ne trouve jamais rien : en SQL, on teste l’absence de valeur avec IS NULL (ou IS NOT NULL).`);
      if (n.k === 'like' && m.pat.k === 'lit' && typeof m.pat.v === 'string' && !/[%_]/.test(m.pat.v)) sc.warn(`LIKE '${m.pat.v}' sans % ni _ cherche le texte exact (comme =). Pour « commence par », écris par exemple LIKE '${m.pat.v}%'.`);
      return m;
    }
  }
}
function aliasIdx(name, sc) { return (sc.names || []).findIndex(it => it.alias && lc(it.alias) === lc(name)); }
function resolveCol(n, sc) {
  const S = sc.sources;
  if (!n.table && sc.mode === 'first') { const a = aliasIdx(n.name, sc); if (a >= 0) return { k: 'alias', i: a, p: n.p }; }
  if (n.table) {
    const si = S.findIndex(s => lc(s.alias) === lc(n.table));
    if (si < 0) {
      const viaName = S.find(x => lc(x.t.name) === lc(n.table));
      if (viaName) fail(`Tu as renommé la table ${viaName.t.name} en « ${viaName.alias} » : écris ${viaName.alias}.${n.name}.`, n.p);
      if (sc.db.tables.has(lc(n.table))) fail(`La table ${n.table} n’est pas dans la requête : ajoute-la dans le FROM ou avec un JOIN.`, n.p);
      const s = suggest(n.table, S.map(x => x.alias));
      fail(`Je ne connais pas « ${n.table} » dans ${n.table}.${n.name}${s ? ` : voulais-tu dire ${s}.${n.name} ?` : '.'}`, n.p);
    }
    const col = colOf(S[si].t, n.name);
    if (!col) {
      const other = S.find(x => colOf(x.t, n.name));
      if (other) fail(`La colonne ${n.name} n’est pas dans ${S[si].alias} mais dans ${other.alias} : écris ${other.alias}.${n.name}.`, n.p);
      const s = suggest(n.name, S[si].t.columns.map(c => c.name));
      fail(`La colonne « ${n.name} » n’existe pas dans ${S[si].t.name}.${s ? ` Voulais-tu dire « ${s} » ?` : ` Ses colonnes : ${S[si].t.columns.map(c => c.name).join(', ')}.`}`, n.p);
    }
    return { k: 'col', si, cn: col.name, p: n.p };
  }
  const hits = [];
  S.forEach((s, si) => { const c = colOf(s.t, n.name); if (c) hits.push({ si, c }); });
  if (hits.length === 1) return { k: 'col', si: hits[0].si, cn: hits[0].c.name, p: n.p };
  if (hits.length > 1) fail(`La colonne « ${n.name} » est ambiguë : elle existe dans ${hits.map(h => S[h.si].alias).join(' et dans ')}. Précise laquelle : ${hits.map(h => S[h.si].alias + '.' + h.c.name).join(' ou ')}.`, n.p);
  if (sc.mode === 'fallback') { const a = aliasIdx(n.name, sc); if (a >= 0) return { k: 'alias', i: a, p: n.p }; }
  if (sc.mode === 'forbid' && aliasIdx(n.name, sc) >= 0) fail(`« ${n.name} » est un alias défini dans SELECT : WHERE ne le connaît pas encore (WHERE est calculé avant SELECT). Répète le calcul, ou utilise HAVING si c’est un COUNT, AVG….`, n.p);
  if (sc.ctx === 'VALUES') fail(`« ${n.name} » n’est pas une valeur : un texte s’écrit entre apostrophes, '${n.name}'.`, n.p);
  if (!S.length) fail(`« ${n.name} » : je ne sais pas d’où vient cette colonne. As-tu oublié FROM table ?`, n.p);
  const all = [...new Set(S.flatMap(s => s.t.columns.map(c => c.name)))];
  const s = suggest(n.name, all);
  const elsewhere = [...sc.db.tables.values()].find(t => colOf(t, n.name));
  let msg = `La colonne « ${n.name} » n’existe pas${S.length === 1 ? ` dans ${S[0].t.name}` : ''}.`;
  if (s) msg += ` Voulais-tu dire « ${s} » ?`;
  else if (elsewhere) msg += ` Elle se trouve dans la table ${elsewhere.name} : il faut l’ajouter avec un JOIN.`;
  else msg += ` Si c’est un texte, mets-le entre apostrophes : '${n.name}'.`;
  fail(msg, n.p);
}
function ungrouped(n, G, S) {
  if (!n) return null;
  const s = sig(n);
  if (G.some(g => sig(g) === s)) return null;
  if (n.k === 'agg' || n.k === 'alias' || n.k === 'lit' || n.k === 'param') return null;
  if (n.k === 'col') {
    const pk = S[n.si].t.pk;
    return G.some(g => g.k === 'col' && g.si === n.si && (g.cn === n.cn || (pk.length === 1 && pk[0] === g.cn))) ? null : n;
  }
  for (const c of kids(n)) { const u = ungrouped(c, G, S); if (u) return u; }
  return null;
}

/* ---------- types et contraintes ---------- */
const typeCat = t => (/INT|SERIAL/.test(t) ? 'int' : /REAL|FLOAT|DOUBLE|DEC|NUMERIC/.test(t) ? 'real' : /BOOL/.test(t) ? 'bool' : /DATE|TIME/.test(t) ? 'date' : 'text');
function coerce(t, c, v, off) {
  if (v === null || v === undefined) return null;
  const cat = typeCat(c.type);
  const who = `La colonne ${c.name}`;
  if (cat === 'int' || cat === 'real') {
    let x = v;
    if (typeof x === 'string') { if (!numLike(x)) fail(`${who} attend un nombre, pas '${v}'.`, off); x = +x; }
    if (cat === 'int' && !Number.isInteger(x)) fail(`${who} attend un nombre entier, pas ${v}.`, off);
    return x;
  }
  if (cat === 'bool') {
    if (v === 1 || v === 0) return v;
    if (typeof v === 'string' && /^(1|0|true|false)$/i.test(v)) return /^(1|true)$/i.test(v) ? 1 : 0;
    fail(`${who} est un booléen : mets 1 (vrai) ou 0 (faux), ou TRUE / FALSE.`, off);
  }
  if (cat === 'date') {
    if (typeof v === 'number') fail(`${who} attend une date entre apostrophes, au format 'AAAA-MM-JJ' (sans apostrophes, 2026-12-09 est une soustraction !).`, off);
    const m = /^(\d{4})-(\d{2})-(\d{2})([ T]\d{2}:\d{2}(:\d{2})?)?$/.exec(v);
    if (!m || +m[2] < 1 || +m[2] > 12 || +m[3] < 1 || +m[3] > 31) fail(`${who} attend une date au format 'AAAA-MM-JJ', par exemple '2026-12-09' (j’ai reçu '${v}').`, off);
    return v;
  }
  const s = typeof v === 'number' ? fmt(v) : String(v);
  if (c.len && [...s].length > c.len) fail(`${who} accepte ${c.len} caractères maximum : '${s.slice(0, 20)}…' est trop long.`, off);
  return s;
}
const descRow = (t, r) => t.pk.map(k => `${k} = ${quote(r[k])}`).join(', ');
function checkRow(db, t, row, others, off) {
  for (const c of t.columns) {
    if (row[c.name] === null && (c.notNull || t.pk.includes(c.name))) fail(t.pk.includes(c.name) ? `La clé primaire ${c.name} ne peut pas être vide.` : `La colonne ${c.name} ne peut pas être vide (NOT NULL) : donne-lui une valeur.`, off);
    if (c.unique && row[c.name] !== null && others.some(r => r[c.name] === row[c.name])) fail(`La valeur ${quote(row[c.name])} existe déjà dans ${t.name}.${c.name}, qui doit être unique (UNIQUE).`, off);
    if (c.ref && row[c.name] !== null) {
      const rt = db.tables.get(lc(c.ref.table));
      const pool = rt === t ? others.concat([row]) : rt ? rt.rows : [];
      if (!pool.some(r => r[c.ref.col] === row[c.name])) fail(`Contrainte de clé étrangère : ${t.name}.${c.name} = ${quote(row[c.name])} ne correspond à aucune ligne de ${c.ref.table} (aucun ${c.ref.table}.${c.ref.col} = ${quote(row[c.name])}).`, off);
    }
  }
  if (t.pk.length && others.some(r => t.pk.every(k => r[k] === row[k]))) fail(`Il existe déjà une ligne avec ${descRow(t, row)} dans ${t.name} : une clé primaire doit être unique.`, off);
}
function checkRefs(db, t, oldRows, keepRows, off, verb) {
  for (const ot of db.tables.values()) for (const c of ot.columns) {
    if (!c.ref || lc(c.ref.table) !== lc(t.name)) continue;
    const pool = ot === t ? keepRows : ot.rows;
    for (const r of oldRows) {
      const v = r[c.ref.col];
      const users = pool.filter(x => x[c.name] !== null && x[c.name] === v);
      if (users.length) fail(`Impossible de ${verb} : ${users.length} ligne${users.length > 1 ? 's' : ''} de ${ot.name} ${users.length > 1 ? 'font' : 'fait'} référence à ${t.name}.${c.ref.col} = ${quote(v)} (contrainte de clé étrangère ${ot.name}.${c.name}). Modifie ou supprime d’abord ${users.length > 1 ? 'ces lignes' : 'cette ligne'} de ${ot.name}.`, off);
    }
  }
}
const plural = (n, w) => `${n} ligne${n > 1 ? 's' : ''} ${w}${n > 1 ? 's' : ''}`;

/* ---------- base de données ---------- */
class Database {
  constructor(def) { this.tables = new Map(); if (def) this.load(def); }
  load(def) {
    for (const td of def.tables) {
      const t = { name: td.name, columns: td.columns.map(c => ({ name: c.name, type: c.type, len: (/CHAR\((\d+)\)/.exec(c.type) || [])[1] ? +/CHAR\((\d+)\)/.exec(c.type)[1] : null, notNull: !!c.notNull, unique: !!c.unique, ref: c.ref ? { table: c.ref.split('.')[0], col: c.ref.split('.')[1] } : null, def: c.def })), pk: td.columns.filter(c => c.pk).map(c => c.name), rows: [] };
      t.rows = (td.rows || []).map(r => Array.isArray(r) ? Object.fromEntries(t.columns.map((c, i) => [c.name, r[i] === undefined ? null : r[i]])) : Object.assign({}, r));
      this.tables.set(lc(t.name), t);
    }
    return this;
  }
  clone() {
    const d = new Database();
    for (const [k, t] of this.tables) d.tables.set(k, Object.assign({}, t, { columns: t.columns.map(c => Object.assign({}, c)), pk: t.pk.slice(), rows: t.rows.map(r => Object.assign({}, r)) }));
    return d;
  }
  table(name, off) {
    const t = this.tables.get(lc(name));
    if (t) return t;
    const names = [...this.tables.values()].map(x => x.name);
    const s = suggest(name, names);
    fail(`La table « ${name} » n’existe pas.${s ? ` Voulais-tu dire « ${s} » ?` : ` Tables disponibles : ${names.join(', ')}.`}`, off);
  }
  schema() {
    return [...this.tables.values()].map(t => ({ name: t.name, count: t.rows.length, columns: t.columns.map(c => ({ name: c.name, type: c.type, pk: t.pk.includes(c.name), ref: c.ref ? c.ref.table + '.' + c.ref.col : null, notNull: c.notNull })) }));
  }
  exec(sql, params) {
    try {
      const stmts = parse(String(sql || ''));
      if (!stmts.length) fail('La requête est vide. Essaie par exemple : SELECT * FROM chats;', 0);
      return stmts.map(st => this.run(st, params || []));
    } catch (e) {
      if (e instanceof SqlError && e.off != null) { const before = String(sql).slice(0, e.off).split('\n'); e.line = before.length; e.col = before[before.length - 1].length + 1; }
      throw e;
    }
  }
  query(sql, params) { const r = this.exec(sql, params); return r[r.length - 1]; }
  run(st, params) {
    const W = []; const warn = m => { if (!W.includes(m)) W.push(m); };
    let r;
    switch (st.k) {
      case 'select': r = this.select(st, params, warn); break;
      case 'insert': r = this.insert(st, params, warn); break;
      case 'update': r = this.update(st, params, warn); break;
      case 'delete': r = this.del(st, params, warn); break;
      case 'create': r = this.create(st); break;
      case 'drop': r = this.drop(st); break;
    }
    r.warnings = W;
    return r;
  }
  select(q, params, warn) {
    const sources = [];
    const add = ref => {
      const t = this.table(ref.name, ref.p);
      const alias = ref.alias || t.name;
      if (sources.some(s => lc(s.alias) === lc(alias))) fail(`La table ${t.name} apparaît deux fois : donne un alias différent à la seconde (… JOIN ${t.name} AS ${t.name.slice(0, 1)}2 ON …).`, ref.p);
      sources.push({ alias, t });
    };
    const base = { db: this, sources, names: [], warn };
    if (q.from) add(q.from);
    const joins = [];
    for (const j of q.joins) {
      add(j.ref);
      joins.push({ type: j.type, on: j.on ? bind(j.on, Object.assign({}, base, { sources: sources.slice(), mode: 'none', ctx: 'ON' })) : null });
    }
    const items = [];
    for (const it of q.items) {
      if (it.star) {
        if (!sources.length) fail('SELECT * a besoin d’une table : SELECT * FROM chats.', it.p);
        let list = sources.map((s, si) => [s, si]);
        if (it.table) {
          const si = sources.findIndex(s => lc(s.alias) === lc(it.table));
          if (si < 0) { const via = sources.find(s => lc(s.t.name) === lc(it.table)); fail(via ? `Tu as renommé ${via.t.name} en « ${via.alias} » : écris ${via.alias}.*` : `La table ${it.table} n’est pas dans la requête.`, it.p); }
          list = [[sources[si], si]];
        }
        for (const [s, si] of list) for (const c of s.t.columns) items.push({ node: { k: 'col', si, cn: c.name }, name: c.name });
        continue;
      }
      if (it.implicit && sources.some(s => colOf(s.t, it.alias))) fail(`Il manque sûrement une virgule entre « ${it.text} » et « ${it.alias} ». (Sans virgule, ${it.alias} devient le nouveau nom de la colonne ${it.text}. Si c’est voulu, écris ${it.text} AS ${it.alias}.)`, it.implicit.pos);
      const node = bind(it.e, Object.assign({}, base, { mode: 'none', ctx: 'SELECT', aggOk: true }));
      items.push({ node, name: it.alias || (node.k === 'col' && it.e.k === 'col' ? node.cn : it.text), alias: it.alias });
    }
    base.names = items;
    const where = q.where ? bind(q.where, Object.assign({}, base, { mode: 'forbid', ctx: 'WHERE' })) : null;
    const subAlias = n => (n.k === 'alias' ? items[n.i].node : n);
    const G = q.groupBy.map(e => {
      if (e.k === 'lit' && Number.isInteger(e.v)) { const it = items[e.v - 1]; if (!it) fail(`GROUP BY ${e.v} : il n’y a que ${items.length} colonne(s) dans le SELECT.`, e.p); return it.node; }
      const g = subAlias(bind(e, Object.assign({}, base, { mode: 'fallback', ctx: 'GROUP BY' })));
      if (hasAgg(g)) fail('On ne peut pas regrouper (GROUP BY) sur un COUNT, AVG… : regroupe sur une colonne.', e.p);
      return g;
    });
    const having = q.having ? bind(q.having, Object.assign({}, base, { mode: 'fallback', ctx: 'HAVING', aggOk: true })) : null;
    const order = q.orderBy.map(o => {
      if (o.e.k === 'lit' && Number.isInteger(o.e.v)) { if (o.e.v < 1 || o.e.v > items.length) fail(`ORDER BY ${o.e.v} : il n’y a que ${items.length} colonne(s) dans le SELECT.`, o.e.p); return { node: { k: 'alias', i: o.e.v - 1 }, desc: o.desc }; }
      return { node: bind(o.e, Object.assign({}, base, { mode: 'first', ctx: 'ORDER BY', aggOk: true })), desc: o.desc };
    });
    const grouped = G.length > 0 || !!having || items.some(i => hasAgg(i.node)) || order.some(o => hasAgg(o.node));
    if (grouped) {
      const check = (n, where) => {
        const u = ungrouped(n, G, sources);
        if (!u) return;
        const name = sources.length > 1 ? sources[u.si].alias + '.' + u.cn : u.cn;
        if (!G.length) fail(`Tu mélanges une colonne (${name}) et un calcul sur un groupe de lignes (COUNT, AVG…). Ajoute GROUP BY ${name}, ou retire ${name} du ${where}.`, u.p);
        fail(`La colonne ${name} doit être dans le GROUP BY, ou dans une fonction comme COUNT(), AVG(), MAX()… (sinon, quelle valeur afficher pour tout le groupe ?)`, u.p);
      };
      items.forEach(i => check(i.node, 'SELECT'));
      if (having) check(having, 'HAVING');
      order.forEach(o => check(o.node, 'ORDER BY'));
    }
    const constInt = (e, what) => {
      const v = ev(bind(e, { db: this, sources: [], names: [], warn, mode: 'none', ctx: what }), { params });
      if (typeof v !== 'number' || !Number.isInteger(v) || v < 0) fail(`${what} attend un nombre entier positif (j’ai reçu ${fmt(v)}).`, e.p);
      return v;
    };
    const limit = q.limit ? constInt(q.limit, 'LIMIT') : null;
    const offset = q.offset ? constInt(q.offset, 'OFFSET') : 0;

    // FROM + JOIN
    let rows = q.from ? sources[0].t.rows.map(r => [r]) : [[]];
    joins.forEach((j, k) => {
      const t = sources[k + 1].t, next = [];
      for (const row of rows) {
        let matched = false;
        for (const r2 of t.rows) {
          const cand = row.concat([r2]);
          if (j.type === 'cross' || truth(ev(j.on, { row: cand, params })) === 1) { next.push(cand); matched = true; }
        }
        if (!matched && j.type === 'left') next.push(row.concat([null]));
      }
      rows = next;
    });
    if (where) rows = rows.filter(r => truth(ev(where, { row: r, params })) === 1);
    if (where && !rows.length) caseHint(where, sources, warn);
    let units;
    if (grouped) {
      const groups = new Map();
      if (!G.length) groups.set('', rows);
      else for (const r of rows) {
        const key = JSON.stringify(G.map(g => { const v = ev(g, { row: r, params }); return typeof v === 'number' ? ['n', v] : v; }));
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(r);
      }
      units = [...groups.values()].map(g => ({ row: g[0] || null, group: g }));
    } else units = rows.map(r => ({ row: r, group: null }));
    let res = [];
    for (const u of units) {
      const env = { row: u.row, group: u.group, params };
      env.out = items.map(it => ev(it.node, env));
      if (having && truth(ev(having, env)) !== 1) continue;
      res.push({ out: env.out, keys: order.map(o => ev(o.node, env)) });
    }
    if (q.distinct) { const seen = new Set(); res = res.filter(r => { const k = JSON.stringify(r.out.map(v => (typeof v === 'number' ? ['n', v] : v))); if (seen.has(k)) return false; seen.add(k); return true; }); }
    if (order.length) res.sort((a, b) => { for (let i = 0; i < order.length; i++) { const c = sortCmp(a.keys[i], b.keys[i]); if (c) return order[i].desc ? -c : c; } return 0; });
    res = res.slice(offset, limit === null ? undefined : offset + limit);
    return { type: 'select', columns: items.map(i => i.name), rows: res.map(r => r.out) };
  }
  insert(q, params, warn) {
    const t = this.table(q.table, q.tp);
    let cols = t.columns;
    if (q.cols) {
      cols = q.cols.map(c => { const col = colOf(t, c.name); if (!col) { const s = suggest(c.name, t.columns.map(x => x.name)); fail(`La colonne « ${c.name} » n’existe pas dans ${t.name}.${s ? ` Voulais-tu dire « ${s} » ?` : ` Ses colonnes : ${t.columns.map(x => x.name).join(', ')}.`}`, c.p); } return col; });
      const dup = cols.find((c, i) => cols.indexOf(c) !== i); if (dup) fail(`La colonne ${dup.name} est citée deux fois.`, q.tp);
    }
    let valueRows;
    if (q.select) valueRows = this.select(q.select, params, warn).rows.map(r => r.map(v => ({ v, p: q.tp })));
    else valueRows = q.rows.map(r => r.map(e => ({ v: ev(bind(e, { db: this, sources: [], names: [], warn, mode: 'none', ctx: 'VALUES' }), { params }), p: e.p })));
    const fresh = [];
    valueRows.forEach(vals => {
      if (vals.length !== cols.length) fail(`${cols.length} colonne${cols.length > 1 ? 's' : ''} mais ${vals.length} valeur${vals.length > 1 ? 's' : ''} : il en faut autant de chaque côté.${q.cols ? '' : ` (La table ${t.name} a ${t.columns.length} colonnes : ${t.columns.map(c => c.name).join(', ')}. Astuce : précise les colonnes, INSERT INTO ${t.name} (nom, …) VALUES (…).)`}`, q.tp);
      const row = {};
      for (const c of t.columns) row[c.name] = c.def !== undefined ? c.def : null;
      cols.forEach((c, i) => { row[c.name] = coerce(t, c, vals[i].v, vals[i].p); });
      if (t.pk.length === 1 && row[t.pk[0]] === null && typeCat(colOf(t, t.pk[0]).type) === 'int') {
        const k = t.pk[0]; row[k] = t.rows.concat(fresh).reduce((m, r) => Math.max(m, typeof r[k] === 'number' ? r[k] : 0), 0) + 1;
      }
      checkRow(this, t, row, t.rows.concat(fresh), q.tp);
      fresh.push(row);
    });
    t.rows.push(...fresh);
    return { type: 'write', changes: fresh.length, message: `${plural(fresh.length, 'ajoutée')} dans ${t.name}.`, table: t.name };
  }
  update(q, params, warn) {
    const t = this.table(q.table, q.tp);
    const sc = { db: this, sources: [{ alias: t.name, t }], names: [], warn, mode: 'none', ctx: 'SET' };
    const sets = q.sets.map(s => {
      const col = colOf(t, s.name);
      if (!col) { const sg = suggest(s.name, t.columns.map(x => x.name)); fail(`La colonne « ${s.name} » n’existe pas dans ${t.name}.${sg ? ` Voulais-tu dire « ${sg} » ?` : ''}`, s.p); }
      return { col, e: bind(s.e, sc), p: s.p };
    });
    const where = q.where ? bind(q.where, Object.assign({}, sc, { ctx: 'WHERE' })) : null;
    const hit = t.rows.filter(r => !where || truth(ev(where, { row: [r], params })) === 1);
    const changed = new Map();
    for (const r of hit) { const nr = Object.assign({}, r); for (const s of sets) nr[s.col.name] = coerce(t, s.col, ev(s.e, { row: [r], params }), s.p); changed.set(r, nr); }
    const next = t.rows.map(r => changed.get(r) || r);
    for (const [old, nr] of changed) checkRow(this, t, nr, next.filter(x => x !== nr), q.tp);
    const keyMoved = [...changed].filter(([o, n]) => t.columns.some(c => o[c.name] !== n[c.name] && this.isReferenced(t, c.name)));
    if (keyMoved.length) checkRefs(this, t, keyMoved.map(([o]) => o), next, q.tp, 'modifier cette clé');
    t.rows = next;
    if (!where && t.rows.length > 1) warn(`UPDATE sans WHERE : toutes les lignes de ${t.name} (${hit.length}) ont été modifiées ! En vrai, c’est souvent une catastrophe.`);
    return { type: 'write', changes: hit.length, message: `${plural(hit.length, 'modifiée')} dans ${t.name}.`, table: t.name };
  }
  isReferenced(t, col) { for (const ot of this.tables.values()) for (const c of ot.columns) if (c.ref && lc(c.ref.table) === lc(t.name) && lc(c.ref.col) === lc(col)) return true; return false; }
  del(q, params, warn) {
    const t = this.table(q.table, q.tp);
    const where = q.where ? bind(q.where, { db: this, sources: [{ alias: t.name, t }], names: [], warn, mode: 'none', ctx: 'WHERE' }) : null;
    const gone = t.rows.filter(r => !where || truth(ev(where, { row: [r], params })) === 1);
    const keep = t.rows.filter(r => !gone.includes(r));
    checkRefs(this, t, gone, keep, q.tp, 'supprimer');
    t.rows = keep;
    if (!where && gone.length > 1) warn(`DELETE sans WHERE : toute la table ${t.name} a été vidée (${gone.length} lignes) ! Toujours écrire le WHERE en premier.`);
    return { type: 'write', changes: gone.length, message: `${plural(gone.length, 'supprimée')} de ${t.name}.`, table: t.name };
  }
  create(q) {
    if (this.tables.has(lc(q.table))) { if (q.ifNot) return { type: 'write', changes: 0, message: `La table ${q.table} existe déjà (rien à faire).` }; fail(`La table ${q.table} existe déjà.`, q.tp); }
    if (!q.cols.length) fail('Une table a besoin d’au moins une colonne.', q.tp);
    const names = new Set();
    for (const c of q.cols) { if (names.has(lc(c.name))) fail(`La colonne ${c.name} est déclarée deux fois.`, q.tp); names.add(lc(c.name)); }
    const t = { name: q.table, columns: q.cols.map(c => ({ name: c.name, type: c.type, len: c.len, notNull: !!c.notNull, unique: !!c.unique, ref: c.ref || null, def: c.def })), pk: [], rows: [] };
    t.pk = q.pk.length ? q.pk : q.cols.filter(c => c.pk).map(c => c.name);
    for (const k of t.pk) if (!colOf(t, k)) fail(`PRIMARY KEY (${k}) : cette colonne n’existe pas.`, q.tp);
    for (const f of q.fks) { const c = colOf(t, f.col); if (!c) fail(`FOREIGN KEY (${f.col}) : cette colonne n’existe pas.`, q.tp); c.ref = { table: f.table, col: f.ref }; }
    for (const c of t.columns) if (c.ref) {
      const rt = lc(c.ref.table) === lc(t.name) ? t : this.tables.get(lc(c.ref.table));
      if (!rt) fail(`REFERENCES ${c.ref.table} : cette table n’existe pas.`, q.tp);
      const rc = colOf(rt, c.ref.col); if (!rc) fail(`REFERENCES ${c.ref.table}(${c.ref.col}) : cette colonne n’existe pas.`, q.tp);
      c.ref = { table: rt.name, col: rc.name };
    }
    this.tables.set(lc(t.name), t);
    return { type: 'write', changes: 0, message: `Table ${t.name} créée (${t.columns.length} colonnes).`, table: t.name };
  }
  drop(q) {
    const t = this.tables.get(lc(q.table));
    if (!t) { if (q.ifEx) return { type: 'write', changes: 0, message: 'Rien à supprimer.' }; this.table(q.table, q.tp); }
    for (const ot of this.tables.values()) if (ot !== t) for (const c of ot.columns) if (c.ref && lc(c.ref.table) === lc(t.name)) fail(`Impossible de supprimer ${t.name} : la table ${ot.name} y fait référence (clé étrangère ${ot.name}.${c.name}).`, q.tp);
    this.tables.delete(lc(t.name));
    return { type: 'write', changes: 0, message: `Table ${t.name} supprimée.` };
  }
}
// Aucun résultat avec col = 'Texte' alors que 'texte' existe : on prévient (majuscules / espaces).
function caseHint(where, sources, warn) {
  const walk = n => {
    if (!n) return;
    if (n.k === 'cmp' && n.op === '=') {
      const [c, l] = n.a.k === 'col' && n.b.k === 'lit' ? [n.a, n.b] : n.b.k === 'col' && n.a.k === 'lit' ? [n.b, n.a] : [];
      if (c && typeof l.v === 'string') {
        const v = sources[c.si].t.rows.map(r => r[c.cn]).find(x => typeof x === 'string' && x !== l.v && fold(x).trim() === fold(l.v).trim());
        if (v !== undefined) warn(`Aucun résultat. Attention : la base contient '${v}', pas '${l.v}'. Pour SQL, ce n’est pas le même texte (majuscules, accents ou espaces).`);
      }
    }
    kids(n).forEach(walk);
  };
  walk(where);
}

/* ---------- comparer deux résultats (exercices) ---------- */
function sameResult(got, exp, opt = {}) {
  if (!got || got.type !== 'select') return { ok: false, cols: false, rows: false, msg: 'Ta dernière requête doit être un SELECT qui affiche un résultat.' };
  const key = v => (v === null ? 'N' : typeof v === 'number' ? 'n' + (Math.round(v * 1e6) / 1e6) : numLike(v) ? 'n' + (+v) : 's' + v);
  const nm = s => lc(String(s).replace(/^.*\./, '')).trim();
  let rows = got.rows, cols = got.columns;
  if (cols.length !== exp.columns.length) return { ok: false, cols: false, rows: false, msg: `Ton résultat a ${cols.length} colonne${cols.length > 1 ? 's' : ''}, on en attend ${exp.columns.length} (${exp.columns.join(', ')}).` };
  // colonnes dans un autre ordre ? on les remet dans l'ordre attendu si les noms correspondent
  const en = exp.columns.map(nm), gn = cols.map(nm);
  if (en.join() !== gn.join() && new Set(en).size === en.length && en.every(n => gn.includes(n))) { const idx = en.map(n => gn.indexOf(n)); rows = rows.map(r => idx.map(i => r[i])); cols = idx.map(i => cols[i]); }
  const namesOk = cols.map(nm).join('|') === en.join('|');
  if (opt.names && !namesOk) return { ok: false, cols: false, rows: false, msg: `Les colonnes doivent s’appeler : ${exp.columns.join(', ')} (tu as : ${got.columns.join(', ')}). Pense à AS pour renommer.` };
  const g = rows.map(r => r.map(key).join('\u0001')), e = exp.rows.map(r => r.map(key).join('\u0001'));
  if (g.length !== e.length) return { ok: false, cols: true, rows: false, msg: `Ton résultat a ${g.length} ligne${g.length > 1 ? 's' : ''}, on en attend ${e.length}.` };
  const sorted = a => a.slice().sort();
  const sameSet = sorted(g).join('\u0002') === sorted(e).join('\u0002');
  if (!sameSet) return { ok: false, cols: true, rows: false, msg: 'Le bon nombre de lignes, mais pas les bonnes valeurs. Vérifie tes conditions et tes colonnes.' };
  if (opt.ordered && g.join('\u0002') !== e.join('\u0002')) return { ok: false, cols: true, rows: true, order: false, msg: 'Les bonnes lignes… mais pas dans le bon ordre. Regarde ton ORDER BY (ASC ou DESC ?).' };
  return { ok: true, cols: true, rows: true, order: true, msg: '' };
}

/* ---------- la base « refuge » ---------- */
const REFUGE = { tables: [
  { name: 'refuges', columns: [
    { name: 'id', type: 'INTEGER', pk: true }, { name: 'nom', type: 'VARCHAR(60)', notNull: true }, { name: 'ville', type: 'VARCHAR(60)', notNull: true }, { name: 'capacite', type: 'INTEGER' }],
    rows: [[1, 'Les Moustaches', 'Lyon', 40], [2, 'Patte Blanche', 'Nantes', 25], [3, 'Le Grenier à chats', 'Lille', 30]] },
  { name: 'chats', columns: [
    { name: 'id', type: 'INTEGER', pk: true }, { name: 'nom', type: 'VARCHAR(40)', notNull: true }, { name: 'couleur', type: 'VARCHAR(30)' }, { name: 'age', type: 'INTEGER' },
    { name: 'sexe', type: 'CHAR(1)' }, { name: 'refuge_id', type: 'INTEGER', ref: 'refuges.id' }, { name: 'date_arrivee', type: 'DATE' }, { name: 'adopte', type: 'BOOLEAN', notNull: true, def: 0 }],
    rows: [
      [1, 'Yuna', 'écaille', 3, 'F', 1, '2026-03-14', 0],
      [2, 'Plume', 'blanc', 5, 'M', 1, '2025-11-02', 1],
      [3, 'Ulysse', 'siamois', 2, 'M', 2, '2026-06-20', 0],
      [4, 'Grisette', 'tigré', 1, 'F', 3, '2026-09-05', 0],
      [5, 'Moustache', 'tigré', 8, 'M', 2, '2025-07-18', 1],
      [6, 'Pistache', 'tigré', 4, 'F', 3, '2026-01-10', 0],
      [7, 'Réglisse', 'noir', 2, 'F', 2, '2026-08-01', 0],
      [8, 'Tofu', 'blanc', 6, 'M', 1, '2025-12-12', 1],
      [9, 'Cannelle', 'roux', 1, 'F', 2, '2026-10-03', 0],
      [10, 'Olive', 'tricolore', 7, 'F', 1, '2025-09-25', 1],
      [11, 'Pompon', 'blanc', null, 'M', 3, '2026-11-15', 0],
      [12, 'Zéphyr', 'gris', 3, 'M', 1, '2026-02-27', 1],
      [13, 'Praline', 'crème', 10, 'F', 3, '2025-05-30', 1],
      [14, 'Sushi', 'noir et blanc', 4, 'M', 2, '2026-04-08', 0],
      [15, 'Mochi', 'gris', 2, 'F', 3, '2026-07-22', 0],
      [16, 'Gribouille', 'tigré', 12, 'M', 1, '2024-12-03', 0],
      [17, 'Nougat', 'roux', 5, 'M', 3, '2026-05-16', 1],
      [18, 'Luna', 'noir', null, 'F', 2, '2026-11-28', 0],
    ] },
  { name: 'adoptants', columns: [
    { name: 'id', type: 'INTEGER', pk: true }, { name: 'prenom', type: 'VARCHAR(40)', notNull: true }, { name: 'nom', type: 'VARCHAR(40)', notNull: true }, { name: 'ville', type: 'VARCHAR(60)' }, { name: 'email', type: 'VARCHAR(80)', unique: true }],
    rows: [
      [1, 'Inès', 'Martin', 'Lyon', 'ines.martin@mail.test'],
      [2, 'Hugo', 'Bernard', 'Nantes', 'hugo.bernard@mail.test'],
      [3, 'Chloé', 'Petit', 'Lyon', 'chloe.petit@mail.test'],
      [4, 'Malik', 'Durand', 'Lille', 'malik.durand@mail.test'],
      [5, 'Sarah', 'Leroy', 'Villeurbanne', 'sarah.leroy@mail.test'],
      [6, 'Paul', 'Moreau', 'Lille', 'paul.moreau@mail.test'],
    ] },
  { name: 'adoptions', columns: [
    { name: 'id', type: 'INTEGER', pk: true }, { name: 'chat_id', type: 'INTEGER', notNull: true, unique: true, ref: 'chats.id' }, { name: 'adoptant_id', type: 'INTEGER', notNull: true, ref: 'adoptants.id' }, { name: 'date_adoption', type: 'DATE', notNull: true }],
    rows: [
      [1, 2, 1, '2026-01-15'],
      [2, 5, 2, '2025-09-03'],
      [3, 8, 3, '2026-02-20'],
      [4, 10, 5, '2025-11-30'],
      [5, 12, 1, '2026-05-09'],
      [6, 13, 4, '2025-08-21'],
      [7, 17, 4, '2026-07-04'],
    ] },
] };

let shared = null;
const api = {
  Database, SqlError, parse, tokenize, sameResult, fmt, suggest,
  refuge: () => new Database(REFUGE),
  shared: () => shared || (shared = new Database(REFUGE)),
  resetShared: () => (shared = new Database(REFUGE)),
  REFUGE,
};
if (root && root.PB) root.PB.sql = api;
if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
