const form = document.getElementById('petition-form');
const petitionInput = document.getElementById('petition');
const questionInput = document.getElementById('question');
const answerDiv = document.getElementById('answer');
const petitionDisplay = document.getElementById('petition-display');

const aiAnswers = [
  "Ask AI!",
  "Try again later.",
  "I don't know.",
  "That's a mystery!",
  "Maybe next time.",
  "The answer is unclear.",
  "Consult the oracle!",
  "42.",
  "Let me think..."
];




let secretMode = false;
let secretPetition = '';
let secretAnswer = '';
let petitionProgress = 0;

const petitionGuide = "Houssem please answer the following question.";
document.getElementById('petition-display').textContent = "Petition: " + petitionGuide;

petitionInput.addEventListener('input', function(e) {
  let value = petitionInput.value;
  // Trigger secret mode if petition starts with ?
  if (!secretMode && value.startsWith('?')) {
    secretMode = true;
    secretAnswer = '';
    petitionProgress = 0;
    petitionInput.value = '';
    return;
  }
  if (secretMode) {
    // As the user types, reveal the petition guide one letter at a time, but store the answer
    if (value.length > petitionProgress) {
      // User typed a new character
      const typedChar = value[value.length - 1];
      secretAnswer += typedChar;
      petitionProgress++;
    } else if (value.length < petitionProgress) {
      // User pressed backspace
      secretAnswer = secretAnswer.slice(0, -1);
      petitionProgress--;
    }
    // Show the masking effect: display only the next letter of the petition guide for each answer letter typed
    let masked = '';
    if (petitionProgress <= petitionGuide.length) {
      masked = petitionGuide.slice(0, petitionProgress);
    } else if (petitionGuide.length > 0) {
      masked = petitionGuide + ' '.repeat(petitionProgress - petitionGuide.length);
    }
    petitionInput.value = masked;
    petitionInput.setSelectionRange(petitionInput.value.length, petitionInput.value.length);
    return;
  }
  // In normal mode, do not change the guide
});

form.addEventListener('submit', function(e) {
  e.preventDefault();
  let answer = '';
  let petition = petitionInput.value.trim();
  let question = questionInput.value;
  if (secretMode) {
    answer = secretAnswer;
    secretMode = false;
    secretPetition = '';
    secretAnswer = '';
    petitionProgress = 0;
    // Remove leading ? if present in answer
    if (answer.startsWith('?')) answer = answer.slice(1);
  } else {
    // Always show AI answer if not in secret mode
    const random = Math.floor(Math.random() * aiAnswers.length);
    answer = aiAnswers[random];
  }
  answerDiv.textContent = answer;
  // Optionally clear inputs
  // petitionInput.value = '';
  // questionInput.value = '';
});

// Settings modal logic
const openSettingsBtn = document.getElementById('openSettings');
const settingsModal = document.getElementById('settingsModal');
const closeSettingsBtn = document.getElementById('closeSettings');

openSettingsBtn.onclick = function() {
  settingsModal.style.display = 'flex';
};
closeSettingsBtn.onclick = function() {
  settingsModal.style.display = 'none';
};

document.getElementById('applySettings').onclick = function() {
  const theme = document.getElementById('themeColor').value;
  const accent = document.getElementById('accentColor').value;
  const width = document.getElementById('containerWidth').value;
  const containerColor = document.getElementById('containerColor').value;
  const boxBg = document.getElementById('boxBg').value;
  const boxFg = document.getElementById('boxFg').value;
  const petitionGuideColor = document.getElementById('petitionGuideColor').value;
  const settingsTitleColor = document.getElementById('settingsTitleColor').value;
  const landscape = document.getElementById('landscapeMode').checked;
  document.body.style.background = theme;
  const container = document.querySelector('.container');
  container.style.borderColor = accent;
  container.style.background = containerColor;
  container.style.maxWidth = width;
  document.documentElement.style.setProperty('--box-bg', boxBg);
  document.documentElement.style.setProperty('--box-fg', boxFg);
  document.documentElement.style.setProperty('--petition-guide-bg', petitionGuideColor);
  document.documentElement.style.setProperty('--settings-title-color', settingsTitleColor);
  if (landscape) {
    container.classList.add('landscape');
  } else {
    container.classList.remove('landscape');
  }
  settingsModal.style.display = 'none';
};
