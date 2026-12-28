// A louça: cada doce suja algumas peças, que se empilham na pia e são lavadas com a mão.
import * as T from 'three';
import { F, fazer, malha } from './forma.js';
import { C, cla, esc } from './cores.js';
import { Oficina } from './oficina.js';
import { lerp, liso, clamp } from './util.js';
const $ = q => document.querySelector(q), CIMA = new T.Vector3(0, 1, 0);
export const LOTA = 6, SUJA = { bolo: ['tigela', 'colher', 'forma'], cupcake: ['tigela', 'colher', 'assadeira'], torta: ['tigela', 'rolo', 'forma'], doces: ['panela', 'colher', 'prato'] };
// abertas para cima, com o meio na origem
const PECA = {
  tigela: ['Tigela', f => { f.torno([[0, -.08], [.09, -.08], [.1, -.068], [.17, -.01], [.205, .07], [.212, .077], [.196, .073], [.158, -.005], [.09, -.058], [0, -.062]], '#93cbb8', 0, 0, 0, { m: 'b', n: 40 }); f.anel(.204, .006, C.bra, 0, .073, 0, { m: 'b', n: 40 }); }],
  colher: ['Colher de pau', f => { f.cil(.014, .018, .34, C.mad, .06, 0, 0, { r: [0, 0, Math.PI / 2], m: 'w', n: 12 }); f.esf(.075, C.madC, .14, 0, 0, { e: [1.25, .24, .85], m: 'w', n: 20 }); }],
  forma: ['Forma', f => f.torno([[0, -.035], [.18, -.035], [.192, .035], [.2, .037], [.2, .031], [.184, .028], [.174, -.024], [0, -.026]].map((p, i, a) => i < 4 ? p : i === 4 ? [.198, .041] : p), C.ino, 0, 0, 0, { m: 'm', n: 40 })],
  assadeira: ['Forma de cupcake', f => { f.cx(.5, .022, .33, C.ino, 0, -.01, 0, { m: 'm' }); for (const x of [-.155, 0, .155]) for (const z of [-.075, .075]) { f.anel(.056, .007, cla(C.ino, .2), x, .014, z, { m: 'm' }); f.cil(.052, .052, .004, esc(C.ino, .4), x, .011, z, { m: 'm' }); } }],
  rolo: ['Rolo de massa', f => { f.cil(.045, .045, .34, C.madC, .17, 0, 0, { r: [0, 0, Math.PI / 2], m: 'w', n: 20 }); for (const s of [-1, 1]) f.cil(.018, .02, .09, C.mor, s * .17, 0, 0, { r: [0, 0, -s * Math.PI / 2], n: 12 }); }],
  panela: ['Panela', f => { f.torno([[0, -.07], [.17, -.07], [.185, -.055], [.192, .06], [.198, .063], [.182, .06], [.172, -.045], [0, -.055]], C.cob, 0, 0, 0, { m: 'm', n: 40 }); f.cil(.015, .018, .2, C.mad, .185, .035, 0, { r: [0, 0, -Math.PI / 2], m: 'w', n: 10 }); }],
  prato: ['Prato', f => f.torno([[0, -.015], [.11, -.015], [.2, .015], [.198, .021], [.11, -.004], [0, -.004]], C.bra, 0, 0, 0, { m: 'b', n: 40 })],
};
const semente = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
function manchas(m, n, s) { // acha pontos em cima da peça para a sujeira grudar
  m.updateMatrixWorld(true); const b = new T.Box3().setFromObject(m), R = semente(s), ray = new T.Raycaster(), l = []; for (let i = 0; i < 260 && l.length < n; i++) { ray.set(new T.Vector3(lerp(b.min.x, b.max.x, R()), b.max.y + .1, lerp(b.min.z, b.max.z, R())), new T.Vector3(0, -1, 0)); const h = ray.intersectObject(m, true)[0]; if (!h || l.some(q => q.p.distanceTo(h.point) < .05)) continue; l.push({ p: h.point.clone(), n: h.face.normal.clone(), r: .02 + R() * .016 }); } return l;
}
const borra = (f, c, q, x = q.p.x, y = q.p.y, z = q.p.z) => { const e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(CIMA, q.n)); f.em(x, y, z, [e.x, e.y, e.z], 1, f => { f.esf(q.r, c, 0, 0, 0, { m: 'b', n: 12, e: [1.15, .38, .95] }); f.esf(q.r * .5, c, q.r * .95, 0, q.r * .4, { m: 'b', n: 8, e: [1, .5, 1] }); }); };
const LUGAR = [[-.13, .775, .16, .45, 0, .3], [.14, .785, .02, -.35, .8, -.35], [.02, .845, .15, .3, 1.7, .25], [-.12, .885, 0, -.25, .5, .3], [.13, .92, .13, .35, 2.4, -.25], [0, .985, .06, .1, 1.1, .12], [.02, 1.05, .1, -.1, .3, -.1], [0, 1.1, .05, .1, 2, .1]];
export function pilha(lista, lavando) { if (lavando) lista = lista.slice(0, 2); const G = new T.Group(); lista.slice(0, LUGAR.length).forEach(([k, c], i) => { const g = new T.Group(), m = fazer(PECA[k][1]), l = manchas(m, 7, 17 + i * 31); g.add(m, fazer(f => l.forEach(q => borra(f, c, q)))); const [x, y, z, a, b, d] = LUGAR[i]; g.position.set(x, lavando ? y - .07 : y, z); g.rotation.set(a, b, d); g.scale.setScalar(.72); G.add(g); }); return G; }

