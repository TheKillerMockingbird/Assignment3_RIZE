const fs = require("fs");

function healthMetricsCounter(filePath) {
  return new Promise((resolve, reject) => {
    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) {
        reject("Error reading health file: " + err.message);
        return;
      }

      try {
        const jsonData = JSON.parse(data);

        if (!Array.isArray(jsonData.metrics)) {
          throw new Error("Invalid JSON structure: metrics not found");
        }

        resolve(jsonData.metrics.length);
      } catch (error) {
        reject("Error processing health data: " + error.message);
      }
    });
  });
}

module.exports = { healthMetricsCounter };
