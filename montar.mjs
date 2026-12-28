// Junta tudo em um único jogar.html, que abre com dois cliques e sem internet.
import { build } from 'esbuild'; import fs from 'fs';
const r = await build({ entryPoints: ['js/main.js'], bundle: true, minify: !process.argv.includes('claro'), format: 'iife', charset: 'utf8', write: false, target: 'es2022' }), js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const fonte = (pac, nome, pesos) => pesos.map(p => `@font-face{font-family:"${nome}";font-weight:${p};src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/${pac}/files/${pac}-latin-${p}-normal.woff2`).toString('base64')}) format("woff2")}`).join('\n');
const css = fonte('bagel-fat-one', 'Bagel Fat One', [400]) + fonte('figtree', 'Figtree', [500, 700, 800]) + fs.readFileSync('estilo.css', 'utf8');
fs.writeFileSync('jogar.html', fs.readFileSync('index.html', 'utf8').replace('/*ESTILO*/', () => css).replace('<!--ICONE-->', 'data:image/png;base64,' + fs.readFileSync('identidade/icone-64.png').toString('base64')).replace('<!--JOGO-->', () => `<script>${js}</script>`)); 
// --site: a versão do link público, com as licenças junto
if (process.argv.includes('--site')) { fs.rmSync('_site', { recursive: true, force: true }); fs.mkdirSync('_site'); fs.copyFileSync('jogar.html', '_site/index.html'); for (const f of ['LICENSE', 'LICENSING.md', 'THIRD-PARTY.md']) fs.copyFileSync(f, '_site/' + f); }
console.log('jogar.html pronto,', (fs.statSync('jogar.html').size / 1e6).toFixed(1), 'MB');
