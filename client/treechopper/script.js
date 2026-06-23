const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 870;
canvas.height = 575;

const treeImg = new Image();
treeImg.src = "image2.png"; // Regular tree image

const fruitTreeImg = new Image();
fruitTreeImg.src = "image3.png"; // Fruit tree image

const treestumpImg = new Image();
treestumpImg.src = "image5.png"; // Tree stump image

const treeFallSound = new Audio("treefall.wav");
treeFallSound.volume = 0.2;


let money = 0;
let treesChopped = 0;
let gameOver = false;
let timeLeft = 10;

const trees = [];

function Tree(x, y, type) {
    this.x = x;
    this.y = y;
    this.width = 100;
    this.height = 150;
    this.chopped = false;
    this.spawnTime = Date.now();
    this.type = type;
    this.treestumpTime = 0;
}

function spawnTrees() {
    if (gameOver) return;

    const numTrees = Math.floor(Math.random() * 8) + 3;

    for (let i = 0; i < numTrees; i++) {
        const x = Math.random() * (canvas.width - 100);
        const y = Math.random() * (canvas.height - 150);
        const treeType = Math.random() < 0.3 ? "fruit" : "regular"; 
        const tree = new Tree(x, y, treeType);
        trees.push(tree);
    }
}

function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    trees.forEach((tree, index) => {
        const elapsedTime = Date.now() - tree.spawnTime;
        if (elapsedTime >= 2000) {
            trees.splice(index, 1);
        }
    });

    trees.forEach(tree => {
        const treeImage = tree.type === "fruit" ? fruitTreeImg : treeImg;
        if (!tree.chopped) {
            ctx.drawImage(treeImage, tree.x, tree.y, tree.width, tree.height);
        } else if (tree.treestumpTime > 0) {
            const treestumpWidth = tree.width / 1.5;
            const treestumpHeight = tree.height / 4;
            const treestumpY = tree.y + tree.height - treestumpHeight; 
            const treestumpX = tree.x + (tree.width - treestumpWidth) / 2;
            ctx.drawImage(treestumpImg, treestumpX, treestumpY, treestumpWidth, treestumpHeight);
        }
    });

    // Draw timer in top-right corner
    ctx.fillStyle = "white";
    ctx.font = "bold 30px Arial";
    ctx.textAlign = "right";
    ctx.fillText(`Time: ${timeLeft}s`, canvas.width - 20, 40);

    if (gameOver) {
        ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#FF6347";
        ctx.font = "bold 80px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = "black";
        ctx.shadowBlur = 10;
        ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2);
        return;
    }

    document.getElementById("moneyLabel").textContent = `Money: $${money}`;
    document.getElementById("treesLabel").textContent = `Trees Chopped: ${treesChopped}`;

    requestAnimationFrame(update);
}

function handleClick(e) {
    if (gameOver) return;

    const x = e.offsetX;
    const y = e.offsetY;

    trees.forEach(tree => {
        if (x >= tree.x && x <= tree.x + tree.width && y >= tree.y && y <= tree.y + tree.height) {
            if (!tree.chopped) {
                tree.chopped = true;
                treeFallSound.currentTime = 0;
                treeFallSound.play()
                tree.treestumpTime = Date.now();
                if (tree.type === "fruit") {
                    money += 500;
                } else {
                    money += 100;
                }
                treesChopped += 1;
            }
        }
    });
}

canvas.addEventListener("click", handleClick);

setInterval(() => {
    spawnTrees();
}, 2000);

// Countdown timer function
const timerInterval = setInterval(() => {
    if (timeLeft > 0) {
        timeLeft--;
    } else {
        gameOver = true;
        clearInterval(timerInterval);
        window.parent.postMessage({ type: 'MINI_GAME_SCORE', moneyGained:money,treesGone:treesChopped }, '*');
        console.log("Game over! Money earned: $" + money + ", Trees chopped: " + treesChopped);
    }
}, 1000);

update();