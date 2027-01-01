const photoInput = document.getElementById("photoInput");
const galleryGrid = document.getElementById("galleryGrid");
const lightbox = document.getElementById("lightbox");
const previewImage = document.getElementById("previewImage");
const emptyMessage = document.getElementById("emptyMessage");

let photos = [];

// Upload photos
photoInput.addEventListener("change", function () {
  const files = Array.from(this.files);

  files.forEach(file => {
    if (!file.type.startsWith("image/")) {
      alert("Please select image files only.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert(file.name + " is larger than 5 MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = function (event) {
      photos.push({
        id: Date.now() + Math.random(),
        name: file.name,
        src: event.target.result
      });

      displayPhotos();
    };

    reader.readAsDataURL(file);
  });

  this.value = "";
});

// Display photos
function displayPhotos() {
  galleryGrid.innerHTML = "";

  emptyMessage.style.display =
    photos.length === 0 ? "block" : "none";

  photos.forEach(photo => {
    const card = document.createElement("div");
    card.className = "photo-card";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.name;
    img.onclick = () => openImage(photo.src);

    const info = document.createElement("div");
    info.className = "photo-info";

    const heading = document.createElement("h3");
    heading.textContent = photo.name;

    const viewButton = document.createElement("button");
    viewButton.className = "view-btn";
    viewButton.textContent = "View Photo ↗";
    viewButton.onclick = () => openImage(photo.src);

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-btn";
    deleteButton.textContent = "Delete";

    deleteButton.onclick = () => {
      photos = photos.filter(item => item.id !== photo.id);
      displayPhotos();
    };

    info.append(heading, viewButton, deleteButton);
    card.append(img, info);
    galleryGrid.appendChild(card);
  });
}

// Full-screen photo preview
function openImage(src) {
  previewImage.src = src;
  lightbox.classList.add("show");
}

function closeImage() {
  lightbox.classList.remove("show");
  previewImage.src = "";
}

document.getElementById("closePreview")
  .addEventListener("click", closeImage);

lightbox.addEventListener("click", function (event) {
  if (event.target === lightbox) {
    closeImage();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeImage();
  }
});

displayPhotos();