---
name: cubism
description: >-
  Builds cubist animations, videos and illustrations in code: faces and objects seen from the front and in profile at
  once, bold flat colour planes split into tones, thick black brush lines and letters cut in halves, exported as MP4
  (vertical 9:16 or any size). Use when something should look cubist, like modern art, a fractured portrait, abstract
  geometric painting, or when the user asks for cubismo or estilo cubista. Not for photo filters or for copying a
  specific painting.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Cubism

A cubist picture is not a normal picture broken into triangles. It is **drawn again**: the same face from two sides, taken apart and put back together. This skill gives you the brushes (`assets/cubist.js`), a stop-motion clock (`assets/stage.js`) and a finished example (`assets/scene.js`). A second one, `assets/still-life.js`, has objects instead of a face, and moves on a beat: start from it for products, still lifes and music.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Two views in one.** Split the subject down the middle: one half in profile, the other from the front, sharing one line (the nose, a neck, a handle).
2. **Eyes disagree.** Different size, height, shape and colour. Always seen from the front, even on a profile.
3. **Big planes first.** Eight to fifteen large shapes make the figure. If you need more than thirty, you are decorating.
4. **Every plane has two or three tones.** Use `facets()`: a straight wedge of a second colour, never a soft airbrushed shadow.
5. **Lines swell.** Outlines are thick and even (`plane`), features are brush lines, thin at the tips and fat in the middle (`brush`).
6. **Hot against cold.** One half warm, the other cold, over a background that fights both. Cream and black hold it together.
7. **One pattern, one spiral, no more.** Stripes on one side, a zigzag on the other, a spiral on a cheek.

## Steps

1. **Pick the subject** and list its parts. Decide which side is profile and which is front.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Draw the still first**, back to front: background, body, head halves, features, hand, lettering. No animation until the still works.
4. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5` takes seconds. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
5. **Animate by planes**, never by bending: see below.
6. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound.
7. **Look at the finished file** before delivering it.

`MANUAL.md` has the brushes, a worked example and ready-made prompts. Read `references/style.md` before choosing colours, planes and line widths, or when a picture does not look cubist yet.

## How it moves

- Planes **slide in and snap**, one after another, largest first (`enter` in the example).
- The two halves **slip** in opposite directions; when they meet again, their colours have changed places.
- Eyes blink one at a time. A blink is a different drawing (a closed lid), not a squashed eye.
- Everything runs at 12 pictures a second. Read time only from `t`: no `Math.random`, no real clock.

## Before rendering

- [ ] The subject is still recognisable in a thumbnail.
- [ ] You can point at the profile half and the front half.
- [ ] No two neighbouring planes share a colour.
- [ ] Letters are readable and inside the frame.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Break a finished drawing with a grid, a Voronoi pattern or a filter.
- Reproduce a specific painting, or name a painter as if the work were theirs. Use the language of cubism, with the user's own subject.
- Leave "COSTACX", its robot features or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The fonts are included, so it works offline.
