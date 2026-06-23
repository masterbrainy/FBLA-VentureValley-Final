const sequence = [0, 4, 2];
const ids = ["battery", "coils", "gps", "decahedron", "bluebulb", "greencube", "purplegem", "system"];

let currentStep = 0;             
let playerProgress = 0;          
let acceptingInput = false;
let countdownTime = 3;

const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

function startCountdown(){
  countdownTime = 3;

   const countdownInterval = setInterval(() => {
    if (countdownTime > 0) {
      drawCountdown(countdownTime);
    } else if (countdownTime === 0) {
      drawCountdown("Start!");
    } else {
      clearInterval(countdownInterval);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      playSequence(); 
    }
    countdownTime--;
  }, 1000);
}

function drawCountdown(text){
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(0,0,0,0.6)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "white";
  ctx.font = "bold 72px Arial";
  ctx.textAlign = "center";
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
}


function flashSequence(index) {
  const part = document.getElementById(ids[index]);
  part.classList.add("flash");
  setTimeout(() => {
    part.classList.remove("flash");
  }, 400);
}

function playSequence(step = 0) {
  acceptingInput = false;

  if (step >= currentStep + 1) {
    acceptingInput = true;
    playerProgress = 0;
    return;
  }

  flashSequence(sequence[step]);
  setTimeout(() => playSequence(step + 1), 800);
}

function checkAnswer(index) {
  if (!acceptingInput) return;

  if (index === sequence[playerProgress]) {
    flashSequence(index);
    playerProgress++;

    if (playerProgress > currentStep) {
      currentStep++;

      if (currentStep === sequence.length) {
        acceptingInput = false;
        showMessage("Teleporter assembled successfully!", "green");
        window.parent.postMessage({ type: 'ASSEMBLY_SCORE', score: 1 }, '*');
        return;
      }

      setTimeout(() => playSequence(0), 800);
    }
    } else {
        showMessage("Wrong part! Starting over.", "red");
        resetGame();
    }
}


function resetGame() {
  currentStep = 0;
  playerProgress = 0;
  setTimeout(() => playSequence(0), 800);
}

document.getElementById("battery").addEventListener("click", () => checkAnswer(0));
document.getElementById("coils").addEventListener("click", () => checkAnswer(1));
document.getElementById("gps").addEventListener("click", () => checkAnswer(2));
document.getElementById("decahedron").addEventListener("click", () => checkAnswer(3));
document.getElementById("bluebulb").addEventListener("click", () => checkAnswer(4));
document.getElementById("greencube").addEventListener("click", () => checkAnswer(5));
document.getElementById("purplegem").addEventListener("click", () => checkAnswer(6));
document.getElementById("system").addEventListener("click", () => checkAnswer(7));

function showMessage(text, color) {
  const msg = document.getElementById("message");
  msg.textContent = text;
  msg.style.color = color;
  msg.style.display = "block";

  setTimeout(() => {
    msg.style.display = "none";
  }, 2000);
}

startCountdown();