# SacBee

A standalone, responsive article prototype based on The Sacramento Bee’s coverage of NAMI Sacramento and the Dream Big holiday giving campaign. The article uses an abridged summary and links to the original reporting.

## Local preview

With Node.js 20 or newer, run `npm run dev`, then open [the article](http://127.0.0.1:4178/) or the [design system](http://127.0.0.1:4178/design-system/). Set `PORT` to use a different port. The project has no package dependencies. You can also open the article directly from `site/index.html`.

Edit the article and design system under `site/`. The article’s Save button uses browser storage. Share copies the original article’s link. The preview opens directly.

## Build

Run `npm run check` to verify JavaScript syntax, check local assets and anchors, and build `dist/`. Run `npm run build` to build the same static output. The article and design system use relative paths. GitHub Pages is deferred.

## Reference and artwork

- Reference article by Graham Womack, [The Sacramento Bee](https://www.sacbee.com/news/local/article318465131.html).
- The built-in ImageGen tool created `site/assets/community-support.jpg` for the prototype.

### ImageGen prompt

Create a landscape 3:2 editorial illustration for a local news article about family peer support in Sacramento. A small circle of mismatched olive-green and rust chairs around a walnut table, with a few plain ceramic mugs and an open blank notebook, in a modest neighborhood meeting room. No people. Late-afternoon California light from the left, tactile modern gouache and screen-print texture, in cream, plum, dusty brick and olive. Use a quiet, welcoming composition that reads at thumbnail size. No words, logos or watermark.
