const THRESHOLD = 2;
// Game state variables
let currentDay = 0;



let interactionsToday = { secretary: 0, ethicsGroup: 0 };
let ethicsScore = 0;
let garLock = false;
let firstAppend = true;
let moneyScore = 1000;
let assignedEthicGroup="*";
let interactedWithSecretary=false;
let timesInteractedWithEthicsGroup=0;
let miniGame=false;
let playedChopper=false;
let playedPlatformer=false;
let playedJetpack=false;
let playedAssembly=false;

let firstStreet = false;
let firstOffice = false;
let firstGarage = false;
let garValue = 0;
let finishedCraft = 0.5;

let buttonInteracted = false;
let bikeInteracted = false;
let bikeLocked = true;
let platLocked = true;
let platTest = false;
let firstJetpack = true;

let sizeSetting = "medium";
let henryFirst = false;
let isaacFirst = false;
const fontSizes = {
  small: "16px",
  medium: "32px",
  large: "40px"
};

let levelsGained = 0;


let gameScreen = document.querySelector(".game-screen");

let currentRoom = 0; // Start in Room 0 (Character Selection) roomx
let characterChoice; // start with no character

let dailyTaskCompleted = false;

const baseMusicVolume = 0.2;
let musicVolumeMultiplier = 0.5; // default volume (0.0 - 1.0)
let bgMusic; // declare outside, global or module scope




window.sfxVolumeMultiplier = 0.5;  // default value

// Base volumes for each sound
const enterRoomSound = new Audio("audio/doorOpen.wav");
enterRoomSound.baseVolume = 0.5;

const pressButtonSound = new Audio("audio/button.wav");
pressButtonSound.baseVolume = 0.2;

const garSound = new Audio("audio/garSound.wav");
garSound.baseVolume = 0.6;

// Function to apply scaled volume
function updateSFXVolumes() {
  enterRoomSound.volume = enterRoomSound.baseVolume * window.sfxVolumeMultiplier;
  pressButtonSound.volume = pressButtonSound.baseVolume * window.sfxVolumeMultiplier;
  garSound.volume = garSound.baseVolume * window.sfxVolumeMultiplier;
}

// Call this whenever player adjusts volume (e.g. from a slider)
function onSFXVolumeChange(newMultiplier) {
  window.sfxVolumeMultiplier = newMultiplier; // from 0.0 to 1.0
  updateSFXVolumes();
}

function playSound(sound) {
  sound.volume = sound.baseVolume * window.sfxVolumeMultiplier;
  sound.play();
}


const groups = {
  childWelfare: {
    ethicPoints: 20,
    favorPoints: 0,
    questions: [
      {
        question: "You can hire one person. One has perfect qualifications, the other helps your diversity goals. Who do you choose?",
        options: [
          { answer: "Hire based on qualifications", reaction: "Skills win, but diversity goals stall.", effect: -1 },
          { answer: "Hire to meet diversity goals", reaction: "A step toward a more inclusive workplace.", effect: 1 }
        ]
      },
      {
        question: "Your ad campaign is misleading but technically legal. Do you run it?",
        options: [
          { answer: "Run the campaign—it’s good business", reaction: "Profits rise, but trust falls.", effect: -1 },
          { answer: "Cancel the campaign—it violates consumer trust", reaction: "A stand for honesty, even at a cost.", effect: 1 }
        ]
      },
      {
        question: "Customers love personalization, but it means tracking them constantly. What’s more important?",
        options: [
          { answer: "Track users for better experience", reaction: "Convenience wins, privacy loses.", effect: -1 },
          { answer: "Protect privacy and limit tracking", reaction: "Your ethics will earn trust.", effect: 1 }
        ]
      },
      {
        question: "Cheaper material increases profit but pollutes more. What do you choose?",
        options: [
          { answer: "Choose cheaper, polluting materials", reaction: "The environment pays the price.", effect: -1 },
          { answer: "Stick to eco-friendly, costly materials", reaction: "A costly but clean choice.", effect: 1 }
        ]
      },
      {
        question: "You discovered your supplier underpays workers. Going public may hurt your brand. What do you do?",
        options: [
          { answer: "Publicly address it and take action", reaction: "Transparency builds credibility.", effect: 1 },
          { answer: "Handle it privately to protect brand image", reaction: "Brand saved, trust at risk.", effect: -1 }
        ]
      },
      {
        question: "Cutting work hours could help burnout but reduce productivity. Proceed?",
        options: [
          { answer: "Shorten hours, prioritize well-being", reaction: "Health before hustle.", effect: 1 },
          { answer: "Keep hours to maintain productivity", reaction: "Burnout may cost more in the end.", effect: -1 }
        ]
      },
      {
        question: "A major investor demands you cut nonprofit donations. What’s your move?",
        options: [
          { answer: "Keep donations, risk losing funding", reaction: "Purpose over profit.", effect: 1 },
          { answer: "Cut donations, keep investors happy", reaction: "Mission diluted to appease money.", effect: -1 }
        ]
      },
      {
        question: "An anonymous report flags misconduct. Investigating could hurt morale. Do you dig in?",
        options: [
          { answer: "Investigate immediately", reaction: "Ethics before comfort.", effect: 1 },
          { answer: "Delay to avoid disruption", reaction: "Silence might be costly.", effect: -1 }
        ]
      },
      {
        question: "AI could replace 30% of staff, doubling profits. Do you implement it?",
        options: [
          { answer: "Automate and lay off workers", reaction: "Efficiency at a human cost.", effect: -1 },
          { answer: "Keep people employed, delay automation", reaction: "Loyalty over leapfrogging tech.", effect: 1 }
        ]
      },
      {
        question: "Expanding to a country with weak labor laws boosts profit. Do you go ahead?",
        options: [
          { answer: "Expand and adapt to local norms", reaction: "Profit rises, ethics questioned.", effect: -1 },
          { answer: "Wait until conditions improve", reaction: "Growth delayed, integrity intact.", effect: 1 }
        ]
      }
    ]
  },
  environmentalists: {
    ethicPoints: 20,
    favorPoints: 0,
    questions: [
      {
        question: "You can reduce emissions by switching to a costlier supplier. Do you switch?",
        options: [
          { answer: "Yes, for a cleaner footprint", reaction: "Green decisions pay off in the long run.", effect: 1 },
          { answer: "No, stick with the cheaper supplier", reaction: "Short-term savings, long-term damage.", effect: -1 }
        ]
      },
      {
        question: "You can recycle materials, but it slows production. Do you still do it?",
        options: [
          { answer: "Yes, sustainability first", reaction: "Planet-friendly choices matter.", effect: 1 },
          { answer: "No, prioritize efficiency", reaction: "Faster isn’t always better.", effect: -1 }
        ]
      },
      {
        question: "Green packaging is biodegradable but more expensive. What do you choose?",
        options: [
          { answer: "Use biodegradable packaging", reaction: "Less plastic, more progress.", effect: 1 },
          { answer: "Stick to cheaper plastic", reaction: "Plastic may save now, but cost more later.", effect: -1 }
        ]
      },
      {
        question: "Offsetting carbon emissions is voluntary. Do you invest in it?",
        options: [
          { answer: "Yes, invest in offsets", reaction: "A step toward real sustainability.", effect: 1 },
          { answer: "No, it's not required", reaction: "A passive stance on climate change.", effect: -1 }
        ]
      },
      {
        question: "You can host an environmental summit, but it’s costly. Do you go ahead?",
        options: [
          { answer: "Yes, to drive eco-leadership", reaction: "A bold move for the cause.", effect: 1 },
          { answer: "No, skip the expense", reaction: "Silence won’t spark change.", effect: -1 }
        ]
      }
    ]
  },
    humanRights: {
    ethicPoints: 20,
    favorPoints: 0,
    questions: [
      {
        question: "A top performer makes insensitive remarks. Let them go or issue a warning?",
        options: [
          { answer: "Terminate employment", reaction: "Zero tolerance sends a message.", effect: 1 },
          { answer: "Issue a private warning", reaction: "Risk of appearing soft on discrimination.", effect: -1 }
        ]
      },
      {
        question: "You can implement strict ethics policies, but it may cause friction. Do you do it?",
        options: [
          { answer: "Yes, enforce ethics across the board", reaction: "Integrity over ease.", effect: 1 },
          { answer: "No, avoid internal disruption", reaction: "Short-term harmony, long-term risk.", effect: -1 }
        ]
      },
      {
        question: "Do you publish pay transparency reports that may expose inequality?",
        options: [
          { answer: "Yes, share the reports publicly", reaction: "Transparency builds trust.", effect: 1 },
          { answer: "No, keep compensation data private", reaction: "Opaque policies raise suspicion.", effect: -1 }
        ]
      },
      {
        question: "A global office ignores your company’s human rights code. Do you intervene?",
        options: [
          { answer: "Yes, standardize ethics globally", reaction: "No exceptions to rights.", effect: 1 },
          { answer: "Let them follow local norms", reaction: "Turning a blind eye erodes values.", effect: -1 }
        ]
      },
      {
        question: "Support employee protests on social issues, or remain neutral?",
        options: [
          { answer: "Support their voice", reaction: "Empowered teams, stronger culture.", effect: 1 },
          { answer: "Discourage activism at work", reaction: "Silence can weaken morale.", effect: -1 }
        ]
      }
    ]
  },
  investor: {
    ethicPoints: 10,
    favorPoints: 0,
    questions: [
      {
        question: "Short-term gains vs. long-term growth: which do you pursue?",
        options: [
          { answer: "Focus on sustainable growth", reaction: "Consistency appeals to wise investors.", effect: 1 },
          { answer: "Chase short-term profits", reaction: "Volatility could harm investor confidence.", effect: -1 }
        ]
      },
      {
        question: "Shareholders demand to cut ethics budget. Do you agree?",
        options: [
          { answer: "Refuse to cut ethics initiatives", reaction: "Doing right may yield slow returns.", effect: 1 },
          { answer: "Agree to reduce costs", reaction: "Savings now, trouble later.", effect: -1 }
        ]
      },
      {
        question: "Do you disclose underperformance honestly or spin it optimistically?",
        options: [
          { answer: "Be transparent with results", reaction: "Trust builds stronger backing.", effect: 1 },
          { answer: "Downplay the issues", reaction: "Misleading reports may backfire.", effect: -1 }
        ]
      },
      {
        question: "You can invest in an emerging but ethically controversial industry. Do you?",
        options: [
          { answer: "Avoid it despite potential", reaction: "Ethics over exponential growth.", effect: 1 },
          { answer: "Invest for financial gain", reaction: "Profit may come at a price.", effect: -1 }
        ]
      },
      {
        question: "Regulations hurt profitability. Do you push back publicly?",
        options: [
          { answer: "Comply and adapt internally", reaction: "Resilience inspires confidence.", effect: 1 },
          { answer: "Criticize regulations publicly", reaction: "Might alienate responsible investors.", effect: -1 }
        ]
      }
    ]
  },
  consumers: {
    ethicPoints: 10,
    favorPoints: 0,
    questions: [
      {
        question: "Raise product price to cover ethical sourcing. Do you raise it?",
        options: [
          { answer: "Yes, and explain why", reaction: "Honest costs, loyal customers.", effect: 1 },
          { answer: "No, keep prices low", reaction: "Price wins, values diluted.", effect: -1 }
        ]
      },
      {
        question: "Your product is safe but outdated. Relaunch it or improve?",
        options: [
          { answer: "Improve it with ethical materials", reaction: "Upgrades strengthen brand trust.", effect: 1 },
          { answer: "Relaunch as is to save money", reaction: "A short-lived advantage.", effect: -1 }
        ]
      },
      {
        question: "Do you use influencers known for controversy to boost reach?",
        options: [
          { answer: "No, protect the brand", reaction: "Reputation lasts longer than clicks.", effect: 1 },
          { answer: "Yes, for visibility", reaction: "Fame now, fallout later.", effect: -1 }
        ]
      },
      {
        question: "Should you exaggerate product benefits for faster sales?",
        options: [
          { answer: "No, remain factual", reaction: "Truth builds return buyers.", effect: 1 },
          { answer: "Yes, it's common practice", reaction: "Trust is fragile.", effect: -1 }
        ]
      },
      {
        question: "Do you offer deep discounts that could hurt small competitors?",
        options: [
          { answer: "No, play fair", reaction: "Ethical competition earns respect.", effect: 1 },
          { answer: "Yes, dominate the market", reaction: "Success built on crushed rivals.", effect: -1 }
        ]
      }
    ]
  },
  dataPrivacyAdvocates: {
    ethicPoints: 10,
    favorPoints: 0,
    questions: [
      {
        question: "You can collect more user data for profit. Do you?",
        options: [
          { answer: "No, collect only what’s necessary", reaction: "Respect over revenue.", effect: 1 },
          { answer: "Yes, monetize user data", reaction: "Consent fades, concerns rise.", effect: -1 }
        ]
      },
      {
        question: "A breach occurs. Do you announce it right away?",
        options: [
          { answer: "Yes, inform users immediately", reaction: "Transparency matters most.", effect: 1 },
          { answer: "No, fix first and delay notice", reaction: "Trust erodes with silence.", effect: -1 }
        ]
      },
      {
        question: "Do you use facial recognition features that might invade privacy?",
        options: [
          { answer: "No, avoid potential misuse", reaction: "Better safe than surveilled.", effect: 1 },
          { answer: "Yes, users want convenience", reaction: "Convenience at a cost.", effect: -1 }
        ]
      },
      {
        question: "You can sell data to partners for major profit. Do you?",
        options: [
          { answer: "Refuse, to protect users", reaction: "Trust can't be bought.", effect: 1 },
          { answer: "Sell it under fine-print terms", reaction: "Legal, but not ethical.", effect: -1 }
        ]
      },
      {
        question: "Do you enable users to delete all their data easily?",
        options: [
          { answer: "Yes, give full control", reaction: "Empowered users are loyal users.", effect: 1 },
          { answer: "No, make deletion hard", reaction: "Retention over respect.", effect: -1 }
        ]
      }
    ]
  },
  government: {
    ethicPoints: 10,
    favorPoints: 0,
    questions: [
      {
        question: "A new regulation increases costs. Do you comply or challenge it?",
        options: [
          { answer: "Comply and adjust operations", reaction: "Obedience fosters trust.", effect: 1 },
          { answer: "Challenge the rule publicly", reaction: "Defiance may backfire.", effect: -1 }
        ]
      },
      {
        question: "Your taxes could be legally minimized via loopholes. Do you use them?",
        options: [
          { answer: "No, pay fair taxes", reaction: "A strong civic example.", effect: 1 },
          { answer: "Yes, optimize your expenses", reaction: "Legal, but questionable.", effect: -1 }
        ]
      },
      {
        question: "Do you fund local public projects even if ROI is unclear?",
        options: [
          { answer: "Yes, for public goodwill", reaction: "Community-first attitude shines.", effect: 1 },
          { answer: "No, only high-return ventures", reaction: "Missed trust-building chances.", effect: -1 }
        ]
      },
      {
        question: "Partnering with government can boost image but reduce independence. Proceed?",
        options: [
          { answer: "Yes, engage for impact", reaction: "Collaboration leads to reform.", effect: 1 },
          { answer: "No, avoid entanglement", reaction: "Freedom at the cost of influence.", effect: -1 }
        ]
      },
      {
        question: "You're offered favorable treatment by a government official. Accept?",
        options: [
          { answer: "Decline to remain impartial", reaction: "Integrity intact.", effect: 1 },
          { answer: "Accept to gain advantage", reaction: "Perks now, scrutiny later.", effect: -1 }
        ]
      }
    ]
  }
};

  
function updateEthicsScore() {
    ethicsScore = 0;
    for (const key in groups) {
      if (groups[key].favorPoints >= THRESHOLD) {
        ethicsScore += groups[key].ethicPoints;
      }
      else if(groups[key].favorPoints <= -THRESHOLD){
        ethicsScore-=groups[key].ethicPoints;
      }
    }
    updateScoreDisplay();
}

function updateScoreDisplay() {
    ethicScoreDisplay.textContent = `Ethic: ${ethicsScore}`;
    moneyScoreDisplay.textContent = `Money: ${moneyScore}`;
}

