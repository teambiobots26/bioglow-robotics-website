/* BIOGLOW — website interactions and Google Drive media.
   Google Drive files must be shared as: Anyone with the link — Viewer.
*/
"use strict";

const TEAM_MEMBERS = [
  { name: "Naresh Ramesh", role: "Lead Programmer", photo: "1A1_eu3qyazmnv6bBAQh_wMlkFZM_Xg2z" },
  { name: "Giselle D'Souza", role: "Mechanical Lead", photo: "1xoCIhdn4BapgBdBV8CdT94G9t4iCvf8a" },
  { name: "Bhagat Samidala", role: "Innovation Lead", photo: "1IWQY3U0wqiFnRF_dv1fTz3CQcOcU8JpI" },
  { name: "Maverick Hightower", role: "Strategist Lead", photo: "1WKccFqSWl3on_4e42M_-4h6U7Ay-h7d8" },
  { name: "Geet Jakhalekar", role: "Attachment Engineer Lead", photo: "1BnRBlw-GXhUMNEDw2WmArD2AhBgGVVeY" },
  { name: "Reeshav Shah", role: "Sensor & Calibration Lead", photo: "1tAoNk5XoLOXSCVAZt0TZiddcXBD5sZLp" },
  { name: "Akshaya Nandigam", role: "Captain", photo: "1AE5FN-aH939I3GftT54Ei3MMrJZc99Kw" },
  { name: "Sadhika Shrivastava", role: "Prototype Builder", photo: "1A01TUVFJEU6s20vyi8kHiKbZIWIZNw-6" },
  { name: "Tejdeep Reddy Chimalamarri", role: "Core Values Lead", photo: "19CR6o3Ssq8XP6zlJ91jU_76r3oynsZc6" },
  { name: "Rudransh Shirke", role: "Lead Designer", photo: "1DcWRh_bUM40ZjLcRiFGKqIBODE2Wd0oo" }
];

const TEAM_GROUP_PHOTO = "1xiOiEJJilub3qIBuM4y9v836YiQBdFTF";
const GALLERY_PHOTOS = [
  { id: TEAM_GROUP_PHOTO, title: "BIO BOTS Team", category: "team", note: "The team behind BIOGLOW" },
  ...TEAM_MEMBERS.map(member => ({ id: member.photo, title: member.name, category: "team", note: member.role }))
];

// Optional: paste your deployed Google Apps Script Web App URL here.
// The script should return JSONP using the callback parameter.
const COMPETITION_GALLERY_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyet1lKEEIzMfwARtSFuSRzh03AZkHpogvRAZujWe9M0R4tpU2FOhtOkej6-UmW2XgQMQ/exec";

function validDriveId(id) {
  return typeof id === "string" && /^[A-Za-z0-9_-]{10,}$/.test(id) && !id.endsWith("_ID");
}

function driveThumb(id, width = 1200) {
  return `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${width}`;
}

