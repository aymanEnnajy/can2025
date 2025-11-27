// =============== Classes (POO) ===============

class Stadium {
  constructor(nom, ville, capacite, image, lat, lng, visiteUrl = null) {
    this.nom = nom;
    this.ville = ville;
    this.capacite = capacite;
    this.image = image;
    this.lat = lat;
    this.lng = lng;
    this.visiteUrl = visiteUrl;
  }
}

class Match {
  constructor(equipe1, equipe2, stade, date) {
    this.equipe1 = equipe1;
    this.equipe2 = equipe2;
    this.stade = stade;
    this.date = date;
  }
}

class MapManager {
  constructor() {
    this.map = null;
    this.stades = this.loadStades();
    this.initMap();
    this.renderStades();
  }

  initMap() {
    this.map = L.map('map').setView([32.0, -6.0], 6);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);
  }

  loadStades() {
    // بيانات حقيقية تقريبًا للملاعب المغربية المرشحة
    return [
      new Stadium("Grand Stade de Casablanca", "Casablanca", 93000, "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Grand_Stade_de_Casablanca_render.jpg/800px-Grand_Stade_de_Casablanca_render.jpg", 33.5731, -7.5898, "https://www.google.com/maps/@33.5731,-7.5898,3a,75y,90h,90t/data=!3m6!1e1!3m4!1s"),
      new Stadium("Stade Ibn Batouta", "Tanger", 65000, "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Stade_Ibn_Batouta.jpg/800px-Stade_Ibn_Batouta.jpg", 35.7672, -5.8182, "https://www.google.com/maps/@35.7672,-5.8182,3a,75y,90h,90t/data=!3m6!1e1!3m4!1s"),
      new Stadium("Complexe Sportif Prince Moulay Abdellah", "Rabat", 60000, "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Complexe_sportif_Prince_Moulay_Abdellah.jpg/800px-Complexe_sportif_Prince_Moulay_Abdellah.jpg", 33.9716, -6.8498),
      new Stadium("Stade de Marrakech", "Marrakech", 45000, "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Stade_de_Marrakech.jpg/800px-Stade_de_Marrakech.jpg", 31.6508, -8.0347),
    ];
  }

  renderStades() {
    this.stades.forEach(stade => {
      const marker = L.marker([stade.lat, stade.lng]).addTo(this.map);
      marker.on('click', () => this.showDetails(stade));
    });
  }

  async showDetails(stade) {
    // Remplir la fiche
    document.getElementById('detail-nom').textContent = stade.nom;
    document.getElementById('detail-ville').textContent = stade.ville;
    document.getElementById('detail-capacite').textContent = stade.capacite.toLocaleString('fr-FR');
    document.getElementById('detail-image').src = stade.image;
    document.getElementById('detail-image').alt = stade.nom;

    const visitLink = document.getElementById('visit-link');
    if (stade.visiteUrl) {
      visitLink.href = stade.visiteUrl;
      visitLink.style.display = 'inline-block';
    } else {
      visitLink.style.display = 'none';
    }

    // Charger la météo via wttr.in
    await this.loadWeather(stade.ville);

    // Afficher la fiche
    document.getElementById('stadium-details').classList.remove('hidden');
  }

  async loadWeather(ville) {
    const weatherDiv = document.getElementById('weather-stade');
    try {
      const url = `https://wttr.in/${ville}?format=%C+%t`;
      const response = await fetch(url);
      const text = await response.text();
      weatherDiv.innerHTML = `<p>🌤️ Météo: ${text.trim()}</p>`;
    } catch (err) {
      weatherDiv.innerHTML = '<p>🌦️ Météo: non disponible</p>';
    }
  }
}

// =============== Gestion UI ===============

document.addEventListener('DOMContentLoaded', () => {
  const mapManager = new MapManager();

  document.getElementById('close-details').addEventListener('click', () => {
    document.getElementById('stadium-details').classList.add('hidden');
  });
});