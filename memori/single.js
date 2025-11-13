// single.js
document.addEventListener("DOMContentLoaded", () => {
  const board = document.querySelector(".board");
  const cards = Array.from(board.children);
  const scoreEl = document.getElementById("score");
  const accuracyEl = document.getElementById("accuracy");
  const timerEl = document.querySelector(".timer");
  const endButton = document.querySelector(".end-button");

  // 🖼️ 8 пар картинок у папці /cards/
  const images = [
    "img1.png", "img2.png", "img3.png", "img4.png",
    "img5.png", "img6.png", "img7.png", "img8.png"
  ];

  const path = "cards/"; // шлях до картинок пар
  const backImage = "card_c.png"; // задня частина картки

  // створюємо набір карток (2 копії кожної картинки)
  let gameCards = [...images, ...images].sort(() => 0.5 - Math.random());

  let firstCard = null;
  let secondCard = null;
  let lock = false;
  let score = 0;
  let tries = 0;
  let matched = 0;

  // 🕒 таймер
  let seconds = 0;
  let minutes = 0;
  let timerInterval = setInterval(() => {
    seconds++;
    if (seconds === 60) {
      seconds = 0;
      minutes++;
    }
    timerEl.textContent = `${minutes.toString().padStart(2, "0")} : ${seconds
      .toString()
      .padStart(2, "0")}`;
  }, 1000);

  // ініціалізація карток
  cards.forEach((card, i) => {
    card.dataset.image = gameCards[i];
    card.style.backgroundImage = `url("${backImage}")`;
    card.addEventListener("click", () => flipCard(card));
  });

  function flipCard(card) {
    if (lock || card === firstCard || card.classList.contains("matched")) return;

    // показати лицьову сторону
    card.style.backgroundImage = `url("${path + card.dataset.image}")`;

    if (!firstCard) {
      firstCard = card;
      return;
    }

    secondCard = card;
    tries++;
    lock = true;

    if (firstCard.dataset.image === secondCard.dataset.image) {
  // ✅ збіг
  firstCard.classList.add("matched");
  secondCard.classList.add("matched");

  // ✨ ефект зникнення
  setTimeout(() => {
    firstCard.style.visibility = "hidden";
    secondCard.style.visibility = "hidden";
  }, 300);

  score += 1;
  matched += 2;
  updateStats();
  resetTurn();

      // якщо всі пари знайдені
      if (matched === cards.length) {
        endGame();
      }
    } else {
      // ❌ не збіг
      setTimeout(() => {
        firstCard.style.backgroundImage = `url("${backImage}")`;
        secondCard.style.backgroundImage = `url("${backImage}")`;
        resetTurn();
        updateStats();
      }, 800);
    }
  }

  function resetTurn() {
    firstCard = null;
    secondCard = null;
    lock = false;
  }

  function updateStats() {
    scoreEl.textContent = score;
    const accuracy =
      tries > 0 ? Math.round((matched / (tries * 2)) * 100) : 0;
    accuracyEl.textContent = `${accuracy}%`;
  }

  function endGame() {
    clearInterval(timerInterval);

    const time = `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
    const accuracy =
      tries > 0 ? Math.round((matched / (tries * 2)) * 100) : 0;

    // зберегти результати
    localStorage.setItem(
      "memoryGameResults",
      JSON.stringify({
        score,
        accuracy,
        time,
      })
    );

    setTimeout(() => {
      window.location.href = "results-single.html";
    }, 1000);
  }

  endButton.addEventListener("click", endGame);
  // якщо всі пари знайдені — перейти на результати
if (matched === cards.length) {
  setTimeout(() => {
    endGame();
  }, 600); // невелика затримка, щоб анімація завершилась
}

});
