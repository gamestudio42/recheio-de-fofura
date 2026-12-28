// A cara dos menus: tudo é biscoito, glacê e confeito. Aqui nascem os desenhos que o estilo.css usa (ver docs/IDENTIDADE.md).
import { rng } from './util.js';
const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`, svg = (w, h, m) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${m}</svg>`;
export const CONF = ['#cf2f4b', '#8fd6bf', '#f7dc6f', '#b9a2e6', '#8cc9ea', '#f6a35c', '#fff8ea'];
// contorno pingado que emenda nas duas pontas
function pingos(w, topo, l, sem) { const R = rng(sem), n = Math.round(w / l), p = w / n; let d = `M0 0H${w}V${topo}`; for (let i = n - 1; i >= 0; i--) { const x = i * p, h = topo + (.25 + R() * .75) * l * .95, r = p * .29; d += `C${x + p * .96} ${topo + r} ${x + p * .5 + r} ${topo} ${x + p * .5 + r} ${h}A${r} ${r} 0 0 1 ${x + p * .5 - r} ${h}C${x + p * .5 - r} ${topo} ${x + p * .04} ${topo + r} ${x} ${topo}`; } return d + 'Z'; }
function graos(w, h, n, sem, fora = [], c = 2.1, t = 4.4) { const R = rng(sem), P = []; let m = ''; for (let i = 0; i < 400 && P.length < n; i++) { const x = 7 + R() * (w - 14), y = 6 + R() * (h - 12); if (P.some(q => Math.hypot(q[0] - x, q[1] - y) < 13)) continue; P.push([x, y]); const a = R() * 3.14, l = CONF.filter(k => !fora.includes(k)), dx = Math.cos(a) * t, dy = Math.sin(a) * t; m += `<path d="M${x - dx} ${y - dy}L${x + dx} ${y + dy}" stroke="${l[Math.floor(R() * l.length)]}" stroke-width="${c * 2}" stroke-linecap="round"/>`; } return m; }
export function glace() {
  const s = document.documentElement.style, gl = (cor, luz, sem) => svg(240, 34, `<path d="${pingos(240, 13, 20, sem)}" fill="${cor}"/><path d="M0 4H240" stroke="${luz}" stroke-width="3" opacity=".7"/>` + graos(240, 17, 11, sem + 4, cor === '#ee6f8d' ? [CONF[0]] : [], 1.5, 3));
  s.setProperty('--glace', uri(gl('#ee6f8d', '#ffa9bc', 5))); s.setProperty('--glacementa', uri(gl('#8fd6bf', '#c4efe0', 8)));
  s.setProperty('--graos', uri(svg(150, 60, graos(150, 60, 17, 3, [CONF[0]], 1.7, 3.4)))); s.setProperty('--graosc', uri(svg(180, 180, graos(180, 180, 20, 9, [CONF[6]], 2, 4))));
  s.setProperty('--calda', uri(svg(600, 150, `<path d="${pingos(600, 40, 66, 12)}" fill="#5a2c19"/>`)));
}
