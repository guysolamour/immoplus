// === Thème sombre reste le même ===
const themeBtn = document.getElementById("themeBtn");
const body = document.body;
themeBtn.textContent = "🌞";

themeBtn.addEventListener("click", () => {
    body.classList.toggle("dark-theme");
    themeBtn.textContent = body.classList.contains("dark-theme") ? "🌞" : "🌙";
});
// Exemple : biens existants et bien en cours
// Listes pour générer aléatoirement
const categories = ["Villa", "Appartement", "Studio"];
const villes = ["Abidjan", "Cocody", "Yopougon", "Marcory", "Plateau"];
const images = [
  "https://placehold.co/400x250",
  "https://placehold.co/401x251",
  "https://placehold.co/402x252",
  "https://placehold.co/403x253",
  "https://placehold.co/404x254"
];

// Fonction pour générer un prix aléatoire (50M à 200M FCFA)
function getPrixRandom() {
  const min = 50000000;
  const max = 200000000;
  return Math.floor(Math.random() * (max - min + 1) + min).toLocaleString('fr-FR') + " FCFA";
}

// Générer 100 biens
const biens = [];
for (let i = 1; i <= 100; i++) {
  const categorie = categories[Math.floor(Math.random() * categories.length)];
  const ville = villes[Math.floor(Math.random() * villes.length)];
  const image = images[Math.floor(Math.random() * images.length)];
  const titre = `${categorie} n°${i}`;

  biens.push({
    id: i,
    titre: titre,
    categorie: categorie,
    prix: getPrixRandom(),
    ville: ville,
    image: image
  });
}
const bienEnCours = { id: 1, categorie: "Villa" }; // exemple : bien actuel
const relatedContainer = document.getElementById("related-properties");

// Filtrer les biens de même catégorie mais différents du bien actuel
let relatedBiens = biens.filter(b => b.categorie === bienEnCours.categorie && b.id !== bienEnCours.id);

// Limiter à 6 biens
relatedBiens = relatedBiens.slice(0, 6);


// Générer les cartes
relatedBiens.forEach(b => {
  const col = document.createElement("div");
  col.classList.add("col-md-4", "mb-3");

  col.innerHTML = `
    <div class="card h-100">
      <img src="${b.image}" class="card-img-top" alt="${b.titre}">
      <div class="card-body">
        <h5 class="card-title">${b.titre}</h5>
        <p class="card-text">${b.ville} – ${b.prix}</p>
        <a href="bien.html?id=${b.id}" class="btn btn-primary">Voir le bien</a>
      </div>
    </div>
  `;

  relatedContainer.appendChild(col);
});
