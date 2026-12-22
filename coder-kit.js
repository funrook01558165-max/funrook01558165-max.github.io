// Джарвис Кодер · «мгновенный набор»: быстрые исправления без ИИ, готовые проекты, ответы на частые вопросы.
// Всё здесь работает сразу, без мозга и без интернета.
(function () {
'use strict';
const lev = (a, b) => { if (a === b) return 0; const m = a.length, n = b.length; if (!m || !n) return m || n; let p = Array.from({ length: n + 1 }, (_, j) => j); for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; };
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const word = (code, from, to) => code.replace(new RegExp('(^|[^\\w$.])' + reEsc(from) + '(?![\\w$])', 'g'), (m, a) => a + to);
// идентификаторы из кода (без строк и комментариев)
function idents(code, lang) {
  const clean = code.replace(lang === 'python' ? /#[^\n]*/g : /\/\/[^\n]*|\/\*[\s\S]*?\*\//g, ' ').replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/g, ' ');
  return [...new Set(clean.match(/[A-Za-z_$][\w$]*/g) || [])];
}
function nearest(name, pool, max = 2) {
  let best = null, bd = 99;
  for (const w of pool) { if (w === name || Math.abs(w.length - name.length) > max) continue; const d = lev(name.toLowerCase(), w.toLowerCase()); if (d < bd || (d === bd && best && w.length > best.length)) { bd = d; best = w; } }
  return bd <= Math.max(1, Math.min(max, Math.floor(name.length / 3))) ? best : null;
}
const lineOf = err => { const m = String(err).match(/line (\d+)/i) || String(err).match(/строка (\d+)/i); return m ? +m[1] : 0; };
const setLine = (code, n, f) => { const L = code.split('\n'); if (n < 1 || n > L.length) return null; const nl = f(L[n - 1], L, n - 1); if (nl == null || nl === L[n - 1]) return null; L[n - 1] = nl; return L.join('\n'); };

const PY_MAP = { true: 'True', false: 'False', null: 'None', none: 'None', nil: 'None', printf: 'print', println: 'print', echo: 'print', len_: 'len', lenght: 'len', length: 'len', Print: 'print', Input: 'input', Int: 'int', Str: 'str', elseif: 'elif' };
const JS_MAP = { True: 'true', False: 'false', None: 'null', print: 'console.log', println: 'console.log', echo: 'console.log', elif: 'else if', nil: 'null', len: 'length' };
const DOM = ['getElementById', 'querySelector', 'querySelectorAll', 'addEventListener', 'createElement', 'appendChild', 'textContent', 'innerHTML', 'getContext', 'requestAnimationFrame', 'setTimeout', 'setInterval', 'removeChild', 'classList', 'getElementsByClassName', 'preventDefault', 'fillRect', 'clearRect', 'fillText', 'toFixed', 'toUpperCase', 'toLowerCase', 'parseInt', 'parseFloat', 'forEach', 'push', 'splice', 'includes', 'indexOf', 'localStorage', 'getItem', 'setItem', 'Math', 'floor', 'random', 'round'];

// ⚡ одна быстрая правка по тексту ошибки. Возвращает { code, what } или null
function quickFix(code, lang, err) {
  err = String(err || ''); const ln = lineOf(err);
  if (lang === 'python') {
    let m;
    if ((m = err.match(/NameError: name '(\w+)' is not defined(?:\. Did you mean: '(\w+)'\?)?/))) {
      const bad = m[1], to = PY_MAP[bad] || m[2] || nearest(bad, idents(code, 'python').concat(['print', 'input', 'len', 'range', 'int', 'str', 'float', 'list', 'dict', 'sum', 'min', 'max', 'abs', 'round', 'sorted', 'True', 'False', 'None']));
      if (to) return { code: word(code, bad, to), what: `опечатка: «${bad}» → «${to}»` };
      if ((m = code.match(new RegExp('^(\\s*)' + reEsc(bad) + '\\s*[+\\-*/]=', 'm')))) return { code: code.replace(m[0], m[1] + bad + ' = 0\n' + m[0]), what: `переменная «${bad}» не была создана — добавил ${bad} = 0` };
    }
    if (/Missing parentheses in call to 'print'/.test(err) && ln) { const r = setLine(code, ln, l => l.replace(/print\s+(.+?)\s*$/, 'print($1)')); if (r) return { code: r, what: 'print без скобок → print(...)' }; }
    if (/expected ':'/.test(err) && ln) { const r = setLine(code, ln, l => /:\s*(#.*)?$/.test(l) ? null : l.replace(/\s*(#.*)?$/, ':$1')); if (r) return { code: r, what: `не хватало «:» в строке ${ln}` }; }
    if (/Maybe you meant '==' or ':=' instead of '='|cannot assign to/.test(err) && ln) { const r = setLine(code, ln, l => /^\s*(if|elif|while)\b/.test(l) ? l.replace(/([^=!<>])=([^=])/, '$1==$2') : null); if (r) return { code: r, what: 'в условии нужно «==», а не «=»' }; }
    if (/IndentationError: expected an indented block/.test(err)) { const n = ln || 0; const L = code.split('\n'); let i = n ? n - 1 : -1; if (i < 0) for (let k = 0; k < L.length; k++) if (/:\s*$/.test(L[k])) { i = k + 1; break; } if (i >= 0 && i < L.length) { if (/:\s*$/.test(L[i])) i++; if (L[i] != null) { const base = (L[i - 1] || '').match(/^\s*/)[0]; L[i] = base + '    ' + L[i].trimStart(); return { code: L.join('\n'), what: `нужен отступ в строке ${i + 1}` }; } } }
    if (/IndentationError: unexpected indent|unindent does not match/.test(err) && ln) { const L = code.split('\n'); const prev = L.slice(0, ln - 1).reverse().find(x => x.trim()) || ''; const base = prev.match(/^\s*/)[0] + (/:\s*$/.test(prev) ? '    ' : ''); const r = setLine(code, ln, l => base + l.trimStart()); if (r) return { code: r, what: `лишний отступ в строке ${ln}` }; }
    if ((m = err.match(/'([(\[{])' was never closed/)) && ln) { const close = { '(': ')', '[': ']', '{': '}' }[m[1]]; const r = setLine(code, ln, l => l.replace(/\s*(#.*)?$/, close + '$1')); if (r) return { code: r, what: `не закрыта скобка ${m[1]} в строке ${ln}` }; }
    if (/unterminated string literal/.test(err) && ln) { const r = setLine(code, ln, l => { const q = (l.match(/["']/g) || []).pop(); return q ? l.replace(/\s*$/, q) : null; }); if (r) return { code: r, what: `не закрыта кавычка в строке ${ln}` }; }
    if (/can only concatenate str \(not "(int|float)"\) to str|unsupported operand/.test(err) && ln) { const line = code.split('\n')[ln - 1] || ''; const inp = [...code.matchAll(/^(\s*)(\w+)\s*=\s*input\((.*)\)\s*$/gm)].find(m => new RegExp('\\b' + m[2] + '\\b\\s*[-*/+%]|[-*/%]\\s*\\b' + m[2] + '\\b').test(line)); if (inp) return { code: code.replace(inp[0], `${inp[1]}${inp[2]} = int(input(${inp[3]}))`), what: `input() даёт текст — «${inp[2]}» превратил в число int()` }; }
    if (/can only concatenate str \(not "(int|float)"\) to str/.test(err) && ln) { const r = setLine(code, ln, l => l.replace(/\+\s*([A-Za-z_]\w*(?:\([^()]*\))?|\d+(?:\.\d+)?)(?=\s*(\+|\)|,|$))/g, (mm, x) => /^(str|f?["'])/.test(x) ? mm : '+ str(' + x + ')')); if (r) return { code: r, what: 'число склеивалось с текстом — обернул в str()' }; }
    if (/unsupported operand type\(s\) for [-+*/]+: '(int|float)' and 'str'|unsupported operand type\(s\) for [-+*/]+: 'str' and '(int|float)'|can't multiply sequence by non-int of type 'str'|not supported between instances of 'str' and 'int'|not supported between instances of 'int' and 'str'/.test(err)) { const m2 = code.match(/^(\s*)(\w+)\s*=\s*input\((.*)\)\s*$/m); if (m2) return { code: code.replace(m2[0], `${m2[1]}${m2[2]} = int(input(${m2[3]}))`), what: `input() даёт текст — «${m2[2]}» превратил в число int()` }; }
    if (/ZeroDivisionError/.test(err) && ln) { const r = setLine(code, ln, l => { const mm = l.match(/^(\s*)return\s+(.+?)\s*\/\s*(.+?)\s*$/); return mm ? `${mm[1]}return (${mm[2]}) / ${mm[3]} if ${mm[3]} else 0` : null; }); if (r) return { code: r, what: 'деление на ноль — добавил проверку' }; }
    if ((m = err.match(/AttributeError: '(\w+)' object has no attribute '(\w+)'/))) { const meth = { str: ['upper', 'lower', 'strip', 'split', 'replace', 'join', 'find', 'startswith', 'endswith', 'format', 'count', 'isdigit', 'title'], list: ['append', 'extend', 'insert', 'remove', 'pop', 'sort', 'reverse', 'index', 'count', 'clear', 'copy'], dict: ['keys', 'values', 'items', 'get', 'update', 'pop', 'setdefault'] }[m[1]], to = meth && (m[2] === 'push' ? 'append' : m[2] === 'length' ? null : nearest(m[2], meth)); if (to) return { code: code.replace(new RegExp('\\.' + m[2] + '\\b', 'g'), '.' + to), what: `у ${m[1]} нет «.${m[2]}» → «.${to}»` }; if (m[2] === 'length') return { code: code.replace(/([\w\]\)]+)\.length\b(\(\))?/g, 'len($1)'), what: '.length → len(...)' }; }
    return null;
  }
  // ---- JavaScript / HTML ----
  let m;
  const html = lang === 'html' ? code : '', ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(x => x[1]);
  if ((m = err.match(/ReferenceError: (\w+) is not defined/))) {
    const bad = m[1], to = JS_MAP[bad] || nearest(bad, idents(code, 'js').concat(DOM, ['document', 'window', 'console', 'alert', 'Math', 'Date', 'JSON', 'Number', 'String', 'Array'])) || (ids.includes(bad) ? null : null);
    if (to) return { code: word(code, bad, to), what: `опечатка: «${bad}» → «${to}»` };
    if ((m = code.match(new RegExp('(^|\\n)(\\s*)' + reEsc(bad) + '\\s*(=|\\+\\+|\\+=)(?!=)')))) return { code: code.replace(m[0], m[1] + m[2] + 'let ' + bad + ' = 0;\n' + m[0].slice(m[1].length)), what: `переменная «${bad}» не была объявлена — добавил let` };
  }
  if ((m = err.match(/(?:document\.)?(\w+) is not a function/))) { const bad = m[1], to = nearest(bad, DOM, 3); if (to) return { code: code.replace(new RegExp('\\.' + reEsc(bad) + '\\b', 'g'), '.' + to), what: `опечатка в функции: «${bad}» → «${to}»` }; }
  if (/Cannot (?:set|read) properties of null/.test(err) && lang === 'html') {
    for (const mm of code.matchAll(/getElementById\(\s*(['"])([^'"]+)\1\s*\)|querySelector\(\s*(['"])#([\w-]+)\3\s*\)/g)) { const id = mm[2] || mm[4]; if (ids.includes(id)) continue; const to = nearest(id, ids, 3); if (to) return { code: code.split(mm[0]).join(mm[0].replace(id, to)), what: `нет элемента id="${id}" — правильно «${to}»` }; }
    // скрипт стоит раньше элементов → переносим в конец body
    const hs = code.match(/<head[^>]*>[\s\S]*?(<script(?![^>]*src)[^>]*>[\s\S]*?<\/script>)[\s\S]*?<\/head>/i);
    if (hs && /getElementById|querySelector/.test(hs[1]) && /<\/body>/i.test(code)) return { code: code.replace(hs[1], '').replace(/<\/body>/i, hs[1] + '\n</body>'), what: 'скрипт запускался раньше, чем появились кнопки — перенёс в конец страницы' };
  }
  if (/Unexpected end of input|missing \) after argument list|missing } after|Unexpected token '\)'|Unexpected token '}'/.test(err)) {
    const src = lang === 'html' ? (code.match(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/gi) || []).map(x => x.replace(/<\/?script[^>]*>/gi, '')).find(x => { try { new Function(x); return false; } catch (_) { return true; } }) : code;
    if (src != null) { const s0 = src.replace(/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`|\/\/[^\n]*/g, ''); const need = { ')': (s0.match(/\(/g) || []).length - (s0.match(/\)/g) || []).length, '}': (s0.match(/\{/g) || []).length - (s0.match(/\}/g) || []).length };
      if (need[')'] > 0 || need['}'] > 0) { const add = ')'.repeat(Math.max(0, need[')'])) + '\n' + '}'.repeat(Math.max(0, need['}'])); const fixed = src.replace(/\s*$/, add + '\n'); try { new Function(fixed); return { code: code.replace(src, fixed), what: 'не хватало закрывающих скобок — добавил' }; } catch (_) {} } }
  }
  if ((m = err.match(/(?:BLANK: the page shows nothing)/)) && lang === 'html' && /<canvas/i.test(code) && !/\.width\s*=|width=/i.test(code)) return { code: code.replace(/<canvas([^>]*)>/i, '<canvas$1 width="360" height="640">'), what: 'у холста не было размера — добавил' };
  return null;
}

// 🔁 «чиню и проверяю сам»: запуск → быстрая правка → снова запуск … пока не станет чисто
async function repairLoop(code, lang, run, onStep, max = 6) {
  const steps = []; let err = await run(code);
  for (let i = 0; i < max && err; i++) {
    const f = quickFix(code, lang, err);
    if (!f || f.code === code) break;
    steps.push({ err, what: f.what }); onStep && onStep(f.what, err);
    code = f.code; err = await run(code);
  }
  return { code, err, steps };
}

// ======================= ⚡ ГОТОВЫЕ ПРОЕКТЫ (мгновенно) =======================
const head = (t, css) => `<!DOCTYPE html>\n<html lang="ru">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no">\n<title>${t}</title>\n<style>\n*{box-sizing:border-box}\nbody{margin:0;min-height:100vh;background:#0d1117;color:#fff;font-family:system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:16px;touch-action:manipulation}\nbutton{font:inherit;border:0;border-radius:14px;padding:12px 18px;background:#2f81f7;color:#fff;font-weight:700;cursor:pointer}\nbutton:active{transform:scale(.96)}\n${css}\n</style>\n</head>\n<body>\n`;
const TEMPLATES = [
  { id: 'snake', re: /зме[йе]к|snake/i, title: '🐍 Змейка', code: head('Змейка', `canvas{background:#161b22;border-radius:14px;max-width:100%;touch-action:none}\n#pad{display:grid;grid-template-columns:repeat(3,64px);gap:8px}\n#pad button{height:56px;font-size:22px;padding:0}\n.top{display:flex;gap:20px;font-size:18px}`) + `<div class="top"><div>🍎 Счёт: <b id="score">0</b></div><div>🏆 Рекорд: <b id="best">0</b></div></div>
<canvas id="game" width="320" height="320"></canvas>
<div id="pad"><span></span><button data-d="up">⬆</button><span></span><button data-d="left">⬅</button><button id="restart">⟳</button><button data-d="right">➡</button><span></span><button data-d="down">⬇</button><span></span></div>
<p style="opacity:.6;margin:0">Свайпай по полю, жми кнопки или стрелки</p>
<script>
// === настройки ===
const SIZE = 16, CELLS = 20;
const cv = document.getElementById('game'), g = cv.getContext('2d');
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
let snake, dir, nextDir, food, score, alive, timer;
let best = +localStorage.getItem('snakeBest') || 0;
document.getElementById('best').textContent = best;

function start() {
  snake = [[10, 10], [9, 10], [8, 10]]; dir = 'right'; nextDir = 'right'; score = 0; alive = true;
  document.getElementById('score').textContent = 0; placeFood();
  clearInterval(timer); timer = setInterval(step, 120); draw();
}
function placeFood() {
  do { food = [Math.floor(Math.random() * CELLS), Math.floor(Math.random() * CELLS)]; }
  while (snake.some(p => p[0] === food[0] && p[1] === food[1]));
}
function turn(d) { // нельзя развернуться назад
  const [x, y] = DIRS[d], [cx, cy] = DIRS[dir];
  if (x + cx !== 0 || y + cy !== 0) nextDir = d;
}
function step() {
  dir = nextDir; const [dx, dy] = DIRS[dir];
  const head = [snake[0][0] + dx, snake[0][1] + dy];
  const hitWall = head[0] < 0 || head[1] < 0 || head[0] >= CELLS || head[1] >= CELLS;
  const hitSelf = snake.some(p => p[0] === head[0] && p[1] === head[1]);
  if (hitWall || hitSelf) return gameOver();
  snake.unshift(head);
  if (head[0] === food[0] && head[1] === food[1]) {
    score++; document.getElementById('score').textContent = score; placeFood();
  } else snake.pop();
  draw();
}
function draw() {
  g.fillStyle = '#161b22'; g.fillRect(0, 0, cv.width, cv.height);
  g.fillStyle = '#ff5c5c'; g.beginPath(); g.arc(food[0] * SIZE + 8, food[1] * SIZE + 8, 7, 0, 7); g.fill();
  snake.forEach((p, i) => { g.fillStyle = i ? '#3fb950' : '#7ee787'; g.fillRect(p[0] * SIZE + 1, p[1] * SIZE + 1, SIZE - 2, SIZE - 2); });
}
function gameOver() {
  alive = false; clearInterval(timer);
  if (score > best) { best = score; localStorage.setItem('snakeBest', best); document.getElementById('best').textContent = best; }
  g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, 0, cv.width, cv.height);
  g.fillStyle = '#fff'; g.font = 'bold 26px system-ui'; g.textAlign = 'center';
  g.fillText('Игра окончена', 160, 150); g.font = '18px system-ui'; g.fillText('Нажми ⟳, чтобы играть снова', 160, 185);
}
// управление: клавиатура, кнопки, свайпы
addEventListener('keydown', e => { const k = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right' }[e.key]; if (k) { e.preventDefault(); turn(k); } });
document.querySelectorAll('[data-d]').forEach(b => b.addEventListener('pointerdown', () => turn(b.dataset.d)));
document.getElementById('restart').onclick = start;
let sx = 0, sy = 0;
cv.addEventListener('pointerdown', e => { sx = e.clientX; sy = e.clientY; });
cv.addEventListener('pointerup', e => { const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return; turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up')); });
start();
</script>
</body>
</html>` },
  { id: 'clicker', re: /кликер|clicker|монет[уак].*наж|тапалк/i, title: '🪙 Кликер с магазином', code: head('Кликер', `#coin{font-size:110px;background:none;padding:0;filter:drop-shadow(0 8px 20px rgba(255,200,0,.35));transition:transform .08s}\n#coin:active{transform:scale(.9)}\n.big{font-size:34px;font-weight:800}\n.shop{display:grid;gap:10px;width:100%;max-width:360px}\n.shop button{display:flex;justify-content:space-between;background:#21262d}\n.shop button:disabled{opacity:.45}\n.pop{position:fixed;pointer-events:none;font-weight:800;color:#ffd33d;animation:up .8s forwards}\n@keyframes up{to{transform:translateY(-60px);opacity:0}}`) + `<div class="big">🪙 <span id="coins">0</span></div>
<div style="opacity:.7">+<span id="perClick">1</span> за клик · +<span id="perSec">0</span> в секунду</div>
<button id="coin">🪙</button>
<div class="shop" id="shop"></div>
<button id="reset" style="background:#30363d;font-size:13px">Сбросить прогресс</button>
<script>
// улучшения: название, цена, что даёт
const UPGRADES = [
  { id: 'finger', name: '👆 Сильный палец', price: 10, click: 1, sec: 0 },
  { id: 'robot', name: '🤖 Робот-кликер', price: 50, click: 0, sec: 1 },
  { id: 'mine', name: '⛏ Шахта', price: 300, click: 0, sec: 8 },
  { id: 'bank', name: '🏦 Банк', price: 2000, click: 10, sec: 50 }
];
let save = JSON.parse(localStorage.getItem('clicker') || '{"coins":0,"own":{}}');
const owned = id => save.own[id] || 0;
const price = u => Math.round(u.price * Math.pow(1.15, owned(u.id)));
const perClick = () => 1 + UPGRADES.reduce((s, u) => s + u.click * owned(u.id), 0);
const perSec = () => UPGRADES.reduce((s, u) => s + u.sec * owned(u.id), 0);

function draw() {
  document.getElementById('coins').textContent = Math.floor(save.coins);
  document.getElementById('perClick').textContent = perClick();
  document.getElementById('perSec').textContent = perSec();
  document.getElementById('shop').innerHTML = UPGRADES.map(u => '<button data-id="' + u.id + '"' + (save.coins < price(u) ? ' disabled' : '') + '><span>' + u.name + ' (' + owned(u.id) + ')</span><span>🪙 ' + price(u) + '</span></button>').join('');
}
function keep() { localStorage.setItem('clicker', JSON.stringify(save)); }
document.getElementById('coin').addEventListener('pointerdown', e => {
  save.coins += perClick(); keep(); draw();
  const p = document.createElement('div'); p.className = 'pop'; p.textContent = '+' + perClick();
  p.style.left = e.clientX + 'px'; p.style.top = e.clientY + 'px'; document.body.appendChild(p); setTimeout(() => p.remove(), 800);
});
document.getElementById('shop').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const u = UPGRADES.find(x => x.id === b.dataset.id);
  if (save.coins >= price(u)) { save.coins -= price(u); save.own[u.id] = owned(u.id) + 1; keep(); draw(); }
});
document.getElementById('reset').onclick = () => { if (confirm('Точно сбросить?')) { save = { coins: 0, own: {} }; keep(); draw(); } };
setInterval(() => { save.coins += perSec() / 10; draw(); }, 100);
setInterval(keep, 2000);
draw();
</script>
</body>
</html>` },
  { id: 'calc', re: /калькулятор|calculator/i, title: '🧮 Калькулятор', code: head('Калькулятор', `.calc{width:100%;max-width:340px;background:#161b22;border-radius:22px;padding:16px}\n#screen{font-size:42px;text-align:right;padding:10px 6px;min-height:64px;overflow-x:auto;white-space:nowrap}\n#hist{text-align:right;opacity:.5;min-height:20px;font-size:15px}\n.keys{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}\n.keys button{height:64px;font-size:24px;background:#21262d}\n.keys .op{background:#2f81f7}\n.keys .eq{background:#3fb950}\n.keys .fn{background:#30363d}`) + `<div class="calc">
  <div id="hist"></div>
  <div id="screen">0</div>
  <div class="keys" id="keys"></div>
</div>
<script>
const KEYS = ['C', '⌫', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '±', '0', '.', '='];
let expr = '';
const screen = document.getElementById('screen'), hist = document.getElementById('hist');
document.getElementById('keys').innerHTML = KEYS.map(k => '<button class="' + ('÷×−+'.includes(k) ? 'op' : k === '=' ? 'eq' : 'C⌫%±'.includes(k) ? 'fn' : '') + '">' + k + '</button>').join('');

function show() { screen.textContent = expr || '0'; }
function calc() {
  // переводим значки в JavaScript и считаем безопасно (только цифры и знаки)
  const js = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  if (!/^[0-9+*/.() %-]+$/.test(js)) return 'Ошибка';
  try { const r = Function('return (' + js.replace(/%/g, '/100') + ')')(); return Number.isFinite(r) ? String(+r.toFixed(10)) : 'Ошибка'; } catch (e) { return 'Ошибка'; }
}
function press(k) {
  if (k === 'C') expr = '';
  else if (k === '⌫') expr = expr.slice(0, -1);
  else if (k === '=') { hist.textContent = expr + ' ='; expr = calc(); if (expr === 'Ошибка') { show(); expr = ''; return; } }
  else if (k === '±') expr = expr.startsWith('−') ? expr.slice(1) : '−' + expr;
  else { if (expr === 'Ошибка') expr = ''; if ('÷×−+'.includes(k) && '÷×−+'.includes(expr.slice(-1))) expr = expr.slice(0, -1); expr += k; }
  show();
}
document.getElementById('keys').addEventListener('click', e => { if (e.target.tagName === 'BUTTON') press(e.target.textContent); });
addEventListener('keydown', e => { const k = { '*': '×', '/': '÷', '-': '−', Enter: '=', Backspace: '⌫', Escape: 'C' }[e.key] || e.key; if (KEYS.includes(k)) press(k); });
</script>
</body>
</html>` },
  { id: 'ttt', re: /крестики|tic.?tac|нолик/i, title: '❌⭕ Крестики-нолики с ботом', code: head('Крестики-нолики', `.board{display:grid;grid-template-columns:repeat(3,96px);gap:8px}\n.board button{height:96px;font-size:52px;background:#21262d;padding:0}\n.board button.win{background:#238636}\n#msg{font-size:22px;font-weight:700;min-height:30px}\n.row{display:flex;gap:10px}`) + `<div id="msg">Твой ход: ❌</div>
<div class="board" id="board"></div>
<div class="row"><button id="again">⟳ Заново</button><button id="mode" style="background:#30363d">🤖 Бот: умный</button></div>
<div style="opacity:.7">Ты <b id="w">0</b> · Ничья <b id="d">0</b> · Бот <b id="l">0</b></div>
<script>
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let cells, over, smart = true; const stat = { w: 0, d: 0, l: 0 };
const board = document.getElementById('board');
function winner(c) { for (const l of LINES) if (c[l[0]] && c[l[0]] === c[l[1]] && c[l[1]] === c[l[2]]) return l; return null; }
function draw() { board.innerHTML = cells.map((v, i) => '<button data-i="' + i + '">' + (v === 'X' ? '❌' : v === 'O' ? '⭕' : '') + '</button>').join(''); }
function end(text, line, key) { over = true; document.getElementById('msg').textContent = text; if (line) line.forEach(i => board.children[i].classList.add('win')); stat[key]++; document.getElementById(key).textContent = stat[key]; }
// умный бот: минимакс (перебирает все ходы)
function best(c, me) {
  const w = winner(c); if (w) return { s: c[w[0]] === 'O' ? 1 : -1 };
  if (c.every(Boolean)) return { s: 0 };
  let b = { s: me === 'O' ? -2 : 2 };
  c.forEach((v, i) => { if (v) return; c[i] = me; const r = best(c, me === 'O' ? 'X' : 'O'); c[i] = null; if (me === 'O' ? r.s > b.s : r.s < b.s) b = { s: r.s, i }; });
  return b;
}
function botMove() {
  const free = cells.map((v, i) => v ? -1 : i).filter(i => i >= 0);
  const i = smart && Math.random() > 0.15 ? best(cells, 'O').i : free[Math.floor(Math.random() * free.length)];
  cells[i] = 'O'; draw(); check();
}
function check() {
  const w = winner(cells);
  if (w) return end(cells[w[0]] === 'X' ? '🎉 Ты победил!' : '🤖 Бот победил', w, cells[w[0]] === 'X' ? 'w' : 'l'), true;
  if (cells.every(Boolean)) return end('🤝 Ничья', null, 'd'), true;
  return false;
}
board.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || over) return; const i = +b.dataset.i; if (cells[i]) return;
  cells[i] = 'X'; draw(); if (check()) return;
  document.getElementById('msg').textContent = '🤖 Бот думает…'; over = true;
  setTimeout(() => { over = false; botMove(); if (!over) document.getElementById('msg').textContent = 'Твой ход: ❌'; }, 350);
});
function start() { cells = Array(9).fill(null); over = false; document.getElementById('msg').textContent = 'Твой ход: ❌'; draw(); }
document.getElementById('again').onclick = start;
document.getElementById('mode').onclick = e => { smart = !smart; e.target.textContent = smart ? '🤖 Бот: умный' : '🤖 Бот: лёгкий'; start(); };
start();
</script>
</body>
</html>` },
  { id: 'todo', re: /todo|список дел|задач[иа]? на|планировщик|to.?do/i, title: '✅ Список дел', code: head('Список дел', `body{justify-content:flex-start}\n.box{width:100%;max-width:420px}\n.add{display:flex;gap:8px}\ninput{flex:1;font:inherit;padding:12px;border-radius:12px;border:1px solid #30363d;background:#161b22;color:#fff}\nul{list-style:none;padding:0}\nli{display:flex;align-items:center;gap:10px;background:#161b22;border-radius:12px;padding:12px;margin:8px 0}\nli.done span{text-decoration:line-through;opacity:.5}\nli span{flex:1;word-break:break-word}\nli button{padding:6px 10px;background:#30363d}\n.f{display:flex;gap:6px}\n.f button{background:#21262d;padding:8px 12px;font-size:14px}\n.f button.on{background:#2f81f7}`) + `<div class="box">
  <h1>✅ Мои дела</h1>
  <div class="add"><input id="text" placeholder="Что нужно сделать?"><button id="add">＋</button></div>
  <div class="f" id="filters"><button data-f="all" class="on">Все</button><button data-f="todo">Надо</button><button data-f="done">Сделано</button></div>
  <ul id="list"></ul>
  <p id="left" style="opacity:.6"></p>
</div>
<script>
let tasks = JSON.parse(localStorage.getItem('todo') || '[]'), filter = 'all';
const keep = () => localStorage.setItem('todo', JSON.stringify(tasks));
const safe = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
function draw() {
  const show = tasks.filter(t => filter === 'all' || (filter === 'done') === t.done);
  document.getElementById('list').innerHTML = show.map(t => '<li class="' + (t.done ? 'done' : '') + '" data-id="' + t.id + '"><input type="checkbox" ' + (t.done ? 'checked' : '') + '><span>' + safe(t.text) + '</span><button>🗑</button></li>').join('') || '<p style="opacity:.5">Пусто 🎉</p>';
  document.getElementById('left').textContent = 'Осталось: ' + tasks.filter(t => !t.done).length;
}
function add() { const i = document.getElementById('text'), v = i.value.trim(); if (!v) return; tasks.unshift({ id: Date.now(), text: v, done: false }); i.value = ''; keep(); draw(); }
document.getElementById('add').onclick = add;
document.getElementById('text').addEventListener('keydown', e => { if (e.key === 'Enter') add(); });
document.getElementById('list').addEventListener('click', e => {
  const li = e.target.closest('li'); if (!li) return; const t = tasks.find(x => x.id === +li.dataset.id);
  if (e.target.tagName === 'BUTTON') tasks = tasks.filter(x => x !== t); else if (e.target.type === 'checkbox') t.done = e.target.checked;
  keep(); draw();
});
document.getElementById('filters').addEventListener('click', e => { if (!e.target.dataset.f) return; filter = e.target.dataset.f; document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('on', b === e.target)); draw(); });
draw();
</script>
</body>
</html>` },
  { id: 'timer', re: /таймер|секундомер|timer|stopwatch|помодоро/i, title: '⏱ Таймер и секундомер', code: head('Таймер', `#time{font-size:64px;font-variant-numeric:tabular-nums;font-weight:800}\n.row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}\n.tabs button{background:#21262d}\n.tabs button.on{background:#2f81f7}\n#laps{opacity:.8;max-height:160px;overflow:auto}`) + `<div class="row tabs"><button id="tSw" class="on">⏱ Секундомер</button><button id="tTm">⏳ Таймер</button></div>
<div id="time">00:00.0</div>
<div class="row" id="presets" hidden><button data-m="1">1 мин</button><button data-m="5">5 мин</button><button data-m="25">25 мин</button></div>
<div class="row"><button id="go">▶ Старт</button><button id="lap" style="background:#30363d">⏺ Круг</button><button id="reset" style="background:#30363d">⟲ Сброс</button></div>
<div id="laps"></div>
<script>
let mode = 'sw', running = false, startAt = 0, acc = 0, total = 60000, raf = 0;
const fmt = ms => { ms = Math.max(0, ms); const m = Math.floor(ms / 60000), s = Math.floor(ms / 1000) % 60, d = Math.floor(ms / 100) % 10; return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0') + '.' + d; };
const now = () => acc + (running ? performance.now() - startAt : 0);
function tick() {
  const t = mode === 'sw' ? now() : total - now();
  document.getElementById('time').textContent = fmt(t);
  if (mode === 'tm' && t <= 0 && running) { running = false; acc = total; beep(); document.getElementById('go').textContent = '▶ Старт'; }
  if (running) raf = requestAnimationFrame(tick);
}
function beep() { try { const a = new AudioContext(), o = a.createOscillator(); o.connect(a.destination); o.frequency.value = 880; o.start(); setTimeout(() => o.stop(), 600); } catch (e) {} if (navigator.vibrate) navigator.vibrate([300, 100, 300]); }
document.getElementById('go').onclick = () => {
  if (running) { acc = now(); running = false; } else { if (mode === 'tm' && now() >= total) acc = 0; startAt = performance.now(); running = true; tick(); }
  document.getElementById('go').textContent = running ? '⏸ Пауза' : '▶ Старт';
};
document.getElementById('reset').onclick = () => { running = false; acc = 0; document.getElementById('laps').innerHTML = ''; document.getElementById('go').textContent = '▶ Старт'; tick(); };
document.getElementById('lap').onclick = () => { if (mode === 'sw') document.getElementById('laps').insertAdjacentHTML('afterbegin', '<div>Круг: ' + fmt(now()) + '</div>'); };
function setMode(m) { mode = m; document.getElementById('tSw').classList.toggle('on', m === 'sw'); document.getElementById('tTm').classList.toggle('on', m === 'tm'); document.getElementById('presets').hidden = m === 'sw'; document.getElementById('lap').hidden = m === 'tm'; document.getElementById('reset').click(); }
document.getElementById('tSw').onclick = () => setMode('sw');
document.getElementById('tTm').onclick = () => setMode('tm');
document.getElementById('presets').addEventListener('click', e => { if (e.target.dataset.m) { total = e.target.dataset.m * 60000; document.getElementById('reset').click(); } });
tick();
</script>
</body>
</html>` },
  { id: 'quiz', re: /викторин|квиз|quiz|тест с вопрос/i, title: '❓ Викторина', code: head('Викторина', `.box{width:100%;max-width:420px;text-align:center}\n#q{font-size:22px;font-weight:700;margin:16px 0}\n#answers{display:grid;gap:10px}\n#answers button{background:#21262d}\n#answers button.ok{background:#238636}\n#answers button.bad{background:#da3633}\n.bar{height:8px;background:#21262d;border-radius:9px;overflow:hidden}\n.bar i{display:block;height:100%;background:#2f81f7;transition:width .3s}`) + `<div class="box">
  <div class="bar"><i id="prog"></i></div>
  <div id="q"></div>
  <div id="answers"></div>
  <p id="info" style="opacity:.7"></p>
  <button id="next" hidden>Дальше ➜</button>
</div>
<script>
// вопросы: текст, варианты, номер правильного (с нуля). Добавляй свои!
const QUESTIONS = [
  { q: 'Сколько будет 7 × 8?', a: ['54', '56', '64', '48'], ok: 1 },
  { q: 'Какой язык делает сайты интерактивными?', a: ['HTML', 'CSS', 'JavaScript', 'SQL'], ok: 2 },
  { q: 'Самая большая планета Солнечной системы?', a: ['Земля', 'Сатурн', 'Марс', 'Юпитер'], ok: 3 },
  { q: 'Сколько битов в одном байте?', a: ['8', '10', '16', '4'], ok: 0 },
  { q: 'Что выведет print(2 ** 3) в Python?', a: ['6', '8', '9', '23'], ok: 1 }
];
let i = 0, score = 0;
function show() {
  const Q = QUESTIONS[i];
  document.getElementById('prog').style.width = (i / QUESTIONS.length * 100) + '%';
  document.getElementById('q').textContent = (i + 1) + '/' + QUESTIONS.length + '. ' + Q.q;
  document.getElementById('answers').innerHTML = Q.a.map((t, k) => '<button data-k="' + k + '">' + t + '</button>').join('');
  document.getElementById('info').textContent = ''; document.getElementById('next').hidden = true;
}
document.getElementById('answers').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !document.getElementById('next').hidden) return;
  const Q = QUESTIONS[i], k = +b.dataset.k, all = document.querySelectorAll('#answers button');
  all[Q.ok].classList.add('ok'); if (k !== Q.ok) b.classList.add('bad'); else score++;
  document.getElementById('info').textContent = k === Q.ok ? '✅ Верно!' : '❌ Правильно: ' + Q.a[Q.ok];
  document.getElementById('next').hidden = false;
});
document.getElementById('next').onclick = () => {
  i++;
  if (i < QUESTIONS.length) return show();
  document.getElementById('prog').style.width = '100%';
  document.getElementById('q').textContent = '🏁 Результат: ' + score + ' из ' + QUESTIONS.length;
  document.getElementById('answers').innerHTML = '<button id="again">⟳ Ещё раз</button>';
  document.getElementById('again').onclick = () => { i = 0; score = 0; show(); };
  document.getElementById('info').textContent = score === QUESTIONS.length ? '🏆 Идеально!' : score >= 3 ? '👍 Хорошо!' : '📚 Попробуй ещё';
  document.getElementById('next').hidden = true;
};
show();
</script>
</body>
</html>` },
  { id: 'paint', re: /рисовалк|рисова(ть|ние)|paint|холст для рис|draw app/i, title: '🎨 Рисовалка', code: head('Рисовалка', `body{justify-content:flex-start;padding:10px}\ncanvas{background:#fff;border-radius:14px;touch-action:none;width:100%;max-width:520px;height:60vh}\n.tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:center}\n.c{width:34px;height:34px;border-radius:50%;padding:0;border:3px solid transparent}\n.c.on{border-color:#fff}\ninput[type=range]{width:110px}`) + `<div class="tools" id="colors"></div>
<canvas id="cv"></canvas>
<div class="tools"><label>Кисть <input type="range" id="size" min="2" max="40" value="8"></label><button id="eraser" style="background:#30363d">🧽 Ластик</button><button id="undo" style="background:#30363d">↶</button><button id="clear" style="background:#30363d">🗑</button><button id="save">💾 Сохранить</button></div>
<script>
const COLORS = ['#111111', '#ff3b30', '#ff9500', '#ffcc00', '#34c759', '#0a84ff', '#5856d6', '#ff2d55', '#8e5a2b'];
const cv = document.getElementById('cv'), g = cv.getContext('2d');
let color = COLORS[0], eraser = false, drawing = false, last = null; const history = [];
function fit() { const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1, img = cv.width ? g.getImageData(0, 0, cv.width, cv.height) : null; cv.width = r.width * d; cv.height = r.height * d; g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = '#fff'; g.fillRect(0, 0, r.width, r.height); if (img) g.putImageData(img, 0, 0); }
document.getElementById('colors').innerHTML = COLORS.map((c, i) => '<button class="c' + (i ? '' : ' on') + '" style="background:' + c + '" data-c="' + c + '"></button>').join('');
document.getElementById('colors').addEventListener('click', e => { if (!e.target.dataset.c) return; color = e.target.dataset.c; eraser = false; document.querySelectorAll('.c').forEach(b => b.classList.toggle('on', b === e.target)); });
const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
cv.addEventListener('pointerdown', e => { drawing = true; last = pos(e); history.push(g.getImageData(0, 0, cv.width, cv.height)); if (history.length > 30) history.shift(); cv.setPointerCapture(e.pointerId); line(last, last); });
cv.addEventListener('pointermove', e => { if (!drawing) return; const p = pos(e); line(last, p); last = p; });
addEventListener('pointerup', () => drawing = false);
function line(a, b) { g.strokeStyle = eraser ? '#fff' : color; g.lineWidth = +document.getElementById('size').value; g.lineCap = g.lineJoin = 'round'; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
document.getElementById('eraser').onclick = () => eraser = !eraser;
document.getElementById('undo').onclick = () => { const h = history.pop(); if (h) g.putImageData(h, 0, 0); };
document.getElementById('clear').onclick = () => { history.push(g.getImageData(0, 0, cv.width, cv.height)); g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); };
document.getElementById('save').onclick = () => { const a = document.createElement('a'); a.download = 'рисунок.png'; a.href = cv.toDataURL(); a.click(); };
fit(); addEventListener('resize', fit);
</script>
</body>
</html>` },
  { id: 'pyguess', lang: 'python', re: /угада[йть].*числ|guess.*number/i, title: '🎲 Угадай число (Python)', code: `import random

# Компьютер загадывает число, а ты угадываешь
def play():
    secret = random.randint(1, 100)
    tries = 0
    print("Я загадал число от 1 до 100. Угадай!")
    while True:
        text = input("Твоё число: ")
        if not text.isdigit():
            print("Нужно ввести число 🙂")
            continue
        guess = int(text)
        tries += 1
        if guess < secret:
            print("Больше ⬆")
        elif guess > secret:
            print("Меньше ⬇")
        else:
            print("🎉 Угадал за", tries, "попыток!")
            break

if __name__ == "__main__":
    play()
` }
];

// ======================= ⚡ ЧАСТЫЕ ВОПРОСЫ (мгновенно) =======================
const FAQ = [
  [/перенести (в|на) (телефон|codeonthego|код|андроид)|как (это |его )?(установить|поставить на телефон)|в codeonthego|codeonthego/i, '📲 **Как сделать из игры приложение:**\n1. Под кодом нажми **📲 В приложение Android**.\n2. Впиши имя пакета: это первая строка твоего `MainActivity.java` в CodeOnTheGo, после слова `package`.\n3. Нажми **📋 Скопировать**.\n4. В CodeOnTheGo открой `MainActivity.java`, удали весь текст и вставь новый.\n5. Нажми ▶ **Build**, и приложение готово 🎉\nМенять нужно **только один файл**.'],
  [/что такое переменн/i, '**Переменная** — это коробка с названием, куда кладут значение.\n```python\nage = 13        # положили 13 в коробку «age»\nname = "Аня"\nprint(name, age)  # Аня 13\n```\nЗначение можно менять: `age = age + 1`.'],
  [/(что такое|как работает) (цикл )?for|цикл for/i, '**Цикл for** повторяет действия для каждого элемента.\n```python\nfor i in range(1, 6):\n    print("Привет", i)\n```\nНапечатает «Привет 1» … «Привет 5». `range(1, 6)` — числа от 1 до 5 (6 не входит).'],
  [/(что такое|как работает) (цикл )?while|цикл while/i, '**Цикл while** повторяет, пока условие верно.\n```python\nn = 3\nwhile n > 0:\n    print(n)\n    n -= 1\nprint("Старт! 🚀")\n```\n⚠ Не забудь менять переменную, иначе цикл будет бесконечным.'],
  [/что такое функци/i, '**Функция** — это мини-программа с названием, которую можно вызывать много раз.\n```python\ndef hello(name):\n    return "Привет, " + name + "!"\n\nprint(hello("Боря"))\n```\n`def` — создать, `return` — вернуть результат.'],
  [/что такое (список|массив)/i, '**Список (массив)** — много значений в одной переменной.\n```python\nfruits = ["яблоко", "банан", "киви"]\nprint(fruits[0])      # яблоко (счёт с нуля!)\nfruits.append("манго")\nprint(len(fruits))    # 4\n```'],
  [/что такое (if|услови)|как работает if/i, '**if** — это «если».\n```python\nage = 13\nif age >= 18:\n    print("Взрослый")\nelif age >= 13:\n    print("Подросток")\nelse:\n    print("Ребёнок")\n```'],
  [/что такое класс|что такое ооп|объектн/i, '**Класс** — это чертёж, по которому создают объекты.\n```python\nclass Dog:\n    def __init__(self, name):\n        self.name = name\n    def bark(self):\n        print(self.name, "говорит: Гав!")\n\nrex = Dog("Рекс")\nrex.bark()\n```\nООП = программа из объектов, у которых есть данные и действия.'],
  [/что такое api/i, '**API** — это «меню» программы, через которое другие программы просят у неё данные.\nНапример, сайт погоды даёт API: ты отправляешь город — он отвечает температурой.\n```javascript\nfetch("https://api.example.com/weather?city=Moscow")\n  .then(r => r.json())\n  .then(data => console.log(data.temp));\n```\n⚠ Ключи API никогда не выкладывай в интернет.'],
  [/что такое html/i, '**HTML** — язык, которым описывают, **что есть** на странице: заголовки, кнопки, картинки.\n```html\n<h1>Мой сайт</h1>\n<p>Привет!</p>\n<button>Нажми</button>\n```\nCSS делает это красивым, JavaScript — живым.'],
  [/что такое css/i, '**CSS** — язык оформления: цвета, размеры, расположение.\n```css\nbutton {\n  background: blue;\n  color: white;\n  border-radius: 12px;\n}\n```'],
  [/что такое (javascript|js)\b/i, '**JavaScript** — язык, который делает сайт живым: реагирует на нажатия, считает, рисует игры.\n```javascript\ndocument.querySelector("button").onclick = () => alert("Привет!");\n```'],
  [/что такое python|питон это/i, '**Python** — простой и очень популярный язык. На нём делают ИИ, ботов, игры, программы.\n```python\nprint("Привет, мир!")\n```'],
  [/что такое git|зачем git/i, '**Git** — «машина времени» для кода: сохраняет версии (коммиты), можно вернуться назад и работать в ветках.\nГлавное: `git add .` → `git commit -m "что сделал"` → `git push`. В Кодере это кнопка 🌿 Git.'],
  [/что такое рекурси/i, '**Рекурсия** — когда функция вызывает сама себя.\n```python\ndef countdown(n):\n    if n == 0:\n        print("Пуск! 🚀")\n        return\n    print(n)\n    countdown(n - 1)\n\ncountdown(3)\n```\nВажно: нужна точка остановки (`if n == 0`).'],
  [/с чего (начать|мне начать)|как (стать|научиться) програм/i, '🚀 **План для старта:**\n1. **Python** — 2–3 недели: переменные, if, циклы, функции, списки.\n2. Маленькие проекты: угадай число, калькулятор, викторина.\n3. **HTML + CSS + JavaScript** — сделай свой сайт и простую игру.\n4. Потом выбирай: игры (C#/Unity), Android (Java/Kotlin), ИИ (Python).\nВ разделе 🎓 Обучение есть уроки по шагам — начни с «🐣 С нуля».'],
  [/что такое (баг|отладк|debug)/i, '**Баг** — ошибка в программе. **Отладка** — поиск и исправление багов.\nСоветы: читай текст ошибки (там номер строки), печатай значения через `print`, проверяй по маленьким кусочкам. Или вставь код в 🐞 Поиск ошибок.'],
  [/что такое sql|база данных это/i, '**SQL** — язык для работы с базами данных (таблицами).\n```sql\nCREATE TABLE ученики (имя TEXT, класс INTEGER);\nINSERT INTO ученики VALUES (\'Аня\', 7);\nSELECT * FROM ученики WHERE класс = 7;\n```\nПопробуй в разделе 🗄 Базы данных.']
];
function faq(text) { if (text.length > 90 || /сдела|напиши|созда|исправ/i.test(text)) return null; for (const [re, a] of FAQ) if (re.test(text)) return a; return null; }
function template(text) { if (!/сдела|созда|напиш|хочу|дай|нужн|make|build|create|покажи|игр/i.test(text) && text.length > 25) return null; const lang = /python|питон|пайтон/i.test(text) ? 'python' : 'html'; return TEMPLATES.find(t => t.re.test(text) && (t.lang || 'html') === lang) || TEMPLATES.find(t => t.re.test(text)) || null; }

window.JC_KIT = { quickFix, repairLoop, TEMPLATES, FAQ, faq, template, nearest, lev };
})();
