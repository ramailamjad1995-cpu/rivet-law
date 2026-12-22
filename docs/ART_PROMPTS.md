# Rivet Law art prompts

65 prompts for ChatGPT image generation. Each block is complete: copy it as it is.

## How to use

| Step | Do this |
|---|---|
| 1 | Run the style sheet prompt first. Redo it until you like it. |
| 2 | Attach the style sheet to every later prompt and add "Match the attached style exactly". |
| 3 | Make one asset per message. |
| 4 | If a sheet has the wrong number of cells, ask for that one pose or icon alone, then place it by hand. |
| 5 | Check that transparent files really are transparent. If not, ask again for "transparent background, PNG with alpha". |
| 6 | Resize to the final size below and save under `assets/` with the file name shown. |

The requested canvas is always square, 3:2 or 2:3. "Final size" is what to crop or resize to afterwards. Very wide pictures need an extended canvas or a crop.

The game does not load these files yet. It still draws everything in code. The names, sizes and slices below are the plan for wiring them in.

## 1. Style sheet

Make this first. Attach it to every later prompt so all the art matches.

### `ref/style-sheet.png`

Final size: reference only.

```text
Landscape image, 1536x1024. A character and prop line-up on a plain dark indigo background: one gang member in a purple armored jacket with a glowing cyan visor and pink helmet, one heavy gang member in blue armor with a yellow helmet and cyan visor, one factory worker in an orange hard hat and bright yellow-green hi-vis vest, one round pink security drone with a single glowing eye, one chunky pink and yellow toy-like blaster, one orange cargo crate with white edging. All shown front-on at the same scale, evenly spaced, none overlapping. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

## 2. Brand and full-screen art

### `brand/logo.png`

Final size: 1200 x 400.

```text
Landscape image, 1536x1024. Game logo with exactly two words on one line: "RIVET LAW". RIVET is solid yellow #FFE600 and LAW is white. Both have a thick hot pink #FF2E97 outline and a soft pink neon glow. Heavy, wide, squared-off arcade lettering with small cut corners. The dot of the letter I is a hexagonal rivet head. The spelling must be exactly R-I-V-E-T L-A-W. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No other text and no watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `brand/app-icon.png`

Final size: 1024 x 1024.

```text
Square image, 1024x1024. App icon: the front of a hero police helmet, hot pink with a glowing cyan visor and a yellow hexagonal rivet badge on the forehead, large and centered, over a violet to indigo gradient with a few city light streaks. Must read clearly at 60 pixels. Square corners, do not round them. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `bg/splash.png`

Final size: 2796 x 1290, keep the subject in the middle 60%.

```text
Landscape image, 1536x1024. Splash screen: a neon megacity street at night seen from the middle of an empty maglev track that runs to a vanishing point in the center. Tall dark towers with pink and cyan edge lights on both sides, a huge striped yellow-to-pink neon moon low behind them, small flying traffic lights. A lone hero officer seen from behind stands small at the lower right, holding a chunky toy-like blaster pointed at the ground. Keep the upper middle calm and dark so a logo can sit there. Important things stay away from the outer 12% on the left and right, because phones crop it. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `bg/menu.png`

Final size: 2796 x 1290.

```text
Landscape image, 1536x1024. Main menu background: inside a police garage in a cyberpunk city, looking out through a wide open door at a neon skyline. Left half is dark, simple and low contrast for a title and a Play button. Right half has faint shelves and tool racks. Soft violet light, a little haze. No people. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `bg/results-win.png`

Final size: 2796 x 1290.

```text
Landscape image, 1536x1024. Victory background: a rooftop at night above a neon city with the lights coming back on, cyan and yellow light beams crossing the sky, a little confetti. Dark and quiet in the lower two thirds so panels can sit on top. No people. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `bg/results-lose.png`

Final size: 2796 x 1290.

