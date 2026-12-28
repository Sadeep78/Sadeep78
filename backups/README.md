# README Theme Backups

This folder stores your previous GitHub profile README themes so you can switch back anytime.

## Available Backups
1. **`tokyo-night/`** — Original Tokyo Night blue/purple theme
   - Git Branch: `backup/tokyo-night-theme`
   - Git Tag: `v1-tokyo-night-backup`
2. **`emerald-obsidian/`** — Emerald Obsidian sleek executive theme
   - Git Branch: `backup/emerald-obsidian-theme`
   - Git Tag: `v2-emerald-obsidian-backup`

## How to Restore a Theme

### Option 1: Git CLI (Fastest)
Replace `<branch>` with `backup/tokyo-night-theme` or `backup/emerald-obsidian-theme`:
```bash
git checkout <branch> -- README.md .github/scripts/update-readme.js
git commit -m "chore: restore saved README theme"
git push origin main
```

### Option 2: Directly from This Folder (GitHub Web UI)
1. Open `backups/<theme>/README.md`, copy its full contents, and replace `README.md`.
2. Open `backups/<theme>/update-readme.js`, copy its full contents, and replace `.github/scripts/update-readme.js`.
3. Commit the changes to `main`.
