/* Nelavista Summer Tech Bootcamp 2026 */

/* ------------------------------------------------------------------
   Links. Change them here and every button on the page follows.
   ------------------------------------------------------------------ */
const LINKS = {
  community: "https://chat.whatsapp.com/GhOve0pYW6IJCA1s8U97cz?mode=gi_t",
  speaker:
    "https://wa.me/2347087896654?text=" +
    encodeURIComponent(
      "Hello! I would love to speak at Nelavista Summer Tech Bootcamp 2026. I'd like to learn more about the opportunity."
    ),
};

/* ------------------------------------------------------------------
   2026 in numbers.
   Speakers, countries and sessions are counted from the data below.
   Add real reach figures here ONLY if you can back them up (WhatsApp
   group count, registration form, attendance logs). Anything left as
   null is not shown on the page.
   ------------------------------------------------------------------ */
const REACH = [
  { label: "students registered", value: null },   // e.g. "312"
  { label: "universities represented", value: null },
  { label: "peak live attendance", value: null },
];

/* Event window: 17 July 2026, 8:00 PM WAT to 23 July 2026, 10:00 PM WAT */
const EVENT_START = new Date("2026-07-17T20:00:00+01:00");
const EVENT_END = new Date("2026-07-23T22:00:00+01:00");

/* ------------------------------------------------------------------
   Speakers. Set image to null if there is no photo yet: the card
   then shows initials instead of a broken image.
   focus = CSS object-position for the crop (optional).
   ------------------------------------------------------------------ */
const speakers = [
  {
    name: "Ernest Gavor",
    role: "Edtech ecosystem strategist",
    org: "AEE & Africa Pavilion @ Bett",
    country: "Ghana",
    topic: "Education innovation in Africa",
    linkedin: "https://www.linkedin.com/in/ernestgavor",
    image: "assets/images/speakers/speaker-ernest-gavor.jpg",
  },
  {
    name: "Vivek Gupta",
    role: "Founder, immersive AI learning platform",
    org: null,
    country: "India",
    topic: "Building immersive AI learning ecosystems",
    linkedin: "https://www.linkedin.com/in/thevivekguptavg",
    image: "assets/images/speakers/speaker-vivek-gupta.jpg",
  },
  {
    name: "Durojaiye Yusuf O.",
    role: "Co-founder & AI lead researcher",
    org: "Tenancy AI",
    country: "Nigeria",
    topic: "AI research and sustainability (ESG)",
    linkedin: "https://www.linkedin.com/in/the-durojaiye",
    image: "assets/images/speakers/speaker-durojaiye-yusuf.jpg",
    focus: "50% 15%",
  },
  {
    name: "Epaphras Adelabi",
    role: "Entrepreneur · Lecturer in Business",
    org: "SaaS and edtech ventures",
    country: "United Kingdom",
    topic: "Product design and business strategy",
    linkedin: "https://www.linkedin.com/in/epaphrasadelabi",
    image: "assets/images/speakers/speaker-epaphras-adelabi.jpg",
  },
  {
    name: "Shoyombo (Olanrewaju) Moshood",
    role: "Data scientist & AI professional",
    org: "Mastercard Foundation Scholar",
    country: "Nigeria",
    topic: "Data science and AI in practice",
    linkedin: "https://www.linkedin.com/in/shoyombo-moshood-582003126",
    image: "assets/images/speakers/speaker-sholoyombo-moshood.jpg",
  },
  {
    name: "Sultanat (Erinlola) Bashir",
    role: "Frontend developer · Founder, HerDeen",
    org: "Chapter Lead, Girls Tech Unilorin",
    country: "Nigeria",
    topic: "Building for social impact with React and Next.js",
    linkedin: "https://www.linkedin.com/in/sultanat-bashir-018314328",
    image: "assets/images/speakers/speaker-sultanat-bashir.jpg",
    focus: "72% 40%",
  },
  {
    name: "Victor Ani-laju",
    role: "Founder, ePay · Author, HELP",
    org: "President, Victor University",
    country: "Nigeria",
    topic: "Entrepreneurship and building from scratch",
    linkedin: "https://www.linkedin.com/in/victoranilaju",
    image: null, // photo not supplied yet (expected: assets/images/speakers/speaker-victor-anilaju.jpg)
  },
];

