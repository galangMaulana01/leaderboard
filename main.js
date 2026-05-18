const json = {
  "status": "success",
  "data": {
    "league": "Premier League",
    "season": "2025-26",
    "leaderboard": [
      { "rank": 1, "club": "Arsenal", "points": 80},
      { "rank": 2, "club": "Manchester United", "points": 79},
      { "rank": 3, "club": "Liverpool", "points": 75},
      { "rank": 4, "club": "Chelsea", "points": 74},
      { "rank": 5, "club": "Manchester City", "points": 72}
    ]
  }
}

const api = json["data"]
const leaderboard = api["leaderboard"]

const league = document.getElementById("league").textContent = api["league"]
const seasonGame = document.getElementById("seasonGame").textContent = api["season"]
const table = document.getElementById("table")

for (let i = 0 ; i < leaderboard.length; i++) {
  const card = document.createElement("tbody")
  let rank = leaderboard[i]["rank"]
  let club = leaderboard[i]["club"]
  let points = leaderboard[i]["points"]

  card.innerHTML = 
  `<tr class="border-y border-gray-300/10">
      <td class="text-center">${rank}</td>
      <td>${club}</td>
      <td class="text-center">${points}</td>
   </tr>` 
  table.append(card)
}
