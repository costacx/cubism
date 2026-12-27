// scene.js: the example film. The face assembles itself plane by plane, looks around, comes apart and signs off.
// Replace the character, the words and the closing card with your own.
import { run, ease, ramp, snap, bump } from './stage.js';
import { COL as K, use, plane, facets, outline, disc, brush, iris, stripes, zigzag, moved, letter } from './cubist.js';
const SLIP = 3.9, END = 6.1, DUR = 8.6;                       // the halves slip; the signature; the end

function paint(g, t) {
  use(g); const { sin } = Math, slip = bump(t, SLIP, 0.7), night = t >= SLIP + 0.33, close = t >= END;
  /** a group of planes that slides in from (dx, dy) as number i in the queue */
  const enter = (i, dx, dy, r, fn) => { const k = snap(t, 0.1 + i * 0.13, 0.42); if (k > 0) moved({ dx: (1 - k) * dx, dy: (1 - k) * dy, r: (1 - k) * r }, fn); };

  // background: hot planes that lock together; after the slip they change places
  const B = night ? [K.blue, K.purple, K.wine, K.red, K.amber, K.orange] : [K.red, K.purple, K.wine, K.orange, K.amber, K.green], q = 14 * sin(t * 0.9);
  facets('M0 0L720 0L720 1280L0 1280Z', B[0], [['M0 0L260 0L0 420Z', B[1]], [`M260 0L430 0L${150 + q} 620L0 700L0 420Z`, B[2]], ['M430 0L720 0L720 210L420 420Z', B[3]], ['M720 210L720 470L440 560Z', B[4]], ['M720 470L720 760L500 720Z', B[5]], [`M0 700L${150 + q} 620L120 900L0 960Z`, B[3]], ['M0 860L200 800L240 1120L0 1080Z', B[1]], ['M720 760L560 720L520 1100L720 1090Z', B[2]], ['M430 0L520 0L330 420Z', K.peach], ['M0 560L170 480L60 690Z', B[4]]], 0);
  for (const d of ['M0 420L260 0', `M${150 + q} 620L430 0`, 'M420 420L720 210', 'M500 700L720 470', `M0 700L${150 + q} 620`, 'M0 960L160 880', 'M520 760L720 760']) outline(d, 7);

  // shoulders: stripes on one side, a zigzag on the other
  enter(0, -420, 200, 0, () => plane('M-10 1290L20 1130C100 1064 200 1046 290 1040L372 1050L366 1290Z', K.cream, { pattern: stripes([K.navy, K.denim]) }));
  enter(1, 420, 200, 0, () => plane('M372 1050L500 1040C610 1052 690 1090 730 1140L730 1290L366 1290Z', K.sky, { pattern: zigzag(K.amber, K.blue) }));
  enter(2, 0, 300, 0.4, () => { plane('M366 1106C324 1108 294 1140 294 1180C294 1220 324 1250 366 1250Z', K.orange); plane('M384 1094C426 1096 456 1128 456 1168C456 1208 426 1238 384 1238Z', K.cream); });
  enter(2, 0, 260, 0, () => facets('M272 930L486 920L510 1062L380 1112L262 1056Z', K.blue, [['M272 930L350 930L330 1100L262 1056Z', K.mint], ['M420 900L500 900L520 1070L440 1090Z', K.purple]]));

  const tilt = 0.025 * sin(t * 1.7) * ramp(t, 2.2, 0.5);
  moved({ r: tilt, py: 1000 }, () => {
    enter(9, 300, -300, 0.8, () => { facets('M250 372C290 262 470 236 580 300C672 352 706 450 700 548C664 440 590 372 470 350Z', K.orange, [['M420 250L580 300L540 380L440 350Z', K.amber], ['M640 340L720 460L700 560L640 440Z', K.red]]); brush('M300 350C380 280 520 280 610 380', 10); brush('M360 344C450 316 560 346 640 440', 10); });
    // right half: the face seen from the front. Left half: the same face in profile. They slip in opposite directions
    const R = { dy: 70 * slip, dx: 26 * slip, r: 0.06 * slip }, L = { dy: -70 * slip, dx: -26 * slip, r: -0.06 * slip };
    moved(R, () => {
      enter(3, 560, 60, 0.3, () => facets('M384 336C560 326 640 440 638 612C636 772 582 892 470 950L384 974L424 850L360 706L414 540Z', night ? K.orange : K.sky, night ? [['M384 330L520 330L414 540Z', K.amber], ['M520 340C620 390 650 520 640 640L560 470Z', K.red], ['M360 706L520 700L424 850Z', K.wine], ['M640 640L640 800L470 960L560 740Z', K.red], ['M424 850L500 800L470 950L384 974Z', K.amber]] : [['M384 330L520 330L414 540Z', K.mint], ['M520 340C620 390 650 520 640 640L560 470Z', K.blue], ['M360 706L520 700L424 850Z', K.purple], ['M640 640L640 800L470 960L560 740Z', K.blue], ['M424 850L500 800L470 950L384 974Z', K.mint]]));
      enter(8, 360, 0, 0.9, () => { facets('M632 520C708 512 722 640 692 706C672 750 630 738 620 706Z', K.orange, [['M660 510L730 560L700 720L668 640Z', K.red]]); brush('M646 560C692 572 690 660 652 696', 12); });
      enter(5, 480, -120, -0.4, () => facets('M436 462C520 442 594 462 620 500L626 668L474 726L406 690Z', K.ink, [['M436 462L520 440L406 690Z', K.red], ['M560 690L630 560L626 668Z', K.purple]]));
      enter(7, 0, 400, 0.5, () => { const m = 1 + 0.22 * sin(t * 9) * (t > 2.5 && t < SLIP ? 1 : 0); moved({ sy: m, px: 430, py: 800 }, () => { plane('M318 898C390 896 480 866 536 800C552 878 470 948 372 940Z', K.red, { line: 8 }); plane('M344 898C410 894 474 866 524 824C512 868 440 908 356 916Z', K.cream, { line: 5 }); for (const d of ['M390 892L392 910', 'M428 880L434 898', 'M464 862L472 880', 'M498 842L502 856']) outline(d, 5); }); });
      enter(10, 0, 0, 0, () => { brush('M560 730C596 760 596 820 566 850', 10); brush('M588 716C626 760 624 830 588 868', 8); });
      enter(6, 260, -260, 0.6, () => { const wink = bump(t, 3.1, 0.3) > 0.5 || bump(t, 5.2, 0.3) > 0.5, x = 12 * sin(t * 2.1) * ramp(t, 2.4, 0.4); if (wink) brush('M450 630C490 670 560 660 612 580', 17); else { plane('M452 640C438 540 520 470 610 514C612 622 540 694 452 640Z', K.cream, { line: 8 }); iris(530 + x, 574, 44, night ? K.cyan : K.amber); brush('M444 640C430 530 516 460 616 508', 15); } for (const d of ['M480 660L468 694', 'M516 664L514 700', 'M552 646L566 680', 'M584 612L608 636']) brush(d, 10, K.cyan, 0.5); });
      enter(10, 0, -200, 0, () => moved({ dy: -16 * bump(t, 2.6, 0.8) - 16 * bump(t, END, 0.8) }, () => brush('M438 428C500 392 580 408 632 470', 19)));
    });
    moved(L, () => {
      enter(4, -560, 60, -0.3, () => { facets('M384 336C250 326 172 392 152 500C148 548 138 580 116 628C98 670 72 700 66 730C84 762 122 756 150 746C152 770 142 786 124 800L158 816L128 842C130 888 156 932 232 952L384 974L424 850L360 706L414 540Z', K.cream, [['M384 330L270 340L330 500L414 540Z', night ? K.mint : K.amber], ['M152 500L240 470L190 700L66 730Z', K.white], ['M240 700L370 706L424 850L330 860Z', night ? K.sky : K.rose], ['M128 842L260 820L300 970L200 960Z', night ? K.rose : K.mint], ['M330 860L424 850L384 974L300 966Z', night ? K.purple : K.orange]]); brush('M104 716C112 706 124 708 128 718', 9); });
      enter(5, -480, -120, 0.4, () => facets('M156 506C240 470 330 474 396 500L366 694L176 668Z', K.navy, [['M330 470L400 490L366 694L300 684Z', K.purple], ['M156 506L210 480L200 672L176 668Z', '#2d4a66']]));
      enter(6, -260, -260, -0.6, () => { const wink = bump(t, 2.55, 0.3) > 0.5 || bump(t, 5.45, 0.3) > 0.5, x = 14 * sin(t * 2.1) * ramp(t, 2.4, 0.4); if (wink) brush('M166 600Q262 668 372 594', 17); else { plane('M170 596Q262 500 368 590Q274 672 170 596Z', K.cream, { line: 8 }); iris(262 + x, 586, 42, night ? K.amber : K.cyan); brush('M160 600Q262 486 376 590', 15); } brush('M190 540Q262 474 360 530', 11, K.cyan); });
      enter(8, -300, 300, 2, () => moved({ r: t * 1.6, px: 242, py: 776 }, () => { disc(242, 776, 46, K.orange); brush('M242 778C252 768 262 784 246 792C224 798 216 768 238 756C266 746 282 776 268 798', 8, K.ink, 0.6); }));
      enter(7, -300, 200, -0.5, () => { const o = 8 * bump(t % 0.8, 0, 0.4) * (t > 2.5 && t < SLIP ? 1 : 0); plane(`M124 800L158 816L128 ${842 + o}L190 ${826 + o}L214 812L186 800Z`, K.red, { line: 7 }); brush('M130 818L240 814', 8); });
      enter(10, 0, -200, 0, () => moved({ dy: -14 * bump(t, 2.9, 0.8) }, () => brush('M150 470C210 420 290 430 330 462', 17)));
    });
    // the nose line belongs to both faces
    enter(9, 0, -500, 0, () => moved({ r: 0.1 * slip }, () => { brush('M416 500C420 580 372 650 356 706C380 760 410 800 426 852', 17, K.ink, 0.45); brush('M356 706C330 730 300 722 296 700', 11); }));
  });

  // the hand that waves
  enter(11, 200, 460, 0.4, () => moved({ r: 0.1 * sin(t * 9) * (ramp(t, 2.3, 0.3) - ramp(t, SLIP, 0.2) + ramp(t, END, 0.3)), px: 645, py: 1270 }, () => { facets('M566 1290L596 1040L694 1040L724 1290Z', K.mint, [['M650 1030L730 1030L730 1290L660 1290Z', K.blue]]); facets('M592 1050C566 1000 540 960 536 918C548 896 572 904 582 924L600 956L588 838C594 812 624 812 630 836L640 930L648 812C658 788 688 792 690 816L684 936L700 872C708 854 730 860 728 884L712 1000L698 1050Z', K.rose, [['M640 800L740 800L740 1060L650 1060Z', K.cream], ['M536 900L600 956L592 1050L560 1000Z', K.orange]]); brush('M604 984C630 962 668 964 692 984', 9); brush('M622 1014C640 1000 664 1000 680 1012', 7); }));

  // lettering: each letter on its own card. The cards turn over for the signature
  const word = (list, w, size, a) => list.forEach(([ch, x, y, r, c, ink], i) => { const inn = snap(t, a + i * 0.08, 0.35), out = close ? 1 : 1 - ramp(t, END - 0.3 + i * 0.03, 0.15); letter(ch, x, y + (a < 1 ? (1 - inn) * -260 : 0), r + 0.02 * sin(t * 3 + i), c, ink, { w: ch === 'I' ? 62 : ch === 'M' ? 146 : w, size, flip: a < 1 ? out * Math.min(1, inn * 2) : inn }); });
  if (!close) word([['C', 92, 118, -0.12, K.red, K.cream], ['U', 196, 150, 0.09, K.cream, K.navy], ['B', 302, 112, -0.05, K.navy, K.amber], ['I', 386, 152, 0.1, K.amber, K.red], ['S', 470, 114, 0.07, K.blue, K.cream], ['M', 604, 140, -0.09, K.cream, K.ink]], 106, 138, 0);
  else { word([['C', 70, 128, -0.1, K.cream, K.ink], ['O', 168, 152, 0.08, K.orange, K.cream], ['S', 266, 120, -0.05, K.navy, K.amber], ['T', 360, 154, 0.07, K.cream, K.red], ['A', 456, 118, -0.06, K.red, K.cream], ['C', 553, 150, 0.09, K.amber, K.ink], ['X', 650, 122, -0.08, K.green, K.cream]], 96, 122, END); const k = snap(t, END + 0.75, 0.45); if (k > 0) moved({ dx: (1 - k) * -700, r: -0.04, px: 270, py: 1200 }, () => { plane('M24 1156L520 1146L532 1240L16 1252Z', K.cream, { line: 9 }); g.fillStyle = K.ink; g.font = '800 72px Poppins'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('costacx.com', 274, 1202); }); }
}

const sounds = [...Array.from({ length: 12 }, (_, i) => [0.3 + i * 0.13, i % 3 ? 'tick' : 'thud', 0.6]), [2.55, 'pop', 0.7], [3.1, 'pop', 0.7], [SLIP, 'whoosh'], [SLIP + 0.33, 'thud', 1.2], [5.2, 'pop', 0.7], [5.45, 'pop', 0.7], ...Array.from({ length: 7 }, (_, i) => [END + i * 0.08, 'tick', 0.8]), [END + 0.8, 'whoosh', 0.7], [END + 1.1, 'chime', 0.6]];   // [second, type, volume]
run({ paint, dur: DUR, sounds });
