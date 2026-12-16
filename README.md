# Drawback Bughouse

[Drawback Chess](https://www.drawbackchess.com), but for bughouse. Four players each get a secret drawback at a difficulty they pick: Very Easy, Easy, Medium, Hard or Very Hard. You play on real boards (or any bughouse site) and this deals the cards.

**[Play it here](https://ajthakkar.github.io/drawback-bughouse/)**, or download the repo and open `index.html`.

## The cards

| Level | Kept | Moved here | New | Total |
|---|---|---|---|---|
| Very Easy | 25 | 0 | 17 | 42 |
| Easy | 28 | 6 | 17 | 51 |
| Medium | 13 | 18 | 16 | 47 |
| Hard | 8 | 21 | 17 | 46 |
| Very Hard | 14 | 13 | 15 | 42 |
| **Total** | **88** | **58** | **82** | **228** |

- [lists/original.md](lists/original.md): all 195 original drawbacks by difficulty, with a verdict on each
- [lists/bughouse.md](lists/bughouse.md): the 228 bughouse cards by difficulty

An original is **kept** if it's about as hard in bughouse as in normal chess, **moved** if drops make it clearly easier or harder, and **cut** (49 of them) if an opponent can trigger it with one drop, or nobody could track it at bughouse speed.

## Where the originals come from

The official glossary only shows you drawbacks you've already played. 181 of the names and scores come from a copy of it saved on November 4, 2026, in [neaorin/drawback-chess](https://github.com/neaorin/drawback-chess) (MIT license). The other 14 come from the official site's game generator and [a player's list on Chess.com](https://www.chess.com/forum/view/general/all-drawbacks). Those have no score, so their original level is a guess. There may be a few more that nobody has listed.

The rules are reworded. The five levels split the 0-100 score evenly, which may not be exactly where the official site draws the lines.

The bughouse levels are judgment calls. They haven't been playtested.

## Changing cards

Edit `original.js` or `new.js`, then run `node make-lists.mjs` to rebuild the lists. The app reads the two files directly.
