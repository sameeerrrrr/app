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
const matches=[
{id:1,sport:'Cricket',status:'Live',league:'Premier Cup',time:'18 Nov • 2nd Innings',team1:'Nepal',code1:'NEP',score1:'142/4',team2:'Hong Kong',code2:'HKG',score2:'138/8',note:'Nepal need 12 runs in 10 balls'},
{id:2,sport:'Football',status:'Live',league:'ANFA League',time:'18 Nov • 67\'',team1:'Lalitpur City',code1:'LPC',score1:'2',team2:'Church Boys',code2:'CBU',score2:'1',note:'Second half • Lalitpur City leads'},
{id:3,sport:'Volleyball',status:'Upcoming',league:'National League',time:'19 Nov • 6:30 PM',team1:'Nepal Police',code1:'NPC',score1:'—',team2:'Nepal Army',code2:'ARM',score2:'—',note:'Dasharath Stadium, Kathmandu'},
{id:4,sport:'Basketball',status:'Completed',league:'Kathmandu Cup',time:'17 Nov • Final',team1:'Kathmandu Kings',code1:'KTM',score1:'74',team2:'Pokhara Waves',code2:'PKH',score2:'69',note:'Kathmandu Kings won'},
{id:5,sport:'Cricket',status:'Upcoming',league:'International T20',time:'21 Nov • 1:00 PM',team1:'Nepal',code1:'NEP',score1:'—',team2:'Oman',code2:'OMA',score2:'—',note:'Match starts in 3 days'},
{id:6,sport:'Kabaddi',status:'Completed',league:'National Kabaddi',time:'16 Nov • Final',team1:'Gandaki Raiders',code1:'GND',score1:'38',team2:'Province 2',code2:'P2',score2:'34',note:'Gandaki Raiders won'},
{id:7,sport:'Football',status:'Upcoming',league:'Women’s League',time:'20 Nov • 4:00 PM',team1:'APF Women',code1:'APF',score1:'—',team2:'Narayani',code2:'NAR',score2:'—',note:'ANFA Complex'}
];
let selectedSport='All',selectedStatus='All';
const matchesEl=document.querySelector('#matches'),matchCount=document.querySelector('#matchCount'),feedTitle=document.querySelector('#feedTitle'),liveCount=document.querySelector('#liveCount');
const liveMatches=matches.filter(m=>m.status==='Live').length;liveCount.textContent=`${liveMatches} matches live`;
function render(){const q=document.querySelector('#searchInput').value.toLower.trim().toLower;const filtered=matches.filter(m=>(selectedSport==='All'||m.sport===selectedSport)&&(selectedStatus==='All'||m.status===selectedStatus)&&(`${m.team1} ${m.team2} ${m.sport}`.toLowerCase().includes(q)));matchesEl.innerHTML='';matchCount.textContent=`${filtered.length} match${filtered.length===1?'':'es'}`;feedTitle.textContent=selectedSport==='All'?'Latest Matches':`${selectedSport} Matches`;if(!filtered.length){matchesEl.innerHTML='<p>No matches found.</p>';return}filtered.forEach(match=>{const card=document.createElement('article');card.className='match-card';card.innerHTML=`<div class="match-head"><span>${match.sport} • ${match.league}</span><span class="status ${match.status}">${match.status}</span></div><div class="match-body"><div class="team"><div class="team-name"><span class="team-logo">${match.code1}</span><span>${match.team1}</span></div><span class="score">${match.score1}</span></div><div class="team"><div class="team-name"><span class="team-logo">${match.code2}</span><span>${match.team2}</span></div><span class="score">${match.score2}</span></div></div><div class="match-foot">${match.time} • ${match.note}</div>`;card.addEventListener('click',()=>openDialog(match));matchesEl.append(card)})}
function openDialog(match){document.querySelector('#dialogContent').innerHTML=`<span class="status ${match.status}">${match.status}</span><h2>${match.sport} • ${match.league}</h2><div class="dialog-team">${match.team1} <span>vs</span> ${match.team2}</div><div class="dialog-score">${match.score1} — ${match.score2}</div><p>${match.note}</p><p>${match.time}</p>`;document.querySelector('#matchDialog').showModal()}
document.querySelector('#sportsNav').addEventListener('click',e=>{if(e.target.tagName==='BUTTON'){document.querySelectorAll('#sportsNav button').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');selectedSport=e.target.dataset.sport;render()}});
document.querySelector('#statusFilters').addEventListener('click',e=>{if(e.target.tagName==='BUTTON'){document.querySelectorAll('#statusFilters button').forEach(b=>b.classList.remove('active'));e.target.classList.add('active');selectedStatus=e.target.dataset.status;render()}});
document.querySelector('#searchInput').addEventListener('input',render);document.querySelector('#searchButton').addEventListener('click',()=>document.querySelector('#searchBox').classList.toggle('open'));document.querySelector('#dialogClose').addEventListener('click',()=>document.querySelector('#matchDialog').close());
const drawer=document.querySelector('#drawer'),overlay=document.querySelector('#overlay');document.querySelector('#menuButton').addEventListener('click',()=>{drawer.classList.add('open');overlay.classList.add('open');drawer.setAttribute('aria-hidden','false')});function closeDrawer(){drawer.classList.remove('open');overlay.classList.remove('open');drawer.setAttribute('aria-hidden','true')}document.querySelector('#closeDrawer').addEventListener('click',closeDrawer);overlay.addEventListener('click',closeDrawer);render();

