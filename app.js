const events = [
  {
    id: 1,
    title: "Future / Forward",
    posterTitle: "FUTURE\nFORWARD",
    type: "Talks",
    categories: ["Talks", "Tech"],
    date: "Dec 04",
    isoDate: "2026-12-04",
    host: "Innovation Cell · Industry meetup",
    location: "Auditorium · 5:30 PM",
    colors: ["#e8b477", "#302c2b"],
    symbol: "↗",
    posterTag: "NEXT UP",
    period: "upcoming",
    registrationUrl: "https://events.example.edu/register/future-forward",
  },
  {
    id: 2,
    title: "Make it. Break it. Build it.",
    posterTitle: "MAKE IT.\nBREAK IT.\nBUILD IT.",
    type: "Workshop",
    categories: ["Workshop", "Tech"],
    date: "Dec 06",
    isoDate: "2026-12-06",
    host: "Makers Club · LearnByDo",
    location: "Design Lab · 2:00 PM",
    colors: ["#cddc85", "#263a30"],
    symbol: "✳",
    posterTag: "WORKSHOP",
    period: "upcoming",
    registrationUrl: "https://events.example.edu/register/make-break-build",
  },
  {
    id: 3,
    title: "After Hours: Open Mic",
    posterTitle: "SAY IT\nOUT LOUD.",
    type: "Culture",
    categories: ["Culture", "Community"],
    date: "Dec 08",
    isoDate: "2026-12-08",
    host: "Arts Society · Talk show",
    location: "The Courtyard · 7:00 PM",
    colors: ["#e99c88", "#3b2e37"],
    symbol: "♫",
    posterTag: "ALL WELCOME",
    period: "upcoming",
    registrationUrl: "https://events.example.edu/register/after-hours",
  },
  {
    id: 4,
    title: "48-hour Build Sprint",
    posterTitle: "MAKE\nSOMETHING\nMATTER.",
    type: "Tech",
    categories: ["Tech", "Workshop"],
    date: "Dec 10",
    isoDate: "2026-12-10",
    host: "Code Collective · Hackathon",
    location: "Engineering Block · 9:00 AM",
    colors: ["#a6b9eb", "#222c4c"],
    symbol: "⌘",
    posterTag: "48 HOURS",
    period: "upcoming",
    registrationUrl: "https://events.example.edu/register/build-sprint",
  },
  {
    id: 5,
    title: "Stories from the Studio",
    posterTitle: "THE\nCREATIVE\nPROCESS",
    type: "Talks",
    categories: ["Talks", "Culture"],
    date: "Dec 12",
    isoDate: "2026-12-12",
    host: "Design Society · Alumni meetup",
    location: "Media Lab · 4:00 PM",
    colors: ["#d9b6db", "#3b2c47"],
    symbol: "✦",
    posterTag: "ALUMNI MEET",
    period: "upcoming",
    registrationUrl: "https://events.example.edu/register/stories-studio",
  },
  {
    id: 6,
    title: "One Campus, Many Cultures",
    posterTitle: "COME AS\nYOU ARE.",
    type: "Culture",
    categories: ["Culture", "Community"],
    date: "Dec 14",
    isoDate: "2026-12-14",
    host: "Cultural Council · Arts fest",
    location: "Main Quad · 12:00 PM",
    colors: ["#f1cb76", "#453324"],
    symbol: "✺",
    posterTag: "CULTURE FEST",
    period: "upcoming",
    registrationUrl: "https://events.example.edu/register/campus-cultures",
  },
  {
    id: 12,
    title: "The Big Idea Challenge",
    posterTitle: "THINK IT.\nPITCH IT.\nWIN IT.",
    type: "Competition",
    categories: ["Talks", "Tech"],
    date: "Dec 16",
    isoDate: "2026-12-16",
    host: "Entrepreneurship Cell · Pitch competition",
    location: "Innovation Hub · 1:00 PM",
    colors: ["#e6a3a0", "#452f36"],
    symbol: "✦",
    posterTag: "YOUR SHOT",
    period: "upcoming",
    registrationUrl: "https://events.example.edu/register/big-idea-challenge",
  },
  {
    id: 13,
    title: "A New Chapter Begins",
    posterTitle: "MEET YOUR\nNEXT\nCOMMUNITY.",
    type: "Orientation",
    categories: ["Community", "Tech"],
    date: "Dec 18",
    isoDate: "2026-12-18",
    host: "Robotics Chapter · Inauguration & orientation",
    location: "Seminar Hall · 4:00 PM",
    colors: ["#9ec3ad", "#293e37"],
    symbol: "✳",
    posterTag: "CHAPTER DAY",
    period: "upcoming",
    registrationUrl: "https://events.example.edu/register/chapter-day",
  },
  {
    id: 14,
    title: "Campus Futures Forum",
    posterTitle: "IDEAS FOR\nWHAT'S\nNEXT.",
    type: "Conference",
    categories: ["Talks", "Community"],
    date: "Dec 20",
    isoDate: "2026-12-20",
    host: "Student Council · Conference & presentations",
    location: "Auditorium · 10:00 AM",
    colors: ["#a6b0d7", "#30324a"],
    symbol: "◉",
    posterTag: "ONE DAY / MANY IDEAS",
    period: "upcoming",
    registrationUrl: "https://events.example.edu/register/campus-futures",
  },
  {
    id: 7,
    title: "Coffee & Career Stories",
    posterTitle: "THE NEXT\nCHAPTER",
    type: "Community",
    categories: ["Community", "Talks"],
    date: "Oct 22",
    isoDate: "2026-10-22",
    host: "Alumni Network · Student interaction",
    location: "Commons Café · 11:00 AM",
    colors: ["#d99874", "#3d2c24"],
    symbol: "☕",
    posterTag: "HAPPENING NOW",
    period: "happening",
    registrationUrl: "https://events.example.edu/register/career-stories",
  },
  {
    id: 8,
    title: "Pitch, Please!",
    posterTitle: "BIG IDEAS.\nSMALL STAGE.",
    type: "Talks",
    categories: ["Talks", "Tech"],
    date: "Oct 22",
    isoDate: "2026-10-22",
    host: "Entrepreneurship Cell · Idea pitching",
    location: "Room 204 · 3:00 PM",
    colors: ["#a4c9bd", "#273d3b"],
    symbol: "↗",
    posterTag: "HAPPENING NOW",
    period: "happening",
    registrationUrl: "https://events.example.edu/register/pitch-please",
  },
  {
    id: 9,
    title: "Club Fair: Find your thing",
    posterTitle: "THERE'S A\nPLACE FOR\nYOU HERE.",
    type: "Community",
    categories: ["Community", "Culture"],
    date: "Sep 18",
    isoDate: "2026-09-18",
    host: "Student Council · Club orientation",
    location: "Main Quad · 10:00 AM",
    colors: ["#e9ad83", "#42372d"],
    symbol: "✳",
    posterTag: "PAST EVENT",
    period: "past",
    registrationUrl: "https://events.example.edu/register/club-fair",
  },
  {
    id: 10,
    title: "Ideas Worth Sharing",
    posterTitle: "THINK\nOUT LOUD.",
    type: "Talks",
    categories: ["Talks", "Workshop"],
    date: "Sep 10",
    isoDate: "2026-09-10",
    host: "TEDx Campus · Poster presentations",
    location: "Lecture Hall · 1:00 PM",
    colors: ["#e7a59a", "#442e35"],
    symbol: "◉",
    posterTag: "PAST EVENT",
    period: "past",
    registrationUrl: "https://events.example.edu/register/ideas-worth-sharing",
  },
  {
    id: 11,
    title: "First Light: Chapter Welcome",
    posterTitle: "FIND YOUR\nOWN NORTH.",
    type: "Community",
    categories: ["Community", "Tech"],
    date: "Aug 26",
    isoDate: "2026-08-26",
    host: "IEEE Student Chapter · Orientation",
    location: "Innovation Hub · 4:30 PM",
    colors: ["#a8b8d9", "#2c3449"],
    symbol: "✦",
    posterTag: "PAST EVENT",
    period: "past",
    registrationUrl: "https://events.example.edu/register/first-light",
  },
];

