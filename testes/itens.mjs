import { ITENS, geos } from '../js/itens.js'; let tot = 0;
for (const id in ITENS) { try { const g = geos(id); let n = 0; for (const k in g) { n += g[k].index.count / 3; if (isNaN(g[k].boundingSphere.radius)) console.log('NaN', id, k); } tot += n; if (n > 9000) console.log(id, 'pesado', n); } catch (e) { process.exitCode = 1; console.log(id, e.message.slice(0, 200), e.stack.split('\n')[1]); } }
console.log(Object.keys(ITENS).length, 'peças,', Math.round(tot / Object.keys(ITENS).length), 'triângulos em média');
