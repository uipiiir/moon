// double.js
document.addEventListener("DOMContentLoaded", () => {
  const board = document.querySelector(".board");
  const cards = Array.from(board.children);
  const score1El = document.getElementById("score1");
  const acc1El = document.getElementById("acc1");
  const score2El = document.getElementById("score2");
  const acc2El = document.getElementById("acc2");
  const timerEl = document.getElementById("timer");
  const endButton = document.querySelector(".end-button");

  const images = [
    "img1.png","img2.png","img3.png","img4.png",
    "img5.png","img6.png","img7.png","img8.png"
  ];
  const path = "cards/";
  const backImage = "card_c.png";

  let gameCards = [...images, ...images].sort(() => 0.5 - Math.random());

  let firstCard = null;
  let secondCard = null;
  let lock = false;
  let matched = 0;
  let tries1 = 0;
  let tries2 = 0;
  let score1 = 0;
  let score2 = 0;
  let currentPlayer = 1;

  let seconds = 0;
  let minutes = 0;
  const timerInterval = setInterval(() => {
    seconds++;
    if(seconds === 60){
      seconds = 0;
      minutes++;
    }
    timerEl.textContent = `${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`;
  },1000);

  // Ініціалізація карток
  cards.forEach((card,i)=>{
    card.dataset.image = gameCards[i];
    card.style.backgroundImage = `url("${backImage}")`;
    card.style.transition = "transform 0.4s, opacity 0.4s"; // плавний переворот
    card.addEventListener("click", ()=> flipCard(card));
  });

  function flipCard(card){
    if(lock || card === firstCard || card.classList.contains("matched")) return;

    // Переворот карти
    card.classList.add("flipped");
    card.style.backgroundImage = `url("${path + card.dataset.image}")`;

    if(!firstCard){
      firstCard = card;
      return;
    }

    secondCard = card;
    lock = true;

    if(currentPlayer === 1) tries1++;
    else tries2++;

    if (firstCard.dataset.image === secondCard.dataset.image) {
  // ✅ збіг
  firstCard.classList.add("matched");
  secondCard.classList.add("matched");

  // ✨ ефект зникнення
  setTimeout(() => {
    firstCard.style.visibility = "hidden";
    secondCard.style.visibility = "hidden";
  }, 300);


      if(currentPlayer === 1) score1++;
      else score2++;

      matched += 2;
      updateStats();
      resetTurn();

      if(matched === cards.length){
        setTimeout(endGame,800);
      }
      // Хід залишається у гравця
    } else {
      // Не збіг
      setTimeout(()=>{
        firstCard.style.backgroundImage = `url("${backImage}")`;
        secondCard.style.backgroundImage = `url("${backImage}")`;
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        resetTurn();
        switchPlayer();
        updateStats();
      },800);
    }
  }

  function resetTurn(){
    firstCard = null;
    secondCard = null;
    lock = false;
  }

  function switchPlayer(){
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    highlightCurrentPlayer();
  }

  function highlightCurrentPlayer(){
    const players = document.querySelectorAll(".player-box");
    players.forEach((p,i)=>{
      if(i+1 === currentPlayer){
        p.style.borderColor = "#00FF00";
        p.style.boxShadow = "0 0 15px #00FF00";
      } else {
        p.style.borderColor = "var(--panel-border)";
        p.style.boxShadow = "0 12px 28px rgba(81,15,103,0.05)";
      }
    });
  }

  function updateStats(){
    score1El.textContent = score1;
    score2El.textContent = score2;
    const acc1 = tries1>0 ? Math.round((score1/tries1)*100) : 0;
    const acc2 = tries2>0 ? Math.round((score2/tries2)*100) : 0;
    acc1El.textContent = acc1 + "%";
    acc2El.textContent = acc2 + "%";
  }

  function endGame(){
    clearInterval(timerInterval);
    const time = `${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`;
    const accuracy1 = tries1>0 ? Math.round((score1/tries1)*100) : 0;
    const accuracy2 = tries2>0 ? Math.round((score2/tries2)*100) : 0;

    localStorage.setItem("memoryGameDoubleResults", JSON.stringify({
      score1, score2, accuracy1, accuracy2, time
    }));

    window.location.href = "results-double.html";
  }

  highlightCurrentPlayer();
  endButton.addEventListener("click", endGame);
});