const hosts = [
  {
    name: "Abdul Afeez (Adewale) Tella",
    short: "Abdul Afeez Tella",
    role: "Founder, Nelavista",
    bio: "Abdul Afeez runs Nelavista, a student education platform for Nigerian universities, and put this bootcamp together so students could hear directly from people already working in tech.",
    linkedin: "https://www.linkedin.com/in/abdul-afeez-tella-745aa03aa",
    image: "assets/images/hosts/host-abdul-afeez-tella.jpg",
  },
  {
    name: "Onovwiome (Tobiloba) Honourable Onome",
    short: "Onovwiome Tobiloba",
    role: "AI generalist & creativity coach",
    bio: "Tobiloba works across AI consulting and social media management, and is active in student leadership. Co-hosting the week.",
    linkedin: "https://www.linkedin.com/in/onovwiome-honourable-onome-3a28282b3",
    image: "assets/images/hosts/host-onovwiome-tobiloba.jpg",
  },
];

/* ------------------------------------------------------------------
   Helpers
   ------------------------------------------------------------------ */
const escapeHTML = (str) =>
  String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const initials = (name) =>
  name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

function photoHTML(person, alt) {
  const fallback = `<div class="photo-fallback" role="img" aria-label="${escapeHTML(person.name)} (photo not available)">${initials(person.name)}</div>`;
  if (!person.image) return fallback;
  const style = person.focus ? ` style="object-position:${escapeHTML(person.focus)}"` : "";
  return `<img src="${escapeHTML(person.image)}" alt="${escapeHTML(alt)}" loading="lazy" decoding="async"${style} data-fallback="${initials(person.name)}">`;
}

/* Swap any image that fails to load for an initials block */
function handleBrokenImages(root) {
  root.querySelectorAll("img[data-fallback]").forEach((img) => {
    const swap = () => {
      const div = document.createElement("div");
      div.className = "photo-fallback";
      div.setAttribute("role", "img");
      div.setAttribute("aria-label", img.alt);
      div.textContent = img.dataset.fallback;
      img.replaceWith(div);
    };
    if (img.complete && img.naturalWidth === 0) swap();
    else img.addEventListener("error", swap, { once: true });
  });
}

/* ------------------------------------------------------------------
   Rendering
   ------------------------------------------------------------------ */
function renderSpeakers() {
  const list = document.getElementById("speakerList");
  if (!list) return;

  list.innerHTML = speakers
    .map(
      (s) => `
    <li class="speaker">
      <div class="speaker-photo">${photoHTML(s, `${s.name}, ${s.role}`)}</div>
      <h3 class="speaker-name">${escapeHTML(s.name)}</h3>
      <p class="speaker-role">${escapeHTML(s.role)}</p>
      ${s.org ? `<p class="speaker-org">${escapeHTML(s.org)}</p>` : ""}
      <p class="speaker-topic"><span>Topic</span>${escapeHTML(s.topic)}</p>
      <p class="speaker-meta">
        <span>${escapeHTML(s.country)}</span>
        <a class="text-link" href="${escapeHTML(s.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(s.name)} on LinkedIn">LinkedIn</a>
      </p>
    </li>`
    )
    .join("");

  handleBrokenImages(list);
}

function renderHeroFaces() {
  const grid = document.getElementById("heroFaces");
  const caption = document.getElementById("heroFacesCaption");
  if (!grid) return;

  const withPhotos = speakers.filter((s) => s.image).slice(0, 6);
  grid.innerHTML = withPhotos
    .map((s) => {
      const style = s.focus ? ` style="object-position:${escapeHTML(s.focus)}"` : "";
      return `<img src="${escapeHTML(s.image)}" alt="${escapeHTML(s.name)}" width="300" height="375" decoding="async"${style}>`;
    })
    .join("");

  // Hide any face that fails to load rather than leaving a gap with an icon
  grid.querySelectorAll("img").forEach((img) => img.addEventListener("error", () => img.remove(), { once: true }));

  if (caption) {
    const names = withPhotos.slice(0, 3).map((s) => s.name.replace(/\s*\(.*?\)/g, ""));
    const others = speakers.length - names.length;
    caption.innerHTML = `With ${escapeHTML(names.join(", "))} and ${others} others. <a href="#speakers">See all speakers</a>`;
  }
}

