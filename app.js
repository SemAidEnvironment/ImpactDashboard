import landscape from "./data/uganda-landscape.js";

const heroTitle = document.querySelector("#hero-title");
const heroSummary = document.querySelector("#hero-summary");
const heroMetrics = document.querySelector("#hero-metrics");
const overviewIntro = document.querySelector("#overview-intro");
const overviewPoints = document.querySelector("#overview-points");
const pillarList = document.querySelector("#pillar-list");
const approachIntro = document.querySelector("#approach-intro");
const stepGrid = document.querySelector("#step-grid");
const filterRow = document.querySelector("#filter-row");
const stopDetail = document.querySelector("#stop-detail");
const storyList = document.querySelector("#story-list");
const impactGrid = document.querySelector("#impact-grid");
const evidenceNote = document.querySelector("#evidence-note");
const quoteCard = document.querySelector("#quote-card");
const footerCopy = document.querySelector("#footer-copy");
const mapRoot = document.querySelector("#map");

const photoLightbox = document.createElement("div");
photoLightbox.className = "photo-lightbox";
photoLightbox.setAttribute("aria-hidden", "true");
photoLightbox.innerHTML = `
  <div class="photo-lightbox-backdrop" data-lightbox-close></div>
  <figure class="photo-lightbox-dialog" role="dialog" aria-modal="true" aria-label="Photo preview">
    <button class="photo-lightbox-close" type="button" aria-label="Close photo preview">&times;</button>
    <img class="photo-lightbox-image" alt="" />
  </figure>
`;
document.body.appendChild(photoLightbox);

const photoLightboxImage = photoLightbox.querySelector(".photo-lightbox-image");
const photoLightboxClose = photoLightbox.querySelector(".photo-lightbox-close");
let lastPhotoTrigger = null;

heroTitle.textContent = landscape.title;
heroSummary.textContent = landscape.summary;
overviewIntro.textContent = landscape.overview;
approachIntro.textContent = landscape.approachIntro;
evidenceNote.textContent = landscape.evidenceNote;
footerCopy.textContent = landscape.footer;

function getStepById(stepId) {
  return landscape.steps.find((step) => step.id === stepId);
}

function getCategoryLabel(categoryId) {
  return landscape.categories[categoryId]?.label ?? categoryId;
}

function getPhotoDisplayUrl(photoUrl) {
  return `${window.location.origin}/proxy-image?url=${encodeURIComponent(photoUrl)}`;
}

