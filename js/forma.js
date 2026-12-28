// Massinha de modelar: junta peças simples em uma malha só por material, com a cor em cada vértice.
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { TAU, rng } from './util.js';

const RUIDO = `varying vec2 vG; float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float rd(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }`;
const com = (m, frag) => { m.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vG;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG = uv;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + RUIDO).replace('#include <color_fragment>', '#include <color_fragment>\n' + frag); }; m.customProgramCacheKey = () => frag; return m; };
const P = o => new T.MeshStandardMaterial({ vertexColors: true, ...o });
export const MAT = {
  f: P({ roughness: .82 }),
  b: P({ roughness: .24 }),
  m: P({ roughness: .32, metalness: .42 }),
  w: com(P({ roughness: .68 }), 'float g = rd(vec2(vG.x*2.2, vG.y*46.))*.6 + rd(vec2(vG.x*5., vG.y*120.))*.4; diffuseColor.rgb *= .78 + .32*g;'),
  p: com(P({ roughness: .2 }), 'vec2 q = vG*3.; q += vec2(rd(q*1.7), rd(q*1.7+9.))*1.6; float a = abs(rd(q)-.5), b = abs(rd(q*2.3+4.)-.5); diffuseColor.rgb *= 1. - .3*smoothstep(.05,0.,a) - .12*smoothstep(.05,0.,b) - .06*rd(q*.6);'),
  v: P({ roughness: .1, transparent: true, opacity: .13, depthWrite: false, side: T.DoubleSide }),
  l: new T.MeshBasicMaterial({ vertexColors: true }),
  d: new T.MeshBasicMaterial({ vertexColors: true }), // céu visto pela janela, escurece à noite
};
const cor = new T.Color(), v3 = new T.Vector3();