const state = { period: "upcoming", category: "all", query: "", showAll: false };
const eventGrid = document.querySelector("#event-grid");
const emptyState = document.querySelector("#empty-state");
const resultCount = document.querySelector("#result-count");
const resultTitle = document.querySelector("#results-title");
const showAllButton = document.querySelector("#show-all");
const modal = document.querySelector("#modal-backdrop");
let toastTimer;
const workflowStorageKey = "gather-approval-flow";
const draftStorageKey = "gather-event-drafts";
const defaultWorkflow = ["Club Head", "Faculty Coordinator", "HoD", "Principal"];
let workflow = loadStoredValue(workflowStorageKey, defaultWorkflow);
let drafts = loadStoredValue(draftStorageKey, []);

function loadStoredValue(key, fallback) {
  try {
    const stored = window.localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch (error) {
    console.warn(`Could not load ${key} from local storage.`, error);
    return fallback;
  }
}

function saveStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Could not save ${key} to local storage.`, error);
    showToast("Changes could not be saved in this browser.");
  }
}

function renderEvent(event) {
  const [background, foreground] = event.colors;
  const isLive = event.period === "happening";
  const isPast = event.period === "past";
  const eventCard = document.createElement("article");
  eventCard.className = "event-card";

  const poster = document.createElement("div");
  poster.className = "poster";
  poster.style.setProperty("--poster-bg", background);
  poster.style.setProperty("--poster-ink", foreground);

  const kicker = document.createElement("div");
  kicker.className = "poster-kicker";
  kicker.innerHTML = `<span>GATHER / CAMPUS</span><span>2026</span>`;
  const posterTitle = document.createElement("div");
  posterTitle.className = "poster-title";
  posterTitle.textContent = event.posterTitle;
  const symbol = document.createElement("span");
  symbol.className = "poster-symbol";
  symbol.textContent = event.symbol;
  const posterMeta = document.createElement("div");
  posterMeta.className = "poster-meta";
  posterMeta.innerHTML = `<span>${event.type} / ${event.date}</span><span>MAKE<br>IT HAPPEN</span>`;
  const posterBadge = document.createElement("span");
  posterBadge.className = `poster-badge${isLive ? " poster-live" : ""}`;
  posterBadge.textContent = event.posterTag;
  poster.append(kicker, posterTitle, symbol, posterMeta, posterBadge);

  const info = document.createElement("div");
  info.className = "event-info";
  const metaRow = document.createElement("div");
  metaRow.className = "event-meta-row";
  metaRow.innerHTML = `<span class="event-category">${event.categories.join(" · ")}</span><span class="event-date">${event.date} · ${event.isoDate.slice(0, 4)}</span>`;
  const name = document.createElement("h4");
  name.className = "event-name";
  name.textContent = event.title;
  const host = document.createElement("p");
  host.className = "event-host";
  host.textContent = event.host;
  const bottom = document.createElement("div");
  bottom.className = "event-bottom";
  const location = document.createElement("span");
  location.className = "event-location";
  location.innerHTML = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 6.8c0 3.6-5 7.3-5 7.3S3 10.4 3 6.8a5 5 0 1 1 10 0Z"/><circle cx="8" cy="6.5" r="1.5"/></svg>`;
  location.append(document.createTextNode(event.location));
  const register = document.createElement("a");
  register.className = `register-button${isPast ? " past-button" : ""}`;
  register.href = event.registrationUrl;
  register.target = "_blank";
  register.rel = "noopener noreferrer";
  register.textContent = isPast ? "View recap ↗" : isLive ? "Join in ↗" : "Get a spot ↗";
  bottom.append(location, register);
  info.append(metaRow, name, host, bottom);
  eventCard.append(poster, info);
  return eventCard;
}

