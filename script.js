// FULLSCREEN LIGHTBOX MEDIA
const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector(".lightbox-img");
const lightboxVideo = lightbox.querySelector(".lightbox-video");
const closeBtn = lightbox.querySelector(".lightbox-close");

function openLightbox(media) {
  // Reset any previously open media
  lightboxImg.classList.remove("active");
  lightboxImg.removeAttribute("src");
  lightboxVideo.classList.remove("active");
  lightboxVideo.pause();
  lightboxVideo.removeAttribute("src");

  if (media.tagName === "VIDEO") {
    lightboxVideo.src = media.dataset.src || media.src;
    lightboxVideo.classList.add("active");
    lightboxVideo.currentTime = 0;
    lightboxVideo.muted = true;
    lightboxVideo.play().catch(() => {
    });
  } else {
    lightboxImg.src = media.src;
    lightboxImg.alt = media.alt;
    lightboxImg.classList.add("active");
  }

  lightbox.classList.add("open");
}

// Open lightbox when a grid image is clicked
document.querySelectorAll(".grid-container .card img").forEach((img) => {
  img.addEventListener("click", () => openLightbox(img));
});

// Open lightbox when a grid video thumbnail is clicked
document.querySelectorAll(".grid-container .card video[data-lightbox-video]").forEach((video) => {
  video.addEventListener("click", () => openLightbox(video));
});

// Close lightbox via the close button or by clicking the backdrop
closeBtn.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

// Close lightbox with the Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox.classList.contains("open")) {
    closeLightbox();
  }
});

function closeLightbox() {
  lightbox.classList.remove("open");
  lightboxImg.classList.remove("active");
  lightboxImg.removeAttribute("src");
  lightboxVideo.classList.remove("active");
  lightboxVideo.pause();
  lightboxVideo.removeAttribute("src");
}
