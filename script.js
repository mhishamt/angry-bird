const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");


function moveNoBtn() {
  // Get container and button sizes
  const containerRect = questionContainer.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();
  // Calculate max X and Y so button stays visible
  const maxX = containerRect.width - btnRect.width;
  const maxY = containerRect.height - btnRect.height;
  const newX = Math.floor(Math.random() * maxX);
  const newY = Math.floor(Math.random() * maxY);
  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
}

// Desktop: mouseover
noBtn.addEventListener("mouseover", moveNoBtn);
// Mobile: touchstart
noBtn.addEventListener("touchstart", function(e) {
  moveNoBtn();
  e.preventDefault();
}, {passive: false});

// yes button functionality

yesBtn.addEventListener("click", () => {
  questionContainer.style.display = "none";
  heartLoader.style.display = "inherit";

  const timeoutId = setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "inherit";
    gifResult.play();
  }, 3000);
});