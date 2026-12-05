# varun-ui

A Svelte 5 component library and design system in the pixel look. A cream ground, brown ink, square corners, Pixelify Sans for headings and keys, Newsreader for text, one colour for the main action and a named pastel palette; light only, and never purple or lavender. The colours and fonts come from `shell/tokens.css`.

![Pixel art: a catalogue page with buttons, a toggle, a slider, a checkbox, a card and pastel colour swatches](docs/banner.png)

## Try it

[The catalogue](https://varunswaika.github.io/varun-ui/) shows every part. In a Svelte app:

```ts
import { Button, StoryScene, Section } from "varunui";
import "varunui/styles.css";
```

The parts go from small to large, and each kind has one job: components (behaviour and state), pieces (small arrangements with no state), layouts (geometry only), blocks (one job on a page), pages, canvases (square posters) and characters (drawn figures). [DESIGN.md](DESIGN.md) has the design rules; [CONTRIBUTING.md](CONTRIBUTING.md) has the folder layout, how to add a part, and the contrast rules.

## Build and test

You need Node `20.19+` or `22.12+`.

```sh
make dev      # the catalogue site
make build    # the catalogue site, built
make test     # the shell's unit tests and types
make lint     # Prettier, ESLint and svelte-check
make check    # a clean install, then the full validate: formatting, generation, audits, svelte-check, packaging and publint
```

`npm run generate` writes `src/showcase/catalog.generated.ts` and `static/registry/*.json`; don't edit those by hand. CI runs lint and check.

Status: complete (frozen 27 November 2026), see [STATUS.md](STATUS.md). MIT licence.
