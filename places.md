# Places of the game

`places.bin` contains data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The names of shops are invented.

It holds the places in map metres (x east, z south, true scale), so it survives a new scale. The stopping spots and the ways to them belong to the built map: export them again after a new one. Read it with `readPlaces()` of `world/places.ts`. The game reads it at the start, together with `roads.bin`, to keep parked cars off the stopping spots and the ways to them (`world/keepClear.ts`). Nothing else uses it yet.

Rebuild from `malta/` with the same extract as the installed map:

```sh
.venv/bin/python -I pipeline/places/collect.py data/raw/malta.osm.pbf ../docs/notes/research/places /tmp/places.json
node pipeline/places/export.mjs /tmp/places.json ../docs/notes/research/places
```

The second step tries to drive to and from every place, which takes about four minutes the first time. It keeps what it found in `/tmp/places.spots.json`. Delete that file after a new map. `/tmp/places.json` holds the names of real businesses, only to compare: do not commit it.

- **Which places open and what they are called** is decided in `pipeline/places/names.mjs`. `propose.mjs` suggests a spread.
- **IDs never change**, also when a place opens or closes, because saves may name them.
- Lists to read are in [`docs/notes/research/places/`](../../docs/notes/research/places/README.md).
