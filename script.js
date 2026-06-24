const menuButton = document.querySelector(".menu");
const nav = document.querySelector("nav");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const lightbox = document.querySelector(".lightbox");
let lightboxImage;

document.querySelectorAll(".paper-figure button").forEach((button) => {
  button.addEventListener("click", () => {
    if (!lightboxImage) {
      lightboxImage = document.createElement("img");
      lightboxImage.loading = "eager";
      lightbox.append(lightboxImage);
    }
    lightboxImage.src = button.dataset.image;
    lightboxImage.alt = button.querySelector("img").alt;
    lightbox.showModal();
  });
});

lightbox.querySelector(".close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
