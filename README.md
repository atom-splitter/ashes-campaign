# Ashes of the Iron Republic - Player Journal

A static journal for players. The campaign artwork is supplied by the campaign owner. Entries marked **Sample** are fictional examples to replace.

## Preview locally

**Double-click `index.html` in File Explorer** to open the journal in your browser. Keep all site files beside it in the same folder. You can also drag `index.html` onto an open browser window. Refresh the browser after saving an edit.

## After a session

Use the blank entry at the bottom of the Session Journal as a guide. Give Codex your approved notes with the session number and title. For Next Session setup, share what the players know or agreed to do. Keep GM prep in your private notes.

| File | What to update |
| --- | --- |
| `sessions.js` | Add a record with a unique `id`, numeric `number`, and `title`. Add a `tracker` object for the session tracker and optional arrays for `recap`, `discoveries`, and `questions`. The top-level `date` is the optional in-world date. The journal sorts newest first. Home uses the latest approved recap or its major events if there’s no separate summary. |
| `quests.js` | Use `active`, `completed`, or `lead` for `status`. Add or update `nextStep` when the party knows what to do. |
| `briefing.js` | Point `objectiveQuest` to the ID of the active quest featured on Home. Set it to `null` if no objective is chosen. Set `destination` to `null` until the party decides. A destination can have a name, note, and optional `place` and `map` IDs. |
| `reference.js` | Update the party’s knowledge of entries with type `people`, `places`, or `factions`. |
| `session-zero.js` | Record agreed table practices, character prep, and player-facing logistics. Use `summary` and an optional `items` list. |
| `maps.js` | Add a route using ordered `stops` with `name`, `x` and `y` percentages, and an optional `place` ID. For a map image, save an approved image beside `index.html`. Use a filename with letters, numbers, hyphens, or underscores, set `image` to that filename, and add descriptive `alt` text. |
| `broadcasts.js` | Add one record per broadcast with a unique numeric `number`. Use `heard` for a directly heard signal, `rumor` or `unverified` for claims, and `verification` to explain what the party could confirm. To add a playable broadcast, save the MP3 beside `index.html`, set `audio` to its filename, and put the spoken words in `transcript` as a list of strings. |

Each file begins with two lines that register its content with the site. Edit the data after the second line’s equals sign and keep the closing semicolon. Follow the existing examples and use stable lowercase, hyphenated IDs. Optional `links` contain a section and an ID, such as `journal/session-2` or `quests/find-the-relay`. Briefing and map marker references use the bare ID. Remove `"sample": true` when replacing an example with approved content. Remove any leftover examples and links to them before sharing. To start with empty sections, assign `[]` in each list file and `{"objectiveQuest": null, "destination": null}` in the briefing file.

In a session’s `tracker` object, the template fields map in order to `sessionDate` (the date you played), `elapsedGameTime`, `location`, `majorEvents`, `npcs`, `questsAndClues`, `capsRewardsGear`, `injuriesRadiation`, `factionInfluence`, `misc`, and `nextSessionSetup`. Use a string or a list of strings for each field. You can omit fields without notes. Their headings will still appear in the entry.

## Before publishing

1. Treat every file here as public. Review the entire directory, including raw content files, images, hidden files, and filenames. Open images full-size and check labels, layers where applicable, and metadata. Keep the GM guide, tracker, unrevealed locations, future quests, and secret motives in a separate folder.
2. Review every entry against what players have seen or heard. Make sure uncertain reports are labeled, sample entries are removed, and linked entries also contain approved information.
3. Open `index.html` and click through the navigation and related links. Check the latest recap and quest status, and review on a narrow screen. For a later GitHub Pages setup, serve the folder containing `index.html` as the publishing root.

## Upload to GitHub Pages

Upload `index.html`, `styles.css`, all eight `.js` files, the three `.jpg` files, `Iron_Basin_Player_Safe_Map.png`, and `Radio Free Basin - Pilot - Take 12.mp3` together at the repository root. The pilot cue script is a local production document. Select the repository root as the Pages publishing source.
