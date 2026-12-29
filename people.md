# Where people walk

`people.bin` contains data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The map credits remain visible in the game and explorer.

It holds footways, pedestrian streets, steps, squares and zebra crossings, in map metres with a unit of 20 cm. `world/footways.ts` reads it. Field paths are left out, and so is whatever is private, indoors, in a tunnel or on a bridge. Pavements beside a road are not in it: the game knows them from the road graph, and finds the strip beside any other road from its edge and the walls (`game/walking.ts`).

Rebuild from `malta/` with the same extract as the installed map, and again after a new map, because the ways are cut at the houses that it has:

```sh
.venv/bin/python -I pipeline/people.py data/raw/malta.osm.pbf public/world public/people.bin
```
