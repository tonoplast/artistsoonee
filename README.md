# SooNee: Artist Portfolio

Portfolio website of South Korean artist Lee Soon Hee (SooNee), who works with ink, coffee and acrylic on hanji (Korean mulberry paper).

Live site: [artistsoonee.vercel.app](https://artistsoonee.vercel.app)

## Pages

- **Home**: introduction, selected works, catalogue and awards
- **Gallery**: works from 2006 onwards, with a year timeline and full-screen viewer
- **About**: biography and career history in English and Korean
- **CV**: printable CV in both languages, with PDF download
- **Media**: video, press coverage, essays and catalogues

## Running locally

The site is built with React (Create React App) and needs Node.js.

```bash
npm install
npm start        # development server at http://localhost:3000
npm run build    # production build in build/
```

## Updating content

| What | Where |
| --- | --- |
| Page title and description for search engines and shared links | `public/index.html` |
| Site title, home introduction and awards, footer, email, exhibition notice, publications shelf, video, articles | `src/Data.js` |
| Logo, traced from SooNee's signature | `src/assets/others/logo.svg` |
| Biography and CV, English and Korean | `src/content/artistCV.js` |
| Article PDFs | `src/assets/articles/` |
| Paintings, captions and home page selection | `Paintings.xlsx` in the Master folder, see below |

## Updating paintings

The full-size images are kept outside this repository, in `E:/Work_Korea/Mom/Master`, sorted by year. `Paintings.xlsx` in that folder has one row per painting.

1. Put a new image in its year folder and add a row with an unused `No.`, the year and the file, for example `2027/New painting.jpg`. To replace a photo, change `File in Master`.
2. Set `On website` to yes. Title, size and medium only appear when `Details checked` is also yes.
3. `Home page` sets the order on the home page. Number 1 is the large image at the top.
4. If a photo shows a border, fill in `Crop %` with the amount to cut from the left, top, right and bottom, for example `1, 0.4, 2, 0.4`. When it is empty, 0.4% is cut from each side.
5. Save and close the spreadsheet, then run:

```bash
uv run src/update_website.py
```

This writes smaller images (up to 1000 px), thumbnails (up to 560 px) and `src/content/works.json`. Do not edit those by hand, because the next run replaces them. The script never changes the Master folder. If a row has a mistake or an image cannot be read, it reports the problem and changes nothing.

## Copyright and license

Artwork, images and text © Lee Soon Hee (SooNee). All rights reserved.

The source code is covered by the MIT License in [LICENSE](LICENSE).
