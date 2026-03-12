const trackerList = require("./trackerList.json");

function detectTrackers(requests) {

  let detected = [];

  requests.forEach(req => {

    trackerList.forEach(tracker => {

      if (req.includes(tracker)) {
        detected.push(tracker);
      }

    });

  });

  return [...new Set(detected)];
}

module.exports = detectTrackers;
/*What this module does

Reads network requests

Matches them against known trackers

Returns detected trackers*/
