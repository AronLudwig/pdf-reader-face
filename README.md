# Face Reader: put it online with GitHub Pages

This folder is the whole app. Upload everything in it (index.html, manifest.webmanifest, sw.js, the icons folder and this README).

## Upload (about 5 minutes, free)
1. On github.com, click **+ → New repository**. Name it e.g. `face-reader` and choose **Public**. (GitHub Pages is free only for public repositories.) Click **Create repository**.
2. On the new repository page, click **uploading an existing file**. Drag in the *contents* of this folder (not the folder itself), including the `icons` folder. Click **Commit changes**.
3. Go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and folder **/ (root)**, then **Save**.
4. After a minute or two, the app is live at `https://<your-username>.github.io/face-reader/`.

## Install on iPad / iPhone
1. Open that link in **Safari**.
2. Tap **Share → Add to Home Screen**.
3. Open Face Reader from the home screen. It runs full screen and works offline after the first launch.
4. The first time you tap **Start camera**, allow camera access.
   If you said no by mistake, go to Settings → Apps → Safari → Camera (or the website settings via the "aA" button in Safari).

## Good to know
- Your PDFs, notes and drawings are stored **only on that device**, in the browser. Nothing is uploaded, including to GitHub. Each device (and Safari vs. the home-screen app) has its own library.
- Use the home-screen app on iPhone/iPad. Safari can delete website data that hasn't been used for a few weeks, but home-screen apps are kept.
- **Annotated PDF** opens the share sheet on iPad/iPhone. Pick "Save to Files" or send it somewhere.
- Apple Pencil: pick Pen or Highlighter and draw. The line follows pencil pressure. Once you've used the pencil, finger touches don't draw, so your palm can rest on the screen.
- Touch: swipe left or right to turn pages, pinch to zoom, and tap ☰ for notes and ☺ for face control.
- **Updating:** upload the new files over the old ones. Then also change `VERSION` at the top of `sw.js` (e.g. `face-reader-v2`) so installed copies fetch the new version.

## Languages
- `index.html` is German, `en.html` is English. The DE/EN button in the top bar (or in the ⋯ menu) switches between them, and each device remembers the choice.
- Upload both files. `en.html` is generated from `index.html` with `tools/make_en.py`, so it doesn't need to be edited by hand.
