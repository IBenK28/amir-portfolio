/* ==========================================================================
   palestine.js : carte interactive de la page Palestine
   1. Textes des villes
   2. Éléments de la page
   3. Affichage du texte
   4. Actions du visiteur
   ========================================================================== */


/* 1. Textes des villes
   ========================================================================== */

// Chaque ville a un nom, son nom arabe, sa situation, l'origine du nom et ce qui la rend connue.
// La clé (gaza, haifa...) est la même que dans l'attribut data-city de palestine.html.
const cities = {
  acre: {
    name: "Acre",
    arabic: "عكا",
    place: "Prise en 1948, aujourd’hui en Israël",
    origin: "L’origine est inconnue. Le nom apparaît déjà dans des textes égyptiens vers 1800 av. J.-C. Les Grecs le rapprochaient d’un mot qui veut dire « guérison ».",
    known: "Ses remparts, la mosquée Al-Jazzar et la cité des croisés. La vieille ville est au patrimoine mondial de l’UNESCO depuis 2001."
  },
  beersheba: {
    name: "Beersheba",
    arabic: "بئر السبع",
    place: "Prise en 1948, aujourd’hui en Israël",
    origin: "Le nom veut dire « le puits des sept » ou « le puits du serment ». Dans la Bible, Abraham y donne sept brebis pour sceller un accord.",
    known: "La porte du désert du Néguev. Les Ottomans y ont construit la ville moderne en 1900."
  },
  bethleem: {
    name: "Bethléem",
    arabic: "بيت لحم",
    place: "Cisjordanie, occupée depuis 1967",
    origin: "En arabe, Beit Lahm veut dire « maison de la viande ». En hébreu, Beit Lehem veut dire « maison du pain ». Une autre hypothèse y voit le nom du dieu Lahmu.",
    known: "L’église de la Nativité, où Jésus serait né, au patrimoine mondial de l’UNESCO depuis 2012. Aussi ses objets en bois d’olivier et en nacre."
  },
  deir: {
    name: "Deir al-Balah",
    arabic: "دير البلح",
    place: "Bande de Gaza, occupée depuis 1967",
    origin: "Le nom veut dire « le monastère des dattiers ». Il réunit un ancien monastère, lié à saint Hilarion, et la palmeraie à l’ouest de la ville.",
    known: "Ses dattes, ses agrumes et sa pêche."
  },
  gaza: {
    name: "Gaza",
    arabic: "غزة",
    place: "Bande de Gaza, occupée depuis 1967",
    origin: "L’origine est incertaine. L’explication courante, « la forte », est jugée peu probable. On l’appelle aussi Gaza de Hachim, du nom de l’arrière-grand-père du prophète Mohammed.",
    known: "Son port, sa Grande Mosquée et l’église Saint-Porphyre. Habitée depuis plus de 3 000 ans, elle est en grande partie détruite par la guerre commencée en 2023."
  },
  haifa: {
    name: "Haïfa",
    arabic: "حيفا",
    place: "Prise en 1948, aujourd’hui en Israël",
    origin: "L’origine est incertaine. Le nom peut venir d’un mot hébreu qui veut dire « couvrir », car le mont Carmel protège la ville, ou d’une expression qui veut dire « beau rivage ».",
    known: "Son grand port, le mont Carmel et les jardins bahaïs, au patrimoine mondial de l’UNESCO depuis 2008."
  },
  hebron: {
    name: "Hébron",
    arabic: "الخليل",
    place: "Cisjordanie, occupée depuis 1967",
    origin: "Le nom arabe, Al-Khalil, veut dire « l’ami » : c’est Abraham, l’ami de Dieu. Hébron vient d’une racine hébraïque de sens proche, « unir ».",
    known: "La mosquée d’Ibrahim, ou tombeau des Patriarches, le verre soufflé, la poterie et le raisin. Sa vieille ville est au patrimoine mondial de l’UNESCO depuis 2017."
  },
  jaffa: {
    name: "Jaffa",
    arabic: "يافا",
    place: "Prise en 1948, aujourd’hui en Israël",
    origin: "Le nom veut sans doute dire « la belle ». Les Égyptiens écrivaient déjà Yapu. Une légende le relie aussi à Japhet, fils de Noé.",
    known: "Ses oranges, son port antique et ses journaux palestiniens, comme Falastin. En 1948, la plupart des habitants arabes ont fui ou ont été expulsés."
  },
  jenine: {
    name: "Jénine",
    arabic: "جنين",
    place: "Cisjordanie, occupée depuis 1967",
    origin: "Le nom garde celui de l’ancienne Ein Ganim, « la source des jardins », sans doute à cause des nombreuses sources de la région.",
    known: "Ses terres agricoles, la mosquée Fatima Khatoun, construite en 1566, et le Théâtre de la Liberté."
  },
  jericho: {
    name: "Jéricho",
    arabic: "أريحا",
    place: "Cisjordanie, occupée depuis 1967",
    origin: "Le nom vient sans doute d’un mot cananéen qui veut dire « parfumé ». Une autre hypothèse est le mot « lune » ou le dieu lunaire Yarikh.",
    known: "L’une des plus anciennes villes du monde. Le site de Tell es-Sultan, habité depuis environ 9000 av. J.-C., est au patrimoine mondial de l’UNESCO depuis 2023."
  },
  jerusalem: {
    name: "Jérusalem",
    arabic: "القدس",
    place: "Ouest pris en 1948, Est occupé depuis 1967",
    origin: "Le nom arabe, Al-Qods, veut dire « la sainte ». Jérusalem vient d’un nom très ancien, écrit Urusalim au XIVe siècle av. J.-C. On le traduit souvent par « ville de la paix », mais ce sens est discuté.",
    known: "La mosquée Al-Aqsa, le dôme du Rocher, l’église du Saint-Sépulcre et le mur des Lamentations. La ville est sainte pour l’islam, le christianisme et le judaïsme."
  },
  khan: {
    name: "Khan Younès",
    arabic: "خان يونس",
    place: "Bande de Gaza, occupée depuis 1967",
    origin: "Un khan est une auberge pour les caravanes. L’émir Younès al-Nawruzi a fait construire celui-ci en 1387, et la ville a grandi autour.",
    known: "Le château Barquq, reste de cette auberge, très abîmé par la guerre, et son marché bédouin."
  },
  lydda: {
    name: "Lydda",
    arabic: "اللد",
    place: "Prise en 1948, aujourd’hui en Israël",
    origin: "Le nom est très ancien : Lod en hébreu, Lydda en grec et Al-Lydd en arabe. Son sens n’est pas établi.",
    known: "L’église Saint-Georges et une grande mosaïque romaine trouvée en 1996. En juillet 1948, la plupart des habitants arabes ont été expulsés."
  },
  naplouse: {
    name: "Naplouse",
    arabic: "نابلس",
    place: "Cisjordanie, occupée depuis 1967",
    origin: "Le nom vient du grec Neapolis, « ville nouvelle ». Les Romains y ont fondé Flavia Neapolis en 72 apr. J.-C.",
    known: "Le savon à l’huile d’olive, au patrimoine immatériel de l’UNESCO depuis 2024, le knafeh et sa vieille ville."
  },
  nazareth: {
    name: "Nazareth",
    arabic: "الناصرة",
    place: "Prise en 1948, aujourd’hui en Israël",
    origin: "L’origine est discutée. Une explication fréquente est le mot hébreu netser, « jeune pousse ».",
    known: "La ville où Jésus a grandi, selon les Évangiles, et la basilique de l’Annonciation. C’est la plus grande ville arabe d’Israël."
  },
  qalqilya: {
    name: "Qalqilya",
    arabic: "قلقيلية",
    place: "Cisjordanie, occupée depuis 1967",
    origin: "L’origine est incertaine. Selon les auteurs, le nom vient d’un mot cananéen pour « collines rondes », d’une variété de grenade ou du bruit de l’eau. Les Romains disaient Calecailes.",
    known: "Ses agrumes et ses goyaves. La ville est entourée par le mur de séparation israélien."
  },
  rafah: {
    name: "Rafah",
    arabic: "رفح",
    place: "Bande de Gaza, occupée depuis 1967",
    origin: "Le nom existe depuis l’Antiquité : les Grecs et les Romains disaient Raphia. Son sens n’est pas établi.",
    known: "Son point de passage, le seul entre la bande de Gaza et l’Égypte, et la bataille de Raphia, en 217 av. J.-C."
  },
  ramallah: {
    name: "Ramallah",
    arabic: "رام الله",
    place: "Cisjordanie, occupée depuis 1967",
    origin: "Ram veut dire « hauteur » et Allah « Dieu » : la hauteur de Dieu.",
    known: "Le siège de l’Autorité palestinienne, le tombeau de Yasser Arafat et ses entreprises de technologie."
  },
  safed: {
    name: "Safed",
    arabic: "صفد",
    place: "Prise en 1948, aujourd’hui en Israël",
    origin: "L’origine est incertaine. Le nom est souvent rapproché d’un mot hébreu qui veut dire « observer », car la ville est en hauteur.",
    known: "La Kabbale, la mystique juive, qui s’y est développée au XVIe siècle, et son quartier des artistes. En 1948, ses habitants, surtout arabes, ont fui ou ont été expulsés."
  },
  tiberiade: {
    name: "Tibériade",
    arabic: "طبريا",
    place: "Prise en 1948, aujourd’hui en Israël",
    origin: "La ville porte le nom de l’empereur romain Tibère. Hérode Antipas l’a fondée vers l’an 20.",
    known: "Son lac et ses sources d’eau chaude. Une grande partie du Talmud de Jérusalem y a été rédigée."
  },
  tulkarem: {
    name: "Tulkarem",
    arabic: "طولكرم",
    place: "Cisjordanie, occupée depuis 1967",
    origin: "Le nom vient de l’araméen Tur Karma, « la montagne des vignes ». Sa forme arabe se comprend comme « la longueur de la vigne ».",
    known: "Sa broderie traditionnelle, le musakhan, un plat de poulet au sumac, et l’université Kadoorie, ouverte en 1930 comme école d’agriculture."
  }
};