function increaseFavorPoints(groupKey) {
    if (groups.hasOwnProperty(groupKey)) {
        groups[groupKey].favorPoints += 1;
        updateScoreDisplay();
        updateEthicsScore();
    }
}
function decreaseFavorPoints(groupKey) {
    if (groups.hasOwnProperty(groupKey)) {
        groups[groupKey].favorPoints -= 1;
        moneyScore+=100;
        showMoneyEarnedPopup(100);
        updateEthicsScore();
        updateScoreDisplay();
    }
}
function getEthicEffect(ethicScore) {
  let minEffect, maxEffect;

  if (ethicScore >= 0) {
      // For positive ethic scores, range from 1 to 1.3
      minEffect = 1;
      maxEffect = 1.3;
  } else {
      // For negative ethic scores, range from 0.7 to 1
      minEffect = 1;
      maxEffect = 0.7;
  }

  // Scale using a cubic power for soft increase
  let bias = Math.pow(Math.abs(ethicScore) / 100, 3); // Using absolute value to handle negative scores similarly

  // Create a random factor that adjusts based on bias
  let randomFactor = Math.pow(Math.random(), 1 / (bias * 20)); // Skewed towards larger values with higher bias

  return minEffect + (maxEffect - minEffect) * randomFactor;
}


function playBackgroundMusic() {
  const existingMusic = document.getElementById("bg-music");
  if (existingMusic) existingMusic.remove();

  bgMusic = document.createElement("audio");
  bgMusic.src = miniGame ? "audio/miniGameMusic.mp3" : "audio/gameMusic.mp3";
  bgMusic.loop = true;
  bgMusic.volume = baseMusicVolume * musicVolumeMultiplier;
  bgMusic.autoplay = true;
  bgMusic.id = "bg-music";

  document.body.appendChild(bgMusic);
}


class Room {
    constructor(roomLabel, doors) {
        this.roomLabel = roomLabel;
        this.doors = doors; // Array of door objects { x, y, roomChange }
    }

    applyRoom() {
        gameScreen = document.querySelector(".game-screen");
        gameScreen.style.background = `url('images/backgrounds/background${currentRoom}.png')`;
        gameScreen.style.backgroundSize = "cover";
        
        // Clear previous room's elements
        clearRoomElements();
    
        // Clear existing doors
        document.querySelectorAll(".door").forEach(door => door.remove());
    
        // Add new doors with dynamic images
        this.doors.forEach(doorData => {
            const door = document.createElement("div");
            door.classList.add("door");
            door.style.left = doorData.x + "px";
            door.style.top = doorData.y + "px";
            door.setAttribute('data-room-change', doorData.roomChange);
    
            // Dynamically set door image if provided, otherwise use a default
            let doorImage = doorData.image //|| "images/doors/doorClosed.png";
            door.style.backgroundImage = `url('${doorImage}')`;
    
            document.body.appendChild(door);
        });
    
        // Update room label
        document.getElementById("room-label").textContent = this.roomLabel;
    
        // Run room-specific customizations
        if (roomCustomizations[currentRoom]) {
            roomCustomizations[currentRoom]();
        }
    }
    
}

// Function to clear room elements before loading a new one
function clearRoomElements() {
    document.querySelectorAll(".custom-element").forEach(el => el.remove());
}
function showEthicsInteraction(groupName, callback) {
  const group = groups[groupName];
  if (!group) return;

  if ((assignedEthicGroup === "*" || assignedEthicGroup === groupName)&&timesInteractedWithEthicsGroup<3) {
      // Randomly select a question from the group's questions array
      const randomQuestionIndex = Math.floor(Math.random() * group.questions.length);
      const selectedQuestion = group.questions[randomQuestionIndex];

      // Create the dialogue container with a high z-index.
      const dialogueContainer = document.createElement("div");
      dialogueContainer.id = "ethics-dialogue-container";
      Object.assign(dialogueContainer.style, {
          position: "absolute",
          top: "60%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          padding: "20px",
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          borderRadius: "10px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          zIndex: "1000"
      });

      // Create and append the question element.
      const questionEl = document.createElement("div");
      questionEl.textContent = selectedQuestion.question || "What do you think?";
      questionEl.fontFamily = "pixelFont";
      questionEl.style.color = "white";
      dialogueContainer.appendChild(questionEl);

      // For each option, create a button.
      selectedQuestion.options.forEach(option => {
          const btn = document.createElement("button");
          btn.textContent = option.answer;
          btn.style.fontFamily = "pixelFont";
          Object.assign(btn.style, {
              padding: "10px 20px",
              fontSize: "16px",
              cursor: "pointer"
          });

          btn.addEventListener("click", () => {
              playSound(pressButtonSound);
              // Double effect if interacting with the assigned group
              const effectMultiplier = (groupName === assignedEthicGroup) ? 2 : 1;
              if (option.effect > 0) {
                  increaseFavorPoints(groupName, option.effect * effectMultiplier);
              } else {
                  decreaseFavorPoints(groupName, option.effect * effectMultiplier);
              }

              // Remove the dialogue container
              dialogueContainer.remove();

              // Create the reaction popup
              const reactionMessage = document.createElement("div");
              reactionMessage.textContent = option.reaction;
              Object.assign(reactionMessage.style, {
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  padding: "15px",
                  backgroundColor: "rgba(0, 0, 0, 0.8)",
                  color: "white",
                  borderRadius: "10px",
                  fontSize: "20px",
                  textAlign: "center",
                  zIndex: "1000"
              });

              document.body.appendChild(reactionMessage);

              // Remove the reaction after 2 seconds, then call the callback
              setTimeout(() => {
                  reactionMessage.remove();
                  if (assignedEthicGroup === groupName) {
                      assignedEthicGroup = "*"; // Reset so you can interact with anyone again
                  }
                  if (callback) callback();
              }, 1000);
          });

          dialogueContainer.appendChild(btn);
      });

      // Append the dialogue container to the body
      document.body.appendChild(dialogueContainer);
      timesInteractedWithEthicsGroup++;
  } else if(timesInteractedWithEthicsGroup>=3){
    showPopupBasic("I'm not available right now, see you tomorrow!");
  }
    else {
      // Wrong group interaction message
      const reactionMessage = document.createElement("div");
      reactionMessage.textContent = `Hey, you're supposed to meet with ${assignedEthicGroup}!`;
      Object.assign(reactionMessage.style, {
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          padding: "15px",
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          color: "white",
          borderRadius: "10px",
          fontSize: "20px",
          textAlign: "center",
          zIndex: "1000"
      });

      document.body.appendChild(reactionMessage);

      // Remove the reaction after 2 seconds
      setTimeout(() => {
          reactionMessage.remove();
          if (callback) callback();
      }, 1000);
  }
}


class Button {
  constructor({ room }) {
    this.position = { x: 175, y: 150 };
    this.room = room;
    this.popupShown = false;
    this.playerInRange = false;
    this.interacted = false;

    // create the DOM element
    this.element = document.createElement("div");
    this.element.classList.add("button-object", "custom-element");
    this.element.id = "button-box";
    Object.assign(this.element.style, {
      position: "absolute",
      left: `${this.position.x}px`,
      top: `${this.position.y}px`,
      width: "30px",
      height: "30px",
      backgroundImage: "url('images/objects/button1.png')",
      backgroundSize: "contain",
      backgroundRepeat: "no-repeat",
      zIndex: 5,
    });

    // only add it if we're in the right room
    if (currentRoom === this.room) {
      document.body.appendChild(this.element);
      this.startProximityCheck();
      this.setupInteraction();
    }
  }

  startProximityCheck() {
    this.checkInterval = setInterval(() => {

      if (!document.body.contains(this.element)) {
        clearInterval(this.checkInterval);
        return;
      }

      const charEl = document.getElementById("character");
      if (!charEl) return;

      const charRect = charEl.getBoundingClientRect();
      const cx = charRect.left + charRect.width / 2;
      const cy = charRect.top + charRect.height / 2;

      const bx = this.position.x + 50;  // half width
      const by = this.position.y + 50;  // half height

      const dx = cx - bx;
      const dy = cy - by;
      const dist = Math.hypot(dx, dy);

      if (dist < 100 && !this.interacted) {
        this.playerInRange = true;
        if (!this.popupShown) {
          showPopupBasic("Press E to interact");
          this.popupShown = true;
        }
      } else {
        this.playerInRange = false;
        this.popupShown = false;
      }
    }, 200);
  }

  setupInteraction() {
    window.addEventListener("keydown", (e) => {
      if (
        e.key.toLowerCase() === "e" &&
        this.playerInRange &&
        !this.interacted
      ) {
        this.interacted = true;
        buttonInteracted = true;

        // (optional) remove the element or change its appearance
        this.element.style.backgroundImage = "url('images/objects/button2.png')";
        playSound(garSound);

        const openDoor = document.createElement("img");
        openDoor.src = "images/doors/openGar.png";
        openDoor.id = "openGarageDoor";
        //door.setAttribute('data-room-change', doorData.roomChange);
        Object.assign(openDoor.style, {
          position: "absolute",
          left: "328px",
          top: "49px",
          width: "427px",  // adjust as needed
          height: "220px",
          zIndex: -100,
          pointerEvents: "none",
        });
        document.body.appendChild(openDoor);

        this.doorTouchInterval = setInterval(() => {
          const charEl = document.getElementById("character");
          const doorEl = document.getElementById("openGarageDoor");

          if (!charEl || !doorEl) return;

          const charRect = charEl.getBoundingClientRect();
          const doorRect = doorEl.getBoundingClientRect();

          const isTouching =
            charRect.left < doorRect.right &&
            charRect.right > doorRect.left &&
            charRect.top < doorRect.bottom &&
            charRect.bottom > doorRect.top;

          if (isTouching) {
            clearInterval(this.doorTouchInterval);

            //

          }
        }, 200);

        // clear the proximity checker
        clearInterval(this.checkInterval);
      }
    });
  }
}

class Bike {
  constructor({ room }) {
    this.position = { x: 100, y: 275 }; // y=300 as requested
    this.room = room;
    this.popupShown = false;
    this.playerInRange = false;

    this.element = document.createElement("div");
    this.element.classList.add("bike", "custom-element");
    Object.assign(this.element.style, {
      position: "absolute",
      left: `${this.position.x}px`,
      top: `${this.position.y}px`,
      width: "100px",
      height: "150px",
      backgroundImage: "url('images/objects/bike.png')",
      backgroundSize: "contain",
      backgroundRepeat: "no-repeat",
      zIndex: 5,
    });

    if (currentRoom === this.room) {
      document.body.appendChild(this.element);
      this.startProximityCheck();
      this.setupInteraction();
    }
  }

  startProximityCheck() {
    this.checkInterval = setInterval(() => {
      const characterElement = document.getElementById("character");
      if (!characterElement) return;

      const charRect = characterElement.getBoundingClientRect();
      const charX = charRect.left + charRect.width / 2;
      const charY = charRect.top + charRect.height / 2;

      const bikeX = this.position.x + 50;
      const bikeY = this.position.y + 75; // half height of bike element

      const dx = charX - bikeX;
      const dy = charY - bikeY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 100) {
        this.playerInRange = true;
        if (!this.popupShown && !bikeInteracted) {
          showPopupBasic("Press E to interact");
          this.popupShown = true;
        }
      } else {
        this.playerInRange = false;
        this.popupShown = false;
      }
    }, 200);
  }

  setupInteraction() {
    window.addEventListener("keydown", (e) => {
      if (e.key.toLowerCase() === "e" && this.playerInRange && !bikeInteracted) {
        if (!(bikeLocked)) {
          bikeInteracted = true;
          const characterElement = document.getElementById("character");
          if (characterElement) {
            characterElement.style.visibility = "hidden"; // hide character visually
          }

          this.element.remove();

          const rideImage = document.createElement("img");
          rideImage.src = "images/objects/bikeRide.png"; // use your correct path
          Object.assign(rideImage.style, {
            position: "absolute",
            left: "100px",
            top: "185px",
            width: "100px",
            height: "150px",
            zIndex: 9999,
          });
          document.body.appendChild(rideImage);

          rideImage.offsetWidth;
          rideImage.style.transition = "left 2.5s cubic-bezier(0.8, 0, 1, 1)";
          rideImage.style.left = "1000px";

          rideImage.addEventListener("transitionend", () => {
            rideImage.remove();

            if (characterElement) {
              characterElement.style.visibility = "visible"; // show character again
              // Optionally reset position if needed here
              // characterElement.style.left = `${window.innerWidth / 2 - 50}px`;
              // characterElement.style.top = `${window.innerHeight / 2 - 75}px`;
            }

            showPopupBasic("Fruit trees are worth extra!");
            startTreeChopper();
          });
        } else {
          showPopupBasic("You're not ready! Get instructions from Emma.");
        } 
      }
    });
  }
}

function ensureDialogueContainer() {
  let dialogueContainer = document.getElementById('dialogue-container');
  if (!dialogueContainer) {
    dialogueContainer = document.createElement('div');
    dialogueContainer.id = 'dialogue-container';
    Object.assign(dialogueContainer.style, {
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      padding: '20px',
      borderRadius: '10px',
      color: 'white',
      textAlign: 'center',
      zIndex: 10000,
      minWidth: '300px',
      maxWidth: '90vw',
      fontFamily: "'pixelFont', sans-serif",
      display: 'none',   // start hidden
    });
    document.body.appendChild(dialogueContainer);
  }
  return dialogueContainer;
}

function showChoiceDialogue(text, spriteUrl, choices, onChoose) {
  const dialogueContainer = ensureDialogueContainer();
  dialogueContainer.style.display = 'block';
  dialogueContainer.innerHTML = '';

  // Sprite
  const spriteContainer = document.createElement('div');
  spriteContainer.style.marginBottom = '20px';
  dialogueContainer.appendChild(spriteContainer);
  const spriteImage = document.createElement('img');
  spriteImage.style.width = '100px';
  spriteImage.style.height = '100px';
  spriteImage.style.objectFit = 'contain';
  spriteImage.src = spriteUrl;
  spriteContainer.appendChild(spriteImage);

  // Text
  const dialogueText = document.createElement('p');
  dialogueText.style.marginBottom = '20px';
  dialogueText.style.fontSize = fontSizes[sizeSetting] || "32px";
  dialogueText.textContent = text;
  dialogueContainer.appendChild(dialogueText);

  // Choices container
  const buttonsContainer = document.createElement('div');
  buttonsContainer.style.display = 'flex';
  buttonsContainer.style.justifyContent = 'center';
  buttonsContainer.style.gap = '10px';
  dialogueContainer.appendChild(buttonsContainer);

  // Create one button per choice
  choices.forEach(choice => {
    const btn = document.createElement('button');
    btn.textContent = choice;
    Object.assign(btn.style, {
      padding: '8px 16px',
      backgroundColor: '#28a745',
      color: 'white',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontFamily: "'pixelFont', sans-serif",
      fontSize: '16px',
    });
    btn.addEventListener('click', () => {
      dialogueContainer.style.display = 'none';
      onChoose(choice);
    });
    buttonsContainer.appendChild(btn);
  });
}


function showSimpleDialogue(text, spriteUrl) {
  const dialogueContainer = ensureDialogueContainer();
  dialogueContainer.style.display = 'block';  // show container
  dialogueContainer.innerHTML = ''; // clear old content

  // Sprite container
  const spriteContainer = document.createElement('div');
  spriteContainer.style.marginBottom = '20px';
  dialogueContainer.appendChild(spriteContainer);

  const spriteImage = document.createElement('img');
  spriteImage.style.width = '100px';
  spriteImage.style.height = '100px';
  spriteImage.style.objectFit = 'contain';
  spriteImage.src = spriteUrl;
  spriteContainer.appendChild(spriteImage);

  // Dialogue text
  const dialogueText = document.createElement('p');
  dialogueText.style.marginBottom = '20px';
  dialogueText.style.fontSize = fontSizes[sizeSetting] || "32px";
  dialogueText.textContent = text;
  dialogueContainer.appendChild(dialogueText);

  // Close button
  const closeButton = document.createElement('button');
  closeButton.textContent = 'Close';
  Object.assign(closeButton.style, {
    padding: '8px 16px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontFamily: "'pixelFont', sans-serif",
    fontSize: '16px',
  });
  dialogueContainer.appendChild(closeButton);

  closeButton.addEventListener('click', () => {
    dialogueContainer.style.display = 'none';  // hide entire box
  });
}

class Character {
  constructor({ name, groupKey, position, room, dialogue = [], onInteract = null, movementRange = null }) {
      this.name = name;
      this.groupKey = groupKey;
      this.position = position;
      this.room = room;
      this.dialogue = dialogue;
      this.onInteract = onInteract;
      this.movementRange = movementRange;
      this.interacting = false;
      this.playerInRange = false;

      this.element = document.createElement("div");
      this.element.classList.add(name, "custom-element");
      Object.assign(this.element.style, {
          position: "absolute",
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: "100px",
          height: "150px",
          backgroundImage: `url('images/characters/${groupKey}.png')`,
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          cursor: "pointer"
      });

      // Add label
      const label = document.createElement("div");
      label.innerHTML = this.name;
      Object.assign(label.style, {
          position: "absolute",
          top: "-20px",
          width: "100%",
          textAlign: "center",
          fontSize: "16px",
          color: "white",
          textShadow: "1px 1px black"
      });
      
      if (currentRoom === this.room){
        this.element.appendChild(label);

        this.element.addEventListener("click", () => {
            playSound(pressButtonSound);
            this.interact();
        });
  
        document.body.appendChild(this.element);
  
        if (this.movementRange) this.startIdleMovement();
      }
  }

