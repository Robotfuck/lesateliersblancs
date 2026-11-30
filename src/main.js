import { property } from "./property.js";

const gallery = document.querySelector("#gallery");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption-text");
const lightboxCount = document.querySelector("#lightbox-count");
const photos = property.photos;
let activePhoto = 0;

function renderGallery() {
  if (!gallery) return;
  gallery.innerHTML = photos.map((photo, index) => `
    <button class="gallery-card" type="button" data-photo-index="${index}" aria-label="Agrandir la photographie : ${photo.alt}">
      <img src="${photo.src}" alt="${photo.alt}" width="${photo.width}" height="${photo.height}" loading="lazy" />
      <span class="gallery-caption"><span>${photo.caption}</span><span>${String(index + 1).padStart(2, "0")}</span></span>
    </button>
  `).join("");
}

function showPhoto(index) {
  activePhoto = (index + photos.length) % photos.length;
  const photo = photos[activePhoto];
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;
  lightboxCaption.textContent = photo.caption;
  lightboxCount.textContent = `${String(activePhoto + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
}

renderGallery();

document.querySelectorAll("[data-property-area]").forEach((node) => {
  node.textContent = property.area.publicLabel;
});

function renderFinancialTerms() {
  const target = document.querySelector("#financial-terms");
  if (!target) return;
  const rows = property.financialTerms.map(({ label, value }) => {
    const row = document.createElement("tr");
    const heading = document.createElement("th");
    const detail = document.createElement("td");
    heading.scope = "row";
    heading.textContent = label;
    detail.textContent = value;
    row.append(heading, detail);
    return row;
  });
  target.replaceChildren(...rows);
}

function renderTechnicalDetails() {
  const target = document.querySelector("#technical-details");
  if (!target) return;
  const details = property.technicalDetails.flatMap(({ label, value }) => {
    const heading = document.createElement("dt");
    const detail = document.createElement("dd");
    heading.textContent = label;
    detail.textContent = value;
    return [heading, detail];
  });
  target.replaceChildren(...details);
}

renderFinancialTerms();
renderTechnicalDetails();

document.querySelectorAll("[data-google-maps-link]").forEach((link) => {
  link.href = property.location.googleMapsUrl;
});
const googleMap = document.querySelector("#google-map");
document.querySelector("#load-map")?.addEventListener("click", () => {
  if (!googleMap) return;
  googleMap.src = property.location.googleMapsEmbedUrl;
  googleMap.hidden = false;
  document.querySelector("#map-placeholder")?.remove();
});

gallery?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-photo-index]");
  if (!button) return;
  showPhoto(Number(button.dataset.photoIndex));
  lightbox.showModal();
});

document.querySelector(".lightbox-close")?.addEventListener("click", () => lightbox.close());
document.querySelector(".lightbox-prev")?.addEventListener("click", () => showPhoto(activePhoto - 1));
document.querySelector(".lightbox-next")?.addEventListener("click", () => showPhoto(activePhoto + 1));
lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox?.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showPhoto(activePhoto - 1);
  if (event.key === "ArrowRight") showPhoto(activePhoto + 1);
});

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
menuToggle?.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("is-open", open);
});
navigation?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  menuToggle?.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
}));

const statusCopy = {
  available: { short: "Disponible", availability: "À louer", listing: "Bureaux à louer", sentence: "B1 est disponible" },
  reserved: { short: "Sous option", availability: "Sous option", listing: "Disponibilité à confirmer", sentence: "La disponibilité de B1 évolue" },
  rented: { short: "Loué", availability: "Loué", listing: "B1 loué", sentence: "B1 n’est plus disponible" },
};
const copy = statusCopy[property.status] ?? statusCopy.reserved;
document.querySelectorAll(".availability-label").forEach((label) => {
  label.textContent = copy[label.dataset.statusKind] ?? copy.short;
});

if (property.status !== "available") {
  document.querySelectorAll('a[href="#contact"]').forEach((link) => { link.hidden = true; });
  document.querySelectorAll('a[href="#conditions"]').forEach((link) => { link.hidden = true; });
  const title = document.querySelector("#hero-title");
  const intro = document.querySelector(".hero-intro");
  if (title) title.textContent = property.status === "rented" ? "B1 a trouvé son locataire." : "La disponibilité de B1 évolue.";
  if (intro) intro.textContent = property.status === "rented" ? "Le plateau de bureaux B1 au 19 rue de la Gare à Cachan n’est plus disponible à la location." : "La disponibilité du plateau B1 au 19 rue de la Gare à Cachan est en cours de confirmation.";
  document.title = property.status === "rented" ? "B1 loué — Cachan, 19 rue de la Gare" : "Disponibilité à confirmer — B1, Cachan";
  const description = property.status === "rented" ? "Le plateau B1 au 19 rue de la Gare à Cachan n’est plus disponible à la location." : "La disponibilité du plateau B1 au 19 rue de la Gare à Cachan est en cours de confirmation.";
  document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
  document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  document.querySelector(".hero-stamp")?.setAttribute("aria-label", property.status === "rented" ? "B1, loué" : "B1, disponibilité à confirmer");
  const contact = document.querySelector("#contact");
  if (contact) contact.hidden = true;
  const conditions = document.querySelector("#conditions");
  if (conditions) conditions.hidden = true;
}

const year = document.querySelector("#current-year");
if (year) year.textContent = String(new Date().getFullYear());

// Original-resolution architectural plans, in a dedicated viewport-filling viewer.
const planButtons = [...document.querySelectorAll("[data-plan-index]")];
const planDialog = document.querySelector("#plan-viewer");
const planImage = document.querySelector("#plan-viewer-image");
const planStage = document.querySelector("#plan-viewer-stage");
const planZoom = document.querySelector("#plan-zoom");
let activePlan = 0;
function displayPlan(index) {
  activePlan = (index + planButtons.length) % planButtons.length;
  const original = planButtons[activePlan].querySelector("img");
  planImage.src = original.getAttribute("src");
  planImage.alt = original.alt;
  planImage.width = original.width;
  planImage.height = original.height;
  document.querySelector("#plan-viewer-title").textContent = planButtons[activePlan].closest("figure").querySelector("figcaption span").textContent;
  document.querySelector("#plan-count").textContent = `${activePlan + 1} / ${planButtons.length}`;
  planDialog.classList.remove("is-zoomed");
  planZoom.setAttribute("aria-pressed", "false");
  planZoom.textContent = "Taille réelle";
  planStage.scrollTop = 0;
  planStage.scrollLeft = 0;
}
planButtons.forEach((button, index) => button.addEventListener("click", () => {
  displayPlan(index);
  planDialog.showModal();
}));
document.querySelector("#plan-close")?.addEventListener("click", () => planDialog.close());
document.querySelector("#plan-prev")?.addEventListener("click", () => displayPlan(activePlan - 1));
document.querySelector("#plan-next")?.addEventListener("click", () => displayPlan(activePlan + 1));
planZoom?.addEventListener("click", () => {
  const zoomed = planDialog.classList.toggle("is-zoomed");
  planZoom.setAttribute("aria-pressed", String(zoomed));
  planZoom.textContent = zoomed ? "Ajuster à l’écran" : "Taille réelle";
});
planDialog?.addEventListener("keydown", (event) => {
  if (planDialog.classList.contains("is-zoomed")) return;
  if (event.key === "ArrowLeft") { event.preventDefault(); displayPlan(activePlan - 1); }
  if (event.key === "ArrowRight") { event.preventDefault(); displayPlan(activePlan + 1); }
});
