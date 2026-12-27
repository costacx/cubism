# Mini manual

## 1. Make your first cubist picture

Copy the `assets` folder, and replace `scene.js` with this:

```js
import { run, snap } from './stage.js';
import { COL as K, use, plane, facets, disc, brush, iris, stripes, moved } from './cubist.js';

function paint(g, t) {
  use(g);
  // 1. a background of a few big planes
  facets('M0 0L720 0L720 1280L0 1280Z', K.orange, [['M0 0L420 0L0 760Z', K.purple], ['M720 300L720 1280L300 1280Z', K.wine]], 0);
  // 2. a coffee pot: the left side in profile, the right side from the front
  const k = snap(t, 0.2), j = snap(t, 0.5);
  if (k) moved({ dx: (1 - k) * -600 }, () => facets('M360 420L230 470L200 700L80 640L70 690L210 800L190 980L360 1000Z', K.cream, [['M360 420L230 470L300 1000L360 1000Z', K.mint]]));
  if (j) moved({ dx: (1 - j) * 600 }, () => { facets('M360 420L500 450L560 980L360 1000Z', K.blue, [['M440 430L500 450L560 980L470 990Z', K.sky]]); brush('M520 540C680 520 690 820 552 860', 30); });
  // 3. a lid, a band, and one eye that looks at you
  plane('M250 440L300 370L450 380L480 446Z', K.red); disc(372, 350, 26, K.amber);
  plane('M196 860L556 850L562 930L192 940Z', K.amber, { pattern: stripes([K.ink], 46, 0.4, 14) });
  plane('M380 640Q460 540 540 650Q460 730 380 640Z', K.cream); iris(462, 640, 36, K.orange); brush('M370 646Q460 520 550 656', 14);
  // 4. steam
  brush('M330 320C270 260 390 220 330 130', 16); brush('M420 310C370 250 470 200 420 120', 16);
}
run({ paint, dur: 3, sounds: [[0.2, 'thud'], [0.5, 'thud']] });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 0.4 0.7 2`. Render it: `python3 scripts/capture.py FOLDER video`.

The scene is always 720 wide and 1280 tall, with (0, 0) at the top left. Paths are SVG paths with absolute commands (`M L C Q Z`).

## 2. The brushes

| Brush | What it paints |
|---|---|
| `plane(path, color, {line, shade, pattern})` | one painted plane with its outline |
| `facets(path, color, [[path, color], …], line)` | a plane broken into tones |
| `brush(path, width, color, thin)` | a line that swells: brows, lids, noses, steam |
| `outline(path, width)` | an even line |
| `iris(x, y, r, color)` | an eye that looks at you |
| `disc(x, y, r, color)` | a circle |
| `stripes(colors, gap, tilt, width)` · `zigzag(a, b, size)` | patterns for `plane` |
| `letter(ch, x, y, angle, card, ink)` | a letter on its card, cut in two |
| `moved({dx, dy, r, sx, sy, px, py}, fn)` | moves, turns or scales a group around (px, py) |

Timing, from `stage.js`: `ramp(t, start, length)` goes from 0 to 1, `snap` does it with a small bounce, `bump` goes up and back down, `ease` softens.

Sounds: `thud`, `tick`, `pop`, `whoosh`, `chime`, `bell`, `scratch`, `wave`, `blip`, `ring`.

## 3. Turn any subject into cubism

1. Draw it simply in your head from the front. Then from the side.
2. Keep the left half of one and the right half of the other.
3. Move one feature to where it should not be: an ear on the cheek, a handle on the front.
4. Give each half its own temperature: warm and cold.
5. Add one wedge of a second tone to every plane.
6. Redraw the eyes, or whatever looks at the viewer, larger than they should be.

## 4. Prompts to copy

**A portrait**
> Use the cubism skill. Make a vertical 8-second video of an old sailor with a pipe. Left half in profile, right half from the front, one blue eye and one yellow. The planes fly in and build the face, he winks, and the smoke curls. Warm background.

**A product**
> Use the cubism skill. Turn my product (photo attached) into a cubist still life on a table with a bottle and a newspaper. Keep its colours and logo readable. 6 seconds, square, and end with my website.

**A logo**
> Use the cubism skill. Animate my logo in cubist style: each letter arrives on its own painted card, cut in two halves that slip and lock together. 5 seconds, 1920x1080.

**A music visual**
> Use the cubism skill. A guitarist in a cubist style, loopable, 10 seconds. On every beat the two halves of the picture slip and swap colours.

**A still**
> Use the cubism skill. One vertical poster, no animation: a cat on a window sill at night, two different eyes, seven colours at most.

To correct a result, name the plane: "make the left cheek colder", "fewer planes in the background", "the right eye bigger and higher".

## 5. If it does not look right

| You see | Do this |
|---|---|
| A broken mirror | Fewer, bigger planes. Redraw the subject from two sides |
| A flat cartoon | Add wedges with `facets()` and vary line widths with `brush()` |
| A mess of colours | Keep six at most, and more cream and black |
| You cannot tell what it is | Make one half almost realistic |
| It moves like a puppet | Slide and snap whole planes; do not bend them |
