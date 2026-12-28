// Tudo que a Eliz faz: a receita vira modelo, nome e preço. A receita é um objeto simples que se salva no jogo.
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { F, malha, redondo, babado, coracao, quadrado, contorno } from './forma.js';
import { C, esc, cla, mix } from './cores.js';
import { chant, mor, flor } from './itens.js';
import { FESTA } from './festa.js';
import { clamp, TAU, rng } from './util.js';
export const SABORES = { baunilha: ['Baunilha', '#f0cd85', 'baunilha'], chocolate: ['Chocolate', '#6d3f28', 'cacau'], cenoura: ['Cenoura', '#e9973f', 'cenouras'], morango: ['Morango', '#eda0a6', 'morangos'], limao: ['Limão', '#d9d67c', 'limoes'], coco: ['Coco', '#f7ecd6', 'coco'] };
export const MASSAS = { amanteigada: ['Amanteigada', '#e8bd77', 'manteiga'], chocolate: ['Chocolate', '#7a472d', 'cacau'], coco: ['Coco', '#f0d9ab', 'coco'], canela: ['Canela', '#c98a4e', 'baunilha'] };
export const COBERTURAS = { chantilly: ['Chantilly', '#fffaf0'], brigadeiro: ['Brigadeiro', '#54301f'], morango: ['Morango', '#f3a3b2'], limao: ['Limão', '#dfe68f'], doceleite: ['Doce de leite', '#c98645'], maracuja: ['Maracujá', '#f5c542'], menta: ['Menta', '#9fd8c2'], mirtilo: ['Mirtilo', '#9b8fd4'], vermelho: ['Cereja', '#cf3348'], ceu: ['Azul céu', '#93c6e6'] };
export const RECHEIOS = { morango: ['Morango', '#c9283b'], maca: ['Maçã', '#dda04a'], limao: ['Limão', '#e8e79a'], chocolate: ['Chocolate', '#4b291a'], maracuja: ['Maracujá', '#f2b92f'], uva: ['Uva', '#5a2d6b'], coco: ['Cocada', '#fbf1dd'], goiaba: ['Goiabada', '#a82f2c'] };
export const TIPOS = { brigadeiro: ['Brigadeiro', '#4e2b1c', ['condensado', 'manteiga', 'cacau']], beijinho: ['Beijinho', '#fbf0da', ['condensado', 'manteiga', 'coco']], bicho: ['Bicho-de-pé', '#ef8aa2', ['condensado', 'manteiga', 'morangos']], cajuzinho: ['Cajuzinho', '#b9743a', ['condensado', 'cacau', 'amendoim']], leite: ['Leite em pó', '#fff7e6', ['condensado', 'manteiga', 'leite']], limao: ['Limãozinho', '#cfd97a', ['condensado', 'manteiga', 'limoes']] };
export const PASSAR = { granulado: ['Granulado', ['#2e1812', '#3f2419']], colorido: ['Colorido', ['#dc2f3d', '#f3cf73', '#6fa9d0', '#93cbb8', '#fffaf0']], coco: ['Coco ralado', ['#ffffff', '#fff6e4']], acucar: ['Açúcar', ['#ffffff', '#fdf3f5']], castanha: ['Castanha', ['#d29a55', '#a9672f']], rosa: ['Confeito rosa', ['#f2a7b5', '#e8557d', '#fffaf0']] };
export const FORMAS = { redondo: ['Redondo', () => redondo(56)], coracao: ['Coração', () => coracao(80).map(p => [p[0], p[1]])], quadrado: ['Quadrado', () => quadrado(64)], flor: ['Flor', () => contorno(80, a => .93 + .07 * Math.cos(a * 8))] };
export const FORMINHAS = { cereja: '#c93047', rosa: '#f2a7b5', menta: '#93cbb8', manteiga: '#f3cf73', azul: '#6fa9d0', lilas: '#ac90cf', dourada: '#e2b04a', branca: '#fffaf0' };
// Cobertura que escorre: cada língua nasce larga na beirada, afina e termina em gota, abraçando qualquer formato de bolo.
function escorre(f, pts, r, topo, h, cor, R) {
  const n = pts.length, A = [0]; let ar = 0; for (let i = 0; i < n; i++) { const [a, b] = pts[i], [c, d] = pts[(i + 1) % n]; A.push(A[i] + Math.hypot(c - a, d - b) * r); ar += a * d - c * b; } const T0 = A[n], sg = ar > 0 ? 1 : -1;
  const em = s => { s = (s % T0 + T0) % T0; let i = 0; while (i < n - 1 && A[i + 1] < s) i++; const t = (s - A[i]) / (A[i + 1] - A[i] || 1), a = pts[i], b = pts[(i + 1) % n]; return [(a[0] + (b[0] - a[0]) * t) * r, (a[1] + (b[1] - a[1]) * t) * r]; };
  const L = []; let s = 0; while (s < T0 - .02) { const w = .0085 + R() ** 1.5 * .0065, v = .009 + R() * .017; L.push([s + v / 2 + w, w]); s += v + 2 * w; } const e = T0 / s, pos = [], idx = [], K = 8, M = 13; let ant = .5;
  for (const [c0, w] of L) { let q = R(); if (Math.abs(q - ant) < .28) q = (q + .5) % 1; ant = q; const l = Math.max(w * 2.2, .02, h * (.17 + q * .52)), c = c0 * e, o = pos.length / 3, y0 = .007;
    for (let j = 0; j <= M; j++) { const u = j / M, d = y0 + (l - y0) * (1 - (1 - u) ** 1.35), fim = Math.min(1, (l - d) / (w * 1.25)), red = Math.sqrt(Math.max(0, 1 - (1 - fim) ** 2)), gota = Math.exp(-((((l - d) - w * 1.1) / (w * 1.3)) ** 2)), larg = w * (.86 + .24 * gota + 1.3 * Math.exp(-Math.max(0, d - .0105) / (w * .5))) * red, alt = (.003 + .0042 * clamp((d - .007) / .011) + .005 * gota) * red; for (let i = 0; i <= K; i++) { const g = -1 + 2 * i / K, sx = c + g * larg, [x, z] = em(sx), [x1, z1] = em(sx - .006), [x2, z2] = em(sx + .006), m = Math.hypot(x2 - x1, z2 - z1) || 1, out = -.002 + alt * Math.sqrt(1 - g * g * .999); pos.push(x + (z2 - z1) / m * sg * out, topo - d, z - (x2 - x1) / m * sg * out); } }
    for (let j = 0; j < M; j++) for (let i = 0; i < K; i++) { const a = o + j * (K + 1) + i, b = a + K + 1; sg > 0 ? idx.push(a, a + 1, b, a + 1, b + 1, b) : idx.push(a, b, a + 1, a + 1, b, b + 1); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); f.add(g, cor, 0, 0, 0, { m: 'b', som: .04 });
}
export const EST_BOLO = { lisa: 'Lisinha', pingando: 'Escorrendo', ondas: 'Ondas', babados: 'Babadinhos', nua: 'Bolo pelado' }, EST_CUP = { espiral: 'Espiral', nuvem: 'Nuvem', lisa: 'Lisinha', rosa: 'Rosa' }, TAMPAS = { aberta: 'Aberta', trelica: 'Treliça', merengue: 'Merengue', coracoes: 'Corações', farofa: 'Farofinha' };
export const NOME_T = { bolo: 'Bolo', cupcake: 'Cupcakes', torta: 'Torta', doces: 'Docinhos' };
const COR6 = ['#dc2f3d', '#f2a7b5', '#f3cf73', '#93cbb8', '#6fa9d0', '#ac90cf', '#fffaf0', '#54301f'];
// Enfeites: [nome, distância entre um e outro, cores ou null, modelo]. Nascem na origem e crescem para +y.
export const TOPP = {
  chant: ['Chantilly', .05, ['#fffaf0', '#f3a3b2', '#54301f', '#9fd8c2', '#f5c542', '#9b8fd4', '#cf3348', '#93c6e6'], (f, c) => chant(f, .027, .034, c, 0, -.002, 0)],
  gota: ['Pingo de creme', .032, ['#fffaf0', '#f3a3b2', '#54301f', '#9fd8c2', '#f5c542', '#9b8fd4', '#cf3348', '#93c6e6'], (f, c) => f.torno([[.017, 0], [.018, .006], [.012, .017], [.003, .026], [0, .027]], c, 0, 0, 0, { m: 'b', n: 12 })],
  morango: ['Morango', .055, null, f => mor(f, .024, 0, .024, 0, { r: [Math.PI, 0, 0] })],
  morcort: ['Morango cortado', .045, null, f => f.em(0, .004, 0, [-Math.PI / 2, 0, 0], 1, f => { f.esf(.026, C.mor, 0, 0, 0, { e: [.85, 1.1, .3], m: 'b', n: 12 }); f.esf(.02, '#f7b0a8', 0, 0, .004, { e: [.75, 1.05, .25], n: 10 }); f.esf(.009, '#fff1e6', 0, 0, .007, { e: [.6, 1.3, .3], n: 8 }); })],
  cereja: ['Cereja', .045, null, f => { f.esf(.019, '#b3162c', 0, .017, 0, { m: 'b', n: 14 }); f.tubo([[0, .033, 0], [.006, .05, 0], [.018, .064, 0]], .0018, C.verE, { k: 4 }); }],
  mirtilo: ['Mirtilo', .032, null, f => { f.esf(.014, '#46508f', 0, .012, 0, { n: 12 }); f.cil(.005, .006, .003, '#2b2f5c', 0, .025, 0, { n: 6 }); }],
  framboesa: ['Framboesa', .038, null, f => { for (let i = 0; i < 20; i++) { const y = i / 20, r = .015 * Math.sqrt(1 - y * y * .85); f.esf(.0058, i % 3 ? '#cf2650' : '#e04a6c', Math.cos(i * 2.4) * r, .005 + y * .024, Math.sin(i * 2.4) * r, { n: 6, m: 'b' }); } }],
  laranja: ['Rodela de laranja', .05, ['#f0932b', '#d9d94a', '#f7d23e'], (f, c) => f.em(0, .003, 0, 0, 1, f => { f.cil(.027, .027, .005, c, 0, 0, 0, { n: 22 }); f.cil(.0235, .0235, .0056, '#fff3d6', 0, 0, 0, { n: 22 }); for (let i = 0; i < 8; i++) f.em(0, .0056, 0, i * TAU / 8, 1, f => f.esf(.007, c, .0135, 0, 0, { e: [1.25, .2, .72], n: 8, m: 'b' })); })],
  kiwi: ['Rodela de kiwi', .046, null, f => { f.cil(.024, .024, .005, '#7a5a34', 0, 0, 0, { n: 20 }); f.cil(.0222, .0222, .0062, '#9cc04a', 0, 0, 0, { n: 20, m: 'b' }); f.cil(.008, .008, .007, '#f3f0cf', 0, 0, 0, { n: 12 }); for (let i = 0; i < 12; i++) f.esf(.0018, '#241a18', Math.cos(i * TAU / 12) * .0125, .0068, Math.sin(i * TAU / 12) * .0125, { n: 4 }); }],
  confete: ['Confetes', .03, null, f => { for (let i = 0; i < 5; i++) f.esf(.0055, COR6[i], Math.cos(i * 1.9) * .013, .003, Math.sin(i * 1.9) * .013, { n: 8, e: [1, .55, 1], m: 'b' }); }],
  granulado: ['Granulado', .026, null, f => { for (let i = 0; i < 7; i++) f.cx(.0025, .0025, .011, COR6[(i * 3) % 7], Math.cos(i * 2.4) * .004 * i ** .7, .001, Math.sin(i * 2.4) * .004 * i ** .7, { r: [0, i * 1.7, 0], q: .0006 }); }],
  granchoc: ['Granulado de chocolate', .026, null, f => { for (let i = 0; i < 9; i++) f.cx(.0025, .0025, .01, i % 3 ? '#3a1f15' : '#5b3222', Math.cos(i * 2.4) * .0036 * i ** .7, .001, Math.sin(i * 2.4) * .0036 * i ** .7, { r: [0, i * 1.7, 0], q: .0006 }); }],
  perola: ['Pérola', .018, ['#fdf6ea', '#e2b04a', '#c9cdd2', '#f2a7b5'], (f, c) => f.esf(.0075, c, 0, .006, 0, { n: 10, m: 'b' })],
  estrela: ['Estrelinha', .034, COR6, (f, c) => f.placa(Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? .008 : .017, a = i * Math.PI / 5; return [Math.sin(a) * r, Math.cos(a) * r]; }), .004, c, 0, .001, 0, { r: [-Math.PI / 2, 0, 0], q: .0015, m: 'b' })],
  coracao: ['Coraçãozinho', .034, COR6, (f, c) => f.placa(coracao(26).map(p => [p[0] * .015, -p[1] * .015]), .005, c, 0, .001, 0, { r: [-Math.PI / 2, 0, 0], q: .002, m: 'b' })],
  flor: ['Flor de açúcar', .046, COR6, (f, c) => { flor(f, .026, c, 0, .008, 0, 5, '#f3cf73'); }],
  rosa: ['Rosa de creme', .056, ['#f3a3b2', '#cf3348', '#fffaf0', '#f5c542', '#9b8fd4', '#93c6e6'], (f, c) => { for (let j = 0; j < 3; j++) for (let i = 0; i < 6 - j; i++) { const a = i * TAU / (6 - j) + j * .5; f.esf(.013, j % 2 ? cla(c, .12) : c, Math.cos(a) * (.02 - j * .007), .007 + j * .006, Math.sin(a) * (.02 - j * .007), { e: [1, .9, .45], r: [0, -a + Math.PI / 2, 0], n: 9 }); } f.esf(.008, cla(c, .15), 0, .024, 0, { n: 8 }); }],
  folha: ['Folhinha', .034, ['#7bab55', '#9fd8c2', '#e2b04a'], (f, c) => f.folha(.04, .024, c, 0, .003, -.015, { dob: .35 })],
  macaron: ['Macaron', .06, COR6, (f, c) => { for (const y of [.007, .023]) f.esf(.024, c, 0, y, 0, { e: [1, .36, 1], n: 16 }); f.cil(.021, .021, .008, C.bra, 0, .011, 0, { n: 16 }); }],
  brigadeiro: ['Brigadeiro', .045, null, f => { f.pedra(.018, '#4e2b1c', 0, .016, 0, { d: 2 }); for (let i = 0; i < 16; i++) { const y = 1 - 1.5 * i / 16, r = Math.sqrt(1 - y * y); f.cx(.0025, .0025, .008, '#2e1812', Math.cos(i * 2.4) * r * .018, .016 + y * .018, Math.sin(i * 2.4) * r * .018, { r: [i, i * 2, 0], q: 0 }); } }],
  biscoito: ['Biscoito recheado', .05, null, f => f.em(0, .022, 0, [Math.PI / 2 - .25, 0, 0], 1, f => { for (const y of [-.009, .003]) f.loft(babado(18, .05, 54), [[.026, 0], [.026, .005], [.023, .007]], '#33201b', 0, y, 0); f.cil(.023, .023, .006, C.bra, 0, -.002, 0); })],
  chocolate: ['Quadradinho', .042, ['#54301f', '#9b6038', '#f6e7cc'], (f, c) => { f.cx(.034, .01, .034, c, 0, 0, 0, { q: .003, m: 'b' }); f.cx(.022, .004, .022, cla(c, .1), 0, .008, 0, { q: .002, m: 'b' }); }],
  canudo: ['Canudinho', .04, null, f => { f.cil(.0085, .0085, .075, '#d99a4e', 0, -.012, 0, { n: 12, r: [.12, 0, .12] }); f.tubo(Array.from({ length: 18 }, (_, i) => [Math.cos(i * .9) * .009 + i * .00045 * -1, -.01 + i * .004, Math.sin(i * .9) * .009 + i * .00045]), .0016, C.cho, { k: 4 }); }],
  marsh: ['Marshmallow', .036, ['#fffaf0', '#f7c0cc', '#c3e6da', '#fbe7a6'], (f, c) => f.cil(.013, .013, .02, c, 0, 0, 0, { q: .005, n: 14 })],
  bengala: ['Pirulito', .055, COR6, (f, c) => { f.cil(.0022, .0022, .06, C.bra, 0, -.015, 0, { n: 6 }); f.em(0, .062, 0, [Math.PI / 2, 0, 0], 1, f => { f.cil(.021, .021, .008, c, 0, -.004, 0, { m: 'b', n: 20 }); f.tubo(Array.from({ length: 16 }, (_, i) => [Math.cos(i * .8) * (.002 + i * .0011), .005, Math.sin(i * .8) * (.002 + i * .0011)]), .0017, c === '#fffaf0' ? '#f2a7b5' : C.bra, { k: 4 }); }); }],
  vela: ['Velinha', .035, COR6, (f, c) => { f.cil(.0042, .0042, .055, c, 0, -.004, 0, { n: 9 }); for (let i = 0; i < 4; i++) f.anel(.0043, .0012, C.bra, 0, .008 + i * .012, 0, { n: 10, k: 4, r: [Math.PI / 2 + .4, 0, 0] }); f.esf(.0055, '#ffc04a', 0, .063, 0, { e: [1, 1.8, 1], m: 'l', n: 8 }); }],
  laco: ['Laço', .07, COR6, (f, c) => { for (const s of [-1, 1]) { f.anel(.015, .006, c, s * .018, .014, 0, { r: [0, 0, s * .35], e: [1.2, .8, 1.4], m: 'b', n: 16 }); f.cx(.012, .034, .004, c, s * .012, -.012, .012, { r: [-1.1, 0, s * .5], q: .0015 }); } f.esf(.009, c, 0, .013, 0, { n: 10, m: 'b' }); }],
  borboleta: ['Borboleta', .055, COR6, (f, c) => { for (const s of [-1, 1]) { f.esf(.017, c, s * .016, .014, -.006, { e: [1, .12, .9], r: [0, 0, s * .6], n: 12 }); f.esf(.012, cla(c, .35), s * .013, .011, .012, { e: [1, .12, .9], r: [0, 0, s * .6], n: 10 }); } f.esf(.004, C.cho, 0, .007, 0, { e: [1, 1, 3.6], n: 8 }); }],
  coroa: ['Coroa', .1, ['#e2b04a', '#f2a7b5', '#c9cdd2'], (f, c) => { f.torno([[.03, 0], [.032, .014], [.029, .014], [.027, 0]], c, 0, 0, 0, { m: 'm', n: 24 }); f.roda(6, .031, (x, y, z, a, i) => { f.cil(0, .008, .022, c, x, .012, z, { n: 4, m: 'm' }); f.esf(.004, i % 2 ? C.mor : '#6fa9d0', x, .036, z, { n: 7, m: 'b' }); }); }],
};
Object.assign(TOPP, FESTA);
// Bisnaga: cada bico risca um cordão de creme. [nome, distância entre pontos, cores]
const CREMES = ['#fffaf0', '#f3a3b2', '#54301f', '#9fd8c2', '#f5c542', '#9b8fd4', '#cf3348', '#93c6e6'];
export const BICOS = { bpit: ['Bico pitanga', .008, CREMES], bliso: ['Bico liso', .007, CREMES], bconcha: ['Bico concha', .009, CREMES], bfolha: ['Bico folha', .009, ['#7bab55', ...CREMES]] };
const ondaB = (s, tot, p) => { const n = Math.max(1, Math.round(tot / p)); return Math.min(.9999, s / tot) * n % 1; };
const FEITIO = { // (caminho andado, total, ângulo) => largura, altura e quanto sobe da superfície
  bliso: () => [.0085, .0085, .006],
  bpit: (s, t, a) => { const r = .0118 * (1 + .19 * Math.cos(6 * a + s * 170)); return [r, r, .008]; },
  bconcha: (s, t, a) => { const u = ondaB(s, t, .025), e = u < .3 ? Math.sin(u / .3 * Math.PI / 2) ** .7 : .28 + .72 * Math.cos((u - .3) / .7 * Math.PI / 2), r = .015 * e * (1 + .11 * Math.cos(8 * a)); return [r, r * .9, .003 + .007 * e]; },
  bfolha: (s, t, a) => { const w = .001 + .0165 * Math.sin(Math.PI * ondaB(s, t, .036) ** .6); return [w, .0035, .005 + Math.abs(Math.cos(a)) * w * .4 + .0016 * Math.sin(s * 520) * Math.abs(Math.cos(a))]; },
};
export function riscar(f, [, c, b, L]) { // L: x, y, z e a direção para fora, de ponto em ponto
  let n = L.length / 6; const V = i => new T.Vector3(L[i], L[i + 1], L[i + 2]); let P = Array.from({ length: n }, (_, i) => V(i * 6)), N = Array.from({ length: n }, (_, i) => V(i * 6 + 3).normalize());
  if (n === 1 && (b === 'bpit' || b === 'bliso')) { const M = matTopp([0, 0, ...L, 0]), q = geoTopp(b === 'bpit' ? 'chant' : 'gota', c), e = new T.Matrix4().makeScale(.72, .72, .72); for (const k in q) (f.g[k] ||= []).push(q[k].clone().applyMatrix4(e).applyMatrix4(M)); return; }
  if (n === 1) { const t = new T.Vector3(0, 0, 1).cross(N[0]); if (t.lengthSq() < .01) t.set(1, 0, 0); t.normalize().multiplyScalar(b === 'bfolha' ? .036 : .024); P.push(P[0].clone().add(t)); N.push(N[0]); n = 2; }
  for (let v = 0; v < 2; v++) for (const A of [P, N]) { const o = A.map(q => q.clone()); for (let i = 1; i < n - 1; i++) A[i].multiplyScalar(.5).addScaledVector(o[i - 1], .25).addScaledVector(o[i + 1], .25); }
  const ac = [0]; for (let i = 1; i < n; i++) ac.push(ac[i - 1] + P[i].distanceTo(P[i - 1])); const tot = Math.max(ac[n - 1], 1e-4), R = Math.max(8, Math.ceil(tot / .0034)), K = b === 'bliso' ? 10 : b === 'bfolha' ? 10 : 18, cv = new T.CatmullRomCurve3(P), C = [], U = []; let j = 0;
  for (let i = 0; i <= R; i++) { const s = tot * i / R; while (j < n - 2 && ac[j + 1] < s) j++; const u = Math.min(1, (s - ac[j]) / Math.max(1e-6, ac[j + 1] - ac[j])); C.push(cv.getPoint((j + u) / (n - 1))); U.push(N[j].clone().lerp(N[j + 1], u)); }
  const pos = [], idx = [], t = new T.Vector3(), B = new T.Vector3(), Y = new T.Vector3(), fe = FEITIO[b];
  for (let i = 0; i <= R; i++) { const s = tot * i / R; t.copy(C[Math.min(R, i + 1)]).sub(C[Math.max(0, i - 1)]); if (t.lengthSq() < 1e-12) t.set(1, 0, 0); t.normalize(); B.crossVectors(t, U[i]); if (B.lengthSq() < 1e-6) B.set(1, 0, 0); B.normalize(); Y.crossVectors(B, t).normalize(); const k = clamp(Math.min(s, tot - s) / Math.min(.009, tot / 3), 0, 1), fim = Math.max(.02, Math.sqrt(1 - (1 - k) ** 2)); for (let q = 0; q < K; q++) { const a = q / K * TAU, [lb, ln, h] = fe(s, tot, a), x = Math.cos(a) * lb * fim, y = Math.sin(a) * ln * fim + h; pos.push(C[i].x + B.x * x + Y.x * y, C[i].y + B.y * x + Y.y * y, C[i].z + B.z * x + Y.z * y); } }
  for (let i = 0; i < R; i++) for (let q = 0; q < K; q++) { const a = i * K + q, d = i * K + (q + 1) % K; idx.push(a, a + K, d, d, a + K, d + K); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); f.add(g, c, 0, 0, 0, { m: 'b', som: .05 });
}
const mostraB = Array.from({ length: 22 }, (_, i) => [-.05 + i * .1 / 21, 0, Math.sin(i / 21 * TAU) * .022, 0, 1, 0]).flat();
const ct = new Map();
export function geoTopp(k, c) { const id = k + (c || ''); if (!ct.has(id)) { const f = new F(5); if (BICOS[k]) riscar(f, ['risco', c, k, mostraB]); else TOPP[k][3](f, c); ct.set(id, f.fim()); } return ct.get(id); }
const cima = new T.Vector3(0, 1, 0), umE = new T.Vector3(1, 1, 1);
export const matTopp = t => new T.Matrix4().compose(new T.Vector3(t[2], t[3], t[4]), new T.Quaternion().setFromUnitVectors(cima, new T.Vector3(t[5], t[6], t[7]).normalize()).multiply(new T.Quaternion().setFromAxisAngle(cima, t[8] || 0)), umE);

