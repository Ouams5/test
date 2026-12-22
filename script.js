const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.querySelector('#site-nav');

function closeNavigation() {
  siteNav.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}

navToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNavigation);
});

const depthSlider = document.querySelector('#depth-slider');
const depthZones = [
  {
    max: 200,
    name: 'Sunlight zone',
    description: 'Enough sunlight reaches this upper layer for photosynthesis. Much of the ocean’s plant-like plankton lives here.',
    light: 'Bright sunlight',
    temperature: 'Warmest layer'
  },
  {
    max: 1000,
    name: 'Twilight zone',
    description: 'The last of the sunlight fades here. Some animals migrate upward each night to feed.',
    light: 'Very little light',
    temperature: 'About 4–20°C'
  },
  {
    max: 4000,
    name: 'Midnight zone',
    description: 'No sunlight reaches these cold, dark waters. Many creatures make their own light through bioluminescence.',
    light: 'No sunlight',
    temperature: 'About 4°C'
  },
  {
    max: 6000,
    name: 'Abyssal zone',
    description: 'This vast plain lies near freezing, with pressure strong enough to crush a submarine at shallow depths.',
    light: 'No sunlight',
    temperature: 'About 2–3°C'
  },
  {
    max: 11000,
    name: 'Hadal zone',
    description: 'Named after Hades, this realm includes deep ocean trenches and some of the least explored habitats on Earth.',
    light: 'No sunlight',
    temperature: 'Near freezing'
  }
];

function updateDepthExplorer() {
  const depth = Number(depthSlider.value);
  const zone = depthZones.find((item) => depth <= item.max) || depthZones[depthZones.length - 1];
  const progress = Math.max(1.5, (depth / Number(depthSlider.max)) * 100);

  document.querySelector('#depth-value').textContent = `${depth.toLocaleString()} m`;
  document.querySelector('#zone-name').textContent = zone.name;
  document.querySelector('#zone-description').textContent = zone.description;
  document.querySelector('#zone-light').textContent = zone.light;
  document.querySelector('#zone-temp').textContent = zone.temperature;
  document.querySelector('#depth-marker').style.setProperty('--depth-progress', `${progress}%`);
}

depthSlider.addEventListener('input', updateDepthExplorer);
updateDepthExplorer();

const filterButtons = document.querySelectorAll('.filter-button');
const lifeCards = document.querySelectorAll('.life-card');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((item) => {
      const isActive = item === button;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-pressed', String(isActive));
    });

    const filter = button.dataset.filter;
    lifeCards.forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

const quizQuestions = [
  {
    question: 'Which ocean zone receives enough sunlight for photosynthesis?',
    options: ['Sunlight zone', 'Midnight zone', 'Hadal zone'],
    answer: 0,
    fact: 'The sunlit upper layer supports photosynthetic plankton.'
  },
  {
    question: 'Which of these animals is a marine mammal?',
    options: ['Sea turtle', 'Octopus', 'Humpback whale'],
    answer: 2,
    fact: 'Whales breathe air, give birth to live young, and nurse their calves.'
  },
  {
    question: 'Approximately how much of Earth’s surface does the ocean cover?',
    options: ['29%', '50%', '71%'],
    answer: 2,
    fact: 'About 71% of Earth’s surface is covered by ocean.'
  }
];

const quizProgress = document.querySelector('#quiz-progress');
const quizQuestion = document.querySelector('#quiz-question');
const quizOptions = document.querySelector('#quiz-options');
const quizFeedback = document.querySelector('#quiz-feedback');
const quizNext = document.querySelector('#quiz-next');
const quizScore = document.querySelector('#quiz-score');
let currentQuestion = 0;
let score = 0;
let answered = false;
let quizComplete = false;

function renderQuestion() {
  const item = quizQuestions[currentQuestion];
  answered = false;
  quizProgress.textContent = `Question ${currentQuestion + 1} of ${quizQuestions.length}`;
  quizQuestion.textContent = item.question;
  quizFeedback.textContent = '';
  quizNext.hidden = true;
  quizOptions.replaceChildren();

  item.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-option';
    button.textContent = option;
    button.addEventListener('click', () => selectAnswer(index, button));
    quizOptions.appendChild(button);
  });
}

function selectAnswer(selectedIndex, selectedButton) {
  if (answered) {
    return;
  }

  answered = true;
  const item = quizQuestions[currentQuestion];
  const optionButtons = Array.from(quizOptions.children);

  optionButtons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.answer) {
      button.classList.add('correct');
    }
  });

  if (selectedIndex === item.answer) {
    score += 1;
    quizFeedback.textContent = `Correct! ${item.fact}`;
  } else {
    selectedButton.classList.add('incorrect');
    quizFeedback.textContent = `Not quite. ${item.fact}`;
  }

  quizScore.textContent = String(score);
  quizNext.hidden = false;
  quizNext.textContent = currentQuestion === quizQuestions.length - 1 ? 'See results' : 'Next question';
}

function showResults() {
  quizComplete = true;
  quizProgress.textContent = 'Quiz complete';
  quizQuestion.textContent = score === quizQuestions.length ? 'Ocean expert!' : 'Keep exploring!';
  quizOptions.replaceChildren();
  quizFeedback.textContent = `You scored ${score} out of ${quizQuestions.length}. ${score === quizQuestions.length ? 'You really know your way around the ocean.' : 'Try again to see if you can beat your score.'}`;
  quizNext.hidden = false;
  quizNext.textContent = 'Play again';
}

quizNext.addEventListener('click', () => {
  if (quizComplete) {
    currentQuestion = 0;
    score = 0;
    quizScore.textContent = '0';
    quizComplete = false;
    renderQuestion();
    return;
  }

  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
  } else {
    showResults();
  }
});

const pledgeButton = document.querySelector('#pledge-button');
const pledgeMessage = document.querySelector('#pledge-message');

pledgeButton.addEventListener('click', () => {
  const isPledged = pledgeButton.getAttribute('aria-pressed') === 'true';
  pledgeButton.setAttribute('aria-pressed', String(!isPledged));
  pledgeButton.textContent = isPledged ? 'Make my ocean pledge' : 'Pledge saved ✓';
  pledgeMessage.textContent = isPledged ? '' : 'Thank you! Every small action helps protect our blue planet.';
});

document.querySelector('#year').textContent = String(new Date().getFullYear());
renderQuestion();
