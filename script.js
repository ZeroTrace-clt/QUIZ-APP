const currentUser = localStorage.getItem("currentUser");
if (!currentUser) {
  window.location.href = "login.html";
}

const userNameSpan = document.getElementById("user-name");
if (userNameSpan) userNameSpan.textContent = currentUser;
document.getElementById("logout-btn").addEventListener("click", () => {
  localStorage.removeItem("currentUser");
  window.location.href = "login.html";
});


const categoryScreen = document.getElementById("category-screen");
const quizScreen = document.getElementById("quiz-screen");
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextBtn = document.getElementById("next-btn");
const scoreContainer = document.getElementById("score-container");
const scoreText = document.getElementById("score-text");
const leaderboardScreen = document.getElementById("leaderboard-screen");

function showScore() {

  quizScreen.classList.add("hidden");

  document.getElementById('result-screen').classList.remove("hidden");


  document.getElementById('score-text').textContent =
    `📝 You scored ${score} out of ${categories[currentCategory].length}`;


  let percentage = (score / categories[currentCategory].length) * 100;
  let positionEmoji, positionText;

  if (percentage >= 80) {
    positionEmoji = '🏆';
    positionText = 'Excellent!';
  } else if (percentage >= 50) {
    positionEmoji = '👍';
    positionText = 'Good effort!';
  } else {
    positionEmoji = '📚';
    positionText = 'Needs improvement';
  }

  document.getElementById('position-text').textContent =
    `${positionEmoji} ${positionText}`;
}

document.getElementById('go-home').addEventListener('click', () => {

  document.getElementById('result-screen').classList.add('hidden');
  categoryScreen.classList.remove('hidden');
});


let currentCategory = null;
let currentQuestionIndex = 0;
let score = 0;

