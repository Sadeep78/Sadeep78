# README Theme Backups

This folder stores your previous GitHub profile README theme so you can switch back anytime.

## Included Backup
- **`tokyo-night/`** — Original Tokyo Night theme (`README.md` + `update-readme.js`)
- **Git Branch:** `backup/tokyo-night-theme`
- **Git Tag:** `v1-tokyo-night-backup`

## How to Restore the Old Theme (Tokyo Night)

### Option 1: Git CLI (Fastest)
```bash
git checkout backup/tokyo-night-theme -- README.md .github/scripts/update-readme.js
git commit -m "chore: restore Tokyo Night README theme"
git push origin main
```

### Option 2: Directly from This Folder (GitHub Web UI)
1. Open `backups/tokyo-night/README.md`, copy its full contents, and replace `README.md`.
2. Open `backups/tokyo-night/update-readme.js`, copy its full contents, and replace `.github/scripts/update-readme.js`.
3. Commit the changes to `main`.
