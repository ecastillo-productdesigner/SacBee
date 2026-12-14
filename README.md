# SacBee

A local, responsive recreation of the supplied desktop capture of The Sacramento Bee’s NAMI Sacramento article. The desktop reference is 1512 CSS pixels wide. The article headline, captions, links, and visible story copy are HTML.

## Local preview

With Node.js 20 or newer, run `npm run dev`, then open [the article](http://127.0.0.1:4178/) or the [design system](http://127.0.0.1:4178/design-system/). Set `PORT` to use a different port. The project has no package dependencies.

The ads and video frames are still images from the supplied capture. Video links open the published article. Listen uses the browser’s speech engine. Gift Article links to the publisher’s subscriber gifting flow and can copy the regular article URL.

## Source and build

Edit the article under `site/`. Run `npm run check` to verify JavaScript syntax and local links and to build `dist/`. GitHub Pages is disabled.

Reference article by Graham Womack, with photographs by Renée C. Byer. Noto Sans and Noto Serif are packaged with their SIL Open Font License files in `site/assets/fonts/`.

[The original Sacramento Bee article](https://www.sacbee.com/news/local/article318465131.html)
