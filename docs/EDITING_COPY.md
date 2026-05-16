# Editing copy

All text lives in two files:

- `src/content/en.json` — English copy
- `src/content/zh.json` — 中文 copy

Edit the value (the text after the colon, in quotes). Save. The change is live on next deploy. Do not change the key names (the words before the colon).

## Brand basics

In `src/content/brand.ts`, edit the constants: name, email, phone, address, hours, social URLs.

## Music

1. Drop a new mp3 into `public/audio/yourname.mp3`.
2. In `src/content/music.json`, change one of the three entries:
   ```json
   { "id": "stillpoint", "title": "Your Title", "titleZh": "你的標題", "src": "/audio/yourname.mp3" }
   ```
3. Commit. Redeploy.

## Images

1. Generate via image2.0 using the prompts in `docs/IMAGE_PROMPTS.md`.
2. Drop into `public/images/` with the exact filename listed.
3. Commit. Redeploy.

## Adding a new modality

In both `en.json` and `zh.json`, find `"services" → "items"` and add a new entry. Match the existing shape:

```json
{
  "slug": "new-modality",
  "name": "Display name",
  "teaser": "One-line teaser.",
  "duration": "60 min",
  "description": "Longer paragraph.",
  "benefits": ["First", "Second", "Third"]
}
```

The site picks it up automatically — both the `/services` grid and the contact form dropdown.

## Need help?

If something looks broken after an edit, your JSON probably has a syntax error (missing comma, extra quote). Paste the file into https://jsonlint.com to spot it.
