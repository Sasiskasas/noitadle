import "@fontsource/press-start-2p/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./style.css";
import "./scene";
import { icon, sigil } from "./icons";
import names from "./names.json";
import { clues, wands } from "./puzzles";
const $ = (q) => document.querySelector(q),
  modes = ["Spell DLE", "Wand Puzzle", "Noita Krillion"],
  aliases = {
    Toimari: "the CEO|CEO|big hiisi|hiisi boss",
    Isohiisi: "big hiisi|bomber",
    Haulikkohiisi: "shotgunner|shotgun guy",
    Snipuhiisi: "sniper",
    Parantajahiisi: "medic|healer",
    Kolmisilmä: "kolmi|final boss",
    "Sauvojen tuntija": "squidward|wand connoisseur|bridge boss",
    Ylialkemisti: "alchemist boss|alchemist",
    Suomuhauki: "dragon boss",
    Stevari: "steve|shopkeeper",
    Skoude: "scott|big steve",
    Stendari: "stendari|fire mage",
    Ukko: "thunder mage|electric wizard",
    "Mestarien mestari": "master of masters|mom",
    Syväolento: "leviathan",
    Jättimato: "big worm",
    Hämis: "hamis",
    Rynkkyhiisi: "machine gunner",
    Kranuhiisi: "grenadier",
  };
const groups = [
  "Hiisi",
  "Projectile Modifier",
  "Bosses",
  "Multicast",
  "Worms",
  "Material",
  "Robots",
  "Utility",
  "Ghosts",
  "Static Projectile",
  "Masters",
  "Projectile",
  "Miscellaneous Monsters",
  "Elementals",
  "Slimes",
  "Spiders",
];
const day = Math.floor(Date.now() / 86400000),
  db = JSON.parse(localStorage.noitadle || "{}");
let mode = 0,
  round = 0,
  state,
  key,
  question,
  group,
  options;