```text
Landscape image, 1536x1024. Defeat background: a rainy neon alley with a dropped yellow police badge glowing on the wet ground in the lower left, pink sign light reflected in puddles. Moody but not scary. Dark and quiet elsewhere so panels can sit on top. No people. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `cards/d1.png`

Final size: 480 x 300.

```text
Landscape image, 1536x1024. Stage select picture for "Neon Foundry" (do not write the name): a foundry hall with glowing pink walls, orange pillars, hanging lamps and a blue polished floor. One strong focal point in the center, simple shapes, readable at 150 pixels wide. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `cards/d2.png`

Final size: 480 x 300.

```text
Landscape image, 1536x1024. Stage select picture for "Maglev Yard" (do not write the name): a rail yard at night with parked cargo wagons, cyan rails and a huge striped neon moon. One strong focal point in the center, simple shapes, readable at 150 pixels wide. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `cards/d3.png`

Final size: 480 x 300.

```text
Landscape image, 1536x1024. Stage select picture for "Plasma Core" (do not write the name): a reactor hall with a stream of glowing pink plasma down the middle and a giant four-legged gantry robot in the distance. One strong focal point in the center, simple shapes, readable at 150 pixels wide. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `cards/patrol.png`

Final size: 480 x 300.

```text
Landscape image, 1536x1024. Stage select picture for "Night Patrol" (do not write the name): an endless straight neon avenue seen from low down, repeating pink and cyan arches vanishing into the distance. One strong focal point in the center, simple shapes, readable at 150 pixels wide. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

## 3. Menu slices (9-slice)

Ask for flat, empty shapes. The corners stay fixed and the middle stretches, so nothing may be drawn in the middle.

### `ui/panel.png`

Final size: 384 x 384. Slices: 96 px on each side.

```text
Square image, 1024x1024. One empty game menu panel. Rectangle with the top-left and bottom-right corners cut at 45 degrees and the other two corners square. Fill is flat deep indigo #1C0E50. Even violet #5A3BD0 border. A tiny hexagonal rivet in each square corner. The center and all four edges must be perfectly flat and uniform so the image can be stretched as a 9-slice. All detail stays inside the four corner areas. Perfectly straight, front-on, symmetrical in thickness, filling the image apart from the margin. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `ui/panel-selected.png`

Final size: 384 x 384. Slices: 96 px on each side.

```text
Square image, 1024x1024. One empty game menu panel, selected state. Rectangle with the top-left and bottom-right corners cut at 45 degrees and the other two corners square. Fill is flat dark teal #143F52. Even bright lime #3DFF9A border. A tiny hexagonal rivet in each square corner. The center and all four edges must be perfectly flat and uniform so the image can be stretched as a 9-slice. All detail stays inside the four corner areas. Perfectly straight, front-on, symmetrical in thickness, filling the image apart from the margin. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `ui/button-primary.png`

Final size: 384 x 144. Slices: 48 px on each side.

```text
Landscape image, 1536x1024. One empty wide game button for the main action state, about 8:3 in proportion. Rectangle with the top-left and bottom-right corners cut at 45 degrees. Flat bright yellow #FFE600 fill, even pale cream #FFF9B0 border, one thin lighter line just inside the top edge. The center and all four edges must be perfectly flat and uniform so the image can be stretched as a 9-slice. All detail stays inside the four corner areas. Perfectly straight, front-on, symmetrical in thickness, filling the image apart from the margin. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `ui/button-secondary.png`

Final size: 384 x 144. Slices: 48 px on each side.

```text
Landscape image, 1536x1024. One empty wide game button for the normal state, about 8:3 in proportion. Rectangle with the top-left and bottom-right corners cut at 45 degrees. Flat indigo #2A1670 fill, even cyan #19E3FF border, one thin lighter line just inside the top edge. The center and all four edges must be perfectly flat and uniform so the image can be stretched as a 9-slice. All detail stays inside the four corner areas. Perfectly straight, front-on, symmetrical in thickness, filling the image apart from the margin. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `ui/button-store.png`

Final size: 384 x 144. Slices: 48 px on each side.

```text
Landscape image, 1536x1024. One empty wide game button for the store state, about 8:3 in proportion. Rectangle with the top-left and bottom-right corners cut at 45 degrees. Flat hot pink #E3147C fill, even light pink #FFB3D8 border, one thin lighter line just inside the top edge. The center and all four edges must be perfectly flat and uniform so the image can be stretched as a 9-slice. All detail stays inside the four corner areas. Perfectly straight, front-on, symmetrical in thickness, filling the image apart from the margin. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `ui/button-disabled.png`

