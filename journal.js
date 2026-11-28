const contentFiles = {
  home: "briefing",
  "session-zero": "session-zero",
  journal: "sessions",
  quests: "quests",
  reference: "reference",
  maps: "maps",
  radio: "broadcasts",
};

const views = [...document.querySelectorAll("[data-view]")];
const navLinks = [...document.querySelectorAll(".nav a")];
const find = (id) => document.getElementById(id);

const sessionTrackerFields = [
  ["sessionDate", "Session date"],
  ["elapsedGameTime", "Elapsed game time"],
  ["location", "Location"],
  ["majorEvents", "Major events/party decisions"],
  ["npcs", "NPCs involved"],
  ["questsAndClues", "Quests/Clues"],
  ["capsRewardsGear", "Caps/Rewards/Gear"],
  ["injuriesRadiation", "Injuries/Radiation"],
  ["factionInfluence", "Faction influence"],
  ["misc", "Misc."],
  ["nextSessionSetup", "Next Session setup"],
];

function node(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function internalLink(path, label) {
  const link = node("a", label, "text-link");
  link.href = "#" + path;
  return link;
}

function emptyState(message) {
  return node("p", message, "notice");
}

function textList(items) {
  const list = node("ul");
  for (const item of items) list.append(node("li", item));
  return list;
}

function labelDetail(label, detail, className) {
  const line = node("p", undefined, className);
  line.append(node("strong", label + " "), detail);
  return line;
}

function related(paths, records) {
  const links = node("div", undefined, "link-row");
  for (const path of paths ?? []) {
    const entry = records.get(path);
    if (entry) links.append(internalLink(path, entry.title));
    else console.warn("Unknown journal link:", path);
  }
  return links.childElementCount ? links : "";
}

function metaLine(label, sample) {
  const meta = node("p", label, "entry-meta");
  if (sample) meta.append(node("span", "Sample", "sample-label"));
  return meta;
}

function entryPanel(section, entry, heading = "h2") {
  const panel = node("article", undefined, "panel");
  panel.id = section + "/" + entry.id;
  panel.tabIndex = -1;
  panel.append(node(heading, entry.title));
  if (entry.sample && section !== "journal") panel.prepend(metaLine("", true));
  return panel;
}

function summaryPanel(section, entry, heading) {
  const panel = entryPanel(section, entry, heading);
  if (entry.summary) panel.append(node("p", entry.summary));
  return panel;
}

function renderList(container, entries, message, render) {
  container.append(...(entries.length ? entries.map(render) : [emptyState(message)]));
}

function renderGroups(container, entries, field, groups, render) {
  for (const [key, name, message] of groups) {
    const group = node("section", undefined, "group");
    const list = node("div", undefined, "entry-list");
    group.append(node("h2", name), list);
    renderList(list, entries.filter((entry) => entry[field] === key), message, render);
    container.append(group);
  }
}

function sessionTracker(data) {
  const tracker = node("div", undefined, "details-grid");
  for (const [key, title] of sessionTrackerFields) {
    const value = data[key];
    const field = node("div");
    field.append(node("h3", title));
    if (Array.isArray(value)) {
      const items = value.filter((item) => item.trim());
      if (items.length) field.append(textList(items));
    } else if (value?.trim()) {
      field.append(node("p", value));
    }
    tracker.append(field);
  }
  return tracker;
}

function sessionPanel(session) {
  const panel = entryPanel("journal", session);
  const metadata = ["Session " + session.number, session.date].filter(Boolean).join(" · ");
  panel.prepend(metaLine(metadata, session.sample));
  for (const paragraph of session.recap ?? []) panel.append(node("p", paragraph));

  if (session.tracker) panel.append(sessionTracker(session.tracker));

  if (!session.tracker || session.discoveries?.length || session.questions?.length) {
    const details = node("div", undefined, "details-grid");
    for (const [title, entries, empty] of [
      ["Discoveries", session.discoveries, "No discoveries recorded."],
      ["Unresolved questions", session.questions, "No open questions recorded."],
    ]) {
      const section = node("div");
      section.append(node("h3", title), entries?.length ? textList(entries) : node("p", empty));
      details.append(section);
    }
    panel.append(details);
  }
  return panel;
}

function briefingPanel(label, title, note, sample) {
  const panel = node("article", undefined, "panel");
  const eyebrow = node("p", label, "eyebrow");
  if (sample) eyebrow.append(node("span", "Sample", "sample-label"));
  panel.append(eyebrow, node("h2", title));
  if (note) panel.append(node("p", note));
  return panel;
}

function renderHome(briefing, sessions, records) {
  const selectedQuest = records.get("quests/" + briefing.objectiveQuest);
  const quest = selectedQuest?.status === "active" ? selectedQuest : null;
  const objective = briefingPanel("Current objective", quest?.title ?? "No objective selected",
    quest?.nextStep ?? quest?.summary, briefing.sample || quest?.sample);
  if (quest) {
    const links = node("div", undefined, "link-row");
    links.append(internalLink("quests/" + quest.id, "Open quest"));
    objective.append(links);
  }

  const destination = briefing.destination;
  const next = briefingPanel("Headed next", destination?.name ?? "The party is still deciding", destination?.note, briefing.sample);
  const links = node("div", undefined, "link-row");
  if (records.has("reference/" + destination?.place)) links.append(internalLink("reference/" + destination.place, "Place notes"));
  if (records.has("maps/" + destination?.map)) links.append(internalLink("maps/" + destination.map, "View map"));
  if (links.childElementCount) next.append(links);
  find("briefing").append(objective, next);

  const latest = sessions.find((session) => !session.sample) ?? sessions[0];
  if (!latest) {
    find("latest").append(emptyState("The first recap will appear here after the party’s first outing."));
    return;
  }
  const recap = node("article", undefined, "panel");
  recap.append(
    metaLine(["Session " + latest.number, latest.date].filter(Boolean).join(" · "), latest.sample),
    node("h3", latest.title),
  );
  const events = latest.tracker?.majorEvents;
  const paragraphs = latest.recap?.length ? latest.recap : [events].flat().filter((item) => item?.trim());
  for (const paragraph of paragraphs) recap.append(node("p", paragraph));
  const journalLink = node("div", undefined, "link-row");
  journalLink.append(internalLink("journal/" + latest.id, "Read the full entry"));
  recap.append(journalLink);
  find("latest").append(recap);
}

function routeSketch(stops, records) {
  const sketch = node("div", undefined, "map-sketch");
  const canvas = node("canvas");
  canvas.width = 900;
  canvas.height = 450;
  canvas.setAttribute("aria-hidden", "true");
  sketch.append(canvas);
  const ink = canvas.getContext("2d");
  if (ink) {
    ink.beginPath();
    ink.lineWidth = 4;
    ink.strokeStyle = "#76543a";
    ink.setLineDash([12, 9]);
    stops.forEach((stop, index) => {
      const x = stop.x * canvas.width / 100;
      const y = stop.y * canvas.height / 100;
      if (index === 0) ink.moveTo(x, y);
      else ink.lineTo(x, y);
    });
    ink.stroke();
  }
  const list = node("ol", undefined, "map-list");
  stops.forEach((stop, index) => {
    const path = "reference/" + stop.place;
    const linked = records.has(path);
    const pin = linked ? internalLink(path, String(index + 1)) : node("span", String(index + 1));
    pin.className = "map-pin";
    pin.style.left = stop.x + "%";
    pin.style.top = stop.y + "%";
    pin.setAttribute(linked ? "aria-label" : "aria-hidden", linked ? stop.name : "true");
    sketch.append(pin);

    const landmark = node("li");
    landmark.append(linked ? internalLink(path, stop.name) : stop.name);
    list.append(landmark);
  });
  return [sketch, list];
}

function renderMap(entry, records) {
  const panel = summaryPanel("maps", entry);
  if (entry.image && /^[\w-]+\.(?:jpg|jpeg|png|webp|avif)$/i.test(entry.image)) {
    const picture = node("img", undefined, "map-image");
    picture.src = "./" + entry.image;
    picture.alt = entry.alt || entry.title;
    const link = node("a");
    link.href = picture.src;
    link.setAttribute("aria-label", "Open full-size map: " + entry.title);
    link.append(picture);
    panel.append(link);
  }
  if (entry.stops?.length) panel.append(...routeSketch(entry.stops, records));
  panel.append(related(entry.links, records));
  return panel;
}

function render(data, records) {
  const sessions = [...data.journal].sort((a, b) => b.number - a.number);
  renderHome(data.home, sessions, records);
  const journal = find("journal-content");
  renderList(journal, sessions, "No recaps yet. Check back after the first session.", sessionPanel);
  const blank = node("article", undefined, "panel");
  blank.append(node("h2", "Blank session entry"), sessionTracker({}));
  journal.append(blank);
  renderList(find("session-zero-content"), data["session-zero"], "Table agreements and character prep will appear here after Session 0.", (entry) => {
    const panel = summaryPanel("session-zero", entry);
    if (entry.items?.length) panel.append(textList(entry.items));
    panel.append(related(entry.links, records));
    return panel;
  });
  renderGroups(find("quests-content"), data.quests, "status", [
    ["active", "Active quests", "No active quests recorded yet."],
    ["completed", "Completed quests", "Finished quests will appear here."],
    ["lead", "Leads", "No leads recorded yet."],
  ], (entry) => {
    const panel = summaryPanel("quests", entry, "h3");
    if (entry.status === "active") panel.append(labelDetail("Next step", entry.nextStep || "Still to be decided.", "next-step"));
    panel.append(related(entry.links, records));
    return panel;
  });
  renderGroups(find("reference-content"), data.reference, "type", [
    ["people", "People", "No people recorded yet."],
    ["places", "Places", "Places the party learns about will appear here."],
    ["factions", "Factions", "No factions recorded yet."],
  ], (entry) => {
    const panel = summaryPanel("reference", entry, "h3");
    panel.append(related(entry.links, records));
    return panel;
  });
  renderList(find("maps-content"), data.maps, "No maps recorded yet. Check back once the party has a route to share.", (entry) => renderMap(entry, records));
  const broadcastLabels = { heard: "Heard by the party", rumor: "Rumor · Unverified", unverified: "Unverified report" };
  renderList(find("radio-content"), data.radio, "Nothing on the dial yet. Heard broadcasts will appear here.", (entry) => {
    const panel = entryPanel("radio", entry);
    panel.classList.add("broadcast-card");
    if (entry.placeholder) {
      panel.lastElementChild.classList.add("eyebrow");
      return panel;
    }
    if (Number.isInteger(entry.number)) panel.prepend(node("p", "Broadcast " + entry.number, "eyebrow"));
    if (entry.status) {
      panel.append(node("p", Object.hasOwn(broadcastLabels, entry.status) ? broadcastLabels[entry.status] : "Unverified report",
        entry.status === "heard" ? "badge confirmed" : "badge"));
    }
    if (entry.summary) panel.append(node("p", entry.summary));
    if (entry.verification) panel.append(labelDetail("Verification", entry.verification, "verification"));
    if (entry.audio) {
      const player = node("audio", undefined, "broadcast-player");
      player.controls = true;
      player.preload = "none";
      player.src = "./" + entry.audio;
      player.setAttribute("aria-label", "Play " + entry.title);
      panel.append(player);
    }
    if (entry.transcript?.length) {
      const transcript = node("section", undefined, "broadcast-transcript");
      transcript.append(node("h3", "Transcript"));
      for (const paragraph of entry.transcript) transcript.append(node("p", paragraph));
      panel.append(transcript);
    }
    panel.append(related(entry.links, records));
    return panel;
  });
}

function showRoute(focus) {
  const hash = window.location.hash.slice(1);
  const path = hash.split("/")[0];
  const current = views.find((view) => view.dataset.view === path) ?? views[0];
  for (const view of views) view.hidden = view !== current;
  find("sample-banner").hidden = !current.querySelector(".sample-label");
  for (const link of navLinks) {
    if (link.hash === "#" + current.dataset.view) {
      link.setAttribute("aria-current", "page");
      find("current-page").textContent = link.textContent;
    } else {
      link.removeAttribute("aria-current");
    }
  }
  const heading = current.querySelector("h1");
  document.title = current.dataset.view === "home"
    ? "Ashes of the Iron Republic - Player Journal"
    : heading.textContent + " | Ashes of the Iron Republic";
  const entry = hash.includes("/") ? find(hash) : null;
  if (entry && current.contains(entry)) {
    entry.scrollIntoView({ block: "start" });
    if (focus) entry.focus({ preventScroll: true });
  } else if (focus) {
    window.scrollTo(0, 0);
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}

function initialize() {
  window.addEventListener("hashchange", () => showRoute(true));
  document.querySelector(".skip").addEventListener("click", (event) => {
    event.preventDefault();
    find("main").focus();
    find("main").scrollIntoView();
  });
  try {
    const entries = Object.entries(contentFiles).map(([section, file]) => {
      const data = globalThis.journalContent?.[file];
      const valid = section === "home"
        ? data && typeof data === "object" && !Array.isArray(data)
        : Array.isArray(data);
      if (!valid) {
        throw new Error("Check " + file + ".js and keep it next to index.html.");
      }
      return [section, data];
    });
    const records = new Map();
    for (const [section, list] of entries) {
      if (section === "home") continue;
      for (const record of list) records.set(section + "/" + record.id, record);
    }
    render(Object.fromEntries(entries), records);
    showRoute(false);
  } catch (error) {
    const notice = find("error");
    notice.textContent = "The journal couldn’t load. " + error.message;
    notice.hidden = false;
  } finally {
    find("loading").hidden = true;
  }
}

initialize();
