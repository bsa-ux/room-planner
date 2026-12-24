# Room Planner

An interactive room planner that runs in the browser. Arrange furniture on a to-scale 2D floor plan, see where people can walk, try floor and wall finishes, and edit the same room in 3D.

This is a prototype. The furniture, sizes and prices are sample data.

## Run it

Download `index.html` and open it in a modern browser. It is one self-contained file, so it needs no server, install or internet connection.

## Features

- **2D plan:** drag, rotate, recolor, duplicate, line up and space pieces, with undo and redo. Pieces snap to the grid, the walls and each other.
- **3D view:** drag pieces to move them, or look around the room. Jump to the view from above, a student's seat or the front of the room, and save a picture.
- **Walking paths:** green shows floor that people can reach from the door on a path of the chosen width. Orange shows floor that is too tight or cut off. Select a piece to see the route to it and its length. Works in 2D and 3D.
- **Walls:** drag the whiteboard, doors and windows along a wall or across to another one. Add as many as you need.
- **Style:** seven floor patterns, five wall patterns, any color, an accent wall and furniture colors. Compare six ready-made looks side by side in 3D with your own room and furniture.
- **Starting layouts:** small groups, rows, shared tables or an empty room, arranged to face the teaching wall.
- **Layout checks:** overlapping pieces, pieces outside the room, blocked doors, pieces that can't be reached, and wall items that overlap.
- **Item list and price:** updates as you edit, and rounds up to full packs.
- **Save and share:** plans are saved in your browser. Download a plan as a file to open it on another computer, or print it.
- **PDF:** download the final look as a PDF with the 2D plan, the 3D view and an optional page with the furniture list, price and finishes.

## Controls

| Action | How |
|---|---|
| Add a piece | Click it in the list, or drag it into the room |
| Select several | Shift-click, or drag a box around them |
| Select a desk group | Double-click one of its pieces |
| Move | Drag in 2D or 3D, or use the arrow keys (1 in, or 12 in with Shift) |
| Move a whiteboard, door or window | Drag it in the 2D plan, along its wall or to another wall |
| Rotate | Drag the round handle, or press `R` |
| Move without snapping | Hold `Alt` while dragging |
| Duplicate | `Ctrl` or `Cmd` + `D` |
| Delete | `Delete` |
| Undo, redo | `Ctrl` or `Cmd` + `Z`, `Ctrl` or `Cmd` + `Y` |
| Zoom | Scroll, pinch, or use the buttons under the plan |

## Change the code

You need Node.js 18 or later.

```bash
npm install
npm run build
```

The build bundles everything in `src/` into `index.html`, and writes the same file to `public/` for hosting. Don't edit `index.html` in the main folder by hand.

| File | What it holds |
|---|---|
| `src/core.js` | Furniture catalog, geometry, layout checks, walking paths, starting layouts and price totals |
| `src/finishes.js` | Floor and wall patterns, colors and ready-made looks |
| `src/main.js` | 2D editor, panels, dialogs, saving, sharing and printing |
| `src/three-view.js` | 3D view and 3D editing, with furniture models built in code |
| `src/pdf.js` | Small PDF writer used by the PDF download |
| `src/style.css`, `src/index.html` | Styles and page structure |

To use your own furniture, edit the catalog `C` at the top of `src/core.js`. To add a finish or a look, edit `src/finishes.js`. All measurements are in inches.

## Deploy

On Vercel, import the repository and deploy. `vercel.json` already sets the build command and the output folder (`public`), so no project settings are needed.

On any other static host, run `npm run build` and publish the `public` folder.

## Limits

- The walking path check is a planning aid. It is not a building code or accessibility check.
- Rooms are rectangles. Columns, sinks, power outlets and other fixed features aren't supported yet.
- Finishes are drawn patterns, not real product samples, and colors vary between screens.
- The cart is a sample and doesn't connect to a store.
- Furniture models are simple shapes, not manufacturer models.

## Built with

[Three.js](https://threejs.org) for the 3D view and [esbuild](https://esbuild.github.io) for the build.