Final size: 384 x 144. Slices: 48 px on each side.

```text
Landscape image, 1536x1024. One empty wide game button for the switched-off state, about 8:3 in proportion. Rectangle with the top-left and bottom-right corners cut at 45 degrees. Flat very dark indigo #1A0F42 fill, even dull violet #4A3A80 border, one thin lighter line just inside the top edge. The center and all four edges must be perfectly flat and uniform so the image can be stretched as a 9-slice. All detail stays inside the four corner areas. Perfectly straight, front-on, symmetrical in thickness, filling the image apart from the margin. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `ui/bar.png`

Final size: two strips, 256 x 32 each. Slices: 16 px left and right.

```text
Landscape image, 1536x1024. Two separate horizontal progress bar parts, stacked with a wide gap. Top: an empty dark trough #0D0630 with an even violet border and small cut corners. Bottom: a solid cyan #19E3FF fill strip with one thin white highlight line and the same cut corners. Both perfectly flat and even along their length so they can be stretched sideways. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `ui/reload-button.png`

Final size: two images, 288 x 288 each.

```text
Landscape image, 1536x1024. Two versions of one large thumb button for a touch screen, side by side with a wide gap, same size and shape: a square with the top-left and bottom-right corners cut at 45 degrees and one single upright cartridge symbol in the middle. Left version is yellow #FFE600 with a cream border. Right version is hot pink #FF2E97 with a white border. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

## 4. Icon sheets

Cut each sheet into equal cells. Final icon size is 128 x 128.

### `icons/system.png`

Final size: 12 icons, 128 x 128 each. Slices: 4 columns x 3 rows.

```text
Landscape image, 1536x1024. Icon sheet: exactly 12 separate icons in a strict grid of 4 columns and 3 rows, equal cells, each icon centered in its cell with wide empty space around it, all the same visual size and line thickness. Reading left to right, top to bottom: 1) yellow hexagonal bolt, the game currency; 2) yellow five-point star; 3) cyan rank chevron badge; 4) pink heart, a life; 5) empty grey heart outline, a lost life; 6) cyan riot shield; 7) gear wheel, settings; 8) clipboard with a tick, contracts; 9) shopping bag, shop; 10) blaster silhouette, weapons; 11) play triangle; 12) two pause bars. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `icons/mods.png`

Final size: 8 icons, 128 x 128 each. Slices: 4 columns x 2 rows.

```text
Landscape image, 1536x1024. Icon sheet: exactly 8 separate icons in a strict grid of 4 columns and 2 rows, equal cells, each icon centered in its cell with wide empty space around it, all the same visual size and line thickness. Reading left to right, top to bottom: 1) tall magazine with extra rounds, Deep mag; 2) cyan riot shield, Riot shield; 3) lightning bolt that splits in two, Arc rounds; 4) radio waves with a slash, Signal jammer; 5) computer chip with a hexagonal bolt on it, Bounty chip; 6) glowing hot round with a flame, Hot loads; 7) pink adhesive bandage with a heart, Med patch; 8) round scope reticle, Smart scope. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `icons/gear.png`

Final size: 6 icons, 128 x 128 each. Slices: 3 columns x 2 rows.

```text
Landscape image, 1536x1024. Icon sheet: exactly 6 separate icons in a strict grid of 3 columns and 2 rows, equal cells, each icon centered in its cell with wide empty space around it, all the same visual size and line thickness. Reading left to right, top to bottom: 1) large magazine, Big magazine; 2) armored hard hat, Hard hat; 3) steady gloved hand, Steady hands; 4) heavy round with a weight shape, Heavy rounds; 5) rivet gun with a wrench, Rivet gun tune-up; 6) horseshoe magnet pulling yellow hexagonal bolts, Bolt magnet. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `icons/boosters.png`

