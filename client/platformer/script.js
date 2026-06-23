const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 1200;
canvas.height = 600;

const playerImg = new Image();
playerImg.src = "char1.png";

const portalImg = new Image();
portalImg.src = "image2.png"; // Image for the key portal

const realPortalImg = new Image();
realPortalImg.src = "portal.png"; // Image for the real portal

const platformImg = new Image();
platformImg.src = "platform.png"; // Image for the platforms

let keyCollected = false;
let currentRoomIndex = 0; // Track the current room

let timeLeft = 20;




let gameOver = false; // Variable to track game over state
let mileText = "";

const goalPortalImg = new Image();
goalPortalImg.src = "portal.png"; // New image for the final portal

let finishedAll = false;

// Player dimensions and initial properties
const player = {
    x: 100,
    y: 450,
    width: 75,
    height: 94,
    velocityX: 0,
    velocityY: 0,
    speed: 5,
    gravity: 0.5,
    jumpStrength: -12,
    grounded: false,
    canJump: true,
    jumpCooldown: 300
};


// Define different rooms with their platforms, portals, etc.
const rooms = [
    {
        platforms: [
            { x: 400, y: 500, width: 100, height: 20, buffer: 5 },
            { x: 600, y: 430, width: 200, height: 20, buffer: 5 },
            { x: 900, y: 330, width: 150, height: 20, buffer: 5 },
            { x: 650, y: 270, width: 100, height: 20, buffer: 5 },
            { x: 930, y: 170, width: 50, height: 20, buffer: 5 },
            { x: 100, y: 380, width: 150, height: 20, buffer: 5 },
            { x: 30, y: 260, width: 50, height: 20, buffer: 5 },
            { x: 250, y: 180, width: 80, height: 20, buffer: 5 }
        ],
        keyPortal: { x: 240, y: 130, width: 530 / 6, height: 246 / 6, active: true },
        realPortal: { x: 910, y: 0, width: 97, height: 37, active: true }
    },
    {
        platforms: [
            { x: 100, y: 550, width: 200, height: 20, buffer: 5 },
            { x: 150, y: 360, width: 100, height: 20, buffer: 5 },
            { x: 150, y: 230, width: 100, height: 20, buffer: 5 },
            { x: 150, y: 100, width: 100, height: 20, buffer: 5 },
            { x: 400, y: 430, width: 100, height: 20, buffer: 5 },
            { x: 710, y: 330, width: 50, height: 20, buffer: 5 },
            { x: 930, y: 250, width: 30, height: 20, buffer: 5 }
        ],
        keyPortal: { x: 150, y: 50, width: 530 / 6, height: 246 / 6, active: true },
        realPortal: { x: 1050, y: 320, width: 97, height: 37, active: true }
    },
    {
        platforms: [
            // spawn block
            { x: 100, y: 540, width: 60, height: 20, buffer: 5 },
            // first layer
            { x: 200, y: 420, width: 60, height: 20, buffer: 5 },
            { x: 500, y: 420, width: 60, height: 20, buffer: 5 },
            { x: 770, y: 420, width: 90, height: 20, buffer: 5 },
            { x: 1100, y: 420, width: 90, height: 20, buffer: 5 },
            // stair to second layer
            { x: 1100, y: 290, width: 90, height: 20, buffer: 5 },
            // second layer
            { x: 200, y: 250, width: 60, height: 20, buffer: 5 },
            { x: 500, y: 250, width: 60, height: 20, buffer: 5 },
            { x: 770, y: 250, width: 90, height: 20, buffer: 5 },
            // keyholder
            { x: 50, y: 112, width: 100, height: 20, buffer: 5 },
            // portal path
            { x: 810, y: 130, width: 40, height: 20, buffer: 5 }
        ],
        keyPortal: { x: 50, y: 65, width: 530 / 6, height: 246 / 6, active: true },
        goalPortal: { x: 781, y: 38, width: 97, height: 37, active: false }
    }
];

// Set the current room based on the index
function setRoom(roomIndex) {
    const room = rooms[roomIndex];
    player.x = 100; // Reset player position
    player.y = 450;
    player.velocityX = 0;
    player.velocityY = 0;
    keyCollected = false;

    // Set platforms for the current room
    platforms = room.platforms;

    // Set portals for the current room
    keyPortal = room.keyPortal;
    realPortal = room.realPortal;
    goalPortal = room.goalPortal;

    document.getElementById("room-label").textContent = `Mile ${roomIndex + 1}`;
}

const keys = { a: false, d: false, w: false };

