
const balanceEl = document.getElementById('balance');
let balance = Number(localStorage.getItem('balance')) || 0;
balanceEl.textContent = balance;

/* helper */
function saveBalance(){
  localStorage.setItem('balance', String(balance));
}

/* UI елементи */
const openTopupBtn = document.getElementById('openTopup');
const topupModal = document.getElementById('topupModal');
const topupClose = document.getElementById('topupClose');
const topupConfirm = document.getElementById('topupConfirm');
const topupAmount = document.getElementById('topupAmount');

/* Sidebar */
const menuItems = document.querySelectorAll('.sidebar li');
const games = document.querySelectorAll('.game');

/* messages */
const slotMsg = document.getElementById('slotMsg');
const coinMsg = document.getElementById('coinMsg');
const rouletteMsg = document.getElementById('rouletteMsg');
const wheelMsg = document.getElementById('wheelMsg');
const diceMsg = document.getElementById('diceMsg');




let slotPlaying = false;
let coinPlaying = false;
let roulettePlaying = false;
let wheelPlaying = false;
let dicePlaying = false;





openTopupBtn.addEventListener('click', ()=> topupModal.classList.remove('hidden'));
topupClose.addEventListener('click', ()=> topupModal.classList.add('hidden'));
topupConfirm.addEventListener('click', ()=>{
  const amt = Number(topupAmount.value);
  if (!amt || amt <= 0){ alert('Введите корректную сумму'); return; }
  balance += amt;
  saveBalance();
  balanceEl.textContent = balance;
  topupAmount.value = '';
  topupModal.classList.add('hidden');
});




menuItems.forEach(item => {
  item.addEventListener('click', () => {
    menuItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');

    const id = item.dataset.game;
    games.forEach(g => {
      if (g.id === id) {
        g.classList.remove('hidden');
        g.classList.add('active');
      } else {
        g.classList.add('hidden');
        g.classList.remove('active');
      }
    });

    clearMessages();
  });
});

function clearMessages(){
  slotMsg.textContent = '';
  coinMsg.textContent = '';
  rouletteMsg.textContent = '';
  wheelMsg.textContent = '';
  diceMsg.textContent = '';
}








const symbols = ['🍒','🍋','⭐','💎','🍀','🔔','7️⃣'];
const reelEls = [
  document.getElementById('slotReel1'),
  document.getElementById('slotReel2'),
  document.getElementById('slotReel3')
];
const slotSpinBtn = document.getElementById('slotSpin');
const slotBetEl = document.getElementById('slotBet');

function randomSymbol(){ return symbols[Math.floor(Math.random()*symbols.length)]; }

slotSpinBtn.addEventListener('click', async ()=>{
  if (slotPlaying) return;   
  const bet = Number(slotBetEl.value);

  if (!bet || bet <= 0) { slotMsg.textContent = "Введите ставку!"; return; }
  if (balance < bet){ slotMsg.textContent = 'Недостаточно средств!'; return; }

  slotPlaying = true;
  balance -= bet; updateBalance();
  slotMsg.textContent = 'Крутим...';

  const final = [];

  for (let i=0;i<3;i++){
    reelEls[i].classList.add('spin');
    const duration = 700 + i*250;
    const interval = 80;
    const cycles = Math.floor(duration / interval);

    for (let c=0;c<cycles;c++){
      reelEls[i].querySelector('.symbol').textContent = randomSymbol();
      await sleep(interval);
    }
    
    reelEls[i].classList.remove('spin');

    const endSym = randomSymbol();
    reelEls[i].querySelector('.symbol').textContent = endSym;
    final.push(endSym);
  }

  if (final[0] === final[1] && final[1] === final[2]){
    let multiplier = final[0] === '7️⃣' ? 15 : 6;
    const win = bet * multiplier;
    balance += win;
    slotMsg.textContent = `🎉 ${final.join(' ')} — виграш ${win} ₴`;
  } else if (final[0] === final[1] || final[1] === final[2] || final[0] === final[2]){
    const win = bet * 2;
    balance += win;
    slotMsg.textContent = `✨ ${final.join(' ')} — виграш ${win} ₴`;
  } else {
    slotMsg.textContent = `❌ ${final.join(' ')} — програш`;
  }

  updateBalance();
  slotPlaying = false;
});






const coinElem = document.getElementById('coinElem');
const coinFlipBtn = document.getElementById('coinFlip');
const coinBetEl = document.getElementById('coinBet');
const coinPickEl = document.getElementById('coinPick');

