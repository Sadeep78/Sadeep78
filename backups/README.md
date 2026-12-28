# README Theme Backups

This folder stores all your previous GitHub profile README themes so you can switch between them anytime.

## Available Backups
1. **`tokyo-night/`** — Original Tokyo Night blue/purple theme
   - Git Branch: `backup/tokyo-night-theme`
   - Git Tag: `v1-tokyo-night-backup`
2. **`emerald-obsidian/`** — Emerald Obsidian sleek dark executive theme
   - Git Branch: `backup/emerald-obsidian-theme`
   - Git Tag: `v2-emerald-obsidian-backup`
3. **`cyber-terminal/`** — Matrix Cyber-Terminal hacker theme
   - Git Branch: `backup/cyber-terminal-theme`
   - Git Tag: `v3-cyber-terminal-backup`
4. **`bento-daylight/`** — Light-mode Bento Daylight trending theme
   - Git Branch: `backup/bento-daylight-theme`
   - Git Tag: `v4-bento-daylight-backup`

## How to Restore a Theme

### Option 1: Git CLI (Fastest)
Replace `<branch>` with one of the backup branches above:
```bash
git checkout <branch> -- README.md .github/scripts/update-readme.js
git commit -m "chore: restore saved README theme"
git push origin main
```

### Option 2: Directly from This Folder (GitHub Web UI)
1. Open `backups/<theme>/README.md`, copy its full contents, and replace `README.md`.
2. Open `backups/<theme>/update-readme.js`, copy its full contents, and replace `.github/scripts/update-readme.js`.
3. Commit the changes to `main`.
