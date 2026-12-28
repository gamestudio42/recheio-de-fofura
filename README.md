<p align="center"><img src="identidade/icone-512.png" alt="" width="120"></p>

<h1 align="center">Recheio de Fofura</h1>

<p align="center"><strong>A confeitaria da Eliz. Bake, fill and decorate sweets in a dollhouse kitchen that you furnish piece by piece.</strong></p>

<p align="center">
  <a href="https://gamestudio42.github.io/recheio-de-fofura/"><img src="https://img.shields.io/badge/Play-c42c48?style=for-the-badge&labelColor=4a2418&color=c42c48" alt="Play Recheio de Fofura"></a>
  <a href="https://github.com/gamestudio42/recheio-de-fofura/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/gamestudio42/recheio-de-fofura/ci.yml?branch=main&style=for-the-badge&labelColor=4a2418&label=CI" alt="CI status"></a>
  <a href="https://github.com/gamestudio42"><img src="https://img.shields.io/badge/Game_Studio_42-4a2418?style=for-the-badge&labelColor=4a2418&color=1f4f9c" alt="Game Studio 42"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-AGPL--3.0--or--later-8fc9b2?style=for-the-badge&labelColor=4a2418" alt="License: AGPL-3.0-or-later"></a>
</p>

<p align="center">
  Eliz has a small confectionery, open on two sides like a dollhouse. Make cakes, cupcakes, tarts and Brazilian
  party sweets on the marble counter, put them in the display case, and fill the kitchen with little things.
  Low-poly 3D. In Portuguese. Play in the browser, or download one file and play offline.
</p>

<p align="center">
  <a href="https://gamestudio42.github.io/recheio-de-fofura/"><img src="docs/screenshots/cover.jpg" alt="The title in iced biscuit letters over a valley of sweets, with a giant doughnut, a chocolate river and Eliz riding a piping bag" width="800"></a>
</p>

> **Alpha 0.2.0.** Now with an opening and its own look. Prices and balance are still being tested, and things may change or break.

## Manual

- **[Como se joga](LEIA-ME.md)** (Portuguese): the recipes, the piping bag, the parties, the dishes and decorating.

## See the work

<table>
<tr>
<td align="center" width="50%" valign="top">
<img src="docs/screenshots/kitchen.jpg" alt="The kitchen full of furniture, plants, pans and sweets" width="460"><br>
193 pieces to place, turn and stack.
</td>
<td align="center" width="50%" valign="top">
<img src="docs/screenshots/night.jpg" alt="The same kitchen at night, with the lamps on" width="460"><br>
Morning, afternoon or night, as you like.
</td>
</tr>
<tr>
<td align="center" width="50%" valign="top">
<img src="docs/screenshots/layers.jpg" alt="A three-tier cake with chocolate, vanilla and strawberry layers, and the flavours below" width="460"><br>
Up to five tiers, and a flavour for each layer.
</td>
<td align="center" width="50%" valign="top">
<img src="docs/screenshots/piping.jpg" alt="A pink two-tier cake with icing piped around it" width="460"><br>
Draw on the cake with the piping bag.
</td>
</tr>
<tr>
<td align="center" width="50%" valign="top">
<img src="docs/screenshots/wedding.jpg" alt="A wedding cake with a bride and groom on top" width="460"><br>
Toppers for weddings, birthdays, Christmas, Easter and more.
</td>
<td align="center" width="50%" valign="top">
<img src="docs/screenshots/book.jpg" alt="The recipe book open on a vanilla cake, with ingredients and steps" width="460"><br>
A recipe book that also keeps your creations.
</td>
</tr>
</table>

## Play

Open **[gamestudio42.github.io/recheio-de-fofura](https://gamestudio42.github.io/recheio-de-fofura/)**, or download
[jogar.html](jogar.html) and double-click it: the whole game is in that file and works offline. The game is saved by
itself, in that browser.

| Action | How |
| --- | --- |
| Turn the kitchen | Drag |
| Zoom | Mouse wheel |
| Walk around | Drag with the right button |
| Turn the piece in the hand | `R`, or the mouse wheel |
| Several of the same | Hold `Shift` and click |
| Undo | `Ctrl Z` |

On a touch screen, one finger turns and two fingers zoom.

## Report a problem

This is an alpha, so reports help a lot. [Open an issue here](https://github.com/gamestudio42/recheio-de-fofura/issues/new/choose),
in Portuguese or English. An issue needs a free GitHub account and is public: leave out personal details.

## Develop

Requires Node.js 22+.

```sh
npm install
npm run montar   # writes jogar.html
npm run site     # also writes _site, the version for the public link
```

`jogar.html` is generated from `index.html`, `estilo.css`, `js/` and three.js: edit the source, never the file.
[LEIA-ME.md](LEIA-ME.md) (Portuguese) says what each file does and how to run the tests. Every push to `main` rebuilds
the game for GitHub Pages, and CI checks that `jogar.html` matches the source. The version notes are in
[CHANGELOG.md](CHANGELOG.md).

## Licence

The code is `AGPL-3.0-or-later` ([LICENSE](LICENSE)). See [LICENSING.md](LICENSING.md) for the exceptions and
[THIRD-PARTY.md](THIRD-PARTY.md) for the lens from Paiol, three.js and the fonts.