// Tampa e lados de um contorno qualquer: perfil é uma lista de [escala, altura, giro, cor]
export function loft(pts, perfil, fecha = true) {
  const n = pts.length, pos = [], idx = [], cores = perfil.some(p => p[3]) ? [] : null; let ult = null;
  for (const [s, y, g = 0, c] of perfil) { const a = Math.cos(g), b = Math.sin(g); if (c) ult = new T.Color(c); for (const [x, z] of pts) { pos.push((x * a - z * b) * s, y, (x * b + z * a) * s); cores?.push(ult.r, ult.g, ult.b); } }
  for (let j = 0; j < perfil.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; idx.push(a, a + n, b, b, a + n, b + n); }
  if (fecha) { const k = pos.length / 3, u = (perfil.length - 1) * n; pos.push(0, perfil.at(-1)[1], 0); cores?.push(ult.r, ult.g, ult.b); for (let i = 0; i < n; i++) idx.push(u + i, k, u + (i + 1) % n); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); if (cores) g.setAttribute('color', new T.Float32BufferAttribute(cores, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
export const contorno = (n, f) => Array.from({ length: n }, (_, i) => { const a = i / n * TAU, r = f(a); return [Math.cos(a) * r, Math.sin(a) * r]; });
export const redondo = (n = 40) => contorno(n, () => 1);
export const babado = (dentes, prof, n = dentes * 4) => contorno(n, a => 1 + prof * Math.cos(a * dentes));
export function coracao(n = 72) { return Array.from({ length: n }, (_, i) => { const t = i / n * TAU; return [Math.sin(t) ** 3 * 1.02, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16 - .1]; }); }
export const quadrado = (n = 64) => contorno(n, a => .92 / Math.pow(Math.abs(Math.cos(a)) ** 7 + Math.abs(Math.sin(a)) ** 7, 1 / 7));

export class F {
  constructor(s = 7) { this.g = {}; this.M = new T.Matrix4(); this.R = rng(s); }
  add(g, c, x = 0, y = 0, z = 0, o = {}) {
    const m = o.m || 'f'; g = g.index ? g : (g.setIndex([...Array(g.attributes.position.count).keys()]), g);
    const n = g.attributes.position.count, p = g.attributes.position; g.computeBoundingBox(); const b = g.boundingBox, t = b.getSize(v3), ay = b.min.y, hy = t.y || 1, L = t.x >= t.y && t.x >= t.z ? 0 : t.y >= t.z ? 1 : 2, s = this.R() * 9, uv = new Float32Array(n * 2), q = [0, 0, 0];
    const tem = g.attributes.color, C = tem ? tem.array : new Float32Array(n * 3); if (!tem) cor.set(c); const som = m === 'l' || m === 'd' || m === 'v' || m === 'p' ? 0 : o.som ?? .12;
    for (let i = 0; i < n; i++) { q[0] = p.getX(i); q[1] = p.getY(i); q[2] = p.getZ(i); uv[i * 2] = q[L] + s; uv[i * 2 + 1] = q[(L + 1) % 3] + q[(L + 2) % 3] + s; const k = 1 - som * (1 - (q[1] - ay) / hy); if (tem) { C[i * 3] *= k; C[i * 3 + 1] *= k; C[i * 3 + 2] *= k; } else { C[i * 3] = cor.r * k; C[i * 3 + 1] = cor.g * k; C[i * 3 + 2] = cor.b * k; } }
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal'].includes(k)) g.deleteAttribute(k); g.setAttribute('uv', new T.BufferAttribute(uv, 2)); g.setAttribute('color', new T.BufferAttribute(C, 3)); g.morphAttributes = {};
    const e = o.e ?? 1, M = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(...(o.r || [0, 0, 0]))), Array.isArray(e) ? new T.Vector3(...e) : new T.Vector3(e, e, e)); g.applyMatrix4(M.premultiply(this.M)); (this.g[m] ||= []).push(g); return this;
  }
  // caixa, cilindro e torno: y é a base. esfera e anel: y é o centro.
  cx(w, h, d, c, x, y = 0, z, o = {}) { const g = o.q === 0 ? new T.BoxGeometry(w, h, d) : new RoundedBoxGeometry(w, h, d, o.seg ?? 1, o.q ?? Math.min(.018, w / 3, h / 3, d / 3)); g.translate(0, h / 2, 0); return this.add(g, c, x, y, z, o); }
  cil(a, b, h, c, x, y = 0, z, o = {}) { const q = Math.min(o.q ?? .01, h / 3, Math.max(a, b) / 3), p = [[0, 0], [Math.max(b - q, 0), 0], [b, q], [a, h - q], [Math.max(a - q, 0), h], [0, h]]; return this.torno(p, c, x, y, z, o); }
  torno(p, c, x, y, z, o = {}) { return this.add(new T.LatheGeometry(p.map(q => new T.Vector2(Math.max(q[0], 0), q[1])), o.n ?? 20, o.f0 ?? 0, o.f1 ?? TAU), c, x, y, z, o); }
  esf(r, c, x, y, z, o = {}) { return this.add(new T.SphereGeometry(r, o.n ?? 16, Math.ceil((o.n ?? 16) * .65)), c, x, y, z, o); }
  pedra(r, c, x, y, z, o = {}) { return this.add(new T.IcosahedronGeometry(r, o.d ?? 0), c, x, y, z, o); }
  anel(R, r, c, x, y, z, o = {}) { return this.add(new T.TorusGeometry(R, r, o.k ?? 8, o.n ?? 24, o.arco ?? TAU), c, x, y, z, { ...o, r: o.r || [Math.PI / 2, 0, 0] }); }
  tubo(pts, r, c, o = {}) { return this.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p)), !!o.fecha), o.n ?? pts.length * 5, r, o.k ?? 6, !!o.fecha), c, 0, 0, 0, o); }
  chifre(pts, r, fino, c, o = {}) { // tubo que afina: fino(t) devolve a grossura de 0 a 1
    const cv = new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), n = o.n ?? 16, k = o.k ?? 8, g = new T.TubeGeometry(cv, n, r, k, false), p = g.attributes.position, q = new T.Vector3();
    for (let i = 0; i <= n; i++) { cv.getPointAt(i / n, q); const e = fino(i / n); for (let j = 0; j <= k; j++) { const m = i * (k + 1) + j; p.setXYZ(m, q.x + (p.getX(m) - q.x) * e, q.y + (p.getY(m) - q.y) * e, q.z + (p.getZ(m) - q.z) * e); } } return this.add(g, c, 0, 0, 0, o);
  }
  loft(pts, perf, c, x, y, z, o = {}) { return this.add(loft(pts, perf, o.fecha ?? true), c, x, y, z, o); }
  placa(pts, h, c, x, y, z, o = {}) { const s = new T.Shape(pts.map(p => new T.Vector2(p[0], p[1]))), g = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: o.q !== 0, bevelSize: o.q ?? .008, bevelThickness: o.q ?? .008, bevelSegments: 1, curveSegments: 8 }); return this.add(g, c, x, y, z, o); }
  folha(l, w, c, x, y, z, o = {}) { // folha em calha, nasce na origem e aponta para +z
    const n = 5, pos = [], idx = [], dob = o.dob ?? .5; for (let i = 0; i <= n; i++) { const t = i / n, larg = w * Math.sin(Math.PI * Math.pow(t, .75)) * .5, yy = l * (t * .5 - dob * t * t); pos.push(-larg, yy + larg * .35, t * l, 0, yy, t * l, larg, yy + larg * .35, t * l); } for (let i = 0; i < n; i++) { const a = i * 3; idx.push(a, a + 3, a + 1, a + 1, a + 3, a + 4, a + 1, a + 4, a + 2, a + 2, a + 4, a + 5); }
    const g = new T.BufferGeometry(), k = pos.length / 3; g.setAttribute('position', new T.Float32BufferAttribute([...pos, ...pos], 3)); g.setIndex([...idx, ...idx.map(i => i + k).reverse()]); g.computeVertexNormals(); return this.add(g, c, x, y, z, { som: .25, ...o });
  }
  em(x, y, z, r, e, fn) { const g = this.M.clone(), rr = Array.isArray(r) ? r : [0, r || 0, 0]; this.M.multiply(new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(...rr)), Array.isArray(e) ? new T.Vector3(...e) : new T.Vector3(e, e, e))); fn(this); this.M = g; return this; }
  roda(n, R, fn, y = 0, fase = 0) { for (let i = 0; i < n; i++) { const a = i / n * TAU + fase; fn(Math.cos(a) * R, y, Math.sin(a) * R, a, i); } return this; }
  fim() { const s = {}; for (const [k, l] of Object.entries(this.g)) { s[k] = mergeGeometries(l); s[k].computeBoundingSphere(); s[k].computeBoundingBox(); } return s; }
}
export function malha(geos) { const G = new T.Group(); for (const [k, g] of Object.entries(geos)) { const m = new T.Mesh(g, MAT[k]); m.castShadow = k !== 'v' && k !== 'l' && k !== 'd'; m.receiveShadow = k !== 'l' && k !== 'd'; if (k === 'v') { m.renderOrder = 2; m.raycast = () => { }; } G.add(m); } return G; }
export const fazer = (fn, ...a) => { const f = new F(); fn(f, ...a); return malha(f.fim()); };
