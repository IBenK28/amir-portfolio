/* ==========================================================================
   main.js : code commun à toutes les pages
   1. Menu sur téléphone et tablette
   2. Boutons « Copier »
   ========================================================================== */


/* 1. Menu sur téléphone et tablette
   ========================================================================== */

const menu = document.querySelector(".menu");
const menuButton = document.querySelector(".menu-button");

// Ouvre le menu : le CSS affiche .menu quand il a aussi la classe "open"
function openMenu() {
  menu.classList.add("open");
  menuButton.textContent = "Fermer";
  menuButton.setAttribute("aria-expanded", "true");
}

// Ferme le menu
function closeMenu() {
  menu.classList.remove("open");
  menuButton.textContent = "Menu";
  menuButton.setAttribute("aria-expanded", "false");
}

// Un clic sur le bouton ouvre ou ferme le menu
menuButton.addEventListener("click", function () {
  if (menu.classList.contains("open")) {
    closeMenu();
  } else {
    openMenu();
  }
});

// La touche Échap ferme aussi le menu
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});


/* 2. Boutons « Copier »
   ========================================================================== */

// Change le texte d'un bouton pendant 2 secondes
function showButtonText(button, text) {
  const oldText = button.textContent;
  button.textContent = text;

  setTimeout(function () {
    button.textContent = oldText;
  }, 2000);
}

// Copie un texte dans le presse-papiers, puis affiche "Copié" sur le bouton
function copyText(text, button) {
  // Certains navigateurs bloquent la copie
  if (!navigator.clipboard) {
    showButtonText(button, "Copie impossible");
    return;
  }

  navigator.clipboard.writeText(text)
    .then(function () {
      showButtonText(button, "Copié");
    })
    .catch(function () {
      showButtonText(button, "Copie impossible");
    });
}

// Le texte à copier est écrit dans l'attribut data-copy du bouton
document.querySelectorAll("[data-copy]").forEach(function (button) {
  button.addEventListener("click", function () {
    copyText(button.dataset.copy, button);
  });
});
