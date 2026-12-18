# Noitadle

Run `npm ci` with Node 24, then `npm run dev -- --host 0.0.0.0 --port 5173`. Use `npm run build` for static hosting at a domain root.

## Editing the puzzles

In puzzles.js, each spell array starts with its exact name from names.json and four hints. Wand entries use an ordered slots array, a pool of available spells including duplicates, and an optional video URL. Put an MP4 in public/videos and set video to "/videos/example.mp4". The target text remains visible. Solutions compare exact spell sequences, without physics simulation.

In main.js edit groups for Krillion categories, aliases for nicknames and common for starting scores. Progress, streaks and repeat penalties live in browser localStorage. Daily selection rotates by UTC day. Practice cycles through the remaining entries.

## Data

names.json is an adapted list of names, translations and categories from Noita Wiki contributors, https://noita.wiki.gg/wiki/Spells and https://noita.wiki.gg/wiki/Enemies under https://creativecommons.org/licenses/by-nc-sa/3.0/ . The adapted data uses that same license. Each row is [name, English translation or empty string for spells, category]. Community aliases are additional. Original pixel icons are in icons.js. Unofficial fan project.