const categories = {
  math: [
    {
      question: "What is 12 + 8?", answers: [
        { text: "20", correct: true }, { text: "18", correct: false },
        { text: "22", correct: false }, { text: "19", correct: false }
      ]
    },
    {
      question: "What is 15 ÷ 3?", answers: [
        { text: "5", correct: true }, { text: "3", correct: false },
        { text: "6", correct: false }, { text: "4", correct: false }
      ]
    },
    {
      question: "What is 7 × 8?", answers: [
        { text: "56", correct: true }, { text: "54", correct: false },
        { text: "64", correct: false }, { text: "48", correct: false }
      ]
    },
    {
      question: "Square root of 81?", answers: [
        { text: "9", correct: true }, { text: "8", correct: false },
        { text: "7", correct: false }, { text: "6", correct: false }
      ]
    },
    {
      question: "What is 100 ÷ 25?", answers: [
        { text: "4", correct: true }, { text: "5", correct: false },
        { text: "3", correct: false }, { text: "6", correct: false }
      ]
    },
    {
      question: "What is 9²?", answers: [
        { text: "81", correct: true }, { text: "72", correct: false },
        { text: "90", correct: false }, { text: "99", correct: false }
      ]
    },
    {
      question: "What is 50% of 200?", answers: [
        { text: "100", correct: true }, { text: "50", correct: false },
        { text: "200", correct: false }, { text: "150", correct: false }
      ]
    },
    {
      question: "What is 14 × 5?", answers: [
        { text: "70", correct: true }, { text: "75", correct: false },
        { text: "60", correct: false }, { text: "65", correct: false }
      ]
    },
    {
      question: "What is 1000 - 450?", answers: [
        { text: "550", correct: true }, { text: "650", correct: false },
        { text: "600", correct: false }, { text: "500", correct: false }
      ]
    },
    {
      question: "What is 3³?", answers: [
        { text: "27", correct: true }, { text: "9", correct: false },
        { text: "81", correct: false }, { text: "18", correct: false }
      ]
    }
  ],

  science: [
    {
      question: "What is the chemical symbol for water?", answers: [
        { text: "H2O", correct: true }, { text: "O2", correct: false },
        { text: "CO2", correct: false }, { text: "HO", correct: false }
      ]
    },
    {
      question: "What planet is known as the Blue Planet?", answers: [
        { text: "Earth", correct: true }, { text: "Neptune", correct: false },
        { text: "Uranus", correct: false }, { text: "Mars", correct: false }
      ]
    },
    {
      question: "What gas do humans exhale?", answers: [
        { text: "Carbon Dioxide", correct: true }, { text: "Oxygen", correct: false },
        { text: "Nitrogen", correct: false }, { text: "Helium", correct: false }
      ]
    },
    {
      question: "What is the powerhouse of the cell?", answers: [
        { text: "Mitochondria", correct: true }, { text: "Nucleus", correct: false },
        { text: "Chloroplast", correct: false }, { text: "Ribosome", correct: false }
      ]
    },
    {
      question: "What part of the plant makes food?", answers: [
        { text: "Leaves", correct: true }, { text: "Roots", correct: false },
        { text: "Stem", correct: false }, { text: "Flower", correct: false }
      ]
    },
    {
      question: "Which gas is most abundant in the atmosphere?", answers: [
        { text: "Nitrogen", correct: true }, { text: "Oxygen", correct: false },
        { text: "Carbon Dioxide", correct: false }, { text: "Hydrogen", correct: false }
      ]
    },
    {
      question: "What is the boiling point of water?", answers: [
        { text: "100°C", correct: true }, { text: "90°C", correct: false },
        { text: "120°C", correct: false }, { text: "80°C", correct: false }
      ]
    },
    {
      question: "Which organ pumps blood?", answers: [
        { text: "Heart", correct: true }, { text: "Lungs", correct: false },
        { text: "Kidney", correct: false }, { text: "Liver", correct: false }
      ]
    },
    {
      question: "What planet is closest to the sun?", answers: [
        { text: "Mercury", correct: true }, { text: "Venus", correct: false },
        { text: "Mars", correct: false }, { text: "Earth", correct: false }
      ]
    },
    {
      question: "Which vitamin is produced by sunlight?", answers: [
        { text: "Vitamin D", correct: true }, { text: "Vitamin C", correct: false },
        { text: "Vitamin B12", correct: false }, { text: "Vitamin A", correct: false }
      ]
    }
  ],

  gk: [
    {
      question: "Who was the first president of the USA?", answers: [
        { text: "George Washington", correct: true }, { text: "Abraham Lincoln", correct: false },
        { text: "John Adams", correct: false }, { text: "Thomas Jefferson", correct: false }
      ]
    },
    {
      question: "Which is the largest ocean?", answers: [
        { text: "Pacific Ocean", correct: true }, { text: "Atlantic Ocean", correct: false },
        { text: "Indian Ocean", correct: false }, { text: "Arctic Ocean", correct: false }
      ]
    },
    {
      question: "Which country invented pizza?", answers: [
        { text: "Italy", correct: true }, { text: "USA", correct: false },
        { text: "France", correct: false }, { text: "Greece", correct: false }
      ]
    },
    {
      question: "What is the capital of Japan?", answers: [
        { text: "Tokyo", correct: true }, { text: "Kyoto", correct: false },
        { text: "Osaka", correct: false }, { text: "Seoul", correct: false }
      ]
    },
    {
      question: "Which is the longest river?", answers: [
        { text: "Nile", correct: true }, { text: "Amazon", correct: false },
        { text: "Yangtze", correct: false }, { text: "Mississippi", correct: false }
      ]
    },
    {
      question: "How many continents are there?", answers: [
        { text: "7", correct: true }, { text: "6", correct: false },
        { text: "5", correct: false }, { text: "8", correct: false }
      ]
    },
    {
      question: "Which is the largest desert?", answers: [
        { text: "Sahara", correct: true }, { text: "Gobi", correct: false },
        { text: "Kalahari", correct: false }, { text: "Arctic", correct: false }
      ]
    },
    {
      question: "Which language has the most speakers?", answers: [
        { text: "Mandarin Chinese", correct: true }, { text: "English", correct: false },
        { text: "Spanish", correct: false }, { text: "Hindi", correct: false }
      ]
    },
    {
      question: "What is the currency of the UK?", answers: [
        { text: "Pound Sterling", correct: true }, { text: "Euro", correct: false },
        { text: "Dollar", correct: false }, { text: "Franc", correct: false }
      ]
    },
    {
      question: "Which country hosted the 2016 Olympics?", answers: [
        { text: "Brazil", correct: true }, { text: "China", correct: false },
        { text: "UK", correct: false }, { text: "Russia", correct: false }
      ]
    }
  ],

  history: [
    {
      question: "Who discovered America?", answers: [
        { text: "Christopher Columbus", correct: true }, { text: "Vasco da Gama", correct: false },
        { text: "Magellan", correct: false }, { text: "Leif Erikson", correct: false }
      ]
    },
    {
      question: "When did World War II end?", answers: [
        { text: "1945", correct: true }, { text: "1939", correct: false },
        { text: "1940", correct: false }, { text: "1950", correct: false }
      ]
    },
    {
      question: "Who was the first emperor of Rome?", answers: [
        { text: "Augustus", correct: true }, { text: "Julius Caesar", correct: false },
        { text: "Nero", correct: false }, { text: "Constantine", correct: false }
      ]
    },
    {
      question: "In which country did the Industrial Revolution begin?", answers: [
        { text: "England", correct: true }, { text: "France", correct: false },
        { text: "Germany", correct: false }, { text: "USA", correct: false }
      ]
    },
    {
      question: "Who was known as the Maid of Orléans?", answers: [
        { text: "Joan of Arc", correct: true }, { text: "Cleopatra", correct: false },
        { text: "Elizabeth I", correct: false }, { text: "Catherine the Great", correct: false }
      ]
    },
    {
      question: "What wall divided Berlin until 1989?", answers: [
        { text: "Berlin Wall", correct: true }, { text: "Great Wall", correct: false },
        { text: "Iron Curtain", correct: false }, { text: "Wall of Peace", correct: false }
      ]
    },
    {
      question: "Who wrote the Iliad?", answers: [
        { text: "Homer", correct: true }, { text: "Plato", correct: false },
        { text: "Socrates", correct: false }, { text: "Virgil", correct: false }
      ]
    },
    {
      question: "What year did the French Revolution begin?", answers: [
        { text: "1789", correct: true }, { text: "1776", correct: false },
        { text: "1804", correct: false }, { text: "1750", correct: false }
      ]
    },
    {
      question: "Who was the first man to step on the moon?", answers: [
        { text: "Neil Armstrong", correct: true }, { text: "Buzz Aldrin", correct: false },
        { text: "Yuri Gagarin", correct: false }, { text: "Michael Collins", correct: false }
      ]
    },
    {
      question: "Who was the British Prime Minister during WWII?", answers: [
        { text: "Winston Churchill", correct: true }, { text: "Neville Chamberlain", correct: false },
        { text: "Clement Attlee", correct: false }, { text: "Tony Blair", correct: false }
      ]
    }
  ],

  technology: [
    {
      question: "Who founded Microsoft?", answers: [
        { text: "Bill Gates", correct: true }, { text: "Steve Jobs", correct: false },
        { text: "Elon Musk", correct: false }, { text: "Mark Zuckerberg", correct: false }
      ]
    },
    {
      question: "Which company makes the iPhone?", answers: [
        { text: "Apple", correct: true }, { text: "Samsung", correct: false },
        { text: "Google", correct: false }, { text: "Nokia", correct: false }
      ]
    },
    {
      question: "What does CPU stand for?", answers: [
        { text: "Central Processing Unit", correct: true }, { text: "Computer Primary Unit", correct: false },
        { text: "Central Print Utility", correct: false }, { text: "Control Processing Unit", correct: false }
      ]
    },
    {
      question: "What does HTML stand for?", answers: [
        { text: "HyperText Markup Language", correct: true }, { text: "HighText Machine Language", correct: false },
        { text: "Hyper Tool Multi Language", correct: false }, { text: "Home Tool Markup Language", correct: false }
      ]
    },
    {
      question: "What year was the first iPhone released?", answers: [
        { text: "2007", correct: true }, { text: "2005", correct: false },
        { text: "2010", correct: false }, { text: "2009", correct: false }
      ]
    },
    {
      question: "Which company owns YouTube?", answers: [
        { text: "Google", correct: true }, { text: "Meta", correct: false },
        { text: "Microsoft", correct: false }, { text: "Yahoo", correct: false }
      ]
    },
    {
      question: "What does AI stand for?", answers: [
        { text: "Artificial Intelligence", correct: true }, { text: "Automatic Input", correct: false },
        { text: "Advanced Internet", correct: false }, { text: "Applied Innovation", correct: false }
      ]
    },
    {
      question: "Which programming language is used for web pages?", answers: [
        { text: "JavaScript", correct: true }, { text: "Python", correct: false },
        { text: "C++", correct: false }, { text: "Java", correct: false }
      ]
    },
    {
      question: "Who is the CEO of Tesla?", answers: [
        { text: "Elon Musk", correct: true }, { text: "Jeff Bezos", correct: false },
        { text: "Tim Cook", correct: false }, { text: "Sundar Pichai", correct: false }
      ]
    },
    {
      question: "Which app is used for video calls?", answers: [
        { text: "Zoom", correct: true }, { text: "Spotify", correct: false },
        { text: "Twitter", correct: false }, { text: "Reddit", correct: false }
      ]
    }
  ]
};