function driveView(id) {
  return `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
}

function makePlaceholder(label) {
  const box = document.createElement("div");
  box.className = "drive-placeholder";
  const inner = document.createElement("div");
  const title = document.createElement("strong");
  const note = document.createElement("small");
  title.textContent = label || "Photo unavailable";
  note.textContent = "Check that the Google Drive file is shared with link access.";
  inner.append(title, note);
  box.append(inner);
  return box;
}

// Load Drive images used directly in page markup.
document.querySelectorAll("img.drive-image").forEach(img => {
  if (img.closest("#member-carousel")) return;
  const id = img.dataset.driveId;
  if (!validDriveId(id)) {
    img.replaceWith(makePlaceholder(img.dataset.alt || "Google Drive photo"));
    return;
  }
  img.src = driveThumb(id);
  img.loading = "lazy";
  img.decoding = "async";
  img.referrerPolicy = "no-referrer";
  img.addEventListener("error", () => img.replaceWith(makePlaceholder(img.dataset.alt || "Google Drive photo")), { once: true });
});

// Accessible responsive navigation.
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }));
}

// Team directory: restore the full member-card grid on team.html.
const teamDirectory = document.querySelector("#team-directory-grid");
if (teamDirectory) {
  teamDirectory.replaceChildren();
  TEAM_MEMBERS.forEach((member, index) => {
    const card = document.createElement("article");
    card.className = "team-directory-card";

    const photoWrap = document.createElement("div");
    photoWrap.className = "team-directory-photo-wrap";
    const img = document.createElement("img");
    img.className = "team-directory-photo";
    img.src = driveThumb(member.photo, 700);
    img.alt = `${member.name}, ${member.role}`;
    img.loading = "lazy";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    img.addEventListener("error", () => {
      img.hidden = true;
      const fallback = document.createElement("div");
      fallback.className = "team-directory-fallback";
      fallback.textContent = member.name.split(/\s+/).map(part => part[0]).slice(0, 2).join("").toUpperCase();
      fallback.setAttribute("aria-label", `${member.name} photo unavailable`);
      photoWrap.insertBefore(fallback, number);
    }, { once: true });

    const number = document.createElement("span");
    number.className = "team-directory-number";
    number.textContent = String(index + 1).padStart(2, "0");
    photoWrap.append(img, number);

    const info = document.createElement("div");
    info.className = "team-directory-card-info";
    const kicker = document.createElement("span");
    kicker.className = "team-directory-kicker";
    kicker.textContent = "THE BIO BOTS";
    const name = document.createElement("h3");
    name.textContent = member.name;
    const role = document.createElement("p");
    role.textContent = member.role;
    info.append(kicker, name, role);
    card.append(photoWrap, info);
    teamDirectory.append(card);
  });
}

// Team member spotlight carousel.
const carousel = document.querySelector("#member-carousel");
if (carousel && TEAM_MEMBERS.length) {
  let current = 0;
  const dots = document.querySelector("#carousel-dots");
  const count = document.querySelector("#member-count");
  const nameEl = document.querySelector("[data-member-name]");
  const roleEl = document.querySelector("[data-member-role]");
  const imgEl = carousel.querySelector("img.drive-image");

  function showMember(index) {
    current = (index + TEAM_MEMBERS.length) % TEAM_MEMBERS.length;
    const member = TEAM_MEMBERS[current];
    if (nameEl) nameEl.textContent = member.name;
    if (roleEl) roleEl.textContent = member.role;
    if (count) count.textContent = `${String(current + 1).padStart(2, "0")} / ${String(TEAM_MEMBERS.length).padStart(2, "0")}`;

    if (imgEl) {
      imgEl.hidden = false;
      imgEl.alt = `${member.name}, ${member.role}`;
      imgEl.onerror = () => {
        if (imgEl.dataset.currentDriveId === member.photo) {
          imgEl.hidden = true;
          let fallback = carousel.querySelector(".drive-placeholder");
          if (!fallback) {
            fallback = makePlaceholder(`${member.name}'s photo is unavailable`);
            carousel.insertBefore(fallback, carousel.querySelector(".spotlight-info"));
          }
        }
      };
      imgEl.dataset.currentDriveId = member.photo;
      imgEl.src = driveThumb(member.photo, 700);
      const fallback = carousel.querySelector(".drive-placeholder");
      if (fallback) fallback.remove();
    }
    if (dots) [...dots.children].forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
      dot.setAttribute("aria-pressed", String(i === current));
    });
  }

  if (dots) {
    dots.replaceChildren();
    TEAM_MEMBERS.forEach((member, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot";
      dot.setAttribute("aria-label", `Show ${member.name}`);
      dot.setAttribute("aria-pressed", String(i === 0));
      dot.addEventListener("click", () => showMember(i));
      dots.append(dot);
    });
  }
  document.querySelector("[data-carousel-prev]")?.addEventListener("click", () => showMember(current - 1));
  document.querySelector("[data-carousel-next]")?.addEventListener("click", () => showMember(current + 1));
  showMember(0);

  let timer = window.setInterval(() => showMember(current + 1), 6000);
  const pause = () => window.clearInterval(timer);
  const resume = () => { window.clearInterval(timer); timer = window.setInterval(() => showMember(current + 1), 6000); };
  carousel.addEventListener("mouseenter", pause);
  carousel.addEventListener("mouseleave", resume);
  carousel.addEventListener("focusin", pause);
  carousel.addEventListener("focusout", resume);
}

