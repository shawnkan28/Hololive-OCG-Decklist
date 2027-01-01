# PURPOSE
The purpose of the app is to make the Hololive OCG Card list filterable. Currently, there is no easy way to filter the data that is easy to sort your decklist, so this app is able to customly filter data for your organisation of your cards and also allow you to manage them by identifying where each card is in a digital filing cabinate.

# CARD LIST BREAKDOWN
Sorting cards is not so simple. There are many combinations of cards and sets to manage. Here are some complexity to take into account for:
- a single card number can appear in multiple sets because there are reprints
- a single card number has multiple art as when they reprint sometimes they change the card art
- there are cards with errata that re-writes the effect. So a single card can have multiple card effect description
- a single card number can have mutliple Rarity as well.
- a single card can have multiple talents or no talent at all
- a card effect can be shared between multiple cards.
- a single card can have multiple effects, e.g. Oshi card has Oshi Skill and SP Oshi skill.

## Proposed breakdown of card object
```javascript
// A single Card Object
{
    // id is the card number
    "id": "hbp01-003",
    "set": [
            {id: 'hsd19', label: 'hsd19'}, 
            {id: 'HeB01', label: "Summer Extra Booster"}
    ],
    "name_jp": "", 
    "name_en": "", 
    "talents": ["subaru", "choco-sensei"],
    "colors": ["blue", "red"],
    "card_type": "support",  
    "card_sub_type": "event", 
    "printing": [
        {id: 1, rarity: "r", art: "url", effect: "", url: ""},
        {id: 2, rarity: "sec", art: "url", effect: "", url: ""}
    ]
}
```

## Propose SQL Tables
### Category Tables
```sql
--- there are a few types of cards, mainly the character cards and the support cards. Like Monster cards and Spell cards and trap cards in Yu-gi-oh.
CREATE TABLE types (
    --- id is the label of the type oshi | holomem | cheer | support
    id TEXT PRIMARY KEY
);

--- each card will have different combinations of types and sub_types
CREATE TABLE sub_types (
    --- id is the label of the subtype event | item | staff | tool | mascot | fan
    id TEXT PRIMARY KEY
);

-- a card can have multiple colors and a color belongs to multiple cards
CREATE TABLE colors (
    id TEXT PRIMARY KEY,
    hex TEXT NOT NULL,
);

-- a card can have multiple talents and a single talent can be in multiple cards
CREATE TABLE talents (
    --- so the id will be the short form name of the talent. E.g. subaru | choco-sensei | ayame | okayu | suisei
    id TEXT PRIMARY KEY,
    name_en TEXT NOT NULL,
    name_jp TEXT NOT NULL,
    unit TEXT NOT NULL
);

--- Rarities for Cards e.g. SR / OSR / UR / OUR
CREATE TABLE rarities (
    id TEXT PRIMARY KEY,
    label TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 1
);

--- one printing can be in multiple sets and a set can have multiple printings
CREATE TABLE sets (
    id TEXT PRIMARY KEY,
    label TEXT,
    name_jp TEXT,
    name_en TEXT,
    color TEXT,
    --- Used for sorting by set numbers, there is hBD which is the birthday set which always appear as first since the sets actually start with hBP which is lower. So we can set a sorting algorithm so that hBP will appear first.
    sort_order INTEGER NOT NULL DEFAULT 1
);

--- There are cards with multiple effects so to differentiate which effect you are talking about, this type is used to determined it.
CREATE TABLE effect_types (
    --- oshi skill / sp oshi skill /stage skill / arts_1 / arts_2 /extra / ability
    id TEXT PRIMARY KEY,
    label TEXT NOT NULL,
    --- effect type is restricted to the card type as well
    card_type_id TEXT NOT NULL,
    FOREIGN KEY (card_type_id) REFERENCES types(id) ON DELETE RESTRICT
);

```