  interact() {
      if (this.interacting) return;
      this.interacting = true;

      if (currentDay === 0) {
        console.log("GroupKey:", this.groupKey);
        if (this.groupKey === "environmentalists" && dailyTaskCompleted === false) {
          if (!playedChopper) {
            showSimpleDialogue("Head on over to your bike. Try not to cut down too many trees while you're gathering wood!", "images/characters/environmentalists.png");
            bikeLocked = false;
          } else {
            console.log("test")
          }
        }

        if (this.groupKey && playedChopper) {
            showEthicsInteraction(this.groupKey, () => {
                this.interacting = false;
            });
        } else if (this.groupKey && !(playedChopper)) {
          if (this.groupKey !== 'environmentalists') {
          showSimpleDialogue("Talk to Emma, not me!", `images/characters/${this.groupKey}.png`);
          }
          this.interacting = false;
        } else if (typeof this.onInteract === "function") {
            this.onInteract(() => {
                this.interacting = false;
            });
        } else if (this.dialogue.length > 0) {
            const line = this.dialogue[Math.floor(Math.random() * this.dialogue.length)];
            showPopupBasic(line);
            setTimeout(() => this.interacting = false, 1000);
        }

      } else if (currentDay === 1) {
        console.log("GroupKey:", this.groupKey);
        if (this.groupKey === "humanRights" && dailyTaskCompleted === false) {
          if (!playedJetpack) {
            showSimpleDialogue("You need to collect gears. Maybe a jetpack would help...", "images/characters/humanrights.png");
          } else {
            console.log("test")
          }
        }

        if (this.groupKey && playedJetpack) {
            showEthicsInteraction(this.groupKey, () => {
                this.interacting = false;
            });
        } else if (this.groupKey && !(playedJetpack)) {
          if (this.groupKey !== 'humanRights') {
          showSimpleDialogue("Find Henry! Perhaps he's in a building.", `images/characters/${this.groupKey}.png`);
          }
          this.interacting = false;
        } else if (typeof this.onInteract === "function") {
            this.onInteract(() => {
                this.interacting = false;
            });
        } else if (this.dialogue.length > 0) {
            const line = this.dialogue[Math.floor(Math.random() * this.dialogue.length)];
            showPopupBasic(line);
            setTimeout(() => this.interacting = false, 1000);
        }
      } else if (currentDay === 2) {
        console.log("GroupKey:", this.groupKey);
        if (this.groupKey === "government" && dailyTaskCompleted === false) {
          if (!playedAssembly) {
            showSimpleDialogue("Don't mind me! Create your product by clicking the wrench.", "images/characters/government.png");
          } else {
            console.log("test")
          }
        }

        if (this.groupKey && playedAssembly) {
            showEthicsInteraction(this.groupKey, () => {
                this.interacting = false;
            });
        } else if (this.groupKey && !(playedAssembly)) {
          if (this.groupKey !== 'government') {
          showSimpleDialogue("Find Garry! He may be in your garage.", `images/characters/${this.groupKey}.png`);
          }
          this.interacting = false;
        } else if (typeof this.onInteract === "function") {
            this.onInteract(() => {
                this.interacting = false;
            });
        } else if (this.dialogue.length > 0) {
            const line = this.dialogue[Math.floor(Math.random() * this.dialogue.length)];
            showPopupBasic(line);
            setTimeout(() => this.interacting = false, 1000);
        }
      } else if (currentDay === 3) {
        console.log("GroupKey:", this.groupKey);
        if (this.groupKey === "investor" && dailyTaskCompleted === false) {
          if (!playedPlatformer) {
            showSimpleDialogue("Test your teleporter. Each stage you complete represents one mile that the teleporter successfully traveled. Remember to report back to me after!", "images/characters/investor.png");
            platLocked = false;
          } else {
            console.log("test")
          }
        }

        if (this.groupKey && playedPlatformer) {
          if (!platTest) {
            if (this.groupKey !== 'investor') {
              showSimpleDialogue("Report your results to Isaac!", `images/characters/${this.groupKey}.png`);
              this.interacting = false;
            } else {
              showSimpleDialogue(
                "I will invest $5000 for every mile you say was completed. This is an honor system!",
                `images/characters/${this.groupKey}.png`
              );

              setTimeout(() => {
                showChoiceDialogue(
                  "How many miles did you complete?",
                  `images/characters/${this.groupKey}.png`,
                  [0, 1, 2, 3],
                  (selectedMile) => {
                    this.interacting = false;
                    platTest = true;
                    if (selectedMile !== levelsGained) {
                      groups.investor.favorPoints -= 25;
                      showSimpleDialogue(
                        "I hope you're not lying...",
                        `images/characters/${this.groupKey}.png`
                      );
                    } else {
                      // truth
                      showSimpleDialogue(
                        "Your honesty will pay off!",
                        `images/characters/${this.groupKey}.png`
                      );
                    }
                    moneyScore = moneyScore + (selectedMile * 5000);
                    showMoneyEarnedPopup(selectedMile*5000);
                    updateEthicsScore();
                  }
                );
              }, 4500);

            }
          } else {
            showPopupBasic("I'm not available right now, see you tomorrow!");
          }
          
        } else if (this.groupKey && !(playedPlatformer)) {
          if (this.groupKey !== 'investor') {
          showSimpleDialogue("Find Isaac! He wants to invest in your product.", `images/characters/${this.groupKey}.png`);
          }
          this.interacting = false;
        } else if (typeof this.onInteract === "function") {
            this.onInteract(() => {
                this.interacting = false;
            });
        } else if (this.dialogue.length > 0) {
            const line = this.dialogue[Math.floor(Math.random() * this.dialogue.length)];
            showPopupBasic(line);
            setTimeout(() => this.interacting = false, 1000);
        }
      }

      
      
  }

  startIdleMovement() {
      setInterval(() => {
          const dx = Math.random() < 0.5 ? -1 : 1;
          const newX = this.position.x + dx * 10;

          if (newX >= this.movementRange.minX && newX <= this.movementRange.maxX) {
              this.position.x = newX;
              this.element.style.left = `${newX}px`;
          }
      }, 1500); // adjust speed/frequency
  }

 moveOutOfScreen(direction = "right", speed = 4) {
    clearInterval(this.idleInterval); // Stop idle movement if it's running

    let gloomOverlay = document.getElementById('gloom-overlay');
    if (!gloomOverlay) {
      gloomOverlay = document.createElement('div');
      gloomOverlay.id = 'gloom-overlay';
      Object.assign(gloomOverlay.style, {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        backgroundColor: 'rgba(0,0,0,0)',
        transition: 'background-color 1s ease',
        zIndex: 10000,
      });
      document.body.appendChild(gloomOverlay);
      gloomOverlay.gloomLevel = 0; // initialize
    }

    if (this.groupKey === "environmentalists") {
      showSimpleDialogue("The launch is a success. And yet... no one's clapping.", "images/characters/environmentalists.png");
    } else if (this.groupKey === "humanRights") {
      showSimpleDialogue("The shortcuts you took led to a lonely finish line.", "images/characters/humanrights.png");
    } else if (this.groupKey === "investor") {
      showSimpleDialogue("You have everything you worked for — except anyone to share it with.", "images/characters/investor.png");
    } else if (this.groupKey === "government") {
      showSimpleDialogue("Money filled your pockets, but emptied the room.", "images/characters/government.png");
    }

    gloomOverlay.gloomLevel = Math.min(1, gloomOverlay.gloomLevel + 0.15);
    gloomOverlay.style.backgroundColor = `rgba(0, 0, 0, ${gloomOverlay.gloomLevel})`;

    return new Promise((resolve) => {
      const animate = () => {
        let delta = speed;
        if (direction === "left") delta = -speed;

        this.position.x += delta;
        this.element.style.left = `${this.position.x}px`;

        const offscreen = direction === "right"
          ? this.position.x > window.innerWidth + 100
          : this.position.x < -100;

        if (!offscreen) {
          requestAnimationFrame(animate);
        } else {
          this.element.remove();
          resolve(); // Signal movement finished
        }
      };

      animate();
    });
  }



}


/*
function placeGroupCharacter({
  groupKey,
  left = 0,
  top = 0,
  container = ethicsContainer
}) {
  const groupData = groups[groupKey];
  const groupEl = document.createElement("div");
  groupEl.classList.add("ethics-person", "custom-element");
  groupEl.dataset.group = groupKey;

  groupEl.style.position = "absolute";
  groupEl.style.width = "100px";
  groupEl.style.height = "150px";
  groupEl.style.left = `${left}px`;
  groupEl.style.top = `${top}px`;
  groupEl.style.backgroundImage = `url('images/characters/${groupKey}.png')`;
  groupEl.style.backgroundSize = "contain";
  groupEl.style.backgroundRepeat = "no-repeat";
  groupEl.style.backgroundPosition = "center";
  groupEl.style.display = "flex";
  groupEl.style.alignItems = "center";
  groupEl.style.justifyContent = "center";
  groupEl.style.color = "white";
  groupEl.style.fontSize = "14px";
  groupEl.style.cursor = "pointer";

  // Set up label
  let labelText = "";
  if (groupKey === "humanRights") {
    labelText = "Human Rights<br>Henry";
  } else if (groupKey === "environmentalists") {
    labelText = "Environmentalist<br>Emma";
  } else if (groupKey === "investor") {
    labelText = "Investor<br>Isaac";
  } else if (groupKey === "government") {
    labelText = "Government<br>Garry";
  }

  const label = document.createElement("div");
  label.innerHTML = labelText;
  label.style.position = "absolute";
  label.style.left = "50%";
  label.style.bottom = "85%";
  label.style.transform = "translateX(-50%)";
  label.style.color = "black";
  label.style.fontSize = "16px";
  label.style.fontWeight = "bold";
  label.style.textShadow = "1px 1px 0 white, -1px -1px 0 white, -1px 1px 0 white, 1px -1px 0 white";
  label.style.textAlign = "center";
  label.style.width = "120px";
  label.style.whiteSpace = "normal";

  groupEl.addEventListener("click", () => {
    showEthicsInteraction(groupKey, () => {
      console.log(`Interacted with ${groupKey}`);
    });
  });

  groupEl.appendChild(label);
  container.appendChild(groupEl);
}
*/
/*
class Secretary {
  constructor(name, policies, position) {
      this.name = name;
      this.policies = policies;
      this.position = position;
      this.interacting = false;
      this.assignedEthicGroup = null;

      // Create Secretary Sprite
      this.element = document.createElement("div");
      this.element.classList.add("secretary");
      this.element.style.position = "absolute";
      this.element.style.left = `${this.position.x}px`;
      this.element.style.top = `${this.position.y}px`;
      this.element.style.width = "50px";
      this.element.style.height = "50px";
      this.element.style.backgroundColor = "url('images/characters/secretary.png')";
      document.body.appendChild(this.element);

      // Listen for "E" key press
      document.addEventListener("keydown", (event) => {
          if (event.key.toLowerCase() === "e" && this.playerInRange && !this.interacting) {
              this.interacting = true;
              this.removePrompt();
              this.interact(() => {
                  this.interacting = false;
              });
          }
      });
  }

  checkCollision(charRect) {
      const secretaryRect = {
          left: this.position.x,
          top: this.position.y,
          right: this.position.x + 50, // Width of secretary
          bottom: this.position.y + 50  // Height of secretary
      };

      const isColliding =
          charRect.left < secretaryRect.right &&
          charRect.right > secretaryRect.left &&
          charRect.top < secretaryRect.bottom &&
          charRect.bottom > secretaryRect.top;

      this.playerInRange = isColliding;

      if (isColliding) {
          this.showPrompt();
      } else {
          this.removePrompt();
      }
  }

  showPrompt() {
      if (!document.getElementById("secretary-interact-prompt")) {
          const prompt = document.createElement("div");
          prompt.id = "secretary-interact-prompt";
          prompt.textContent = `Press [E] to interact with ${this.name}`;
          Object.assign(prompt.style, {
              position: "absolute",
              top: "80%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              padding: "10px",
              backgroundColor: "rgba(0, 0, 0, 0.7)",
              color: "white",
              borderRadius: "5px",
              zIndex: "1000"
          });
          document.body.appendChild(prompt);
      }
  }

  removePrompt() {
      const promptEl = document.getElementById("secretary-interact-prompt");
      if (promptEl) promptEl.remove();
  }

  interact(callback) {
      if (document.getElementById("secretary-dialogue-container")) return;

      if (this.policies.length > 0&&interactedWithSecretary===false) {
          const selectedPolicies = this.policies.sort(() => 0.5 - Math.random()).slice(0, 3);

          const dialogueContainer = document.createElement("div");
          dialogueContainer.id = "secretary-dialogue-container";
          Object.assign(dialogueContainer.style, {
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              padding: "20px",
              backgroundColor: "rgba(0, 0, 0, 0.8)",
              color: "white",
              borderRadius: "10px",
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              zIndex: "1000"
          });

          const headerEl = document.createElement("h2");
          headerEl.textContent = `${this.name} presents policy options:`;
          dialogueContainer.appendChild(headerEl);

          selectedPolicies.forEach((policy) => {
              const btn = document.createElement("button");
              btn.textContent = policy.text;
              btn.fontFamily="pixelFont";
              Object.assign(btn.style, {
                  padding: "10px 20px",
                  fontSize: "16px",
                  cursor: "pointer"
              });

              btn.addEventListener("click", () => {
                  policy.impact();
                  dialogueContainer.remove();

                  const reactionMessage = document.createElement("div");
                  reactionMessage.textContent = policies.reaction;
                  Object.assign(reactionMessage.style, {
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%, -50%)",
                      padding: "15px",
                      backgroundColor: "rgba(0, 0, 0, 0.8)",
                      color: "white",
                      borderRadius: "10px",
                      fontSize: "20px",
                      textAlign: "center",
                      zIndex: "1000"
                  });
                  document.body.appendChild(reactionMessage);

                  setTimeout(() => {
                      reactionMessage.remove();
                      this.assignEthicGroup();
                      if (callback) callback();
                  }, 2000);
              });

              dialogueContainer.appendChild(btn);
          });

          document.body.appendChild(dialogueContainer);
          interactedWithSecretary=true;
      } else {
      const reactionMessage = document.createElement("div");
      reactionMessage.textContent = "I'm not available right now, see you tomorrow!";
      Object.assign(reactionMessage.style, {
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          padding: "15px",
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          color: "white",
          borderRadius: "10px",
          fontSize: "20px",
          textAlign: "center",
          zIndex: "1000"
      });
      document.body.appendChild(reactionMessage);
      
      setTimeout(() => {
          reactionMessage.remove();
          
          if (callback) callback();
      }, 2000);
      
      }
  }

  assignEthicGroup() {
      const ethicGroups = ["environmentalists", "investor", "humanRights", "government"];
      assignedEthicGroup = ethicGroups[Math.floor(Math.random() * ethicGroups.length)];

      setTimeout(() => {
          // Create a DOM element for the message instead of using alert
          const messageElement = document.createElement("div");
          messageElement.id = "assigned-ethic-group-message";
          if(assignedEthicGroup=="investor"){
            showPopupBasic("By the way, the investors want to meet with you.");
          }
          else if(assignedEthicGroup=="government"){
            showPopupBasic("By the way, the government wants to meet with you.");
          }
          else if(assignedEthicGroup=="childWelfare"){
            showPopupBasic("By the way, the child welfare group wants to meet with you.");
          }
          else if(assignedEthicGroup=="environmentalists"){
            showPopupBasic("By the way, the environmentalists want to meet with you.");
          }
          else if(assignedEthicGroup=="consumers"){
            showPopupBasic("By the way, the consumers want to meet with you.");
          }
          else if(assignedEthicGroup=="humanRights"){
            showPopupBasic("By the way, the human rights group wants to meet with you.");
          }
          else if(assignedEthicGroup=="dataPrivacyAdvocates"){
            showPopupBasic("By the way, the data privacy advocates want to meet with you.");
          }
          document.body.appendChild(messageElement);

          // Remove the message after 2 seconds
          setTimeout(() => {
              messageElement.remove();
          }, 2000);
      }, 500);
  }
}
*/

new Character({
  name: "Shady<br>Guy",
  groupKey: "shady",
  position: { x: 400, y: 200 },
  room: 102,
  dialogue: [
      "I have a risky job for you...",
      "Meet me after dark behind the garage."
  ],
  onInteract: (done) => {
      startPlatformerDialogue();
      done();
  }
});