coinFlipBtn.addEventListener('click', async () => {
  if (coinPlaying) return;
  const bet = Number(coinBetEl.value);
  if (!bet || bet <= 0){ coinMsg.textContent = "Введите ставку!"; return; }
  const pick = coinPickEl.value;
  if (balance < bet) { coinMsg.textContent = 'Недостаточно средств!'; return; }

  coinPlaying = true;
  balance -= bet;
  updateBalance();
  coinMsg.textContent = 'Бросок...';

  // Рандомний результат
  const side = Math.random() < 0.5 ? 'Орёл' : 'Решка';
  const angle = side === 'Орёл' ? 0 : 180;

  // Обертання
  coinElem.style.transform = `rotateY(${angle + 720}deg)`; 

  await sleep(1000); // час анімації

  if (side === pick) {
    const win = bet * 2;
    balance += win;
    coinMsg.textContent = `🎉 ${side}! виграш ${win} ₴`;
  } else {
    coinMsg.textContent = `❌ ${side}. програш`;
  }

  updateBalance();
  coinPlaying = false;
});







const rouletteWheel = document.getElementById('rouletteWheel');
const rouletteSpinBtn = document.getElementById('rouletteSpin');
const rouletteBetEl = document.getElementById('rouletteBet');
const roulettePickEl = document.getElementById('roulettePick');

rouletteSpinBtn.addEventListener('click', () => {
  if (roulettePlaying) return;

  const bet = Number(rouletteBetEl.value);
  if (!bet || bet <= 0){ rouletteMsg.textContent = "Введите ставку!"; return; }
  const pick = Number(roulettePickEl.value);

  if (balance < bet) { rouletteMsg.textContent = 'Недостаточно средств!'; return; }

  roulettePlaying = true;

  balance -= bet;
  updateBalance();
  rouletteMsg.textContent = 'Крутим...';

  const spins = 3 + Math.floor(Math.random()*6);
  const angle = Math.random()*360;
  const total = spins*360 + angle;

  rouletteWheel.style.transition = 'transform 3s cubic-bezier(.2,.9,.2,1)';
  rouletteWheel.style.transform = `rotate(${total}deg)`;

  setTimeout(() => {
    const final = (360 - (angle % 360)) % 360;
    const sector = Math.floor(final / 36) + 1;

    if (sector === pick) {
      const win = bet * 10;
      balance += win;
      rouletteMsg.textContent = `🎉 ${sector}! виграш ${win} ₽`;
    } else {
      rouletteMsg.textContent = `❌ ${sector}. програш`;
    }

    updateBalance();
    rouletteWheel.style.transition = 'none';
    rouletteWheel.style.transform = `rotate(${final}deg)`;
    setTimeout(()=> rouletteWheel.style.transition = '', 50);

    roulettePlaying = false;
  }, 3000);
});

// /* ----------------- FORTUNE WHEEL ----------------- */
// const wheelSpinBtn = document.getElementById("wheelSpinBtn");
// const wheelBetEl = document.getElementById("wheelBet");
// const fortuneWheel = document.getElementById("fortuneWheel");



// const wheelData = [
//     {label:'Пусто',mult:0},
//     {label:'Пусто',mult:0},
//     {label:'Пусто',mult:0},
//     {label:'Пусто',mult:0},
//     {label:'+10',add:10},
//     {label:'x2',mult:2},
//     {label:'Пусто',mult:0},
//     {label:'Пусто',mult:0},
//     {label:'+20',add:20},
//     {label:'Пусто',mult:0}
// ];

// wheelSpinBtn.addEventListener("click", () => {
//     if (wheelPlaying) return;

//     const bet = Number(wheelBetEl.value);
//     if (!bet || bet <= 0) { wheelMsg.textContent = "Введіть ставку!"; return; }
//     if (balance < bet) { wheelMsg.textContent = "Недостатньо коштів!"; return; }

//     wheelPlaying = true;

//     balance -= bet;
//     updateBalance();
//     wheelMsg.textContent = "Крутимо...";

//     const sectors = 10;
//     const anglePerSector = 360 / sectors;

//     const randIndex = Math.floor(Math.random() * sectors);

//     const targetAngle = 5 * 360 + (randIndex * anglePerSector) + anglePerSector/2;

//     fortuneWheel.style.transform = `rotate(${targetAngle}deg)`;

//     setTimeout(() => {
//         const prize = wheelData[randIndex];

//         if (prize.mult) {
//             const win = bet * prize.mult;
//             balance += win;
//             wheelMsg.textContent = `🎉 ${prize.label} — виграш ${win} ₴`;
//         } else if (prize.add) {
//             balance += prize.add;
//             wheelMsg.textContent = `🎉 ${prize.label} — бонус ${prize.add} ₴`;
//         } else {
//             wheelMsg.textContent = `❌ Пусто`;
//         }

