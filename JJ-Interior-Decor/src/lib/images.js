// Replace these filenames with the client's supplied, optimized project photographs.
// All image references are centralized here so images can be integrated without editing components.
const images = {
  hero: "./images/hero-interior.jpg",
  intro: "./images/editorial-intro.jpg",
  services: {
    interior: "./images/service-interior.jpg",
    kitchen: "./images/service-kitchen.jpg",
    cabinetry: "./images/service-cabinetry.jpg",
    decor: "./images/service-decor.jpg",
  },
  projects: Array.from({ length: 7 }, (_, i) => ({
    id: i + 1, src: `./images/project-0${i + 1}.jpg`, title: `Interior Project 0${i + 1}`
  })),
  detail: "./images/philosophy-detail.jpg",
};
export default images;