Final size: 4 icons, 128 x 128 each. Slices: 2 columns x 2 rows.

```text
Square image, 1024x1024. Icon sheet: exactly 4 separate icons in a strict grid of 2 columns and 2 rows, equal cells, each icon centered in its cell with wide empty space around it, all the same visual size and line thickness. Reading left to right, top to bottom: 1) blaster with speed lines, Hot start; 2) spare hexagonal nut with a small heart, Spare nut; 3) burning fuse with a snail-shaped flame, Slow fuse; 4) a burst of yellow hexagonal bolts, Bolt rush. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

## 5. Weapons

Side view for the menus, back view for play. Use the pink, yellow and white base colors: the game recolors skins from these.

### `weapons/deputy-side.png`

Final size: 660 x 360.

```text
Landscape image, 1536x1024. One toy-like sci-fi blaster in exact side view, barrel pointing right: a compact balanced sidearm with one short barrel. Body hot pink #FF3D9A, grip and barrel yellow #FFE14D, trim white, one small cyan light strip. Chunky and exaggerated, clearly a cartoon gadget. Centered and filling most of the width. No hand. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `weapons/hornet-side.png`

Final size: 660 x 360.

```text
Landscape image, 1536x1024. One toy-like sci-fi blaster in exact side view, barrel pointing right: a sidearm with two slim barrels side by side and a round drum magazine. Body hot pink #FF3D9A, grip and barrel yellow #FFE14D, trim white, one small cyan light strip. Chunky and exaggerated, clearly a cartoon gadget. Centered and filling most of the width. No hand. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `weapons/breaker-side.png`

Final size: 660 x 360.

```text
Landscape image, 1536x1024. One toy-like sci-fi blaster in exact side view, barrel pointing right: a short, very wide blaster with a flared bell-shaped muzzle and three cooling slots. Body hot pink #FF3D9A, grip and barrel yellow #FFE14D, trim white, one small cyan light strip. Chunky and exaggerated, clearly a cartoon gadget. Centered and filling most of the width. No hand. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `weapons/arc-side.png`

Final size: 660 x 360.

```text
Landscape image, 1536x1024. One toy-like sci-fi blaster in exact side view, barrel pointing right: a blaster with two long prongs, copper-style coils between them and a glowing cyan orb at the tip. Body hot pink #FF3D9A, grip and barrel yellow #FFE14D, trim white, one small cyan light strip. Chunky and exaggerated, clearly a cartoon gadget. Centered and filling most of the width. No hand. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `weapons/judge-side.png`

Final size: 660 x 360.

```text
Landscape image, 1536x1024. One toy-like sci-fi blaster in exact side view, barrel pointing right: a long-barrel precision blaster with a large scope on top. Body hot pink #FF3D9A, grip and barrel yellow #FFE14D, trim white, one small cyan light strip. Chunky and exaggerated, clearly a cartoon gadget. Centered and filling most of the width. No hand. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `weapons/deputy-play.png`

Final size: 400 x 800, pivot at bottom center.

```text
Portrait image, 1024x1536. One toy-like sci-fi blaster seen from directly behind and slightly above, as held by the player, barrel pointing straight up the image: a compact balanced sidearm with one short barrel. Left-right symmetrical. Body hot pink #FF3D9A, side grips and barrel yellow #FFE14D, trim white. The back end is cut off cleanly at the bottom edge of the object. No hand, no arm, no muzzle flash. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `weapons/hornet-play.png`

Final size: 400 x 800, pivot at bottom center.

```text
Portrait image, 1024x1536. One toy-like sci-fi blaster seen from directly behind and slightly above, as held by the player, barrel pointing straight up the image: a sidearm with two slim barrels side by side and a round drum magazine. Left-right symmetrical. Body hot pink #FF3D9A, side grips and barrel yellow #FFE14D, trim white. The back end is cut off cleanly at the bottom edge of the object. No hand, no arm, no muzzle flash. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `weapons/breaker-play.png`

Final size: 400 x 800, pivot at bottom center.

