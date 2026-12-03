
const URL_API = "https://ghibliapi.vercel.app/films";
const PRIX = "19,90 €";

const grille = document.querySelector(".grille");
const message = document.querySelector(".message");
const carrousel = document.querySelector(".carrousel");   // Ch. 9
const compteur = document.querySelector(".compteur");     // Ch. 11
let nbArticles = 0;

// ---------- 1. Récupérer les films ----------
fetch(URL_API)
    .then((reponse) => reponse.json())
    .then((films) => {
        message.remove();            // on enlève « Chargement… »
        afficherCartes(films);
        afficherCarrousel(films);
    })
    .catch((erreur) => {
        message.textContent = "Impossible de charger les affiches.";
        console.log("Erreur API :", erreur);
    });

// ---------- 2. Une carte <article> par film ----------
function afficherCartes(films) {
    films.forEach((film) => {
        grille.innerHTML += `
            <article class="carte">
                <img src="${film.image}" alt="Affiche de ${film.title}" loading="lazy">
                <div class="carte-infos">
                    <h3>${film.title}</h3>
                    <p class="carte-details">${film.release_date} · ${film.director} · ${film.running_time} min</p>
                    <p class="carte-prix">${PRIX}</p>
                    <button class="bouton">Ajouter au panier</button>
                </div>
            </article>`;
    });
}

// ---------- 3. Les 5 premières bannières dans le carrousel ----------
function afficherCarrousel(films) {
    films.slice(0, 5).forEach((film) => {
        carrousel.innerHTML += `<img src="${film.movie_banner}" alt="Bannière de ${film.title}">`;
    });
}

// ---------- 4. Compteur du panier ----------
// Un seul écouteur sur la grille : les boutons sont créés après le chargement.
grille.addEventListener("click", (event) => {
    if (event.target.classList.contains("bouton")) {
        nbArticles++;
        compteur.textContent = nbArticles;
    }
});
