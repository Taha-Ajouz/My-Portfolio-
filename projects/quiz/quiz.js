const quizData = [
  {
    question: 'What is the capital of France?',
    options: ['Paris', 'London', 'Berlin', 'Madrid'],
    answer: 0,
  },
  {
    question: 'What is the largest country in the world?',
    options: ['Canada', 'China', 'Russia', 'USA'],
    answer: 2,
  },
  {
    question: 'What is the currency of Japan?',
    options: ['Yuan', 'Yen', 'Dollar', 'Euro'],
    answer: 1,
  },

  {
    question: 'What is the highest mountain in the world?',
    options: ['K2', 'Mount Everest', 'Makalu', 'Dhaulagiri'],
    answer: 1,
  },

  {
    question: 'What is the largest ocean in the world?',
    options: [
      'Atlantic Ocean',
      'Indian Ocean',
      'Arctic Ocean',
      'Pacific Ocean',
    ],
    answer: 3,
  },
];

const questionElement = document.querySelector('#question');
const optionElement = document.querySelectorAll('.options .option');
const scoreElement = document.querySelector('#score');
const restartButton = document.querySelector('#restart');

let questionIndex = 0;
let score = 0;
function setQuestion() {
  const currentQuestion = quizData[questionIndex];
  questionElement.innerHTML = currentQuestion.question;
  document.querySelector('#counter').textContent =
    `Question ${questionIndex + 1} of ${quizData.length}`;
  document.querySelector('#bar').style.width =
    `${(questionIndex / quizData.length) * 100}%`;
  optionElement.forEach((optionElement, index) => {
    optionElement.innerHTML = currentQuestion.options[index];
  });
}
optionElement.forEach((optionElement, index) => {
  optionElement.addEventListener('click', () => {
    checkAnswer(index);
  });
});

// show which answer was right, then move on
function checkAnswer(optionIndex) {
  const { answer } = quizData[questionIndex];
  if (optionIndex === answer) {
    score++;
  } else {
    optionElement[optionIndex].classList.add('wrong');
  }
  optionElement[answer].classList.add('correct');
  optionElement.forEach(button => (button.disabled = true));

  setTimeout(() => {
    optionElement.forEach(button => {
      button.disabled = false;
      button.classList.remove('correct', 'wrong');
      button.blur();
    });
    questionIndex++;
    if (questionIndex < quizData.length) {
      setQuestion();
    } else {
      showResult();
    }
  }, 900);
}

function showResult() {
  questionElement.style.display = 'none';
  document.querySelector('#counter').textContent = 'Finished';
  document.querySelector('#bar').style.width = '100%';
  optionElement.forEach((optionElement, index) => {
    optionElement.style.display = 'none';
  });
  scoreElement.innerHTML = `You Scored ${score} out of ${quizData.length} !!`;
  scoreElement.style.display = 'block';
  restartButton.hidden = false;
  // celebrate 4 or 5 right answers; a lower score gets no effect
  if (score / quizData.length >= 0.8) throwConfetti();
}

function throwConfetti() {
  const colors = ['#ffd166', '#ef476f', '#06d6a0', '#118ab2', '#ffffff'];
  for (let i = 0; i < 120; i++) {
    const piece = document.createElement('i');
    piece.className = 'confetti';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.8}s`;
    piece.style.animationDuration = `${2 + Math.random() * 1.5}s`;
    piece.style.setProperty('--drift', `${Math.random() * 160 - 80}px`);
    piece.addEventListener('animationend', () => piece.remove());
    document.body.appendChild(piece);
  }
}

restartButton.addEventListener('click', () => {
  document.querySelectorAll('.confetti').forEach(piece => piece.remove());
  questionIndex = 0;
  score = 0;
  questionElement.style.display = '';
  optionElement.forEach(button => (button.style.display = ''));
  scoreElement.style.display = 'none';
  restartButton.hidden = true;
  setQuestion();
});

setQuestion();