```text
Portrait image, 1024x1536. One toy-like sci-fi blaster seen from directly behind and slightly above, as held by the player, barrel pointing straight up the image: a short, very wide blaster with a flared bell-shaped muzzle and three cooling slots. Left-right symmetrical. Body hot pink #FF3D9A, side grips and barrel yellow #FFE14D, trim white. The back end is cut off cleanly at the bottom edge of the object. No hand, no arm, no muzzle flash. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `weapons/arc-play.png`

Final size: 400 x 800, pivot at bottom center.

```text
Portrait image, 1024x1536. One toy-like sci-fi blaster seen from directly behind and slightly above, as held by the player, barrel pointing straight up the image: a blaster with two long prongs, copper-style coils between them and a glowing cyan orb at the tip. Left-right symmetrical. Body hot pink #FF3D9A, side grips and barrel yellow #FFE14D, trim white. The back end is cut off cleanly at the bottom edge of the object. No hand, no arm, no muzzle flash. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `weapons/judge-play.png`

Final size: 400 x 800, pivot at bottom center.

```text
Portrait image, 1024x1536. One toy-like sci-fi blaster seen from directly behind and slightly above, as held by the player, barrel pointing straight up the image: a long-barrel precision blaster with a large scope on top. Left-right symmetrical. Body hot pink #FF3D9A, side grips and barrel yellow #FFE14D, trim white. The back end is cut off cleanly at the bottom edge of the object. No hand, no arm, no muzzle flash. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

## 6. Characters

Each pose becomes one sprite, 512 x 768, feet on the same baseline 32 px from the bottom, facing the viewer. Head center must be at about 86% of the body height: that is where the game checks clean shots.

### `chars/thug.png`

Final size: 6 sprites, 512 x 768 each. Slices: 3 columns x 2 rows.

```text
Landscape image, 1536x1024. Sprite sheet with exactly 6 separate full-body poses of the same character in a strict grid of 3 columns and 2 rows, equal cells, same scale, feet on the same baseline in each row, wide gaps, nothing overlapping. The character: a Cinder Gang member, purple armored jacket with a hot pink chest panel, dark indigo boots, belt with a yellow buckle, hot pink helmet with a small white top light, dark face mask and one wide glowing cyan visor instead of eyes. Holds a small orange toy-like blaster. The character is about four and a half heads tall. Every pose faces the viewer. Poses, left to right, top to bottom: 1) standing, blaster aimed at the viewer; 2) same as 1 with a yellow star-shaped muzzle flash; 3) walking, left leg forward; 4) walking, right leg forward; 5) knocked back, arms flung wide; 6) tumbling backward, visor switched off, comic stars around the head. The face, outfit and proportions are identical in every pose. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `chars/brute.png`

Final size: 6 sprites, 512 x 768 each. Slices: 3 columns x 2 rows.

```text
Landscape image, 1536x1024. Sprite sheet with exactly 6 separate full-body poses of the same character in a strict grid of 3 columns and 2 rows, equal cells, same scale, feet on the same baseline in each row, wide gaps, nothing overlapping. The character: a big heavy Cinder Gang member, wide shoulders, bright blue armor with three white chest stripes, orange fuel tank on the back, large yellow box-shaped helmet with a glowing cyan slit, carrying a fat hot pink cannon at the hip. The character is about four and a half heads tall. Every pose faces the viewer. Poses, left to right, top to bottom: 1) standing, cannon aimed at the viewer; 2) same as 1 with a big yellow muzzle flash; 3) stomping forward, left leg; 4) stomping forward, right leg; 5) armor cracked, leaning back from a hit; 6) falling backward, helmet light off. The face, outfit and proportions are identical in every pose. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `chars/lobber.png`

Final size: 5 sprites, 512 x 768 each. Slices: 3 columns x 2 rows.

```text
Landscape image, 1536x1024. Sprite sheet with exactly 5 separate full-body poses of the same character in a strict grid of 3 columns and 2 rows, equal cells, same scale, feet on the same baseline in each row, wide gaps, nothing overlapping. The character: a skinny Cinder Gang member who throws slag, green jacket with a yellow strap, orange trousers, yellow flat cap, pink scarf over the mouth, one glowing yellow visor. The character is about four and a half heads tall. Every pose faces the viewer. Poses, left to right, top to bottom: 1) standing, right arm raised holding a glowing pink ball; 2) arm wound far back ready to throw, ball glowing brighter; 3) arm forward just after the throw, hand empty; 4) knocked back, arms flung wide; 5) tumbling backward, visor switched off. The face, outfit and proportions are identical in every pose. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `chars/worker.png`

