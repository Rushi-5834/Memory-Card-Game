// emojis used in game
const icons = ['🦋','🌿','🍓','🌙','🦊','🌸','🐚','🍄'];

let flipped = [];
let moves = 0;
let pairs = 0;
let time = 0;
let timer;
let started = false;

const board = document.getElementById("board");
const movesEl = document.getElementById("moves");
const timeEl = document.getElementById("time");
const pairsEl = document.getElementById("pairs");

const winBox = document.getElementById("winBox");
const finalStats = document.getElementById("finalStats");

// shuffle helper
function shuffle(arr){
  return arr.sort(()=>Math.random()-0.5);
}

// start game
function startGame(){
  board.innerHTML = "";
  flipped = [];
  moves = 0;
  pairs = 0;
  time = 0;
  started = false;

  movesEl.textContent = "0";
  timeEl.textContent = "0:00";
  pairsEl.textContent = "0/8";

  clearInterval(timer);
  winBox.classList.remove("show");

  const deck = shuffle([...icons, ...icons]);

  deck.forEach(icon=>{
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.icon = icon;

    card.innerHTML = `
      <div class="inner">
        <div class="face back">?</div>
        <div class="face front">${icon}</div>
      </div>
    `;

    card.addEventListener("click", ()=>flipCard(card));
    board.appendChild(card);
  });
}

// flip logic
function flipCard(card){
  if(card.classList.contains("flipped") || card.classList.contains("matched")) return;
  if(flipped.length === 2) return;

  if(!started){
    started = true;
    startTimer();
  }

  card.classList.add("flipped");
  flipped.push(card);

  if(flipped.length === 2){
    moves++;
    movesEl.textContent = moves;
    checkMatch();
  }
}

// match check
function checkMatch(){
  const [a,b] = flipped;

  if(a.dataset.icon === b.dataset.icon){
    a.classList.add("matched");
    b.classList.add("matched");

    pairs++;
    pairsEl.textContent = pairs + "/8";
    flipped = [];

    if(pairs === 8){
      clearInterval(timer);
      showWin();
    }
  } else {
    setTimeout(()=>{
      a.classList.remove("flipped");
      b.classList.remove("flipped");
      flipped = [];
    },700);
  }
}

// timer
function startTimer(){
  timer = setInterval(()=>{
    time++;
    const m = Math.floor(time/60);
    const s = String(time%60).padStart(2,"0");
    timeEl.textContent = `${m}:${s}`;
  },1000);
}

// win popup
function showWin(){
  finalStats.textContent = `${moves} moves • ${timeEl.textContent}`;
  winBox.classList.add("show");
}

// buttons
document.getElementById("restartBtn").onclick = startGame;
document.getElementById("playAgainBtn").onclick = startGame;

// init
startGame();