function getVisibleEvents() {
  const query = state.query.trim().toLowerCase();
  return events.filter((event) => {
    const matchesPeriod = event.period === state.period;
    const matchesCategory = state.category === "all" || event.categories.includes(state.category);
    const matchesQuery = !query || [event.title, event.host, event.type, ...event.categories].join(" ").toLowerCase().includes(query);
    return matchesPeriod && matchesCategory && matchesQuery;
  });
}

function render() {
  const filteredEvents = getVisibleEvents();
  const visibleEvents = state.showAll ? filteredEvents : filteredEvents.slice(0, 6);
  eventGrid.replaceChildren(...visibleEvents.map(renderEvent));
  emptyState.hidden = filteredEvents.length > 0;
  eventGrid.hidden = filteredEvents.length === 0;
  resultCount.textContent = `${filteredEvents.length} ${filteredEvents.length === 1 ? "event" : "events"}`;
  resultTitle.firstChild.textContent = state.period === "upcoming" ? "Coming up " : state.period === "happening" ? "Live on campus " : "The good old days ";
  showAllButton.hidden = filteredEvents.length <= 6 || state.showAll;
  showAllButton.textContent = "See all events ";
  const count = events.filter((event) => event.period === "upcoming").length;
  document.querySelector("#upcoming-count").textContent = count;
  document.querySelector("#hero-event-count").textContent = `${count} upcoming events to look forward to`;
}

document.querySelectorAll(".event-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    state.period = tab.dataset.period;
    state.showAll = false;
    document.querySelectorAll(".event-tab").forEach((item) => {
      const active = item === tab;
      item.classList.toggle("active", active);
      item.setAttribute("aria-selected", String(active));
    });
    render();
  });
});

document.querySelectorAll(".category-chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    state.category = chip.dataset.category;
    state.showAll = false;
    document.querySelectorAll(".category-chip").forEach((item) => item.classList.toggle("active", item === chip));
    render();
  });
});

document.querySelector("#event-search").addEventListener("input", (event) => {
  state.query = event.target.value;
  state.showAll = false;
  render();
});
document.querySelector("#clear-filters").addEventListener("click", () => {
  state.category = "all";
  state.query = "";
  document.querySelector("#event-search").value = "";
  document.querySelectorAll(".category-chip").forEach((chip) => chip.classList.toggle("active", chip.dataset.category === "all"));
  render();
});
showAllButton.addEventListener("click", () => {
  state.showAll = true;
  render();
});