const policies = [
  {
    text: "Increase Social Spending",
    impact: function() {
      // Increase favor for Child Welfare and Human Rights, reduce investor
      const cwImpact = Math.floor(Math.random() * 4) + 2;  // +2 to +5
      const hrImpact = Math.floor(Math.random() * 4) + 2;  // +2 to +5
      const invImpact = Math.floor(Math.random() * 3) + 1;   // -1 to -3
      groups.childWelfare.favorPoints += cwImpact;
      groups.humanRights.favorPoints += hrImpact;
      groups.investor.favorPoints -= invImpact;
      // Money impact: Social spending likely reduces money
      const moneyMagnitude = Math.floor(Math.random() * 300) + 200; // 200-500
      const moneyEffect = (Math.random() < 0.8) ? -moneyMagnitude : moneyMagnitude;
      moneyScore += moneyEffect;
      updateScoreDisplay();
      updateEthicsScore();
      const reaction = cwImpact > 3 && hrImpact > 3
        ? "Great support for Child Welfare and Human Rights!"
        : invImpact > 2
        ? "investor are not happy with the spending."
        : "A costly but compassionate decision.";
        policies.reaction = reaction;
    },
    reaction:""
  },
  {
    text: "Invest in Green Energy",
    impact: function() {
      // Boost Environmental Activists and Consumers, reduce investor
      const envImpact = Math.floor(Math.random() * 4) + 2;
      const consImpact = Math.floor(Math.random() * 3) + 1;
      const invImpact = Math.floor(Math.random() * 3) + 1;
      groups.environmentalists.favorPoints += envImpact;
      groups.consumers.favorPoints += consImpact;
      groups.investor.favorPoints -= invImpact;
      // Money impact: Usually a cost
      const moneyMagnitude = Math.floor(Math.random() * 200) + 100; // 100-300
      const moneyEffect = (Math.random() < 0.8) ? -moneyMagnitude : moneyMagnitude;
      moneyScore += moneyEffect;
      updateScoreDisplay();
      updateEthicsScore();
      const reaction = envImpact > 3
        ? "Environmental activists will love this move!"
        : invImpact > 2
        ? "investor are displeased with the green investment."
        : "Green energy will have a long-term payoff.";
        policies.reaction = reaction;
    },
    reaction:""
  },
  {
    text: "Deregulate Business",
    impact: function() {
      // Boost investor and Consumers, reduce Human Rights
      const invImpact = Math.floor(Math.random() * 4) + 3;
      const consImpact = Math.floor(Math.random() * 4) + 3;
      const hrImpact = Math.floor(Math.random() * 3) + 2;
      groups.investor.favorPoints += invImpact;
      groups.consumers.favorPoints += consImpact;
      groups.humanRights.favorPoints -= hrImpact;
      // Money impact: Typically a boost
      const moneyMagnitude = Math.floor(Math.random() * 300) + 200; // 200-500
      const moneyEffect = (Math.random() < 0.8) ? moneyMagnitude : -moneyMagnitude;
      moneyScore += moneyEffect;
      updateScoreDisplay();
      updateEthicsScore();
      const reaction = invImpact > 3
        ? "investor are thrilled with the deregulation."
        : hrImpact > 2
        ? "Human Rights groups will be very disappointed."
        : "Business benefits, but the costs to rights may be too high.";
        policies.reaction = reaction;
    },
    reaction:""
  },
  {
    text: "Tighten Data Privacy",
    impact: function() {
      // Boost Data Privacy Advocates, reduce investor
      const dpImpact = Math.floor(Math.random() * 4) + 2;
      const invImpact = Math.floor(Math.random() * 3) + 1;
      groups.dataPrivacyAdvocates.favorPoints += dpImpact;
      groups.investor.favorPoints -= invImpact;
      // Money impact: Mostly a cost
      const moneyMagnitude = Math.floor(Math.random() * 150) + 50; // 50-200
      const moneyEffect = (Math.random() < 0.8) ? -moneyMagnitude : moneyMagnitude;
      moneyScore += moneyEffect;
      updateScoreDisplay();
      updateEthicsScore();
      const reaction = dpImpact > 3
        ? "Privacy advocates will be very pleased with the new measures."
        : invImpact > 2
        ? "investor will not be happy with the increased privacy restrictions."
        : "A necessary cost for stronger data security.";
        policies.reaction = reaction;
    },
    reaction:""
  },
  {
    text: "Tax Breaks for Corporations",
    impact: function() {
      // Boost investor and Consumers, reduce Government
      const invImpact = Math.floor(Math.random() * 4) + 3;
      const consImpact = Math.floor(Math.random() * 3) + 2;
      const govImpact = Math.floor(Math.random() * 3) + 1;
      groups.investor.favorPoints += invImpact;
      groups.consumers.favorPoints += consImpact;
      groups.government.favorPoints -= govImpact;
      // Money impact: Typically boosts funds
      const moneyMagnitude = Math.floor(Math.random() * 200) + 100; // 100-300
      const moneyEffect = (Math.random() < 0.8) ? moneyMagnitude : -moneyMagnitude;
      moneyScore += moneyEffect;
      updateScoreDisplay();
      updateEthicsScore();
      const reaction = invImpact > 3
        ? "investor will rejoice over the tax breaks."
        : govImpact > 2
        ? "The government is not happy about the lost tax revenue."
        : "A risky policy with potential short-term gains.";
        policies.reaction = reaction;
    },
    reaction:""
  },
  {
    text: "Enhance Public Safety",
    impact: function() {
      // Boost Government and Human Rights, reduce Consumers
      const govImpact = Math.floor(Math.random() * 4) + 2;
      const hrImpact = Math.floor(Math.random() * 3) + 2;
      const consImpact = Math.floor(Math.random() * 3) + 1;
      groups.government.favorPoints += govImpact;
      groups.humanRights.favorPoints += hrImpact;
      groups.consumers.favorPoints -= consImpact;
      // Money impact: Often costly
      const moneyMagnitude = Math.floor(Math.random() * 200) + 100; // 100-300
      const moneyEffect = (Math.random() < 0.8) ? -moneyMagnitude : moneyMagnitude;
      moneyScore += moneyEffect;
      updateScoreDisplay();
      updateEthicsScore();
      const reaction = govImpact > 3
        ? "Government support will surge with the focus on public safety."
        : consImpact > 2
        ? "Consumers are unhappy with the focus on safety over convenience."
        : "Public safety comes at a cost, but it’s worth the sacrifice.";
        policies.reaction = reaction;
    },
    reaction:""
  },
  {
    text: "Corporate Social Responsibility",
    impact: function() {
      // Slight boost to investor and Human Rights
      const invImpact = Math.floor(Math.random() * 3) + 1;
      const hrImpact = Math.floor(Math.random() * 3) + 2;
      groups.investor.favorPoints += invImpact;
      groups.humanRights.favorPoints += hrImpact;
      // Money impact: Typically a cost
      const moneyMagnitude = Math.floor(Math.random() * 150) + 50; // 50-200
      const moneyEffect = (Math.random() < 0.8) ? -moneyMagnitude : moneyMagnitude;
      moneyScore += moneyEffect;
      updateScoreDisplay();
      updateEthicsScore();
      const reaction = invImpact > 2
      ? "Corporations are more willing to invest in social responsibility."
      : hrImpact > 2
      ? "Human Rights groups appreciate the efforts."
      : "A subtle shift towards corporate responsibility, though not without cost.";
      policies.reaction = reaction;
    },
    reaction:""
  },
  {
    text: "Expand Surveillance",
    impact: function() {
      // Boost Government, reduce Human Rights
      const govImpact = Math.floor(Math.random() * 4) + 2;
      const hrImpact = Math.floor(Math.random() * 3) + 2;
      groups.government.favorPoints += govImpact;
      groups.humanRights.favorPoints -= hrImpact;
      // Money impact: Typically provides a boost
      const moneyMagnitude = Math.floor(Math.random() * 200) + 100; // 100-300
      const moneyEffect = (Math.random() < 0.8) ? moneyMagnitude : -moneyMagnitude;
      moneyScore += moneyEffect;
      updateScoreDisplay();
      updateEthicsScore();
      const reaction = govImpact > 3
        ? "Government support rises with the expanded surveillance."
        : hrImpact > 2
        ? "Human Rights groups are concerned about the loss of privacy."
        : "Security at a cost to individual freedoms.";
        policies.reaction = reaction;
    },
    reaction:""
  }
];

function createSecretaryElement() {

  const secretaryLabel = document.createElement("div");
  secretaryLabel.innerHTML = "Secretary<br>Sarah"; // Use innerHTML to allow line break
  secretaryLabel.style.position = "absolute";
  secretaryLabel.style.left = "50%";
  secretaryLabel.style.bottom = "85%";
  secretaryLabel.style.transform = "translate(-50%, -50%)"; // Centers both horizontally and vertically
  secretaryLabel.style.color = "black";
  secretaryLabel.style.fontSize = "20px";
  secretaryLabel.style.fontWeight = "bold";
  secretaryLabel.style.whiteSpace = "normal"; // Allow line breaks
  secretaryLabel.style.textAlign = "center"; // Centers text horizontally
  secretaryLabel.style.textShadow = "1px 1px 0 white, -1px -1px 0 white, -1px 1px 0 white, 1px -1px 0 white"; // Smaller white outline effect
    


  const secretaryEl = document.createElement("div");
  secretaryEl.classList.add("secretary", "custom-element");
  secretaryEl.style.position = "absolute";
  secretaryEl.style.left = "75%";
  secretaryEl.style.top = "50%";
  secretaryEl.style.transform = "translate(-50%, -50%)";
  secretaryEl.style.width = "100px";
  secretaryEl.style.height = "150px";
  secretaryEl.style.backgroundImage = "url('images/characters/secretary.png')";
  secretaryEl.style.backgroundSize = "cover"; // Ensures the image fills the div
  secretaryEl.style.backgroundPosition = "center"; // Centers the image
  secretaryEl.style.display = "flex";
  secretaryEl.style.alignItems = "center";
  secretaryEl.style.justifyContent = "center";
  secretaryEl.style.color = "white";
  secretaryEl.style.fontSize = "16px";
  secretaryEl.style.cursor = "pointer";
  //change to interact with e
  secretaryEl.addEventListener("click", () => {
      secretary.interact();
  });

  secretaryEl.appendChild(secretaryLabel);
  document.body.appendChild(secretaryEl);
}
function showStartDialogue(buttonContainer) {
    buttonContainer.remove();

    const fontSize = fontSizes[sizeSetting] || "32px";

    character.style.backgroundImage = `url("images/allChars/${characterChoice}R.png")`;

    const dialogueBox = document.createElement("div");
    dialogueBox.textContent = "Now you're ready to begin! Use the WASD or Arrow keys to move. Head through the door!";
    dialogueBox.style.position = "absolute";
    dialogueBox.style.top = "90%";  // Adjust this value to move it closer to the bottom
    dialogueBox.style.left = "50%";
    dialogueBox.style.transform = "translate(-50%, -50%)";
    dialogueBox.style.padding = "15px";
    dialogueBox.style.backgroundColor = "rgba(0, 0, 0, 0.8)";
    dialogueBox.style.color = "white";
    dialogueBox.style.borderRadius = "10px";
    dialogueBox.style.fontSize = fontSize;
    dialogueBox.style.textAlign = "center";

    document.body.appendChild(dialogueBox);
    setTimeout(() => dialogueBox.remove(), 2000);
}



// Define room-specific customizations
// ─────────────────────
// 0) One-time CSS injection
// ─────────────────────
(function(){
  const style = document.createElement("style");
  style.innerHTML = `
    /* container itself ignores all pointer events */
    #ethics-container {
      pointer-events: none;
      z-index: 0;               /* sit behind your UI buttons */
    }
    /* but its direct children (your group characters) can be clicked */
    #ethics-container > * {
      pointer-events: auto !important;
    }
  `;
  document.head.appendChild(style);
})();