function escapeAttribute(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function openPhotoLightbox(photoUrl, altText, trigger) {
  lastPhotoTrigger = trigger;
  photoLightboxImage.src = getPhotoDisplayUrl(photoUrl);
  photoLightboxImage.alt = altText;
  photoLightbox.classList.add("is-open");
  photoLightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("has-lightbox");
  photoLightboxClose.focus();
}

function closePhotoLightbox() {
  photoLightbox.classList.remove("is-open");
  photoLightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("has-lightbox");
  photoLightboxImage.removeAttribute("src");
  photoLightboxImage.alt = "";
  lastPhotoTrigger?.focus();
}

photoLightbox.addEventListener("click", (event) => {
  if (event.target.closest("[data-lightbox-close], .photo-lightbox-close")) {
    closePhotoLightbox();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && photoLightbox.classList.contains("is-open")) {
    closePhotoLightbox();
  }
});

landscape.heroMetrics.forEach((metric) => {
  const item = document.createElement("div");
  item.className = "metric";
  item.innerHTML = `
    <span class="metric-value">${metric.value}</span>
    <span class="metric-label">${metric.label}</span>
    <span class="metric-note">${metric.note}</span>
  `;
  heroMetrics.appendChild(item);
});

landscape.overviewPoints.forEach((point) => {
  const item = document.createElement("div");
  item.className = "overview-point";
  item.innerHTML = `<span aria-hidden="true"></span><p>${point}</p>`;
  overviewPoints.appendChild(item);
});

landscape.pillars.forEach((pillar) => {
  const item = document.createElement("article");
  item.className = "pillar";
  item.innerHTML = `
    <h3>${pillar.title}</h3>
    <p>${pillar.text}</p>
  `;
  pillarList.appendChild(item);
});

landscape.steps.forEach((step) => {
  const item = document.createElement("article");
  item.className = "step-card";
  item.innerHTML = `
    <div class="step-card-topline">
      <span class="step-number" style="--step-color:${step.color}">${step.number}</span>
      <p class="step-label">${step.shortLabel}</p>
    </div>
    <h3>${step.title}</h3>
    <p>${step.text}</p>
  `;
  stepGrid.appendChild(item);
});

landscape.impactSignals.forEach((signal) => {
  const item = document.createElement("article");
  item.className = "impact-card";
  item.innerHTML = `
    <span class="impact-value">${signal.value}</span>
    <h3>${signal.title}</h3>
    <p>${signal.text}</p>
    <p class="impact-meta">${signal.source}</p>
  `;
  impactGrid.appendChild(item);
});

quoteCard.innerHTML = `
  <p class="panel-label">Landscape voice</p>
  <h3>${landscape.quote.title}</h3>
  <div class="quote-callout">
    <p>${landscape.quote.text}</p>
  </div>
  <p class="impact-meta">${landscape.quote.attribution}</p>
`;

const filters = [
  {
    id: "all",
    number: "All",
    shortLabel: "All steps",
    color: "#087880",
  },
  ...landscape.steps,
];

let activeFilterId = "all";
let activeStopId = landscape.stops[0]?.id;
let activeGalleryStopId = activeStopId;
let activeGalleryStartIndex = 0;

filters.forEach((filter) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `filter-chip${filter.id === activeFilterId ? " is-active" : ""}`;
  button.dataset.filter = filter.id;
  button.innerHTML =
    filter.id === "all"
      ? `<span class="chip-number">All</span><span class="chip-label">${filter.shortLabel}</span>`
      : `<span class="chip-number">${filter.number}</span><span class="chip-label">${filter.shortLabel}</span>`;

  button.addEventListener("click", () => {
    activeFilterId = filter.id;
    const visibleStops = getVisibleStops();
    if (!visibleStops.some((stop) => stop.id === activeStopId)) {
      activeStopId = visibleStops[0]?.id;
    }
    render();
  });

  filterRow.appendChild(button);
});

function getVisibleStops() {
  return activeFilterId === "all"
    ? landscape.stops
    : landscape.stops.filter((stop) => stop.stepId === activeFilterId);
}

function moveSelectedStop(direction) {
  const visibleStops = getVisibleStops();
  if (visibleStops.length <= 1) {
    return;
  }

  const currentIndex = visibleStops.findIndex((stop) => stop.id === activeStopId);
  const safeCurrentIndex = currentIndex >= 0 ? currentIndex : 0;
  const nextIndex = (safeCurrentIndex + direction + visibleStops.length) % visibleStops.length;
  activeStopId = visibleStops[nextIndex].id;
  render();
  focusMapStop(activeStopId, true);
}