// screen switcher
function showScreen(screenElementOrId) {
  // hide category screen
  categoryScreen.classList.add('hidden');

  // figure out which screen to show
  let target;
  if (typeof screenElementOrId === 'string') {
    target = document.getElementById(screenElementOrId);
  } else {
    target = screenElementOrId; // passed element directly
  }

  if (target) target.classList.remove('hidden');
}


document.querySelectorAll(".category-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentCategory = btn.dataset.category;
    showScreen(quizScreen);
    startQuiz();
  });
});

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextBtn.classList.add("hidden");
  scoreContainer.classList.add("hidden");
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = categories[currentCategory][currentQuestionIndex];
  questionElement.innerText = currentQuestion.question;

  currentQuestion.answers.forEach(answer => {
    const button = document.createElement("button");
    button.innerText = answer.text;
    button.classList.add("btn");
    if (answer.correct) {
      button.dataset.correct = answer.correct;
    }
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextBtn.classList.add("hidden");
  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target;
  const isCorrect = selectedBtn.dataset.correct === "true";
  if (isCorrect) {
    selectedBtn.classList.add("correct");
    score++;
  } else {
    selectedBtn.classList.add("wrong");
  }

  Array.from(answerButtons.children).forEach(button => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    }
    button.disabled = true;
  });

  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  currentQuestionIndex++;

  if (currentQuestionIndex < categories[currentCategory].length) {
    showQuestion();
  } else {
    showScore();
  }
});

function showScore() {
  resetState();
  showScreen(scoreContainer);
  scoreText.innerText = `${currentUser}, your score is ${score} / ${categories[currentCategory].length}`;
}

document.getElementById("leaderboard-btn").addEventListener("click", () => {
  showScreen(leaderboardScreen);
});

document.getElementById("back-to-start").addEventListener("click", () => {
  showScreen(categoryScreen);
});