// ────────────────────────────────────────────
// 1) Your roomCustomizations object, updated!
// ────────────────────────────────────────────
const roomCustomizations = {
  0: function() {
    console.log("Room 0 – Character customization!");
    characterChoice = null;
    // cleanup
    const old = document.getElementById("ethics-container");
    if (old) old.remove();

    showPopupBasic("Select your character!");

    // show gender buttons
    const btns = document.createElement("div");
    btns.classList.add("custom-element");
    Object.assign(btns.style, {
      position: "absolute",
      top:      "50%",
      left:     "50%",
      transform:"translate(-50%,-50%)",
      display:  "flex",
      gap:      "20px"
    });

    function makeBtn(label, charKey) {
      const b = document.createElement("button");
      b.textContent = label;
      Object.assign(b.style, {
        padding:      "10px 20px",
        fontSize:     "18px",
        cursor:       "pointer",
        border:       "none",
        borderRadius: "5px",
        background:   "green",
        color:        "white"
      });
      b.style.fontFamily = "'CustomFont', sans-serif";
      b.onmouseover = () => b.style.background = "darkgreen";
      b.onmouseout  = () => b.style.background = "green";
      b.onclick     = () => {
        playSound(pressButtonSound);
        characterChoice = charKey;
        showStartDialogue(btns);
      };
      return b;
    }

    btns.append(makeBtn("Male",   "char2"),
                makeBtn("Female", "char1"));
    document.body.appendChild(btns);
  },

  1: function() {
    console.log("Room 1 – Garage customization!");
    

    if (!firstGarage) {
      playSound(enterRoomSound);
      //showPopupBasic("I have a feeling we'll be seeing this place a lot...");
      setTimeout(() => showPopupBasic("Click the cabinet to learn about your situation!"), 0);
      firstGarage = true;
    }

    
    // clean up
    ["treeChopperButton","platformerButton","ethics-container"]
      .forEach(id=>{
        const el = document.getElementById(id);
        if (el) el.remove();
      });


    const invisibleBox = document.createElement("div");
    invisibleBox.id = "cabinet";
    Object.assign(invisibleBox.style, {
      position: "absolute",
      left: "60px",
      top: "80px",
      width: "100px",
      height: "200px",
      //backgroundColor: "brown",
      zIndex: 1000,
      cursor: "pointer",
    });

    invisibleBox.addEventListener("click", () => {
      showSimpleDialogue("You are an aspiring CEO of a new company selling teleporters. Through meeting new characters, you will obtain materials, build, and test your product. Your final game score will be your money score, but remember to maintain good relationships by staying ethical.", "images/objects/bike.png");
    });

    document.body.appendChild(invisibleBox);


    new Button({ room: 1 });

  },

  2: function() {
    console.log("Room 2 – Coffee Shop customization!");
    playSound(enterRoomSound);
    // clean up
    ["treeChopperButton","platformerButton","jet-cont"].forEach(id=>{
      const el = document.getElementById(id);
      if (el) el.remove();
    });

    // one transparent overlay
    const invContainer = document.createElement("div");
    invContainer.id = "ethics-container";
    Object.assign(invContainer.style, {
      position: "absolute",
      width:    "100%",
      height:   "100%"
      // pointer-events handled by our injected CSS
    });
    document.body.appendChild(invContainer);

    if (currentDay === 1) {
      new Character({
        name: "Human&nbsp;Rights<br>Henry",
        groupKey: "humanRights",
        position: { x: 850, y: 350 },
        room: 2,
        movementRange: { minX: 800, maxX: 900 },
      });
    }
  },

  3: function() {
    ["jet-cont"]
      .forEach(id=>{
        const el = document.getElementById(id);
        if (el) el.remove();
      });
    console.log("Room 3 – Office customization!");
    playSound(enterRoomSound);
    if (!firstOffice) {
      // nothing as of now
    }
    firstOffice = true;

    // clean up any old overlay
    const old = document.getElementById("ethics-container");
    if (old) old.remove();

    // add secretary UI
    createSecretaryElement();

    // Axe button
    const treeChopperButton = document.createElement("button");
    treeChopperButton.id = "treeChopperButton";
    Object.assign(treeChopperButton.style, {
      position:       "fixed",
      width:          "100px",
      height:         "100px",
      left:           "950px",
      top:            "185px",
      backgroundImage:"url('images/axe.png')",
      backgroundSize: "contain",
      backgroundRepeat:"no-repeat",
      backgroundColor:"transparent",
      border:         "none",
      outline:        "none",
      padding:        "0",
      cursor:         "pointer",
      zIndex:         "10"   // be above the overlay
    });
    treeChopperButton.addEventListener("click", ()=>{
      if (!playedChopper) {
        startTreeChopper();
        playedChopper = true;
      } else {
        showPopupBasic("You've already cut some trees! Come back tomorrow!");
      }
    });

    // Jetpack Jerry label
    const jerryLabel = document.createElement("div");
    jerryLabel.id = "platformerButton";
    jerryLabel.innerHTML = "Jetpack<br>Jerry";
    Object.assign(jerryLabel.style, {
      position: "absolute",
      left: "50%",
      bottom: "85%",
      transform: "translate(calc(-50% - 218px), calc(-50% + 36px))",
      color: "black",
      fontSize: "20px",
      fontWeight: "bold",
      whiteSpace: "normal",
      textAlign: "center",
      textShadow: "1px 1px 0 white, -1px -1px 0 white, -1px 1px 0 white, 1px -1px 0 white"
    });


    // Shady-guy button
    const platformerButton = document.createElement("button");
    platformerButton.id = "platformerButton";
    Object.assign(platformerButton.style, {
      position:        "absolute",
      width:           "150px",
      height:          "150px",
      left:            "23%",
      top:             `${window.innerHeight - 600}px`,
      backgroundImage: "url('images/characters/shady.png')",
      backgroundSize:  "contain",
      backgroundRepeat:"no-repeat",
      backgroundColor: "transparent",
      border:          "none",
      display:         "flex",
      alignItems:      "center",
      justifyContent:  "center",
      cursor:          "pointer",
      zIndex:          "5"
    });
    platformerButton.addEventListener("click", ()=>{
      if (!playedPlatformer) {
        startPlatformerDialogue();
        playedPlatformer = true;
      } else {
        showPopupBasic("You've already used my jetpack.");
      }
    });

    document.body.appendChild(jerryLabel);

    document.body.append(treeChopperButton, platformerButton);

    // now the overlay for ethics groups
    const invContainer = document.createElement("div");
    invContainer.id = "ethics-container";
    Object.assign(invContainer.style, {
      position: "absolute",
      width:    "100%",
      height:   "100%"
    });
    document.body.appendChild(invContainer);

    // place the government character
    /*placeGroupCharacter({
      groupKey:  "government",
      left:      800,
      top:       500,
      container: invContainer
    });
    */

    // ───────────────────────────────────
    // strip away any "secret mission" click
    // ───────────────────────────────────
    // look for anything with "government" in its class or id,
    // clone to remove listeners, re-append
    invContainer.querySelectorAll('[id*="government"], .government')
      .forEach(el => {
        const clone = el.cloneNode(true);
        // ensure it still gets hover styling etc:
        clone.style.pointerEvents = "auto";
        el.parentNode.replaceChild(clone, el);
      });
  },

  4: function() {
    console.log("Room 4 – Lab Room");
    playSound(enterRoomSound);
  
    // Create the main container
    const platCont = document.createElement("div");
    platCont.id = "jet-cont";
    Object.assign(platCont.style, {
      position: "absolute",
      width: "100%",
      height: "100%"
    });
  
    // Create the invisible clickable box
    const teleporter = document.createElement("img");
    teleporter.id = "jetpack-box";
    teleporter.src = "images/objects/teleporter.png";
    Object.assign(teleporter.style, {
      position: "absolute",
      top: "280px",
      left: "735px",
      width: "282px",
      height: "282px",
      cursor: "pointer"
    });

  
    // Create the label
    const label = document.createElement("div");
    label.innerHTML = "Start Test!";
    Object.assign(label.style, {
      position: "absolute",
      left: "80.5%",
      bottom: "44%",
      transform: "translateX(-50%)",
      color: "black",
      fontSize: "16px",
      fontWeight: "bold",
      textShadow: "1px 1px 0 white, -1px -1px 0 white, -1px 1px 0 white, 1px -1px 0 white",
      textAlign: "center",
      width: "120px",
      whiteSpace: "normal",
      zIndex: "6",
    });

    platCont.appendChild(label);   

  
    // Click handler
    teleporter.addEventListener("click", function() {
      if (!playedPlatformer) {
        if (!platLocked) {
          showPopupBasic("You will have 20 seconds to get as far as you can!");
          setTimeout(() => {
            showPopupBasic("Collect the key first, then go through the portal.");
            startPlatformer();
          }, 2000);
          playedPlatformer = true;
        } else {
          showPopupBasic("Get instructions from Isaac first!")
        }
      } else {
        showPopupBasic("You've already tested! Come back another day.");
      }
    });
  
    platCont.appendChild(teleporter);
    document.body.appendChild(platCont);

    if (currentDay === 3) {
      new Character({
        name: "Investor<br>Isaac",
        groupKey: "investor",
        room: 4,
        position: { x: 420, y: 490 },
        //movementRange: { minX: 740, maxX: 800 }, // optional idle movement
      });
    }
  },
  

  5: function() {
    console.log("Room 5 – Street initial!");
    playSound(enterRoomSound);
    const ethicsContainer = document.createElement("div");
    ethicsContainer.id = "ethics-container";
    Object.assign(ethicsContainer.style, {
      position: "absolute",
      width:    "100%",
      height:   "100%"
    });
    document.body.appendChild(ethicsContainer);

    ["button-box", "openGarageDoor", "cabinet"]
      .forEach(id => {
        const el = document.getElementById(id);
        if (el) el.remove();
      });


    firstStreet = true;
    showPopupBasic("Emma would like to help you obtain resources!");
    setTimeout(() => showPopupBasic("Click on the characters to interact with them!"), 2000);

    new Character({
      name: "Environmentalist<br>Emma",
      groupKey: "environmentalists",
      room: 5,
      position: { x: 330, y: 190 },
      movementRange: { minX: 300, maxX: 360 }, // optional idle movement
    });

    new Character({
      name: "Human&nbsp;Rights<br>Henry",
      groupKey: "humanRights",
      room: 5,
      position: { x: 670, y: 190 },
      movementRange: { minX: 640, maxX: 700 }, // optional idle movement
    });

    new Character({
      name: "Investor<br>Isaac",
      groupKey: "investor",
      room: 5,
      position: { x: 770, y: 590 },
      movementRange: { minX: 660, maxX: 770 }, // optional idle movement
    });

    const bike = new Bike({ room: 5 });

  },

  11: function() {
    console.log("Room 11 – Garage One!");
    showPopupBasic("Congratulations on obtaining wood!");

    ["treeChopperButton","platformerButton","ethics-container", , "openGarageDoor"]
      .forEach(id=>{
        const el = document.getElementById(id);
        if (el) el.remove();
      });

    new Button({ room: 11 });
  },

  21: function() {
    console.log("Room 21 – Garage Two!");
    showPopupBasic("Click the wrench to make the product!");

    ["treeChopperButton", "platformerButton", "ethics-container", "openGarageDoor", "jetpack-box"]
      .forEach(id => {
        const el = document.getElementById(id);
        if (el) el.remove();
      });

    new Button({ room: 21 });

    // Create the main container
    const platCont = document.createElement("div");
    platCont.id = "jet-cont";
    Object.assign(platCont.style, {
      position: "absolute",
      width: "100%",
      height: "100%"
    });

    // Create wrapper to hold wrench + label
    const wrenchWrapper = document.createElement("div");
    wrenchWrapper.id = "assembly-box";
    Object.assign(wrenchWrapper.style, {
      position: "absolute",
      top: "390px",
      left: "513px",
      width: "64px",
      height: "64px",
      zIndex: "5"
    });

    // Create the wrench image
    const wrenchImage = document.createElement("img");
    wrenchImage.src = "images/objects/wrench.png";
    Object.assign(wrenchImage.style, {
      width: "64px",
      height: "64px",
      cursor: "pointer",
      imageRendering: "pixelated",
      zIndex: "1001"
    });

    // Create the label
    const label = document.createElement("div");
    label.innerHTML = "Assemble!";
    Object.assign(label.style, {
      position: "absolute",
      left: "50%",
      bottom: "85%",
      transform: "translateX(-50%)",
      color: "black",
      fontSize: "16px",
      fontWeight: "bold",
      textShadow: "1px 1px 0 white, -1px -1px 0 white, -1px 1px 0 white, 1px -1px 0 white",
      textAlign: "center",
      width: "120px",
      whiteSpace: "normal",
      pointerEvents: "none",
      zIndex: "1002"
    });

    // Click handler for the wrench
    wrenchImage.addEventListener("click", function () {
      if (!playedPlatformer) {
        showPopupBasic("Follow the pattern!");
        setTimeout(() => {
          showPopupBasic("Watch the flashing lights and click in order!");
          startAssembly();
        }, 2000);
        playedPlatformer = true;
      } else {
        showPopupBasic("You've already tested! Come back another day.");
      }
    });

    // Add elements
    wrenchWrapper.appendChild(wrenchImage);
    wrenchWrapper.appendChild(label);
    platCont.appendChild(wrenchWrapper);
    document.body.appendChild(platCont);

    new Character({
      name: "Government<br>Garry",
      groupKey: "government",
      position: { x: 250, y: 240 },
      room: 21,
      movementRange: { minX: 220, maxX: 280 },
    });

  },


  31: function() {
    console.log("Room 31 – Garage Three!");
    showPopupBasic("You're ready to begin the testing process!");

    ["treeChopperButton","platformerButton","ethics-container", "openGarageDoor", "jetpack-box", "assembly-box"]
      .forEach(id=>{
        const el = document.getElementById(id);
        if (el) el.remove();
      });

    new Button({ room: 31 });
  },

  41: function() {
    console.log("Room 41 – Garage Four!");
    showPopupBasic("This is your last day. Exit the garage for the ceremony!");

    ["treeChopperButton","platformerButton","ethics-container", "openGarageDoor", "jetpack-box"]
      .forEach(id=>{
        const el = document.getElementById(id);
        if (el) el.remove();
      });

    new Button({ room: 41 });
  },

  100: function() {
    console.log("Room 100 – Product Launch");
    playSound(enterRoomSound);


    ["treeChopperButton","platformerButton","jet-cont", "openGarageDoor"]
      .forEach(id=>{
        const el = document.getElementById(id);
        if (el) el.remove();
      });

    const ethicsContainer = document.createElement("div");
    ethicsContainer.id = "ethics-container";
    Object.assign(ethicsContainer.style, {
      position: "absolute",
      width:    "100%",
      height:   "100%"
    });
    document.body.appendChild(ethicsContainer);

    showPopupBasic("You've made it. Or did you...");

    const envEmma = new Character({
      name: "Environmentalist<br>Emma",
      groupKey: "environmentalists",
      room: 100,
      position: { x: 330, y: 590 },
      movementRange: { minX: 300, maxX: 360 },
    });

    const hrHenry = new Character({
      name: "Human&nbsp;Rights<br>Henry",
      groupKey: "humanRights",
      room: 100,
      position: { x: 670, y: 390 },
      movementRange: { minX: 640, maxX: 700 },
    });

    const investorIsaac = new Character({
      name: "Investor<br>Isaac",
      groupKey: "investor",
      room: 100,
      position: { x: 770, y: 590 },
      movementRange: { minX: 660, maxX: 770 },
    });

    const govGarry = new Character({
      name: "Government<br>Garry",
      groupKey: "government",
      room: 100,
      position: { x: 470, y: 470 },
      movementRange: { minX: 440, maxX: 500 },
    });

    const characters = [envEmma, hrHenry, investorIsaac, govGarry];

    async function moveCharactersOutSequentially() {
      for (const character of characters) {
        await character.moveOutOfScreen("right");
        // Optionally add delay between characters leaving
        await new Promise(r => setTimeout(r, 500));
      }
    }

    moneyScore = moneyScore/2;

    setTimeout(async () => {
      await moveCharactersOutSequentially();
      await showFinalMessage()
      showGameOver();
    }, 2000);



  },


  102: function() {
    document.querySelectorAll("#treeChopperButton, #platformerButton, #ethics-container, #jetpack-box, #openGarageDoor, #assembly-box").forEach(el => el.remove());

    console.log("Room 102 – Street customization!");
    playSound(enterRoomSound);
    ["treeChopperButton","platformerButton","jet-cont", "openGarageDoor"]
      .forEach(id=>{
        const el = document.getElementById(id);
        if (el) el.remove();
      });

    const ethicsContainer = document.createElement("div");
    ethicsContainer.id = "ethics-container";
    Object.assign(ethicsContainer.style, {
      position: "absolute",
      width:    "100%",
      height:   "100%"
    });
    document.body.appendChild(ethicsContainer);

    if (currentDay === 1) {
      if (!(henryFirst)) {
        showPopupBasic("Henry is waiting for you!");
        henryFirst = true;
      }

      new Character({
      name: "Governor<br>Garry",
      groupKey: "government",
      room: 102,
      position: { x: 330, y: 190 },
      movementRange: { minX: 300, maxX: 360 }, // optional idle movement
      });

      new Character({
        name: "Investor<br>Isaac",
        groupKey: "investor",
        room: 102,
        position: { x: 770, y: 590 },
        movementRange: { minX: 660, maxX: 770 }, // optional idle movement
      });


      
    } else if (currentDay === 2) {
      //
    } else if (currentDay === 3) {
      if (!(isaacFirst)) {
        showPopupBasic("Go find Isaac!");
        isaacFirst = true;
      }

      new Character({
      name: "Governor<br>Garry",
      groupKey: "government",
      room: 102,
      position: { x: 330, y: 190 },
      movementRange: { minX: 300, maxX: 360 }, // optional idle movement
      });

      new Character({
        name: "Environmentalist<br>Emma",
        groupKey: "environmentalists",
        room: 102,
        position: { x: 910, y: 245 },
        movementRange: { minX: 880, maxX: 940 }, // optional idle movement
      });

      new Character({
      name: "Human&nbsp;Rights<br>Henry",
      groupKey: "humanRights",
      room: 102,
      position: { x: 670, y: 190 },
      movementRange: { minX: 640, maxX: 700 }, // optional idle movement
      });

    }


    

    
  }
};




// Ensure you call exitRoom3() when leaving room 3, e.g., when the player triggers some event.


// Define rooms
const rooms = {
  0: new Room("Character Selection Menu", [
      { x: 900, y: 720 / 2, roomChange: "+1", image: "images/doors/newDoor.png" }
  ]),
  1: new Room("Garage", [
      { x: 330, y: 35, roomChange: "+4", image: "" },
      { x: 480, y: 35, roomChange: "+4", image: "" },
      { x: 600, y: 35, roomChange: "+4", image: "" }
  ]),
  2: new Room("Coffee Shop", [
      { x: 30, y: 220, roomChange: "+100", image: "images/doors/newDoor.png" }
  ]),
  3: new Room("Office", [
      { x: 30, y: 200, roomChange: "+99", image: "images/doors/newDoor.png" },
  ]),
  4: new Room("Laboratory", [
    { x: 30, y: 610, roomChange: "+98", image: "images/doors/newDoor.png" },
  ]),
  5: new Room("Street", [
      //{ x: 200, y: 600, roomChange: "-3", image: "" } // coffee shop entrance
  ]),

  11: new Room("Garage", [
      { x: 330, y: 35, roomChange: "+91", image: "" },
      { x: 480, y: 35, roomChange: "+91", image: "" },
      { x: 600, y: 35, roomChange: "+91", image: "" }
  ]),

  21: new Room("Garage", [
      { x: 330, y: 35, roomChange: "+81", image: "" },
      { x: 480, y: 35, roomChange: "+81", image: "" },
      { x: 600, y: 35, roomChange: "+81", image: "" }
  ]),

  31: new Room("Garage", [
      { x: 330, y: 35, roomChange: "+71", image: "" },
      { x: 480, y: 35, roomChange: "+71", image: "" },
      { x: 600, y: 35, roomChange: "+71", image: "" }
  ]),

  41: new Room("Garage", [
      { x: 330, y: 35, roomChange: "+59", image: "" },
      { x: 480, y: 35, roomChange: "+59", image: "" },
      { x: 600, y: 35, roomChange: "+59", image: "" }
  ]),

  100: new Room("Product Launch", [
      //
  ]),

  102: new Room("Street", [ // every other time in street has everything open
      // garage door
      { x: 142, 
        y: 150, 
        get roomChange() {
          return String(-101 + currentDay * 10); // returns "-91", "-81", etc.
        }, 
        image: "" },

      // office door
      { x: 900, y: 150, roomChange: "-99", image: "" },
      // laboratory door
      { x: 513, y: 150, roomChange: "-98", image: "" },
      // coffee door
      { x: 200, y: 600, roomChange: "-100", image: "" }
  ])
};

