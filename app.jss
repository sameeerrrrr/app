const matches = {
  Cricket: [
    {
      teams: "Nepal vs Hong Kong",
      score: "Nepal: 164/6",
      status: "Match completed"
    }
  ],
  Football: [
    {
      teams: "Nepal vs Bhutan",
      score: "Nepal 2–0 Bhutan",
      status: "Full time"
    }
  ],
  Basketball: [
    {
      teams: "Kathmandu Kings vs Pokhara Waves",
      score: "Kathmandu 74–69 Pokhara",
      status: "Final"
    }
  ],
  Volleyball: [
    {
      teams: "Nepal Police vs Nepal Army",
      score: "Police 3–1 Army",
      status: "Match completed"
    }
  ]
};

const sportTitle = document.querySelector("#sport-title");
const matchesContainer = document.querySelector("#matches");
const sportButtons = document.querySelectorAll(".sport-button");

function showMatches(sport) {
  sportTitle.textContent = sport;
  matchesContainer.textContent = "";

  sportButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.sport === sport);
  });

  matches[sport].forEach((match) => {
    const card = document.createElement("article");
    card.className = "match";

    const teams = document.createElement("h3");
    teams.textContent = match.teams;

    const score = document.createElement("p");
    score.textContent = match.score;

    const status = document.createElement("span");
    status.className = "status";
    status.textContent = match.status;

    card.append(teams, score, status);
    matchesContainer.append(card);
  });
}

sportButtons.forEach((button) => {
  button.addEventListener("click", () => {
    showMatches(button.dataset.sport);
  });
});

showMatches("Cricket");
