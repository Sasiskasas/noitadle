const canvas = document.querySelector("canvas"),
  c = canvas.getContext("2d");
function draw() {
  let s = 321,
    r = () => (s = (s * 16807) % 2147483647) / 2147483647,
    W = (canvas.width = Math.round(innerWidth / 3)),
    H = (canvas.height = Math.round(innerHeight / 3));
  function box(x, y, w, h, k) {
    c.fillStyle = k;
    c.fillRect(Math.floor(x), Math.floor(y), Math.ceil(w), Math.ceil(h));
  }
  function glow(x, y, d, k) {
    let g = c.createRadialGradient(x, y, 0, x, y, d);
    g.addColorStop(0, k);
    g.addColorStop(1, "transparent");
    box(x - d, y - d, d * 2, d * 2, g);
  }
  let g = c.createLinearGradient(0, 0, 0, H);
  ["#110e23", "#30204e", "#8052a2", "#cf81aa", "#392255"].forEach((a, i) =>
    g.addColorStop(i / 4, a),
  );
  box(0, 0, W, H, g);
  for (let i = 0; i < 400; i++) box(r() * W, r() * H, 1, 1, "#e7cbff66");
  for (let side = 0; side < 2; side++) {
    c.save();
    if (side) {
      c.translate(W, 0);
      c.scale(-1, 1);
    }
    for (let j = 0; j < 3; j++) {
      let k = ["#523475", "#392657", "#251b42"][j];
      for (let i = 0; i < 30; i++) {
        let x = r() * W * 0.46,
          y = H * (0.28 + r() * 0.42 + j * 0.12),
          w = 3 + r() * 13;
        box(x, y, w, H, k);
        for (let z = 0; z < 12; z++) box(x + r() * w, y - r() * w, 2, H, k);
      }
      for (let i = 0; i < 18; i++) {
        let x = r() * W * 0.36,
          h = H * (0.05 + r() * 0.33);
        box(x, 0, 7, h, k);
        for (let a = 0; a < 8; a++) box(x + r() * 7, h - 1, 1, r() * 17, k);
      }
    }
    for (let i = 0; i < 4; i++) {
      let x = W * (0.1 + 0.06 * i),
        y = H * (0.56 + 0.04 * i + side * 0.06);
      box(x, y, 8, H, "#211736");
      box(x - 2, y, 12, 3, "#211736");
      box(x + 3, y + 6, 2, 6, "#ed96fa");
      glow(x + 4, y + 9, 13, "#ec75ff88");
    }
    c.restore();
  }
  let lake = H * 0.81;
  box(0, lake, W, H, "#281946");
  for (let i = 0; i < 1100; i++)
    box(
      r() * W,
      lake + r() * H * 0.19,
      r() * 17,
      1,
      ["#ae68bf66", "#65448677", "#120e26aa"][i % 3],
    );
  for (let side = 0; side < 2; side++) {
    c.save();
    if (side) {
      c.translate(W, 0);
      c.scale(-1, 1);
    }
    for (let j = 0; j < 2; j++) {
      let k = j ? "#0c0917" : "#19112e",
        edge = W * (0.16 - 0.07 * j);
      for (let y = 0; y < H; y += 3) {
        edge = Math.min(W * 0.18, Math.max(1, edge + Math.floor(r() * 11) - 6));
        let w =
          edge +
          W *
            (0.28 * Math.max(0, 1 - (y / H) * 4) +
              0.34 * Math.max(0, (y / H) * 4 - 3.27));
        box(0, y, w, 4, k);
        for (let a = 0; a < 4; a++)
          box(
            w - r() * 13,
            y,
            2 + r() * 6,
            3 + r() * 9,
            r() < 0.25 ? "#33204c" : k,
          );
        if (y < H * 0.32 && r() < 0.4) box(w, y, 1, r() * 38, "#171026");
      }
    }
    for (let i = 0; i < 4; i++) {
      let x = W * (0.1 + i * 0.047),
        y = H * (0.79 + i * 0.059 + side * 0.03);
      box(0, y, x + 12, H, "#0c0917");
      box(x - 21, y, 33, 2, "#633476");
      for (let a = 0; a < 25; a++)
        box(x + r() * 32 - 21, y - r() * 5, 1, 5, "#482663");
      glow(x, y - 6, 29, "#aa32ff88");
      for (let a = -2; a <= 2; a++) {
        let h = 5 + r() * 14;
        for (let b = 0; b < h; b++) {
          let p = x + a * (3 + b * 0.22),
            w = b > h - 5 ? 1 : 3;
          box(p, y - b, w, 1, "#8738ce");
          box(p, y - b, 1, 1, b > h - 4 ? "#ffeaff" : "#dc8bff");
        }
      }
    }
    c.restore();
  }
  for (let i = 0; i < 90; i++) {
    let x = r() * W,
      y = r() * H;
    glow(x, y, 5, "#ff912a55");
    box(x, y, 1, 1, "#ffbd67");
  }
}
draw();
addEventListener("resize", draw);