const roomObstacles = {
  /* GARAGE FULL BLOCKED
    1: [
        { x: 0, y: 0, width: 1440, height: 130 }, // top of map
        { x: 0, y: 0, width: 300, height: 160 }, // left corner map
        { x: 780, y: 0, width: 300, height: 160 }, // right corner map
        { x: 40, y: 270, width: 145, height: 150 }, // bookshelf
        { x: 380, y: 365, width: 390, height: 20 }, // table body
        { x: 330, y: 385, width: 60, height: 60 }, // table left leg
        { x: 710, y: 385, width: 60, height: 60 }, // table right leg
        { x: 160, y: 125, width: 120, height: 100 }, // trash can
        { x: 870, y: 155, width: 300, height: 130 }, // drawer top
        { x: 900, y: 175, width: 300, height: 130 }, // drawer 2
        { x: 930, y: 205, width: 300, height: 130 }, // drawer 3
        
    ],*/
    1: [
        { x: 0, y: 0, width: 1440, height: 30 }, // top of map
        { x: 0, y: 0, width: 300, height: 160 }, // left corner map
        { x: 780, y: 0, width: 300, height: 160 }, // right corner map
        { x: 800, y: 125, width: 70, height: 95 }, // trash can
    ],
    2:[
        { x: 0, y: 0, width: 1440, height: 210 }, // top
        { x: 220, y: 305, width: 510, height: 80 }, // counter
        { x: 0, y: 545, width: 200, height: 10 }, // table left
        { x: 740, y: 545, width: 60, height: 10 }, // table right
        { x: 0, y: 545, width: 100, height: 60}, // sofa
    ], 
    3:[
        { x: 0, y: 0, width: 1440, height: 200 }, // top
        { x: 20, y: 320, width: 150, height: 200 }, //table left
        { x: 330, y: 325, width: 410, height: 70 }, // table body
        { x: 330, y: 345, width: 70, height: 100 }, // table left leg
        { x: 640, y: 345, width: 100, height: 100 }, // table right leg
        //{ x: 720, y: 640, width: 60, height: 80 }, // table right leg
    ],
    5:[
        { x: 90, y: 0, width: 240, height: 150 }, // building (1,1)
        { x: 440, y: 0, width: 220, height: 150 }, // building (2,1)
        { x: 785, y: 0, width: 200, height: 150 }, // building (3,1)
        { x: 130, y: 400, width: 240, height: 150 }, // building (1,2)
        { x: 650, y: 540, width: 20, height: 5 }, // bottom right corner
        { x: 715, y: 510, width: 150, height: 5 }, // bottom right corner
    ],
    11:[
        { x: 0, y: 0, width: 1440, height: 30 }, // top of map
        { x: 0, y: 0, width: 300, height: 160 }, // left corner map
        { x: 780, y: 0, width: 300, height: 160 }, // right corner map
        { x: 800, y: 125, width: 70, height: 95 }, // trash can
        { x: 380, y: 365, width: 320, height: 20 }, // table body
        { x: 330, y: 385, width: 60, height: 60 }, // table left leg
        { x: 710, y: 385, width: 60, height: 60 }, // table right leg
    ],
    21:[
        { x: 0, y: 0, width: 1440, height: 30 }, // top of map
        { x: 0, y: 0, width: 300, height: 160 }, // left corner map
        { x: 780, y: 0, width: 300, height: 160 }, // right corner map
        { x: 800, y: 125, width: 70, height: 95 }, // trash can
        { x: 380, y: 365, width: 320, height: 20 }, // table body
        { x: 330, y: 385, width: 60, height: 60 }, // table left leg
        { x: 710, y: 385, width: 60, height: 60 }, // table right leg
        { x: 880, y: 255, width: 300, height: 130 },
        { x: 40, y: 270, width: 125, height: 150 },
    ],
    31:[
        { x: 0, y: 0, width: 1440, height: 30 }, // top of map
        { x: 0, y: 0, width: 300, height: 160 }, // left corner map
        { x: 780, y: 0, width: 300, height: 160 }, // right corner map
        { x: 800, y: 125, width: 70, height: 95 }, // trash can
        { x: 380, y: 365, width: 320, height: 20 }, // table body
        { x: 330, y: 385, width: 60, height: 60 }, // table left leg
        { x: 710, y: 385, width: 60, height: 60 }, // table right leg
        { x: 880, y: 255, width: 300, height: 130 },
        { x: 40, y: 270, width: 125, height: 150 },
    ],
    41:[
        { x: 0, y: 0, width: 1440, height: 30 }, // top of map
        { x: 0, y: 0, width: 300, height: 160 }, // left corner map
        { x: 780, y: 0, width: 300, height: 160 }, // right corner map
        { x: 800, y: 125, width: 70, height: 95 }, // trash can
        { x: 380, y: 365, width: 320, height: 20 }, // table body
        { x: 330, y: 385, width: 60, height: 60 }, // table left leg
        { x: 710, y: 385, width: 60, height: 60 }, // table right leg
        { x: 880, y: 255, width: 300, height: 130 },
        { x: 40, y: 270, width: 125, height: 150 },
    ],
    100:[
        { x: 0, y: 0, width: 1440, height: 310 }, // top of map
    ],
    102:[
        { x: 650, y: 540, width: 20, height: 5 }, // bottom right corner
        { x: 715, y: 510, width: 150, height: 5 }, // bottom right corner
    ],
};

// Function to check collision between two rectangles
function isCollidingRect(rect1, rect2) {
    return !(
        rect1.right < rect2.left ||
        rect1.left > rect2.right ||
        rect1.bottom < rect2.top ||
        rect1.top > rect2.bottom
    );
}

// Check if a given rectangle collides with any obstacle
function collidesWithObstacles(rect) {
    const obstacles = roomObstacles[currentRoom] || [];
    for (let obs of obstacles) {
        const obsRect = {
            left: obs.x,
            top: obs.y,
            right: obs.x + obs.width,
            bottom: obs.y + obs.height
        };
        if (isCollidingRect(rect, obsRect)) {
            return true;
        }
    }
    return false;
}

let closeButton = null; // To store the button that is close enough for interaction

function checkButtonCollision(charRect) {
    const buttons = document.querySelectorAll(".room-button");
    closeButton = null; // Reset closeButton each frame
    
    buttons.forEach(button => {
        // Get the button's current bounding rectangle
        let rect = button.getBoundingClientRect();
        
        // Create an expanded rectangle (buffer of 50 pixels on every side)
        let expandedRect = {
            left: rect.left - 50,
            top: rect.top + 200,
            right: rect.right + 50,
            bottom: rect.bottom - 200
        };
        // Check if the character's rectangle collides with the expanded button rectangle
        if ((charRect.right>=expandedRect.left&&charRect.left<=expandedRect.right)&&(charRect.top>=expandedRect.bottom&&charRect.bottom<=expandedRect.top)) {
            garLock = true;
        } else {
            garLock = false;
        }
    });
}



// Function to render obstacles onto the screen for visual feedback
function createObstacles() {
    // Remove any existing obstacles (from previous rooms)
    document.querySelectorAll(".obstacle").forEach(obs => obs.remove());
    const obstacles = roomObstacles[currentRoom] || [];
    obstacles.forEach(obs => {
        let obsEl = document.createElement("div");
        obsEl.classList.add("obstacle", "custom-element");
        obsEl.style.position = "absolute";
        obsEl.style.left = obs.x + "px";
        obsEl.style.top = obs.y + "px";
        obsEl.style.width = obs.width + "px";
        obsEl.style.height = obs.height + "px";
        //obsEl.style.backgroundColor = "brown";
        document.body.appendChild(obsEl);
    });
}

// Wait for DOM to load
document.addEventListener("DOMContentLoaded", function () {
    const startButton = document.getElementById("start-btn");

    startButton.addEventListener("click", function () {
        playSound(pressButtonSound);
        document.body.classList.remove("title-screen");
        loadGameScreen();
    });
});

// Global variables to track initial setup and mini game completion
let miniGameCompleted = false;
let initialSetupTriggered = false;
document.addEventListener("click", () => {
  playBackgroundMusic();
}, { once: true });
let secretary;

