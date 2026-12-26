# Semrush seeds for product and brand keywords (Australia database)

Written 2026-11-02. Purpose: source model-level and brand keywords before the product mapping (see the product mapping plan). One line = ONE Keyword Magic search.

## How to export
1. Semrush > Keyword Magic Tool > database **Australia (au)** > paste the seed > Broad match.
2. Filters: **KD 0 to 28**, **Volume 20+** (product models are low volume; we keep 50+ for slots and use 20 to 49 as FAQ and copy wording), All keywords.
3. Export CSV. Name it `<seed>.csv`, for example `ecar-golf-cart.csv`.
4. Save into `01-keyword-research/10-semrush-live-pulls/products/` (create the folder). Do not edit the files; the merge dedupes against the ledger.
5. Tick the box here when a seed is done.

## What the audit found (why these seeds)
- 40+ brands are in the catalogue, but 28 have a brand page. About 25 stocked brands have no page and no keyword export at all.
- Biggest gaps by product count: ECAR 36 products (bank has 2 rows), PRO-Li 18 (none), Stinger 14 (1 row), Kayo 7, Crossfire 7, Tomberlin 6, Apollo 6, Trojan 3.
- PowerBug (6 products) is currently pointed at the Stinger brand page. Check whether it needs its own brand page.
- Yamaha appears twice in the catalogue (one entry without a brand page).

## STEP 1: stocked brands with no page or almost no keywords (highest priority)

### ECAR (36 products)
- [ ] `ecar golf cart`
- [ ] `ecar lithium golf cart`
- [ ] `ecar 627`
- [ ] `ecar magnum`
- [ ] `ecar ikon`
- [ ] `e car golf cart`

### PRO-Li and Trojan batteries (21 products)
- [ ] `pro li lithium battery`
- [ ] `pro li golf cart battery`
- [ ] `trojan golf cart battery`
- [ ] `trojan t-105`
- [ ] `trojan t-875`

### Kayo (7)
- [ ] `kayo go kart`
- [ ] `kayo quad bike`
- [ ] `kayo side by side`
- [ ] `kayo kids quad`
- [ ] `kayo buggy`
- [ ] `kayo s70`
- [ ] `kayo s125`
- [ ] `kayo bull 125`

### Crossfire (7)
- [ ] `crossfire atv`
- [ ] `crossfire utv`
- [ ] `crossfire quad bike`
- [ ] `crossfire side by side`
- [ ] `crossfire 600gt`
- [ ] `crossfire 400gt`
- [ ] `crossfire x600`

### Apollo (6)
- [ ] `apollo quad bike`
- [ ] `apollo rfz`
- [ ] `apollo commander`
- [ ] `apollo blazer`
- [ ] `apollo kids quad bike`

### Tomberlin (6)
- [ ] `tomberlin golf cart`
- [ ] `tomberlin e-merge`
- [ ] `tomberlin revenge`

### Smaller stocked brands (1 to 3 products each)
- [ ] `qod golf buggy`
- [ ] `go skitz`
- [ ] `golf skate caddy`
- [ ] `electric golf board`
- [ ] `crazy kart`
- [ ] `gmx go kart`
- [ ] `concourse golf buggy`
- [ ] `i-motioncaddys`
- [ ] `lester golf cart charger`
- [ ] `mini quad bike`

## STEP 2: brands that have a page but only 1 to 3 keyword rows
- [ ] `stinger golf buggy`
- [ ] `stinger sg`
- [ ] `powerbug golf buggy`
- [ ] `powerbug nx`
- [ ] `tri lite golf buggy`
- [ ] `trilite golf buggy`
- [ ] `smoothy golf buggy`
- [ ] `parmaker golf buggy`
- [ ] `thomson golf buggy`

## STEP 3: model lines (one search each)

### Golf buggies and trolleys
- [ ] `mgi zip navigator`
- [ ] `mgi ai navigator`
- [ ] `mgi zip x3`
- [ ] `mgi zip x5`
- [ ] `mgi ai 500`
- [ ] `mgi e-boost`
- [ ] `stinger sg-4`
- [ ] `stinger sg-5`
- [ ] `stinger sg-3`
- [ ] `powakaddy ct6`
- [ ] `powakaddy micra`
- [ ] `motocaddy m7`
- [ ] `rovic rv1`
- [ ] `big max iq2`
- [ ] `triumph gtx`
- [ ] `clicgear 4.0`
- [ ] `parmaker spirit`

### Golf carts
- [ ] `club car tempo`
- [ ] `club car onward`
- [ ] `club car precedent`
- [ ] `ezgo rxv`
- [ ] `ezgo txt`
- [ ] `yamaha g29`
- [ ] `ecar compass`
- [ ] `ecar a2`

### Off-road
- [ ] `trailmaster cheetah`
- [ ] `trailmaster challenger`
- [ ] `polaris rzr 170`
- [ ] `polaris rzr 200`
- [ ] `polaris rzr pro`
- [ ] `polaris ranger xp 1000`
- [ ] `polaris ranger crew`
- [ ] `polaris ranger 500`
- [ ] `hammerhead mudhead`
- [ ] `hammerhead torpedo`
- [ ] `segway ninebot gokart`
- [ ] `segway villain`
- [ ] `honda pioneer`
- [ ] `kawasaki teryx`
- [ ] `yamaha viking`
- [ ] `kubota rtv`
- [ ] `cfmoto uforce`

## STEP 4: parts and accessories product types (catalogue has 33 of these)
Skip a seed if the bank already holds it (`01-keyword-research/05-parts-accessories` and `raw-buggy-parts.txt`); the merge dedupes anyway.
- [ ] `golf cart mag wheels`
- [ ] `golf cart wheels and tyres`
- [ ] `golf cart steering wheel`
- [ ] `golf cart seat belt kit`
- [ ] `golf cart led light kit`
- [ ] `golf cart bluetooth speaker`
- [ ] `golf cart bag rack`
- [ ] `golf cart grab rail`
- [ ] `golf cart mirror`
- [ ] `golf cart seat covers`
- [ ] `golf cart floor mat`
- [ ] `golf cart phone holder`
- [ ] `golf cart umbrella holder`
- [ ] `golf cart esky bracket`
- [ ] `golf buggy cooler bag`
- [ ] `golf buggy sand bottle`
- [ ] `golf buggy travel bag`
- [ ] `golf cart charger`
- [ ] `golf buggy seat`

## After the exports
1. Merge into the ledger, deduped on normalised keywords (word order, plurals) against every page, FAQ, blog post and support row.
2. Re-run the probe: how many products get a free model keyword at 50+ searches.
3. Build the draft product map in `docs/` (nothing goes live) for review.
