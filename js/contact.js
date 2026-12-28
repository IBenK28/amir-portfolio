/* ==========================================================================
   contact.js : formulaire de contact
   1. Éléments de la page
   2. Vérification des champs
   3. Préparation de l'e-mail
   4. Envoi du formulaire

   GitHub Pages ne peut pas envoyer d'e-mail. Le site ouvre donc la messagerie
   du visiteur avec un lien mailto: et le message déjà écrit.
   ========================================================================== */


/* 1. Éléments de la page
   ========================================================================== */

const myEmail = "amirgammar2@gmail.com";

const form = document.getElementById("form");
const errorBox = document.getElementById("error");
const successBox = document.getElementById("success");
const gmailLink = document.getElementById("gmail");
const copyButton = document.getElementById("copy");

// Les quatre champs du formulaire
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const subjectField = document.getElementById("subject");
const messageField = document.getElementById("message");

// Désactive les bulles du navigateur : la page affiche ses propres messages.
// Sans JavaScript, la validation HTML (required, type="email") fonctionne.
form.noValidate = true;


/* 2. Vérification des champs
   ========================================================================== */

// Affiche une erreur sous un champ. Un texte vide efface l'erreur.
function showError(field, text) {
  document.getElementById(field.id + "-error").textContent = text;
  field.setAttribute("aria-invalid", text !== "");
}

// Vérifie que le champ contient assez de caractères
function checkLength(field, min, text) {
  const isValid = field.value.trim().length >= min;
  showError(field, isValid ? "" : text);
  return isValid;
}

// Vérifie la forme de l'adresse : texte @ texte . texte, sans espace
function checkEmail() {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const isValid = pattern.test(emailField.value.trim());
  showError(emailField, isValid ? "" : "Écrivez une adresse valide, par exemple nom@domaine.com.");
  return isValid;
}

// Vérifie un seul champ et renvoie true s'il est correct
function checkField(field) {
  if (field === nameField) {
    return checkLength(nameField, 2, "Écrivez votre nom (2 caractères minimum).");
  }
  if (field === emailField) {
    return checkEmail();
  }
  if (field === subjectField) {
    return checkLength(subjectField, 3, "Écrivez un sujet (3 caractères minimum).");
  }
  return checkLength(messageField, 10, "Écrivez un message (10 caractères minimum).");
}

// Vérifie les quatre champs et renvoie la liste des champs incorrects
function getWrongFields() {
  const wrongFields = [];

  [nameField, emailField, subjectField, messageField].forEach(function (field) {
    if (!checkField(field)) {
      wrongFields.push(field);
    }
  });

  return wrongFields;
}

// Quand le visiteur corrige un champ en erreur, le champ est vérifié à nouveau
form.addEventListener("input", function (event) {
  if (event.target.getAttribute("aria-invalid") === "true") {
    checkField(event.target);
  }
});


/* 3. Préparation de l'e-mail
   ========================================================================== */

// Crée le texte complet : message, nom et adresse du visiteur
function getEmailText() {
  return messageField.value.trim() +
    "\n\n" + nameField.value.trim() +
    "\n" + emailField.value.trim();
}

// Crée le lien qui ouvre la messagerie du visiteur.
// encodeURIComponent protège les espaces, les accents et les retours à la ligne.
function getMailtoLink() {
  const subject = encodeURIComponent(subjectField.value.trim());
  const text = encodeURIComponent(getEmailText().replaceAll("\n", "\r\n"));
  return "mailto:" + myEmail + "?subject=" + subject + "&body=" + text;
}

// Crée le lien qui ouvre le même message dans Gmail
function getGmailLink() {
  const subject = encodeURIComponent(subjectField.value.trim());
  const text = encodeURIComponent(getEmailText());
  return "https://mail.google.com/mail/?view=cm&fs=1&to=" + myEmail +
    "&su=" + subject + "&body=" + text;
}


/* 4. Envoi du formulaire
   ========================================================================== */

// Un clic sur « Préparer l'e-mail » vérifie les champs, puis ouvre la messagerie
form.addEventListener("submit", function (event) {
  event.preventDefault(); // la page ne se recharge pas

  const wrongFields = getWrongFields();

  if (wrongFields.length > 0) {
    errorBox.hidden = false;
    successBox.hidden = true;
    wrongFields[0].focus(); // place le curseur dans le premier champ incorrect
    return;
  }

  errorBox.hidden = true;
  successBox.hidden = false;
  successBox.focus();

  gmailLink.href = getGmailLink();
  window.location.href = getMailtoLink();
});

// Le bouton « Copier le message » utilise copyText, une fonction de main.js
copyButton.addEventListener("click", function () {
  copyText(getEmailText(), copyButton);
});
