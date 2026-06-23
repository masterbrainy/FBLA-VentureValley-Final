const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 1200;
canvas.height = 600;

const soot = new Image();
soot.src = "char.png";

const p1 = new Image();
p1.src = "particle1.png";

const p2 = new Image();
p2.src = "particle2.png";

const zapper = new Image();
zapper.src = "obstacle.png";

const particleImages = [p1,p2];

const goldPart = new Image();
goldPart.src = "goldpart.png";

const silverPart = new Image();
silverPart.src = "silverpart.png";

const partImages = [goldPart,silverPart];

const player = {
    x: 100,
    y: 300,
    width: 66,
    height: 92,
    velocityY: 0,
    acceleration: 0.25,
    jetPower: -5,
    maxVelocity: 15
};

let keys = {};
document.addEventListener("keydown", e => { if (e.code === "Space") keys.space = true; });
document.addEventListener("keyup",   e => { if (e.code === "Space") keys.space = false; });

class Particle {
    constructor(x, y) {
        this.x = x; this.y = y;
        this.size = Math.random() * 20 + 15;
        this.opacity = 1;
        this.image = particleImages[Math.floor(Math.random() * particleImages.length)];
        this.lifetime = Math.floor(Math.random() * 20) + 40;

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 1.5 + 0.5;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed + 0.5;

        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.1;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.rotation += this.rotationSpeed;
        this.opacity -= 1 / this.lifetime;
        this.lifetime--;
    }
    draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.drawImage(this.image, -this.size/2, -this.size/2, this.size, this.size);
        ctx.restore();
        ctx.globalAlpha = 1;
    }
    isDead() {
        return this.lifetime <= 0 || this.opacity <= 0;
    }
}

class Obstacle {
    constructor(speed) {
        this.width = Math.random() * 100 + 70;
        this.height = this.width / 2.5;
        this.x = canvas.width + Math.random() * 200;
        this.y = Math.random() * (canvas.height - this.height);
        this.speed = speed;

        this.rotating = Math.random() < 1/3;
        this.rotation = 0;
        this.rotationSpeed = (Math.random() * 0.04 + 0.01) * (Math.random() < 0.5 ? 1 : -1);
    }
    update() {
        this.x -= this.speed;
        if (this.rotating) this.rotation += this.rotationSpeed;
    }
    draw() {
        if (this.rotating) {
            ctx.save();
            ctx.translate(this.x + this.width/2, this.y + this.height/2);
            ctx.rotate(this.rotation);
            ctx.drawImage(zapper, -this.width/2, -this.height/2, this.width, this.height);
            ctx.restore();
        } else {
            ctx.drawImage(zapper, this.x, this.y, this.width, this.height);
        }
    }
    isOffScreen() {
        return this.x + this.width < 0;
    }
    collidesWith(player) {
        const buffer = 50;
        return (
            player.x < this.x + this.width - buffer &&
            player.x + player.width > this.x + buffer &&
            player.y < this.y + this.height &&
            player.y + player.height > this.y
        );
    }
}

class CollectiblePart {
    constructor(speed) {
        this.width = 40;
        this.height = 40;
        this.x = canvas.width + Math.random() * 400;
        this.y = Math.random() * (canvas.height - this.height);
        this.speed = speed;
        this.ethical = Math.random() < 0.5;

        if (this.ethical) {
            this.image = goldPart;
        } else {
            this.image = silverPart;
        }
    }

    update() {
        this.x -= this.speed;
    }

    draw() {
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    }

    isOffScreen() {
        return this.x + this.width < 0;
    }

    collidesWith(player) {
        return (
            player.x < this.x + this.width &&
            player.x + player.width > this.x &&
            player.y < this.y + this.height &&
            player.y + player.height > this.y
        );
    }
}

const particles = [];
const obstacles = [];

let distanceSinceLastObstacle = 0;
// Base spawn distance = original interval (90 frames) × original speed (4 px/frame)
const spawnDistance = 90 * 4;

