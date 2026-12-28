# Up the Pyramid

A football card game for phones. Lay poker hands to score goals and take Nantwich Town from Northern Premier League West up to the Premier League.

**Play it:** https://schitmuncher.github.io/footballatro/

On Android, open that link in Chrome, then choose **Add to Home screen** (or **Install app**) from the menu. It works offline after the first visit.

## What's in it

- Eight divisions with the real 2026/27 clubs, full home and away fixtures, live tables, play-offs, promotion and relegation
- FA Cup from the preliminary round to the final
- 26 squad characters to sign, train, loan and link together
- Morale, dressing-room dilemmas, an academy and six ground upgrades
- 30 set-piece puzzles
- A daily challenge with the same cards for everyone

## How it's built

The whole game is `index.html`, with no build step. Near the top of the first script:

- `DIV` holds the divisions, clubs and rough shirt colours
- `SQ` holds the squad characters, `LINK` their groups
- `DIL` holds the dilemmas
- `MARK` sets how hard it is to score in each division
- `GR` holds the ground upgrades

Saves live in your own browser, so they don't move between devices.

## Unofficial

Not connected to any club, league or competition. Fixtures are drawn up by the game, shirt colours are approximate, and every player is made up.
