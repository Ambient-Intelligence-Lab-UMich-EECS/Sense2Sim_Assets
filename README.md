# Sense2Sim · 3D Assets

This static site shows every 3D model of the SenseWeaver asset pack, version 2026-11-30. The Sensing World uses this pack. Each model has its own interactive 3D viewer.

- Sensing Universe: https://ambient-intelligence-lab-umich-eecs.github.io/Sense2Sim_Universe/pages/universe/index.html
- Sensing World: https://ambient-intelligence-lab-umich-eecs.github.io/Sense2Sim_Universe/pages/world/index.html#home

## How to use the page

- "Sort by" selects one of two views. **Type** (the default) puts each model in one of five types: Sensors, Devices, Subjects, Objects and Environment, with groups in each type. **Scene** puts the models in the spaces and rooms of the Sensing World. The address keeps the view: `#type/<type>` or `#scene/<space>`. An old link such as `#home` opens the Scene view.
- In the Scene view, click a space tile (Home, Office, Car, and so on) to see its models, sorted by room. The tiles, spaces and rooms have the same names as in the Sensing World. "All" shows all models.
- Type in the search box to find a model by name, room, source, license or author. The search looks in all spaces.
- Drag a model to turn it. Scroll or pinch to zoom. The models turn slowly by themselves.
- Click the name of a model, or the corner button, to open a large viewer. Use the arrow keys to go to the next or previous model. Push Esc to close it.
- Push T to change between night and day.

## Files

| Path | Contents |
| --- | --- |
| `index.html`, `app.js`, `style.css` | The page. No build step is necessary. |
| `assets.json` | One record for each model: `id`, `name`, `space`, `room`, `also_in`, `file`, `bytes`, `sha256`, `triangles`, `size_m` (x, y up, z), `source`, `license`, `author`, `credit`, `page`, `kind` (the type), `group` (the group in the type). `meta` gives the spaces, the rooms, the types (`kinds`), their groups and the counts. |
| `models/<space>/<room>/<id>.glb` | Copies of the pack's `model.glb` files. They use EXT_meshopt_compression and KHR_mesh_quantization. Sizes are in metres. |
| `CREDITS.md` | The source, the license and the credit line of each model. |

## How the types are set

The type tells what the thing is. It does not tell the role that the thing has in one scene. There are five types:

- **Sensors**: Hardware made to sense or measure: it sends or receives the sensing signal, whether a bare part, a board or a whole unit.
- **Devices**: Products and platforms whose main job is not sensing but which carry the sensors or radios a paper uses.
- **Subjects**: Living beings that are sensed: people, body parts, organs and animals.
- **Objects**: Non-living things that are sensed, held or touched.
- **Environment**: The fixed parts that make the setting, where signals travel and reflect.

To find the type of a model, use these questions in this order. The first "yes" gives the type:

1. Is the thing living? Then it is in Subjects.
2. Is the thing made to sense or to measure? Then it is in Sensors.
3. Is the thing a product or a platform that carries sensors? Or is it an electronic thing that a person wears on the body? Then it is in Devices.
4. Is the thing not living, and is it sensed, held or touched? Then it is in Objects.
5. Is the thing a fixed part of the setting? Then it is in Environment.

The list of the types is `tools/board/asset-kinds.json` in the senseweaver-models repository. It gives the type and the group of each model. If a model is not in the list yet, the model gets the type of its slot in the pack (`by_slot` in the same file).

## How the rooms are set

1. If the Sensing World puts the model in one of its rooms, the site uses the room where the World uses the model most.
2. If the World does not use the model, the site sets a room from what the model is (for example, wearables go to Body, radio boards go to Lab bench). One model (a ceiling panel) has no good room. It is in "Other / Shared".

## External files

The page loads only these files from other servers:

- `@google/model-viewer@3.5.0` from cdn.jsdelivr.net (Apache-2.0).
- `meshoptimizer@0.22.0/meshopt_decoder.js` from cdn.jsdelivr.net (MIT). The viewer needs it to decode the compressed meshes.
- The Inter and JetBrains Mono fonts from Google Fonts (SIL Open Font License).

## How to serve it locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000/ in a browser. Do not open `index.html` as a file: the page reads `assets.json` with `fetch`.

## Licenses

All models are CC0-1.0 or CC-BY-4.0. The CC BY 4.0 models show their credit line on their card and in the large viewer. `CREDITS.md` lists all credit lines. The site code is by the Ambient Intelligence Lab, University of Michigan.
