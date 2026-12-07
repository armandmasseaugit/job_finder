# Short videos

Vertical videos (1080x1920, about 20 seconds) for YouTube Shorts, Instagram Reels, TikTok and LinkedIn, generated from code with [Remotion](https://www.remotion.dev/) in the site's visual identity.

Each video is a JSON file in `videos/` (hook, before, after, highlight, takeaway, call to action) rendered by the `BeforeAfter` template.

```bash
npm install
npm run studio                                   # preview in the browser
npx remotion render src/index.ts results-not-duties out/results-not-duties.mp4
```

In a cloud session, add `--browser-executable=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome` (any recent Chromium works). Rendered files go to `out/`, which is not committed.
