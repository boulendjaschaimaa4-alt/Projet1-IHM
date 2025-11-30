const wastes = [
    { emoji: '🍌', type: 'organic', name: 'Banane' },
    { emoji: '🍎', type: 'organic', name: 'Pomme' },
    { emoji: '🍞', type: 'organic', name: 'Pain' },
    { emoji: '🍂', type: 'organic', name: 'Feuilles' },
    { emoji: '🥚', type: 'organic', name: 'Œuf' },
    { emoji: '🍊', type: 'organic', name: 'Orange' },
    { emoji: '🥦', type: 'organic', name: 'Brocoli' },
    { emoji: '🧴', type: 'plastic', name: 'Bouteille en plastique' },
    { emoji: '🧴', type: 'plastic', name: 'Flacon de shampooing' },
    { emoji: '🛍️', type: 'plastic', name: 'Sac plastique' },
    { emoji: '🥄', type: 'plastic', name: 'Cuillère en plastique' },
    { emoji: '🥫', type: 'plastic', name: 'Pot de yaourt' },
    { emoji: '🧃', type: 'plastic', name: 'Brique de jus' },
    { emoji: '📰', type: 'general', name: 'Journal' },
    { emoji: '🥂', type: 'general', name: 'Verre' },
    { emoji: '📱', type: 'general', name: 'Téléphone' },
    { emoji: '🔋', type: 'general', name: 'Pile' },
    { emoji: '💡', type: 'general', name: 'Ampoule' },
    { emoji: '🔌', type: 'general', name: 'Fil électrique' },
    { emoji: '🪙', type: 'general', name: 'Pièces de monnaie' }
];

const binNames = {
    'organic': 'verte',
    'plastic': 'bleue',
    'general': 'grise'
};

let score = 0;
let currentWaste = null;

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');
    
    if (screenId === 'screen2') {
        startGame();
    }
}

function startGame() {
    score = 0;
    updateScore();
    showRandomWaste();
}

function showRandomWaste() {
    const randomIndex = Math.floor(Math.random() * wastes.length);
    currentWaste = wastes[randomIndex];
    document.getElementById('wasteDisplay').textContent = currentWaste.emoji;
    document.getElementById('wasteName').textContent = currentWaste.name;
}

function checkAnswer(selectedType) {
    if (currentWaste.type === selectedType) {
        score += 10;
        updateScore();
        createConfetti();
        playSound('correctSound');
        showFeedbackMessage('Bravo ! Bonne réponse', 'correct');
        
        if (score >= 60) {
            setTimeout(() => {
                showScreen('screen3');
                createConfetti();
            }, 1500);
        } else {
            setTimeout(() => {
                showRandomWaste();
            }, 1200);
        }
    } else {
        playSound('incorrectSound');
        showFeedbackMessage(`Essayez encore ! ${currentWaste.name} va dans la poubelle ${binNames[currentWaste.type]}`, 'incorrect');
        
        setTimeout(() => {
            showRandomWaste();
        }, 1500);
    }
}

function showFeedbackMessage(message, type) {
    const feedbackElement = document.getElementById('feedbackMessage');
    feedbackElement.textContent = message;
    feedbackElement.className = `feedback-message ${type}`;
    feedbackElement.style.display = 'block';
    
    setTimeout(() => {
        feedbackElement.style.display = 'none';
    }, 1400);
}

function playSound(soundId) {
    const sound = document.getElementById(soundId);
    sound.currentTime = 0;
    sound.play().catch(e => console.log('Impossible de jouer le son:', e));
}

function updateScore() {
    document.getElementById('score').textContent = score;
}

function createConfetti() {
    const colors = ['🎉', '🎊', '✨', '🌟', '💫'];
    
    for (let i = 0; i < 15; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'celebration';
        confetti.textContent = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDelay = Math.random() * 1 + 's';
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 2000);
    }
}

function restartGame() {
    showScreen('screen1');
}

function showInstructions() {
    document.getElementById('instructionsModal').style.display = 'flex';
}

function closeInstructions() {
    document.getElementById('instructionsModal').style.display = 'none';
}

window.showScreen = showScreen;
window.checkAnswer = checkAnswer;
window.restartGame = restartGame;
window.showInstructions = showInstructions;
window.closeInstructions = closeInstructions;