function renderStopDetail(stop) {
  const step = getStepById(stop.stepId);
  const visibleStops = getVisibleStops();
  const canMoveItems = visibleStops.length > 1;
  const photos = stop.photos ?? [];

  if (activeGalleryStopId !== stop.id) {
    activeGalleryStopId = stop.id;
    activeGalleryStartIndex = 0;
  }

  const maxGalleryStartIndex = Math.max(photos.length - 2, 0);
  activeGalleryStartIndex = Math.min(activeGalleryStartIndex, maxGalleryStartIndex);
  const visiblePhotos = photos.slice(activeGalleryStartIndex, activeGalleryStartIndex + 2);
  const hasPhotoCarousel = photos.length > 2;
  const photoGallery =
    photos.length > 0
      ? `
    <div class="stop-gallery-block">
      <p class="panel-label">Photos from KML</p>
      <div class="stop-gallery-shell${hasPhotoCarousel ? "" : " is-static"}" aria-label="${escapeAttribute(stop.name)} photos">
        ${
          hasPhotoCarousel
            ? `
        <button class="gallery-nav-button" id="previous-photo-page" type="button" aria-label="Previous photos" ${
          activeGalleryStartIndex === 0 ? "disabled" : ""
        }>
          <span aria-hidden="true">&larr;</span>
        </button>
        `
            : ""
        }
        <div class="stop-gallery" aria-live="polite">
        ${visiblePhotos
          .map(
            (photoUrl, index) => `
          <button class="stop-photo-link" type="button" data-photo-index="${
            activeGalleryStartIndex + index
          }" aria-label="Open ${escapeAttribute(stop.name)} photo ${activeGalleryStartIndex + index + 1}">
            <img class="stop-photo" src="${getPhotoDisplayUrl(photoUrl)}" alt="${escapeAttribute(stop.name)} photo ${
              activeGalleryStartIndex + index + 1
            }" />
            <span class="stop-photo-caption">Photo ${activeGalleryStartIndex + index + 1}</span>
          </button>
        `
          )
          .join("")}
        </div>
        ${
          hasPhotoCarousel
            ? `
        <button class="gallery-nav-button" id="next-photo-page" type="button" aria-label="Next photos" ${
          activeGalleryStartIndex >= maxGalleryStartIndex ? "disabled" : ""
        }>
          <span aria-hidden="true">&rarr;</span>
        </button>
        `
            : ""
        }
      </div>
    </div>
  `
      : "";

  stopDetail.innerHTML = `
    <div class="detail-scroll">
      <p class="panel-label">Selected stop</p>
      <div class="detail-topline">
        <span class="detail-tag detail-tag-step" style="--step-color:${step.color}">
          Step ${step.number}
        </span>
        <span class="detail-tag detail-tag-theme">${getCategoryLabel(stop.category)}</span>
      </div>
      <h3>${stop.name}</h3>
      <p class="detail-meta">Field stop ${stop.order} / ${stop.locality}</p>
      <p class="detail-step-copy">${step.title}</p>
      <p>${stop.summary}</p>
      <p>${stop.evidence}</p>
      <div class="detail-quote">
        <p>${stop.quote}</p>
      </div>
      ${photoGallery}
    </div>
    ${
      canMoveItems
        ? `
    <button class="item-nav-button item-nav-button-left" id="previous-stop" type="button" aria-label="Previous item in selected step">
      <span aria-hidden="true">&larr;</span>
    </button>
    <button class="item-nav-button item-nav-button-right" id="next-stop" type="button" aria-label="Next item in selected step">
      <span aria-hidden="true">&rarr;</span>
    </button>
    `
        : ""
    }
  `;

  stopDetail.querySelector("#previous-stop")?.addEventListener("click", () => moveSelectedStop(-1));
  stopDetail.querySelector("#next-stop")?.addEventListener("click", () => moveSelectedStop(1));
  stopDetail.querySelector("#previous-photo-page")?.addEventListener("click", () => {
    activeGalleryStartIndex = Math.max(activeGalleryStartIndex - 1, 0);
    renderStopDetail(stop);
  });
  stopDetail.querySelector("#next-photo-page")?.addEventListener("click", () => {
    activeGalleryStartIndex = Math.min(activeGalleryStartIndex + 1, maxGalleryStartIndex);
    renderStopDetail(stop);
  });
  stopDetail.querySelectorAll(".stop-photo-link").forEach((button) => {
    button.addEventListener("click", () => {
      const photoIndex = Number(button.dataset.photoIndex);
      const photoUrl = stop.photos?.[photoIndex];
      if (photoUrl) {
        openPhotoLightbox(photoUrl, `${stop.name} photo ${photoIndex + 1}`, button);
      }
    });
  });
}

