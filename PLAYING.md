# Playing Word Heist

## Opening the Game

- **Static HTML file:** Generate a standalone page and open it in a browser:
  ```sh
  node main.ts --print > index.html
  ```
- **Local HTTP server:** Start the built-in server and open `http://127.0.0.1:3000` (set `PORT` to override the default port `3000`):
  ```sh
  node main.ts
  ```

## Goal

Change one letter at a time from the start word to the target word before running out of moves. Every intermediate word must be a valid 4-letter English word in the vault's dictionary.

## Controls

- **Select a dial:** Click any dial tile, or press `ArrowLeft` / `ArrowRight`.
- **Change a letter:** Type `A`–`Z` (automatically advances to the next dial, so you can also type a 4-letter word).
- **Undo a dial change:** `Backspace`
- **Submit word:** `Enter` or click **Submit word** (pressing `Enter` after cracking a vault advances to the next vault).
- **Revert dials:** `Esc` or click **Revert dials**.
- **Reveal a hint (-1 move):** `?`, `Shift+H`, or click **Reveal a step (-1)**.
- **Reset current vault:** `Shift+R` or click **Reset vault**.
- **Skip / advance to next vault:** Click **Next vault**.
