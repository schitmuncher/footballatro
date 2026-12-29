# Up the Pyramid

A football card game for phones. Lay poker hands to score goals and take Nantwich Town from Northern Premier League West up to the Premier League.

**Play it:** https://schitmuncher.github.io/footballatro/

On Android, open that link in Chrome, then choose **Add to Home screen** (or **Install app**) from the menu. It works offline after the first visit.

## Controls

- **Drag** a card onto the pitch, between slots, or along your hand to sort it your way
- **Flick** a card up to lay it, or down to take it back. A tap works too
- Drop a card on a full slot to **swap** it
- **Slide** squad members along their row to change the order they act in
- **Swipe** sideways between the club tabs
- **Keyboard:** left and right move along the cards, Shift with them carries a card, up lays it, down takes it back

## What's in it

- Eight divisions with the real 2026/27 clubs, full home and away fixtures, live tables, play-offs, promotion and relegation
- Tactics before every attack, a choice of team talk at half-time, and saves you make yourself
- Eight styles of opponent, derbies, grudge matches and a small bet on every game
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
- `STYLE` holds how clubs play, `TALK` the half-time choices, `BET` the match bets
- `CLASS` sets how much better hands are worth

Saves live in your own browser, so they don't move between devices.

## Artwork

The pictures in `art/` were made with Gemini from prompts written for this game, then cut up to fit. `squad.webp` is a sheet of 27 portraits, nine across and three down, in the order listed in `SHEET`. `runner.webp` has four poses: two running, one shooting, one celebrating.

## Unofficial

Not connected to any club, league or competition. Fixtures are drawn up by the game, shirt colours are approximate, and every player is made up.