function openOrganizer() {
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modal.querySelector("input").focus();
}
function closeOrganizer() {
  modal.hidden = true;
  document.body.style.overflow = "";
}
document.querySelector("#manage-open").addEventListener("click", openOrganizer);
document.querySelector("#closing-manage").addEventListener("click", openOrganizer);
document.querySelector("#modal-close").addEventListener("click", closeOrganizer);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeOrganizer();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) closeOrganizer();
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.querySelector("#event-search").focus();
  }
});

document.querySelector("#role-select").addEventListener("change", (event) => {
  const role = event.target.value;
  const leadership = role === "HoD" || role === "Principal";
  document.querySelector("#role-note").textContent = leadership
    ? `${role}s can review assigned events and configure the approval flow before an event is published.`
    : `${role}s can draft or review assigned events. Only HoD and Principal can change the approval flow.`;
    document.querySelector("#approval-steps").classList.toggle("leadership-preview", leadership);
    document.querySelectorAll(".approval-role").forEach((select) => { select.disabled = !leadership; });
    document.querySelector("#workflow-save").hidden = !leadership;
    renderDrafts();
});

  document.querySelectorAll(".approval-role").forEach((select) => {
    select.value = workflow[Number(select.getAttribute("aria-label").match(/\d+/)[0]) - 1];
    select.addEventListener("change", () => {
      select.closest("li").querySelector("strong").textContent = select.value;
    });
  });

  function showToast(message) {
    const toast = document.querySelector("#toast");
    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2600);
  }

  function renderDrafts() {
    const list = document.querySelector("#draft-list");
    const role = document.querySelector("#role-select").value;
    const activeDrafts = drafts.filter((draft) => draft.status !== "published" && draft.status !== "rejected");
    document.querySelector("#draft-count").textContent = activeDrafts.length;
    if (!drafts.length) {
      const empty = document.createElement("p");
      empty.className = "draft-empty";
      empty.textContent = "No drafts yet. Start planning something good.";
      list.replaceChildren(empty);
      return;
    }
    list.replaceChildren(...drafts.map((draft, index) => {
      const row = document.createElement("div");
      row.className = "draft-item";
      const top = document.createElement("div");
      top.className = "draft-item-top";
      const title = document.createElement("span");
      title.className = "draft-item-title";
      title.textContent = draft.title;
      const status = document.createElement("span");
      status.className = "draft-status";
      status.textContent = draft.status === "published" ? "PUBLISHED" : draft.status === "rejected" ? "NEEDS CHANGES" : `STEP ${draft.step + 1} / ${draft.approvalSequence.length}`;
      top.append(title, status);
      row.append(top);
      if (draft.status !== "published" && draft.status !== "rejected") {
        const actions = document.createElement("div");
        actions.className = "draft-item-actions";
        const nextRole = draft.approvalSequence[draft.step];
        const next = document.createElement("small");
        next.textContent = `Next: ${nextRole}`;
        const action = document.createElement("button");
        action.type = "button";
        action.textContent = role === nextRole ? "Approve" : "Awaiting review";
        action.disabled = role !== nextRole;
        action.addEventListener("click", () => {
          draft.step += 1;
          if (draft.step >= draft.approvalSequence.length) draft.status = "published";
          saveStoredValue(draftStorageKey, drafts);
          renderDrafts();
          showToast(draft.status === "published" ? `${draft.title} is approved and ready to publish.` : `${role} approved ${draft.title}.`);
        });
        actions.append(next, action);
        row.append(actions);
      }
      return row;
    }));
  }

  document.querySelector("#workflow-save").addEventListener("click", () => {
    workflow = Array.from(document.querySelectorAll(".approval-role"), (select) => select.value);
    saveStoredValue(workflowStorageKey, workflow);
    showToast("Approval flow saved for new event drafts.");
  });

document.querySelector("#event-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const eventTitle = String(formData.get("title")).trim();
  if (!eventTitle) return;
  const toast = document.querySelector("#draft-toast");
  const role = document.querySelector("#role-select").value;
  drafts.unshift({
    title: eventTitle,
    category: String(formData.get("category")),
    date: String(formData.get("date")),
    host: String(formData.get("host")).trim(),
    approvalSequence: [...workflow],
    step: 0,
    status: "pending",
  });
  saveStoredValue(draftStorageKey, drafts);
  renderDrafts();
  toast.textContent = `“${eventTitle}” is saved as a private draft and ready for the ${workflow[0]} to review.`;
  toast.hidden = false;
  event.currentTarget.reset();
  window.setTimeout(() => { toast.hidden = true; }, 5000);
});

renderDrafts();
render();