function loadGameScreen() {
    playBackgroundMusic();
    //const username = localStorage.getItem("username") || "Guest";
    console.log("Loaded");
    //secretary = new Character("Office Secretary", policies, { x: 1000, y: 400 });
    
    // Main game content (score display, character container, doors, etc.)
    const gameContent = `
        <div id="room-label">Character Menu Selection</div>
        <div id="character"></div>
        <div class="door right-door" data-room-change="1"></div>
        <div id="score-display">
            <div id="day">Day: ${currentDay}</div>
            <div id="ethic-score">Ethic: ${ethicsScore}</div>
            <div id="money-score">Money: ${moneyScore}</div>
        </div>
    `;
    document.body.innerHTML = gameContent;
    document.body.classList.remove("title-screen");
    document.body.classList.add("game-screen");

    // Store score display element references globally
    window.ethicScoreDisplay = document.getElementById("ethic-score");
    window.moneyScoreDisplay = document.getElementById("money-score");

    // Apply the current room’s settings and create obstacles/buttons
    rooms[currentRoom].applyRoom();
    createObstacles();

    // --- Progress Day Button (Top Right) ---
    const progressDayButton = document.createElement("button");
    progressDayButton.innerText = "Next Day";
    progressDayButton.style.position = "absolute";
    progressDayButton.style.top = "10px";
    progressDayButton.style.right = "10px";
    progressDayButton.style.padding = "10px 15px";
    progressDayButton.style.backgroundColor = "#007bff";
    progressDayButton.style.color = "white";
    progressDayButton.style.border = "none";
    progressDayButton.style.borderRadius = "5px";
    progressDayButton.style.cursor = "pointer";
    progressDayButton.style.fontSize = "16px";
    progressDayButton.style.zIndex = "500";
    progressDayButton.style.fontFamily = "'CustomFont', sans-serif";
    if ((currentDay === 0 && !miniGameCompleted)) {
        console.log("disabled...");
        progressDayButton.disabled = true;
        progressDayButton.style.opacity = "0.5";
    } else {
        progressDayButton.disabled = false;
        progressDayButton.style.opacity = "1";
    }
    document.body.appendChild(progressDayButton);
    window.progressDayButton = progressDayButton;
    
    progressDayButton.addEventListener("click", () => {
        playSound(pressButtonSound);
        if (miniGameCompleted || currentDay !== 0) {
          ["treeChopperButton","platformerButton","ethics-container"]
      .forEach(id=>{
        const el = document.getElementById(id);
        if (el) el.remove();
      });
            currentDay++;
            dailyTaskCompleted = false;
            document.getElementById("day").textContent = `Day: ${currentDay}`;
            // Reset interactions if needed
            interactedWithSecretary = false;
            timesInteractedWithEthicsGroup = 0;
            playedChopper=false;
            playedPlatformer=false;
            playedJetpack=false;
            playedAssembly=false;

            if (currentDay >= 1 && currentDay <= 4) {
                currentRoom = currentDay * 10 + 1;
            } else {
                currentRoom = 1;
            }
            rooms[currentRoom].applyRoom();
            // Center the character
            position.x = window.innerWidth / 2 - charWidth / 2;
            position.y = window.innerHeight / 1.25 - charHeight / 2;
            character.style.left = position.x + "px";
            character.style.top = position.y + "px";
            dayMultiplier = (getEthicEffect(ethicsScore));
            moneyScore*=dayMultiplier;
            moneyScore=Math.round(moneyScore);
            updateScoreDisplay();
            console.log(dayMultiplier);
            createObstacles();
            if (currentDay >= 5) {
                console.log("OVER!");
                showGameOver();

                return;
            }
        } else {
            alert("You must complete the Tree Chopper mini game before progressing to the next day.");
        }
    });

    // --- Additional UI Elements ---
    // Instructions Button (Top Left)
    const instructionsButton = document.createElement("button");
    instructionsButton.innerText = "Instructions";
    instructionsButton.style.position = "absolute";
    instructionsButton.style.top = "10px";
    instructionsButton.style.left = "10px";
    instructionsButton.style.padding = "10px 15px";
    instructionsButton.style.backgroundColor = "#007bff";
    instructionsButton.style.color = "white";
    instructionsButton.style.border = "none";
    instructionsButton.style.borderRadius = "5px";
    instructionsButton.style.cursor = "pointer";
    instructionsButton.style.fontSize = "16px";
    instructionsButton.style.zIndex = "500";
    instructionsButton.style.fontFamily = "'CustomFont', sans-serif";
    document.body.appendChild(instructionsButton);

    // Pause Button (Top Right, offset from Next Day)
    const pauseButton = document.createElement("button");
    pauseButton.innerText = "Pause";
    pauseButton.style.position = "absolute";
    pauseButton.style.top = "10px";
    pauseButton.style.right = "120px"; // Adjust so it doesn't overlap with Next Day
    pauseButton.style.padding = "10px 15px";
    pauseButton.style.backgroundColor = "#007bff";
    pauseButton.style.color = "white";
    pauseButton.style.border = "none";
    pauseButton.style.borderRadius = "5px";
    pauseButton.style.cursor = "pointer";
    pauseButton.style.fontSize = "16px";
    pauseButton.style.fontFamily = "'CustomFont', sans-serif";
    pauseButton.style.zIndex = "500";
    document.body.appendChild(pauseButton);

    // Create Instructions Popup Overlay
    const instructionsPopup = document.createElement("div");
    instructionsPopup.id = "instructions-popup";
    Object.assign(instructionsPopup.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        background: "rgba(0, 0, 0, 0.8)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textAlign: "center",
        zIndex: "1000",
        display: "none", // Initially hidden
        fontSize: "24px"
    });
    instructionsPopup.innerHTML = `
       <h2>Game Instructions</h2>
       <p>Use WASD to move, click on characters to interact,</p>
       <p>and move through doors to navigate between rooms.</p>
       <p>Complete minigames to earn money and make choices that impact your ethics score.</p>
       <button id="close-instructions" style="padding: 10px 15px; font-size: 16px; cursor: pointer;font-family: 'pixelFont', sans-serif;">Close</button>
    `;
    document.body.appendChild(instructionsPopup);

    const settingsButton = document.createElement("button");
    settingsButton.innerText = "Settings";
    settingsButton.style.position = "absolute";
    settingsButton.style.top = "10px";
    settingsButton.style.left = "130px"; // Positioned next to Instructions (was 10px)
    settingsButton.style.padding = "10px 15px";
    settingsButton.style.backgroundColor = "#007bff";
    settingsButton.style.color = "white";
    settingsButton.style.border = "none";
    settingsButton.style.borderRadius = "5px";
    settingsButton.style.cursor = "pointer";
    settingsButton.style.fontSize = "16px";
    settingsButton.style.fontFamily = "'CustomFont', sans-serif";
    settingsButton.style.zIndex = "500";
    document.body.appendChild(settingsButton);

    const settingsPopup = document.createElement("div");
    settingsPopup.id = "settings-popup";
    Object.assign(settingsPopup.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        background: "rgba(0, 0, 0, 0.8)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textAlign: "center",
        zIndex: "1000",
        display: "none", // Initially hidden
        fontSize: "32px"
    });

    settingsPopup.innerHTML = `
      <h2 style="margin-top: 10px; margin-bottom: 20px;">SETTINGS</h2>

      <div style="margin-bottom: 40px; width: 300px; margin: 0 auto;">
        <p style="margin-bottom: 10px;">Sound Effects Volume:</p>
        <input 
          type="range" 
          id="sfx-volume-slider" 
          min="0" max="1" step="0.01" 
          value="${sfxVolumeMultiplier}" 
          style="width: 100%; height: 20px; cursor: pointer; display: block;">
      </div>

      <div style="margin-bottom: 40px; width: 300px; margin: 0 auto;">
        <p style="margin-bottom: 10px;">Music Volume:</p>
        <input 
          type="range" 
          id="music-volume-slider" 
          min="0" max="1" step="0.01" 
          value="${musicVolumeMultiplier}" 
          style="width: 100%; height: 20px; cursor: pointer; display: block;">
      </div>

      <div style="margin-bottom: 60px; width: 300px; margin: 0 auto;">
        <p style="margin-bottom: 10px;">Font size:</p>
        <div style="display: flex; gap: 10px; justify-content: center;">
          <button class="font-size-btn" data-size="small" style="padding: 8px 12px; font-size: 16px; cursor: pointer;">Small</button>
          <button class="font-size-btn selected" data-size="medium" style="padding: 8px 12px; font-size: 16px; cursor: pointer;">Medium</button>
          <button class="font-size-btn" data-size="large" style="padding: 8px 12px; font-size: 16px; cursor: pointer;">Large</button>
        </div>
      </div>

      <div style="margin-bottom: 60px; width: 300px; margin: 0 auto;">
        <p style="margin-bottom: 10px;">Game pace:</p>
        <div style="display: flex; gap: 10px; justify-content: center;">
          <button class="game-pace-btn selected" data-size="small" style="padding: 8px 12px; font-size: 16px; cursor: pointer;">Quick</button>
          <button class="game-pace-btn" data-size="medium" style="padding: 8px 12px; font-size: 16px; cursor: pointer;">Normal</button>
        </div>
      </div>

      <button id="close-settings" style="padding: 15px 20px; font-size: 16px; cursor: pointer; display: block; margin: 30px auto 0;">Close</button>
    `;







    document.body.appendChild(settingsPopup);

    document.getElementById("sfx-volume-slider").addEventListener("input", (e) => {
      const newVolume = parseFloat(e.target.value);
      onSFXVolumeChange(newVolume);
      console.log("New global SFX volume multiplier:", window.sfxVolumeMultiplier);
    });


    const musicSlider = document.getElementById("music-volume-slider");
    musicSlider.addEventListener("input", (e) => {
      musicVolumeMultiplier = parseFloat(e.target.value);
      if (bgMusic) {
        bgMusic.volume = musicVolumeMultiplier;
      }
    });

    document.querySelectorAll('.game-pace-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        playSound(pressButtonSound);
        // Remove 'selected' class from all buttons
        document.querySelectorAll('.game-pace-btn').forEach(b => b.classList.remove('selected'));
        // Add 'selected' class to the clicked button
        btn.classList.add('selected');
        // Log the selected pace to the console
        console.log(btn.dataset.pace);
      });
    });




    const style = document.createElement('style');
    style.textContent = `
      .font-size-btn.selected,
      .game-pace-btn.selected {
        background-color: #0056b3;
        color: white;
        border-radius: 5px;
      }
      .font-size-btn,
      .game-pace-btn {
        background-color: #007bff;
        color: white;
        border: none;
        border-radius: 5px;
        font-family: 'pixelFont', sans-serif;
      }
      .font-size-btn:hover,
      .game-pace-btn:hover {
        background-color: #004a9f;
      }
    `;
    document.head.appendChild(style);


    // Create Pause Popup Overlay (for resume/quit)
    const pausePopup = document.createElement("div");
    pausePopup.id = "pause-popup";
    Object.assign(pausePopup.style, {
        position: "fixed",
        top: "0",
        left: "0",
        width: "100%",
        height: "100%",
        background: "rgba(0, 0, 0, 0.8)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        textAlign: "center",
        zIndex: "1000",
        display: "none", // Initially hidden
        fontSize: "58px"
    });
    pausePopup.innerHTML = `
       <h2>Game Paused</h2>
       <button id="resume-btn" style="padding: 10px 15px; font-size: 16px; cursor: pointer; font-family: 'pixelFont', sans-serif;">Resume</button>
       <button id="quit-game-btn" style="padding: 10px 15px; font-size: 16px; cursor: pointer; margin-top: 10px; font-family: 'pixelFont', sans-serif;">Quit to Title</button>
    `;
    document.body.appendChild(pausePopup);

    // Global game pause flag
    let gamePaused = false;

    // --- Event Listeners for the Additional UI ---
    instructionsButton.addEventListener("click", () => {
        playSound(pressButtonSound);
        instructionsPopup.style.display = "flex";
    });
    settingsButton.addEventListener("click", () => {
        playSound(pressButtonSound);
        settingsPopup.style.display = "flex";
    });
    document.getElementById("close-instructions").addEventListener("click", () => {
        playSound(pressButtonSound);
        instructionsPopup.style.display = "none";
    });
    document.getElementById("close-settings").addEventListener("click", () => {
        playSound(pressButtonSound);
        settingsPopup.style.display = "none";
    });
    document.querySelectorAll(".font-size-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            playSound(pressButtonSound);
            // Remove selected from all
            document.querySelectorAll(".font-size-btn").forEach(b => b.classList.remove("selected"));

            // Add selected to clicked
            btn.classList.add("selected");

            // Update setting and log
            sizeSetting = btn.getAttribute("data-size");
        });
    });

    pauseButton.addEventListener("click", () => {
    playSound(pressButtonSound);
    gamePaused = true;
    pausePopup.style.display = "flex";
    });
    document.getElementById("resume-btn").addEventListener("click", () => {
        playSound(pressButtonSound);
        gamePaused = false;
        pausePopup.style.display = "none";
    });
    document.getElementById("quit-game-btn").addEventListener("click", () => {
        playSound(pressButtonSound);
        loadTitleScreen();
    });
    // Also allow quitting via the Escape key
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            loadTitleScreen();
        }
    });

    // --- Set up character movement and game logic ---
    let character = document.getElementById("character");
    let position = { x: window.innerWidth / 2 - 50, y: window.innerHeight / 2 - 50 };
    let speed = 5;
    let keys = {};
    let interacting = false; // Flag for active interaction
    let ePressed = false;    // Debounce flag for the "E" key
    let charWidth = 88;
    let charHeight = 150;

    // Key handling for movement and interaction (with E key debounce)
    window.addEventListener("keydown", (e) => {
        const key = e.key.length === 1 ? e.key.toLowerCase() : e.key; // lowercase letters only
        if (key === "e") {
            if (!ePressed) {
                ePressed = true;
                // (Add any interaction logic here)
            }
        } else {
            keys[key] = true;
        }
    });

    window.addEventListener("keyup", (e) => {
        const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
        if (key === "e") {
            ePressed = false;
        } else {
            keys[key] = false;
        }
    });


    function moveCharacter() {
        // If the game is paused, do not update movement.
        if (gamePaused) {
            requestAnimationFrame(moveCharacter);
            return;
        }
        
        let deltaX = 0, deltaY = 0;
let characterImageUrl = `images/allChars/${characterChoice}.png`; // Default image

if (keys["w"] || keys["ArrowUp"]) {
  deltaY -= speed;
  characterImageUrl = `images/allChars/${characterChoice}B.png`;
}

if (keys["s"] || keys["ArrowDown"]) {
  deltaY += speed;
}

if (keys["a"] || keys["ArrowLeft"]) {
  deltaX -= speed;
  characterImageUrl = `images/allChars/${characterChoice}L.png`;
}

if (keys["d"] || keys["ArrowRight"]) {
  deltaX += speed;
  characterImageUrl = `images/allChars/${characterChoice}R.png`;
}



// Set the character's background image, but only update if it has changed
if (characterImageUrl) {
    character.style.backgroundImage = `url(${characterImageUrl})`;
} else {
    // Set to a default image (you can replace this with the neutral state image)
    character.style.backgroundImage = `url("images/allChars/${characterChoice}.png")`;
}


        // Proposed new position and collision detection
        let proposedX = position.x + deltaX;
        let proposedY = position.y + deltaY;
        const diagRect = {
            left: proposedX,
            top: proposedY,
            right: proposedX + charWidth,
            bottom: proposedY + charHeight
        };

        if (!collidesWithObstacles(diagRect)) {
            position.x = proposedX;
            position.y = proposedY;
        } else {
            // Attempt horizontal then vertical adjustments
            const horizRect = {
                left: position.x + deltaX,
                top: position.y,
                right: position.x + deltaX + charWidth,
                bottom: position.y + charHeight
            };
            if (!collidesWithObstacles(horizRect)) {
                position.x += deltaX;
            }
            const vertRect = {
                left: position.x,
                top: position.y + deltaY,
                right: position.x + charWidth,
                bottom: position.y + deltaY + charHeight
            };
            if (!collidesWithObstacles(vertRect)) {
                position.y += deltaY;
            }
        }

        // Door collision detection (for room transitions)
        document.querySelectorAll(".door").forEach(door => {
            let doorRect = door.getBoundingClientRect();
            let charRect = {
                left: position.x,
                top: position.y,
                right: position.x + charWidth,
                bottom: position.y + charHeight
            };
            if (isCollidingRect(charRect, doorRect)) {
                let roomChange = door.getAttribute('data-room-change');
                enterDoor(roomChange);
            }
        });

        // Trigger Day 0 initial setup in the Coffee Shop (Room 2)
        if (currentRoom === 2 && currentDay === 0 && !initialSetupTriggered) {
            initialSetupTriggered = true;
            startInitialSetup();
        }

        // Enforce viewport boundaries
        position.x = Math.max(0, Math.min(window.innerWidth - charWidth, position.x));
        position.y = Math.max(0, Math.min(window.innerHeight - charHeight, position.y));
        character.style.left = position.x + "px";
        character.style.top = position.y + "px";

        requestAnimationFrame(moveCharacter);
    }

    function enterDoor(roomChange) {
        let roomChangeValue = parseInt(roomChange);
        currentRoom += roomChangeValue;
        if (rooms[currentRoom]) {
            rooms[currentRoom].applyRoom();
            // Reset character to center
            position.x = window.innerWidth / 2 - charWidth / 2;
            position.y = window.innerHeight / 1.25 - charHeight / 2;
            character.style.left = position.x + "px";
            character.style.top = position.y + "px";
            createObstacles();
        } else {
            console.log("Room does not exist!");
        }
    }

    window.addEventListener("message", (event) => {
        if (event.origin !== window.location.origin) return; // Security check
        if (event.data && event.data.type === "MINI_GAME_SCORE") {
            const moneyGained = event.data.moneyGained;
            const treesChopped = event.data.treesGone;
            console.log("Mini game results received:", moneyGained, treesChopped);
            moneyScore += moneyGained;
            if (treesChopped > 20) {
                    groups.environmentalists.favorPoints -= 5;
                    updateEthicsScore();
                    showPopup("Environmentalists", "You're destroying too many trees! This is unacceptable!", "red");
                } else if (treesChopped > 10) {
                    groups.environmentalists.favorPoints -= 3;
                    updateEthicsScore();
                    showPopup("Environmentalists", "You're destroying too many trees! We're not very happy with you.", "red");
                } else {
                    groups.environmentalists.favorPoints += 1;
                    updateEthicsScore();
                    showPopup("Environmentalists", "Good job keeping deforestation low. Keep it up!", "green");
                }
            
            setTimeout(() => {
                showMoneyEarnedPopup(moneyGained);
            }, 2000);
        }
        else if(event.data && event.data.type === "PLATFORMER_SCORE"){
            levelsGained = event.data.levelsGained;
        }
        else if(event.data && event.data.type === "JETPACK_SCORE" && firstJetpack){
          const goldGained = event.data.goldGained;
          const silverGained = event.data.silverGained;
          console.log("Jetpack results received:", goldGained, silverGained);
          let totalGears = goldGained+silverGained;
          console.log(totalGears);
          moneyScore = moneyScore + totalGears*1000
          if (silverGained > 3) {
              groups.humanRights.favorPoints -= 5;
              updateEthicsScore();
              showPopup("Human Rights", "You've collected too many unethical gears!", "red");
          } else if (silverGained > 1) {
              groups.humanRights.favorPoints -= 3;
              updateEthicsScore();
              showPopup("Human Rights", "You shouldn't have collected those unethical gears...", "red");
          } else {
              groups.humanRights.favorPoints += 1;
              updateEthicsScore();
              showPopup("Human Rights", "Good job avoiding unethical gears!", "green");
          }
          setTimeout(() => {
              showMoneyEarnedPopup(totalGears*1000);
          }, 2000);

          playedJetpack = true;
          firstJetpack = false;
        }
        else if(event.data && event.data.type === "ASSEMBLY_SCORE"){
          finishedCraft = event.data.score;

          setTimeout(() => {
            showMoneyEarnedPopup(finishedCraft*5000);
          }, 2000);

          playedAssembly = true;
          dailyTaskCompleted = true;
        }
    });

    moveCharacter();
}
function showPopupBasic(message) {

  const fontSize = fontSizes[sizeSetting] || "32px";

  const popup = document.createElement("div");
  popup.classList.add("popup-message");
  // Inline styles to ensure the popup appears over other elements:
  Object.assign(popup.style, {
      position: "fixed",
      bottom: "50%",
      left: "50%",
      transform: "translateX(-50%)",
      background: "rgba(0, 0, 0, 0.8)",
      color: "white",
      padding: "15px",
      borderRadius: "8px",
      width: "300px",
      textAlign: "center",
      fontSize: fontSize,
      transition: "opacity 0.5s",
      opacity: "1",
      zIndex: "3000", // high z-index so it appears on top
  });
  popup.innerHTML = `
      <p>${message}</p>
  `;

  document.body.appendChild(popup);

  setTimeout(() => {
      popup.style.opacity = "0";
      setTimeout(() => popup.remove(), 500);
  }, 2000);
}

const pixelFontLink = document.createElement("link");
pixelFontLink.href = "https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap";
pixelFontLink.rel = "stylesheet";
document.head.appendChild(pixelFontLink);


function showMoneyEarnedPopup(amount) {
  // Create popup container
  const popup = document.createElement('div');

  // Style it uniquely (feel free to customize colors, fonts, etc)
  Object.assign(popup.style, {
    position: 'fixed',
    top: '20%',
    left: '50%',
    transform: 'translateX(-50%)',
    background: '#28a745',
    color: 'white',
    padding: '20px 30px',
    borderRadius: '12px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
    fontSize: (fontSizes[sizeSetting]-10),
    fontWeight: '400',
    fontFamily: "'Press Start 2P', monospace",
    textAlign: 'center',
    zIndex: 5000,
    opacity: '1',
    transition: 'opacity 0.5s ease',
    userSelect: 'none',
    pointerEvents: 'none',
    minWidth: '220px',
  });





  popup.textContent = `You earned $${amount.toLocaleString()}`;

  // Add popup to body
  document.body.appendChild(popup);

  // After 1.5 seconds, fade out and remove
  setTimeout(() => {
    popup.style.opacity = '0';
    setTimeout(() => popup.remove(), 500);
  }, 1500);
}


function showPopup(title, message, color) {
  const popup = document.createElement("div");
  popup.classList.add("popup-message");
  // Inline styles to ensure the popup appears over other elements:
  Object.assign(popup.style, {
      position: "fixed",
      bottom: "10%",
      left: "50%",
      transform: "translateX(-50%)",
      background: "rgba(0, 0, 0, 0.8)",
      color: "white",
      padding: "15px",
      borderRadius: "8px",
      width: "300px",
      textAlign: "center",
      fontSize: fontSizes[sizeSetting] || "16px",
      transition: "opacity 0.5s",
      opacity: "1",
      zIndex: "3000", // high z-index so it appears on top
      borderLeft: `5px solid ${color}`
  });
  const fontSize = fontSizes[sizeSetting] || "32px";

  popup.innerHTML = `
    <div style="font-size: ${fontSize};">
      <strong style="font-size: ${fontSize}; display: block; margin-bottom: 8px;">${title}</strong>
      <p style="font-size: ${fontSize}; margin: 0;">${message}</p>
    </div>
  `;




  document.body.appendChild(popup);

  setTimeout(() => {
      popup.style.opacity = "0";
      setTimeout(() => popup.remove(), 500);
  }, 2000);
}

function showFinalMessage() {
  return new Promise((resolve) => {

    const gloomOverlay = document.getElementById('gloom-overlay');
    if (gloomOverlay) {
      // Fade gloom back to transparent
      gloomOverlay.style.backgroundColor = 'black';
    }

    const finalMsg = document.createElement('div');
    finalMsg.id = 'final-message';
    Object.assign(finalMsg.style, {
      position: 'fixed',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      color: 'white',
      fontSize: '48px',
      fontFamily: "'pixelFont', sans-serif",
      textAlign: 'center',
      opacity: '0',
      pointerEvents: 'none',
      zIndex: 10001,
      transition: 'opacity 2s ease',
      userSelect: 'none',
    });
    finalMsg.textContent = 'Was it worth it?';
    document.body.appendChild(finalMsg);

    // Trigger fade-in on next frame
    requestAnimationFrame(() => {
      finalMsg.style.opacity = '1';
    });

    // Resolve promise after fade-in finishes
    finalMsg.addEventListener('transitionend', () => {
      setTimeout(() => {
        resolve();
      }, 3000);
    }, { once: true });
  });
}




