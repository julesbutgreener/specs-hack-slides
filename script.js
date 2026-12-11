// ================================================================
// BENDING REALITY — media configuration
// Replace the paths below with your own MP4 files inside assets/videos.
// Videos remain as placeholders when no file has been configured.
// ================================================================
const MEDIA = {
  "capture-demo.mp4": "assets/videos/capture-demo.mp4",
  "texture-demo.mp4": "assets/videos/texture-demo.mp4",
  "remix-demo.mp4": "assets/videos/remix-demo.mp4",
  "compass-demo.mp4": "assets/videos/compass-demo.mp4",
  "reprojection-demo.mp4": "assets/videos/reprojection-demo.mp4"
};

const slides = [...document.querySelectorAll(".slide")];
const currentSlide = document.getElementById("currentSlide");
const progressBar = document.getElementById("progressBar");
const overview = document.getElementById("overview");
const overviewGrid = document.getElementById("overviewGrid");
let active = 0;
let transitionTimer = null;

function showSlide(index, direction = 1) {
  if (index < 0 || index >= slides.length || index === active) return;

  const oldSlide = slides[active];
  const nextSlide = slides[index];

  if (transitionTimer) window.clearTimeout(transitionTimer);
  slides.forEach((slide) => slide.classList.remove("is-leaving"));
  slides.forEach((slide) => {
    if (slide !== nextSlide) slide.classList.remove("is-active");
  });

  oldSlide.classList.add("is-leaving");
  nextSlide.classList.remove("is-leaving");
  nextSlide.classList.add("is-active");

  active = index;
  transitionTimer = window.setTimeout(() => {
    slides.forEach((slide) => slide.classList.remove("is-leaving"));
    transitionTimer = null;
  }, 420);

  updateInterface();
}

function updateInterface() {
  const number = active + 1;
  currentSlide.textContent = String(number).padStart(2, "0");
  progressBar.style.width = `${(number / slides.length) * 100}%`;
  document.querySelectorAll("video").forEach((video) => {
    if (slides[active].contains(video) && video.src) video.play().catch(() => {});
    else video.pause();
  });
}

function next() { showSlide(active + 1, 1); }
function previous() { showSlide(active - 1, -1); }

function openOverview() {
  overview.classList.add("is-open");
  overview.setAttribute("aria-hidden", "false");
}

function closeOverview() {
  overview.classList.remove("is-open");
  overview.setAttribute("aria-hidden", "true");
}

function toggleFullscreen() {
  if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
  else document.exitFullscreen?.();
}

function buildOverview() {
  const titles = [
    "Bending Reality", "The Question", "The Vision", "The Experience",
    "Capture", "Collect", "Remix", "Spatial Discovery", "Reprojection", "The Bigger Idea"
  ];
  titles.forEach((title, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "overview-card";
    button.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span><strong>${title}</strong>`;
    button.addEventListener("click", () => {
      closeOverview();
      showSlide(index, index >= active ? 1 : -1);
    });
    overviewGrid.appendChild(button);
  });
}

function accentNumbers() {
  const accentClasses = ["accent-r", "accent-g", "accent-b"];
  document.querySelectorAll(".eyebrow").forEach((label, index) => {
    const text = label.firstChild;
    if (text && /^\s*\d{2}\s/.test(text.textContent)) {
      const match = text.textContent.match(/^\s*(\d{2})(.*)$/);
      if (match) {
        label.innerHTML = `<span class="accent-number ${accentClasses[index % 3]}">${match[1]}</span>${match[2]}`;
      }
    }
  });

  document.querySelectorAll(".stage-number").forEach((number, index) => {
    number.classList.add(accentClasses[index % 3]);
  });
}

// Configure placeholder media. Browser-safe and silent if files do not exist.
document.querySelectorAll("[data-video-slot]").forEach((slot) => {
  const key = slot.dataset.videoSlot;
  const path = MEDIA[key];
  if (!path) return;
  const video = slot.querySelector("video");
  video.src = path;
  video.addEventListener("loadeddata", () => slot.classList.add("has-video"));
  video.addEventListener("click", () => video.paused ? video.play() : video.pause());
  video.load();
});

window.addEventListener("keydown", (event) => {
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement || event.target instanceof HTMLVideoElement) return;
  if (event.key === "Escape") {
    if (overview.classList.contains("is-open")) closeOverview();
    else openOverview();
    return;
  }
  if (overview.classList.contains("is-open") && event.key !== "Escape") return;
  if (event.key === "ArrowRight" || event.code === "Space") { event.preventDefault(); next(); }
  if (event.key === "ArrowLeft") { event.preventDefault(); previous(); }
  if (event.key.toLowerCase() === "f") toggleFullscreen();
  if (event.key === "Home") showSlide(0, -1);
  if (event.key === "End") showSlide(slides.length - 1, 1);
});

document.getElementById("overviewButton").addEventListener("click", openOverview);
document.getElementById("closeOverview").addEventListener("click", closeOverview);

accentNumbers();
buildOverview();
updateInterface();
