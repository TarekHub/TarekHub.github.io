// Modal functionality for viewing original images
function openModal(imageSrc) {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  modal.style.display = "block";
  setTimeout(() => {
    modal.classList.add('show');
  }, 10);
  modalImg.src = imageSrc;
}

function closeModal() {
  const modal = document.getElementById('imageModal');
  modal.classList.remove('show');
  setTimeout(() => {
    modal.style.display = "none";
  }, 300);
}

// Close modal when clicking outside the image
window.onclick = function(event) {
  const modal = document.getElementById('imageModal');
  if (event.target == modal) {
    closeModal();
  }
}

function setLanguage(lang) {
  fetch(`lang/${lang}.json`)
    .then(res => res.json())
    .then(translations => {
      document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");

        if (translations[key]) {
          let text = translations[key];
          el.innerHTML = text;
        }
      });
    })
    .catch(err => console.error("Erreur de chargement traduction :", err));
}

document.addEventListener("DOMContentLoaded", () => {
  // Publications
  fetch("publications.json")
    .then(response => response.json())
    .then(data => {
      const container = document.getElementById("publications-container");
      data.publications.forEach(pub => {
        const div = document.createElement("div");
        div.classList.add("publication");

        const titleHTML = pub.link 
          ? `<a href="${pub.link}" target="_blank" class="title-link">${pub.title}</a>` 
          : pub.title;

        div.innerHTML = `
          <h2>${titleHTML}</h2>
          <p class="authors">${pub.authors.join(", ")}</p>
          <p class="meta">${pub.type} - ${pub.year}</p>
        `;

        container.appendChild(div);
      });
    });

  // Posters
  fetch("posters.json")
    .then(response => response.json())
    .then(data => {
      const container = document.getElementById("posters-container");
      data.posters.forEach(poster => {
        const div = document.createElement("div");
        div.classList.add("poster");

        div.innerHTML = `
          <a href="${poster.file}" target="_blank">
            <img src="${poster.preview}" alt="${poster.title}" class="poster-preview">
          </a>
          <p>${poster.title} (${poster.year})</p>
        `;

        container.appendChild(div);
      });
    });

  // Teaching
  fetch("teaching.json")
    .then(response => response.json())
    .then(data => {
      const container = document.getElementById("teaching-container");
      data.teaching.forEach(course => {
        const div = document.createElement("div");
        div.classList.add("course");

        // ressources éventuelles
        const resourcesHTML = course.resources && course.resources.length > 0
          ? `<ul class="resources">
               ${course.resources.map(r => `<li><a href="${r.link}" target="_blank">${r.label}</a></li>`).join("")}
             </ul>`
          : "<p><em>Aucune ressource disponible</em></p>";

        // chapitres
        const chaptersHTML = course.chapters && course.chapters.length > 0
          ? `<ul class="chapters">
               ${course.chapters.map(ch => `<li>${ch}</li>`).join("")}
             </ul>`
          : "";

        div.innerHTML = `
          <h2>${course.module} <span class="year">(${course.year})</span></h2>
          <h3>Chapitres :</h3>
          ${chaptersHTML}
          <h3>Ressources :</h3>
          ${resourcesHTML}
        `;

        container.appendChild(div);
      });
    });
});





