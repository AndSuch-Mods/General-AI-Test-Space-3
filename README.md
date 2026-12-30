# Duel scorecard

[Open the scorecard](https://andsuch-mods.github.io/General-AI-Test-Space-3/)

A two-player score sheet for the 7 Wonders Duel base game. Tap either name to change the players. Enter points for the six building, Wonder and token categories, then enter the actual coins left. Pick the final military zone. Tap **Final score** to see the result and **Share** to create a PNG.

Use the menu beneath **Scorecard** for a military or science victory. Choose the age and the winner, then tap **Final result**. Switching back to **Age III · Points** restores any points already entered.

The app keeps one game in local storage. **New game** clears scores after confirmation and keeps the names. Save a picture first to keep a result. There is no account, analytics or remote score database.

On iPhone, open the site in Safari and choose Share → Add to Home Screen. Keep Open as Web App enabled. Open the installed app online once to let it cache the files.

## Development

GitHub Pages serves the root of main with no build step. Use a localhost static server for development. Run the scoring checks with `node --test tests/scoring.test.mjs` using Node 22.18 or newer. Increase the cache version in sw.js when changing app files.

Scoring follows the [English rulebook](https://cdn.svc.asmodee.net/production-rprod/storage/downloads/games/7wonders-duel/en/7du-rules-us-15990558193s5I6.pdf#page=13), pp. 12–14 and 16. The scorecard is an independent companion for all three victory types.

The local DM Sans and Lora fonts include their SIL Open Font Licenses in assets.
