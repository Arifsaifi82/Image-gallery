const galleryItems = document.querySelectorAll(".gallery-item img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
let currentIndex = 0;

// Open lightbox
galleryItems.forEach((img, index) => {
  img.addEventListener("click", () => {
    currentIndex = index;
    showImage(index);
    lightbox.style.display = "flex";
  });
});

function showImage(index) {
  lightboxImg.src = galleryItems[index].src;
}

// Close lightbox
function closeLightbox() {
  lightbox.style.display = "none";
}

// Next/Prev navigation
function nextImage() {
  currentIndex = (currentIndex + 1) % galleryItems.length;
  showImage(currentIndex);
}

function prevImage() {
  currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
  showImage(currentIndex);
}

// Filter images
function filterImages(category) {
  document.querySelectorAll(".gallery-item").forEach(item => {
    if (category === "all" || item.classList.contains(category)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}
