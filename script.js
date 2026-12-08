let currentRound = 0;
let totalScore = 0;
let gameLocations = [];

// DOM Elements
const roundDisplay = document.getElementById("round-display");
const scoreDisplay = document.getElementById("score-display");
const playerRankDisplay = document.getElementById("player-rank-display");
const statsGrid = document.getElementById("stats-grid");
const poolCount = document.getElementById("pool-count");

const scoreSlider = document.getElementById("score-slider");
const sliderValue = document.getElementById("slider-value");
const countryGuessInput = document.getElementById("country-guess");
const countryOptions = document.getElementById("country-options");
const submitBtn = document.getElementById("submit-btn");

const guessPanel = document.getElementById("guess-panel");
const resultPanel = document.getElementById("result-panel");
const nextBtn = document.getElementById("next-btn");

const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");
const restartBtn = document.getElementById("restart-btn");

locationsData.forEach(place => {
  if (!place.country) {
    throw new Error("Missing country for a mystery profile");
  }
  const option = document.createElement("option");
  option.value = place.country;
  countryOptions.appendChild(option);
});

// Update slider number live
scoreSlider.addEventListener("input", () => {
  sliderValue.textContent = scoreSlider.value;
});

countryGuessInput.addEventListener("input", () => {
  countryGuessInput.setCustomValidity("");
});

// Load a round
function loadRound() {
  const place = gameLocations[currentRound];
  roundDisplay.textContent = `Round: ${currentRound + 1} / ${gameLocations.length}`;
  poolCount.textContent = String(locationsData.length);

  if (!place.stats) {
    throw new Error("Missing statistics for a mystery profile");
  }
  if (!place.continent) {
    throw new Error("Missing region for a mystery profile");
  }
  const mainSport = mainSportByCountry[place.country];
  if (!mainSport) {
    throw new Error(`Missing main sport for ${place.country}`);
  }

  const statCards = [
    { icon: "◉", label: "Air Quality (Avg AQI)", value: place.stats.aqi },
    { icon: "↗", label: "Life Expectancy", value: place.stats.lifeExpectancy },
    { icon: "▦", label: "Green Space / Person", value: place.stats.greenSpace },
    { icon: "$", label: "Cost of Living (Rent % of Income)", value: place.stats.costOfLiving },
    { icon: "⚠", label: "Major Hazards", value: place.stats.hazards },
    { icon: "🏆", label: "Main Sport (estimated)", value: mainSport }
  ];

  statsGrid.replaceChildren();
  statCards.forEach(stat => {
    const card = document.createElement("div");
    card.className = "city-stat";
    card.setAttribute("role", "listitem");

    const icon = document.createElement("span");
    icon.className = "city-stat-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = stat.icon;

    const copy = document.createElement("span");
    copy.className = "city-stat-copy";

    const label = document.createElement("span");
    label.className = "city-stat-label";
    label.textContent = stat.label;

    const value = document.createElement("strong");
    value.className = "city-stat-value";
    value.textContent = stat.value;

    copy.append(label, value);
    card.append(icon, copy);
    statsGrid.appendChild(card);
  });

  // Reset inputs
  scoreSlider.value = 50;
  sliderValue.textContent = "50";
  countryGuessInput.value = "";
  countryGuessInput.setCustomValidity("");
  submitBtn.disabled = false;
  nextBtn.disabled = false;
  guessPanel.classList.remove("hidden");
  resultPanel.classList.add("hidden");
}

// Award points for both score accuracy and the country guess.
submitBtn.addEventListener("click", () => {
  if (submitBtn.disabled) return;
  const userCountryGuess = countryGuessInput.value.trim();
  if (!userCountryGuess) {
    countryGuessInput.setCustomValidity("Enter a country guess.");
    countryGuessInput.reportValidity();
    return;
  }
  countryGuessInput.setCustomValidity("");
  submitBtn.disabled = true;

  const place = gameLocations[currentRound];
  const userScoreGuess = parseInt(scoreSlider.value, 10);
  const difference = Math.abs(place.actualScore - userScoreGuess);
  const liveabilityPoints = Math.max(0, 800 - difference * 12);
  const countryPoints =
    userCountryGuess.toLowerCase() === place.country.toLowerCase() ? 200 : 0;
  const roundPoints = liveabilityPoints + countryPoints;
  totalScore += roundPoints;

  // Update UI
  scoreDisplay.textContent = `Total Score: ${totalScore}`;
  playerRankDisplay.textContent = getPlayerRank(totalScore);
  document.getElementById("user-guess-display").textContent = `${userScoreGuess}/100`;
  document.getElementById("country-guess-display").textContent =
    `${userCountryGuess} → ${place.country}`;
  countryGuessInput.value = "";
  countryGuessInput.blur();
  document.getElementById("actual-score-display").textContent = `${place.actualScore}/100`;
  document.getElementById("round-points-display").textContent = `+${roundPoints}`;

  document.getElementById("geo-explanation").textContent =
    `${place.explanation} Points: ${liveabilityPoints}/800 for liveability and ${countryPoints}/200 for country.`;

  guessPanel.classList.add("hidden");
  resultPanel.classList.remove("hidden");

  if (currentRound === gameLocations.length - 1) {
    nextBtn.textContent = "See Final Results →";
  }
});

// Move to next round or end screen
nextBtn.addEventListener("click", () => {
  if (nextBtn.disabled) return;
  nextBtn.disabled = true;

  currentRound++;
  if (currentRound < gameLocations.length) {
    loadRound();
  } else {
    showEndScreen();
  }
});

function showEndScreen() {
  gameScreen.classList.add("hidden");
  endScreen.classList.remove("hidden");
  document.getElementById("final-score").textContent = totalScore;

  const maxPossibleScore = gameLocations.length * 1000;
  document.getElementById("final-rank").textContent = getPlayerRank(totalScore);
  const scorePercentage = Math.round((totalScore / maxPossibleScore) * 100);
  document.getElementById("rank-message").textContent =
    `You earned ${scorePercentage}% of the possible points across ${gameLocations.length} profiles.`;
}

function getPlayerRank(score) {
  const scorePercentage = score / (gameLocations.length * 1000);
  if (scorePercentage >= 0.8) return "Master Geographer";
  if (scorePercentage >= 0.5) return "Urban Planner";
  if (scorePercentage >= 0.25) return "Explorer";
  return "Novice";
}

function fisherYatesShuffle(locations) {
  const shuffledLocations = [...locations];
  for (let index = shuffledLocations.length - 1; index > 0; index--) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledLocations[index], shuffledLocations[randomIndex]] =
      [shuffledLocations[randomIndex], shuffledLocations[index]];
  }
  return shuffledLocations;
}

function shuffleLocations() {
  return fisherYatesShuffle(locationsData).slice(0, 5);
}

function startNewGame() {
  gameLocations = shuffleLocations();
  currentRound = 0;
  totalScore = 0;
  scoreDisplay.textContent = "Total Score: 0";
  playerRankDisplay.textContent = getPlayerRank(totalScore);
  nextBtn.textContent = "Next Location →";
  endScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  loadRound();
}

restartBtn.addEventListener("click", startNewGame);

startNewGame();
