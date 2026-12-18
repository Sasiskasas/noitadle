const shapes = [
  "......w....../.....wpw...../..p..wpw..p../...ppppppp.../...ppwwwpp.../.ppwwwww wpp./...ppwwwpp.../...ppppppp.../..p..wpw..p../.....wpw...../......w......",
  ".........yy../........ywwy./...y....ywy../.......ypyy../......pp...../.....yp...y../....yy......./...oy........./..oo........./.oo..........",
  "....gggg...../..ggllllgg.../.gllwllwllg../.glldlldllg../.glllddlllg../..ggllllgg.../...glllldg.../..glgllglg.../.gl.gl lg.lg../..g..gg..g...",
  "....o......../....oo......./...oyoo..o.../..oyyooooo.../.ooyyyyoyo.../.oyywwyyyyo../.oywwwwyyyo../..oywwwyyo.../...oyyyyo....",
  ".........pp../.........pp../.....pp..pp../.....pp..pp../.pp..pp..pp../.pp..pp..pp../.pp..pp..pp../.pp..pp..pp..",
  "....mmmm...../...m....m..../...m....m..../..mmmmmmmm.../..mmmddmmm.../..mmmddmmm.../..mmmmmmmm...",
  ".....pp....../...pppppp..../..pp.ww.pp.../.p..wppw..p../p..wpddpw..p./.p..wppw..p../..pp.ww.pp.../...pppppp..../.....pp......",
  "...mmmm....../..m....m...../.m......m..../.m......m..../.m......m..../..m....m...../...mmmmmm..../........mm.../.........mm../..........mm.",
  "....yyy....../..yywwwyy..../.yywwwwyyy.../.yyyyyyyyy.../..yyoyoyy..../...yoyoy...../..yyyyyyy....",
];
export function icon(i) {
  let a = shapes[i % shapes.length].replaceAll(" ", "").split("/"),
    s = "";
  a.forEach((row, y) =>
    [...row].forEach((k, x) => {
      if (k != ".")
        s +=
          '<rect x="' +
          x +
          '" y="' +
          (y + ((12 - a.length) >> 1)) +
          '" width="1" height="1" fill="' +
          {
            p: "#ba85ff",
            w: "#fff4cb",
            y: "#ffcc59",
            o: "#ed7041",
            d: "#261732",
            g: "#489285",
            l: "#8ef5bb",
            m: "currentColor",
          }[k] +
          '"/>';
    }),
  );
  return (
    '<svg aria-hidden="true" viewBox="0 0 13 12" shape-rendering="crispEdges">' +
    s +
    "</svg>"
  );
}
// Original, deterministic pixel sigils. A mirrored rune identifies each spell.
export function sigil(name) {
  let seed = 17;
  for (let c of name) seed = (seed * 31 + c.charCodeAt(0)) >>> 0;
  let hue = seed % 360,
    s = "";
  for (let y = 1; y < 11; y++)
    for (let x = 0; x < 5; x++) {
      seed = (1664525 * seed + 1013904223) >>> 0;
      if (seed % 7 < 3 || (x === 0 && y === 5))
        for (let a of new Set([6 - x, 6 + x]))
          s +=
            '<rect x="' +
            a +
            '" y="' +
            y +
            '" width="1" height="1" fill="hsl(' +
            hue +
            ",90%," +
            (60 + (seed % 34)) +
            '%)"/>';
    }
  return (
    '<svg aria-hidden="true" viewBox="0 0 13 12" shape-rendering="crispEdges">' +
    s +
    "</svg>"
  );
}
