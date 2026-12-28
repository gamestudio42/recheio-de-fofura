import { geosDoce, TOPP, geoTopp, COBERTURAS, EST_BOLO, EST_CUP, TAMPAS, RECHEIOS, FORMAS, TIPOS, PASSAR, nome, valor } from '../js/doces.js';
const n = e => { const g = geosDoce(e); let t = 0; for (const k in g) { t += g[k].index.count / 3; if (isNaN(g[k].boundingSphere.radius)) { console.log('NaN', JSON.stringify(e)); process.exitCode = 1; } } return t; }; let max = 0;
for (const estilo in EST_BOLO) for (const forma in FORMAS) max = Math.max(max, n({ t: 'bolo', sabor: 'cenoura', forma, andares: 3, cob: 'brigadeiro', estilo, ponto: 1 })); console.log('bolo', max);
for (const estilo in EST_CUP) console.log('cup', estilo, n({ t: 'cupcake', sabor: 'coco', forminha: 'rosa', cob: 'morango', estilo }));
for (const tampa in TAMPAS) console.log('torta', tampa, n({ t: 'torta', sabor: 'canela', recheio: 'morango', tampa }));
for (const tipo in TIPOS) console.log(tipo, n({ t: 'doces', tipo, passa: 'granulado', forminha: 'rosa' }));
for (const k in TOPP) { const g = geoTopp(k, TOPP[k][2]?.[0]); let t = 0; for (const q in g) t += g[q].index.count / 3; if (t > 900) console.log(k, t); }
