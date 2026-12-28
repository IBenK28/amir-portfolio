/* ==========================================================================
   quiz.js : correction du quiz
   1. Bonnes réponses
   2. Éléments de la page
   3. Progression
   4. Questions oubliées
   5. Score
   6. Correction
   7. Validation et bouton Recommencer
   ========================================================================== */


/* 1. Bonnes réponses
   ========================================================================== */

// q1, q2... : id de la question dans quiz.html
// answer : lettre de la bonne réponse (attribut value du bouton radio)
// explanation : phrase affichée dans la correction
const solutions = {
  q1: {
    answer: "b",
    explanation: "17 = 5 × 3 + 2. L’opérateur % donne le reste de la division entière, donc 2."
  },
  q2: {
    answer: "c",
    explanation: "i prend les valeurs 0, 1, 2, 3 et 4, soit 5 passages."
  },
  q3: {
    answer: "a",
    explanation: "On ajoute et on retire toujours au sommet de la pile. La file suit le principe inverse, FIFO."
  },
  q4: {
    answer: "d",
    explanation: "L’UAL calcule. L’unité de commande, elle, décode les instructions et pilote les autres composants."
  },
  q5: {
    answer: "b",
    explanation: "Les registres se trouvent au cœur du processeur. Viennent ensuite le cache, la RAM, puis le SSD."
  },
  q6: {
    answer: "a",
    explanation: "Il indique au processeur où lire l’instruction suivante en mémoire."
  },
  q7: {
    answer: "c",
    explanation: "Température, lumière, mouvement : le capteur transforme une grandeur réelle en signal exploitable."
  },
  q8: {
    answer: "d",
    explanation: "Avec MQTT, les objets publient des messages sur un sujet et un broker les transmet aux abonnés."
  },
  q9: {
    answer: "b",
    explanation: "LoRaWAN couvre plusieurs kilomètres avec un très faible débit, ce qui convient aux capteurs sur batterie."
  },
  q10: {
    answer: "c",
    explanation: "1×8 + 0×4 + 1×2 + 1×1 = 11."
  },
  q11: {
    answer: "a",
    explanation: "Chaque comparaison élimine la moitié des éléments restants."
  },
  q12: {
    answer: "d",
    explanation: "Il répartit le processeur, la mémoire et les périphériques entre les programmes."
  }
};

const questions = Object.keys(solutions); // liste ["q1", "q2", ... "q12"]
const total = questions.length; // nombre de questions : 12


/* 2. Éléments de la page
   ========================================================================== */

const quiz = document.getElementById("quiz");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const missingBox = document.getElementById("missing");
const missingList = document.getElementById("missing-list");
const submitButton = document.getElementById("submit-button");
const restartButton = document.getElementById("restart-button");
const resultBox = document.getElementById("result");
const scoreText = document.getElementById("score");
const commentText = document.getElementById("comment");
const correctionList = document.getElementById("correction");

// Désactive les bulles du navigateur : la page affiche son propre message
quiz.noValidate = true;


/* 3. Progression
   ========================================================================== */

// Renvoie le bouton radio coché d'une question, ou null si rien n'est coché
function getChoice(question) {
  return document.querySelector("#" + question + " input:checked");
}

// Renvoie la liste des questions sans réponse
function getMissing() {
  return questions.filter(function (question) {
    return getChoice(question) === null;
  });
}

// Met à jour la barre et le texte de progression
function updateProgress() {
  const count = total - getMissing().length;
  progressBar.value = count;
  progressText.textContent = "Questions répondues : " + count + " sur " + total;
}


/* 4. Questions oubliées
   ========================================================================== */

// Affiche les numéros des questions oubliées, ou cache le message s'il n'y en a pas
function showMissing() {
  const missing = getMissing();
  missingBox.hidden = missing.length === 0;
  missingList.textContent = "";

  missing.forEach(function (question) {
    // Encadre la question en rouge
    document.getElementById(question).classList.add("missing");

    // Ajoute un lien vers la question
    const link = document.createElement("a");
    link.href = "#" + question;
    link.textContent = getNumber(question);
    missingList.append(link, " ");
  });
}

// Renvoie le numéro d'une question : "q7" devient "7"
function getNumber(question) {
  return question.replace("q", "");
}


/* 5. Score
   ========================================================================== */