// Onde fica cada pedaço (6 cupcakes, 12 docinhos). O bolo e a torta têm um só.
export const centros = e => e.t === 'cupcake' ? [-1, 1].flatMap(z => [-1, 0, 1].map(x => [x * .172, z * .09])) : e.t === 'doces' ? [-1, 0, 1].flatMap(z => [-1.5, -.5, .5, 1.5].map(x => [x * .105, z * .105])) : [[0, 0]];
export const H_AND = .13;
export const MAXA = 5, masDe = (e, i, j) => e.mas?.[i + '.' + j] || e.sabor, cobDe = (e, i) => e.cobs?.[i] || e.cob;
export const raioAnd = (e, i) => e.andares > 3 ? .255 * (1 - i * (e.andares > 4 ? .178 : .22)) : .245 * (1 - i * .27) * (e.andares === 1 ? 1.02 : 1);
export function corpo(f, e, fase = 9) { // fase: 1 massa crua na forma, 2 assado, 9 pronto
  const R = rng(3);
  if (e.t === 'bolo') {
    const m0 = SABORES[e.sabor][1], assa = c => fase === 1 ? cla(c, .25) : mix(c, '#7a4020', [.0, .13, .32][e.ponto ?? 1]), m = assa(m0), pts = FORMAS[e.forma][1](), n = fase === 1 ? Math.min(3, e.andares) : e.andares;
    if (fase === 1) { for (let i = 0; i < n; i++) { const r = raioAnd(e, i), x = (i - (n - 1) / 2) * .54; f.loft(pts, [[r * 1.0, 0], [r * 1.04, .11], [r * 1.07, .115], [r * 1.0, .112], [r * .98, .06]], C.ino, x, 0, 0, { m: 'm', fecha: false }); f.loft(pts, e.noForno ? [[r * .99, .06], [r * 1.03, .12], [r * .98, .15], [r * .7, .175], [r * .3, .18]] : [[r * .99, .06], [r * .99, .075]], m, x, 0, 0, { m: 'b' }); } return; }
    f.cil(.315, .315, .012, C.our, 0, -.012, 0, { m: 'm', n: 44 }); f.cil(.3, .3, .004, C.bra, 0, -.0025, 0, { n: 44 });
    let y = .001;
    for (let i = 0; i < n; i++) {
      const r = raioAnd(e, i), h = H_AND, est = e.estilo, cob = fase === 9 && e.cob ? COBERTURAS[cobDe(e, i)][1] : null;
      if (!cob || est === 'nua' || est === 'pingando') { const rc = est === 'pingando' ? esc(m, .1) : cob || cla(m, .5), k = e.camadas || 3, s = h / k; for (let j = 0; j < k; j++) { const mj = assa(SABORES[masDe(e, i, j)][1]); f.loft(pts, [[r * .955, 0], [r * .985, .004], [r * .985, s - .013], [r * .955, s - .009]], j % 2 ? cla(mj, .05) : mj, 0, y + j * s, 0); } for (let j = 1; j < k; j++) f.loft(pts, [[r * .93, 0], [r * .992, .003], [r * .992, .009], [r * .93, .012]], e.rec?.[i + '.' + (j - 1)] ? COBERTURAS[e.rec[i + '.' + (j - 1)]][1] : rc, 0, y + j * s - .011, 0, { m: 'b' }); if (!cob) f.loft(pts, [[r * .96, 0], [r * .93, .006], [r * .7, .012]], esc(assa(SABORES[masDe(e, i, k - 1)][1]), .06), 0, y + h - .012, 0); }
      if (cob && est === 'lisa') f.loft(pts, [[r, 0], [r * 1.005, .004], [r * 1.005, h - .014], [r * .99, h - .003], [r * .955, h]], cob, 0, y, 0, { m: 'b' });
      if (cob && est === 'ondas') { const L = []; for (let j = 0; j <= 28; j++) L.push([r * (1 + .016 * Math.sin(j / 28 * TAU * 5)), j / 28 * (h - .012)]); L.push([r * .985, h - .003], [r * .95, h]); f.loft(pts, L, cob, 0, y, 0, { m: 'b' }); }
      if (cob && est === 'babados') { f.loft(pts, [[r * .95, 0], [r * .95, h - .008], [r * .93, h]], cob, 0, y, 0, { m: 'b' }); const N = pts.length * 3, P2 = Array.from({ length: N }, (_, q) => { const a = q / 3, i0 = Math.floor(a), t = a - i0, A = pts[i0 % pts.length], B = pts[(i0 + 1) % pts.length], k = 1 + .025 * Math.sin(q / N * TAU * 32); return [(A[0] + (B[0] - A[0]) * t) * k, (A[1] + (B[1] - A[1]) * t) * k]; }); for (let j = 0; j < 4; j++) f.loft(P2, [[r * .93, h * .25], [r * 1.03, .003], [r * 1.0, 0]].reverse(), mix(cob, '#fffaf0', j * .16), 0, y + j * h * .235, 0, { fecha: false, r: [0, j * .1, 0] }); }
      if (cob && (est === 'nua' || est === 'pingando')) f.loft(pts, [[r * .985, -.0125], [r + .003, -.0115], [r + .0062, -.007], [r + .0068, -.001], [r + .0045, .005], [r - .001, .0095], [r - .009, .0115], [r - .02, .0118]], cob, 0, y + h - .011, 0, { m: 'b' });
      if (cob && est === 'pingando') escorre(f, pts, r, y + h, h, cob, R);
      y += h;
    }
  } else if (e.t === 'cupcake') {
    const m0 = SABORES[e.sabor][1], m = fase === 1 ? cla(m0, .25) : mix(m0, '#7a4020', [0, .13, .32][e.ponto ?? 1]), fo = FORMINHAS[e.forminha], cob = fase === 9 && e.cob ? COBERTURAS[e.cob][1] : null;
    if (fase < 9) { f.cx(.6, .02, .42, C.ino, 0, .045, 0, { m: 'm' }); f.cx(.56, .045, .38, '#aab0b6', 0, 0, 0, { m: 'm' }); } else { f.cx(.6, .012, .42, C.bra, 0, -.012, 0, { m: 'b' }); for (const s of [-1, 1]) f.cx(.6, .01, .01, C.our, 0, 0, s * .205, { m: 'm' }); }
    for (const [x, z] of centros(e)) {
      f.loft(babado(20, .045, 60), [[.052, 0], [.07, .07], [.071, .072]], fo, x, 0, z, { fecha: false }); f.loft(redondo(24), fase === 1 && !e.noForno ? [[.055, .045], [.05, .05]] : [[.066, .06], [.07, .073], [.064, .086], [.045, .098], [.02, .103]], m, x, 0, z);
      if (cob) { if (e.estilo === 'espiral') { const L = []; for (let i = 0; i <= 16; i++) { const t = i / 16; L.push([.068 * (1 - t) ** .7 * (.9 + .1 * Math.cos(t * 20)) + .002, .078 + .088 * t, t * 3]); } f.loft(babado(7, .15, 42), L, cob, x, 0, z, { m: 'b' }); } else if (e.estilo === 'nuvem') { for (let j = 0; j < 4; j++) f.anel(.046 - j * .0135, .0185 - j * .0015, cob, x, .09 + j * .0215, z, { m: 'b', n: 22 }); f.esf(.015, cob, x, .168, z, { m: 'b', n: 10, e: [1, 1.3, 1] }); f.cil(.03, .04, .05, cob, x, .085, z); } else if (e.estilo === 'lisa') f.loft(redondo(28), [[.069, .072], [.073, .08], [.068, .098], [.045, .112], [.02, .117]], cob, x, 0, z, { m: 'b' }); else { f.esf(.045, cob, x, .098, z, { n: 14, e: [1, .8, 1] }); for (let j = 0; j < 4; j++) for (let i = 0; i < 8 - j; i++) { const a = i * TAU / (8 - j) + j * .4, r = .055 - j * .014; f.esf(.021, j % 2 ? cla(cob, .12) : cob, x + Math.cos(a) * r, .095 + j * .0135, z + Math.sin(a) * r, { e: [1, .95, .35], r: [-.5 + j * .1, -a + Math.PI / 2, 0], n: 9 }); } f.esf(.012, cla(cob, .1), x, .152, z, { n: 8 }); } }
    }
  } else if (e.t === 'torta') {
    const m0 = MASSAS[e.sabor][1], m = fase === 1 ? cla(m0, .3) : mix(m0, '#7a4020', [0, .12, .32][e.ponto ?? 1]), rec = e.recheio ? RECHEIOS[e.recheio][1] : null, r = .25;
    f.torno([[0, -.008], [.19, -.008], [.262, .042], [.268, .046], [.255, .046], [.18, 0]], '#e9eef0', 0, 0, 0, { m: 'b', n: 40 }); f.loft(babado(28, .035, 168), [[.185, .0], [r * .97, .05], [r * 1.045, .058], [r * 1.05, .068], [r * .985, .073], [r * .9, .056]], m, 0, 0, 0, { fecha: false }); f.loft(redondo(40), [[r * .8, .01], [r * .8, .014]], m, 0, 0, 0);
    if (rec) { f.loft(redondo(44), [[r * .91, .045], [r * .9, .056], [r * .7, .061]], rec, 0, 0, 0, { m: 'b' }); if (['morango', 'maca', 'uva'].includes(e.recheio) && e.tampa !== 'merengue') for (let i = 0; i < 46; i++) { const a = i * 2.4, q = .031 * Math.sqrt(i); e.recheio === 'maca' ? f.esf(.022, i % 2 ? '#e9b866' : '#d98f3a', Math.cos(a) * q, .061, Math.sin(a) * q, { e: [1.2, .35, .6], r: [0, a, 0], n: 8, m: 'b' }) : f.esf(.018, e.recheio === 'uva' ? '#6f3a83' : i % 2 ? '#d93345' : '#c2202f', Math.cos(a) * q, .06, Math.sin(a) * q, { e: [1, .6, 1], n: 9, m: 'b' }); } }
    const tp = e.tampa; if (tp === 'trelica') { for (const k of [0, 1]) for (let i = -3; i < 4; i++) { const d = i * .062, L = 2 * Math.sqrt(Math.max(0, (r * .93) ** 2 - d * d)); f.em(0, .064 + k * .007, 0, k * Math.PI / 2 + .3, 1, f => f.cx(L, .012, .03, k ? m : esc(m, .06), 0, 0, d, { q: .005 })); } }
    if (tp === 'coracoes') { const h = (x, z, s, a) => f.placa(coracao(26).map(p => [p[0] * s, -p[1] * s]), .008, m, x, .064, z, { r: [-Math.PI / 2, 0, a], q: .003 }); f.roda(9, .165, (x, y, z, a) => h(x, z, .034, -a - Math.PI / 2)); h(0, 0, .07, 0); }
    if (tp === 'farofa') for (let i = 0; i < 190; i++) { const a = R() * TAU, q = Math.sqrt(R()) * r * .87; f.pedra(.006 + R() * .009, i % 3 ? m : cla(m, .25), Math.cos(a) * q, .064 + R() * .008, Math.sin(a) * q, { r: [R() * 3, R() * 3, 0] }); }
    if (tp === 'merengue') { f.loft(redondo(40), [[r * .9, .05], [r * .88, .072], [r * .6, .09], [.05, .1]], '#fffaf0', 0, 0, 0, { m: 'b' }); for (let i = 0; i < 40; i++) { const a = i * 2.4, q = .034 * Math.sqrt(i), y = .087 - q * .13; f.torno([[.024, 0], [.022, .012], [.01, .03], [.002, .043], [0, .044]], fase === 1 ? '#fffaf0' : '#fff3de', Math.cos(a) * q, y - .01, Math.sin(a) * q, { m: 'b', n: 10 }); if (fase !== 1) f.torno([[.0065, .034], [.002, .0438], [0, .0448]], '#d99a4e', Math.cos(a) * q, y - .01, Math.sin(a) * q, { n: 8 }); } }
  } else {
    const c = TIPOS[e.tipo][1], pa = e.passa && PASSAR[e.passa][1], fo = e.forminha && FORMINHAS[e.forminha]; f.cx(.5, .012, .4, C.our, 0, -.012, 0, { m: 'm', q: .005 }); f.cx(.47, .004, .37, C.bra, 0, -.001, 0, { q: .001 });
    centros(e).forEach(([x, z], q) => { if (q >= (e.feitos ?? 12)) return; if (fo) f.loft(babado(14, .07, 56), [[.028, .002], [.046, .028]], fo, x, 0, z, { fecha: false }); if (e.tipo === 'cajuzinho') { f.torno([[0, 0], [.02, .004], [.032, .025], [.024, .055], [.01, .068], [0, .07]], c, x, .004, z, { n: 14 }); f.esf(.011, '#d9a561', x, .074, z, { n: 8, e: [.8, 1.3, .8] }); } else f.pedra(.036, c, x, .036, z, { d: 2, m: pa ? 'f' : 'b' }); if (pa) for (let i = 0; i < 60; i++) { const y = 1 - 1.75 * (i + .5) / 60, r = Math.sqrt(1 - y * y), a = i * 2.4, rr = e.tipo === 'cajuzinho' ? .029 : .0365, cc = pa[i % pa.length]; f.cx(.0035, .0035, e.passa === 'acucar' ? .0035 : .012, cc, x + Math.cos(a) * r * rr, .034 + y * rr, z + Math.sin(a) * r * rr, { r: [R() * 3, R() * 6, 0], q: 0 }); } });
  }
}
const cacheC = new Map();
export function geosDoce(e, comTopp = true) { // tudo em uma malha por material
  const f = new F(3); corpo(f, e); if (!comTopp || !e.topp?.length) return f.fim(); const g = f.g; for (const t of e.topp) { if (t[0] === 'risco') { riscar(f, t); continue; } const M = matTopp(t), q = geoTopp(t[0], t[1]); for (const k in q) (g[k] ||= []).push(q[k].clone().applyMatrix4(M)); } const s = {}; for (const k in g) { s[k] = mergeGeometries(g[k]); s[k].computeBoundingSphere(); s[k].computeBoundingBox(); } return s;
}
export const doce = e => { const k = JSON.stringify(e); if (!cacheC.has(k)) { if (cacheC.size > 60) cacheC.delete(cacheC.keys().next().value); cacheC.set(k, geosDoce(e)); } return malha(cacheC.get(k)); };
export function sabores(e) { const s = new Set(); if (e.t === 'bolo') for (let i = 0; i < e.andares; i++) for (let j = 0; j < (e.camadas || 3); j++) s.add(masDe(e, i, j)); return [...s]; }
const boloSab = e => { const l = sabores(e).map(k => SABORES[k][0].toLowerCase()); return l.length === 1 ? l[0] : l.length === 2 ? l.join(' e ') : ['', '', '', 'três', 'quatro', 'cinco', 'seis'][l.length] + ' sabores'; };
export function geoFatia(e) { // a fatia mostra as camadas do andar de baixo
  const f = new F(3), k = e.camadas || 3, h = .16, s = h / k, cob = COBERTURAS[cobDe(e, 0)][1], W = [[0, 0], [.2, -.075], [.207, 0], [.2, .075]], q = [0, .13, .32][e.ponto ?? 1]; f.torno([[0, -.012], [.1, -.012], [.17, .008], [.168, .012], [.1, -.004], [0, -.004]], '#e9eef0', .1, 0, 0, { m: 'b', n: 40 });
  for (let j = 0; j < k; j++) { const b = { r: [-Math.PI / 2, 0, 0], q: .001 }; f.placa(W, s - .012, mix(SABORES[masDe(e, 0, j)][1], '#7a4020', q), 0, j * s, 0, b); f.placa(W, .01, j < k - 1 && e.rec?.['0.' + j] ? COBERTURAS[e.rec['0.' + j]][1] : cob, 0, j * s + s - .012, 0, { ...b, m: 'b' }); } f.placa([[.2, -.079], [.207, 0], [.2, .079], [.212, .08], [.22, 0], [.212, -.08]], h, cob, 0, 0, 0, { r: [-Math.PI / 2, 0, 0], q: .001, m: 'b' }); return f.fim();
}
export function nome(e) {
  if (e.t === 'bolo') return `Bolo de ${boloSab(e)} com ${COBERTURAS[e.cob][0].toLowerCase()}`;
  if (e.t === 'cupcake') return `Cupcakes de ${SABORES[e.sabor][0].toLowerCase()} com ${COBERTURAS[e.cob][0].toLowerCase()}`;
  if (e.t === 'torta') return `Torta de ${RECHEIOS[e.recheio][0].toLowerCase()}${e.tampa === 'merengue' ? ' com merengue' : ''}`;
  return { brigadeiro: 'Brigadeiros', beijinho: 'Beijinhos', bicho: 'Bichos-de-pé', cajuzinho: 'Cajuzinhos', leite: 'Docinhos de leite em pó', limao: 'Limõezinhos' }[e.tipo];
}
export const estrelas = e => { const v = new Set((e.topp || []).map(t => t[0])).size; return Math.min(3, 1 + (v >= 1) + (v >= 3 || (e.topp || []).length >= 24)); };
export const valor = e => ({ bolo: 45 + 20 * (e.andares || 1), cupcake: 50, torta: 55, doces: 40 }[e.t] + (e.ponto === 1 ? 10 : 0) + (estrelas(e) - 1) * 15 + Math.max(0, sabores(e).length - 1) * 8);
