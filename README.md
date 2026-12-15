# varun-ui

A Svelte 5 component library and design system in the pixel look: a cream ground, brown ink, square corners, Pixelify Sans for headings and keys, Newsreader for text, one colour for the main action and a named pastel palette.

![Pixel art: a catalogue page with buttons, a toggle, a slider, a checkbox, a card and pastel colour swatches](docs/banner.png)

## Try it

The [root page](https://varunswaika.github.io/varun-ui/) is a specimen of the shared shell: its colours, type, keys, frames and contrast, read from the tokens. It is light only and never uses purple or lavender. The colours and fonts come from `shell/tokens.css`.

The full catalogue runs locally with `make dev` (run `npm install` first). The `varunui` package is not on npm; `make check` builds it into `dist/`. In a Svelte app:

```ts
import { Button, StoryScene, Section } from "varunui";
import "varunui/styles.css";
```

The parts go from small to large, and each kind has one job: components (behaviour and state), pieces (small arrangements with no state), layouts (geometry only), blocks (one job on a page), pages, emails (static messages), canvases (square posters) and characters (drawn figures). [DESIGN.md](DESIGN.md) has the design rules; [CONTRIBUTING.md](CONTRIBUTING.md) has the folder layout, how to add a part, and the contrast rules.

## Build and test

You need Node `20.19+` or `22.12+`.

```sh
make dev      # the catalogue site
make build    # the catalogue site, built
make test     # the shell's unit tests and types
make lint     # Prettier, ESLint and svelte-check
make check    # a clean install, then everything: lint, tests, generation, audits, packaging and publint
```

`npm run generate` writes `src/showcase/catalog.generated.ts` and `static/registry/*.json`; don't edit those by hand. CI runs make check.

Status: [STATUS.md](STATUS.md). MIT licence.
