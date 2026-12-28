// procura números inválidos em todas as combinações de doce
const D = await import('../js/doces.js'), { PADRAO } = await import('../js/oficina.js').catch(() => ({ PADRAO: null })); let n = 0; const ruim = {};
const ve = (nm, e) => { n++; const g = D.geosDoce(e, false); for (const k in g) if (g[k].attributes.position.array.some(isNaN)) ruim[nm + ' ' + k] = 1; };
for (const forma in D.FORMAS) for (const estilo in D.EST_BOLO) for (const andares of [1, 2, 3]) ve(['bolo', forma, estilo, andares].join(' '), { t: 'bolo', sabor: 'baunilha', cob: 'chantilly', ponto: 1, forma, estilo, andares });
for (const estilo in D.EST_CUP) ve('cup ' + estilo, { t: 'cupcake', sabor: 'baunilha', cob: 'chantilly', forminha: 'rosa', ponto: 1, estilo });
for (const recheio in D.RECHEIOS) for (const tampa in D.TAMPAS) ve(['torta', recheio, tampa].join(' '), { t: 'torta', sabor: Object.keys(D.MASSAS)[0], recheio, tampa, ponto: 1 });
for (const tipo in D.TIPOS) for (const passa in D.PASSAR) ve(['doces', tipo, passa].join(' '), { t: 'doces', tipo, passa, forminha: 'cereja' });
console.log(n, 'combinações, com problema:', Object.keys(ruim));
const G = await import('../js/gente.js'); const rp = {}; for (let pent = 0; pent < 8; pent++) for (const chapeu of [null, '#dcb07c']) for (let cabelo = 0; cabelo < 6; cabelo++) { const o = new G.Pessoa({ pele: 0, cabelo, pent, roupa: 0, chapeu, esc: 1 }); o.g.traverse(m => { if (m.geometry && [...m.geometry.attributes.position.array].some(isNaN)) rp[`penteado ${pent} chapéu ${!!chapeu}`] = m.geometry.attributes.position.count; }); }
console.log('pessoas com problema:', rp);
const { F } = await import('../js/forma.js'); let rn = 0, rt = 0; for (const b in D.BICOS) for (let v = 0; v < 400; v++) { const m = 1 + Math.floor(Math.random() * 40), L = []; let x = 0, z = 0, a = 0; for (let i = 0; i < m; i++) { a += Math.random() - .5; x += Math.cos(a) * .008; z += Math.sin(a) * .008; L.push(+x.toFixed(4), .1, +z.toFixed(4), 0, 1, 0); } const f = new F(5); D.riscar(f, ['risco', '#ffffff', b, L]); rt++; for (const l of Object.values(f.g)) for (const g of l) if (g.attributes.position.array.some(isNaN)) rn++; } console.log(rt, 'riscos de bisnaga, com problema:', rn);
