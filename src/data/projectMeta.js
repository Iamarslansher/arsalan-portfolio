// Presentation data for the Projects section (keeps portfolioData.js untouched).
// Keys are the project title in lowercase with dashes, e.g. "Service Booking App" -> "service-booking-app".
//
//  featured   : true  -> shown in the big "Featured" row (keep this to 3 projects)
//  screenshot : "/projects/name.webp"  -> REAL screenshot (put the file in /public/projects). Wins over `cover`.
//  cover      : Unsplash placeholder photo. If the URL is broken the card falls back to the emoji.

const unsplash = (photoId) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=900&h=560&q=70`;

export function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const projectMeta = {
  "service-booking-app": {
    featured: true,
    cover: unsplash("photo-1506784983877-45594efa4cbe"),
  },
  "aurora-hotels-booking": {
    featured: true,
    cover: unsplash("photo-1566073771259-6a8506099945"),
  },
  "listing-loom": {
    featured: true,
    cover: unsplash("photo-1677442136019-21780ecad995"),
  },
  // "Ideas-Valut": {
  //   cover: unsplash("photo-1506784983877-45594efa4cbe"),
  // },
  "job-search-agent": { cover: unsplash("photo-1485827404703-89b55fcc595e") },
  "e-commerce-platform": { cover: unsplash("photo-1556742049-0cfed4f6a45d") },
  "expense-tracker": { cover: unsplash("photo-1554224155-6726b3ff858f") },
  "todo-list": { cover: unsplash("photo-1517694712202-14dd9538aa97") },
  "lab-of-code": { cover: unsplash("photo-1555066931-4365d14bab8c") },
  "ai-job-tracker": { cover: unsplash("photo-1454165804606-c3d57bc86b40") },
  "prompt-forge": { cover: unsplash("photo-1620712943543-bcc4688e7485") },
  "echoes-of-independence": {}, // no cover: keeps the 🇵🇰 emoji
  "ethpak-health-ai": { cover: unsplash("photo-1576091160399-112ba8d25d1d") },
  "luma-social-app": { cover: unsplash("photo-1611162617213-7d7a39e9b1d7") },
  schednova: { cover: unsplash("photo-1484480974693-6ca0a78fb36b") },
  "pizzeria-web": { cover: unsplash("photo-1513104890138-7c749659a591") },
  "coin-tracker-crypto": {
    cover: unsplash("photo-1518546305927-5a555bb7020d"),
  },
  "weather-forecast-app": {
    cover: unsplash("photo-1504608524841-42fe6f032b4b"),
  },
  "sasta-shop-app": { cover: unsplash("photo-1472851294608-062f824d29cc") },
  "personal-portfolio": { cover: unsplash("photo-1498050108023-c5249f4df085") },
};
