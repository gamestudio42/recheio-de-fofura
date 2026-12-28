// Lente de maquete adaptada do Paiol (render/miniature.ts, Game Studio 42, AGPL-3.0). A luz é daqui.
import * as T from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MAT } from './forma.js';
import { lerp } from './util.js';
export const HORAS = {
  manha: { sol: '#ffe9cb', f: 2.9, ceu: '#dfe6fb', chao: '#c99a80', enche: .85, env: .26, fundo: '#d9a893', dir: [.62, .8, .75], noite: 0 },
  tarde: { sol: '#ffb06a', f: 3.3, ceu: '#e4c9dc', chao: '#c98f70', enche: .8, env: .2, fundo: '#b9705c', dir: [.95, .5, .45], noite: .35 },
  noite: { sol: '#90a8ea', f: .75, ceu: '#6f7fc0', chao: '#4a3a58', enche: .7, env: .1, fundo: '#2b2a48', dir: [.5, .9, .6], noite: 1 } };
export class Luz {
  constructor(cena, r, n = 4) {
    this.cena = cena; const s = this.sol = new T.DirectionalLight('#fff', 3), h = this.ench = new T.HemisphereLight('#fff', '#888', 1); s.castShadow = true; s.shadow.bias = -.0004; s.shadow.normalBias = .02; s.shadow.radius = 3; cena.add(s, s.target, h);
    const p = new T.PMREMGenerator(r); this.amb = cena.environment = p.fromScene(new RoomEnvironment(), .04).texture; cena.background = new T.Color(); cena.fog = new T.Fog('#fff', 26, 60);
    this.pts = Array.from({ length: n }, () => { const l = new T.PointLight('#ffc27a', 0, 5.5, 1.6); cena.add(l); return l; }); this.fontes = []; this.a = { ...HORAS.manha }; this.hora('manha', 1);
  }
  // o reflexo do ambiente é o que mais pesa em placa simples; sem ele, a luz do céu compensa
  reflexo(v) { this.semR = !v; this.cena.environment = v ? this.amb : null; this.por(); }
  sombra(px) { this.sol.shadow.mapSize.set(px, px); this.sol.shadow.map?.dispose(); this.sol.shadow.map = null; }
  area(w, d) { const c = this.sol.shadow.camera, R = Math.max(w, d) * .5 + 2.4; c.left = c.bottom = -R; c.right = c.top = R; c.near = 1; c.far = 40; c.updateProjectionMatrix(); this.cen = new T.Vector3(w / 2, 0, d / 2); this.por(); }
  hora(k, t = 0) { this.k = k; this.de = this.v || { ...HORAS[k] }; this.para = HORAS[k]; this.t = t; this.passo(0); }
  passo(dt) { if (this.t >= 1 && this.v) return false; this.t = Math.min(1, this.t + dt / 1.4); const a = this.de, b = this.para, t = this.t, v = this.v = {}; for (const k in b) v[k] = typeof b[k] === 'number' ? lerp(a[k], b[k], t) : Array.isArray(b[k]) ? b[k].map((x, i) => lerp(a[k][i], x, t)) : new T.Color(a[k]).lerp(new T.Color(b[k]), t); this.por(); return true; }
  por() { const v = this.v, c = this.cen || new T.Vector3(); if (!v) return; this.sol.color.set(v.sol); this.sol.intensity = v.f; this.ench.color.set(v.ceu); this.ench.groundColor.set(v.chao); this.ench.intensity = v.enche * (this.semR ? 1.35 : 1); this.cena.environmentIntensity = v.env; this.cena.background.set(v.fundo); this.cena.fog.color.set(v.fundo); this.sol.target.position.copy(c); this.sol.position.copy(c).add(new T.Vector3(...v.dir).normalize().multiplyScalar(16)); this.sol.target.updateMatrixWorld(); MAT.d.color.set('#ffffff').lerp(new T.Color('#2f3f86'), v.noite); if (v.noite > .2 && v.noite < .6) MAT.d.color.set('#ffb88f'); for (const l of this.pts) l.visible = v.noite > .01; MAT.l.color.setScalar(lerp(.92, 1.5, v.noite)); this.acender(); }
  // acende as fontes mais fortes, no máximo quantas luzes houver
  acender(f = this.fontes) { this.fontes = f; const n = this.v.noite, o = [...f].sort((a, b) => b.f - a.f), e = []; for (const x of o) { if (e.length >= this.pts.length) break; if (e.every(y => y.p.distanceTo(x.p) > 1)) e.push(x); } this.pts.forEach((l, i) => { const x = e[i]; l.intensity = x ? x.f * lerp(.0, 7, n) : 0; if (x) { l.position.copy(x.p); l.color.set(x.cor || '#ffc27a'); } }); }
}
const V = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const BORRA = `uniform sampler2D uI; uniform vec2 uP; varying vec2 vUv; void main(){ vec3 c = texture2D(uI,vUv).rgb*.227027; c += (texture2D(uI,vUv+uP*1.384615).rgb+texture2D(uI,vUv-uP*1.384615).rgb)*.316216; c += (texture2D(uI,vUv+uP*3.230769).rgb+texture2D(uI,vUv-uP*3.230769).rgb)*.07027; gl_FragColor = vec4(c,1.); }`;
const LENTE = `uniform sampler2D uN,uS,uM; uniform float uF,uNoite; varying vec2 vUv; void main(){ vec3 c = texture2D(uN,vUv).rgb, s = texture2D(uS,vUv).rgb, m = texture2D(uM,vUv).rgb; float b = uF*smoothstep(.2,.56,abs(vUv.y-.5)); c = b<.5 ? mix(c,s,b*2.) : mix(s,m,b*2.-1.); c += max(m-mix(.95,.55,uNoite),0.)*mix(.18,.55,uNoite); vec2 d = vUv-.5; c *= 1.-dot(d,d)*.42; gl_FragColor = vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`;
export class Lente {
  constructor(r, amostras) { this.r = r; this.forca = .8; const t = (s, d) => new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: s, depthBuffer: d }); this.n = t(amostras, true); this.a = [t(0, false), t(0, false)]; this.b = [t(0, false), t(0, false)]; const q = (f, u) => new FullScreenQuad(new T.ShaderMaterial({ vertexShader: V, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false })); this.uB = { uI: { value: null }, uP: { value: new T.Vector2() } }; this.uL = { uN: { value: this.n.texture }, uS: { value: this.a[0].texture }, uM: { value: this.b[0].texture }, uF: { value: 0 }, uNoite: { value: 0 } }; this.qB = q(BORRA, this.uB); this.qL = q(LENTE, this.uL); }
  tamanho(w, h) { this.n.setSize(w, h); for (const t of this.a) t.setSize(w >> 1, h >> 1); for (const t of this.b) t.setSize(w >> 2, h >> 2); }
  borrar(de, [a, b], e) { this.uB.uI.value = de.texture; this.uB.uP.value.set(e / a.width, 0); this.r.setRenderTarget(b); this.qB.render(this.r); this.uB.uI.value = b.texture; this.uB.uP.value.set(0, e / a.height); this.r.setRenderTarget(a); this.qB.render(this.r); }
  desenhar(cena, cam) { const r = this.r, e = Math.max(.6, this.n.height / 1080); r.setRenderTarget(this.n); r.render(cena, cam); this.borrar(this.n, this.a, .9 * e); this.borrar(this.a[0], this.b, 1.35 * e); this.uL.uF.value = this.forca; r.setRenderTarget(null); this.qL.render(r); }
}
