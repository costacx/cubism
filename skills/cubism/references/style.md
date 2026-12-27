# Style reference: cubism

What makes a picture read as cubist, and the numbers behind it. For the brushes and their parameters, see [`MANUAL.md`](../MANUAL.md). All sizes are in scene units (the picture is 720 x 1280).

## 1. Colour planes

**How many.** Count the shapes that have an outline.

| Part | Outlined planes | Tones inside each one |
|---|---|---|
| Background | 5 to 8 | 1 |
| Main figure | 8 to 15 | 3 to 5 |
| Secondary objects | 2 to 4 each | 2 |

**How big.** Three sizes, clearly apart: large (over 300 across), medium (100 to 300) and small (under 100). If most planes are the same size, the picture turns into a mosaic.

**How they are cut.** Wedges are straight and cross the whole plane, from edge to edge. Let one or two of them carry on, in another colour, into the next plane: that line ties the halves together. Avoid wedges that end in the middle, and avoid small parallel slices.

**Which colours.** Choose six from `COL`, plus ink and cream:

| Role | Share of the picture | Example |
|---|---|---|
| Hot family | about 40% | orange, amber, red |
| Cold family | about 35% | sky, blue, mint |
| Deep tone | about 10% | wine, purple or navy |
| Cream, sand or white | about 10% | the resting places |
| Ink | about 5% | lines and pupils |

**Neighbours.** Two planes that touch differ in temperature or clearly in lightness. To check it, look at the frame in grey: neighbours should still be told apart.

**Light.** There is no single lamp. Each plane has its own light side, and the wedge marks it. That is why soft shadows, glows and cast shadows look wrong here.

## 2. Front and side at once

Pick for each part the view that explains it best, then let the views meet.

| Subject | From the side | From the front |
|---|---|---|
| Face | forehead, nose, lips, chin | eyes, far cheek, ear |
| Guitar | the ribs, the thickness | sound hole, strings, bridge |
| Bottle, glass | shoulder and foot | the mouth, as a full circle |
| Table | the leg | the top, tipped up |
| Bird | beak, tail | eye, chest |
| House | the gable | door and windows |

**The seam** is the line both halves share. It zigzags with three or four corners, never straight down, and passes near the centre of the subject. A thick brush line over it, such as a nose, makes the change of view look deliberate.

**The offset.** The halves do not line up perfectly. Between 10 and 30 units of difference in height is enough; more than 60 breaks the figure, so keep that for the moment when it slips apart.

**What stays readable.** One of the halves carries the likeness. If you cover the other half with your hand, you should still know what it is.

## 3. The brush line

| Line | Width | Tips | Use |
|---|---|---|---|
| `outline` | 7 to 11 | even | around planes |
| `outline`, thin | 4 to 6 | even | teeth, frets, labels |
| `brush`, heavy | 15 to 20 | `thin` 0.25 to 0.45 | brows, lids, nose |
| `brush`, light | 7 to 12 | `thin` 0.25 | folds, lashes, smoke, grain |

- **One contrast per feature.** A heavy lid over a light fold. Two heavy lines side by side cancel each other.
- **Curves against corners.** Planes are mostly straight, so features should curve. An eye made of straight lines disappears.
- **Lines may miss.** Let a brush line start a little before the plane or end a little after it. A line that fits exactly looks like a sticker.
- **Coloured lines** only on dark planes, and only one or two: cyan lashes on ink, for example.
- **Ink is not black.** `COL.ink` is a warm brown-black. Pure black looks printed.

## 4. Movement

| Move | When | Length | Looks right if |
|---|---|---|---|
| Slide and snap | first entrance | 0.4 s, 0.13 s between planes | the largest comes first |
| Turn like a card | entrance or change of colours | 0.4 to 0.5 s | the colour changes when the plane is edge-on |
| Slip | the surprise, once | 0.7 s | both halves move in opposite directions |
| Hop | on a beat | 0.3 s | it is small, under 30 units |

Between moves, keep something small alive: an iris that drifts 12 units, a head that tilts one degree. Leave at least one second with no big move, so that the picture can be seen.

## 5. Quick test

1. **Thumbnail:** at 100 pixels tall, can you name the subject?
2. **Grey:** do the neighbours still separate?
3. **Finger:** can you trace the seam from top to bottom?
4. **Count:** fewer than 30 outlined planes?
5. **Mirror:** are the two eyes different in size, height, shape and colour?
