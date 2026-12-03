# Avalancha 2.0 — release kit (Layer 2: Fire)

Everything is in English. Every image is a real render of the game: screenshots from real bot saves played through Layer 2, and the banner, avatar and cover put together from those screenshots with the game's own logo and font (`scripts/capturas-2.0.mjs`). No AI images.

| File | Where it goes |
|---|---|
| `textos.html` | Open it in the browser: every text below already formatted, with a Copy button each (paste into itch / Reddit, no asterisks or hashtags). Rebuild: `python scripts/textos-2.0.py`. |
| `devlog_2.0_en.md` | itch.io → Devlog → New post. The `[image: …]` lines show where each image goes. |
| `description_en.md` | itch.io → Edit game → Description (the first comment holds the tagline). |
| `reddit_post_2.0_en.md` | r/incremental_games (title + text). |
| `tags.txt` | Genre, tags and the AI question on itch.io ("code and text"). |
| `branding/banner-1920x480.png` (`960x240`) | itch.io page banner, Discord / Reddit header. |
| `branding/avatar-630x500.png` (`1260x1000` for sharp screens) | Profile picture for the game: the four layers as rings around the logo. |
| `branding/cover-1260x1000.png` (`630x500`) | itch.io cover image, devlog cover. |
| `gifs/smelt-720.gif` | Above the description, and the Reddit post. |
| `gifs/engine-640.gif`, `gifs/hot-pile-720.gif` | Devlog (Engine and Temperature sections). |
| `screenshots/NN-*-1920x1080.png` | itch.io screenshots (desktop) and devlog. |
| `screenshots/mobile-*-1080x1920.png` | itch.io screenshots (mobile). |
| `avalancha-web.zip` | itch.io → Upload (HTML, "This file will be played in the browser"). Not in git: `python scripts/zip.py release/2.0/avalancha-web.zip` after `npm run build`. |
