/* Pattes & Balises — moteur : état, rendu, éditeur, exercices.
   Le contenu (chapitres, jeux, lexique) s'enregistre via PB.chapter / PB.terms / PB.memo / PB.widget. */
(function () {
'use strict';
const PB = window.PB = {
  chapters: [], glossary: [], memos: [], widgets: {}, assets: {},
};

/* ---------------- utilitaires ---------------- */
const esc = PB.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pick = a => a[Math.floor(Math.random() * a.length)];
PB.$ = $; PB.$$ = $$; PB.pick = pick;

/* ---------------- enregistrement du contenu ---------------- */
PB.chapter = def => { PB.chapters.push(def); PB.chapters.sort((a, b) => (a.order ?? 99) - (b.order ?? 99)); };
PB.terms = list => { PB.glossary.push(...list); };
PB.memo = m => { PB.memos.push(m); };
PB.widget = (name, fn) => { PB.widgets[name] = fn; };

/* ---------------- progression (localStorage) ---------------- */
const KEY = 'pattes-balises.v1';
let S;
function loadStore() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { s = null; }
  s = s && typeof s === 'object' ? s : {};
  for (const k of ['lessons', 'ex', 'quiz', 'code', 'games']) if (!s[k] || typeof s[k] !== 'object') s[k] = {};
  return s;
}
S = loadStore();
let saveT;
const save = PB.save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }, 120); };
PB.state = () => S;
PB.resetAll = () => { S = { lessons: {}, ex: {}, quiz: {}, code: {}, games: {} }; try { localStorage.removeItem(KEY); } catch (e) { } };
PB.gameState = (id, val) => { if (val !== undefined) { S.games[id] = val; save(); } return S.games[id] || null; };

