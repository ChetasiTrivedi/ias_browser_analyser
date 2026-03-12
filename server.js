const express = require("express");
const cors = require("cors");

const scanWebsite = require("./scanner");
const detectTrackers = require("./trackerDetector");
const calculateRisk = require("./riskAnalyzer");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/scan", async (req, res) => {

  try {

    const { url } = req.body;

    const scanData = await scanWebsite(url);

    const trackers = detectTrackers(scanData.requests);

    const risk = calculateRisk(trackers, scanData.cookies);

    res.json({
      url,
      trackers,
      cookieCount: scanData.cookies.length,
      riskScore: risk.score,
      riskLevel: risk.level
    });

  } catch (err) {

    res.status(500).json({
      error: "Scanning failed"
    });

  }

});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
