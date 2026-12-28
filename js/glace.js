// A cara dos menus: tudo é biscoito, glacê e confeito. Aqui nascem os desenhos que o estilo.css usa (ver docs/IDENTIDADE.md).
import { rng } from './util.js';
const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`, svg = (w, h, m) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${m}</svg>`;
export const CONF = ['#cf2f4b', '#8fd6bf', '#f7dc6f', '#b9a2e6', '#8cc9ea', '#f6a35c', '#fff8ea'];
// Glacê escorrendo: línguas de larguras e comprimentos diferentes, com curva larga entre elas, sombra, beirada e brilho.
// Emenda nas duas pontas. k aumenta tudo junto; cada língua é [centro, meia largura, comprimento].
function escorrido(w, h, { topo, k = 1, sem, cor, som, luz, alto }) {
  const R = rng(sem), G = []; let x = 0; while (x < w - 16 * k) { const r = (3.6 + R() ** 1.6 * 4.6) * k, v = (5 + R() * 13) * k; G.push([x + v / 2 + r, r, 0, v]); x += v + 2 * r; } const e = w / x; let ant = .5;
  for (const g of G) { g[0] *= e; g[3] *= e; let l = R(); if (Math.abs(l - ant) < .3) l = (l + .5) % 1; ant = l; g[2] = Math.max(g[1] * 1.5, (.16 + l * .84) * (h - topo - 3 * k)); }
  let d = `M-9 -9H${w + 9}V${topo}H${w}`; for (let i = G.length - 1; i >= 0; i--) { const [c, r, l] = G[i], dir = i === G.length - 1 ? w : (c + r + G[i + 1][0] - G[i + 1][1]) / 2, esq = i ? (c - r + G[i - 1][0] + G[i - 1][1]) / 2 : 0, y = topo + l - r, m = topo + Math.min(l * .5, (dir - c - r) * 1.1), n = topo + Math.min(l * .5, (c - r - esq) * 1.1); d += `C${(dir + c + r) / 2} ${topo} ${c + r * .9} ${topo + (m - topo) * .35} ${c + r * .9} ${m}C${c + r * .9} ${(m + y) / 2} ${c + r * 1.06} ${y - r * .5} ${c + r * 1.06} ${y}A${r * 1.06} ${r} 0 0 1 ${c - r * 1.06} ${y}C${c - r * 1.06} ${y - r * .5} ${c - r * .9} ${(n + y) / 2} ${c - r * .9} ${n}C${c - r * .9} ${topo + (n - topo) * .35} ${(esq + c - r) / 2} ${topo} ${esq} ${topo}`; } d += 'H-9Z';
  const br = G.map(([c, r, l]) => { const y = topo + l - r, a = Math.max(topo * .75, y - Math.max(r * 1.2, l * .45)); return `<path d="M${c - r * .42} ${a}V${y - r * .1}" stroke="${luz}" stroke-width="${r * .34}" stroke-linecap="round" opacity=".8"/><circle cx="${c - r * .3}" cy="${y + r * .42}" r="${r * .17}" fill="${luz}" opacity=".8"/>`; }).join('');
  return `<defs><clipPath id="c"><path d="${d}"/></clipPath></defs><path d="${d}" fill="#7a3a1c" opacity=".2" transform="translate(0 ${2.2 * k})"/><path d="${d}" fill="${som}"/><g clip-path="url(#c)"><path d="${d}" fill="${cor}" transform="translate(0 ${-1.8 * k})"/>${alto ? `<path d="M0 ${1.4 * k}H${w}" stroke="${luz}" stroke-width="${2.6 * k}" opacity=".75"/>` : ''}</g>${br}`;
}
function graos(w, h, n, sem, fora = [], c = 2.1, t = 4.4) { const R = rng(sem), P = []; let m = ''; for (let i = 0; i < 400 && P.length < n; i++) { const x = 7 + R() * (w - 14), y = 6 + R() * (h - 12); if (P.some(q => Math.hypot(q[0] - x, q[1] - y) < 13)) continue; P.push([x, y]); const a = R() * 3.14, l = CONF.filter(k => !fora.includes(k)), dx = Math.cos(a) * t, dy = Math.sin(a) * t; m += `<path d="M${x - dx} ${y - dy}L${x + dx} ${y + dy}" stroke="${l[Math.floor(R() * l.length)]}" stroke-width="${c * 2}" stroke-linecap="round"/>`; } return m; }
export function glace() {
  const s = document.documentElement.style, gl = (cor, som, luz, sem, fora) => svg(520, 38, escorrido(520, 38, { topo: 12, sem, cor, som, luz, alto: 1 }) + graos(520, 17, 15, sem + 4, fora, 1.5, 2.8));
  s.setProperty('--glace', uri(gl('#f07d99', '#d9587a', '#ffd3dd', 5, [CONF[0]]))); s.setProperty('--glacementa', uri(gl('#93dac4', '#62b499', '#def7ee', 8, [CONF[1]])));
  s.setProperty('--graos', uri(svg(150, 60, graos(150, 60, 17, 3, [CONF[0]], 1.7, 3.4)))); s.setProperty('--graosc', uri(svg(180, 180, graos(180, 180, 20, 9, [CONF[6]], 2, 4))));
  s.setProperty('--calda', uri(svg(900, 170, escorrido(900, 170, { topo: 36, k: 4.2, sem: 12, cor: '#5a2c19', som: '#3d1b0e', luz: '#a4694a' }))));
}