function renderHosts() {
  const list = document.getElementById("hostList");
  if (list) {
    list.innerHTML = hosts
      .map(
        (h) => `
      <article class="host">
        <div class="host-photo">${photoHTML(h, h.name)}</div>
        <div>
          <h3 class="host-name">${escapeHTML(h.name)}</h3>
          <p class="host-role">${escapeHTML(h.role)}</p>
          <p class="host-bio">${escapeHTML(h.bio)}</p>
          <a class="text-link" href="${escapeHTML(h.linkedin)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(h.short)} on LinkedIn">LinkedIn</a>
        </div>
      </article>`
      )
      .join("");
    handleBrokenImages(list);
  }

  const footer = document.getElementById("footerHosts");
  if (footer) {
    footer.innerHTML = hosts
      .map((h) => `<li><a href="${escapeHTML(h.linkedin)}" target="_blank" rel="noopener noreferrer">${escapeHTML(h.short)} on LinkedIn</a></li>`)
      .join("");
  }
}

function renderNumbers() {
  const countries = new Set(speakers.map((s) => s.country)).size;
  const days = document.querySelectorAll(".programme .day").length;

  // Keep the hero fact in step with the speaker list
  const heroFact = document.querySelector('[data-fact="speakers"]');
  if (heroFact) heroFact.textContent = `${speakers.length}, from ${countries} countries`;

  const el = document.getElementById("editionNumbers");
  if (!el) return;
  const items = [
    ...REACH.filter((r) => r.value),
    { label: "live evening sessions", value: days },
    { label: "speakers", value: speakers.length },
    { label: "countries speakers joined from", value: countries },
  ];
  el.innerHTML = items
    .slice(0, 4)
    .map((n) => `<div><dt>${escapeHTML(n.label)}</dt><dd>${escapeHTML(n.value)}</dd></div>`)
    .join("");
}

/* ------------------------------------------------------------------
   Event status: honest about whether the event is upcoming, live or over
   ------------------------------------------------------------------ */
function watDateString(date) {
  // YYYY-MM-DD in West Africa Time (UTC+1, no DST)
  return new Date(date.getTime() + 60 * 60 * 1000).toISOString().slice(0, 10);
}

function updateEventStatus() {
  const el = document.getElementById("eventStatus");
  const now = new Date();
  let state, text;

  if (now < EVENT_START) {
    const days = Math.ceil((EVENT_START - now) / 86400000);
    state = "upcoming";
    text =
      days <= 1
        ? "Starts tonight at 8:00 PM WAT"
        : `Starts Friday 17 July, 8:00 PM WAT · ${days} days to go`;
  } else if (now <= EVENT_END) {
    const today = watDateString(now);
    const row = document.querySelector(`.day[data-date="${today}"]`);
    state = "live";
    text = row
      ? `Happening this week · ${row.querySelector(".day-num").textContent}: ${row.querySelector("h3").textContent}`
      : "Happening this week";
    if (row) row.classList.add("is-today");
  } else {
    state = "past";
    text = "The 2026 edition ran 17–23 July. The next one will be announced in the community first.";
  }

  if (el) {
    el.dataset.state = state;
    el.textContent = text;
    el.hidden = false;
  }
}

/* ------------------------------------------------------------------
   Links, navigation, FAQ, reveal
   ------------------------------------------------------------------ */
function applyLinks() {
  document.querySelectorAll("[data-link]").forEach((a) => {
    const href = LINKS[a.dataset.link];
    if (href) a.href = href;
  });
}

function setupHeader() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("siteNav");
  if (!header || !toggle || !nav) return;

  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector(".menu-toggle-label").textContent = open ? "Close" : "Menu";
    nav.classList.toggle("is-open", open);
  };

  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 861px)").addEventListener("change", (e) => e.matches && setOpen(false));
}

function setupFAQ() {
  document.querySelectorAll(".faq-q").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      item.classList.toggle("is-open", !open);
    });
  });
}

function setupReveal() {
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = document.querySelectorAll(".section-head, .split-body, .programme, .speakers, .hosts");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  targets.forEach((el) => {
    // Don't hide anything already on screen at load
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("reveal");
    observer.observe(el);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyLinks();
  renderHeroFaces();
  renderSpeakers();
  renderHosts();
  renderNumbers();
  updateEventStatus();
  setupHeader();
  setupFAQ();
  setupReveal();
});