Final size: 5 sprites, 512 x 768 each. Slices: 3 columns x 2 rows.

```text
Landscape image, 1536x1024. Sprite sheet with exactly 5 separate full-body poses of the same character in a strict grid of 3 columns and 2 rows, equal cells, same scale, feet on the same baseline in each row, wide gaps, nothing overlapping. The character: a friendly factory worker who must be protected, orange hard hat, very bright yellow-green hi-vis vest with silver stripes over a blue boiler suit, brown boots, open friendly face with big eyes. No visor, no weapon, no pink or purple anywhere, so nobody mistakes the worker for the gang. The character is about four and a half heads tall. Every pose faces the viewer. Poses, left to right, top to bottom: 1) running to the right, left leg forward; 2) running to the right, right leg forward; 3) standing with both hands raised, worried; 4) crouching with hands over the hard hat; 5) cheering with both arms up, big smile. The face, outfit and proportions are identical in every pose. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `chars/drone.png`

Final size: 3 sprites, 512 x 384 each. Slices: 3 columns x 1 row.

```text
Landscape image, 1536x1024. Sprite sheet with exactly 3 separate versions of the same flying drone in one row, equal cells, same scale, wide gaps. The drone: a round hot pink body with a white ring around one large eye, a violet crossbar with a small yellow rotor pod at each end, two tiny violet feet, facing the viewer. 1) eye glowing soft red, rotors blurred; 2) eye very bright, about to fire; 3) cracked and dark with small sparks. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

## 7. Boss: Gantry Warden

Separate parts on purpose. The game moves the legs, opens the vents and shows damage on its own.

### `boss/cab.png`

Final size: 1536 x 960.

```text
Landscape image, 1536x1024. The body of a giant walking gantry crane robot, front view, perfectly symmetrical, without legs: a wide armored cab about 1.6 times as wide as tall with sloped upper corners, yellow to orange panels with rivets, a pink and white hazard stripe along the bottom edge, two round headlight eyes near the top corners. Leave three identical empty round dark sockets in a horizontal row across the lower half, evenly spaced, and one closed square violet hatch in the upper center. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `boss/vent.png`

Final size: 3 images, 384 x 384 each. Slices: 3 columns x 1 row.

```text
Landscape image, 1536x1024. Exactly 3 separate states of the same round machine vent, in one row, equal cells, same size: 1) closed, blue shutters with three horizontal bars; 2) open, glowing bright lime green, clearly the thing to shoot; 3) broken, dark indigo with bent shutters and small pink sparks. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `boss/core.png`

Final size: 2 images, 512 x 512 each. Slices: 2 columns x 1 row.

```text
Landscape image, 1536x1024. Exactly 2 separate states of the same square machine hatch, side by side, equal size: 1) closed violet armored doors with one white rivet in the middle; 2) doors open, showing a large glowing hot pink and white energy core. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `boss/leg.png`

Final size: 3 parts. Slices: 3 columns x 1 row.

```text
Landscape image, 1536x1024. Exactly 3 separate robot leg parts, laid out in a row with wide gaps: 1) a straight upper leg, violet with a white pipe down the middle, drawn perfectly vertical; 2) a straight lower leg, violet, drawn perfectly vertical; 3) a flat yellow foot pad seen from the front. Add a round hot pink joint disc at the top end of part 2. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

## 8. Stages

Tiles repeat, so check the seams: put two copies side by side before accepting one.

### `env/d1-wall.png`

Final size: 1024 x 1024 tile. Slices: repeats left to right.