// Compte les bonnes réponses
function getScore() {
  let score = 0;

  questions.forEach(function (question) {
    if (getChoice(question).value === solutions[question].answer) {
      score = score + 1;
    }
  });

  return score;
}

// Choisit la phrase affichée sous le score
function getComment(score) {
  if (score === total) {
    return "Sans faute. Les 12 réponses sont correctes.";
  }
  if (score >= 8) {
    return "Bon résultat. La liste ci-dessous montre ce qu’il reste à revoir.";
  }
  if (score >= 5) {
    return "Les bases sont là. Les explications ci-dessous complètent le reste.";
  }
  return "Ces notions s’apprennent. Lisez les explications, puis recommencez.";
}


/* 6. Correction
   ========================================================================== */

// Renvoie le texte écrit à côté d'un bouton radio
function getText(input) {
  return input.parentElement.querySelector("span").textContent;
}

// Colore une réponse (classe "correct" ou "wrong") et écrit une mention à côté
function markAnswer(input, className, text) {
  const label = document.createElement("span");
  label.className = "answer-label";
  label.textContent = text;

  input.parentElement.classList.add(className);
  input.parentElement.append(label);
}

// Ajoute un paragraphe dans un élément de la liste de correction
function addText(item, className, text) {
  const paragraph = document.createElement("p");
  paragraph.className = className;
  paragraph.textContent = text;
  item.append(paragraph);
}

// Corrige une question : couleurs dans la question et ligne dans la liste
function correctQuestion(question) {
  const solution = solutions[question];
  const choice = getChoice(question);
  const goodInput = document.querySelector("#" + question + " input[value=" + solution.answer + "]");
  const item = document.createElement("li");

  markAnswer(goodInput, "correct", "Bonne réponse");
  addText(item, "good-answer", "Question " + getNumber(question) + " : " + getText(goodInput));

  if (choice === goodInput) {
    addText(item, "correct", "Vous avez bien répondu.");
  } else {
    markAnswer(choice, "wrong", "Votre réponse, incorrecte");
    addText(item, "wrong", "Votre réponse : " + getText(choice));
  }

  addText(item, "explanation", solution.explanation);
  correctionList.append(item);

  // Bloque la question : le visiteur ne peut plus changer sa réponse
  document.getElementById(question).disabled = true;
}

// Affiche le score et la correction
function showResult() {
  const score = getScore();
  scoreText.textContent = score + " / " + total;
  commentText.textContent = getComment(score);
  questions.forEach(correctQuestion);

  submitButton.hidden = true;
  resultBox.hidden = false;
  resultBox.focus({ preventScroll: true });
  resultBox.scrollIntoView();
}


/* 7. Validation et bouton Recommencer
   ========================================================================== */

// Quand le visiteur choisit une réponse : on met à jour la progression
quiz.addEventListener("change", function (event) {
  event.target.closest(".question").classList.remove("missing");
  updateProgress();

  // Si le message d'oubli est affiché, on le met aussi à jour
  if (!missingBox.hidden) {
    showMissing();
  }
});

// Quand le visiteur valide : on cherche les oublis, puis on affiche le résultat
quiz.addEventListener("submit", function (event) {
  event.preventDefault(); // la page ne se recharge pas
  showMissing();

  if (getMissing().length > 0) {
    missingBox.focus();
  } else {
    showResult();
  }
});

// Remet le quiz à zéro
function restartQuiz() {
  quiz.reset(); // décoche toutes les réponses
  correctionList.textContent = "";

  // Débloque les questions
  document.querySelectorAll(".question").forEach(function (question) {
    question.disabled = false;
  });

  // Enlève les couleurs
  document.querySelectorAll(".answer").forEach(function (answer) {
    answer.classList.remove("correct", "wrong");
  });

  // Enlève les mentions « Bonne réponse » et « Votre réponse »
  document.querySelectorAll(".answer-label").forEach(function (label) {
    label.remove();
  });

  submitButton.hidden = false;
  resultBox.hidden = true;
  updateProgress();

  // Retourne à la première question
  document.getElementById("q1").scrollIntoView();
  document.querySelector("#q1 input").focus({ preventScroll: true });
}

// Un clic sur « Recommencer » lance la fonction restartQuiz
restartButton.addEventListener("click", restartQuiz);

// Au chargement, certains navigateurs gardent les anciennes réponses cochées
updateProgress();
