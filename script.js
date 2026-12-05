let currentRound = 0;
let totalScore = 0;
let gameLocations = [];

// DOM Elements
const roundDisplay = document.getElementById("round-display");
const scoreDisplay = document.getElementById("score-display");
const playerRankDisplay = document.getElementById("player-rank-display");
const cityNameDisplay = document.getElementById("city-name-display");
const statsGrid = document.getElementById("stats-grid");
const poolCount = document.getElementById("pool-count");

const scoreSlider = document.getElementById("score-slider");
const sliderValue = document.getElementById("slider-value");
const submitBtn = document.getElementById("submit-btn");

const guessPanel = document.getElementById("guess-panel");
const resultPanel = document.getElementById("result-panel");
const nextBtn = document.getElementById("next-btn");

const gameScreen = document.getElementById("game-screen");
const endScreen = document.getElementById("end-screen");
const restartBtn = document.getElementById("restart-btn");

// Update slider number live
scoreSlider.addEventListener("input", () => {
  sliderValue.textContent = scoreSlider.value;
});

// Load a round
function loadRound() {
  const place = gameLocations[currentRound];
  roundDisplay.textContent = `Round: ${currentRound + 1} / ${gameLocations.length}`;
  poolCount.textContent = String(locationsData.length);
  cityNameDisplay.textContent = getCityName(place);

  if (!place.stats) {
    throw new Error(`Missing city statistics: ${place.name}`);
  }

  const statCards = [
    { icon: "◉", label: "Air Quality (Avg AQI)", value: `${Math.round(place.stats.aqi)} AQI (${getAqiDescription(place.stats.aqi)})` },
    { icon: "↗", label: "Life Expectancy", value: `${place.stats.lifeExpectancy.toFixed(1)} yrs` },
    { icon: "▦", label: "Green Space / Person", value: `${Math.round(place.stats.greenSpace)} m²` },
    { icon: "$", label: "Cost of Living (Rent % of Income)", value: `${Math.round(place.stats.costOfLiving)}% of income` },
    { icon: "⚠", label: "Major Hazards (Last 50 Yrs)", value: `${place.stats.hazards} ${place.stats.hazards === 1 ? "event" : "events"}` }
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
  document.getElementById("global-rank-display").textContent = "";
  guessPanel.classList.remove("hidden");
  resultPanel.classList.add("hidden");
}

function getAqiDescription(aqi) {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Unhealthy for sensitive groups";
  if (aqi <= 200) return "Unhealthy";
  if (aqi <= 300) return "Very unhealthy";
  return "Hazardous";
}

// Award points based only on score accuracy.
submitBtn.addEventListener("click", () => {
  const place = gameLocations[currentRound];
  const userScoreGuess = parseInt(scoreSlider.value, 10);
  const difference = Math.abs(place.actualScore - userScoreGuess);
  const roundPoints = Math.max(0, 1000 - difference * 15);
  const rankMatch = place.name.match(/\(Rank #(\d+)\)$/);
  if (!rankMatch) {
    throw new Error(`Missing global rank in location name: ${place.name}`);
  }
  totalScore += roundPoints;

  // Update UI
  scoreDisplay.textContent = `Total Score: ${totalScore}`;
  playerRankDisplay.textContent = getPlayerRank(totalScore);
  document.getElementById("actual-place-name").textContent = getCityName(place);
  document.getElementById("user-guess-display").textContent = `${userScoreGuess}/100`;
  document.getElementById("actual-score-display").textContent = `${place.actualScore}/100`;
  document.getElementById("global-rank-display").textContent = `#${rankMatch[1]} / 173`;
  document.getElementById("round-points-display").textContent = `+${roundPoints}`;

  document.getElementById("geo-explanation").textContent = place.explanation;

  guessPanel.classList.add("hidden");
  resultPanel.classList.remove("hidden");

  if (currentRound === gameLocations.length - 1) {
    nextBtn.textContent = "See Final Results →";
  }
});

// Move to next round or end screen
nextBtn.addEventListener("click", () => {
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
    `You earned ${scorePercentage}% of the possible points across ${gameLocations.length} cities.`;
}

function getPlayerRank(score) {
  const scorePercentage = score / (gameLocations.length * 1000);
  if (scorePercentage >= 0.8) return "Master Geographer";
  if (scorePercentage >= 0.5) return "Urban Planner";
  if (scorePercentage >= 0.25) return "Explorer";
  return "Novice";
}

function getCityName(place) {
  return place.name.replace(/\s+\(Rank #\d+\)$/, "");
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
  const highScoring = fisherYatesShuffle(
    locationsData.filter(location => location.actualScore >= 80)
  ).slice(0, 2);
  const midTier = fisherYatesShuffle(
    locationsData.filter(location => location.actualScore >= 60 && location.actualScore < 80)
  ).slice(0, 2);
  const lowScoring = fisherYatesShuffle(
    locationsData.filter(location => location.actualScore < 60)
  ).slice(0, 1);
  return fisherYatesShuffle([...highScoring, ...midTier, ...lowScoring]);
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
