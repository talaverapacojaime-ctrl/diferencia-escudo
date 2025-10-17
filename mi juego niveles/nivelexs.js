// Imágenes para cada nivel
const levels = [
    {
        trueImage: "images/merc.ori.jpg",
        falseImage: "images/merc.falso.jpg",
        correctOption: "true" // Indica cuál es la correcta: "true" o "false"
    },
    {
        trueImage: "images/secre.ori.jpg",
        falseImage: "images/secre.falso.jpg",
        correctOption: "false"
    },
    { 
        trueImage: "images/turi.ori.jpg",
        falseImage: "images/turi.falso.jpg",
        correctOption: "true"
    },
    {
        trueImage: "images/conta.ori.jpg",
        falseImage: "images/conta.falso.jpg",
        correctOption: "false"
    },
    {
        trueImage: "images/siste.ori.jpg",
        falseImage: "images/siste.falso.jpg",
        correctOption: "true"
    }
];

let currentLevel = 0;
let lives = 3;

// Cargar nivel actual
function loadLevel() {
    const level = levels[currentLevel];
    const imagesContainer = document.getElementById('images-container');
    imagesContainer.innerHTML = `
        <img src="${level.trueImage}" class="image-option" data-option="true" onclick="checkAnswer('true')">
        <img src="${level.falseImage}" class="image-option" data-option="false" onclick="checkAnswer('false')">
    `;
    document.getElementById('level-number').textContent = currentLevel + 1;
}

// Verificar respuesta
function checkAnswer(selectedOption) {
    const level = levels[currentLevel];
    const resultElement = document.getElementById('result');

    if (selectedOption === level.correctOption) {
        resultElement.textContent = "¡Correcto!";
        resultElement.className = "correct";
        setTimeout(nextLevel, 1000);
    } else {
        lives--;
        updateLives();
        resultElement.textContent = "Incorrecto. Inténtalo de nuevo.";
        resultElement.className = "incorrect";
        if (lives <= 0) {
            setTimeout(() => {
                alert("¡Perdiste! Se acabaron tus vidas.");
                resetGame();
            }, 1000);
        }
    }
}

// Actualizar vidas
function updateLives() {
    const livesElement = document.getElementById('lives');
    livesElement.innerHTML = "❤️".repeat(lives);
}

// Siguiente nivel
function nextLevel() {
    currentLevel++;
    if (currentLevel < levels.length) {
        loadLevel();
        document.getElementById('result').textContent = "";
    } else {
        alert("¡Felicidades! Has completado todos los niveles.");
        resetGame();
    }
}

// Reiniciar juego
function resetGame() {
    currentLevel = 0;
    lives = 3;
    updateLives();
    loadLevel();
    document.getElementById('result').textContent = "";
}

// Iniciar el juego
loadLevel();