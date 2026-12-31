# fresh_install: seed data for the card database

This folder holds the data that is imported into SQLite on a **fresh install** (an empty database).
The server reads it once at startup, through `src/hooks.server.ts` → `src/lib/server/import.v2.ts`, and
fills the tables defined in `src/lib/server/table.ts`. After that, the database is the source of truth.

```
fresh_install/
├── README.md          ← this file
├── categories.js      ← lookup values (types, colors, rarities, talents, …)
└── sets/              ← one file per set, holding the set's details and every card printed in it
    ├── hbp01.js … hbp10.js           main boosters
    ├── heb01.js                      extra booster
    ├── hsd01.js … hsd21.js           start decks / live start decks
    ├── hsd2025summer.js              Start Deck Set 2025 Holonatsu Paradise ver.
    ├── hys01.js                      Start Cheer Set (basic Cheer cards)
    ├── hcs01.js, hcs02.js            1st / 2nd Anniversary Celebration Set
    ├── hco01.js … hco03.js           Official Holoca Collections
    ├── hss01.js                      Christmas Special Set 2026
    ├── hpc01.js                      PC SR cards (official code hPC01, product name unknown)
    ├── hwf01.js                      Twin Wafers
    ├── hbd24.js                      Birthday 24
    ├── hpr.js                        promo cards with hPR card numbers
    └── pr-*.js                       one file per other promo product (PR packs, magazines, events, …)
```

