// Game State
let score = 0;
let gameActive = false;
let cardCount = 0;
let userAnswered = false;
let currentDifficulty = null;

// Difficulty Settings
const difficultySettings = {
    easy: {
        minCards: 3,
        maxCards: 8,
        fallSpeed: 2,
        badge: 'Easy'
    },
    medium: {
        minCards: 6,
        maxCards: 12,
        fallSpeed: 1.5,
        badge: 'Medium'
    },
    hard: {
        minCards: 9,
        maxCards: 15,
        fallSpeed: 1.2,
        badge: 'Hard'
    }
};

// DOM Elements
const gameArea = document.getElementById('gameArea');
const scoreDisplay = document.getElementById('score');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const backBtn = document.getElementById('backBtn');
const optionsContainer = document.getElementById('options');
const messageEl = document.getElementById('message');
const difficultyScreen = document.getElementById('difficultyScreen');
const gameScreen = document.getElementById('gameScreen');
const difficultyBadge = document.getElementById('difficultyBadge');

// Select Difficulty
function selectDifficulty(difficulty) {
    currentDifficulty = difficulty;
    const settings = difficultySettings[difficulty];
    
    // Update badge
    difficultyBadge.textContent = settings.badge;
    difficultyBadge.className = 'difficulty-badge ' + difficulty;
    
    // Show game screen
    difficultyScreen.style.display = 'none';
    gameScreen.style.display = 'block';
    
    // Reset score and clear game area
    score = 0;
    scoreDisplay.textContent = score;
    gameArea.innerHTML = '';
    optionsContainer.innerHTML = '';
    messageEl.textContent = '';
    startBtn.style.display = 'block';
    resetBtn.style.display = 'none';
}

// Go Back to Difficulty Selection
function goBackToDifficulty() {
    currentDifficulty = null;
    score = 0;
    scoreDisplay.textContent = score;
    gameArea.innerHTML = '';
    optionsContainer.innerHTML = '';
    messageEl.textContent = '';
    
    difficultyScreen.style.display = 'block';
    gameScreen.style.display = 'none';
}

// Start game
function startGame() {
    if (!currentDifficulty) {
        return;
    }
    
    const settings = difficultySettings[currentDifficulty];
    
    gameActive = true;
    cardCount = 0;
    userAnswered = false;
    gameArea.innerHTML = '';
    optionsContainer.innerHTML = '';
    messageEl.textContent = '';
    
    startBtn.style.display = 'none';
    startBtn.disabled = true;
    
    // Generate random number of cards based on difficulty
    let randomCount = Math.floor(Math.random() * (settings.maxCards - settings.minCards + 1)) + settings.minCards;
    
    // Create falling cards
    let delay = 0;
    for (let i = 0; i < randomCount; i++) {
        let card = document.createElement('div');
        card.className = 'falling-card';
        card.textContent = '♠';
        
        let randomLeft = Math.random() * 80;
        card.style.left = randomLeft + '%';
        card.style.animationDuration = settings.fallSpeed + 's';
        card.style.animationDelay = (delay * 0.15) + 's';
        
        gameArea.appendChild(card);
        cardCount++;
        delay++;
    }
    
    // After cards finish falling, show options
    let timeToWait = (settings.fallSpeed * 1000) + (delay * 150);
    setTimeout(showOptions, timeToWait);
}

// Show answer options
function showOptions() {
    let correctAnswer = cardCount;
    let options = [correctAnswer];
    
    // Generate 3 more incorrect options
    for (let i = 0; i < 3; i++) {
        let wrongNumber;
        do {
            wrongNumber = Math.floor(Math.random() * 16) + 1;
        } while (options.indexOf(wrongNumber) !== -1);
        options.push(wrongNumber);
    }
    
    // Shuffle options
    for (let i = options.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let temp = options[i];
        options[i] = options[j];
        options[j] = temp;
    }
    
    // Create buttons for each option
    for (let i = 0; i < options.length; i++) {
        let btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = options[i];
        btn.onclick = function() {
            checkAnswer(options[i], correctAnswer, btn);
        };
        optionsContainer.appendChild(btn);
    }
}

// Check if answer is correct
function checkAnswer(selected, correct, clickedBtn) {
    if (userAnswered) {
        return;
    }
    
    userAnswered = true;
    gameActive = false;
    
    // Disable all buttons
    let buttons = document.querySelectorAll('.option-btn');
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].disabled = true;
        buttons[i].classList.add('disabled');
    }
    
    // Show correct button
    for (let i = 0; i < buttons.length; i++) {
        if (parseInt(buttons[i].textContent) === correct) {
            buttons[i].classList.add('correct');
        }
    }
    
    // Check if user was correct
    if (selected === correct) {
        score++;
        scoreDisplay.textContent = score;
        clickedBtn.classList.add('correct');
        messageEl.textContent = '✓ Correct! You counted well!';
    } else {
        clickedBtn.classList.add('incorrect');
        messageEl.textContent = '✗ Wrong! The correct answer was ' + correct;
    }
    
    // Show start button again
    startBtn.style.display = 'block';
    startBtn.disabled = false;
    resetBtn.style.display = 'block';
}

// Reset score
function resetScore() {
    score = 0;
    scoreDisplay.textContent = score;
    gameArea.innerHTML = '';
    optionsContainer.innerHTML = '';
    messageEl.textContent = '';
    startBtn.style.display = 'block';
    resetBtn.style.display = 'none';
}

// Event Listeners
startBtn.addEventListener('click', startGame);
resetBtn.addEventListener('click', resetScore);
backBtn.addEventListener('click', goBackToDifficulty);