```text
Square image, 1024x1024. Seamless wall texture for "Neon Foundry" (do not write the name): hot pink and violet metal panels, one row of cyan windows near the top, one cyan pipe and one thin yellow pipe running straight across. Seen perfectly flat and front-on, no perspective, even lighting. The left edge must continue exactly into the right edge. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/d1-floor.png`

Final size: 1024 x 1024 tile. Slices: repeats both ways.

```text
Square image, 1024x1024. Seamless floor texture for "Neon Foundry" (do not write the name): polished deep blue metal plates with thin glowing cyan seams. Seen straight from above, no perspective, even lighting, low contrast so characters stand out on top. All four edges must tile perfectly. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/d2-wall.png`

Final size: 1024 x 1024 tile. Slices: repeats left to right.

```text
Square image, 1024x1024. Seamless wall texture for "Maglev Yard" (do not write the name): stacked cargo containers in dark blue, violet and magenta with cyan edge lights. Seen perfectly flat and front-on, no perspective, even lighting. The left edge must continue exactly into the right edge. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/d2-floor.png`

Final size: 1024 x 1024 tile. Slices: repeats both ways.

```text
Square image, 1024x1024. Seamless floor texture for "Maglev Yard" (do not write the name): dark teal gravel and concrete with small puddles that reflect pink light. Seen straight from above, no perspective, even lighting, low contrast so characters stand out on top. All four edges must tile perfectly. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/d3-wall.png`

Final size: 1024 x 1024 tile. Slices: repeats left to right.

```text
Square image, 1024x1024. Seamless wall texture for "Plasma Core" (do not write the name): dark red and violet reactor armor, one row of bright yellow windows near the top, thick pink energy cables running straight across. Seen perfectly flat and front-on, no perspective, even lighting. The left edge must continue exactly into the right edge. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/d3-floor.png`

Final size: 1024 x 1024 tile. Slices: repeats both ways.

```text
Square image, 1024x1024. Seamless floor texture for "Plasma Core" (do not write the name): violet metal grating with glowing pink light below. Seen straight from above, no perspective, even lighting, low contrast so characters stand out on top. All four edges must tile perfectly. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Fill the whole image edge to edge, no border. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/skyline.png`

Final size: 3072 x 768.

```text
Landscape image, 1536x1024. Wide layer of dark cyberpunk towers in violet, navy and magenta with thin cyan, pink and yellow edge lights and a few tall striped chimneys. All buildings stand on one flat, straight bottom line. Nothing in the sky. The left edge must continue into the right edge. The sky area is transparent. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/moon.png`

Final size: 768 x 768.

```text
Square image, 1024x1024. A huge round neon moon, smooth gradient from yellow #FFE600 at the top to hot pink #FF2E97 at the bottom, with five horizontal gaps cut through the lower half that get thicker toward the bottom. Perfect circle, front-on. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/crate.png`

Final size: 512 x 512.

```text
Square image, 1024x1024. One game prop: an orange cargo crate, exact front view, square, white metal edging and one diagonal brace. No perspective distortion, a single object, centered. It is used as cover, so its outline must be simple and solid. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/drum.png`

Final size: 384 x 512.

```text
Portrait image, 1024x1536. One game prop: a cyan-blue metal drum, front view with the top rim just visible, two white bands and a small pink blank label. No perspective distortion, a single object, centered. It is used as cover, so its outline must be simple and solid. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/pillar.png`

Final size: 384 x 1536.

```text
Portrait image, 1024x1536. One game prop: a tall yellow-orange support pillar, exact front view, straight sides, one darker stripe down the middle, one pink band near the bottom. No perspective distortion, a single object, centered. It is used as cover, so its outline must be simple and solid. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/container.png`

Final size: 512 x 1024.

```text
Portrait image, 1024x1536. One game prop: a lime green container standing on an orange crate, exact front view, straight sides. No perspective distortion, a single object, centered. It is used as cover, so its outline must be simple and solid. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/fence.png`

Final size: 768 x 768.