### Main Tables
```sql
--- a single card can have multiple effects depending on the card type. a single effect can appear in multiple cards
CREATE TABLE effects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    effect_text TEXT NOT NULL,
    --- effect types are oshi skill / sp oshi skill / stage skill / arts / extra / ability
    effect_type_id TEXT NOT NULL,
    --- if there are errata, it will show the bigger version number. The pre-errata will be version 1
    effect_ver INTEGER NOT NULL DEFAULT 1,
    FOREIGN KEY (effect_type_id) REFERENCES effect_types(id) ON DELETE RESTRICT
);

--- A single card can have multiple printings. E.g. HBP02-003 (OSR) and HBP02-003 (OUR). They are the same card number but different rarity and printing.
CREATE TABLE cards (
    --- id is  the card number
    id TEXT PRIMARY KEY,
    --- id is all lower case, card number has upper and lower but its the same as the id.
    card_number TEXT NOT NULL,
    type_id TEXT NOT NULL,
    sub_type_id TEXT,
    FOREIGN KEY (type_id) REFERENCES types(id) ON DELETE RESTRICT,
    FOREIGN KEY (sub_type_id) REFERENCES sub_types(id) ON DELETE RESTRICT
);

--- a single card can have multiple printing but a printing belongs to a single card
CREATE TABLE printings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    --- same card numbers might have differernt card names. Pre-errata and post-errata is an example.
    name_en TEXT NOT NULL,
    name_jp TEXT NOT NULL,
    --- the url to the cover image or art of the card
    art_url TEXT,
    --- the URL of the card, can be yyt url or can be official website url
    ref_url TEXT NOT NULL,
    --- contains path to local art if exist.
    art_path TEXT, 
    rarity_id TEXT NOT NULL,
    card_id TEXT NOT NULL,
    FOREIGN KEY (rarity_id) REFERENCES rarities(id) ON DELETE RESTRICT,
    FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE RESTRICT
);

--- list of cards owned by me. So owned will be linked to printings. One printing can have multiple owned. So lets say if we have a card in multiple locations, then we need to key in multiple times. Or of all in one location then only need to key in ones with QTy to the number of cards.
CREATE TABLE owned (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    printing_id INTEGER NOT NULL,
    location TEXT,
    qty INTEGER,
    FOREIGN KEY (printing_id) REFERENCES printings(id) ON DELETE RESTRICT
)
```

### Linked Tables
```sql
--- Link Table between each card and each effect. There are one effect that might appear in multiple cards and one card that has multipel effects.
CREATE TABLE card_effects (
    card_id TEXT NOT NULL,
    effect_id INTEGER NOT NULL,
    PRIMARY KEY (card_id, effect_id),
    FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE CASCADE,
    FOREIGN KEY (effect_id) REFERENCES effects(id) ON DELETE RESTRICT 
);

--- Links the cards and talents together. There may be multiple talents in a card and multiple cards are linked to one talen.
CREATE TABLE card_talents (
    card_id TEXT NOT NULL,
    talent_id TEXT NOT NULL,
    PRIMARY KEY (card_id, talent_id),
    FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE CASCADE,
    FOREIGN KEY (talent_id) REFERENCES talents(id) ON DELETE RESTRICT
);

--- Links the cards to the colors. There are cards with multiple colors and a single color is linked to multiple cards.
CREATE TABLE card_colors (
    card_id TEXT NOT NULL,
    color_id TEXT NOT NULL,
    PRIMARY KEY (card_id, color_id),
    FOREIGN KEY (card_id) REFERENCES cards(id) ON DELETE CASCADE,
    FOREIGN KEY (color_id) REFERENCES colors(id) ON DELETE RESTRICT
);

--- Links the sets and the printings. a single printing mmight be in multiple sets. In a set there might be multiple printing of a card number. This is largely due to the rarity. There are multiple cards of the same card number but with different rarity in a set.
CREATE TABLE printing_sets (
    printing_id INTEGER NOT NULL,
    set_id TEXT NOT NULL,
    PRIMARY KEY (printing_id, set_id),
    FOREIGN KEY (printing_id) REFERENCES printings(id) ON DELETE CASCADE,
    FOREIGN KEY (set_id) REFERENCES sets(id) ON DELETE RESTRICT
);
```