const O = Oficina.prototype;
O.lavar = function (depois) {
  const J = this.J, it = J.est.itens.find(i => i.k === 'pia'); if (!it || !J.est.louca.length) return; this.it = it; J.modo('oficina'); this.r = it.r; this.g.position.set(it.x, it.y + .742, it.z); this.g.rotation.y = it.r; this.g.visible = true; this.limpar(); this.e = null; this.n = 0; this.p = 'lavar'; this.depois = depois; this.ganhou = 0; this.total = J.est.louca.length;
  $('#oficina').hidden = false; this.ops([]); this.lado([]); this.bot(); this.barra(0); this.camera(2.25, .74, .1); const e = this.mundo(1.4, .62); J.elizVai(e.x, e.z, () => { J.eliz.g.userData.olha = this.r - 2.3; J.eliz.gesto = 'mexe'; }); J.esconder(this.g.position, it);
  this.esponja = fazer(f => { f.cx(.11, .035, .075, '#f3cf73', 0, .012, 0, { q: .012, seg: 2 }); f.cx(.11, .014, .075, '#6fae62', 0, 0, 0, { q: .005 }); }); this.esponja.traverse(o => o.raycast = () => { }); this.g.add(this.esponja); this.proxima();
};
O.proxima = function () {
  const J = this.J, l = J.est.louca; this.lavando = null; J.vitrine(); this.barra((this.total - l.length) / this.total); this.esponja.position.set(.3, .14, .3); this.esponja.rotation.set(.3, .4, 0);
  if (!l.length) { this.p = 'limpo'; this.titulo('Tudo limpinho!', this.ganhou ? `Você ganhou ${this.ganhou} moedas` : ''); this.esponja.visible = false; J.eliz.gesto = 'festa'; J.som.bom(); this.bot(this.depois ? 'Agora sim, cozinhar' : 'Voltar para a cozinha'); return J.sujo(); }
  const [k, c] = l[0], g = new T.Group(), m = fazer(PECA[k][1]); this.titulo('Lave a louça', `${PECA[k][0]}. Esfregue até sair tudo` + (l.length > 1 ? `, faltam ${l.length}` : ', é a última')); const pts = manchas(m, k === 'colher' || k === 'rolo' ? 9 : 15, 7 + l.length * 53); g.add(m);
  const sj = pts.map((q, i) => { const s = fazer(f => borra(f, i % 3 ? c : cla(c, .15), { ...q, r: q.r * 1.1 }, 0, 0, 0)); s.position.copy(q.p); s.userData.v = 1; g.add(s); return s; }); g.rotation.x = .62; g.position.set(0, 0, .2); this.g.add(g); const w = this.lavando = { g, sj, t: 0, esp: 0 }; let t = 0; this.anim.push(dt => { t += dt * 2.2; const q = liso(0, 1, t); g.position.y = lerp(0, .3, q); g.scale.setScalar(lerp(.6, 1, q)); return t < 1; }); return w;
};
O.espuma = function (p, n = 1) { for (let i = 0; i < n; i++) { const r = .008 + Math.random() * .016, b = fazer(f => f.esf(r, '#ffffff', 0, 0, 0, { m: 'b', n: 10, som: 0 })); b.position.copy(p).add(new T.Vector3((Math.random() - .5) * .07, (Math.random() - .5) * .04 + .02, (Math.random() - .5) * .05)); this.g.add(b); let t = 0; const v = .02 + Math.random() * .07; this.anim.push(dt => { t += dt; b.position.y += v * dt; b.scale.setScalar(Math.max(.01, Math.min(1, t * 7) * (1 - liso(.7, 1.3, t)))); if (t > 1.3) { this.g.remove(b); b.children.forEach(m => m.geometry.dispose()); return false; } return true; }); } };
O.esfrega = function (ev, aperta) {
  const w = this.lavando; if (!w || w.fim) return; const J = this.J, n = new T.Vector3(0, 1, 0).applyAxisAngle(new T.Vector3(1, 0, 0), .62).applyAxisAngle(CIMA, this.r), o = w.g.getWorldPosition(new T.Vector3()).addScaledVector(n, .05), alvo = new T.Vector3(); if (!this.raio(ev).ray.intersectPlane(new T.Plane().setFromNormalAndCoplanarPoint(n, o), alvo)) return; this.g.worldToLocal(alvo); alvo.x = clamp(alvo.x, -.42, .42); alvo.z = clamp(alvo.z, -.2, .5); alvo.y = clamp(alvo.y, .02, .7); this.esponja.position.copy(alvo); this.esponja.rotation.set(.62, Math.sin(alvo.x * 14) * .3, 0); J.sujo();
  if (!aperta) return; const u = this.mao, d = Math.hypot(ev.clientX - u.x, ev.clientY - u.y), x0 = u.x, y0 = u.y; u.x = ev.clientX; u.y = ev.clientY; if (d < .5) return; const raio = Math.max(40, innerHeight * .075), v = new T.Vector3(), dx = u.x - x0, dy = u.y - y0; let tocou = 0;
  for (const s of w.sj) { if (s.userData.v <= 0) continue; s.getWorldPosition(v).project(J.cam); const sx = (v.x + 1) / 2 * innerWidth, sy = (1 - v.y) / 2 * innerHeight, k = clamp(((sx - x0) * dx + (sy - y0) * dy) / (d * d), 0, 1); if (Math.hypot(sx - x0 - dx * k, sy - y0 - dy * k) > raio) continue; tocou = 1; s.userData.v -= Math.min(d, raio * 1.6) / (raio * 3.4); s.scale.setScalar(Math.max(.01, .35 + .65 * s.userData.v)); if (s.userData.v <= 0) { s.visible = false; J.som.pop(w.sj.filter(q => q.userData.v <= 0).length % 8); this.espuma(this.g.worldToLocal(s.getWorldPosition(new T.Vector3())), 2); } }
  if ((w.esp += d) > 55) { w.esp = 0; if (tocou) J.som.mexe(); if (this.anim.length < 40) this.espuma(alvo, 1); } const f = w.sj.filter(s => s.userData.v > 0).length; this.barra((this.total - J.est.louca.length + 1 - f / w.sj.length) / this.total); if (!f) this.enxagua(w);
};
O.enxagua = function (w) { // água da torneira, brilho e guarda
  const J = this.J, agua = fazer(f => f.cil(.011, .014, .3, '#bfe8f2', 0, -.005, -.025, { m: 'b', n: 12, som: 0 })); w.fim = 1; this.g.add(agua); J.som.sopro(.7, 2600, 1500, .12, .7); let t = 0, z = 0; this.anim.push(dt => { t += dt; const g = w.g; agua.visible = t < .75; agua.scale.set(1 + Math.sin(t * 50) * .1, 1, 1); g.position.z = lerp(.2, .06, liso(0, .2, t)); g.position.y = lerp(.3, .16, liso(0, .2, t)); g.rotation.z = Math.sin(t * 9) * .12 * (t < .75 ? 1 : 0); if (t > .75) { if (!z) { z = 1; J.som.moeda(); this.ganhou += 5; J.moedas(5); } const k = liso(.75, 1.2, t); g.position.set(k * .75, .16 + Math.sin(k * Math.PI / 2) * .4, .06); g.scale.setScalar(Math.max(.01, 1 - k)); } if (t < 1.2) return true; this.g.remove(agua, g); J.est.louca.shift(); J.salvar(); if (this.p === 'lavar') this.proxima(); return false; });
};
const vai = O.seguir, baixa = O.baixa, mexe = O.mexe, fechar = O.fechar, abrir = O.abrir;
O.seguir = function () { if (this.p !== 'limpo') return vai.call(this); const d = this.depois; this.fechar(); d && this.abrir(d.t, d.pre); };
O.baixa = function (ev) { if (this.p === 'limpo') return; if (this.p !== 'lavar') return baixa.call(this, ev); this.mao = { x: ev.clientX, y: ev.clientY }; this.esfrega(ev, 1); };
O.mexe = function (ev) { if (this.p === 'limpo') return; if (this.p !== 'lavar') return mexe.call(this, ev); this.esfrega(ev, !!this.mao); };
O.fechar = function () { const w = this.lavando; if (w?.fim) { this.J.est.louca.shift(); this.J.salvar(); } this.lavando = null; fechar.call(this); this.J.vitrine(); this.J.sujo(); };
O.abrir = function (t, pre) { const J = this.J; if (!this.p && J.est.louca.length >= LOTA && J.est.itens.some(i => i.k === 'pia')) return J.semLouca(t, pre); return abrir.call(this, t, pre); };
