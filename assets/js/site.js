/* BIOGLOW site interactions + Google Drive media.
   Replace the sample IDs in this file with your real Google Drive file IDs.
   Public website media must be shared as "Anyone with the link — Viewer".
*/
"use strict";

const DRIVE = {
  // Example ID placeholders are intentionally fake. Replace with actual IDs.
  TEAM_GROUP_PHOTO: "TEAM_GROUP_PHOTO_ID",
  ROBOT_HERO_PHOTO: "ROBOT_HERO_PHOTO_ID",
};

const TEAM_MEMBERS = [
  { name: "Naresh", role: "Team Captain", award: "BIOGLOW Award Winner", photo: "https://drive.google.com/uc?export=view&id=1A1_eu3qyazmnv6bBAQh_wMlkFZM_Xg2z" },
  { name: "Member Name 2", role: "Lead Programmer", award: "Programming & Testing", photo: "MEMBER_2_PHOTO_ID" },
  { name: "Member Name 3", role: "Robot Designer", award: "Robot Design", photo: "MEMBER_3_PHOTO_ID" },
  { name: "Member Name 4", role: "Innovation Researcher", award: "Innovation Project", photo: "MEMBER_4_PHOTO_ID" },
];

const GALLERY_PHOTOS = [
  { id: "TEAM_GROUP_PHOTO_ID", title: "BIOGLOW Team", category: "team", note: "Our team" },
  { id: "COMPETITION_PHOTO_1_ID", title: "Competition Day", category: "competition", note: "Competition memories" },
  { id: "PRACTICE_PHOTO_1_ID", title: "Practice Session", category: "practice", note: "Learning together" },
  { id: "ROBOT_MAIN_PHOTO_ID", title: "Our Robot", category: "robot", note: "Robot design" },
  { id: "INNOVATION_HERO_PHOTO_ID", title: "Innovation Project", category: "innovation", note: "Research and discovery" },
  { id: "COMPETITION_PHOTO_2_ID", title: "Team Celebration", category: "competition", note: "Season highlights" },
];

const GALLERY_VIDEOS = [
  { id: "ROBOT_RUN_VIDEO_ID", title: "Robot Run", note: "Our robot in action" },
  { id: "INNOVATION_PRESENTATION_VIDEO_ID", title: "Innovation Presentation", note: "Sharing our solution" },
];

function validDriveId(id) {
  return Boolean(id && !id.endsWith("_ID") && /^[a-zA-Z0-9_-]{10,}$/.test(id));
}
function driveThumb(id, width = 1200) {
  return `https://drive.google.com/thumbnail?id=${encodeURIComponent(id)}&sz=w${width}`;
}
function driveView(id) {
  return `https://drive.google.com/file/d/${encodeURIComponent(id)}/view`;
}
function drivePreview(id) {
  return `https://drive.google.com/file/d/${encodeURIComponent(id)}/preview`;
}
function placeholder(label) {
  const box = document.createElement("div");
  box.className = "drive-placeholder";
  const inner = document.createElement("div");
  const strong = document.createElement("strong");
  strong.textContent = label || "Google Drive photo";
  const small = document.createElement("small");
  small.textContent = "Replace the sample file ID in assets/js/site.js";
  inner.append(strong, small);
  box.append(inner);
  return box;
}

// Convert every image with data-drive-id to a Drive thumbnail or a clear placeholder.
document.querySelectorAll("img.drive-image").forEach(img => {
  const id = img.dataset.driveId;
  if (validDriveId(id)) {
    img.src = driveThumb(id);
    img.loading = "lazy";
    img.decoding = "async";
    img.referrerPolicy = "no-referrer";
    img.addEventListener("error", () => {
      const box = placeholder(img.dataset.alt || "Google Drive photo");
      img.replaceWith(box);
    }, { once: true });
  } else {
    const box = placeholder(img.dataset.alt || "Google Drive photo");
    img.replaceWith(box);
  }
});

// Responsive mobile navigation.
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  });
}

