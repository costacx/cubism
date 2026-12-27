// still-life.js: the second example. A guitar, a bottle, a glass and a pear on a table that keeps time.
// Here planes turn edge-on, like cards, instead of sliding in, and everything moves on the beat.
import { run, ease, ramp, snap, bump } from './stage.js';
import { COL as K, use, plane, facets, outline, disc, brush, stripes, zigzag, moved, letter } from './cubist.js';
const BEAT = 0.5, TURN = 4, END = 6.5, DUR = 9;                // seconds per beat; day turns into night; the signature; the end
const { sin, cos, PI, abs, floor, max, min } = Math;

function paint(g, t) {
  use(g); const night = t >= TURN + 0.25, close = t >= END, playing = t > 2, n = floor(t / BEAT), beat = playing ? 1 - ramp(t, n * BEAT, 0.34) : 0, odd = n % 2;
  /** a card that opens around a vertical axis at x = px, and turns over once when night falls */
  const flip = (i, px, py, fn) => { const open = snap(t, 0.15 + i * 0.16, 0.4), turn = abs(cos(PI * ease(ramp(t, TURN + i * 0.03, 0.5)))); if (open > 0.02) moved({ sx: open * max(0.03, turn), px, py }, fn); };
  const hop = (k, fn, px, py) => moved({ dy: -k * 26 * beat, sy: 1 - 0.05 * beat * k, px, py }, fn);

  // the room: cold planes by day, hot planes at night
  const B = night ? [K.wine, K.purple, K.red, K.navy, K.orange] : [K.mint, K.sky, K.blue, K.green, K.cream], q = 12 * sin(t * 0.8);
  facets('M0 0L720 0L720 1280L0 1280Z', B[0], [['M0 0L300 0L0 520Z', B[1]], [`M300 0L470 0L${210 + q} 700L0 860L0 520Z`, B[2]], ['M470 0L720 0L720 240L400 330Z', B[3]], ['M720 240L720 900L520 900L400 330Z', B[1]], [`M${210 + q} 700L400 330L520 900L300 960Z`, B[4]]], 0);
  for (const d of ['M0 520L300 0', `M${210 + q} 700L470 0`, 'M400 330L720 240', 'M400 330L520 900']) outline(d, 7);

  // the window: one half is the sky, the other the street
  flip(1, 590, 400, () => {
    facets('M456 262L700 236L712 560L470 586Z', night ? K.navy : K.amber, [['M456 262L580 250L590 574L470 586Z', night ? K.denim : K.cream], ['M590 420L712 380L712 560L590 574Z', night ? K.blue : K.orange], ['M470 500L590 440L590 574L470 586Z', night ? K.purple : K.green]]);
    if (night) { disc(536, 340, 40, K.cream); plane('M536 300C500 316 500 364 536 380C584 372 584 308 536 300Z', K.amber, { line: 0 }); for (const [x, y] of [[640, 300], [670, 350], [622, 356]]) brush(`M${x - 11} ${y}L${x + 11} ${y}M${x} ${y - 11}L${x} ${y + 11}`, 6, K.cream, 0.4); } else { disc(646, 326, 38, K.red); for (let i = 0; i < 8; i++) { const a = i * PI / 4 + t * 0.6; brush(`M${646 + 50 * cos(a)} ${326 + 50 * sin(a)}L${646 + 72 * cos(a)} ${326 + 72 * sin(a)}`, 9, K.ink); } }
    outline('M580 250L590 574', 11); outline('M462 424L706 400', 9);
  });

  // the table, tipped up so that you see its top, and its leg from the side
  const drop = snap(t, 0, 0.45); moved({ dy: (1 - drop) * 520 }, () => {
    facets('M-10 916L730 826L730 1290L-10 1290Z', night ? K.orange : K.peach, [['M-10 916L330 874L250 1290L-10 1290Z', night ? K.red : K.sand], ['M560 846L730 826L730 1290L640 1290Z', night ? K.wine : K.orange]], 10);
    for (const d of ['M20 1010Q200 980 330 990', 'M60 1200Q240 1160 420 1180', 'M560 1240Q640 1210 720 1220']) brush(d, 7, 'rgba(60,25,8,.45)');
    plane('M400 1000L730 930L730 1290L520 1290Z', night ? K.blue : K.cream, { pattern: zigzag(night ? K.navy : K.red, night ? K.sky : K.cream, 74) });
  });

  // the bottle: outline from the side, mouth and label from the front
  flip(3, 566, 760, () => hop(odd ? 1 : 0.2, () => {
    facets('M548 560L548 660C500 690 488 720 490 770L500 1010L574 1020L570 556Z', night ? K.mint : K.green, [['M500 720L540 700L536 1016L500 1010Z', night ? K.sky : '#1d6b52']]);
    facets('M570 556L592 560L594 652C640 690 650 720 646 776L634 1014L574 1020Z', night ? K.green : K.navy, [['M610 700L650 740L634 1014L606 1016Z', night ? '#1d6b52' : K.blue]]);
    plane('M494 800L640 790L636 926L500 934Z', K.cream, { line: 7 }); plane('M566 794L640 790L636 926L570 930Z', K.amber, { line: 5 }); brush('M516 836Q540 820 556 838', 7); brush('M514 868L556 866', 7); brush('M516 898L556 896', 7); disc(603, 860, 22, K.red, 6);
    disc(570, 546, 27, K.wine, 8); disc(570, 546, 11, K.ink, 0);
  }, 566, 1010));

  // the guitar: the left half from the front, the right half turned to show its side
  const sway = 0.17 + 0.035 * sin(t * PI / BEAT) * (playing ? 1 : 0), wood = night ? [K.sky, K.mint, K.blue, K.navy] : [K.orange, K.amber, K.red, K.wine];
  flip(4, 300, 860, () => moved({ r: sway, px: 300, py: 1000 }, () => {
    const gap = 9 * beat;
    moved({ dx: gap, dy: 22 + gap }, () => {
      facets('M300 598C396 584 470 640 446 730C432 780 454 812 492 860C552 968 480 1104 330 1118L300 1120Z', wood[3], [['M440 700L560 860L500 1100L440 1000Z', night ? K.purple : K.ink]]);
      facets('M300 598C382 588 432 642 410 726C396 776 412 812 446 858C500 960 430 1098 300 1108Z', wood[2], [['M300 598L400 590L340 800L300 800Z', night ? K.cream : K.rose], ['M360 940L520 860L470 1100L300 1108Z', night ? K.purple : K.wine]]);
      plane('M300 736C340 736 370 766 370 804C370 842 340 872 300 872Z', K.ink, { line: 8 }); brush('M312 752C342 758 354 784 354 806', 7, K.amber);
    });
    moved({ dx: -gap }, () => {
      facets('M300 612C206 596 150 664 184 752C204 800 176 834 144 884C92 990 170 1122 300 1122Z', wood[0], [['M300 612L200 600L170 760L300 760Z', wood[1]], ['M120 900L300 960L300 1122L180 1122Z', night ? K.cream : K.peach], ['M184 752L250 780L200 900L140 890Z', night ? K.blue : K.red]]);
      plane('M300 738C262 738 232 768 232 804C232 840 262 870 300 870Z', night ? K.amber : K.cream, { line: 8 }); plane('M300 762C274 762 256 782 256 804C256 828 274 846 300 846Z', K.ink, { line: 0 });
    });
    facets('M274 300L328 296L332 800L270 800Z', K.navy, [['M302 296L330 296L332 800L302 800Z', K.purple]]); for (let i = 0; i < 9; i++) outline(`M275 ${350 + i * 46 - i * i * 1.4}L329 ${347 + i * 46 - i * i * 1.4}`, 5, K.cream);
    facets('M258 206L340 196L330 306L272 308Z', K.amber, [['M300 200L340 196L330 306L300 307Z', K.red]]); for (const [x, y, c] of [[244, 226, K.cream], [248, 262, K.mint], [254, 296, K.cream], [352, 216, K.sky], [348, 252, K.cream], [342, 288, K.sky]]) disc(x, y, 12, c, 6);
    plane('M228 986L376 978L378 1012L230 1020Z', K.ink, { line: 4 });
    // strings: still, then ringing after each beat
    for (let i = 0; i < 5; i++) { const a = 280 + i * 10.5, b = 256 + i * 22, s = beat * (13 - i) * sin(t * 90 + i * 1.7); brush(`M${a} 240Q${(a + b) / 2 + s} 620 ${b} 994`, 4.6, i % 2 ? K.cream : K.white, 0.8); }
  }));
  // each strum sends coloured arcs out of the sound hole
  if (playing && !close) for (let i = 0; i < 3; i++) { const k = ramp(t, n * BEAT + i * 0.05, 0.42), r = 120 + 190 * k + i * 34, a0 = odd ? -0.95 : 2.3; if (k > 0 && k < 1) brush(`M${316 + r * cos(a0)} ${800 + r * sin(a0)}Q${316 + r * 1.22 * cos(a0 + 0.42)} ${800 + r * 1.22 * sin(a0 + 0.42)} ${316 + r * cos(a0 + 0.84)} ${800 + r * sin(a0 + 0.84)}`, 22 * (1 - k) + 4, [K.cream, K.amber, K.cyan][i]); }

  // the glass: its rim is a full circle, its bowl a profile
  flip(6, 610, 1090, () => hop(odd ? 0.2 : 1, () => {
    const w = 16 * beat * (odd ? 1 : -1); plane('M596 1130L624 1130L630 1204L690 1226L540 1230L592 1204Z', K.cream, { line: 8 }); facets('M516 1000C512 1080 556 1140 610 1140C664 1140 706 1080 702 996Z', K.mint, [[`M516 ${1046 - w}Q610 ${1040} 706 ${1046 + w}L706 1150L516 1150Z`, night ? K.amber : K.red], [`M610 1042L706 ${1046 + w}L706 1150L610 1150Z`, night ? K.orange : K.wine]]);
    plane('M514 998C520 966 566 950 610 950C654 950 698 966 704 996C698 1024 654 1036 610 1036C566 1036 520 1026 514 998Z', night ? K.sky : K.white, { line: 8 }); plane('M546 998C560 980 590 974 612 974C640 974 664 982 676 996C660 1010 640 1014 612 1014C584 1014 560 1010 546 998Z', night ? K.amber : K.red, { line: 5 });
  }, 610, 1230));

  // the pear: skin on one side, cut open on the other
  flip(5, 118, 1150, () => { const s = 12 * beat; moved({ dx: -s, r: -0.004 * s, px: 118, py: 1230 }, () => facets('M118 1030C84 1040 86 1090 66 1130C36 1180 60 1240 118 1240Z', night ? K.rose : K.green, [['M60 1100L118 1080L118 1160L50 1190Z', night ? K.red : K.mint]])); moved({ dx: s, dy: 10, r: 0.004 * s, px: 118, py: 1230 }, () => { facets('M118 1030C152 1040 152 1088 172 1128C204 1180 178 1240 118 1240Z', K.cream, [['M118 1100L150 1110L160 1220L118 1240Z', K.amber]]); brush('M134 1152Q150 1168 138 1190', 11); }); brush('M118 1034Q112 1000 140 984', 13); plane('M138 990C160 962 196 966 206 982C186 1002 158 1006 138 990Z', K.green, { line: 6 }); });

  // lettering
  const word = (list, w, size, a) => list.forEach(([ch, x, y, r, c, ink], i) => { const k = snap(t, a + i * 0.09, 0.35), out = close ? 1 : 1 - ramp(t, END - 0.3 + i * 0.03, 0.15); letter(ch, x, y - (playing && i % 2 === odd ? 9 * beat : 0), r, c, ink, { w: ch === 'M' ? 140 : w, size, flip: k * out }); });
  if (!close) word([['T', 92, 112, -0.08, K.red, K.cream], ['E', 206, 140, 0.07, K.cream, K.navy], ['M', 344, 110, -0.05, K.navy, K.amber], ['P', 484, 142, 0.08, K.amber, K.wine], ['O', 606, 112, -0.07, K.purple, K.cream]], 108, 138, 0.9);
  else { word([['C', 70, 128, -0.1, K.cream, K.ink], ['O', 168, 152, 0.08, K.orange, K.cream], ['S', 266, 120, -0.05, K.navy, K.amber], ['T', 360, 154, 0.07, K.cream, K.red], ['A', 456, 118, -0.06, K.red, K.cream], ['C', 553, 150, 0.09, K.amber, K.ink], ['X', 650, 122, -0.08, K.green, K.cream]], 96, 122, END); const k = snap(t, END + 0.8, 0.4); if (k > 0.02) moved({ sx: k, r: -0.04, px: 300, py: 1196 }, () => { plane('M44 1150L548 1140L560 1240L36 1252Z', K.cream, { line: 9 }); g.fillStyle = K.ink; g.font = '800 72px Poppins'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('costacx.com', 298, 1198); }); }
}

const strums = Array.from({ length: floor((DUR - 2.2) / BEAT) }, (_, i) => 2 + i * BEAT);
const sounds = [[0.2, 'thud', 1], ...[1, 3, 4, 5, 6].map((i) => [0.2 + i * 0.16, 'tick', 0.8]), ...Array.from({ length: 5 }, (_, i) => [1 + i * 0.09, 'tick', 0.6]), ...strums.map((a, i) => [a, i % 4 ? 'pop' : 'bell', i % 4 ? 0.5 : 0.55]), ...strums.map((a, i) => [a, i % 2 ? 'tick' : 'thud', 0.5]), [TURN, 'whoosh'], [END + 0.8, 'whoosh', 0.7], [END + 1.2, 'chime', 0.6]];   // [second, type, volume]
run({ paint, dur: DUR, sounds });
