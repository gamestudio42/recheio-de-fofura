// Eliz e quem vem comprar: bonecos de massinha com articulações simples.
import * as T from 'three';
import { F, malha, babado } from './forma.js';
import { C, esc, cla } from './cores.js';
import { lerp, um, TAU } from './util.js';
export const PELES = ['#f7d3b8', '#eab58d', '#c98b5e', '#96603c', '#6b4029'], CABELOS = ['#3a2219', '#7a4526', '#c78a3b', '#efd08a', '#b5482a', '#2a2430', '#e58aa5'], PENTEADOS = ['coque', 'solto', 'chiquinha', 'curto', 'cacheado'], ROUPAS = ['#f2a7b5', '#93cbb8', '#f3cf73', '#c93047', '#6fa9d0', '#ac90cf'];
const p = (fn, x = 0, y = 0, z = 0) => { const f = new F(3); fn(f); const g = malha(f.fim()); g.position.set(x, y, z); return g; };
export class Pessoa {
  constructor(a, eliz = false) { this.g = new T.Group(); this.eliz = eliz; this.t = Math.random() * 9; this.anda = 0; this.gesto = ''; this.vestir(a); }
  vestir(a) {
    this.a = a; const g = this.g, pele = PELES[a.pele], cab = CABELOS[a.cabelo], roupa = ROUPAS[a.roupa], E = this.eliz; g.traverse(o => o.isMesh && o.geometry.dispose()); g.clear(); const c = this.corpo = new T.Group(); g.add(c);
    c.add(p(f => { f.torno([[0, .3], [.17, .3], [.185, .33], [.15, .5], [.115, .68], [.075, .755], [0, .77]], roupa, 0, 0, 0, { n: 22 }); f.cil(.045, .05, .07, pele, 0, .74, 0, { n: 12 });
      if (E || a.avental) { f.torno([[.193, .325], [.184, .4], [.159, .51], [.137, .6]], C.bra, 0, 0, 0, { n: 18, f0: -1.15, f1: 2.3 }); f.cx(.15, .13, .02, C.bra, 0, .6, .112, { r: [-.22, 0, 0] }); f.cx(.09, .06, .012, cla(roupa, .3), 0, .42, .178, { r: [-.12, 0, 0] }); for (let i = 0; i < 9; i++) { const k = (i - 4) * .3; f.esf(.03, C.bra, Math.sin(k) * .18, .335, Math.cos(k) * .18 + .01, { n: 8, e: [1, .6, .7] }); } for (const s of [-1, 1]) f.anel(.035, .011, C.bra, s * .035, .58, -.13, { r: [0, 0, s * .5], e: [1.2, .7, 1] }); }
      else for (let i = 0; i < 3; i++) f.esf(.012, C.bra, 0, .46 + i * .07, .155 - i * .017, { n: 8 }); }));
    const h = this.cabeca = new T.Group(); h.position.y = .8; c.add(h);
    h.add(p(f => { f.esf(.19, pele, 0, .16, 0, { n: 24, e: [1.04, .97, .98] }); for (const s of [-1, 1]) { f.esf(.034, pele, s * .195, .15, 0, { n: 10, e: [.6, 1, .9] }); f.esf(.03, '#ee8f8a', s * .115, .1, .148, { n: 10, e: [1.1, .65, .35] }); f.tubo([[s * .045, .243, .176], [s * .074, .247, .168], [s * .1, .232, .156]], .006, esc(cab, .2), { k: 5 }); } f.esf(.016, esc(pele, .1), 0, .13, .19, { n: 8 }); f.tubo([[-.042, .097, .172], [-.022, .08, .178], [0, .074, .18], [.022, .08, .178], [.042, .097, .172]], .0065, '#a83a42', { k: 5 });
      const t = PENTEADOS[a.pent]; f.add(new T.SphereGeometry(.208, 24, 14, 0, TAU, 0, 1.62), cab, 0, .17, -.018, { r: [-.42, 0, 0] }); for (const [x, y, k] of [[-.08, .29, .6], [.0, .31, .1], [.085, .287, -.5]]) f.esf(.075, cab, x, y, .115, { n: 12, e: [1.15, .5, .7], r: [.5, 0, k] });
      if (t === 'coque') { f.esf(.09, cab, 0, .39, -.06, { n: 14 }); f.anel(.055, .016, roupa, 0, .335, -.05, { r: [Math.PI / 2 - .2, 0, 0] }); }
      if (t === 'solto') { f.esf(.19, cab, 0, .03, -.075, { e: [1.08, 1.25, .62] }); for (const s of [-1, 1]) f.esf(.07, cab, s * .17, .02, -.005, { e: [.7, 1.9, .8], n: 12 }); }
      if (t === 'chiquinha') for (const s of [-1, 1]) { f.esf(.03, roupa, s * .2, .2, -.05, { n: 10 }); f.esf(.075, cab, s * .255, .11, -.05, { e: [.8, 1.5, .8], n: 12 }); }
      if (t === 'cacheado') for (let i = 0; i < 30; i++) { const y = .98 - 1.15 * (i + .5) / 30, r = Math.sqrt(1 - y * y), k = i * 2.4; if (Math.sin(k) * r > .55 && y < .55) continue; f.esf(.068, i % 2 ? cab : cla(cab, .06), Math.cos(k) * r * .2, .18 + y * .2, Math.sin(k) * r * .2 - .02, { n: 9 }); }
      if (E) { f.cil(.118, .11, .075, C.bra, .03, .335, .03, { r: [.1, 0, -.13], q: .012 }); for (let i = 0; i < 7; i++) { const k = i / 7 * TAU; f.esf(.07, C.bra, .043 + Math.cos(k) * .075, .445, .035 + Math.sin(k) * .075, { n: 12 }); } f.esf(.09, C.bra, .046, .48, .035, { n: 14 }); f.esf(.02, C.mor, .02, .37, .148, { n: 8, m: 'b' }); }
      else if (a.chapeu) { f.cil(.2, .27, .015, a.chapeu, 0, .285, -.02); f.cil(.13, .16, .11, a.chapeu, 0, .295, -.02); f.anel(.155, .014, C.mor, 0, .315, -.02); } }));
    this.olhos = p(f => { for (const s of [-1, 1]) { f.esf(.027, '#2c1a18', s * .072, 0, 0, { n: 12, e: [.82, 1.25, .5], m: 'b' }); f.esf(.0085, '#ffffff', s * .072 + .009, .014, .013, { n: 6, m: 'l' }); } }, 0, .172, .172); h.add(this.olhos);
    const membro = (x, y, fn) => { const m = new T.Group(); m.position.set(x, y, 0); m.add(p(fn)); c.add(m); return m; };
    this.br = [-1, 1].map(s => membro(s * .1, .71, f => { f.esf(.052, roupa, s * .015, -.01, 0, { n: 10, e: [1, 1.1, 1] }); f.cil(.03, .027, .24, pele, s * .035, -.25, 0, { n: 10, r: [0, 0, s * .1] }); f.esf(.037, pele, s * .047, -.27, 0, { n: 10 }); }));
    this.pe = [-1, 1].map(s => membro(s * .07, .34, f => { f.cil(.036, .032, .26, E ? C.bra : pele, 0, -.28, 0, { n: 10 }); f.esf(.05, E ? C.mor : C.madE, 0, -.305, .02, { n: 10, e: [.9, .7, 1.4], m: 'b' }); }));
  }
  passo(dt) {
    const t = this.t += dt, a = this.anda, w = Math.sin(t * 11), k = this.gesto, [be, bd] = this.br, s = 1 - Math.exp(-dt * 10), alvo = (o, x, z) => { o.rotation.x = lerp(o.rotation.x, x, s); o.rotation.z = lerp(o.rotation.z, z, s); };
    this.pe[0].rotation.x = lerp(this.pe[0].rotation.x, w * .75 * a, s); this.pe[1].rotation.x = lerp(this.pe[1].rotation.x, -w * .75 * a, s); let y = a ? Math.abs(w) * .03 : Math.sin(t * 2) * .006, gy = 0, cx = 0, cz = 0;
    if (a) { alvo(be, -w * .6, -.12); alvo(bd, w * .6, .12); cz = Math.sin(t * 5.5) * .04; }
    else if (k === 'mexe') { alvo(be, -1.05 + Math.sin(t * 7) * .16, -.05); alvo(bd, -1.15 + Math.cos(t * 7) * .22, .1 + Math.sin(t * 7) * .22); cx = .2; }
    else if (k === 'festa') { alvo(be, -2.9 + Math.sin(t * 12) * .15, .35); alvo(bd, -2.9 - Math.sin(t * 12) * .15, -.35); y = Math.abs(Math.sin(t * 7)) * .12; }
    else if (k === 'acena') { alvo(be, 0, -.1); alvo(bd, -2.7, .3 + Math.sin(t * 9) * .35); cz = .08; }
    else if (k === 'segura') { alvo(be, -1.25, .12); alvo(bd, -1.25, -.12); }
    else if (k === 'olha') { alvo(be, -.1, -.12); alvo(bd, -2, -.55); cz = .12; gy = Math.sin(t * .9) * .35; }
    else { alvo(be, Math.sin(t * 2) * .04, -.14); alvo(bd, -Math.sin(t * 2) * .04, .14); gy = Math.sin(t * .5) * .3; }
    this.corpo.position.y = lerp(this.corpo.position.y, y, s); const h = this.cabeca.rotation; h.x = lerp(h.x, cx, s); h.y = lerp(h.y, gy, s); h.z = lerp(h.z, cz, s); this.olhos.scale.y = (t % 3.7) < .13 ? .12 : 1;
  }
  ir(cam, fim) { this.cam = cam; this.fim = fim; }
  mover(dt, v = 1.25) { const c = this.cam; if (!c?.length) { if (this.anda) { this.anda = 0; const f = this.fim; this.fim = null; f?.(); } else if (this.fim) { const f = this.fim; this.fim = null; f(); } return; } this.anda = 1; const q = this.g.position, [x, z] = c[0], dx = x - q.x, dz = z - q.z, d = Math.hypot(dx, dz), l = v * dt; if (d <= l) { q.x = x; q.z = z; c.shift(); } else { q.x += dx / d * l; q.z += dz / d * l; } if (d > .01) this.virar(Math.atan2(dx, dz), dt); }
  virar(a, dt) { const r = this.g.rotation; let d = (a - r.y) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; r.y += d * (1 - Math.exp(-dt * 10)); }
}
const R = n => Math.floor(Math.random() * n);
export const freguesNovo = () => { const v = Math.random(); return { pele: R(5), cabelo: v < .25 ? 3 : R(6), pent: R(5), roupa: R(6), chapeu: Math.random() < .3 ? um(['#dcb07c', '#93cbb8', '#c93047']) : null, esc: .85 + Math.random() * .3 }; };
