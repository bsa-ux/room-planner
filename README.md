# Room Planner

An interactive room planner that runs in the browser. Arrange furniture on a to-scale 2D floor plan, get instant layout checks, and see the same room in 3D.

This is a prototype. The furniture, sizes and prices are sample data.

## Run it

Download `index.html` and open it in a modern browser. It is one self-contained file, so it needs no server, install or internet connection.

## Features

- **2D plan:** drag, rotate, recolor, duplicate and delete pieces, with undo and redo. Pieces snap to the grid, the walls and each other.
- **3D view:** look around the room, or jump to the view from above, a student's seat or the front of the room. Pieces are moved in the 2D plan.
- **Room setup:** set the width, length, teaching wall, doors and windows.
- **Starting layouts:** small groups, rows, shared tables or an empty room.
- **Layout checks:** overlapping pieces, pieces outside the room, blocked doors, and pieces that can't be reached from the door on a path of the chosen width.
- **Item list and price:** updates as you edit, and rounds up to full packs.
- **Save and print:** plans are saved in your browser only.

## Controls

| Action | How |
|---|---|
| Add a piece | Click it in the list, or drag it into the room |
| Select several | Shift-click, or drag a box around them |
| Select a desk group | Double-click one of its pieces |
| Move | Drag, or use the arrow keys (1 in, or 12 in with Shift) |
| Rotate | Drag the round handle, or press `R` |
| Move without snapping | Hold `Alt` while dragging |
| Duplicate | `Ctrl` or `Cmd` + `D` |
| Delete | `Delete` |
| Undo, redo | `Ctrl` or `Cmd` + `Z`, `Ctrl` or `Cmd` + `Y` |
| Zoom | Scroll, or use the buttons under the plan |

## Change the code

You need Node.js 18 or later.

```bash
npm install
npm run build
```

The build bundles everything in `src/` into `index.html`. Don't edit `index.html` in the main folder by hand.

| File | What it holds |
|---|---|
| `src/core.js` | Furniture catalog, geometry, layout checks, starting layouts and price totals |
| `src/main.js` | 2D editor, panels, dialogs, saving and printing |
| `src/three-view.js` | 3D view, with furniture models built in code |
| `src/style.css`, `src/index.html` | Styles and page structure |

To use your own furniture, edit the catalog `C` at the top of `src/core.js`. All measurements are in inches.

## Limits

- The walking path check is a planning aid. It is not a building code or accessibility check.
- The cart is a sample and doesn't connect to a store.
- Furniture models are simple shapes, not manufacturer models.

## Built with

[Three.js](https://threejs.org) for the 3D view and [esbuild](https://esbuild.github.io) for the build.