const save = () => (localStorage.noitadle = JSON.stringify(db));
const norm = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9]/g, "");
const label = ([n, e]) => n + (e ? " · " + e : "");
function load() {
  key = [day, mode, round].join("/");
  state = db[key] ??= { answers: [], slots: [], done: false };
  let i = day + round;
  question =
    mode === 0
      ? clues[i % clues.length]
      : mode === 1
        ? wands[i % wands.length]
        : groups[i % groups.length];
  group = names.filter((x) => x[2] === question);
  options = names.filter((x) =>
    mode !== 2 ? !x[1] : !!x[1] === !!group[0][1],
  );
  render();
}
function streak() {
  let days = new Set(
      Object.keys(db)
        .filter((k) => db[k].win && k.endsWith("/0"))
        .map((k) => +k.split("/")[0]),
    ),
    i = days.has(day) ? day : day - 1,
    j = i;
  while (days.has(j)) j--;
  return i - j;
}
function render() {
  $("#streak").innerHTML = icon(3) + streak() + " <small>day streak</small>";
  $("nav").innerHTML = modes
    .map(
      (n, i) =>
        '<button data-mode="' +
        i +
        '" class="' +
        (mode === i ? "on" : "") +
        '">' +
        icon(i) +
        n +
        "</button>",
    )
    .join("");
  let { answers: a, done, slots, win, msg } = state;
  let body = "";
  if (!mode)
    body =
      '<div class="rows">' +
      question
        .slice(1)
        .map((t, i) => {
          let open = i <= a.length || done;
          return (
            '<div class="row ' +
            (open ? "open" : "") +
            '">' +
            icon(open ? 6 : 5) +
            "<b>Clue " +
            (i + 1) +
            "</b><span>" +
            (open ? t : "Locked") +
            "</span></div>"
          );
        })
        .join("") +
      "</div>";
  if (mode === 1)
    body =
      (question.video
        ? '<video controls src="' + question.video + '"></video>'
        : "") +
      "<p>" +
      question.target +
      '</p><small>Non-shuffle · 1 spell per cast · Tap a slot to remove</small><div class="slots">' +
      question.slots
        .map(
          (_, i) =>
            '<button data-remove="' +
            i +
            '">' +
            (slots[i] != null ? question.pool[slots[i]] : i + 1) +
            "</button>",
        )
        .join("") +
      '</div><div class="pool">' +
      question.pool
        .map(
          (t, i) =>
            '<button data-add="' +
            i +
            '" ' +
            (slots.includes(i) || done ? "disabled" : "") +
            ">" +
            sigil(t) +
            t +
            "</button>",
        )
        .join("") +
      "</div>";
  if (mode === 2)
    body =
      "<p>Name " +
      (group[0][1] ? "an enemy" : "a spell") +
      " in the wiki category <strong>" +
      question +
      "</strong>.</p><small>One answer · Rarer picks earn up to 100 points</small>";
  $("section").innerHTML =
    '<div class="top"><strong>◆ ' +
    (round ? "Practice " + round : "Daily #" + (day - 20000)) +
    "</strong><small>" +
    (mode === 2
      ? "KRILLION"
      : mode
        ? "WAND PUZZLE"
        : Math.min(4, a.length + 1) + " / 4 CLUES") +
    "</small></div><h2>" +
    ["Guess the spell", "Build the wand", "Noita Krillion"][mode] +
    "</h2>" +
    (!mode
      ? '<div class="sub">Each wrong guess reveals another clue.</div>'
      : "") +
    body +
    (done
      ? '<p class="result">' +
        (win ? "Solved! " : "Answer · ") +
        (mode === 2 ? msg : mode ? question.slots.join(" → ") : question[0]) +
        '</p><button class="gold" id="next">Next puzzle →</button>'
      : (mode === 1
          ? '<button class="gold" id="cast">Cast wand →</button>'
          : '<form><div class="entry">' +
            icon(7) +
            '<input autocomplete="off" aria-label="Guess" placeholder="' +
            (mode === 2 && group[0][1]
              ? "Finnish, English or nickname…"
              : "Type a spell name…") +
            '"><div id="list"></div></div><button class="gold">Guess →</button></form>') +
        '<div role="status">' +
        (msg || "") +
        "</div>") +
    (!mode && a.length
      ? "<small>Attempts · " + a.join(" / ") + "</small>"
      : "") +
    (round ? '<button id="daily">Back to daily</button>' : "");
  if ($("input")) setup();
  tick();
}
function setup() {
  let input = $("input"),
    list = $("#list"),
    matches = [],
    idx = -1;
  function show() {
    let v = norm(input.value);
    matches = v
      ? options
          .filter(([n, e]) =>
            [n, e, ...(aliases[n] || "").split("|")].some((s) =>
              norm(s).includes(v),
            ),
          )
          .sort(
            (a, b) =>
              Number(norm(b[0]).startsWith(v)) -
              Number(norm(a[0]).startsWith(v)),
          )
          .slice(0, 6)
      : [];
    list.innerHTML = matches
      .map(
        (x, i) =>
          '<button type="button" class="' +
          (i === idx ? "selected" : "") +
          '" data-pick="' +
          i +
          '">' +
          (x[1] ? icon(2) : sigil(x[0])) +
          label(x) +
          "</button>",
      )
      .join("");
  }
  input.oninput = () => {
    idx = -1;
    show();
  };
  input.onkeydown = (e) => {
    if (e.key === "Escape") list.innerHTML = "";
    if (e.key.startsWith("Arrow") && matches.length) {
      e.preventDefault();
      idx =
        (idx + (e.key === "ArrowDown" ? 1 : -1) + matches.length) %
        matches.length;
      show();
    }
  };
  list.onclick = (e) => {
    let b = e.target.closest("button");
    if (b) guess(matches[b.dataset.pick]);
  };
  $("form").onsubmit = (e) => {
    e.preventDefault();
    let v = norm(input.value);
    let exact = options.filter(
      ([n, t]) =>
        v &&
        [n, t, ...(aliases[n] || "").split("|")].some((x) => norm(x) === v),
    );
    guess(
      matches[idx] ||
        exact.find((x) => group.includes(x)) ||
        exact[0] ||
        (matches.length === 1 && matches[0]),
    );
  };
}
function guess(x) {
  if (!x || state.answers.includes(x[0])) {
    $("[role=status]").textContent = x
      ? "Already guessed."
      : "Choose a name from the list.";
    return;
  }
  let n = x[0];
  state.answers.push(n);
  if (!mode) {
    state.win = n === question[0];
    state.done = state.win || state.answers.length === 4;
  } else {
    state.win = group.includes(x);
    state.done = true;
    let repeats = Object.entries(db).filter(
      ([k, v]) =>
        k !== key && k.split("/")[1] === "2" && v.win && v.answers[0] === n,
    ).length;
    let common = [
      "Toimari",
      "Haulikkohiisi",
      "Kolmisilmä",
      "Double Spell",
      "Spark Bolt",
      "Mato",
      "Homing",
      "Water",
      "Chainsaw",
      "Black Hole",
      "Stevari",
      "Ukko",
      "Hämis",
      "Kolmi",
      "Snipuhiisi",
      "Triple Spell",
      "Magic Bolt",
      "Bomb",
      "Speed Up",
      "Damage Plus",
      "Ylialkemisti",
      "Sauvojen tuntija",
      "Digging Bolt",
      "All-Seeing Eye",
      "Wand Refresh",
      "Teleport Bolt",
      "Luminous Drill",
      "Fireball",
      "Double Scatter Spell",
      "Parantajahiisi",
      "Skoude",
    ].includes(n);
    let score = Math.max(25, (common ? 50 : 100) - 25 * repeats);
    state.msg = state.win
      ? label(x) + " · +" + score + " points"
      : label(group[0]) + " (one possible pick) · 0 points";
    state.score = state.win ? score : 0;
  }
  save();
  render();
}
function tick() {
  let t = new Date(86400000 - (Date.now() % 86400000))
    .toISOString()
    .slice(11, 19);
  $("footer").innerHTML = "Next daily in <strong>" + t + "</strong>";
}
setInterval(
  () =>
    Math.floor(Date.now() / 86400000) !== day ? location.reload() : tick(),
  1000,
);
$("#stats").innerHTML = icon(4);
function modal(title, content) {
  $("dialog").innerHTML =
    '<button id="close">×</button><h2>' + title + "</h2>" + content;
  $("dialog").showModal();
}
document.onclick = (e) => {
  let b = e.target.closest("button");
  if (!e.target.closest(".entry") && $("#list")) $("#list").innerHTML = "";
  if (!b) return;
  let d = b.dataset;
  if (d.mode != null) {
    mode = +d.mode;
    round = 0;
    load();
  }
  if (b.id === "next" && round + 1 === [clues, wands, groups][mode].length) {
    modal(
      "Set complete",
      "<p>You finished every puzzle in this mode. Try another tab or return tomorrow.</p>",
    );
    return;
  }
  if (b.id === "daily" || b.id === "next") {
    round = b.id === "daily" ? 0 : round + 1;
    load();
  }
  if (b.id === "help")
    modal(
      "How to play",
      '<p>Spell DLE · Guess in four tries. Choose a suggestion or press Enter.</p><p>Wand Puzzle · Pick spells in casting order, then cast. Retry as often as you like.</p><p>Krillion · Name one matching entry. Finnish names, translations and nicknames like the CEO work. Familiar picks start at 50 points, others at 100. Each previous successful use on this device subtracts 25, down to 25.</p><p>New puzzles at 00:00 UTC. Solve any daily to extend your streak.</p>Names and categories adapted from <a href="https://noita.wiki.gg/wiki/Spells">Spells</a> and <a href="https://noita.wiki.gg/wiki/Enemies">Enemies</a> by Noita Wiki contributors. <a href="https://creativecommons.org/licenses/by-nc-sa/3.0/">CC BY-NC-SA</a>. Original fan art.',
    );
  if (["streak", "stats"].includes(b.id))
    modal(
      "Statistics",
      "<p>" +
        streak() +
        " day streak</p>" +
        modes
          .map((n, i) => {
            let a = Object.keys(db).filter(
              (k) => +k.split("/")[1] === i && db[k].done,
            );
            return (
              "<p>" +
              n +
              " · " +
              a.filter((k) => db[k].win).length +
              " / " +
              a.length +
              " solved</p>"
            );
          })
          .join("") +
        "Krillion points · " +
        Object.values(db).reduce((a, x) => a + (x.score || 0), 0),
    );
  if (b.id === "close") $("dialog").close();
  if (
    mode === 1 &&
    !state.done &&
    (d.add != null || d.remove != null || b.id === "cast")
  ) {
    state.msg = "";
    if (d.add != null && state.slots.length < question.slots.length)
      state.slots.push(+d.add);
    if (d.remove != null) state.slots.splice(+d.remove, 1);
    if (b.id === "cast") {
      state.done = state.win = question.slots.every(
        (n, i) => question.pool[state.slots[i]] === n,
      );
      state.msg = "Try a different order or spell combination.";
    }
    save();
    render();
  }
};
load();