/* ---------------- les chats : Yuna (mascotte), Plume, Grisette, Ulysse et les figurants ---------------- */
const O = '#2a1a33';
const FUR = {
  tortie: { fur: '#ffffff', fur2: '#f2a35e', fur3: '#b5895f', stripe: '#7a5a43', belly: '#f5f2f8', eye: '#e8b04a', kind: 'tortie' },
  blanc: { fur: '#ffffff', stripe: null, belly: '#f5f2f8', kind: 'long' },
  tigre: { fur: '#b3adbd', stripe: '#6f677c', belly: '#f1eef5', eye: '#a8d86e', kind: 'tabby' },
  siamois: { fur: '#f1e2cf', stripe: null, belly: '#f9f1e6', point: '#3d2b2f', eye: '#5cc0f5', ink: '#f1e2cf', kind: 'point' },
  orange: { fur: '#ff9a52', stripe: '#e8692c', belly: '#ffe9d6' },
  gris: { fur: '#b9b3c4', stripe: '#8d859b', belly: '#f1eef5' },
  noir: { fur: '#4a3d55', stripe: '#2f2538', belly: '#cfc4d8', eye: '#ffd84d', ink: '#efe6f3' },
  creme: { fur: '#ffd8a8', stripe: '#f0b37a', belly: '#fff5e8' }
};
PB.CATS = { yuna: 'tortie', plume: 'blanc', grisette: 'tigre', ulysse: 'siamois' };
let catN = 0;
PB.cat = (mood = '', opt = {}) => {
  const f = FUR[opt.fur] || FUR.tortie, k = f.kind, n = ++catN;
  const fur = f.fur, belly = f.belly, st = f.stripe, pt = f.point;
  const inkL = f.inkL || f.ink || O, inkR = f.ink || O;
  const sideR = pt || fur, sideL = pt || fur;
  const earL = k === 'tortie' ? f.fur3 : sideL, earR = k === 'tortie' ? f.fur2 : sideR;
  const S = `stroke="${O}" stroke-width="4"`;
  const eye = (x, y, rx, ry) => f.eye
    ? `<ellipse cx="${x}" cy="${y}" rx="${rx + .5}" ry="${ry + .5}" fill="${f.eye}" stroke="${O}" stroke-width="2.5"/><ellipse cx="${x}" cy="${y}" rx="${rx * .6}" ry="${ry * .82}" fill="${O}"/><circle cx="${x + 3}" cy="${y - 5}" r="3" fill="#fff"/>`
    : `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${O}"/><circle cx="${x + 3}" cy="${y - 5}" r="3.5" fill="#fff"/>`;
  const tail = k === 'long'
    ? `<path d="M144 198 C206 198 208 124 176 108 C164 102 154 112 160 124 C148 122 148 138 158 142 C146 148 150 162 158 162 C146 170 150 182 140 186 Z" fill="${fur}" ${S} stroke-linejoin="round"/><path d="M180 134 q6 10 2 22 M170 150 q4 8 0 16" fill="none" stroke="#d9d3df" stroke-width="3.5" stroke-linecap="round"/>`
    : `<path d="M150 196 C196 190 196 138 172 122 C164 117 156 124 162 132 C178 150 172 178 146 182 Z" fill="${k === 'tortie' ? f.fur3 : pt || fur}" ${S} stroke-linejoin="round"/>${st ? `<path d="M178 140 l-12 6 M183 156 l-13 3${k === 'tabby' ? ' M180 172 l-12 -1' : ''}" stroke="${st}" stroke-width="5" stroke-linecap="round"/>` : ''}`;
  const body = opt.head ? '' : `<g class="tail">${tail}</g>
  <ellipse cx="100" cy="172" rx="60" ry="46" fill="${fur}" ${S}/>
  ${k === 'tabby' ? `<path d="M45 158 q9 5 17 1 M43 175 q9 5 17 1 M155 158 q-9 5 -17 1 M157 175 q-9 5 -17 1" fill="none" stroke="${st}" stroke-width="5" stroke-linecap="round"/>` : ''}
  <ellipse cx="100" cy="182" rx="32" ry="30" fill="${belly}"/>
  ${k === 'long' ? `<path d="M64 146 C66 170 80 178 86 166 C90 184 106 186 108 170 C114 184 128 178 128 164 C134 172 140 160 136 146 Z" fill="${fur}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>` : ''}
  ${k === 'tortie' ? `<path d="M72 148 C74 166 84 172 90 162 C94 176 106 176 110 162 C116 172 126 166 128 148 Z" fill="${fur}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>` : ''}`;
  const bow = k === 'tortie' && !opt.head ? `<path d="M100 160 L84 151 L84 169 Z M100 160 L116 151 L116 169 Z" fill="#f6dfc4" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="160" r="5" fill="#f6dfc4" stroke="${O}" stroke-width="3"/>` : '';
  return `<svg class="cat ${mood ? 'm-' + mood : ''} ${opt.cls || ''}" viewBox="${opt.head ? '24 10 152 150' : '0 0 200 222'}" role="img" aria-label="${esc(opt.label || 'Yuna, la chatte mascotte')}">
  ${body}
  ${k === 'long' ? `<path d="M40 90 L19 99 L33 107 L16 120 L35 124 L24 139 L54 134 Z M160 90 L181 99 L167 107 L184 120 L165 124 L176 139 L146 134 Z" fill="${fur}" ${S} stroke-linejoin="round"/>` : ''}
  <path d="M44 74 L50 20 L90 50 Z" fill="${earL}" ${S} stroke-linejoin="round"/>
  <path d="M156 74 L150 20 L110 50 Z" fill="${earR}" ${S} stroke-linejoin="round"/>
  <path d="M55 58 L57 34 L76 49 Z M145 58 L143 34 L124 49 Z" fill="${pt ? '#8a6068' : '#ffb0c4'}"/>
  <ellipse cx="100" cy="98" rx="68" ry="56" fill="${fur}" ${S}/>
  ${k === 'tortie' ? `<clipPath id="ch${n}"><ellipse cx="100" cy="98" rx="66" ry="54"/></clipPath><g clip-path="url(#ch${n})"><path d="M26 112 C38 108 46 98 52 86 C62 82 78 84 90 78 C94 66 92 52 96 38 L26 38 Z" fill="${f.fur3}"/><path d="M106 38 C108 50 106 62 114 72 C126 80 142 78 152 84 C158 92 166 96 176 98 L176 38 Z" fill="${f.fur2}"/><path d="M44 70 l12 5 M54 56 l10 8 M70 48 l6 11" fill="none" stroke="${st}" stroke-width="5" stroke-linecap="round"/></g>` : ''}
  ${k === 'point' ? `<clipPath id="ch${n}"><ellipse cx="100" cy="98" rx="66" ry="54"/></clipPath><g clip-path="url(#ch${n})"><ellipse cx="100" cy="110" rx="44" ry="38" fill="${pt}"/></g>` : ''}
  ${k === 'long' ? `<path d="M90 47 l5 -11 l5 8 l5 -8 l5 11" fill="${fur}" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/>` : ''}
  ${st && k !== 'tortie' ? `<path d="M100 44 v16 M86 46 l3 14 M114 46 l-3 14" stroke="${st}" stroke-width="6" stroke-linecap="round"/>
  <path d="M33 96 h14 M35 108 l13 -3 M167 96 h-14 M165 108 l-13 -3" stroke="${st}" stroke-width="5" stroke-linecap="round"/>` : ''}
  <ellipse cx="100" cy="124" rx="26" ry="18" fill="${pt ? '#5b4347' : belly}"/>
  <g class="eyes-open">${eye(74, 100, 9, 11)}${eye(126, 100, 9, 11)}</g>
  <g class="lids"><ellipse cx="74" cy="100" rx="11.5" ry="13.5" fill="${sideL}"/><ellipse cx="126" cy="100" rx="11.5" ry="13.5" fill="${sideR}"/></g>
  <g class="eyes-happy" fill="none" stroke-width="5" stroke-linecap="round"><path d="M64 104 q10 -14 20 0" stroke="${inkL}"/><path d="M116 104 q10 -14 20 0" stroke="${inkR}"/></g>
  <g class="eyes-oops" fill="none" stroke-width="5" stroke-linecap="round"><path d="M66 92 l14 9 l-14 9" stroke="${inkL}"/><path d="M134 92 l-14 9 l14 9" stroke="${inkR}"/></g>
  <g class="eyes-think">${eye(78, 94, 8, 10)}${eye(130, 94, 8, 10)}</g>
  <circle cx="58" cy="118" r="9" fill="#ff8fab" opacity=".55"/><circle cx="142" cy="118" r="9" fill="#ff8fab" opacity=".55"/>
  <path d="M94 114 h12 l-6 7 Z" fill="${pt ? '#c98a95' : '#ff6f91'}" stroke="${O}" stroke-width="2.5" stroke-linejoin="round"/>
  <path class="mouth" d="M88 124 q6 7 12 0 q6 7 12 0" fill="none" stroke="${pt ? f.ink : O}" stroke-width="3.5" stroke-linecap="round"/>
  <path class="mouth-open" d="M88 123 q12 20 24 0 Z" fill="#ff6f91" stroke="${pt ? f.ink : O}" stroke-width="3.5" stroke-linejoin="round"/>
  <path d="M40 120 l-26 -4 M42 128 l-24 6 M160 120 l26 -4 M158 128 l24 6" stroke="${k === 'long' ? '#8d859b' : O}" stroke-width="2.5" stroke-linecap="round" opacity=".7"/>
  ${opt.head ? '' : `<ellipse cx="78" cy="212" rx="17" ry="10" fill="${pt || belly}" ${S}/><ellipse cx="122" cy="212" rx="17" ry="10" fill="${pt || belly}" ${S}/>`}
  ${bow}${opt.extra || ''}</svg>`;
};
PB.paw = (fill = 'var(--tang)', cls = 'paw') => `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true"><g fill="${fill}" stroke="#2a1a33" stroke-width="2"><ellipse cx="20" cy="27" rx="10" ry="8.5"/><ellipse cx="8.5" cy="17" rx="4.2" ry="5.2"/><ellipse cx="15.5" cy="9.5" rx="4.2" ry="5.4"/><ellipse cx="24.5" cy="9.5" rx="4.2" ry="5.4"/><ellipse cx="31.5" cy="17" rx="4.2" ry="5.2"/></g></svg>`;
const heart = c => `<svg viewBox="0 0 24 24"><path d="M12 21 C5 15 2 12 2 8 a5 5 0 0 1 10 -1 a5 5 0 0 1 10 1 c0 4 -3 7 -10 13Z" fill="${c}" stroke="#2a1a33" stroke-width="1.5"/></svg>`;
const ring = (pct, col = 'var(--mint)') => { const r = 42, c = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--line)" stroke-width="13"/>${pct > 0 ? `<circle cx="50" cy="50" r="${r}" fill="none" stroke="${col}" stroke-width="13" stroke-linecap="round" stroke-dasharray="${(c * pct).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 50 50)"/>` : ''}</svg>`; };
PB.ring = ring;

/* images utilisables dans les exercices : <img src="yuna.png"> */
const svgURI = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
const square = (bg, inner) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240"><rect width="240" height="240" fill="${bg}"/>${inner}</svg>`;
const catIn = fur => PB.cat('', { fur }).replace(/<svg class="[^"]*"/, '<svg x="20" y="14" width="200" height="222"').replace(/role="img" aria-label="[^"]*"/, '')
  .replace(/<g class="(lids|eyes-happy|eyes-oops|eyes-think)"[\s\S]*?<\/g>/g, '').replace(/<path class="mouth-open"[^>]*\/>/, '');
PB.assets['yuna.png'] = svgURI(square('#ffe0cc', catIn('tortie').replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')));
PB.assets['plume.jpg'] = svgURI(square('#dfe8f5', catIn('blanc').replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')));
PB.assets['ulysse.jpg'] = svgURI(square('#dff5ea', catIn('siamois').replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')));
PB.assets['grisette.jpg'] = svgURI(square('#fff0c9', catIn('tigre').replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')));
PB.assets['chat.jpg'] = svgURI(square('#e8e4f2', catIn('gris').replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')));
PB.assets['pelote.png'] = svgURI(square('#fff0f4', '<circle cx="120" cy="124" r="70" fill="#ff8fab" stroke="#2a1a33" stroke-width="6"/><path d="M62 96 q58 20 116 0 M54 128 q66 30 132 0 M70 162 q50 18 100 0 M92 58 q-20 66 10 134 M140 58 q24 70 -8 134" fill="none" stroke="#d9476f" stroke-width="5"/><path d="M180 170 q30 20 20 50" fill="none" stroke="#d9476f" stroke-width="5" stroke-linecap="round"/>'));
PB.assets['croquettes.png'] = svgURI(square('#e8f4ff', '<path d="M40 130 h160 l-18 70 h-124 Z" fill="#6ec6ff" stroke="#2a1a33" stroke-width="6" stroke-linejoin="round"/><g fill="#c9814a" stroke="#2a1a33" stroke-width="4"><circle cx="80" cy="120" r="16"/><circle cx="112" cy="112" r="16"/><circle cx="146" cy="118" r="16"/><circle cx="96" cy="96" r="14"/><circle cx="130" cy="92" r="14"/></g><path d="M40 130 h160" stroke="#2a1a33" stroke-width="6"/>'));
PB.assets['logo.png'] = svgURI(square('#ff7a45', '<g transform="translate(20 20) scale(5)">' + PB.paw('#fff').replace(/<\/?svg[^>]*>/g, '') + '</g>'));

/* ---------------- coloration syntaxique ---------------- */
const tok = (c, s) => `<span class="tok-${c}">${esc(s)}</span>`;
const JS_KW = new Set('const let var function return if else for while do break continue new class this true false null undefined typeof instanceof in of async await try catch finally throw switch case default import export from extends super delete void yield static get set'.split(' '));
function hlJS(src) {
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|(`(?:\\[\s\S]|\$\{[^}]*\}|[^`\\])*`?|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)|(\s+)|([\s\S])/g;
  let out = '', m, prev = '';
  while ((m = re.exec(src))) {
    if (m[1]) out += tok('c', m[1]);
    else if (m[2]) out += tok('s', m[2]);
    else if (m[3]) out += tok('n', m[3]);
    else if (m[4]) {
      const w = m[4], after = src.slice(re.lastIndex).match(/^\s*\(/);
      if (JS_KW.has(w)) out += tok('k', w);
      else if (prev === '.') out += tok(after ? 'f' : 'p', w);
      else if (after) out += tok('f', w);
      else out += tok('v', w);
    }
    else if (m[5]) out += m[5];
    else out += tok('x', m[6]);
    if (!m[5]) prev = m[0];
  }
  return out;
}
function hlCSS(src) {
  const re = /(\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\])*"?|'(?:\\.|[^'\\])*'?)|(@[\w-]+)|(#[0-9a-fA-F]{3,8}\b)|(-?\d*\.?\d+(?:px|em|rem|%|vh|vw|fr|s|ms|deg|ch|vmin|vmax)?)|([\w-]+)|(\s+)|([\s\S])/g;
  let out = '', m, mode = 'sel', depthQ = false;
  while ((m = re.exec(src))) {
    const t = m[0];
    if (m[1]) { out += tok('c', t); continue; }
    if (m[7]) { out += t; continue; }
    if (m[8]) {
      if (t === '{') { mode = 'prop'; out += tok('x', t); continue; }
      if (t === '}') { mode = 'decide'; out += tok('x', t); continue; }
      if (t === ';') { if (mode === 'val') mode = 'prop'; out += tok('x', t); continue; }
      if (t === ':' && mode === 'prop') { mode = 'val'; out += tok('x', t); continue; }
    }
    if (mode === 'decide' || mode === 'prop') {
      // propriété ou sélecteur imbriqué (dans @media) ?
      const rest = src.slice(m.index);
      const iB = rest.indexOf('{'), iS = rest.search(/[;}]/);
      if (iB !== -1 && (iS === -1 || iB < iS)) mode = 'sel';
      else if (mode === 'decide') mode = 'prop';
    }
    if (m[3]) { out += tok('k', t); continue; }
    if (mode === 'sel') out += (m[8] ? tok('x', t) : tok('t', t));
    else if (mode === 'prop') out += m[6] ? tok('p', t) : tok('x', t);
    else {
      if (m[2]) out += tok('s', t);
      else if (m[4] || m[5]) out += tok('n', t);
      else if (m[6]) out += tok(/^(important)$/.test(t) ? 'k' : 'a', t);
      else out += tok('x', t);
    }
  }
  return out;
}
function hlHTML(src) {
  let out = '', i = 0;
  const re = /<!--[\s\S]*?(?:-->|$)|<!doctype[^>]*>?|<\/?[a-zA-Z][\w-]*(?:\s+[^\s=>\/]+(?:\s*=\s*(?:"[^"]*"?|'[^']*'?|[^\s>]+))?)*\s*\/?>?/gi;
  let m;
  while ((m = re.exec(src))) {
    out += esc(src.slice(i, m.index));
    const t = m[0];
    if (t.startsWith('<!--')) out += tok('c', t);
    else if (/^<!doctype/i.test(t)) out += tok('k', t);
    else {
      const parts = t.match(/^(<\/?)([\w-]+)([\s\S]*?)(\/?>)?$/);
      out += tok('t', parts[1] + parts[2]);
      out += (parts[3] || '').replace(/([^\s=]+)(\s*=\s*)?("[^"]*"?|'[^']*'?|[^\s>]+)?|(\s+)/g, (all, n, eq, v, sp) => sp ? sp : tok('a', n) + (eq ? tok('x', eq) : '') + (v ? tok('s', v) : ''));
      if (parts[4]) out += tok('t', parts[4]);
      const name = parts[2].toLowerCase();
      if (parts[1] === '<' && (name === 'style' || name === 'script')) {
        const close = src.toLowerCase().indexOf('</' + name, re.lastIndex);
        const end = close === -1 ? src.length : close;
        out += (name === 'style' ? hlCSS : hlJS)(src.slice(re.lastIndex, end));
        re.lastIndex = end;
      }
    }
    i = re.lastIndex;
  }
  return out + esc(src.slice(i));
}
const SQL_KW = new Set('select from where and or not order by group having join inner left right outer full on as insert into values update set delete create table drop alter add primary key foreign references int integer varchar text date boolean float decimal limit offset desc asc count sum avg min max distinct null is like in between unique default auto_increment serial constraint index view union all exists case when then else end'.split(' '));
function hlSQL(src) {
  const re = /(--[^\n]*)|('(?:''|[^'])*'?|"[^"]*"?)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][\w]*)|(\s+)|([\s\S])/g;
  let out = '', m;
  while ((m = re.exec(src))) {
    if (m[1]) out += tok('c', m[1]); else if (m[2]) out += tok('s', m[2]); else if (m[3]) out += tok('n', m[3]);
    else if (m[4]) out += SQL_KW.has(m[4].toLowerCase()) ? tok('k', m[4]) : tok(src.slice(re.lastIndex).match(/^\s*\(/) ? 'f' : 'v', m[4]);
    else if (m[5]) out += m[5]; else out += tok('x', m[6]);
  }
  return out;
}
const GEN_KW = new Set('def class return if elif else for while in import from as print echo function public private protected static void int float double string String bool boolean char var let const val fun func fn new true false True False null None nil this self try catch except finally throw raise package namespace use struct impl mut pub match main println printf include using std cout endl console log foreach and or not is lambda'.split(' '));
function hlGeneric(src) {
  const re = /(\/\/[^\n]*|#(?![\w-]*\s*\{)[^\n]*|\/\*[\s\S]*?(?:\*\/|$)|--[^\n]*)|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`[^`]*`?)|(\b\d+(?:\.\d+)?\b)|(\$?[A-Za-z_][\w]*)|(\s+)|([\s\S])/g;
  let out = '', m;
  while ((m = re.exec(src))) {
    if (m[1]) out += tok('c', m[1]); else if (m[2]) out += tok('s', m[2]); else if (m[3]) out += tok('n', m[3]);
    else if (m[4]) out += GEN_KW.has(m[4]) ? tok('k', m[4]) : (src.slice(re.lastIndex).match(/^\s*\(/) ? tok('f', m[4]) : tok('v', m[4]));
    else if (m[5]) out += m[5]; else out += tok('x', m[6]);
  }
  return out;
}
const hl = PB.hl = (code, lang) => {
  code = String(code ?? '');
  switch ((lang || '').toLowerCase()) {
    case 'html': case 'xml': case 'vue': case 'jsx': return lang === 'jsx' ? hlJSX(code) : hlHTML(code);
    case 'css': return hlCSS(code);
    case 'js': case 'javascript': case 'ts': case 'typescript': case 'json': return hlJS(code);
    case 'sql': return hlSQL(code);
    case 'text': case 'txt': case '': return esc(code);
    default: return hlGeneric(code);
  }
};
function hlJSX(src) { // JS + balises
  return src.split(/(<\/?[A-Za-z][^<>]*>)/g).map((p, i) => i % 2 ? hlHTML(p) : hlJS(p)).join('');
}
PB.LANG_NAMES = { html: 'HTML', css: 'CSS', js: 'JavaScript', javascript: 'JavaScript', sql: 'SQL', json: 'JSON', py: 'Python', python: 'Python', php: 'PHP', java: 'Java', c: 'C', cpp: 'C++', cs: 'C#', ts: 'TypeScript', jsx: 'JSX (React)', vue: 'Vue', text: 'Texte', bash: 'Terminal', asm: 'Assembleur', go: 'Go', rust: 'Rust', swift: 'Swift', kotlin: 'Kotlin', ruby: 'Ruby', http: 'HTTP' };

/* ---------------- éditeur de code (textarea + calque coloré) ---------------- */
PB.editor = (host, opt = {}) => {
  const lang = opt.lang || 'html';
  host.innerHTML = `<div class="ed ${opt.readOnly ? 'ro' : ''}"><pre aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" ${opt.readOnly ? 'readonly' : ''} aria-label="${esc(opt.label || 'Éditeur ' + (PB.LANG_NAMES[lang] || lang))}"></textarea></div>`;
  const pre = $('pre', host), ta = $('textarea', host);
  ta.style.webkitTextFillColor = 'transparent';
  const paint = () => { pre.innerHTML = hl(ta.value, lang) + '\n '; };
  ta.value = opt.value || '';
  paint();
  const minH = (opt.minLines || 5) * 23 + 24;
  pre.style.minHeight = minH + 'px';
  const insert = txt => { ta.focus(); if (!document.execCommand('insertText', false, txt)) { ta.setRangeText(txt, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); } };
  ta.addEventListener('input', () => { paint(); opt.onInput && opt.onInput(ta.value); });
  ta.addEventListener('keydown', e => {
    if (opt.readOnly) return;
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); opt.onRun && opt.onRun(); return; }
    if (e.key === 'Escape') { ta.blur(); return; }
    const v = ta.value, a = ta.selectionStart, b = ta.selectionEnd;
    if (e.key === 'Tab') {
      e.preventDefault();
      const ls = v.lastIndexOf('\n', a - 1) + 1;
      if (a === b && !e.shiftKey) { insert('  '); return; }
      const le = v.indexOf('\n', b - (b > a && v[b - 1] === '\n' ? 1 : 0)); const end = le === -1 ? v.length : le;
      const block = v.slice(ls, end);
      const nb = e.shiftKey ? block.replace(/^ {1,2}/gm, '') : block.replace(/^/gm, '  ');
      ta.setSelectionRange(ls, end); insert(nb); ta.setSelectionRange(ls, ls + nb.length);
      return;
    }
    if (e.key === 'Enter' && !e.shiftKey && a === b) {
      e.preventDefault();
      const ls = v.lastIndexOf('\n', a - 1) + 1;
      const indent = v.slice(ls).match(/^[ \t]*/)[0];
      const before = v.slice(ls, a).trimEnd(), after = v.slice(a, a + 1);
      const opens = /[{([]$/.test(before) || (/<([a-zA-Z][\w-]*)(\s[^<>]*)?>$/.test(before) && !/<\/[^<>]*>$/.test(before) && !/<(br|img|input|meta|link|hr)\b/i.test(before.slice(before.lastIndexOf('<'))));
      if (opens && /[})\]<]/.test(after)) { insert('\n' + indent + '  \n' + indent); ta.setSelectionRange(a + indent.length + 3, a + indent.length + 3); }
      else insert('\n' + indent + (opens ? '  ' : ''));
      return;
    }
    const pairs = { '(': ')', '[': ']', '{': '}', '"': '"', "'": "'" };
    if (pairs[e.key] && a !== b) { e.preventDefault(); const sel = v.slice(a, b); insert(e.key + sel + pairs[e.key]); return; }
  });
  return {
    el: ta,
    get value() { return ta.value; },
    set value(x) { ta.value = x; paint(); },
    focus() { ta.focus(); },
  };
};

/* ---------------- aperçu (Shadow DOM) ---------------- */
const scopeCss = css => String(css || '')
  .replace(/(^|[\s,{}>+~(])(html|body|:root)(?=[\s,{.:#\[>+~)]|$)/g, (m, p, t) => p + (t === 'body' ? '.body' : ':host'))
  .replace(/url\(\s*(['"]?)([\w.-]+)\1\s*\)/g, (m, q, f) => PB.assets[f] ? `url("${PB.assets[f]}")` : m);
PB.scopeCss = scopeCss;
PB.preview = (host, opt = {}) => {
  host.classList.add('preview');
  const sh = host.attachShadow({ mode: 'open' });
  let root = null;
  sh.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href]');
    if (a) { e.preventDefault(); PB.toast('Lien vers « ' + a.getAttribute('href') + ' » (désactivé dans l’aperçu)'); }
  });
  sh.addEventListener('submit', e => { e.preventDefault(); PB.toast('Formulaire envoyé (pour de faux) !'); });
  return {
    shadow: sh,
    get root() { return root; },
    render(html, css) {
      sh.innerHTML = `<style>:host{all:initial;display:block;contain:content}.body{display:block;margin:8px;font:16px/1.25 serif;color:#000;background:#fff;min-height:calc(100% - 16px)}img{max-width:100%}${opt.base || ''}</style><style>${scopeCss(css)}</style><div class="body">${html || ''}</div>`;
      root = sh.querySelector('.body');
      for (const img of root.querySelectorAll('img[src]')) {
        const s = img.getAttribute('src');
        if (PB.assets[s]) { img.dataset.orig = s; img.src = PB.assets[s]; }
      }
      return root;
    },
  };
};
/* outils de vérification pour les exercices web/dom */
let colorProbe;
const normColor = c => {
  if (!colorProbe) { colorProbe = document.createElement('i'); colorProbe.style.display = 'none'; document.body.appendChild(colorProbe); }
  colorProbe.style.color = ''; colorProbe.style.color = c;
  return colorProbe.style.color ? getComputedStyle(colorProbe).color : null;
};
PB.checkUtil = (root, src) => {
  const css = (el, p) => el ? getComputedStyle(el).getPropertyValue(p).trim() : '';
  return {
    root, src,
    $: s => root.querySelector(s), $$: s => [...root.querySelectorAll(s)],
    css, px: (el, p) => parseFloat(css(el, p)) || 0,
    attr: (el, a) => el ? (a === 'src' && el.dataset.orig) || el.getAttribute(a) : null,
    text: el => el ? el.textContent.replace(/\s+/g, ' ').trim() : '',
    color: (el, p = 'color') => css(el, p),
    isColor: (el, p, expected) => !!el && normColor(expected) === css(el, p),
    nonDefaultColor: (el, p = 'color') => !!el && !['rgb(0, 0, 0)', 'rgba(0, 0, 0, 0)', ''].includes(css(el, p)),
    has: (re, which = 'css') => re.test(String(src[which] || '')),
    count: s => root.querySelectorAll(s).length,
    rect: el => el ? el.getBoundingClientRect() : { x: 0, y: 0, width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 },
  };
};

/* ---------------- exécution JavaScript (Web Worker, isolé) ---------------- */
const PRELUDE = `const __logs=[];const __out=[];
const __show=(v,d)=>{d=d||0;if(typeof v==='string')return d?JSON.stringify(v):v;if(typeof v==='function')return 'ƒ '+(v.name||'anonyme')+'()';if(v===undefined)return 'undefined';if(v===null)return 'null';if(typeof v==='bigint')return v+'n';if(typeof v!=='object')return String(v);if(d>3)return '…';if(Array.isArray(v))return '['+v.map(x=>__show(x,d+1)).join(', ')+']';if(v instanceof Error)return v.name+': '+v.message;if(v instanceof Promise)return 'Promise {…}';try{const k=Object.keys(v);return '{ '+k.map(x=>x+': '+__show(v[x],d+1)).join(', ')+' }'}catch(e){return String(v)}};
const __push=(type,a)=>{const text=a.map(x=>__show(x)).join(' ');if(type==='log'||type==='info')__logs.push(text);postMessage({kind:'log',type,text})};
const console={log:(...a)=>__push('log',a),info:(...a)=>__push('info',a),warn:(...a)=>__push('warn',a),error:(...a)=>__push('error',a),table:(t)=>{if(Array.isArray(t)){t.forEach((r,i)=>__push('log',[i+' │ '+(typeof r==='object'&&r?Object.values(r).map(x=>__show(x,1)).join(' │ '):__show(r))]))}else __push('log',[t])},clear:()=>{}};
const alert=(m)=>__push('info',['[alert] '+__show(m)]);const prompt=()=>null;
const __mock=__MOCK__;
const fetch=(url,o)=>new Promise((ok,ko)=>{const k=String(url);setTimeout(()=>{if(k in __mock){const d=__mock[k];const st=(d&&d.__status)||200;ok({ok:st<300,status:st,statusText:st<300?'OK':'Erreur',json:async()=>JSON.parse(JSON.stringify(d.__status?d.body:d)),text:async()=>JSON.stringify(d.__status?d.body:d)})}else ko(new TypeError('Failed to fetch : adresse inconnue '+k))},350)});
`;
const PRELUDE_LINES = PRELUDE.split('\n').length;
const friendly = msg => {
  let m;
  if ((m = /^(?:ReferenceError: )?(\S+) is not defined/.exec(msg))) return `« ${m[1]} » n'existe pas. Faute de frappe (majuscule ?) ou variable pas encore déclarée ?`;
  if (/Assignment to constant variable/.test(msg)) return `Tu modifies une constante (const). Utilise let si la valeur doit changer.`;
  if ((m = /Cannot access '(\S+)' before initialization/.exec(msg))) return `« ${m[1]} » est utilisée avant sa déclaration. Déplace la ligne let/const plus haut.`;
  if ((m = /Identifier '(\S+)' has already been declared/.exec(msg))) return `« ${m[1]} » est déclarée deux fois. Un seul let/const par nom.`;
  if ((m = /(\S+) is not a function/.exec(msg))) return `« ${m[1]} » n'est pas une fonction (vérifie le nom et les parenthèses).`;
  if ((m = /Cannot read propert(?:y|ies) of (undefined|null)(?: \(reading '(.+)'\))?/.exec(msg))) return `Impossible de lire ${m[2] ? '« .' + m[2] + ' »' : 'cette propriété'} : la valeur est ${m[1]}. ${m[1] === 'null' ? 'Le sélecteur ne trouve peut-être aucun élément.' : ''}`;
  if (/Cannot set propert(?:y|ies) of (undefined|null)/.test(msg)) return `Impossible de modifier : l'élément vaut null/undefined. Le sélecteur trouve-t-il bien quelque chose ?`;
  if (/Unexpected end of input/.test(msg)) return `Le code s'arrête trop tôt : il manque sûrement une accolade } ou une parenthèse ).`;
  if (/missing \) after|Unexpected token|Unexpected identifier|Invalid or unexpected token|Unexpected string|Unexpected number/.test(msg)) return `Erreur de syntaxe : une parenthèse, une accolade, une virgule ou un guillemet manque ou est en trop.`;
  if (/LOOP_GUARD/.test(msg)) return `Ta boucle semble infinie (elle ne s'arrête jamais). Vérifie la condition et l'incrément.`;
  return '';
};
PB.friendly = friendly;
PB.runJS = (code, opt = {}) => new Promise(resolve => {
  const tests = opt.tests || [];
  const body = opt.async
    ? `(async()=>{let __res=[],__err=null;try{\n${code}\n;__res=__T.map(t=>{try{return !!eval(t)}catch(e){return false}})}catch(e){__err=e.name+': '+e.message}postMessage({kind:'done',res:__res,err:__err,logs:__logs})})();`
    : `let __res=[],__err=null;try{\n${code}\n;__res=__T.map(t=>{try{return !!eval(t)}catch(e){return false}})}catch(e){__err=e.name+': '+e.message}postMessage({kind:'done',res:__res,err:__err,logs:__logs});`;
  const src = PRELUDE.replace('__MOCK__', JSON.stringify(opt.mock || {})) + 'const __src=' + JSON.stringify(code) + ';const __T=' + JSON.stringify(tests) + ';\n' + body;
  const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
  let w;
  const logs = []; let finished = false; let late;
  const end = (r) => { if (finished) return; finished = true; clearTimeout(timer); clearTimeout(late); setTimeout(() => { try { w.terminate(); } catch (e) { } URL.revokeObjectURL(url); }, 10); resolve({ logs, ...r }); };
  try { w = new Worker(url); } catch (e) { resolve({ logs, error: 'Impossible de lancer le code ici : ' + e.message, results: tests.map(() => false) }); return; }
  const timer = setTimeout(() => end({ error: 'LOOP_GUARD: le code tourne depuis trop longtemps.', results: tests.map(() => false), timeout: true }), opt.timeout || 3000);
  w.onmessage = e => {
    const d = e.data;
    if (d.kind === 'log') { logs.push({ type: d.type, text: d.text }); opt.onLog && opt.onLog(d); }
    else if (d.kind === 'done') {
      const r = { error: d.err, results: d.res.length ? d.res : tests.map(() => false) };
      if (opt.wait) late = setTimeout(() => end(r), opt.wait); else end(r);
    }
  };
  w.onerror = e => {
    e.preventDefault();
    const line = e.lineno ? e.lineno - PRELUDE_LINES - 1 : 0;
    end({ error: (e.message || 'Erreur').replace(/^Uncaught /, '') + (line > 0 ? ` (ligne ${line})` : ''), results: tests.map(() => false) });
  };
});

/* ---------------- exécution DOM (dans l'aperçu) ---------------- */
const guardLoops = code => 'let __g=0;\n' + code.replace(/\b(for|while)\s*(\((?:[^()]|\([^()]*\))*\))\s*\{/g, (m, k, cond) => `${k}${cond}{if(++__g>200000)throw new Error('LOOP_GUARD');`);
PB.runDOM = (root, code, onLog) => {
  const logs = [];
  const show = v => typeof v === 'string' ? v : v instanceof Element ? `<${v.tagName.toLowerCase()}${v.id ? ' id="' + v.id + '"' : ''}${v.className ? ' class="' + v.className + '"' : ''}>` : (() => { try { return JSON.stringify(v); } catch (e) { return String(v); } })() ?? String(v);
  const push = (type, a) => { const l = { type, text: a.map(show).join(' ') }; logs.push(l); onLog && onLog(l); };
  const cons = { log: (...a) => push('log', a), info: (...a) => push('info', a), warn: (...a) => push('warn', a), error: (...a) => push('error', a) };
  const doc = {
    querySelector: s => /^\s*(body|html|:root)\s*$/i.test(s) ? root : root.querySelector(s), querySelectorAll: s => /^\s*(body|html)\s*$/i.test(s) ? [root] : root.querySelectorAll(s),
    getElementById: id => root.querySelector('#' + CSS.escape(id)),
    getElementsByClassName: c => root.getElementsByClassName(c), getElementsByTagName: t => root.getElementsByTagName(t),
    createElement: t => document.createElement(t), createTextNode: t => document.createTextNode(t),
    addEventListener: (t, f, o) => root.addEventListener(t, f, o), removeEventListener: (t, f) => root.removeEventListener(t, f),
    body: root, documentElement: root, get title() { return 'Aperçu'; }, set title(v) { },
  };
  const win = { document: doc, console: cons, alert: m => push('info', ['[alert] ' + show(m)]), setTimeout, clearTimeout, setInterval, clearInterval, localStorage: { getItem: () => null, setItem: () => { } }, addEventListener: () => { } };
  let error = null;
  PB._domConsole = push;
  try { new Function('document', 'console', 'window', 'alert', guardLoops(code))(doc, cons, win, win.alert); }
  catch (e) { error = e.name + ': ' + e.message; }
  return { logs, error };
};
window.addEventListener('error', e => { if (PB._domConsole && /LOOP_GUARD|Error/.test(e.message || '')) { PB._domConsole('error', [String(e.message).replace(/^Uncaught /, '')]); } });

/* ---------------- toasts & confettis ---------------- */
PB.toast = (msg, ms = 2600) => {
  $$('.toast').forEach(t => t.remove());
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), ms);
};
PB.celebrate = (fromEl) => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = fromEl ? fromEl.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
  const box = document.createElement('div'); box.className = 'confetti';
  const cols = ['#ff7a45', '#ffc847', '#ff8fab', '#3fd8b0', '#6ec6ff', '#c7a6ff'];
  let html = '';
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 170, c = pick(cols);
    html += `<i style="left:${r.left + r.width / 2}px;top:${r.top + r.height / 2}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 60}px;--r:${(Math.random() * 400 - 200) | 0}deg;animation-delay:${(Math.random() * .15).toFixed(2)}s">${i % 3 ? PB.paw(c, '') : heart(c)}</i>`;
  }
  box.innerHTML = html; document.body.appendChild(box); setTimeout(() => box.remove(), 2000);
};
const GOOD = ['Bravo ! Yuna ronronne de fierté.', 'Miaou-gnifique, c’est exactement ça !', 'Parfait, patte dans la patte.', 'Tu gères. Vraiment.', 'Yes ! Une croquette bien méritée.', 'Impeccable, rien à redire.'];
const BAD = ['Presque ! Regarde les lignes en rose.', 'Pas encore, mais tu chauffes.', 'Ça arrive à tout le monde, même aux devs seniors.', 'On y est presque, courage !', 'Petit détail à corriger, tu vas trouver.'];
const BAD_Q = ['Pas encore, mais tu chauffes.', 'Ça arrive à tout le monde, même aux devs seniors.', 'Raté, mais lis l’explication : tu l’auras la prochaine fois.', 'Presque ! Réessaie.'];
PB.GOOD = GOOD; PB.BAD = BAD;

/* ---------------- termes du lexique dans le texte : [[API]] ou [[API|les API]] ---------------- */
const termKey = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const CH_CAT = { bienvenue: 'Web', html: 'HTML', css: 'CSS', flex: 'CSS', grid: 'CSS', js: 'JavaScript', langages: 'Langages', frameworks: 'Frameworks', backend: 'Back-end', bdd: 'Bases de données', projet: 'Métier' };
const findTerm = (k, cat) => {
  const ex = g => termKey(g.term) === k, al = g => (g.also || []).some(a => termKey(a) === k);
  const G = PB.glossary;
  return G.find(g => ex(g) && g.cat === cat) || G.find(g => al(g) && g.cat === cat) || G.find(ex) || G.find(al);
};
const rich = PB.rich = html => String(html ?? '').replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (m, t, label) => `<button type="button" class="term" data-term="${esc(termKey(t))}">${label || t}</button>`);
document.addEventListener('click', e => {
  const b = e.target.closest('button.term');
  $$('.pop').forEach(p => p.remove());
  if (!b) return;
  const host = b.closest('[data-ch]'); const g = findTerm(b.dataset.term, host ? CH_CAT[host.dataset.ch] : '');
  const pop = document.createElement('div'); pop.className = 'pop'; pop.setAttribute('role', 'tooltip');
  pop.innerHTML = g ? `<b>${esc(g.term)}</b><br>${rich(g.def)}${g.say ? `<div class="muted" style="margin-top:6px">${g.say}</div>` : ''}` : `<b>${esc(b.textContent)}</b><br>Pas encore dans le lexique.`;
  document.body.appendChild(pop);
  const r = b.getBoundingClientRect();
  const left = Math.min(Math.max(8, r.left + scrollX), scrollX + innerWidth - pop.offsetWidth - 8);
  pop.style.left = left + 'px'; pop.style.top = (r.bottom + scrollY + 8) + 'px';
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') $$('.pop').forEach(p => p.remove()); });

/* ---------------- blocs de leçon ---------------- */
const ICONS = {
  tip: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.2 9.6 5.6 3.6l4.6 2.9M18.8 9.6l-.4-6-4.6 2.9"/><ellipse cx="12" cy="13.4" rx="8.4" ry="7.1"/><path d="M9 12.4v1M15 12.4v1M11 15.6l1 .9 1-.9"/></svg>`,
  warn: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.6 21.6 20H2.4Z"/><path d="M12 10v4.6M12 17.2v.1"/></svg>`,
  dev: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4.5h16a1.5 1.5 0 0 1 1.5 1.5v9.5A1.5 1.5 0 0 1 20 17h-9.5L6 20.5V17H4a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 4 4.5Z"/><path d="m10 8.6-2.2 2.2L10 13M14 8.6l2.2 2.2L14 13"/></svg>`,
  ux: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.2 12S5.8 5.6 12 5.6 21.8 12 21.8 12 18.2 18.4 12 18.4 2.2 12 2.2 12Z"/><circle cx="12" cy="12" r="3.1"/></svg>`,
};
const CALL_LABEL = { tip: 'Astuce de Yuna', warn: 'Attention', dev: 'Pour parler avec un dev', ux: 'Côté UX / UI' };
const codeBox = (code, lang, title) => `<div class="codebox"><div class="bar"><span class="lang">${esc(title || PB.LANG_NAMES[lang] || lang || 'Code')}</span><button class="copy" type="button" data-copy>Copier</button></div><pre><code>${hl(code, lang)}</code></pre></div>`;
PB.codeBox = codeBox;
document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]'); if (!b) return;
  const pre = b.closest('.codebox').querySelector('pre');
  try { await navigator.clipboard.writeText(pre.textContent); b.textContent = 'Copié ✓'; } catch (err) { const r = document.createRange(); r.selectNodeContents(pre); const s = getSelection(); s.removeAllRanges(); s.addRange(r); b.textContent = 'Sélectionné'; }
  setTimeout(() => b.textContent = 'Copier', 1600);
});

const BLOCKS = {};
PB.block = (t, fn) => { BLOCKS[t] = fn; };
const wrapP = h => /^\s*</.test(h) ? h : `<p>${h}</p>`;
PB.block('p', (b, el) => { el.className += ' prose'; el.innerHTML = rich(wrapP(b.html)); });
PB.block('h', (b, el) => { el.className += ' blk-h'; el.innerHTML = `<h2 id="${esc(b.id || '')}">${rich(b.text || b.html)}</h2>`; });
for (const k of ['tip', 'warn', 'dev', 'ux']) PB.block(k, (b, el) => {
  el.innerHTML = `<aside class="call ${k}">${ICONS[k]}<div><b class="lbl">${esc(b.title || CALL_LABEL[k])}</b>${rich(wrapP(b.html))}</div></aside>`;
});
PB.block('code', (b, el) => { el.innerHTML = codeBox(b.code, b.lang, b.title); });
PB.block('html', (b, el) => { el.innerHTML = rich(b.html); b.init && b.init(el); });
PB.block('table', (b, el) => {
  el.innerHTML = `<div class="tbl"><table><thead><tr>${b.head.map(h => `<th>${rich(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${b.caption ? `<p class="muted" style="font-size:14.5px;margin-top:6px">${rich(b.caption)}</p>` : ''}`;
});
PB.block('cards', (b, el) => {
  el.innerHTML = `<div class="cmp">${b.items.map(c => `<div>${c.title ? `<h4>${c.color ? `<i class="sw" style="background:${c.color}"></i>` : ''}${rich(c.title)}</h4>` : ''}${rich(wrapP(c.html))}</div>`).join('')}</div>`;
});
PB.block('steps', (b, el) => {
  el.innerHTML = `<ol class="steps">${b.items.map((s, i) => `<li><span class="n">${i + 1}</span><div><b class="t">${rich(s.title)}</b><div class="prose">${rich(wrapP(s.html || ''))}</div></div></li>`).join('')}</ol>`;
});
PB.block('tabs', (b, el) => {
  const id = 'tb' + Math.random().toString(36).slice(2, 8);
  el.innerHTML = `<div class="tabs"><div role="tablist">${b.items.map((t, i) => `<button role="tab" id="${id}-t${i}" aria-controls="${id}-p${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(t.label)}</button>`).join('')}</div>${b.items.map((t, i) => `<div role="tabpanel" id="${id}-p${i}" aria-labelledby="${id}-t${i}" ${i ? 'hidden' : ''}>${codeBox(t.code, t.lang, t.title || t.label)}${t.note ? `<div class="note">${rich(t.note)}</div>` : ''}</div>`).join('')}</div>`;
  const tabs = $$('[role=tab]', el);
  const sel = i => tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; $('#' + t.getAttribute('aria-controls'), el).hidden = i !== j; });
  tabs.forEach((t, i) => { t.onclick = () => sel(i); t.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length; sel(n); tabs[n].focus(); } }; });
});
PB.block('widget', (b, el, ctx) => {
  const fn = PB.widgets[b.name];
  if (!fn) { el.innerHTML = `<p class="muted">Widget « ${esc(b.name)} » introuvable.</p>`; return; }
  try { fn(el, b, ctx); } catch (e) { console.error(e); el.innerHTML = `<p class="muted">Ce module n’a pas pu s’afficher.</p>`; }
});

/* --- démo modifiable (HTML + CSS -> aperçu) --- */
PB.block('demo', (b, el) => {
  const langs = ['html', 'css'].filter(l => b[l] !== undefined);
  el.innerHTML = `<div class="demo"><div class="grid"><div class="eds">${langs.map(l => `<div class="edlab">${PB.LANG_NAMES[l]}</div><div data-ed="${l}"></div>`).join('')}</div><div data-pv></div></div><div class="cap"><span>${rich(b.caption || 'Modifie le code : l’aperçu se met à jour tout seul.')}</span><button class="btn small ghost" type="button" data-reset>Remettre l’exemple</button></div></div>`;
  const pv = PB.preview($('[data-pv]', el));
  if (b.height) $('[data-pv]', el).style.minHeight = b.height + 'px';
  const eds = {};
  const upd = () => pv.render(eds.html ? eds.html.value : '', eds.css ? eds.css.value : '');
  for (const l of langs) eds[l] = PB.editor($(`[data-ed="${l}"]`, el), { lang: l, value: b[l], onInput: upd, minLines: b.lines || 4, readOnly: b.readOnly });
  upd();
  $('[data-reset]', el).onclick = () => { for (const l of langs) eds[l].value = b[l]; upd(); };
});

/* --- quiz --- */
PB.block('quiz', (b, el, ctx) => {
  const key = ctx.key, multi = Array.isArray(b.answer);
  const good = multi ? b.answer : [b.answer];
  el.innerHTML = `<div class="quiz"><div class="q"><span class="qi">Quiz</span><div>${rich(b.q)}${multi ? '<div class="muted" style="font-weight:600;font-size:14.5px">Plusieurs réponses possibles.</div>' : ''}</div></div>
  <div class="choices">${b.choices.map((c, i) => `<button type="button" class="choice" aria-pressed="false" data-i="${i}"><span class="box" ${multi ? '' : 'style="border-radius:50%"'}></span><span>${rich(c)}</span></button>`).join('')}</div>
  <div class="row"><button class="btn small main" type="button" data-check>Vérifier</button><span class="muted" data-msg></span></div><div class="explain hidden"></div></div>`;
  const chs = $$('.choice', el), ex = $('.explain', el), msg = $('[data-msg]', el);
  const show = () => {
    chs.forEach((c, i) => { c.classList.toggle('right', good.includes(i)); c.classList.toggle('wrong', c.getAttribute('aria-pressed') === 'true' && !good.includes(i)); });
    if (b.explain) { ex.innerHTML = rich(b.explain); ex.classList.remove('hidden'); }
  };
  chs.forEach(c => c.onclick = () => {
    if (!multi) chs.forEach(o => o.setAttribute('aria-pressed', 'false'));
    c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' && multi ? 'false' : 'true');
  });
  $('[data-check]', el).onclick = e => {
    const sel = chs.map((c, i) => c.getAttribute('aria-pressed') === 'true' ? i : -1).filter(i => i >= 0);
    if (!sel.length) { msg.textContent = 'Choisis une réponse d’abord.'; return; }
    const ok = sel.length === good.length && sel.every(i => good.includes(i));
    if (ok) { msg.textContent = pick(GOOD); S.quiz[key] = 1; save(); PB.celebrate(e.currentTarget); ctx.onSolved && ctx.onSolved(); show(); }
    else { msg.textContent = multi ? 'Pas tout à fait. Regarde les couleurs et l’explication.' : pick(BAD_Q); show(); }
  };
  if (S.quiz[key]) { msg.textContent = 'Déjà réussi ✓'; }
});
/* --- réponse à taper --- */
const norm = s => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[“”«»]/g, '"').replace(/\s+/g, ' ').replace(/\s*([(){};:,<>=\/])\s*/g, '$1').replace(/;+$/, '').trim();
PB.block('fill', (b, el, ctx) => {
  const key = ctx.key;
  el.innerHTML = `<div class="quiz"><div class="q"><span class="qi">À toi</span><div>${rich(b.q)}</div></div><form class="fillin"><label class="sr" for="f-${esc(key)}">Ta réponse</label><input id="f-${esc(key)}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(b.placeholder || 'Ta réponse…')}" style="${b.mono === false ? 'font-family:var(--text)' : ''}"><button class="btn small main">Vérifier</button></form><div class="row"><span class="muted" data-msg></span><button class="btn small ghost hidden" type="button" data-show>Voir la réponse</button></div><div class="explain hidden"></div></div>`;
  const inp = $('input', el), msg = $('[data-msg]', el), ex = $('.explain', el), sh = $('[data-show]', el);
  let tries = 0;
  const reveal = () => { ex.innerHTML = `Réponse : <code>${esc([].concat(b.answer)[0])}</code>${b.explain ? '<br>' + rich(b.explain) : ''}`; ex.classList.remove('hidden'); };
  $('form', el).onsubmit = e => {
    e.preventDefault();
    const ok = [].concat(b.answer).some(a => norm(a) === norm(inp.value));
    if (ok) { msg.textContent = pick(GOOD); S.quiz[key] = 1; save(); PB.celebrate(inp); ctx.onSolved && ctx.onSolved(); if (b.explain) { ex.innerHTML = rich(b.explain); ex.classList.remove('hidden'); } }
    else { tries++; msg.textContent = tries > 1 ? 'Pas encore. Tu peux voir la réponse si tu bloques.' : pick(BAD_Q); if (tries > 1) sh.classList.remove('hidden'); }
  };
  sh.onclick = reveal;
  if (S.quiz[key]) msg.textContent = 'Déjà réussi ✓';
});

/* --- exercice : web (HTML/CSS), js (console), dom (JS sur une page) --- */
PB.block('ex', (b, el, ctx) => {
  const key = ctx.key, kind = b.kind || 'web';
  const langs = kind === 'js' ? ['js'] : kind === 'dom' ? ['html', 'css', 'js'].filter(l => b[l] !== undefined) : ['html', 'css'].filter(l => b[l] !== undefined);
  const editable = b.edit || (kind === 'dom' ? ['js'] : kind === 'js' ? ['js'] : langs);
  const saved = S.code[key] || {};
  const solved = () => !!S.ex[key];
  const hasPreview = kind !== 'js';
  const hasConsole = kind !== 'web';
  el.innerHTML = `<section class="ex ${solved() ? 'solved' : ''}" aria-label="Exercice">
    <div class="exhead">${PB.paw()}<h3>${rich(b.title || 'Exercice')}</h3><span class="star">${solved() ? 'Réussi ✓' : 'À faire'}</span></div>
    <div class="task prose">${rich(wrapP(b.task || ''))}</div>
    <div class="grid">
      <div class="pane">${langs.map(l => editable.includes(l) ? `<div class="lab">${PB.LANG_NAMES[l]} <span class="tag">à modifier</span></div><div data-ed="${l}"></div>` : `<details class="ro-pane" ${String(b[l] || '').split('\n').length <= 12 ? 'open' : ''}><summary class="lab">${PB.LANG_NAMES[l]} <span class="tag">lecture seule</span> <span class="more">afficher / masquer</span></summary><div data-ed="${l}"></div></details>`).join('')}</div>
      <div class="pane">${hasPreview ? `<div class="lab">Aperçu</div><div data-pv></div>` : ''}${hasConsole ? `<div class="lab">Console</div><div class="console" aria-live="polite"><span class="empty">Clique sur « Exécuter » pour lancer ton code.</span></div>` : ''}</div>
    </div>
    <div class="objlab">Objectifs</div>
    <ul class="checks">${b.checks.map(c => `<li><span>${rich(c.label)}</span></li>`).join('')}</ul>
    <div class="fb"></div><div class="hb"></div>
    <div class="exbar">${kind === 'web' ? `<button class="btn main" type="button" data-run>Vérifier</button>` : `<button class="btn main" type="button" data-run>▶ Exécuter</button>`}<span class="muted" style="font-size:13.5px">${kind === 'web' ? 'L’aperçu se met à jour pendant que tu tapes.' : '<kbd>Ctrl</kbd> + <kbd>Entrée</kbd> pour exécuter'}</span><span class="grow"></span>${b.hint ? '<button class="btn small ghost" type="button" data-hint>Un indice</button>' : ''}<button class="btn small ghost" type="button" data-reset>Recommencer</button>${b.solution ? '<button class="btn small ghost" type="button" data-sol>Voir la solution</button>' : ''}</div>
  </section>`;
  const sec = $('section', el), checksEl = $$('.checks > li', el), fb = $('.fb', el), hb = $('.hb', el), cons = $('.console', el);
  const pv = hasPreview ? PB.preview($('[data-pv]', el), { base: b.base }) : null;
  if (pv && b.previewHeight) $('[data-pv]', el).style.minHeight = b.previewHeight + 'px';
  const eds = {};
  let checkedOnce = false;
  const src = () => Object.fromEntries(langs.map(l => [l, eds[l].value]));
  const persist = () => { S.code[key] = {}; for (const l of editable) if (eds[l]) S.code[key][l] = eds[l].value; save(); };
  const setChecks = res => checksEl.forEach((li, i) => { li.classList.toggle('ok', res[i] === true); li.classList.toggle('ko', res[i] === false); });
  const feedback = (type, text) => { fb.innerHTML = text ? `<div class="feedback ${type}" role="status">${PB.cat(type === 'good' ? 'happy' : type === 'bad' ? 'oops' : 'think')}<div>${rich(text)}</div></div>` : ''; };
  const win = (btn) => {
    const first = !solved();
    S.ex[key] = 1; save(); sec.classList.add('solved'); $('.star', el).textContent = 'Réussi ✓';
    feedback('good', (b.success ? b.success + ' ' : '') + (first ? pick(GOOD) : 'Toujours réussi ✓'));
    if (first) PB.celebrate(btn || sec);
    ctx.onSolved && ctx.onSolved();
  };
  const renderPv = () => { if (pv) pv.render(eds.html ? eds.html.value : (b.html || ''), eds.css ? eds.css.value : (b.css || '')); };
  const evalWeb = () => {
    const u = PB.checkUtil(pv.root, src());
    return b.checks.map(c => { try { return !!c.test(u); } catch (e) { return false; } });
  };
  const logLine = l => { if (!cons) return; const e = cons.querySelector('.empty'); if (e) e.remove(); const d = document.createElement('div'); d.className = 'l-' + l.type; d.textContent = (l.type === 'error' ? '✖ ' : l.type === 'warn' ? '⚠ ' : '› ') + l.text; cons.appendChild(d); cons.scrollTop = cons.scrollHeight; };
  const run = async (btn) => {
    persist();
    if (kind === 'web') {
      renderPv(); checkedOnce = true;
      const res = evalWeb(); setChecks(res);
      if (res.every(Boolean)) win(btn); else feedback('bad', pick(BAD));
      return;
    }
    cons.innerHTML = '';
    if (kind === 'js') {
      const tests = b.checks.map(c => c.test);
      const r = await PB.runJS(eds.js.value, { tests, mock: b.mock, async: b.async, wait: b.wait, onLog: logLine });
      if (!cons.children.length && !r.error) cons.innerHTML = '<span class="empty">(rien n’a été affiché : as-tu utilisé console.log ?)</span>';
      if (r.error) logLine({ type: 'error', text: r.error });
      setChecks(r.results);
      if (r.results.length && r.results.every(Boolean) && !r.error) win(btn);
      else feedback('bad', r.error ? (friendly(r.error) || 'Ton code a provoqué une erreur. Lis la ligne rouge dans la console.') : pick(BAD));
    } else {
      renderPv();
      const r = PB.runDOM(pv.root, eds.js.value, logLine);
      if (r.error) logLine({ type: 'error', text: r.error });
      if (!cons.children.length) cons.innerHTML = '<span class="empty">(aucun message dans la console)</span>';
      const u = PB.checkUtil(pv.root, src());
      let res;
      if (r.error) res = b.checks.map(() => false);
      else res = b.checks.map(c => { try { return !!c.test(u); } catch (e) { return false; } });
      setChecks(res);
      if (res.every(Boolean)) win(btn);
      else feedback('bad', r.error ? (friendly(r.error) || 'Ton code a provoqué une erreur. Lis la ligne rouge dans la console.') : pick(BAD));
    }
  };
  let t;
  for (const l of langs) {
    eds[l] = PB.editor($(`[data-ed="${l}"]`, el), {
      lang: l, value: saved[l] ?? b[l] ?? '', readOnly: !editable.includes(l), minLines: b.lines || (l === 'js' ? 7 : 6),
      onRun: () => run(),
      onInput: () => {
        clearTimeout(t);
        t = setTimeout(() => {
          persist();
          if (kind === 'web') { renderPv(); if (checkedOnce) { const res = evalWeb(); setChecks(res); if (res.every(Boolean) && !solved()) win(); } }
          else if (kind === 'dom' && l !== 'js') renderPv();
        }, 250);
      },
    });
  }
  renderPv();
  $('[data-run]', el).onclick = e => run(e.currentTarget);
  const hintBtn = $('[data-hint]', el);
  if (hintBtn) hintBtn.onclick = () => { hb.innerHTML = `<div class="hintbox"><b>Indice :</b> ${rich(b.hint)}</div>`; };
  const confirmBtn = (btn, label, fn) => {
    btn.onclick = () => {
      if (btn.dataset.armed) { fn(); btn.textContent = label; delete btn.dataset.armed; return; }
      btn.dataset.armed = 1; btn.textContent = 'Sûr ? Clique encore'; setTimeout(() => { if (btn.dataset.armed) { btn.textContent = label; delete btn.dataset.armed; } }, 3000);
    };
  };
  confirmBtn($('[data-reset]', el), 'Recommencer', () => { for (const l of langs) eds[l].value = b[l] ?? ''; persist(); renderPv(); setChecks([]); feedback(); if (cons) cons.innerHTML = '<span class="empty">Clique sur « Exécuter » pour lancer ton code.</span>'; });
  const solBtn = $('[data-sol]', el);
  if (solBtn) confirmBtn(solBtn, 'Voir la solution', () => {
    for (const l of langs) if (b.solution[l] !== undefined) eds[l].value = b.solution[l];
    persist(); renderPv(); feedback('info', 'Voilà une solution possible. Lis-la ligne par ligne, puis clique sur ' + (kind === 'web' ? '« Vérifier »' : '« Exécuter »') + '.');
  });
});

/* ---------------- rendu des pages ---------------- */
const app = () => $('#app');
const lessonsAll = () => PB.chapters.flatMap(c => (c.lessons || []).map(l => ({ ...l, chapter: c })));
const chapterPct = c => {
  if (c.mount && c.progress) { try { return c.progress(S); } catch (e) { return 0; } }
  const ls = c.lessons || []; if (!ls.length) return 0;
  return ls.filter(l => S.lessons[l.id]).length / ls.length;
};
PB.chapterPct = chapterPct;
const countEx = () => Object.keys(S.ex).length + Object.keys(S.quiz).length;

function head(current) {
  const total = lessonsAll().length, done = lessonsAll().filter(l => S.lessons[l.id]).length;
  const pct = total ? done / total : 0;
  const cur = k => current === k ? 'aria-current="page"' : '';
  $('#top').innerHTML = `<div class="wrap"><a class="brand" href="#accueil">${PB.cat('', { label: 'Accueil', head: true })}<span>Pattes &amp; Balises</span></a>
  <nav class="nav" aria-label="Navigation principale"><a href="#accueil" ${cur('accueil')}>Sommaire</a><a href="#lexique" ${cur('lexique')}>Lexique</a><a href="#memo" ${cur('memo')}>Antisèche</a></nav>
  <span class="pill" title="Leçons terminées">${ring(pct)}${done}/${total}</span></div>`;
}

function nextLesson() {
  const all = lessonsAll();
  if (S.last) { const l = all.find(x => 'l-' + x.id === S.last); if (l && !S.lessons[l.id]) return '#l-' + l.id; }
  const n = all.find(l => !S.lessons[l.id]);
  return n ? '#l-' + n.id : '#lexique';
}

const GROUPS = [['Pour commencer', ['bienvenue']], ['Construire une page', ['html', 'css', 'flex', 'grid']], ['Programmer', ['js', 'langages', 'frameworks']], ['Côté serveur', ['backend', 'bdd']], ['Pour finir', ['projet']]];
function viewHome() {
  head('accueil');
  const all = lessonsAll(), done = all.filter(l => S.lessons[l.id]).length;
  const gamesLv = Object.values(S.games).reduce((n, g) => n + ((g && g.done && g.done.length) || 0), 0);
  const nEx = countEx();
  const started = done > 0 || nEx > 0 || gamesLv > 0;
  const pl = (n, w) => `<span><b>${n}</b> ${w}${n > 1 ? 's' : ''}</span>`;
  const note = started ? pick(['On reprend ?', 'Re-miaou !', 'Contents de te revoir !']) : 'Salut, nous c’est Yuna et Plume !';
  const row = c => {
    const p = chapterPct(c), n = c.lessons ? c.lessons.length : (c.levels ? c.levels.length : 0);
    const d = c.lessons ? c.lessons.filter(l => S.lessons[l.id]).length : Math.round(p * n);
    const meta = c.mount ? (c.badge || 'Jeu') : `${n} leçon${n > 1 ? 's' : ''}`;
    return `<a class="toc-row ${p >= 1 ? 'done' : ''}" href="#c-${c.id}" style="--c:${c.color}"><span class="tile" aria-hidden="true">${esc(c.glyph || '')}</span><span><b>${esc(c.title)}</b><small>${esc(c.subtitle || '')}</small></span><span class="toc-meta">${esc(meta)}</span><span class="toc-prog">${p >= 1 ? 'Terminé ✓' : ring(p, 'var(--tang)') + (n ? d + '/' + n : Math.round(p * 100) + ' %')}</span></a>`;
  };
  const placed = new Set(GROUPS.flatMap(g => g[1]));
  const rest = PB.chapters.filter(c => !placed.has(c.id)).map(c => c.id);
  const groups = (rest.length ? [...GROUPS, ['Et aussi', rest]] : GROUPS).map(([name, ids]) => [name, ids.map(id => PB.chapters.find(c => c.id === id)).filter(Boolean)]).filter(g => g[1].length);
  app().innerHTML = `
  <section class="hero"><div class="wrap">
    <div class="hero-txt">
      <h1>Le web, expliqué patte par patte</h1>
      <p class="lead">HTML, CSS, JavaScript, back-end, bases de données : des leçons courtes, des exercices qui se corrigent tout seuls et deux jeux pour enfin tout comprendre, à ton rythme.</p>
      <div class="cta"><a class="btn main big" href="${nextLesson()}">${started ? 'Reprendre' : 'Commencer'}</a><a class="btn big" href="#parcours">Voir le sommaire</a></div>
      <p class="done-line"><span class="bar" aria-hidden="true"><i style="width:${all.length ? Math.round(done / all.length * 100) : 0}%"></i></span><span><b>${done}</b> leçon${done > 1 ? 's' : ''} sur ${all.length}</span>${pl(nEx, 'exercice')}${pl(gamesLv, 'niveau').replace('niveaus', 'niveaux')}</p>
    </div>
    <div class="hero-pic"><div class="disc"></div><p class="note hand">${esc(note)}<svg viewBox="0 0 46 40" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3C8 20 22 30 41 31"/><path d="M32 23l10 8-11 6"/></svg></p><div class="duo">${PB.cat(started ? 'happy' : '', { cls: 'c-yuna' })}${PB.cat(started ? 'happy' : '', { fur: 'blanc', cls: 'c-plume', label: 'Plume, le chat blanc à poils longs' })}</div></div>
  </div></section>
  <section class="section" id="parcours"><div class="wrap">
    <h2>Sommaire</h2>
    <p class="sub">Suis les chapitres dans l’ordre si tu pars de zéro, ou saute directement à celui de ton prochain cours. Ta progression reste enregistrée dans ce navigateur.</p>
    <div class="toc">${groups.map(([name, cs]) => `<div class="toc-group"><h3 class="toc-h">${esc(name)}</h3><div class="toc-rows">${cs.map(row).join('')}</div></div>`).join('')}</div>
  </div></section>
  ${PB.homeExtra ? PB.homeExtra() : ''}`;
}

function viewChapter(c) {
  head('');
  if (c.mount) {
    app().innerHTML = `<header class="chap-head compact" style="--c:${c.color}"><div class="wrap"><div class="cush">${esc(c.glyph || '')}</div><div><a class="crumb" href="#accueil">← Parcours</a><h1>${esc(c.title)}</h1><p>${rich(c.intro || c.subtitle || '')}</p></div></div></header><div class="wrap game" id="gamehost"></div>`;
    try { c.mount($('#gamehost'), API); } catch (e) { console.error(e); $('#gamehost').innerHTML = '<p>Le jeu n’a pas pu démarrer.</p>'; }
    return;
  }
  const idx = PB.chapters.indexOf(c);
  const nextC = PB.chapters[idx + 1];
  app().innerHTML = `<header class="chap-head" style="--c:${c.color}"><div class="wrap"><div class="cush">${esc(c.glyph || '')}</div><div><a class="crumb" href="#accueil">← Parcours</a><h1>${esc(c.title)}</h1><p>${rich(c.intro || c.subtitle || '')}</p></div></div></header>
  <div class="wrap section"><ol class="lessonlist">${(c.lessons || []).map((l, i) => `<li class="${S.lessons[l.id] ? 'done' : ''}"><a href="#l-${l.id}"><span class="num">${S.lessons[l.id] ? '✓' : i + 1}</span><span><b>${esc(l.title)}</b><small>${esc(l.summary || '')}</small></span><span class="tag">${l.minutes || 10} min</span></a></li>`).join('')}</ol>
  ${nextC ? `<p style="margin-top:24px"><a class="btn ghost" href="#c-${nextC.id}">Chapitre suivant : ${esc(nextC.title)} →</a></p>` : ''}</div>`;
}

function viewLesson(l) {
  head('');
  S.last = 'l-' + l.id; save();
  const c = l.chapter, ls = c.lessons, i = ls.findIndex(x => x.id === l.id);
  const all = lessonsAll(), gi = all.findIndex(x => x.id === l.id);
  const prev = all[gi - 1], next = all[gi + 1];
  const nextChapter = !next ? PB.chapters[PB.chapters.indexOf(c) + 1] : (next.chapter !== c ? next.chapter : null);
  app().innerHTML = `<div class="wrap lesson" style="--c:${c.color}" data-ch="${c.id}">
    <nav class="side" aria-label="Leçons du chapitre"><h4><a href="#c-${c.id}" style="padding:0;color:inherit">${esc(c.title)}</a></h4>${ls.map(x => `<a href="#l-${x.id}" class="${S.lessons[x.id] ? 'done' : ''}" ${x.id === l.id ? 'aria-current="page"' : ''}><span class="dot"></span>${esc(x.title)}</a>`).join('')}
    ${PB.chapters.filter(x => x.mount && x.near === c.id).map(x => `<a href="#c-${x.id}" style="margin-top:8px;background:var(--tang-bg)"><span class="dot" style="border-color:var(--tang)"></span>Jeu : ${esc(x.title)}</a>`).join('')}</nav>
    <article class="notebook">
      <header><div class="kick"><a href="#c-${c.id}" style="color:inherit;text-decoration:none">${esc(c.title)}</a> · leçon ${i + 1} sur ${ls.length} · ${l.minutes || 10} min</div><h1>${esc(l.title)}</h1>${l.summary ? `<p class="muted" style="font-size:18px;margin-top:8px">${rich(l.summary)}</p>` : ''}</header>
      <div class="blocks"></div>
      <div class="next">
        <div class="msg">${PB.cat(S.lessons[l.id] ? 'happy' : '')}<span>${S.lessons[l.id] ? 'Leçon terminée. Tu peux la refaire quand tu veux.' : 'Tu as tout lu et essayé les exercices ?'}</span></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${prev ? `<a class="btn ghost" href="#l-${prev.id}">← Précédente</a>` : ''}<button class="btn main" type="button" data-finish>${next ? (nextChapter ? 'Terminer le chapitre →' : 'Terminer et continuer →') : 'Terminer le parcours ✓'}</button></div>
      </div>
    </article></div>`;
  const host = $('.blocks', app());
  (l.blocks || []).forEach((b, bi) => {
    const el = document.createElement('div'); el.className = 'blk';
    host.appendChild(el);
    const ctx = { key: l.id + ':' + (b.id || bi), lesson: l, api: API };
    const fn = BLOCKS[b.t];
    if (!fn) { el.innerHTML = `<p class="muted">Bloc inconnu : ${esc(b.t)}</p>`; return; }
    try { fn(b, el, ctx); } catch (e) { console.error('bloc', l.id, bi, e); el.innerHTML = `<p class="muted">Ce bloc n’a pas pu s’afficher.</p>`; }
  });
  if (l.mount) { const el = document.createElement('div'); el.className = 'blk'; host.appendChild(el); l.mount(el, API); }
  $('[data-finish]', app()).onclick = e => {
    const first = !S.lessons[l.id];
    S.lessons[l.id] = Date.now(); save();
    if (first) { PB.celebrate(e.currentTarget); PB.toast(pick(['Leçon terminée ! Yuna est fière de toi.', 'Et une leçon de plus dans la poche !', 'Bien joué, on continue ?'])); }
    setTimeout(() => { location.hash = next ? (nextChapter ? 'c-' + nextChapter.id : 'l-' + next.id) : 'accueil'; }, first ? 650 : 0);
  };
}

function viewGlossary() {
  head('lexique');
  const cats = [...new Set(PB.glossary.map(g => g.cat || 'Divers'))];
  app().innerHTML = `<header class="chap-head" style="--c:var(--sun)"><div class="wrap"><div class="cush">Aa</div><div><a class="crumb" href="#accueil">← Parcours</a><h1>Le lexique du dev</h1><p>Tous les mots qu’on entend en réunion avec des devs, expliqués simplement. ${PB.glossary.length} termes.</p></div></div></header>
  <div class="wrap section"><div class="search"><label class="sr" for="q">Rechercher un terme</label><input id="q" type="search" placeholder="Chercher : API, flexbox, clé étrangère…" autocomplete="off"></div>
  <div class="chips" role="group" aria-label="Filtrer par thème"><button class="chip" aria-pressed="true" data-c="">Tout</button>${cats.map(c => `<button class="chip" aria-pressed="false" data-c="${esc(c)}">${esc(c)}</button>`).join('')}</div>
  <div class="gloss" style="margin-top:18px"></div><p class="muted hidden" data-none>Aucun terme trouvé. Essaie un autre mot.</p></div>`;
  let cat = '';
  const list = [...PB.glossary].sort((a, b) => a.term.localeCompare(b.term, 'fr'));
  const draw = () => {
    const q = termKey($('#q').value);
    const items = list.filter(g => (!cat || (g.cat || 'Divers') === cat) && (!q || termKey(g.term + ' ' + (g.also || []).join(' ') + ' ' + g.def.replace(/<[^>]+>/g, '')).includes(q)));
    $('.gloss').innerHTML = items.map(g => `<article><h3>${esc(g.term)} <span class="tag">${esc(g.cat || 'Divers')}</span></h3><p>${rich(g.def)}</p>${g.say ? `<p class="say">${g.say}</p>` : ''}</article>`).join('');
    $('[data-none]').classList.toggle('hidden', items.length > 0);
  };
  $('#q').oninput = draw;
  $$('.chip').forEach(b => b.onclick = () => { cat = b.dataset.c; $$('.chip').forEach(x => x.setAttribute('aria-pressed', x === b)); draw(); });
  draw();
}

function viewMemo() {
  head('memo');
  app().innerHTML = `<header class="chap-head" style="--c:var(--mint)"><div class="wrap"><div class="cush">{ }</div><div><a class="crumb" href="#accueil">← Parcours</a><h1>L’antisèche</h1><p>L’essentiel de chaque chapitre sur une seule page, à garder ouverte pendant les cours et les TP.</p></div></div></header>
  <div class="wrap section"><div class="memo">${PB.memos.map(m => `<section><h3><i style="background:${m.color || 'var(--tang)'}"></i>${esc(m.title)}</h3><table>${m.rows.map(r => `<tr><td><code>${esc(r[0])}</code></td><td>${rich(r[1])}</td></tr>`).join('')}</table></section>`).join('')}</div></div>`;
}

const API = PB.api = { cat: PB.cat, paw: PB.paw, toast: PB.toast, celebrate: PB.celebrate, editor: PB.editor, preview: PB.preview, hl, esc, gameState: PB.gameState, save, rich, codeBox, ring };

function route(e) {
  $$('.pop').forEach(p => p.remove());
  const h = decodeURIComponent(location.hash.slice(1));
  let c, l;
  if (h.startsWith('c-') && (c = PB.chapters.find(x => x.id === h.slice(2)))) viewChapter(c);
  else if (h.startsWith('l-') && (l = lessonsAll().find(x => x.id === h.slice(2)))) viewLesson(l);
  else if (h === 'lexique') viewGlossary();
  else if (h === 'memo') viewMemo();
  else { viewHome(); if (h === 'parcours') { const p = $('#parcours'); p && p.scrollIntoView(); return; } }
  window.scrollTo(0, 0);
  if (e) { try { $('#app').focus({ preventScroll: true }); } catch (err) { } }
}
PB.start = () => {
  addEventListener('hashchange', route);
  route();
  $('#reset').onclick = e => {
    const b = e.currentTarget;
    if (!b.dataset.armed) { b.dataset.armed = 1; b.textContent = 'Sûre ? Clique encore pour tout effacer'; setTimeout(() => { delete b.dataset.armed; b.textContent = 'Effacer ma progression'; }, 4000); return; }
    PB.resetAll(); delete b.dataset.armed; b.textContent = 'Effacer ma progression'; PB.toast('Progression effacée.'); route();
  };
};
})();