Where the official card list (https://hololive-official-cardgame.com/cardlist/) has a product code,
the set `id` is that code in lowercase (`hBP01` → `hbp01`, `hWF01` → `hwf01`). Products without an
official code use `pr-<product>`.

## Why the data is split this way

A single card number does **not** identify a single physical card. The data has to handle all of the following:

| Situation | Example |
|---|---|
| One card number, several rarities in the same set | hBP02-003 Houshou Marine: OSR, OUR (Parallel), SEC (Parallel/Signed) |
| One card number, reprinted in other sets | hBP01-104 appears in hbp01, hsd14–hsd19 and pr-basic-v1 |
| Reprints with new art | hBP02-084 Mikkorone 24: hBP04 reprint has a different illustration |
| Errata (the effect text was changed) | hBP02-003 has Pre-errata and Post-errata listings |
| Several talents, or none | hSD01-013 SorAZ = sora + azki; generic Support cards have none |
| Several effects on one card | Oshi: Oshi Skill + SP Oshi Skill; holomem: up to 2 Arts + Extra |

So the files keep one **row per printing per set**, and the import turns these rows into the
normalized tables (`cards`, `printings`, `printing_sets`, `effects`, and the link tables).

## categories.js

Lookup values for the small reference tables. Each export is an array of objects whose keys match
the table columns.

| Export | Table | Values |
|---|---|---|
| `types` | `types` | `oshi`, `holomem`, `cheer`, `support` |
| `sub_types` | `sub_types` | `event`, `item`, `staff`, `tool`, `mascot`, `fan`, `buzz` |
| `colors` | `colors` | `white`, `green`, `red`, `blue`, `purple`, `yellow`, `colorless` |
| `rarities` | `rarities` | `SEC` … `P`, with `label` and `sort_order` (1 = rarest) |
| `talents` | `talents` | `{ id, name, unit }`, e.g. `{ id: 'pekora', name: 'Usada Pekora', unit: 'Gen 3' }` |
| `effect_types` | `effect_types` | `oshi_skill`, `sp_oshi_skill`, `stage_skill` (oshi), `arts_1`, `arts_2`, `extra`, `bloom_effect`, `collab_effect`, `gift` (holomem), `ability` (support) |

Every value used in the set files must exist here, or the foreign keys will reject the import.

Sets are **not** listed here. Each set's details live in its own file (see below).

## Set files (sets/*.js)

Every file exports one object named `cards` with two keys:

```js
export const cards = {
	set: { ... },     // the set itself, one row in the `sets` table
	cards: [ ... ]    // every card printed in this set
};
```

Load all of them with Vite's glob import:

```ts
const files = import.meta.glob('$lib/data/fresh_install/sets/*.js', { eager: true, import: 'cards' });
```

### The `set` object

| Key | Type | Notes |
|---|---|---|
| `id` | string | Lowercase set code, used as the primary key. Matches the file name (`hbp01` → `hbp01.js`) |
| `label` | string | Display code, e.g. `hBP01`, `hSD12`, `Basic PR vol.7` |
| `category` | string | `booster`, `extra`, `start_deck`, `cheer`, `promo` or `other` |
| `sort_order` | number | Display order of sets, unique, starting at 1. Boosters (hbp01–hbp10) come first, then heb01, start decks, hys01, promos and hbd24 |
| `name_en` / `name_jp` | string | Product name |
| `color` | string | Hex color for the UI |
| `release_jp` / `release_en` | string \| null | ISO date `YYYY-MM-DD`. `null` = unknown or not released in that region |
| `url` | string \| null | yuyu-tei set page, if there is one |

### A card row

Each row is **one printing as listed in this set**. Keys use camelCase.

| Key | Type | Notes |
|---|---|---|
| `set` | string | The set this row belongs to. Always equal to the file's `set.id` |
| `setLabel` | string | Display code of that set |
| `number` | string | Card number, e.g. `hBP02-003`. **Not unique on its own** |
| `rarity` | string | A `rarities.id` |
| `name` / `nameEn` | string | Listing name. The part in brackets describes the printing, not the card (see below) |
| `isReprint` | boolean | Scraped flag. Not reliable for finding reprints (see "Known data issues") |
| `isErrata` | boolean | `true` only on **Post-errata** listings |
| `cardType` | string | A `types.id` |
| `cardSubType` | string \| null | A `sub_types.id`. Set for Support cards, and `buzz` for Buzz holomem |
| `isLimited` | boolean | LIMITED Support card: only one LIMITED card can be used per turn |
| `talents` | string[] | `talents.id` values. Can be empty or hold several |
| `colors` | string[] | `colors.id` values. Never empty: cards without a color (all Support cards) use `['colorless']` |
| `effects` | `{ type, text }[]` | All effects of the card. `type` is an `effect_types.id`. Empty for Cheer cards |
| `url` | string | yuyu-tei listing for this printing |
| `image` | string | Card image URL |
| `imagePath` | string | Local WebP image, relative to the project's `card-images/` folder (e.g. `hEB01/hEB01-012_SR.webp`). Same layout as the official site's image folders. 43 promo rows whose card has several promo arts use a guessed variant (see "Known data issues") |
| `life` | number | Oshi only |
| `hp`, `bloomLevel`, `batonPass`, `tags` | | holomem only |
| `officialId`, `officialName`, `officialImage`, `illustrator` | | From the official card list, when it could be matched |
| `specialText` | string | On one card only. Not mapped to an effect type yet |

Removed on purpose: shop price and stock fields (`price`, `stock`, `stockCount`, `inStock`,
`marketprice`), and the separate effect fields (`oshiSkill`, `spOshiSkill`, `stageSkill`, `arts`,
`extra`, `abilityText`), which are now all inside `effects`.

#### Card name vs. printing name

`nameEn: 'Mikkorone 24 (Parallel/hBP04)'` = card name `Mikkorone 24` + printing note `Parallel/hBP04`.
Remove the bracket to get the card name. Across all rows of a card number the Japanese base name is
always the same. The bracket text is useful as the printing's variant label (Parallel, Signed,
Hot stamp, a promo pack's version).

```ts
const baseName = (s: string) => s.replace(/\s*[(（].*$/, '').trim();
```

#### Effects

```js
effects: [
	{ type: 'oshi_skill',    text: '[holo Power：-2]Phoenix Tail[1/Turn]…' },
	{ type: 'sp_oshi_skill', text: '[holo Power：-2]Rise from the ashes[1/Game]…' }
]
```

The skill or Arts name is part of `text`, so there is no separate name field. A card has at most one
effect of each `type`. A second Arts is `arts_2`, never another `arts_1`. On rows added from the
official site, an Arts with a special attack bonus ends its first line with `特攻:<color>+50`
(e.g. `エリート巫女　120+　特攻:緑+50`).

## Conventions

- **One file per set.** The file name is the set `id`. Every row in a file has `set` equal to that `id`.
- **A card printed in several sets appears in each of those files.** For example, the basic White
  Cheer `hY01-001 C` is a row in hys01, hbp01, hbp02, hbp03, hsd01, hsd05, hsd08 and hsd14. Rows for the
  same physical card share `number`, `rarity` and `image`. The import merges them into one
  printing linked to several sets. When a reprint has different art, its `image` points to the
  official site's image for that product, so it stays a separate printing.
- **Start decks list every card in the deck,** including reprinted Support cards (e.g. hBP01-104,
  hSD01-016) and the deck's basic Cheers, matching the official card list.
- **IDs are lowercase** (`hbp01`, `hpr`, `pr-basic-v7`). Card numbers in the database are
  lowercased too (`hbp02-003`).
- **Card-level values are the same on every row of a card number.** `talents`, `colors`,
  `cardType`, `cardSubType` and `isLimited` describe the card, not the printing. When you fix one
  row, fix them all.
- **Promo products get their own set:** `hwf01` (Twin Wafers), `hcs01`/`hcs02` (Anniversary
  Celebration Sets), `hco01`–`hco03`, `hss01`, `hpc01`, and `pr-<product>` for the rest: `pr-basic-v1` … `pr-basic-v12`, `pr-entry-v*`,
  `pr-super-v*`, `pr-holodri-v1`, `pr-vjump-*`, event prizes, and so on. Cards with `hPR` numbers
  that have no known product are in `hpr`. (The official site lists all PR cards under one code,
  hPR. Here they are split by product.)
- **Cheer cards:** basic Cheers (C) → `hys01` (White, Green, Red, Blue only), plus every booster and
  deck that includes them. Cheer (S Spec) → `heb01`. SY Cheers → the booster they come from.
  Holonatsu Paradise Blue Cheer (hY04-007 S) → `hsd2025summer`. Other Cheer promos →
  `pr-start-deck-tournament`.

## How the import uses this data

| Table | Built from |
|---|---|
| `types`, `sub_types`, `colors`, `rarities`, `talents`, `effect_types` | `categories.js` |
| `sets` | the `set` object of every file |
| `cards` | one row per unique `number` (≈1,489) |
| `card_talents`, `card_colors` | `talents` / `colors`, unique per (card, value) |
| `effects`, `card_effects` | `effects`, unique per (type, text), linked to each card |
| `printings` | rows merged by number + rarity + image (+ variant) |
| `printing_sets` | **every** row, linking its printing to `set` |

Insert in dependency order: lookup tables → `sets` → `cards` → `effects` / `printings` → link tables.

## Adding or changing data

- **New set:** add `sets/<id>.js` with a `set` object and its `cards`. The glob picks it up
  automatically. Make sure every rarity, color, talent, type and effect type it uses exists in
  `categories.js`.
- **New talent, rarity, …:** add it to the matching export in `categories.js`.
- **Re-importing:** the import only fills empty tables. Delete `data/data.sqlite` (plus `-wal` and
  `-shm`) to import from scratch. Back up owned-card data first.

## Card images

Every row's `imagePath` points to a WebP file in the `card-images/` folder at the project root
(next to `src/`). The images are **not in git** (`data/images/*` and `card-images/*` are in
`.gitignore`), so a fresh clone has to recreate them. `card-images/` is copied into the Docker image
as the default art. Images that users replace through the app are stored separately (in a volume),
not in this folder.

| Folder | Contents | Size |
|---|---|---|
| `data/images/` | Original PNGs from the official site (3,338 files, including one non-card image) | ~1 GB |
| `card-images/` | WebP versions of the card images (3,337 files), the ones the app uses | ~221 MB |

Both folders use the official site's folder layout: one folder per product code, plus `COMMON/` for
shared images. For example `hBP01/hBP01-104_C.png`, `hPR/hBP03-088_P_1.png`, `hY01/…`.

The scripts used for this are not in the repository yet. To recreate the images:

### 1. Collect the image list

For each product code (`hBP01` … `hBP10`, `hEB01`, `hSD01` … `hSD21`, `hSD2025summer`, `hYS01`,
`hPR`, `hCS01`, `hCS02`, `hCO01` … `hCO03`, `hPC01`, `hWF01`, `hSS01`), read the official card list
in image view:

- first page: `https://hololive-official-cardgame.com/cardlist/cardsearch/?expansion=<code>&view=image`
  (the page's `max_page` value gives the number of pages)
- next pages: `https://hololive-official-cardgame.com/cardlist/cardsearch_ex?expansion=<code>&view=image&page=<n>`

Each card is a link `?id=<id>` around an `<img src="/wp-content/images/cardlist/<folder>/<file>.png">`.
Collect every `src`; the number of results should match the page's `検索結果 N 件`. Wait about
250 ms between requests.

### 2. Download into `data/images/`

Download `https://hololive-official-cardgame.com` + each `src`, and save it under `data/images/`
with the part after `/wp-content/images/cardlist/` as its path (e.g. `data/images/hBP01/hBP01-104_C.png`).

- Skip files that already exist, so the download can be resumed.
- Check the response is an image (`content-type: image/*`). Retry failures a few times.
- Wait about 250 ms between downloads (~3,300 files).

### 3. Convert to WebP in `card-images/`

Convert every PNG/JPG in `data/images/` to WebP, keeping the same relative path and changing the
extension (`hBP01/hBP01-104_C.png` → `card-images/hBP01/hBP01-104_C.webp`). Settings used:

- quality 85, method 6 (slowest, smallest), transparency kept
- skip the `sele10/` folder: it holds the Selection Cup format list, not a card

With Python and Pillow, for one file:

```python
from PIL import Image
Image.open(src_png).save(dst_webp, 'WEBP', quality=85, method=6)
```

WebP makes the files about 4.5× smaller to download and store. It does **not** reduce memory in the
browser: a decoded image takes width × height × 4 bytes either way (≈0.9 MB for 400×559).

### 4. How `imagePath` was matched (only needed for new rows)

Existing rows already have `imagePath`. For new rows, the file name encodes the card number and the
rarity: `<number>_<rarity>[_<n>].png`, e.g. `hBP02-003_OUR.png`, `hBP01-104_P_3.png`. Match a row
to a file by **number + rarity**, preferring a file in the folder of the row's product code
(promo sets → `hPR/`). Check the result, because older values were often wrong:

- The `officialId` / `officialImage` values from the old scrape often point to a different card on
  the current site. Only use them if the file's number and rarity match the row.
- `hPR-002.png` has no rarity in its name; it is the hPR-002 `P` card.
- hBP02-065 `HR` is stored as `hBP05/hBP02-085_HR.png` on the official site (a file name mistake there).
- When several files share a number and rarity (promo cards with several arts, e.g. hBP01-104 P has
  7), the data doesn't say which art each product uses. The first matching file was used (see
  "Known data issues").

After any change, check that every `imagePath` exists in `card-images/`.

## Known data issues

These were found while cleaning the data and are not fixed yet:

- **Effects:** every Oshi, holomem and Support row has effects. The 203 cards that had none (most of
  hBP10, hBD24 and hEB01) were filled from the official site on 2026-12-26, in Japanese. Other empty
  rows were copied from another row with the same card number. Cheer cards have no effects by design.
- **Errata text:** Pre-errata and Post-errata rows have **identical** effect text, so the old text
  is not in the data. Some cards (e.g. hBP04-056, hBP06-039) only have a Pre-errata listing.
- **Missing talents:** unit cards such as hBP05-040 miComet and hBP06-083 Lamduck have no talents.
  Talents on Support cards (fans, mascots, events) are incomplete.
- **`isReprint` is unreliable:** cards in a set other than their number's set are often still
  `false`. Find reprints by checking whether a printing is linked to more than one set.
- **Mixed languages:** some English fields are in Japanese (or one in Chinese), e.g. `specialText`
  and some `officialName` values.
- **Name typos:** "Todoki Hajime" should be "Todoroki Hajime" (hSD05 cards and the `hajime`
  talent). hY03-011's English name leaves out Ichijou Ririka and its Japanese name contains `&amp;`.
- **Guessed values:** some Japanese set names (promo packs, hYS01, the tournament set) were not
  confirmed from an official source.
- **Keywords and special attacks only on newer rows:** the older scraped rows have no Bloom Effect,
  Collab Effect or Gift, and no special attack bonus on Arts. Only the rows filled from the official
  site (2026-12-25 and 2026-12-26) have them.
- **PR cards not split by product:** the 227 PR cards added from the official site on 2026-12-25
  are in `hpr`, because the official site only lists them as "PRカード". They could be moved into
  `pr-*` files once their products are known.
- **New cards have Japanese data only:** the 49 rows for card numbers that were new to the data (hSD20/hSD21
  cards, hYS01 Oshi, some PR Cheers) were built from the official Japanese page. Their `nameEn` was
  translated afterwards; their effects are still in Japanese.
- **Guessed promo art in `imagePath`:** 43 promo rows (mostly `pr-basic-*`, `pr-album*`, `pr-bloom-cup`,
  `pr-entry-*`) belong to cards with several promo arts under the same number and rarity, e.g.
  hBP01-104 P has 7. The data doesn't say which art each product uses, so these rows point to the
  first matching image. The three hBP03-088 凸待ち variants in `pr-basic-v4` all point to
  `hPR/hBP03-088_P_1.webp`.
- **Official card list check** (2026-12-25): every set now matches the official list by card number
  and rarity. (The official `hPR-002.png` image has no rarity in its file name; it is the hPR-002 P
  card that is already in the data.) The format list `sele10` (Selection Cup legal cards) is not a
  product and is not included.