function renderStoryList(visibleStops) {
  storyList.innerHTML = "";

  visibleStops.forEach((stop) => {
    const step = getStepById(stop.stepId);
    const article = document.createElement("article");
    article.className = `story-card${stop.id === activeStopId ? " is-selected" : ""}`;
    article.tabIndex = 0;
    article.dataset.stopId = stop.id;
    article.style.setProperty("--step-color", step.color);
    article.innerHTML = `
      <div class="story-topline">
        <span class="story-step">Step ${step.number}</span>
        <span class="story-theme">${getCategoryLabel(stop.category)}</span>
      </div>
      <p class="story-meta">Field stop ${stop.order} / ${stop.locality}</p>
      <h3>${stop.name}</h3>
      <p>${stop.summary}</p>
    `;

    const activate = () => {
      activeStopId = stop.id;
      render();
      focusMapStop(stop.id, true);
    };

    article.addEventListener("click", activate);
    article.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activate();
      }
    });

    storyList.appendChild(article);
  });
}

let map;
let markers = [];

function createMarkerIcon(stop, isSelected) {
  const step = getStepById(stop.stepId);

  return L.divIcon({
    className: "",
    html: `
      <div class="marker-step${isSelected ? " is-selected" : ""}" style="--step-color:${step.color}">
        <span>${step.number}</span>
      </div>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
  });
}

function initializeMap() {
  if (!window.L) {
    mapRoot.innerHTML = `
      <div class="map-fallback">
        <div>
          <h3>Interactive map unavailable</h3>
          <p>The rest of the page still works, but the base map library did not load.</p>
        </div>
      </div>
    `;
    return;
  }

  map = L.map("map", {
    zoomControl: true,
    scrollWheelZoom: false,
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors",
    maxZoom: 18,
  }).addTo(map);

  const bounds = L.latLngBounds(landscape.stops.map((stop) => [stop.lat, stop.lon]));
  map.fitBounds(bounds.pad(0.18));
}

function renderMap(visibleStops) {
  if (!map) {
    return;
  }

  markers.forEach((marker) => marker.remove());
  markers = [];

  visibleStops.forEach((stop) => {
    const step = getStepById(stop.stepId);
    const marker = L.marker([stop.lat, stop.lon], {
      icon: createMarkerIcon(stop, stop.id === activeStopId),
      keyboard: false,
    })
      .addTo(map)
      .bindPopup(
        `<strong>${stop.name}</strong><br>Step ${step.number} / ${getCategoryLabel(stop.category)}<br>${stop.locality}`
      );

    marker.on("click", () => {
      activeStopId = stop.id;
      render();
    });

    markers.push(marker);
  });

  if (visibleStops.length > 0) {
    const bounds = L.latLngBounds(visibleStops.map((stop) => [stop.lat, stop.lon]));
    map.fitBounds(bounds.pad(0.24));
  }
}

function focusMapStop(stopId, openPopup = false) {
  if (!map) {
    return;
  }

  const stop = landscape.stops.find((entry) => entry.id === stopId);
  if (!stop) {
    return;
  }

  map.flyTo([stop.lat, stop.lon], Math.max(map.getZoom(), 11), {
    duration: 0.8,
  });

  if (openPopup) {
    const selectedMarker = markers.find((entry) => {
      const latLng = entry.getLatLng();
      return latLng.lat === stop.lat && latLng.lng === stop.lon;
    });
    selectedMarker?.openPopup();
  }
}

function render() {
  const visibleStops = getVisibleStops();
  const selected = visibleStops.find((stop) => stop.id === activeStopId) ?? visibleStops[0];

  if (!selected) {
    return;
  }

  activeStopId = selected.id;

  [...filterRow.querySelectorAll(".filter-chip")].forEach((button) => {
    button.classList.toggle("is-active", button.dataset.filter === activeFilterId);
  });

  renderStopDetail(selected);
  renderStoryList(visibleStops);
  renderMap(visibleStops);
}

initializeMap();
render();