//         updateBalance();
//         wheelPlaying = false;
//     }, 4200);
// });










// // --- Обробник обертання ---
// wheelSpinBtn.addEventListener('click', () => {
//   if (wheelPlaying) return;

//   const bet = Number(wheelBetEl.value);
//   if (!bet || bet <= 0) { wheelMsg.textContent = "Введіть ставку!"; return; }
//   if (balance < bet) { wheelMsg.textContent = "Недостатньо коштів!"; return; }

//   wheelPlaying = true;
//   balance -= bet;
//   updateBalance();
//   wheelMsg.textContent = 'Крутимо...';

//   const spins = 4 + Math.floor(Math.random() * 4);
//   const pickIndex = Math.floor(Math.random() * numSectors);
//   const wedgeAngle = 360 / numSectors;
//   const target = spins * 360 + (pickIndex * wedgeAngle) + (wedgeAngle / 2);

//   fortuneWheel.style.transition = 'transform 4s cubic-bezier(.18,.9,.18,1)';
//   fortuneWheel.style.transform = `rotate(${target}deg)`;

//   setTimeout(() => {
//     const res = wheelWedges[pickIndex];
//     let message = '';

//     if (res.mult) {
//       const win = bet * res.mult;
//       balance += win;
//       message = `🎉 ${res.label} — виграш ${win} ₴`;
//     } else if (res.add) {
//       balance += res.add;
//       message = `🎉 ${res.label} — бонус ${res.add} ₴`;
//     } else {
//       message = `❌ ${res.label} — пусто`;
//     }

//     wheelMsg.textContent = message;
//     updateBalance();

//     // Встановлюємо фінальний кут без анімації
//     const finalAngle = target % 360;
//     fortuneWheel.style.transition = 'none';
//     fortuneWheel.style.transform = `rotate(${finalAngle}deg)`;
//     setTimeout(() => fortuneWheel.style.transition = '', 50);

//     wheelPlaying = false;
//   }, 4100);
// });







const die1 = document.getElementById("die1");
const die2 = document.getElementById("die2");
const diceRollBtn = document.getElementById("diceRollBtn");
const diceBetEl = document.getElementById("diceBet");

function drawDots(die, value) {
  die.innerHTML = "";
  const positions = {
    1: ["b"],
    2: ["a", "f"],
    3: ["a", "b", "f"],
    4: ["a", "c", "d", "f"],
    5: ["a", "c", "b", "d", "f"],
    6: ["a", "c", "d", "f", "a2", "c2"]
  };

  positions[value].forEach(pos => {
    if (pos === "a2") pos = "d";
    if (pos === "c2") pos = "f";

    const dot = document.createElement("div");
    dot.classList.add("dot", pos);
    die.appendChild(dot);
  });

  die.classList.add("show-result");
  setTimeout(() => die.classList.remove("show-result"), 200);
}

diceRollBtn.addEventListener("click", async () => {
  if (dicePlaying) return;

  const bet = Number(diceBetEl.value);
  if (!bet || bet <= 0){ diceMsg.textContent = "Введите ставку!"; return; }
  if (bet > balance) { diceMsg.textContent = "Недостаточно средств!"; return; }

  dicePlaying = true;

  balance -= bet;
  updateBalance();
  diceMsg.textContent = "Бросок...";

  die1.classList.add("roll");
  die2.classList.add("roll");

  await sleep(550);

  die1.classList.remove("roll");
  die2.classList.remove("roll");

  const v1 = 1 + Math.floor(Math.random()*6);
  const v2 = 1 + Math.floor(Math.random()*6);
  const sum = v1 + v2;

  drawDots(die1, v1);
  drawDots(die2, v2);

  if (sum > 7) {
    const win = bet * 2;
    balance += win;
    diceMsg.textContent = `🎉 ${v1}+${v2}=${sum} — виграш ${win} ₴`;
  } else {
    diceMsg.textContent = `❌ ${v1}+${v2}=${sum} — програш`;
  }

  updateBalance();
  dicePlaying = false;
});





updateBalance();
window.addEventListener('load', ()=>{
  fortuneWheel.style.transform = 'rotate(0deg)';
  rouletteWheel.style.transform = 'rotate(0deg)';
});

function sleep(ms){ return new Promise(r=>setTimeout(r,ms)); }
function updateBalance(){
  balanceEl.textContent = balance;
  saveBalance();
}