function update() {

    if (gameOver) {
        // Game over screen
        ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#FF6347";
        ctx.font = "bold 80px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.shadowColor = "black";
        ctx.shadowBlur = 10;
        if (!finishedAll) {
            mileText = `${currentRoomIndex} Mile${currentRoomIndex === 1 ? '' : 's'} Completed`;
        } else {
            currentRoomIndex = 3
            mileText = "3 MILES COMPLETED!!!";
        }
        
        ctx.fillText(mileText, canvas.width / 2, canvas.height / 2);


        window.parent.postMessage({ type: 'PLATFORMER_SCORE', levelsGained:currentRoomIndex}, '*');
        return;
    }
    
    // Apply gravity
    if (!player.grounded) player.velocityY += player.gravity;
    player.y += player.velocityY;

    // Prevent going out of bounds vertically (top and bottom)
    if (player.y < 0) {
        player.y = 0;
        player.velocityY = 0;
    }

    // Apply horizontal movement based on key press
    if (keys.a) player.velocityX = -player.speed; // Move left
    else if (keys.d) player.velocityX = player.speed; // Move right
    else player.velocityX = 0;

    // Prevent going out of bounds horizontally (left and right)
    if (player.x + player.velocityX < 0) player.velocityX = 0;
    if (player.x + player.width + player.velocityX > canvas.width) player.velocityX = 0;

    // Apply horizontal movement
    player.x += player.velocityX;

    // Collision with platforms
    player.grounded = false;
    for (let platform of platforms) {
        if (
            player.y + player.height > platform.y &&
            player.y + player.height - player.velocityY <= platform.y &&
            player.x + player.width > platform.x &&
            player.x < platform.x + platform.width
        ) {
            player.y = platform.y - player.height; 
            player.velocityY = 0;
            player.grounded = true;
            player.canJump = true;
        }

        if (
            player.y + player.height > platform.y &&
            player.y < platform.y + platform.height
        ) {
            if (player.velocityX > 0 && player.x + player.width > platform.x && player.x < platform.x) {
                player.x = platform.x - player.width;
                player.velocityX = 0;
            } else if (player.velocityX < 0 && player.x < platform.x + platform.width && player.x + player.width > platform.x + platform.width) {
                player.x = platform.x + platform.width;
                player.velocityX = 0;
            }
        }

        if (
            player.y > platform.y &&
            player.y <= platform.y + platform.height &&
            player.x + player.width > platform.x &&
            player.x < platform.x + platform.width
        ) {
            player.y = platform.y + platform.height;
            player.velocityY = 2;
        }
    }

    // Collision with the ground
    if (player.y + player.height >= canvas.height) {
        player.y = canvas.height - player.height;
        player.velocityY = 0;
        player.grounded = true;
        player.canJump = true;
    }

    // Jump while holding W
    if (keys.w && player.grounded && player.canJump) {
        player.velocityY = player.jumpStrength;
        player.grounded = false;
        player.canJump = false;
        setTimeout(() => (player.canJump = true), player.jumpCooldown);
    }

    // Check if player enters the key portal
    if (
        keyPortal.active &&
        player.x + player.width > keyPortal.x &&
        player.x < keyPortal.x + keyPortal.width &&
        player.y + player.height > keyPortal.y &&
        player.y < keyPortal.y + keyPortal.height
    ) {
        keyCollected = true;
        keyPortal.active = false;
    }

    if (currentRoomIndex === rooms.length - 1) {
        goalPortal.active = true;
        if (
            keyCollected &&
            player.x + player.width > rooms[rooms.length - 1].goalPortal.x &&
            player.x < rooms[rooms.length - 1].goalPortal.x + rooms[rooms.length - 1].goalPortal.width &&
            player.y + player.height > rooms[rooms.length - 1].goalPortal.y &&
            player.y < rooms[rooms.length - 1].goalPortal.y + rooms[rooms.length - 1].goalPortal.height
        ) {
            finishedAll = true;
            gameOver = true;
        }
    } else {
        if (
            realPortal.active &&
            keyCollected &&
            player.x + player.width > realPortal.x &&
            player.x < realPortal.x + realPortal.width &&
            player.y + player.height > realPortal.y &&
            player.y < realPortal.y + realPortal.height
        ) {
            // Move to the next room when the real portal is activated
            currentRoomIndex = (currentRoomIndex + 1) % rooms.length; // Switch to the next room
            setRoom(currentRoomIndex); // Set the next room's platforms and portals
        }
    }

    

    

    draw();
    requestAnimationFrame(update);
}

// Drawing function for the player and portals
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw player with updated dimensions
    ctx.drawImage(playerImg, player.x, player.y, player.width, player.height);

    // Draw platforms
    for (let platform of platforms) {
    ctx.drawImage(platformImg, platform.x, platform.y, platform.width, platform.height);
}

    // Draw key portal image
    if (keyPortal.active) {
        ctx.drawImage(portalImg, keyPortal.x, keyPortal.y, keyPortal.width, keyPortal.height);
    }

    if (currentRoomIndex === rooms.length - 1) {
        ctx.drawImage(goalPortalImg, goalPortal.x, goalPortal.y, goalPortal.width, goalPortal.height);
    } else {
        ctx.drawImage(realPortalImg, realPortal.x, realPortal.y, realPortal.width, realPortal.height);
    }
    ctx.fillStyle = "white";
    ctx.font = "bold 30px Arial";
    ctx.textAlign = "right";
    ctx.fillText(`Time: ${timeLeft}s`, canvas.width - 20, 40);

}

// Event listeners for movement keys (W, A, D)
document.addEventListener("keydown", (e) => {
    if (e.code === "KeyA") keys.a = true;
    if (e.code === "KeyD") keys.d = true;
    if (e.code === "KeyW") keys.w = true;
});

document.addEventListener("keyup", (e) => {
    if (e.code === "KeyA") keys.a = false;
    if (e.code === "KeyD") keys.d = false;
    if (e.code === "KeyW") keys.w = false;
});

const timerInterval = setInterval(() => {
    if (timeLeft > 0) {
        timeLeft--;
    } else {
        gameOver = true;
        clearInterval(timerInterval);
    }
}, 1000);


// Initialize the game with the first room
setRoom(currentRoomIndex);
update();