## Table Indexing
we'll need to create table indexing to improve filtering
```sql
--- The general rule of thumb is to create an index for columns that is used in:
--- WHERE
--- JOIN ... ON
--- ORDER BY
CREATE INDEX idx_printings_card       ON printings (card_id);
CREATE INDEX idx_card_talents_talent  ON card_talents (talent_id);
CREATE INDEX idx_card_colors_color    ON card_colors (color_id);
CREATE INDEX idx_card_effects_effect  ON card_effects (effect_id);
CREATE INDEX idx_printing_sets_set    ON printing_sets (set_id);
```

## Table for Ownership Management
we need another table to identify which cards i already owned.

# CODE BASE BREAKDOWN

## Server starts
When the server starts, the system will run ``hooks.server.ts`` first. ``hooks.server.ts`` will check if the database is empty. If it is empty, it will search for ``$lib/data/*`` for any json file to import. The system will process each set files and convert them to sql entries that is stored in ``/data`` folder.

## Import Process
On a fresh install, the system will auto import the data from the folder ``$lib/data/fresh_install``. General rule of thumb is that the ``hooks.server.ts`` will activate the functions in ``$lib/server/import.ts`` to process the data from ``fresh_install`` folder where all the pre-configured card data is in. the ``import.ts`` script will call the ``table.ts`` where all the supporting function to create data in the sqlite3 is in.

## UI Process
When the home page first loads, the front end will try to query the database for all the printing details to be shown on screen. This is done through ``+page.svelte`` for the client side request and ``+page.server.ts`` for the server side response. 

## Navigating Gallery Process
So Navigating the Gallery requires many interations with different files. The affected files are `+page.server.ts` / `+page.svelte` / `CardModal.svelte` / `/api/printings/[printing_id]/+server.ts` / `queries.ts`.
- `+page.server.ts` - this loads the initial gallery cards to show.
- `queries.ts` - the `+page.server.ts` will call this file to run the sql statement to get the data
- `+page.svelte` - the page that loads `+page.server.ts` to display the data
- `/api/printings/[printing_id]/+server.ts` - the route to retrieve all card details to display in the modal.
- `CardModal.svelte` - the modal that calls the `/api/printings/[printing_id]/+server.ts` to display the data.

## Sorting/Filtering Card Data
I've tried sorting purely on client side. The reason why we tried this is because we use virtual scrolling which requires to load all the card data into client side to work. The issue with sorting/filtering on client side is that the server has to send all the meta data over to the client side for processing. This gets very complex as it scales. This means that the DisplayCard data has to scale accordingly and alot of additional meta data that is not required for display is also extracted. Therefore, using sql based filtering would be the better approach while thinking about scale. So this means DisplayCard can stay as is and all we need to do is send the values to fitler by and sort by to the server and just wait for the server to send over the Display details.

# TODOs
## UI TODOs
- [x] store color hex in colors table.
- [ ] create option to sort by set release date or set number. if set number, then follow order.
- [x] store card images locally in system.
- [ ] display the stats of number of cards released per year and how much memory it consumes and the estimated growth of image sizes.
- [x] Fix sorting issues.
- [x] Remove all references to static js files to load data. e.g. the dropdownlist options etc. this consumes memory.
- [ ] The set number clear all function doesnt work.
- [ ] clean up modal images, too small and should load from local server.
- [ ] CardModal doesnt have color code for Rarity. Add color code using db hex.
- [ ] Add Owned card listing
- [ ] CardModal should show the different art types of that specific card rather then showing them in the gallery. so gallery will just show the latest art work and filter different sets will still show the same card, it shoudlnt show printings. but should show cards in gallery instead. Printings should be within the modal.
- [ ] Allow user to add image to card owned.
- [ ] clean up queries getGallery statement, i think the json string has duplicates. The query string is not very good.

# TODOs
## Framework TODOs
- [] See if want to upgrade t o sveltekit 3, there is substential change in code.