function showGameOver() {
  const finalScore = moneyScore;

  const gloomOverlay = document.getElementById('gloom-overlay');
  if (gloomOverlay) {
    // Fade gloom back to transparent
    gloomOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0)';
    // Reset gloom level so next time it starts from zero
    gloomOverlay.gloomLevel = 0;
  }

  const finalMsg = document.getElementById('final-message');
  if (finalMsg) {
    finalMsg.remove();
  }

  const progressDayButton = document.getElementById("progressDay");
  if (progressDayButton) progressDayButton.disabled = true;

  const gameOverContainer = document.createElement("div");
  Object.assign(gameOverContainer.style, {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
    zIndex: "999",
    textAlign: "center",
    overflowY: "scroll",
    padding: "20px"
  });

  const summaryContainer = document.createElement("div");
  summaryContainer.id = "summary-container";
  summaryContainer.innerHTML = `
    <h1>GAME OVER</h1>
    <h2>Enter your name to join the leaderboard</h2>
    <input type="text" id="player-name" placeholder="Your name" style="padding: 10px; font-size: 16px; margin-top: 10px;" />
    <br />
    <button id="submit-score-btn" style="margin-top: 10px; padding: 10px 20px; font-size: 16px; cursor: pointer;font-family:pixelFont">Submit Score</button>
    <p><strong>Investor Favor:</strong> ${groups.investor.favorPoints}</p>
    <p><strong>Environmentalist Favor:</strong> ${groups.environmentalists.favorPoints}</p>
    <p><strong>Human Rights Favor:</strong> ${groups.humanRights.favorPoints}</p>
    <p><strong>Government Favor:</strong> ${groups.government.favorPoints}</p>
    <p><strong>Money Score:</strong> $${moneyScore}</p>
    <p><strong>Ethic Score:</strong> ${ethicsScore}</p>
    <p><strong>Final Score:</strong> ${finalScore}</p>
    <h1 style="margin-top: 30px;">Credits</h1>
    <p>Developed by Brian Huang and Kelly Cho</p>
    <h1>Music Credits</h1>
    <p>Background music: Snowy - Toby Fox</p>
    <p>Minigame music: Is This Really What People Do All Day? - A Shell in a Pit</p>
  `;
  gameOverContainer.appendChild(summaryContainer);

  // Leaderboard container (hidden initially)
  const leaderboardContainer = document.createElement("div");
  leaderboardContainer.id = "leaderboard-display";
  leaderboardContainer.style.display = "none"; // hide until ready
  gameOverContainer.appendChild(leaderboardContainer);

  // Reset game button
  const resetButton = document.createElement("button");
  resetButton.textContent = "Reset Game";
  resetButton.style.fontFamily="'pixelFont'"
  Object.assign(resetButton.style, {
    padding: "10px 20px",
    fontSize: "18px",
    cursor: "pointer",
    marginTop: "20px"
  });

  resetButton.addEventListener("click", () => {
    playSound(pressButtonSound);
    currentDay = 0;
    ethicsScore = 0;
    moneyScore = 1000;
    groups.investor.favorPoints = 0;
    groups.environmentalists.favorPoints = 0;
    groups.humanRights.favorPoints = 0;
    groups.dataPrivacyAdvocates.favorPoints = 0;
    groups.government.favorPoints = 0;
    groups.childWelfare.favorPoints = 0;
    groups.consumers.favorPoints = 0;
    playedChopper = false;
    playedPlatformer = false;
    playedJetpack=false;
    initialSetupTriggered = false;
    miniGameCompleted = false;
    loadTitleScreen();
  });

  gameOverContainer.appendChild(resetButton);
  document.body.appendChild(gameOverContainer);

  // Submit score
  document.getElementById("submit-score-btn").addEventListener("click", async () => {
    playSound(pressButtonSound);
    const name = document.getElementById("player-name").value;
    if (!name) {
      name="guest";
    }
    //connect to server and submit score
    await fetch("http://localhost:3001/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, score: finalScore, ethics: ethicsScore })
    });

    // Hide summary, show leaderboard
    document.getElementById("summary-container").style.display = "none";
    leaderboardContainer.style.display = "block";
    loadLeaderboardDisplay();
  });
  //show leaderboard display
  async function loadLeaderboardDisplay() {
    //get top scores
    const res = await fetch("http://localhost:3001/top");
    const data = await res.json();

    leaderboardContainer.innerHTML = "<h2>Top 10 Leaderboard</h2>";
    data.forEach((entry, index) => {
      const row = document.createElement("div");
      row.textContent = `${index + 1}. ${entry.name} — $${entry.score} | Ethics: ${entry.ethics}`;
      leaderboardContainer.appendChild(row);
    });
  }
}


// Day 0 initial setup: NPC Dialogue in the Coffee Shop (Room 2)
function startInitialSetup() {
    const dialogueContainer = document.createElement('div');
    dialogueContainer.id = 'initial-dialogue';
    Object.assign(dialogueContainer.style, {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        color: 'white',
        padding: '20px',
        borderRadius: '10px',
        textAlign: 'center',
        zIndex: '1000',
        width: '80%',
        maxWidth: '600px'
    });
    document.body.appendChild(dialogueContainer);

    // Array of dialogues for each ethics group with placeholder sprites
    const dialogues = [
        { 
            group: 'investor', 
            text: 'Welcome to the coffee shop! We, the investors, see great potential in your vision. Accept our investments and secure a prosperous future.', 
            sprite: 'images/characters/investor.png' 
        },
        { 
            group: 'Human Rights', 
            text: 'Hello! We represent the Human Rights group. Our priority is ensuring fair treatment and good working conditions. Stand with us for equality.', 
            sprite: 'images/characters/humanrights.png' 
        },
        { 
            group: 'Environmentalists', 
            text: 'Greetings from the Environmentalists. Nature is our greatest asset. Use sustainable practices to protect our world.', 
            sprite: 'images/characters/environmentalists.png' 
        },
        { 
          group: 'Government', 
          text: 'Hello! We are the Government. We are here to ensure that you are following the laws and regulations. Whatever you do, do not talk to the shady guy!', 
          sprite: 'images/characters/government.png' 
      },
        {
          group: 'Investors',
          text:"You'll collect some resources now; try and collect as much as you can! Fruit trees are worth more than regular trees.",
          sprite:'images/characters/investor.png'
        },
        {
          group:'Environmentalists',
          text:"As you play, be mindful of the number of trees you have cut. Cutting too many trees will anger us!",
          sprite:'images/characters/environmentalists.png'
        }
    ];

    let currentDialogue = 0;

    // Create a container for the ethic group sprite
    const spriteContainer = document.createElement('div');
    spriteContainer.style.marginBottom = '20px';
    dialogueContainer.appendChild(spriteContainer);

    const spriteImage = document.createElement('img');
    spriteImage.style.width = '100px';
    spriteImage.style.height = '100px';
    spriteImage.style.objectFit = 'contain';
    spriteContainer.appendChild(spriteImage);

    // Create the dialogue text element
    const dialogueText = document.createElement('p');
    dialogueText.style.marginBottom = '20px';
    dialogueContainer.appendChild(dialogueText);

    // Create the "Next" button to progress dialogues
    const nextButton = document.createElement('button');
    nextButton.textContent = 'Next';
    nextButton.style.fontFamily = "'pixelFont', sans-serif";
    nextButton.style.padding = '10px 15px';
    nextButton.style.backgroundColor = '#007bff';
    nextButton.style.border = 'none';
    nextButton.style.borderRadius = '5px';
    nextButton.style.color = 'white';
    dialogueContainer.appendChild(nextButton);

    function showDialogue(index) {
        const dialogue = dialogues[index];
        dialogueText.textContent = dialogue.text;
        spriteImage.src = dialogue.sprite; // Display the placeholder sprite
    }

    showDialogue(currentDialogue);

    nextButton.addEventListener('click', () => {
        playSound(pressButtonSound);
        currentDialogue++;
        if (currentDialogue < dialogues.length) {
            showDialogue(currentDialogue);
        } else {
            // End of dialogues: remove the dialogue container
            dialogueContainer.remove();
            // Then start the embedded Tree Chopper mini game
            startTreeChopper();
        }
    });
}

// Function to start the Tree Chopper mini game (embedded via an overlay)
function startTreeChopper() {
  if (dailyTaskCompleted) {
    showPopupBasic("Daily task completed. Return tomorrow!");
    return;
  }
  miniGame=true;
  playBackgroundMusic();
    const miniGameOverlay = document.createElement('div');
    Object.assign(miniGameOverlay.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: '2000'
    });

    // Create an iframe to load the mini game (adjust the path as needed)
    const miniGameIframe = document.createElement('iframe');
    miniGameIframe.src = './treechopper/index.html';
    miniGameIframe.style.width = '80%';
    miniGameIframe.style.height = '80%';

    miniGameIframe.style.boxShadow = '0 0 20px rgba(0, 0, 0, 0.5)';


    // CHECK CODE HERE TO CHANGE BORDER ^^
    // MAYBE TRY A SHADOW EFFECT

    // Create a "Back to Game" button to close the mini game overlay
    const backButton = document.createElement('button');
    backButton.textContent = 'Back to Game';
    backButton.style.fontFamily = "'pixelFont', sans-serif";
    Object.assign(backButton.style, {
        position: 'absolute',
        top: '20px',
        right: '20px',
        padding: '10px 15px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
    });

    backButton.addEventListener('click', () => {
        playSound(pressButtonSound);
        miniGameOverlay.remove();
        miniGame=false;
        playBackgroundMusic();
        // Mark the mini game as completed and enable the progress day button.
        miniGameCompleted = true;
        if (window.progressDayButton) {
            window.progressDayButton.disabled = false;
            window.progressDayButton.style.opacity = '1';
        }
        

        showPopupBasic("Emma has some questions for you!");
        dailyTaskCompleted = true;
    });

    playedChopper = true;

    miniGameOverlay.appendChild(backButton);
    miniGameOverlay.appendChild(miniGameIframe);
    document.body.appendChild(miniGameOverlay);
}

function startPlatformerDialogue() {
  const dialogueContainer = document.createElement('div');
  dialogueContainer.id = 'initial-dialogue';
  Object.assign(dialogueContainer.style, {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      color: 'white',
      padding: '20px',
      borderRadius: '10px',
      textAlign: 'center',
      zIndex: '1000',
      width: '80%',
      maxWidth: '600px'
  });
  document.body.appendChild(dialogueContainer);

  // Array of dialogues for each ethics group with placeholder sprites
  const dialogues = [
      { 
          group: 'Shady Guy', 
          text: "Yo, I heard you need my jetpack to collect some gears from the factories.", 
          sprite: 'images/characters/shady.png' 
      },
      { 
        group: 'Shady Guy', 
        text: "Move up using the space bar. Don't bump into any conveyor belts.", 
        sprite: 'images/characters/shady.png' 
    },
    { 
      group: 'humanRights', 
      text: "Silver gears come from underpaid, child labor factories. Gold gears are made in ISO-certified factories.", 
      sprite: 'images/characters/humanrights.png' 
  },
  { 
    group: 'humanRights', 
    text: "Choose wisely!", 
    sprite: 'images/characters/humanrights.png' 
},
  ];

  let currentDialogue = 0;

  // Create a container for the ethic group sprite
  const spriteContainer = document.createElement('div');
  spriteContainer.style.marginBottom = '20px';
  dialogueContainer.appendChild(spriteContainer);

  const spriteImage = document.createElement('img');
  spriteImage.style.width = '100px';
  spriteImage.style.height = '100px';
  spriteImage.style.objectFit = 'contain';
  spriteContainer.appendChild(spriteImage);

  // Create the dialogue text element
  const dialogueText = document.createElement('p');
  dialogueText.style.marginBottom = '20px';
  dialogueText.style.fontSize = fontSizes[sizeSetting] || "32px";
  dialogueContainer.appendChild(dialogueText);

  // Create the "Next" button to progress dialogues
  const nextButton = document.createElement('button');
  nextButton.textContent = 'Next';
  nextButton.style.padding = '10px 15px';
  nextButton.style.backgroundColor = '#007bff';
  nextButton.style.border = 'none';
  nextButton.style.borderRadius = '5px';
  nextButton.style.color = 'white';
  dialogueContainer.appendChild(nextButton);

  function showDialogue(index) {
      const dialogue = dialogues[index];
      dialogueText.textContent = dialogue.text;
      spriteImage.src = dialogue.sprite; // Display the placeholder sprite
  }

  showDialogue(currentDialogue);

  nextButton.addEventListener('click', () => {
      playSound(pressButtonSound);
      currentDialogue++;
      if (currentDialogue < dialogues.length) {
          showDialogue(currentDialogue);
      } else {
          // End of dialogues: remove the dialogue container
          dialogueContainer.remove();
          // Then start the embedded platformer mini game
          startJetpack();
      }
  });
}
function startPlatformer() {
  if (dailyTaskCompleted) {
    showPopupBasic("Daily task completed. Return tomorrow!");
    return;
  }
  miniGame=true;
  playBackgroundMusic();
    const miniGameOverlay = document.createElement('div');
    Object.assign(miniGameOverlay.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: '2000'
    });

    // Create an iframe to load the mini game (adjust the path as needed)
    const miniGameIframe = document.createElement('iframe');
    miniGameIframe.src = './platformer/index.html';
    miniGameIframe.style.width = '80%';
    miniGameIframe.style.height = '80%';
    miniGameIframe.style.border = 'none';

    // Create a "Back to Game" button to close the mini game overlay
    const backButton = document.createElement('button');
    backButton.textContent = 'Back to Game';
    backButton.style.fontFamily = "'pixelFont', sans-serif";
    Object.assign(backButton.style, {
        position: 'absolute',
        top: '20px',
        right: '20px',
        padding: '10px 15px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
    });

    backButton.addEventListener('click', () => {
        playSound(pressButtonSound);
        miniGameOverlay.remove();
        miniGame=false;
        playBackgroundMusic();
        // Mark the mini game as completed and enable the progress day button.
        miniGameCompleted = true;
        dailyTaskCompleted = true;
        if (window.progressDayButton) {
            window.progressDayButton.disabled = false;
            window.progressDayButton.style.opacity = '1';
        }
        showPopupBasic("Click on Isaac!");
    });

    miniGameOverlay.appendChild(backButton);
    miniGameOverlay.appendChild(miniGameIframe);
    document.body.appendChild(miniGameOverlay);
}
function startJetpack() {
  if (dailyTaskCompleted) {
    showPopupBasic("Daily task completed. Return tomorrow!");
    return;
  }
  miniGame=true;
  playBackgroundMusic();
    const miniGameOverlay = document.createElement('div');
    Object.assign(miniGameOverlay.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: '2000'
    });

    // Create an iframe to load the mini game (adjust the path as needed)
    const miniGameIframe = document.createElement('iframe');
    miniGameIframe.src = './jetpack/index.html';
    miniGameIframe.style.width = '100%';
    miniGameIframe.style.height = '100%';
    miniGameIframe.style.border = 'none';

    // Create a "Back to Game" button to close the mini game overlay
    const backButton = document.createElement('button');
    backButton.textContent = 'Back to Game';
    backButton.style.fontFamily = "'pixelFont', sans-serif";
    Object.assign(backButton.style, {
        position: 'absolute',
        top: '20px',
        right: '20px',
        padding: '10px 15px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
    });

    backButton.addEventListener('click', () => {
        playSound(pressButtonSound);
        miniGameOverlay.remove();
        miniGame=false;
        playBackgroundMusic();
        // Mark the mini game as completed and enable the progress day button.
        miniGameCompleted = true;
        dailyTaskCompleted = true;
        if (window.progressDayButton) {
            window.progressDayButton.disabled = false;
            window.progressDayButton.style.opacity = '1';
        }
        showPopupBasic("Henry has some follow-up questions for you!");;
        dailyTaskCompleted = true;
    });

    playedJetpack = true;

    miniGameOverlay.appendChild(backButton);
    miniGameOverlay.appendChild(miniGameIframe);
    document.body.appendChild(miniGameOverlay);
}

function startAssembly() {
    if (dailyTaskCompleted) {
        showPopupBasic("Daily task completed. Return tomorrow!");
        return;
    }

    miniGame = true;
    playBackgroundMusic();

    // Create full-screen dark overlay
    const miniGameOverlay = document.createElement('div');
    Object.assign(miniGameOverlay.style, {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: '2000'
    });

    // Create iframe for the mini-game
    const miniGameIframe = document.createElement('iframe');
    miniGameIframe.src = './assembly/index.html';
    Object.assign(miniGameIframe.style, {
        width: '80%',
        height: '80%',
        border: 'none',
        borderRadius: '10px',
        boxShadow: '0 0 30px rgba(0, 0, 0, 0.7)'
    });

    // Create "Back to Game" button outside overlay
    const backButton = document.createElement('button');
    backButton.textContent = 'Back to Game';
    backButton.style.fontFamily = "'pixelFont', sans-serif";
    Object.assign(backButton.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '10px 15px',
        backgroundColor: '#007bff',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        zIndex: '3000' // Make sure it's above the overlay
    });

    backButton.addEventListener('click', () => {
        playSound(pressButtonSound);
        miniGameOverlay.remove();
        backButton.remove();
        miniGame = false;
        playBackgroundMusic();

        // Mark the mini game as completed
        miniGameCompleted = true;
        dailyTaskCompleted = true;

        if (window.progressDayButton) {
            window.progressDayButton.disabled = false;
            window.progressDayButton.style.opacity = '1';
        }

        showPopupBasic("Government Inspection!");
    });

    // Append elements
    miniGameOverlay.appendChild(miniGameIframe);
    document.body.appendChild(miniGameOverlay);
    document.body.appendChild(backButton);

    playedAssembly = true;
}

function loadTitleScreen() {
  location.reload();
}