// Gallery cards and photo lightbox (used by gallery.html when its grid is present).
const galleryGrid = document.querySelector("#gallery-grid");
const galleryFilters = document.querySelector("#gallery-filters");
const lightbox = document.querySelector("#lightbox");
const lightboxContent = document.querySelector("#lightbox-content");
const lightboxCaption = document.querySelector("#lightbox-caption");

function openPhoto(photo) {
  if (!lightbox || !lightboxContent || !validDriveId(photo.id)) return;
  lightboxContent.replaceChildren();
  const img = document.createElement("img");
  img.src = driveThumb(photo.id, 2000);
  img.alt = photo.title;
  img.referrerPolicy = "no-referrer";
  const link = document.createElement("a");
  link.className = "drive-link";
  link.href = driveView(photo.id);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Open original in Google Drive ↗";
  lightboxContent.append(img, link);
  if (lightboxCaption) lightboxCaption.textContent = photo.title;
  lightbox.showModal();
}

let activeGalleryFilter = "all";

function renderGallery(filter = "all") {
  if (!galleryGrid) return;
  activeGalleryFilter = filter;
  galleryGrid.replaceChildren();
  const items = GALLERY_PHOTOS.filter(item => validDriveId(item.id) && (filter === "all" || item.category === filter));
  items.forEach(item => {
    const card = document.createElement("article");
    card.className = "gallery-card";
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-label", `Preview ${item.title}`);
    const img = document.createElement("img");
    img.src = driveThumb(item.id);
    img.alt = item.title;
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.addEventListener("error", () => img.replaceWith(makePlaceholder(item.title)), { once: true });
    button.append(img);
    button.addEventListener("click", () => openPhoto(item));
    const meta = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = item.title;
    const note = document.createElement("p");
    note.textContent = item.note;
    meta.append(title, note);
    card.append(button, meta);
    galleryGrid.append(card);
  });
  if (!items.length) galleryGrid.append(makePlaceholder("No photos in this category yet"));
}

if (galleryGrid) renderGallery();

// Automatically add every image from the configured Google Drive folder.
// Existing team/practice/robot/innovation gallery items remain unchanged.
if (
  galleryGrid &&
  COMPETITION_GALLERY_SCRIPT_URL &&
  !COMPETITION_GALLERY_SCRIPT_URL.includes("PASTE_YOUR_")
) {
  window.loadCompetitionPhotos = photos => {
    if (!Array.isArray(photos)) return;

    const existingIds = new Set(GALLERY_PHOTOS.map(photo => photo.id));

    photos.forEach(photo => {
      if (!photo || !validDriveId(photo.id) || existingIds.has(photo.id)) return;

      GALLERY_PHOTOS.push({
        id: photo.id,
        title: photo.title || "Competition photo",
        category: "competition",
        note: "BIOGLOW competition"
      });

      existingIds.add(photo.id);
    });

    renderGallery(activeGalleryFilter);
  };

  const driveGalleryScript = document.createElement("script");
  driveGalleryScript.src =
    COMPETITION_GALLERY_SCRIPT_URL +
    (COMPETITION_GALLERY_SCRIPT_URL.includes("?") ? "&" : "?") +
    "callback=loadCompetitionPhotos";
  driveGalleryScript.async = true;
  driveGalleryScript.onerror = () => {
    console.error("Could not load Competition photos from Google Drive.");
  };
  document.head.append(driveGalleryScript);
}

if (galleryFilters) galleryFilters.addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  galleryFilters.querySelectorAll("[data-filter]").forEach(item => item.classList.toggle("active", item === button));
  renderGallery(button.dataset.filter);
});

lightbox?.addEventListener("click", event => { if (event.target === lightbox) lightbox.close(); });
lightbox?.addEventListener("close", () => lightboxContent?.replaceChildren());
