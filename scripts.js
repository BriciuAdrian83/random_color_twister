// Global State
let players = [
    { name: "Adi", state: { "mâna stângă": "", "mâna dreaptă": "", "piciorul stâng": "", "piciorul drept": "" } },
    { name: "Andreea", state: { "mâna stângă": "", "mâna dreaptă": "", "piciorul stâng": "", "piciorul drept": "" } },
    { name: "Dragoș", state: { "mâna stângă": "", "mâna dreaptă": "", "piciorul stâng": "", "piciorul drept": "" } }
];

let indexPers = 0;
let gameSpeed = 8000; // Default 8 seconds
let gameInterval;

/**
 * Main logic to update the game state
 */
function updateGame() {
    if (players.length === 0) {
        document.querySelector("#persoana").textContent = "Adaugă jucători!";
        document.querySelector("#body-part").textContent = "";
        document.querySelector("#left-or-right").textContent = "";
        return;
    }

    const currentPlayer = players[indexPers];
    const colors = ["blue", "yellow", "green", "red", "orange", "pink"];
    const bodyParts = ["mâna", "piciorul"];
    const sides = {
        "stângă": { masculin: "stâng", feminin: "stângă" },
        "dreaptă": { masculin: "drept", feminin: "dreaptă" }
    };
    const sideKeys = ["stângă", "dreaptă"];

    let bodyPart, sideFinal, color;
    let isRepeat = true;
    let attempts = 0;

    // Logic: Keep picking until we get a DIFFERENT move for this specific player
    // We add a safety counter (attempts < 50) just in case
    while (isRepeat && attempts < 50) {
        bodyPart = bodyParts[getRandomInt(bodyParts.length)];
        const sideKey = sideKeys[getRandomInt(sideKeys.length)];
        sideFinal = (bodyPart === 'piciorul') ? sides[sideKey].masculin : sides[sideKey].feminin;
        color = colors[getRandomInt(colors.length)];

        const moveKey = `${bodyPart} ${sideFinal}`;

        // Only stop if the color is different from what that player currently has on that limb
        if (currentPlayer.state[moveKey] !== color) {
            currentPlayer.state[moveKey] = color; // Update memory
            isRepeat = false;
        }
        attempts++;
    }

    // Update UI
    document.querySelector("#persoana").textContent = currentPlayer.name;
    document.querySelector("#body-part").textContent = bodyPart;
    document.querySelector("#left-or-right").textContent = sideFinal;
    document.querySelector('.color-box').style.backgroundColor = color;

    // Progress to next player
    indexPers = (indexPers + 1) % players.length;
}

/**
 * Timer Management
 */
function startAutoGame() {
    clearInterval(gameInterval);
    gameInterval = setInterval(updateGame, gameSpeed);
}

function updateTimer() {
    const input = document.getElementById('timer-input');
    const newVal = parseInt(input.value);

    if (newVal >= 2) {
        gameSpeed = newVal * 1000;
        startAutoGame();
        // Optional visual feedback
        input.style.backgroundColor = "#d4edda";
        setTimeout(() => input.style.backgroundColor = "white", 500);
    } else {
        alert("Te rog introdu un timp de minim 2 secunde.");
    }
}

/**
 * Player Management
 */
function addPlayer() {
    const input = document.getElementById('player-name');
    const name = input.value.trim();

    if (name !== "") {
        players.push({
            name: name,
            state: { "mâna stângă": "", "mâna dreaptă": "", "piciorul stâng": "", "piciorul drept": "" }
        });
        input.value = "";
        renderPlayers();
    }
}

function removePlayer(index) {
    players.splice(index, 1);
    // Adjust indexPers so we don't skip someone or go out of bounds
    if (indexPers >= players.length) {
        indexPers = 0;
    }
    renderPlayers();
}

function renderPlayers() {
    const container = document.getElementById('player-list-ui');
    container.innerHTML = "";

    players.forEach((p, i) => {
        const span = document.createElement('span');
        span.className = "player-tag";
        span.textContent = p.name;
        span.title = "Click pentru a elimina";
        span.onclick = () => removePlayer(i);
        container.appendChild(span);
    });
}

/**
 * Helpers
 */
function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

// Initial Setup
renderPlayers();
updateGame(); // Run once immediately
startAutoGame(); // Start the loop