/* 2. Éléments de la page
   ========================================================================== */

const land = document.getElementById("land");
const cityLinks = document.querySelectorAll(".city");

// Les trois textes possibles : un seul est visible à la fois
const helpText = document.getElementById("help");
const historyText = document.getElementById("history");
const cityText = document.getElementById("city");


/* 3. Affichage du texte
   ========================================================================== */

// Affiche un seul des trois textes et cache les deux autres
function showText(text) {
  helpText.hidden = true;
  historyText.hidden = true;
  cityText.hidden = true;
  text.hidden = false;
}

// Enlève la couleur de la ville choisie
function clearCity() {
  cityLinks.forEach(function (link) {
    link.classList.remove("chosen");
  });
}

// Affiche l'histoire de la Palestine
function showHistory() {
  clearCity();
  showText(historyText);
}

// Affiche le texte de la ville choisie et colore son nom sur la carte
function showCity(link) {
  const city = cities[link.dataset.city];

  document.getElementById("city-name").textContent = city.name;
  document.getElementById("city-arabic").textContent = city.arabic;
  document.getElementById("city-place").textContent = city.place;
  document.getElementById("city-origin").textContent = city.origin;
  document.getElementById("city-known").textContent = city.known;

  clearCity();
  link.classList.add("chosen");
  showText(cityText);
}


/* 4. Actions du visiteur
   ========================================================================== */

// La souris passe sur la carte : l'histoire s'affiche, sauf si une ville est déjà choisie
land.addEventListener("mouseenter", function () {
  if (cityText.hidden) {
    showHistory();
  }
});

// Un clic sur la carte, en dehors des villes, affiche l'histoire
land.addEventListener("click", showHistory);

// Le bouton sous le texte d'une ville revient à l'histoire
document.getElementById("history-button").addEventListener("click", showHistory);

// Un clic sur une ville affiche son texte
cityLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    // Bloque le saut du lien, puis fait défiler seulement si le texte n'est pas visible
    event.preventDefault();
    showCity(link);
    cityText.scrollIntoView({ block: "nearest" });
  });
});

// Un téléphone n'a pas de souris : l'histoire est affichée dès l'ouverture de la page
if (window.matchMedia("(hover: none)").matches) {
  showHistory();
}
