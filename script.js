// Active les animations uniquement quand JavaScript fonctionne.
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", function () {
  // Année en cours dans l'en-tête et le pied de page.
  var year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = year;
  });

  // Apparition en douceur des blocs, l'un après l'autre.
  document.querySelectorAll(".reveal").forEach(function (el, index) {
    setTimeout(function () {
      el.classList.add("is-visible");
    }, 100 + index * 200);
  });

  // Bouton « Voir mes projets » : défilement fluide vers la liste des projets.
  var button = document.getElementById("voir-projets");
  var projects = document.getElementById("projets");
  if (button && projects) {
    button.addEventListener("click", function (event) {
      event.preventDefault();
      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      projects.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
  }

  // Les liens des projets et des réseaux sont vides pour l'instant :
  // on évite que la page remonte tout en haut au clic.
  document.querySelectorAll('a[href="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
    });
  });
});
