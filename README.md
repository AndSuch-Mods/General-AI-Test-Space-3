# Duel scorecard

[Open the scorecard](https://andsuch-mods.github.io/General-AI-Test-Space-3/)

A two-player score sheet for the 7 Wonders Duel base game. Tap either name to change the players. Enter points for the six building, Wonder and token categories, then enter the actual coins left. Pick the final military zone. Tap **Final score** to see the result and **Share** to create a PNG.

Tap **Points** under the title to change the victory type. For **Military**, choose the age and winner. For **Science**, choose just the winner. Tap **Final result** to share the outcome. Switching back to **Points** restores any scores already entered.

The app keeps one game in local storage. **New game** clears scores after confirmation and keeps the names. Save a picture first to keep a result. There is no account, analytics or remote score database.

On iPhone, open the site in Safari and choose Share → Add to Home Screen. Keep Open as Web App enabled. Open the installed app online once to let it cache the files.

## Development

GitHub Pages serves the root of main with no build step. Use a localhost static server for development. Run the scoring checks with `node --test tests/scoring.test.mjs` using Node 22.18 or newer. Increase the cache version in sw.js when changing app files.

Scoring follows the [English rulebook](https://cdn.svc.asmodee.net/production-rprod/storage/downloads/games/7wonders-duel/en/7du-rules-us-15990558193s5I6.pdf#page=13), pp. 12–14 and 16. The scorecard is an independent companion for all three victory types.

The local DM Sans and Lora fonts include their SIL Open Font Licenses in assets.
