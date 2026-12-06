# Word Heist

Four dials. One vault. Turn a single letter at a time — every position on the way must be a real word.

Open `index.html` in a browser to play.

## Rules

- Each vault starts at a 4-letter word and gives you `shortest_distance + 2` moves to reach the target word.
- Every move must change **exactly one letter** and form a valid 4-letter word in the vault's dictionary.
- Reaching `0` moves left without solving trips the alarm and locks the vault until you reset or move on.
- **Loot & streaks:**
  - Newly matching a letter position with the target pays **+1 loot** (once per position per vault).
  - Cracking the vault pays **5 loot** with no moves to spare, or **2 × spare moves** (minimum 5) when finishing early.
  - **Clean runs** (completing a vault with zero rejected words) build a streak that adds **+2 loot** per streak level to the payout; any rejected word resets the streak.

## Controls

- **Select a dial:** Click any of the four tiles or press `ArrowLeft` / `ArrowRight`.
- **Turn dials:** Type letters `a–z` (either one letter on a chosen dial, or a full 4-letter word across the dials).
- **Submit:** Press `Enter` or click **Submit word** (pressing `Enter` after solving advances to the next vault).
- **Undo / Revert:** Press `Backspace` to undo a dial turn, or `Esc` / **Revert dials** to restore all dials to the current locked word.
- **Hint:** Press `?` or `Shift+H` (or click **Reveal a step (-1)**) to reveal the optimal next step from your current word for 1 move.
- **Reset / Next:** Press `Shift+R` or **Reset vault** to restart the current vault; click **Next vault** to advance.

## The Wordplay

Word Heist is a vault-cracking take on **4-letter word ladders** (originally *Doublets*):

- **Wildcard graph (`*old`, `c*ld`, `co*d`, `col*`):** All dictionary words are indexed by single-letter wildcard patterns so every legal single-dial turn is an edge in a word graph.
- **Daily vaults & BFS shortest paths:** Each day's vaults are deterministically seeded from the current UTC day and vault number. A short random walk picks a target 4–7 steps away, verified with Breadth-First Search (`search`) — with `COLD → CORD → CARD → WARD → WARM` as the classic fallback.
- **Live distance readout:** After every accepted move, BFS recalculates the minimum turns remaining from where you stand, and hints always compute the best next step from your current word.

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/TejashPrakash/word-heist-agent/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/TejashPrakash/word-heist-agent/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

## Layout

- `game/index.html` - the whole game, one self-contained page
- `screenshots/` - three real renders of it (start, mid-ladder, vault cracked)
- `main.ts` - hands the game and the dossier to the grader: `MAKEFUN_OUTPUT_DIR=out node main.ts`
- `node serve.ts` - serves `game/` at http://localhost:8080