let particleSpawnCooldown = 0;
let gameOver = false;
let fadeAlpha = 0;
let gameTime = 0;
let score = 0;
let parts = [];
let ethicalParts = 0;
let unethicalParts = 0;

function update() {
    if (gameOver) return;

    // Increase difficulty over time
    gameTime++;
    const difficultyFactor = 1 + gameTime / 2000;
    const currentObstacleSpeed = 4 * difficultyFactor;

    // Player physics
    player.velocityY += player.acceleration;
    if (keys.space) {
        player.velocityY = player.jetPower;
        if (particleSpawnCooldown <= 0) {
            const count = Math.floor(Math.random() * 3) + 3;
            for (let i = 0; i < count; i++) {
                const px = player.x + player.width/2 + (Math.random()*20-10);
                const py = player.y + player.height;
                particles.push(new Particle(px, py));
            }
            particleSpawnCooldown = 8;
        }
    }
    if (particleSpawnCooldown > 0) particleSpawnCooldown--;
    if (player.velocityY > player.maxVelocity) player.velocityY = player.maxVelocity;

    player.y += player.velocityY;
    if (player.y + player.height > canvas.height) {
        player.y = canvas.height - player.height;
        player.velocityY = 0;
    }
    if (player.y < 0) {
        player.y = 0;
        player.velocityY = 0;
    }

    // Score increments per frame
    score++;

    // Update particles
    particles.forEach(p => p.update());
    for (let i = particles.length-1; i >= 0; i--) {
        if (particles[i].isDead()) particles.splice(i, 1);
    }

    // Spawn obstacles based on world-distance traveled
    distanceSinceLastObstacle += currentObstacleSpeed;
    if (distanceSinceLastObstacle >= spawnDistance) {
        obstacles.push(new Obstacle(currentObstacleSpeed));
        distanceSinceLastObstacle -= spawnDistance;
    }

    // Spawn collectible parts
    if (Math.random() < 0.02) { 
        const part = new CollectiblePart(currentObstacleSpeed);
        
        const overlaps = obstacles.some(obs =>
            part.x < obs.x + obs.width &&
            part.x + part.width > obs.x &&
            part.y < obs.y + obs.height &&
            part.y + part.height > obs.y
        );
        

        if (!overlaps) {
            parts.push(part);
        }
        
    }

    // Update collectible parts & check collisions
    for (let i = parts.length - 1; i >= 0; i--) {
    parts[i].update();
    if (parts[i].isOffScreen()) {
        parts.splice(i, 1);
    } else if (parts[i].collidesWith(player)) {
        if (parts[i].ethical) ethicalParts++;
        else unethicalParts++;

        parts.splice(i, 1);
    }
}
    
    
    // Update obstacles & check collisions
    for (let i = obstacles.length-1; i >= 0; i--) {
        const obs = obstacles[i];
        obs.update();
        if (obs.isOffScreen()) obstacles.splice(i, 1);
        else if (obs.collidesWith(player)) {
            gameOver = true;
        }
    }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => p.draw());
    ctx.drawImage(soot, player.x, player.y, player.width, player.height);
    obstacles.forEach(o => o.draw());
    parts.forEach(p => p.draw());

    if (gameOver) {
        fadeAlpha = Math.min(fadeAlpha + 0.02, 0.6);
        ctx.fillStyle = `rgba(0,0,0,${fadeAlpha})`;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "red";
        ctx.font = "bold 72px Arial";
        ctx.textAlign = "center";
        ctx.fillText("Game Over", canvas.width/2, canvas.height/2);
        window.parent.postMessage({ type: 'JETPACK_SCORE', goldGained:ethicalParts, silverGained: unethicalParts}, '*');
    }

    document.getElementById('gold-count').textContent = `Gold Gears: ${ethicalParts}`;
    document.getElementById('silver-count').textContent = `Silver Gears: ${unethicalParts}`;
}

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}

loop();
