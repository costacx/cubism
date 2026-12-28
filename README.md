# Cubism

**A cubist animation skill for AI agents.** Faces seen from the front and in profile at once, bold colour planes and thick brush lines. All in code: no image generator, no filter, no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="A cubist face builds itself plane by plane, blinks one eye at a time, comes apart and changes colour"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. The background locks together, the two halves of the head fly in from opposite sides, and the features land on them. She waves and closes one eye. In the second row the halves slip apart, and when they meet again hot and cold have changed places. The letter cards turn over for the signature.

## Install

```bash
npx skills add costacx/cubism
```

Or copy `skills/cubism/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the cubism skill. Make a vertical 8-second video of an old sailor with a pipe. Left half in profile, right half from the front, one blue eye and one yellow. The planes fly in and build the face, he winks, and the smoke curls. Warm background.

> Use the cubism skill. Animate my logo in cubist style: each letter arrives on its own painted card, cut in two halves that slip and lock together. 5 seconds, 1920x1080.

More prompts, and a step-by-step guide, in the [mini manual](skills/cubism/MANUAL.md). Proportions, colours and line widths are in the [style reference](skills/cubism/references/style.md).

## How a picture is built

<p align="center"><img src="media/build-up.jpg" width="700" alt="A cat's head in six numbered steps, from two line drawings to a painted cubist head that slips apart"></p>

1. Draw the subject twice: from the side (red) and from the front (blue).
2. Keep one half of each. They share the zigzag down the middle.
3. Paint the halves in two temperatures, one hot and one cold.
4. Cut each half into tones with straight wedges.
5. Add the features with swelling brush lines. The eyes do not match.
6. Animate whole halves and planes: they slip, they never bend.

## What it does

- **Two views at once.** It redraws your subject from the front and from the side, and joins the halves. It does not chop up a finished picture.
- **Painted planes.** Each one has its own brush strokes, tones and thick outline, and the paint sticks to it while it moves.
- **Lines that swell**, thin at the tips and fat in the middle.
- **Motion by planes.** They slide, snap, slip apart and swap colours, at 12 pictures a second.
- **Lettering on cut cards**, one per letter.
- **MP4 export** in any size, with simple synthesised sounds.

## Frames

| | | |
|---|---|---|
| ![The face halfway through assembling](media/frame-1.jpg) | ![The finished face winking](media/frame-2.jpg) | ![The two halves slipping apart](media/frame-3.jpg) |

## Second example: Tempo

<p align="center"><img src="media/still-life.webp" width="300" alt="A cubist still life: a guitar, a bottle, a glass and a pear unfold on a table, move on the beat and change colour when night falls"></p>

<p align="center"><a href="media/still-life.mp4">Watch the full video with sound</a></p>

The same brushes, another way to move. Nothing slides in: each object opens like a card, hops on the beat, and turns over when the sun in the window becomes a moon. The guitar shows its front on the left and its ribs on the right.

| | | |
|---|---|---|
| ![The still life by day, just after a strum](media/still-life-frame-1.jpg) | ![The guitar turning while day becomes night](media/still-life-frame-2.jpg) | ![The same table at night, in hot colours](media/still-life-frame-3.jpg) |

All ten moments are in its [storyboard](media/still-life-storyboard.jpg), and the code is in [`still-life.js`](skills/cubism/assets/still-life.js).

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/cubism/scripts/requirements.txt
python3 skills/cubism/scripts/capture.py skills/cubism/assets sheet   # contact sheet
python3 skills/cubism/scripts/capture.py skills/cubism/assets video   # 1080x1920 MP4
```

For the second example, a still life that plays the guitar, add `--page still-life.html` to either command.

To play it live, run `python3 -m http.server -d skills/cubism/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [linocut](https://github.com/costacx/linocut) | black ink and carved white lines |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com). See also [claymation](https://github.com/costacx/claymation).

MIT licensed. See [NOTICE](NOTICE.md) for the fonts and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
