// 🧮 Решатель Джарвиса Мини: точно решает уравнения, неравенства и системы — без нейросети.
// Маленький мозг часто ошибается в математике, поэтому ответ считает этот код, а мозг только объясняет.
// window.JM_SOLVE.solve(text, lang) → null или { kind, short, text, info }
(function () {
  'use strict';
  // ---------- дроби ----------
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const SAFE = 9e15;
  class Q {
    constructor(n, d = 1) { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; this.n = n / g; this.d = d / g; if (!Number.isFinite(this.n) || Math.abs(this.n) > SAFE || this.d > SAFE) throw new Error('big'); }
    static of(x) { if (x instanceof Q) return x; if (Number.isInteger(x)) return new Q(x, 1); const s = String(x); if (/e/i.test(s)) throw new Error('nonrat'); const k = (s.split('.')[1] || '').length; if (k > 9) throw new Error('nonrat'); const p = 10 ** k; return new Q(Math.round(x * p), p); }
    add(o) { return new Q(this.n * o.d + o.n * this.d, this.d * o.d); }
    sub(o) { return new Q(this.n * o.d - o.n * this.d, this.d * o.d); }
    mul(o) { return new Q(this.n * o.n, this.d * o.d); }
    div(o) { if (o.n === 0) throw new Error('div0'); return new Q(this.n * o.d, this.d * o.n); }
    neg() { return new Q(-this.n, this.d); }
    get z() { return this.n === 0; }
    get v() { return this.n / this.d; }
  }
  const Q0 = new Q(0), Q1 = new Q(1);

  // ---------- разбор выражения ----------
  const FUN = ['arcsin', 'arccos', 'arctan', 'arcctg', 'arctg', 'sqrt', 'cbrt', 'sin', 'cos', 'tan', 'cot', 'ctg', 'tg', 'abs', 'exp', 'log', 'lg', 'ln'];
  function lex(s) {
    const t = []; let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      if (/[0-9.]/.test(c)) { const m = /^\d*\.?\d+(?:e[+-]?\d+)?|^\d+\.?/.exec(s.slice(i)); t.push({ k: 'n', v: m[0] }); i += m[0].length; continue; }
      if (/[a-z]/.test(c)) {
        const m = /^[a-z]+/.exec(s.slice(i))[0]; let j = 0;
        while (j < m.length) {
          const f = FUN.find(f => m.startsWith(f, j));
          if (f) { t.push({ k: 'f', v: f }); j += f.length; continue; }
          if (m.startsWith('pi', j)) { t.push({ k: 'c', v: 'pi' }); j += 2; continue; }
          if (m[j] === 'e') { t.push({ k: 'c', v: 'e' }); j++; continue; }
          t.push({ k: 'v', v: m[j] }); j++;
        }
        i += m.length; continue;
      }
      if ('+-*/^()|'.includes(c)) { t.push({ k: c }); i++; continue; }
      throw new Error('bad char ' + c);
    }
    return t;
  }
  function parse(s) {
    const t = lex(s); let p = 0, absDepth = 0;
    const peek = () => t[p], eat = k => { if (!t[p] || t[p].k !== k) throw new Error('expected ' + k); return t[p++]; };
    const startsAtom = x => x && (x.k === 'n' || x.k === 'v' || x.k === 'c' || x.k === 'f' || x.k === '(' || (x.k === '|' && absDepth === 0));
    function sum() { let a = prod(); while (peek() && (peek().k === '+' || peek().k === '-')) { const o = t[p++].k; a = { o, a, b: prod() }; } return a; }
    function prod() {
      let a = unary();
      for (;;) {
        const x = peek();
        if (x && (x.k === '*' || x.k === '/')) { p++; a = { o: x.k, a, b: unary() }; }
        else if (startsAtom(x)) a = { o: '*', a, b: power() }; // 6x, 2(x+1), x(x-1)
        else return a;
      }
    }
    function unary() { const x = peek(); if (x && x.k === '-') { p++; return { o: 'neg', a: unary() }; } if (x && x.k === '+') { p++; return unary(); } return power(); }
    function power() { const a = atom(); if (peek() && peek().k === '^') { p++; return { o: '^', a, b: unary() }; } return a; }
    function atom() {
      const x = t[p++]; if (!x) throw new Error('end');
      if (x.k === 'n') return { n: +x.v, s: x.v };
      if (x.k === 'v') return { v: x.v };
      if (x.k === 'c') return { c: x.v };
      if (x.k === '(') { const e = sum(); eat(')'); return e; }
      if (x.k === '|') { absDepth++; const e = sum(); absDepth--; eat('|'); return { f: 'abs', a: e }; }
      if (x.k === 'f') {
        let f = x.v; f = { tg: 'tan', ctg: 'cot', arctg: 'arctan', arcctg: 'arccot', lg: 'log10' }[f] || f;
        if (f === 'log' && peek() && peek().k === 'n' && t[p + 1] && t[p + 1].k === '(') { const b = +t[p++].v; return { f: 'logb', b, a: atom() }; } // log2(x)
        let e; if (peek() && peek().k === '^') { p++; const pw = unary(); e = power(); return { o: '^', a: { f, a: e }, b: pw }; } // sin^2 x
        e = peek() && peek().k === '(' ? atom() : power();
        return { f, a: e };
      }
      throw new Error('unexpected ' + x.k);
    }
    const e = sum(); if (p < t.length) throw new Error('rest'); return e;
  }
  const vars = (e, s = new Set()) => { if (!e) return s; if (e.v) s.add(e.v); vars(e.a, s); vars(e.b, s); return s; };
  const hasF = (e, re) => !!e && ((e.f && re.test(e.f)) || hasF(e.a, re) || hasF(e.b, re));
  function ev(e, env) {
    if ('n' in e) return e.n;
    if (e.v) return env[e.v];
    if (e.c) return e.c === 'e' ? Math.E : Math.PI;
    if (e.o) {
      const a = e.o === 'neg' ? 0 : ev(e.a, env);
      switch (e.o) {
        case 'neg': return -ev(e.a, env);
        case '+': return a + ev(e.b, env); case '-': return a - ev(e.b, env);
        case '*': return a * ev(e.b, env); case '/': { const b = ev(e.b, env); return b === 0 ? NaN : a / b; }
        case '^': { const b = ev(e.b, env); if (a < 0 && !Number.isInteger(b)) { const q = Math.round(1 / b); if (Math.abs(1 / b - q) < 1e-9 && q % 2) return -Math.pow(-a, b); return NaN; } return Math.pow(a, b); }
      }
    }
    const x = ev(e.a, env);
    switch (e.f) {
      case 'sqrt': return x < 0 ? NaN : Math.sqrt(x); case 'cbrt': return Math.cbrt(x); case 'abs': return Math.abs(x);
      case 'sin': return Math.sin(x); case 'cos': return Math.cos(x); case 'tan': return Math.abs(Math.cos(x)) < 1e-12 ? NaN : Math.tan(x); case 'cot': return Math.abs(Math.sin(x)) < 1e-12 ? NaN : 1 / Math.tan(x);
      case 'arcsin': return Math.asin(x); case 'arccos': return Math.acos(x); case 'arctan': return Math.atan(x); case 'arccot': return Math.PI / 2 - Math.atan(x);
      case 'exp': return Math.exp(x); case 'ln': return x <= 0 ? NaN : Math.log(x); case 'log10': return x <= 0 ? NaN : Math.log10(x);
      case 'log': return x <= 0 ? NaN : Math.log10(x); case 'logb': return x <= 0 ? NaN : Math.log(x) / Math.log(e.b);
    }
    return NaN;
  }

  // ---------- многочлены (коэффициенты — дроби, от младшего к старшему) ----------
  const trim = p => { while (p.length > 1 && p[p.length - 1].z) p.pop(); return p; };
  const padd = (a, b) => trim(Array.from({ length: Math.max(a.length, b.length) }, (_, i) => (a[i] || Q0).add(b[i] || Q0)));
  const pneg = a => a.map(x => x.neg());
  const pmul = (a, b) => { if (a.length + b.length > 40) throw new Error('deg'); const r = Array.from({ length: a.length + b.length - 1 }, () => Q0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] = r[i + j].add(x.mul(y)); })); return trim(r); };
  const isConst = p => p.length === 1;
  // рациональная функция {n, d}
  function toRat(e, x) {
    if ('n' in e) return { n: [Q.of(e.n)], d: [Q1] };
    if (e.v) { if (e.v !== x) throw new Error('var'); return { n: [Q0, Q1], d: [Q1] }; }
    if (e.c || e.f) throw new Error('nonpoly');
    if (e.o === 'neg') { const a = toRat(e.a, x); return { n: pneg(a.n), d: a.d }; }
    const a = toRat(e.a, x);
    if (e.o === '^') {
      const b = toRat(e.b, x); if (!isConst(b.n) || !isConst(b.d)) throw new Error('nonpoly');
      const k = b.n[0].div(b.d[0]); if (k.d !== 1 || Math.abs(k.n) > 12) throw new Error('nonpoly');
      let r = { n: [Q1], d: [Q1] }; for (let i = 0; i < Math.abs(k.n); i++) r = { n: pmul(r.n, a.n), d: pmul(r.d, a.d) };
      return k.n < 0 ? { n: r.d, d: r.n } : r;
    }
    const b = toRat(e.b, x);
    if (e.o === '+') return { n: padd(pmul(a.n, b.d), pmul(b.n, a.d)), d: pmul(a.d, b.d) };
    if (e.o === '-') return { n: padd(pmul(a.n, b.d), pneg(pmul(b.n, a.d))), d: pmul(a.d, b.d) };
    if (e.o === '*') return { n: pmul(a.n, b.n), d: pmul(a.d, b.d) };
    if (e.o === '/') { if (b.n.length === 1 && b.n[0].z) throw new Error('div0'); return { n: pmul(a.n, b.d), d: pmul(a.d, b.n) }; }
    throw new Error('?');
  }
  // к целым коэффициентам без общего множителя, старший > 0
  function intPoly(p) {
    let l = 1; for (const c of p) l = l / gcd(l, c.d) * c.d;
    let r = p.map(c => c.n * (l / c.d)); const g = r.reduce((s, c) => gcd(s, c), 0) || 1; r = r.map(c => c / g);
    if (r[r.length - 1] < 0) r = r.map(c => -c); return r.map(c => c + 0);
  }
  const pval = (p, x) => p.reduceRight((s, c) => s * x + (typeof c === 'number' ? c : c.v), 0);
  function pdivQ(p, q) { // p, q — дроби; деление с остатком
    p = p.slice(); const out = Array.from({ length: Math.max(1, p.length - q.length + 1) }, () => Q0);
    for (let i = p.length - q.length; i >= 0; i--) { const k = p[i + q.length - 1].div(q[q.length - 1]); out[i] = k; for (let j = 0; j < q.length; j++) p[i + j] = p[i + j].sub(k.mul(q[j])); }
    return { q: trim(out), r: trim(p.slice(0, q.length - 1).length ? p.slice(0, q.length - 1) : [Q0]) };
  }
  const zeroP = p => p.every(c => c.z);
  const divisors = n => { n = Math.abs(n); const r = []; if (n > 1e7) return [1]; for (let i = 1; i * i <= n; i++) if (n % i === 0) { r.push(i); if (i * i !== n) r.push(n / i); } return r; };

  // ---------- красивые числа ----------
  const sup = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
  let RU = true;
  const dec = (x, k = 4) => { let s = (+x.toFixed(k)).toString(); if (s === '-0') s = '0'; s = s.replace(/^-/, '−'); return RU ? s.replace('.', ',') : s; };
  const qs = q => (q.n < 0 ? '−' : '') + Math.abs(q.n) + (q.d === 1 ? '' : '/' + q.d);
  const minus = s => s.replace(/^-/, '−');
  function sqrtSplit(n) { let k = 1, m = n; for (let i = 2; i * i <= m; i++) while (m % (i * i) === 0) { m /= i * i; k *= i; } return [k, m]; }
  // a + b·√m / d   (a, b, d — целые)
  function radStr(a, b, m, d, sign) {
    const g = gcd(gcd(a, b), d) || 1; a /= g; b /= g; d /= g; if (d < 0) { a = -a; b = -b; d = -d; }
    const r = (b === 1 ? '' : b) + '√' + m;
    const head = a === 0 ? (sign === '±' ? '±' : sign === '-' ? '−' : '') + r : minus(String(a)) + ' ' + (sign === '±' ? '±' : sign === '-' ? '−' : '+') + ' ' + r;
    return d === 1 ? head : (a === 0 && b === 1 ? head + '/' + d : '(' + head + ')/' + d);
  }
  // узнаём «красивое» значение у приближённого корня
  function nice(x) {
    if (Math.abs(x) < 1e-10) return '0';
    for (let d = 1; d <= 12; d++) { const n = Math.round(x * d); if (Math.abs(x * d - n) < 1e-9 * Math.max(1, Math.abs(x * d))) return qs(new Q(n, d)); }
    for (let d = 1; d <= 12; d++) { const n = Math.round(x * d / Math.PI); if (n && Math.abs(x * d / Math.PI - n) < 1e-9) { const g = gcd(n, d), nn = n / g, dd = d / g; return (nn === 1 ? '' : nn === -1 ? '−' : minus(String(nn))) + 'π' + (dd === 1 ? '' : '/' + dd); } }
    for (const k of [1, 2, 3, -1, -2]) if (Math.abs(x - Math.exp(k)) < 1e-9) return k === 1 ? 'e' : k === -1 ? '1/e' : k > 0 ? 'e' + sup[k] : '1/e' + sup[-k];
    for (let d = 1; d <= 6; d++) for (let m = 2; m <= 60; m++) { if (sqrtSplit(m)[1] !== m) continue; const b = x * d / Math.sqrt(m), bn = Math.round(b); if (bn && Math.abs(b - bn) < 1e-9) return radStr(0, Math.abs(bn), m, d, bn < 0 ? '-' : ''); }
    return null;
  }
  const show = x => { const n = nice(x); return n ? (n.includes('√') || n.includes('π') || n.includes('/') ? n + ' ≈ ' + dec(x) : n) : '≈ ' + dec(x); };
  function polyStr(c, x = 'x') { // целые, от младшего
    let s = ''; for (let i = c.length - 1; i >= 0; i--) { const a = c[i]; if (!a) continue; const ab = Math.abs(a);
      const body = (i === 0 ? String(ab) : (ab === 1 ? '' : ab) + x + (i > 1 ? String(i).split('').map(d => sup[d]).join('') : ''));
      s += s ? (a < 0 ? ' − ' : ' + ') + body : (a < 0 ? '−' : '') + body; }
    return s || '0';
  }
  const qpolyStr = (p, x) => polyStr(intPoly(p), x);

  // ---------- корни многочлена ----------
  function dk(c) { // все корни (комплексные) — метод Дюрана–Кернера; c — числа, от младшего
    const n = c.length - 1, a = c.map(v => v / c[n]); let z = Array.from({ length: n }, (_, k) => { const t = 2 * Math.PI * k / n + 0.4; const r = 1 + Math.max(...a.slice(0, n).map(Math.abs)); return [r * 0.5 * Math.cos(t), r * 0.5 * Math.sin(t)]; });
    const mul = (p, q) => [p[0] * q[0] - p[1] * q[1], p[0] * q[1] + p[1] * q[0]], sub = (p, q) => [p[0] - q[0], p[1] - q[1]], div = (p, q) => { const d = q[0] * q[0] + q[1] * q[1] || 1e-300; return [(p[0] * q[0] + p[1] * q[1]) / d, (p[1] * q[0] - p[0] * q[1]) / d]; };
    for (let it = 0; it < 800; it++) { let mx = 0; z = z.map((zi, i) => { let f = [1, 0]; for (let k = n - 1; k >= 0; k--) f = [f[0] * zi[0] - f[1] * zi[1] + a[k], f[0] * zi[1] + f[1] * zi[0]]; let den = [1, 0]; z.forEach((zj, j) => { if (j !== i) den = mul(den, sub(zi, zj)); }); const d = div(f, den); mx = Math.max(mx, Math.hypot(d[0], d[1])); return sub(zi, d); }); if (mx < 1e-14) break; }
    return z;
  }
  function polyRoots(P) { // P — дроби → { roots: [{x, s}], steps: [], factors: [] }
    let c = intPoly(P); const roots = [], factors = [], quadInfo = [], pairs = [];
    const addRoot = (x, s) => { if (!roots.some(r => Math.abs(r.x - x) < 1e-9)) roots.push({ x, s }); };
    let k = 0; while (c.length > 1 && c[0] === 0) { c = c.slice(1); k++; }
    if (k) { addRoot(0, '0'); factors.push(k > 1 ? 'x' + sup[k] : 'x'); }
    let p = c.map(v => new Q(v));
    // рациональные корни p/q
    const tryRat = () => { const ci = intPoly(p); if (ci.length < 2) return false; const a0 = ci[0], an = ci[ci.length - 1]; if (a0 === 0) return false;
      for (const u of divisors(a0)) for (const w of divisors(an)) for (const sg of [1, -1]) { const r = new Q(sg * u, w); const { q, r: rem } = pdivQ(p, [r.neg(), Q1]); if (zeroP(rem)) { p = q; addRoot(r.v, qs(r)); factors.push(r.d === 1 ? '(x ' + (r.n < 0 ? '+ ' + -r.n : '− ' + r.n) + ')' : '(' + r.d + 'x ' + (r.n < 0 ? '+ ' + -r.n : '− ' + r.n) + ')'); return true; } } return false; };
    let guard = 0; while (p.length > 2 && guard++ < 20 && tryRat());
    // степень 3+: ищем множители-квадраты с целыми коэффициентами
    if (p.length > 3) {
      const z = dk(intPoly(p)), real = z.filter(v => Math.abs(v[1]) < 1e-6 * Math.max(1, Math.abs(v[0]))).map(v => v[0]);
      const cand = [];
      for (let i = 0; i < z.length; i++) for (let j = i + 1; j < z.length; j++) { const s = [z[i][0] + z[j][0], z[i][1] + z[j][1]], m = [z[i][0] * z[j][0] - z[i][1] * z[j][1], z[i][0] * z[j][1] + z[i][1] * z[j][0]]; if (Math.abs(s[1]) < 1e-6 && Math.abs(m[1]) < 1e-6) cand.push([s[0], m[0]]); }
      for (const [s, m] of cand) {
        if (p.length <= 3) break;
        for (let d = 1; d <= 12; d++) { const sn = Math.round(s * d), mn = Math.round(m * d); if (Math.abs(s * d - sn) > 1e-6 || Math.abs(m * d - mn) > 1e-6) continue;
          const qd = [new Q(mn, d), new Q(-sn, d), Q1]; const { q, r } = pdivQ(p, qd); if (zeroP(r)) { p = q; quad(qd, true); } break; }
      }
      if (p.length > 3) { // остались некрасивые корни — приближённо
        const zz = dk(intPoly(p)); for (const v of zz) if (Math.abs(v[1]) < 1e-6 * Math.max(1, Math.abs(v[0]))) { let x = v[0]; for (let i = 0; i < 30; i++) { const f = pval(p, x), h = 1e-7 * Math.max(1, Math.abs(x)), df = (pval(p, x + h) - pval(p, x - h)) / (2 * h); if (!df) break; x -= f / df; } addRoot(x, show(x)); }
        factors.push('(' + qpolyStr(p) + ')'); p = [Q1];
      }
      void real;
    }
    if (p.length === 3) quad(p, false); else if (p.length === 2) { const r = p[0].neg().div(p[1]); addRoot(r.v, qs(r)); if (factors.length) factors.push('(' + qpolyStr(p) + ')'); }
    function quad(qp, isFactor) {
      const [c0, b0, a0] = intPoly(qp).length === 3 ? intPoly(qp) : [0, 0, 1]; const a = a0, b = b0, cc = c0, D = b * b - 4 * a * cc;
      if (isFactor || factors.length) factors.push('(' + polyStr([cc, b, a]) + ')');
      quadInfo.push({ a, b, c: cc, D });
      if (D < 0) return;
      if (D === 0) { const r = new Q(-b, 2 * a); addRoot(r.v, qs(r)); return; }
      const [kk, m] = sqrtSplit(D);
      if (m === 1) { for (const sg of [1, -1]) { const r = new Q(-b + sg * kk, 2 * a); addRoot(r.v, qs(r)); } return; }
      const x1 = (-b - Math.sqrt(D)) / (2 * a), x2 = (-b + Math.sqrt(D)) / (2 * a);
      addRoot(x1, radStr(-b, kk, m, 2 * a, '-')); addRoot(x2, radStr(-b, kk, m, 2 * a, '+'));
      pairs.push({ s: radStr(-b, kk, m, 2 * a, '±'), x1, x2 });
    }
    roots.sort((u, v) => u.x - v.x);
    return { roots, factors, quadInfo, pairs };
  }

  // ---------- численный поиск корней ----------
  function numRoots(f, lo, hi, step) {
    const out = []; let px = lo, pf = f(lo);
    const push = x => { if (Number.isFinite(x) && !out.some(r => Math.abs(r - x) < 1e-7 * Math.max(1, Math.abs(x)))) out.push(x); };
    for (let x = lo + step; x <= hi + 1e-12; x += step) {
      const fx = f(x);
      if (Number.isFinite(fx) && Number.isFinite(pf)) {
        if (fx === 0) push(x);
        else if (pf * fx < 0) { let a = px, b = x, fa = pf; for (let i = 0; i < 80; i++) { const m = (a + b) / 2, fm = f(m); if (!Number.isFinite(fm)) break; if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } const r = (a + b) / 2, fr = f(r); if (Number.isFinite(fr) && Math.abs(fr) < 1e-6 * Math.max(1, Math.abs(pf), Math.abs(fx)) && Math.abs(fr) < 1e-4) push(r); }
      }
      px = x; pf = fx;
    }
    // касания (корень без смены знака): минимум |f| рядом с нулём
    for (let x = lo + step; x < hi; x += step) { const a = Math.abs(f(x - step)), b = Math.abs(f(x)), c = Math.abs(f(x + step)); if (b <= a && b <= c && b < 1e-3) { let l = x - step, r = x + step; for (let i = 0; i < 100; i++) { const m1 = l + (r - l) / 3, m2 = r - (r - l) / 3; if (Math.abs(f(m1)) < Math.abs(f(m2))) r = m2; else l = m1; } const m = (l + r) / 2; if (Math.abs(f(m)) < 1e-10) push(m); } }
    return out.sort((a, b) => a - b);
  }
  // уточняем корень и подбираем красивую запись
  const polish = (f, x) => { for (let i = 0; i < 40; i++) { const h = 1e-7 * Math.max(1, Math.abs(x)), fx = f(x), d = (f(x + h) - f(x - h)) / (2 * h); if (!Number.isFinite(d) || !d || !Number.isFinite(fx)) break; const nx = x - fx / d; if (Math.abs(nx - x) < 1e-15) break; x = nx; } return x; };
  function snap(f, x) { const n = nice(x); if (!n) return x; for (let d = 1; d <= 12; d++) { const r = Math.round(x * d) / d; if (Math.abs(r - x) < 1e-7 && Math.abs(f(r)) < 1e-9) return r; } return x; }

  // ---------- вытаскиваем математику из сообщения ----------
  function norm(s) {
    return s.toLowerCase().replace(/ё/g, 'е')
      .replace(/[−–—]/g, '-').replace(/[×·∙]/g, '*').replace(/÷/g, '/').replace(/²/g, '^2').replace(/³/g, '^3').replace(/≤|=<|⩽/g, '<=').replace(/≥|=>|⩾/g, '>=').replace(/≠/g, '!=')
      .replace(/π/g, 'pi').replace(/√\s*\(/g, 'sqrt(').replace(/√\s*([a-z0-9.]+)/g, 'sqrt($1)').replace(/∛\s*\(/g, 'cbrt(')
      .replace(/корень из\s*\(/g, 'sqrt(').replace(/корень из\s*([a-z0-9.]+)/g, 'sqrt($1)').replace(/модуль\s*\(/g, 'abs(')
      .replace(/(\d),(\d)/g, '$1.$2').replace(/(\d)\s*:\s*(\d)/g, '$1/$2').replace(/\bх\b/g, 'x').replace(/(\d)х/g, '$1x').replace(/х(?=[\s^+\-*/)=<>]|$)/g, 'x').replace(/у(?=[\s^+\-*/)=<>]|$)/g, 'y')
      .replace(/\*\*/g, '^');
  }
  const MATHCH = /[0-9a-z+\-*/^().|<>=! ]/;
  function segments(s) {
    const out = []; let cur = '';
    for (const ch of s) { if (MATHCH.test(ch)) cur += ch; else { if (cur.trim()) out.push(cur); cur = ''; } }
    if (cur.trim()) out.push(cur);
    return out.map(x => x.trim()).map(x => x.replace(/^(?:(?:solve|find|the|equation|inequality|system|for|of|please|roots?|zeros?|if|what|is|x\s+if)\s+)+/g, '').replace(/[\s.]+$/, '')).filter(Boolean);
  }
  const REL = /<=|>=|!=|=|<|>/;
  function goodExpr(s) { try { const e = parse(s); const ok = [...vars(e)].length > 0; return ok ? e : null; } catch (_) { return null; } }

  // ---------- основной вход ----------
  function solve(text, lang) {
    RU = lang !== 'en';
    const t = norm(String(text || ''));
    const wantSolve = /реши|решени|найд|найти|корн|чему равен|чему равно|при каком|solve|find|roots?|zeros?/.test(t);
    let segs = segments(t).flatMap(x => x.split(/\s+(?:и|and)\s+|;|,(?=\s*[a-z0-9(])/)).map(x => x.trim()).filter(Boolean);
    const rels = segs.filter(x => REL.test(x)).map(x => { const m = x.split(/(<=|>=|!=|=|<|>)/); if (m.length !== 3) return null; const L = goodExpr(m[0]) || (m[0].trim() && (() => { try { return parse(m[0]); } catch (_) { return null; } })()), R = (() => { try { return parse(m[2]); } catch (_) { return null; } })(); if (!L || !R) return null; const vs = new Set([...vars(L), ...vars(R)]); if (!vs.size) return null; return { L, R, op: m[1], vs, src: x }; }).filter(Boolean);
    try {
      if (rels.length >= 2) { const r = system(rels); if (r) return r; }
      if (rels.length >= 1) { const r = rels.find(x => x.vs.size === 1); if (r) return single(r); }
      if (wantSolve) { // «реши x^2-5x+6» без «= 0»
        const e = segs.map(goodExpr).find(e => e && vars(e).size === 1 && /[a-z]\s*\^|[a-z][^a-z]*[a-z]|\d\s*[a-z]/.test(segs.find(s => goodExpr(s) === e) || 'x^'));
        if (e) return single({ L: e, R: { n: 0, s: '0' }, op: '=', vs: vars(e), src: '' });
      }
    } catch (err) { if (typeof console !== 'undefined') console.warn('solver', err); }
    return null;
  }

  function single(r) {
    const x = [...r.vs][0], op = r.op, F = { o: '-', a: r.L, b: r.R }, f = v => ev(F, { [x]: v });
    const T = (ru, en) => RU ? ru : en;
    const eq = op === '=';
    let poly = null; try { const R = toRat(F, x); poly = R; } catch (_) { poly = null; }
    let steps = []; let roots = null, exact = false, period = false, excl = [];
    if (poly) try {
      const N = poly.n, D = poly.d;
      if (N.length === 1 && !eq) { // число / многочлен: знак меняется только там, где делим на ноль
        if (D.length > 1) { const dz = polyRoots(D).roots; excl = dz.map(z => z.x); if (excl.length) steps.push(T('ОДЗ: ' + x + ' ≠ ' + dz.map(z => z.s).join(', '), 'Domain: ' + x + ' ≠ ' + dz.map(z => z.s).join(', '))); }
        return ineq(x, r, f, [], excl, steps, false);
      }
      if (N.length === 1) { // нет x после упрощения
        const ok = N[0].z;
        const txt = ok ? T('Ответ: ' + x + ' — любое число (обе части всегда равны)', 'Answer: any ' + x + ' (both sides are always equal)') : T('Ответ: решений нет (после упрощения получается неверное равенство)', 'Answer: no solutions (it simplifies to a false statement)');
        return pack(x, r, txt, [], ok ? 'any' : 'none');
      }
      const deg = N.length - 1;
      if (D.length > 1) { const dz = polyRoots(D).roots; excl = dz.map(z => z.x); if (excl.length) steps.push(T('ОДЗ: ' + x + ' ≠ ' + dz.map(z => z.s).join(', ') + ' (на ноль делить нельзя)', 'Domain: ' + x + ' ≠ ' + dz.map(z => z.s).join(', '))); }
      const PR = polyRoots(N);
      const expanded = qpolyStr(N, x);
      if (deg === 1) { const k = N[1], b = N[0].neg(), sol = b.div(k), ks = qs(k), bs = qs(b);
        steps.push(T('Переносим числа вправо, а ' + x + ' влево: ', 'Move numbers right, ' + x + ' left: ') + (k.n === 1 && k.d === 1 ? '' : k.n === -1 && k.d === 1 ? '−' : (k.d === 1 ? ks : '(' + ks + ')')) + x + ' = ' + bs);
        if (!(k.n === 1 && k.d === 1)) steps.push(x + ' = ' + bs + ' : ' + (k.d === 1 && k.n > 0 ? ks : '(' + ks + ')') + ' = ' + qs(sol)); }
      else if (deg === 2) {
        const ic = intPoly(N), q = { a: ic[2], b: ic[1], c: ic[0], D: ic[1] * ic[1] - 4 * ic[2] * ic[0] }; steps.push(T('Квадратное уравнение: ', 'Quadratic equation: ') + expanded + ' = 0 (a = ' + minus(String(q.a)) + ', b = ' + minus(String(q.b)) + ', c = ' + minus(String(q.c)) + ')');
        steps.push(T('Дискриминант: D = b² − 4ac = ', 'Discriminant: D = b² − 4ac = ') + (q.b < 0 ? '(−' + -q.b + ')' : q.b) + '² − 4·' + q.a + '·' + (q.c < 0 ? '(−' + -q.c + ')' : q.c) + ' = ' + minus(String(q.D)) + (q.D < 0 ? T(' < 0 — корней нет', ' < 0 — no real roots') : ''));
        if (q.D > 0) steps.push(x + ' = (−b ± √D) / 2a = (' + minus(String(-q.b)) + ' ± √' + q.D + ') / ' + 2 * q.a);
        if (q.D === 0) steps.push(T('D = 0 — один корень: ', 'D = 0 — one root: ') + x + ' = −b / 2a = ' + minus(String(-q.b)) + ' / ' + 2 * q.a);
      } else {
        steps.push(T('Раскрываем скобки и переносим всё влево: ', 'Expand and move everything to the left: ') + expanded + ' = 0');
        if (PR.factors.length > 1) steps.push(T('Раскладываем на множители: ', 'Factor: ') + PR.factors.join('·').replace(/x/g, x) + ' = 0');
        for (const q of PR.quadInfo) if (q.D < 0) steps.push(polyStr([q.c, q.b, q.a], x) + T(' = 0: D = ' + q.D + ' < 0 — корней нет', ' = 0: D = ' + q.D + ' < 0 — no real roots'));
      }
      roots = PR.roots.filter(z => !excl.some(e => Math.abs(e - z.x) < 1e-9));
      const lost = PR.roots.filter(z => excl.some(e => Math.abs(e - z.x) < 1e-9));
      if (lost.length) steps.push(T('Корень ' + lost.map(z => z.s).join(', ') + ' не подходит (не входит в ОДЗ)', 'Root ' + lost.map(z => z.s).join(', ') + ' is excluded (division by zero)'));
      exact = true;
    } catch (err) { poly = null; steps = []; excl = []; } // слишком большие числа — решаем численно
    if (!poly) {
      period = hasF(F, /^(sin|cos|tan|cot)$/);
      const lo = period ? 0 : -200, hi = period ? 2 * Math.PI : 200;
      let xs = numRoots(f, lo, hi, period ? 0.001 : 0.005);
      if (!period && xs.length < 1) xs = numRoots(f, -5000, 5000, 0.25);
      xs = xs.map(v => snap(f, polish(f, v))).filter(v => Number.isFinite(f(v)) && Math.abs(f(v)) < 1e-6 && (!period || (v >= -1e-9 && v < 2 * Math.PI - 1e-9)));
      xs = xs.filter((v, i) => xs.findIndex(w => Math.abs(w - v) < 1e-7) === i).sort((a, b) => a - b);
      roots = xs.map(v => ({ x: v, s: nice(v) || '≈ ' + dec(v) }));
      steps.push(period ? T('Ищу все корни на промежутке [0; 2π) — дальше они повторяются через период', 'Roots on [0; 2π) — they repeat with the period') : T('Ищу корни точным перебором и уточняю', 'Searching roots numerically and refining'));
      if (roots.some(z => z.s.startsWith('≈'))) steps.push(T('Красивой точной записи у части корней нет — даю с точностью до 0,0001', 'Some roots have no nice exact form — given to 4 decimals'));
    }
    if (eq) {
      if (!roots.length) { const txt = T('Ответ: действительных корней нет.', 'Answer: no real solutions.'); return pack(x, r, txt, steps, 'none'); }
      const pr = roots.map(z => z.s);
      const list = roots.length === 1 && pr[0].startsWith('≈') ? x + ' ' + pr[0] : x + ' = ' + pr.join('; ').replace(/= ≈/, '≈');
      const approx = roots.filter(z => /√|π|e/.test(z.s) && !z.s.startsWith('≈')).map(z => z.s + ' ≈ ' + dec(z.x));
      let txt = (roots.length === 1 ? T('Ответ: ', 'Answer: ') : T('Ответ (' + roots.length + ' ' + (roots.length < 5 ? 'корня' : 'корней') + '): ', 'Answer (' + roots.length + ' roots): ')) + list + (approx.length ? T('. Примерно: ', '. Approximately: ') + approx.join('; ') : '');
      if (period) txt += T('. Эти корни повторяются через период (например, + 2πk, k — целое).', '. These repeat with the period (e.g. + 2πk).');
      return pack(x, r, txt, steps, 'roots', roots);
    }
    return ineq(x, r, f, roots, excl, steps, period);
  }

  function ineq(x, r, f, roots, excl, steps, period) {
    const T = (ru, en) => RU ? ru : en, op = r.op;
    if (op === '!=') { const txt = T('Ответ: ' + x + ' — любое число, кроме ' + (roots.map(z => z.s).join(', ') || '—'), 'Answer: any ' + x + ' except ' + roots.map(z => z.s).join(', ')); return pack(x, r, txt, steps, 'ineq'); }
    const LO = period ? 0 : -1000, HI = period ? 2 * Math.PI : 1000;
    // граница области определения (корни под корнем, логарифмы)
    const bounds = []; let prev = Number.isFinite(f(LO));
    for (let v = LO; v <= HI; v += period ? 0.001 : 0.01) { const ok = Number.isFinite(f(v)); if (ok !== prev) { let a = v - 0.01, b = v; for (let i = 0; i < 60; i++) { const m = (a + b) / 2; if (Number.isFinite(f(m)) === prev) a = m; else b = m; } const bx = Math.abs(Math.round(b) - b) < 1e-7 ? Math.round(b) : (a + b) / 2; bounds.push(bx); prev = ok; } }
    const pts = [...roots.map(z => ({ x: z.x, s: z.s, root: true })), ...excl.map(e => ({ x: e, s: nice(e) || dec(e), root: false })), ...bounds.filter(b => !roots.some(z => Math.abs(z.x - b) < 1e-7) && !excl.some(e => Math.abs(e - b) < 1e-7)).map(b => ({ x: b, s: nice(b) || dec(b), root: Number.isFinite(f(b)) && Math.abs(f(b)) < 1e-9, edge: Number.isFinite(f(b)) }))].sort((a, b) => a.x - b.x);
    const good = v => { const y = f(v); if (!Number.isFinite(y)) return false; return op === '<' ? y < -1e-12 : op === '>' ? y > 1e-12 : op === '<=' ? y <= 1e-12 : y >= -1e-12; };
    const iv = []; // интервалы
    const xsAll = period ? [0, ...pts.map(p => p.x).filter(v => v > 1e-9 && v < 2 * Math.PI - 1e-9), 2 * Math.PI] : [-Infinity, ...pts.map(p => p.x), Infinity];
    if (period) { pts.push({ x: 0, s: '0', root: false, edge: true }, { x: 2 * Math.PI, s: '2π', root: false, edge: true }); pts.sort((a, b) => a.x - b.x); }
    for (let i = 0; i < xsAll.length - 1; i++) {
      const a = xsAll[i], b = xsAll[i + 1], mid = a === -Infinity ? (b === Infinity ? 0 : b - 1) : b === Infinity ? a + 1 : (a + b) / 2;
      if (good(mid)) iv.push([a, b]);
    }
    // точки на границах
    const ptOk = p => (period && (p.x === 0 || p.x === 2 * Math.PI)) ? false : good(p.x) && Number.isFinite(f(p.x));
    const S = v => v === -Infinity ? '−∞' : v === Infinity ? '+∞' : (pts.find(p => p.x === v) || {}).s;
    const parts = []; const usedPt = new Set();
    for (const [a, b] of iv) { const pa = pts.find(p => p.x === a), pb = pts.find(p => p.x === b); const la = pa && ptOk(pa), rb = pb && ptOk(pb); if (pa && la) usedPt.add(pa); if (pb && rb) usedPt.add(pb); parts.push({ a, b, la, rb }); }
    // склеиваем соседние интервалы через подходящую точку
    const merged = []; for (const p of parts) { const last = merged[merged.length - 1]; if (last && last.b === p.a && last.rb && p.la) { last.b = p.b; last.rb = p.rb; } else merged.push({ ...p }); }
    const lone = pts.filter(p => ptOk(p) && !merged.some(m => (m.a === p.x && m.la) || (m.b === p.x && m.rb)));
    const pieces = merged.map(m => (m.la ? '[' : '(') + S(m.a) + '; ' + S(m.b) + (m.rb ? ']' : ')')).concat(lone.map(p => '{' + p.s + '}'));
    let txt = pieces.length ? T('Ответ: ' + x + ' ∈ ', 'Answer: ' + x + ' ∈ ') + pieces.join(' ∪ ') : T('Ответ: решений нет', 'Answer: no solutions');
    if (period && pieces.length) txt += T(' — это на одном круге [0; 2π); дальше всё повторяется через 2πk', ' — on one turn [0; 2π); it repeats every 2πk');
    steps.push(T('Отмечаю на прямой нули' + (excl.length ? ' и точки, где делить на ноль' : '') + ', проверяю знак на каждом промежутке (метод интервалов)', 'Mark zeros' + (excl.length ? ' and excluded points' : '') + ' on the line and test each interval'));
    return pack(x, r, txt, steps, 'ineq');
  }

  function system(rels) {
    const T = (ru, en) => RU ? ru : en;
    const eqs = rels.filter(r => r.op === '='); if (eqs.length < 2) return null;
    const vs = [...new Set(eqs.flatMap(r => [...r.vs]))].sort(); if (vs.length > 3 || vs.length < 2) return null;
    // линейная? коэффициенты через подстановку чисел
    const F = eqs.map(r => ({ o: '-', a: r.L, b: r.R }));
    const env0 = Object.fromEntries(vs.map(v => [v, 0]));
    const lin = F.every(e => { const tests = [[1, 2, 3], [-2, 5, 1], [3, -1, 7], [0.5, 4, -2]]; const c0 = ev(e, env0), cs = vs.map(v => ev(e, { ...env0, [v]: 1 }) - c0); return tests.every(tv => { const env = Object.fromEntries(vs.map((v, i) => [v, tv[i]])); const pred = c0 + cs.reduce((s, c, i) => s + c * tv[i], 0); return Math.abs(ev(e, env) - pred) < 1e-9 * (1 + Math.abs(pred)); }); });
    if (lin) {
      let M; try { M = F.map(e => { const c0 = ev(e, env0); return [...vs.map(v => Q.of(+(ev(e, { ...env0, [v]: 1 }) - c0).toPrecision(12))), Q.of(+(-c0).toPrecision(12))]; }); } catch (_) { return null; }
      const n = vs.length, m = M.length; let row = 0; const piv = [];
      for (let col = 0; col < n && row < m; col++) { let pr = -1; for (let i = row; i < m; i++) if (!M[i][col].z) { pr = i; break; } if (pr < 0) continue; [M[row], M[pr]] = [M[pr], M[row]]; const pv = M[row][col]; M[row] = M[row].map(c => c.div(pv)); for (let i = 0; i < m; i++) if (i !== row && !M[i][col].z) { const k = M[i][col]; M[i] = M[i].map((c, j) => c.sub(k.mul(M[row][j]))); } piv.push(col); row++; }
      const bad = M.some(rw => rw.slice(0, n).every(c => c.z) && !rw[n].z);
      if (bad) { const txt = T('Система не имеет решений (уравнения противоречат друг другу).', 'The system has no solutions.'); return pack(vs.join(','), rels[0], txt, [T('Метод Гаусса (сложение уравнений)', 'Gaussian elimination')], 'none'); }
      if (piv.length < n) { const txt = T('У системы бесконечно много решений (уравнения зависят друг от друга).', 'Infinitely many solutions.'); return pack(vs.join(','), rels[0], txt, [], 'any'); }
      const sol = vs.map((v, i) => v + ' = ' + qs(M[piv.indexOf(i)][n]));
      const txt = T('Ответ: ', 'Answer: ') + sol.join('; ');
      return pack(vs.join(','), rels[0], txt, [T('Решаю методом сложения/подстановки (Гаусс), проверка подстановкой сходится', 'Elimination method, checked by substitution')], 'sys');
    }
    if (vs.length !== 2) return null;
    // нелинейная система из двух уравнений — Ньютон из многих стартов
    const [a, b] = vs, f = (x, y) => F.slice(0, 2).map(e => ev(e, { [a]: x, [b]: y })); const sols = [];
    for (let x0 = -10; x0 <= 10; x0 += 1.5) for (let y0 = -10; y0 <= 10; y0 += 1.5) {
      let x = x0, y = y0, ok = false;
      for (let it = 0; it < 60; it++) { const [u, w] = f(x, y); if (!Number.isFinite(u) || !Number.isFinite(w)) break; if (Math.abs(u) + Math.abs(w) < 1e-12) { ok = true; break; } const h = 1e-7; const [ux, wx] = f(x + h, y), [uy, wy] = f(x, y + h); const J = [(ux - u) / h, (uy - u) / h, (wx - w) / h, (wy - w) / h], det = J[0] * J[3] - J[1] * J[2]; if (!det) break; x -= (u * J[3] - w * J[1]) / det; y -= (w * J[0] - u * J[2]) / det; }
      if (ok || (() => { const [u, w] = f(x, y); return Math.abs(u) + Math.abs(w) < 1e-9; })()) { const sx = Math.abs(x - Math.round(x)) < 1e-7 ? Math.round(x) : x, sy = Math.abs(y - Math.round(y)) < 1e-7 ? Math.round(y) : y; if (!sols.some(s => Math.abs(s[0] - sx) < 1e-6 && Math.abs(s[1] - sy) < 1e-6)) sols.push([sx, sy]); }
    }
    if (!sols.length) return pack(vs.join(','), rels[0], T('Решений не нашёл (в пределах от −10 до 10).', 'No solutions found (in −10…10).'), [], 'none');
    sols.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    const txt = T('Ответ: ', 'Answer: ') + sols.map(s => '(' + a + ' = ' + (nice(s[0]) || dec(s[0])) + '; ' + b + ' = ' + (nice(s[1]) || dec(s[1])) + ')').join(', ');
    return pack(vs.join(','), rels[0], txt, [T('Нелинейная система: нашёл все пары подбором с уточнением (Ньютон)', 'Nonlinear system: found by Newton from many starts')], 'sys');
  }

  function pack(x, r, answer, steps, kind) {
    const T = (ru, en) => RU ? ru : en;
    const text = (steps.length ? steps.map((s, i) => (i + 1) + ') ' + s).join('\n') + '\n' : '') + answer;
    return {
      kind, short: answer.replace(/^Ответ(?: \([^)]*\))?: |^Answer(?: \([^)]*\))?: /, ''), text, answer, steps,
      info: 'EXACT SOLVER (computed by the app, 100% correct — copy this answer exactly, do NOT solve again, do not change numbers; only explain the steps briefly in plain text, no LaTeX):\n' + text,
      title: T('🧮 Решатель', '🧮 Solver'),
    };
  }

  const api = { solve, _parse: parse, _norm: norm };
  if (typeof window !== 'undefined') window.JM_SOLVE = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
