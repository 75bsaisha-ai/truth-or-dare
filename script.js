let players = [];
let currentPlayer = "";

// Add player
function addPlayer() {
    let input = document.getElementById("playerInput");
    let name = input.value.trim();

    if (name !== "") {
        players.push(name);
        input.value = "";
        document.getElementById("playersList").innerText = players.join(", ");
    }
}

// Move to spin section
function startSpin() {
    if (players.length < 2) {
        alert("Add at least 2 players!");
        return;
    }

    document.getElementById("setup").classList.add("hidden");
    document.getElementById("spinSection").classList.remove("hidden");
}

// Spin bottle
function spinBottle() {
    let bottle = document.getElementById("bottle");

    let deg = Math.floor(Math.random() * 360) + 720;
    bottle.style.transform = "rotate(" + deg + "deg)";

    let randomIndex = Math.floor(Math.random() * players.length);
    currentPlayer = players[randomIndex];

    setTimeout(() => {
        document.getElementById("selectedPlayer").innerText =
            "👉 " + currentPlayer + " is selected!";

        document.getElementById("spinSection").classList.add("hidden");
        document.getElementById("gameSection").classList.remove("hidden");

        document.getElementById("playerTurn").innerText =
            currentPlayer + "'s Turn!";
    }, 1000);
}

// Truth & Dare
const truths = [
    "What is your biggest fear?",
    "Have you ever lied to your best friend?",
    "Who do you like secretly?",
    "What is your most embarrassing moment?",
    "What is your biggest regret?"
];

const dares = [
    "Dance for 30 seconds!",
    "Sing a song loudly!",
    "Do 10 pushups!",
    "Act like a monkey for 1 minute!",
    "Talk in a funny voice for 2 minutes!"
];

function getTruth() {
    let r = Math.floor(Math.random() * truths.length);
    document.getElementById("question").innerText = truths[r];
}

function getDare() {
    let r = Math.floor(Math.random() * dares.length);
    document.getElementById("question").innerText = dares[r];
}