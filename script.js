// SCROLL SUAVE
document.documentElement.style.scrollBehavior = "smooth";

// ANIMAÇÃO

const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("show");

      e.target.style.transitionDelay = "0s";
    }
  });
}, {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
});

// BEFORE/AFTER PERFEITO
const slider = document.querySelector(".slider");

if (slider) {
  const after = document.querySelector(".after");
  const divider = document.querySelector(".divider");

  slider.addEventListener("input", e => {
    const value = e.target.value;

    after.style.clipPath = `inset(0 ${100 - value}% 0 0)`;
    divider.style.left = value + "%";
  });
}

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

if (topBtn) {
  topBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");
const overlay = document.getElementById("overlay");

if (toggle && nav && overlay) {
  toggle.addEventListener("click", () => {
    toggle.classList.toggle("active");
    nav.classList.toggle("active");
    overlay.classList.toggle("active");
  });

  overlay.addEventListener("click", () => {
    toggle.classList.remove("active");
    nav.classList.remove("active");
    overlay.classList.remove("active");
  });

  document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
      toggle.classList.remove("active");
      nav.classList.remove("active");
      overlay.classList.remove("active");
    });
  });
}

const banner = document.querySelector(".project-banner img");

window.addEventListener("scroll", () => {
  if (!banner) return;

  const offset = window.scrollY * 0.05;
  banner.style.transform = `scale(1.08) translateY(${offset}px)`;
});

const heroText = document.querySelector(".hero-content");

window.addEventListener("scroll", () => {
  if (!heroText) return;

  let scroll = window.scrollY;
  let opacity = 1 - scroll / 300;

  heroText.style.opacity = opacity;
});

const galleryImages = document.querySelectorAll(".gallery img");

galleryImages.forEach((img, index) => {

  obs.observe(img);

  img.style.transitionDelay = `${index * 0.1}s`;
});

const cards = document.querySelectorAll(".card");

cards.forEach((card, index) => {
  obs.observe(card);
  card.style.transitionDelay = `${index * 0.15}s`;
});

const compare = document.querySelector(".compare");

if (compare) obs.observe(compare);

const sections = document.querySelectorAll("#about, #contact");

sections.forEach(sec => obs.observe(sec));

// LIGHTBOX AVANÇADO
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".lightbox .close");

const galleryLinks = document.querySelectorAll(".gallery a");

let currentIndex = 0;
let images = [];

// pegar todas imagens
galleryLinks.forEach((link, index) => {
  const img = link.querySelector("img");
  images.push(img.src);

  link.addEventListener("click", e => {
    e.preventDefault();
    currentIndex = index;
    openImage();
  });
});

function openImage() {
  lightboxImg.src = images[currentIndex];
  lightbox.classList.add("active");

  preload();
}

function closeLightbox() {
  lightbox.classList.remove("active");
}

// PRELOAD (imagem anterior e próxima)
function preload() {
  const next = new Image();
  const prev = new Image();

  next.src = images[(currentIndex + 1) % images.length];
  prev.src = images[(currentIndex - 1 + images.length) % images.length];
}

// NAVEGAÇÃO
function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  openImage();
}

function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  openImage();
}

// BOTÕES
document.querySelector(".next").addEventListener("click", nextImage);
document.querySelector(".prev").addEventListener("click", prevImage);

// FECHAR
closeBtn.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") nextImage();
  if (e.key === "ArrowLeft") prevImage();
});

// ZOOM COM SCROLL
lightboxImg.addEventListener("wheel", e => {
  e.preventDefault();

  let scale = Number(lightboxImg.dataset.scale) || 1;

  scale += e.deltaY * -0.001;
  scale = Math.min(Math.max(1, scale), 3);

  lightboxImg.style.transform = `scale(${scale})`;
  lightboxImg.dataset.scale = scale;
});

// RESET ZOOM ao trocar imagem
function openImage() {
  lightboxImg.style.transform = "scale(1)";
  lightboxImg.dataset.scale = 1;

  lightboxImg.src = images[currentIndex];
  lightbox.classList.add("active");

  preload();
}

// SWIPE MOBILE
let startX = 0;

lightbox.addEventListener("touchstart", e => {
  startX = e.touches[0].clientX;
});

lightbox.addEventListener("touchend", e => {
  let endX = e.changedTouches[0].clientX;

  if (startX - endX > 50) nextImage();
  if (endX - startX > 50) prevImage();
});