// Homepage team-member carousel.
const carousel = document.querySelector("#member-carousel");
if (carousel && TEAM_MEMBERS.length) {
  let current = 0;
  const dots = document.querySelector("#carousel-dots");
  const nameEl = document.querySelector("[data-member-name]");
  const roleEl = document.querySelector("[data-member-role]");
  const awardEl = document.querySelector("[data-member-award]");
  const imgEl = carousel.querySelector("img");

  function showMember(index) {
    current = (index + TEAM_MEMBERS.length) % TEAM_MEMBERS.length;
    const member = TEAM_MEMBERS[current];
    nameEl.textContent = member.name;
    roleEl.textContent = member.role;
    awardEl.textContent = member.award;
    imgEl.alt = `${member.name}, ${member.role}`;
    if (validDriveId(member.photo)) {
      imgEl.src = driveThumb(member.photo, 600);
      imgEl.hidden = false;
    } else {
      imgEl.removeAttribute("src");
      imgEl.hidden = true;
    }
    [...dots.children].forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
      dot.setAttribute("aria-pressed", String(i === current));
    });
  }

  TEAM_MEMBERS.forEach((member, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Show ${member.name}`);
    dot.addEventListener("click", () => showMember(i));
    dots.append(dot);
  });
  document.querySelector("[data-carousel-prev]")?.addEventListener("click", () => showMember(current - 1));
  document.querySelector("[data-carousel-next]")?.addEventListener("click", () => showMember(current + 1));
  showMember(0);
  let carouselTimer = window.setInterval(() => showMember(current + 1), 5000);
  carousel.addEventListener("mouseenter", () => window.clearInterval(carouselTimer));
  carousel.addEventListener("mouseleave", () => {
    window.clearInterval(carouselTimer);
    carouselTimer = window.setInterval(() => showMember(current + 1), 5000);
  });
}

// Gallery cards, filters, and photo lightbox.
const galleryGrid = document.querySelector("#gallery-grid");
const galleryFilters = document.querySelector("#gallery-filters");
const lightbox = document.querySelector("#lightbox");
const lightboxContent = document.querySelector("#lightbox-content");
const lightboxCaption = document.querySelector("#lightbox-caption");

function openPhoto(photo) {
  if (!lightbox || !validDriveId(photo.id)) return;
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
  lightboxCaption.textContent = photo.title;
  lightbox.showModal();
}
function renderGallery(filter = "all") {
  if (!galleryGrid) return;
  galleryGrid.replaceChildren();
  const items = GALLERY_PHOTOS.filter(item => validDriveId(item.id) && (filter === "all" || item.category === filter));
  if (!items.length) {
    galleryGrid.append(placeholder("Add your Google Drive photo IDs in assets/js/site.js"));
    return;
  }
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
    img.addEventListener("error", () => img.replaceWith(placeholder(item.title)), { once: true });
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
}
if (galleryGrid) renderGallery();
if (galleryFilters) {
  galleryFilters.addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    galleryFilters.querySelectorAll("[data-filter]").forEach(b => b.classList.toggle("active", b === button));
    renderGallery(button.dataset.filter);
  });
}

// Drive video embeds on Gallery page.
const videoGrid = document.querySelector("#video-grid");
if (videoGrid) {
  const available = GALLERY_VIDEOS.filter(video => validDriveId(video.id));
  if (!available.length) {
    videoGrid.append(placeholder("Add Google Drive video IDs in assets/js/site.js"));
  } else {
    available.forEach(video => {
      const card = document.createElement("article");
      card.className = "video-card";
      const frame = document.createElement("div");
      frame.className = "video-frame";
      const iframe = document.createElement("iframe");
      iframe.src = drivePreview(video.id);
      iframe.title = video.title;
      iframe.loading = "lazy";
      iframe.allow = "autoplay; encrypted-media; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      frame.append(iframe);
      const info = document.createElement("div");
      info.className = "video-info";
      const title = document.createElement("h3");
      title.textContent = video.title;
      const note = document.createElement("p");
      note.textContent = video.note;
      const link = document.createElement("a");
      link.className = "drive-link";
      link.href = driveView(video.id);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Open video in Google Drive ↗";
      info.append(title, note, link);
      card.append(frame, info);
      videoGrid.append(card);
    });
  }
}
lightbox?.addEventListener("click", event => { if (event.target === lightbox) lightbox.close(); });
lightbox?.addEventListener("close", () => lightboxContent.replaceChildren());
