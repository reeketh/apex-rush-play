# Traffic rules for Malta

`traffic.bin` contains data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under the [Open Database License 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The map credits remain visible in the game and explorer.

Rebuild from the **same extract** as the installed map, from `malta/`.

```sh
.venv/bin/python -I pipeline/traffic.py data/raw/malta.osm.pbf public/world/roads.bin public/traffic.bin
```

The export matches directed geometry, names and junctions. It refuses to write a partial match. Check its report before replacing the file after a map update. The gzip pack carries a format version and the length and Adler-32 checksum of the decompressed graph. Recompressing the same map is harmless.

The graph and its edge numbers are unchanged. Speeds are in km/h. Unposted defaults use road kind and a town estimate of at least three residential or living-street edge centres within 200 map metres. An unmarked lane count defaults to one lane each permitted way. A mapped single lane on a two-way road is shared. Vehicle-specific access takes precedence over general access. The GPS exceptions for trapped one-way streets do not apply to traffic.

A junction group joins paved intersections connected by a road shorter than 12 map metres. A sign belongs to an incoming edge end. Keep its distance before that end, including any intervening changes of road name or width. The crossing flag distinguishes mid-road lights. Those include `highway=crossing` with `crossing=traffic_signals`, where the map stands poles too. Detached lights are inferred only at a junction within 10 m. Never apply a cycleway sign to an adjacent road. When a stop faces against one-way travel, use the legal approach. A turn across a connecting way needs the preceding edges as well as the final junction.
