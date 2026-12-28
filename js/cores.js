import * as T from 'three';
export const TINTAS = { rosa: '#f2a7b5', menta: '#93cbb8', manteiga: '#f3cf73', creme: '#fbeed6', cereja: '#c93047', azul: '#6fa9d0', lilas: '#ac90cf', chocolate: '#6a3d28', laranja: '#ec8a4b', pistache: '#a9bf72', petroleo: '#2f6673', grafite: '#4c474d' };
export const NOMES = { rosa: 'Rosa', menta: 'Menta', manteiga: 'Manteiga', creme: 'Creme', cereja: 'Cereja', azul: 'Azul', lilas: 'Lilás', chocolate: 'Chocolate', laranja: 'Laranja', pistache: 'Pistache', petroleo: 'Petróleo', grafite: 'Grafite' };
export const LISTA = Object.keys(TINTAS);
const m = (a, b, k) => '#' + new T.Color(a).convertLinearToSRGB().lerp(new T.Color(b).convertLinearToSRGB(), k).convertSRGBToLinear().getHexString();
export const esc = (c, k = .25) => m(c, '#3a1d1a', k);
export const cla = (c, k = .4) => m(c, '#fffaf0', k);
export const mix = m;
export const C = { mad: '#b57a48', madE: '#7d4a2b', madC: '#dcb07c', cre: '#fbeed6', bra: '#fffaf1', cob: '#d0804f', our: '#e2b04a', ino: '#c9cdd2', pre: '#3b3236', ver: '#5f9a4e', verE: '#3c7040', verC: '#93bf5e', bar: '#c0643f', cho: '#5b3222', chC: '#8a5232', mas: '#e3ac63', mor: '#dc2f3d', vid: '#dff1f2', pal: '#d9b071', pap: '#f3e4c6', luz: '#ffe2a0', osso: '#f3e9da' };