```text
Square image, 1024x1024. One game prop: a wire mesh fence panel with a hot pink frame and one small blank yellow plate, exact front view, see-through mesh. No perspective distortion, a single object, centered. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/wagon.png`

Final size: 1024 x 1024.

```text
Square image, 1024x1024. One game prop: the front of a magenta maglev cargo wagon, exact front view, white vertical ribs, yellow wheel hubs. No perspective distortion, a single object, centered. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/lamp.png`

Final size: 512 x 384.

```text
Landscape image, 1536x1024. One game prop: a hanging cone lamp with a hot pink shade and a warm glowing bulb, front view, short cable at the top. No perspective distortion, a single object, centered. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/floodlight.png`

Final size: 512 x 1536.

```text
Portrait image, 1024x1536. One game prop: a tall pink steel floodlight mast with three square white lamps on a violet bar at the top, front view. No perspective distortion, a single object, centered. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `env/ladle.png`

Final size: 768 x 768.

```text
Square image, 1024x1024. One game prop: a hanging violet foundry bucket full of glowing pink plasma, front view, two chains at the top. No perspective distortion, a single object, centered. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

## 9. Pickups and effects

### `fx/pickups.png`

Final size: 2 images, 384 x 384 each. Slices: 2 columns x 1 row.

```text
Landscape image, 1536x1024. Exactly 2 separate floating supply boxes, side by side, same size, front view, rounded square cases with a glowing lime outline: 1) white case with a large hot pink heart, an extra life; 2) yellow case with three round lights in pink, cyan and lime, the rivet gun power-up. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `fx/projectiles.png`

Final size: 2 images, 256 x 256 each. Slices: 2 columns x 1 row.

```text
Landscape image, 1536x1024. Exactly 2 separate projectiles, side by side, same size: 1) a round blob of glowing hot pink slag with a white highlight; 2) a chunky cyan rivet with a yellow head, pointing up. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `fx/muzzle.png`

Final size: 4 frames, 256 x 256 each. Slices: 4 columns x 1 row.

```text
Landscape image, 1536x1024. Animation strip with exactly 4 frames in one row, equal cells: a cartoon star-shaped muzzle flash that starts small and white, grows to a full yellow star, opens into a ring, then breaks into a few sparks. Each frame centered in its cell. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `fx/hit.png`

Final size: 6 frames, 256 x 256 each. Slices: 3 columns x 2 rows.

```text
Landscape image, 1536x1024. Animation sheet with exactly 6 frames in 3 columns and 2 rows, equal cells: a cartoon hit burst made of pink, yellow, cyan and lime confetti pieces that expands from the center and fades out. Bright and playful. Each frame centered in its cell. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `fx/explosion.png`

Final size: 6 frames, 512 x 512 each. Slices: 3 columns x 2 rows.

```text
Landscape image, 1536x1024. Animation sheet with exactly 6 frames in 3 columns and 2 rows, equal cells: a round cartoon explosion, from a white flash to a pink and yellow puff to violet smoke rings that break up. Each frame centered in its cell. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```

### `fx/arc.png`

Final size: 4 frames, 768 x 192 each. Slices: 1 column x 4 rows.

```text
Landscape image, 1536x1024. Exactly 4 separate horizontal lightning bolts stacked in one column with wide gaps, each a different zigzag shape, cyan with a white center, each running from the far left to the far right of its cell so it can be stretched between two points. Art style: original 2D cartoon game art for a cyberpunk crime-fighter arcade shooter, friendly enough for children. Bold, even, dark indigo outlines (#12062E). Flat cel shading with two tones and one crisp highlight. Bright, over-saturated neon palette: hot pink #FF2E97, cyan #19E3FF, yellow #FFE600, violet #8B3DFF, lime #3DFF9A, deep indigo #1C0E50. Chunky, simple shapes that stay readable at 80 pixels tall. Transparent background (PNG with real alpha, no checkerboard drawn in, no glow or shadow touching the edge). Keep at least 5% empty margin on every side. No text, letters, numbers, logos or watermark. No blood, gore or realistic firearms. Do not copy any existing game, film or brand.
```
