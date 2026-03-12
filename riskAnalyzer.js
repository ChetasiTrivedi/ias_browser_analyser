function calculateRisk(trackers, cookies) {

  let score = 0;

  score += trackers.length * 10;
  score += cookies.length * 2;

  if (score > 100) score = 100;

  let level = "Low";

  if (score > 60) level = "High";
  else if (score > 30) level = "Medium";

  return {
    score,
    level
  };
}

module.exports = calculateRisk;
/*
Risk Factors
Factor	Impact
Trackers	High
Cookies	Medium*/

