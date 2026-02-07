const fs = require("fs");
const csv = require("csv-parser");

function workoutCalculator(filePath) {
  return new Promise((resolve, reject) => {
    const workouts = [];

    fs.createReadStream(filePath)
      .on("error", (err) => {
        reject("Error reading workout file: " + err.message);
      })
      .pipe(csv())
      .on("data", (row) => {
        workouts.push(row);
      })
      .on("end", () => {
        try {
          let totalMinutes = 0;

          for (let i = 0; i < workouts.length; i++) {
            totalMinutes += Number(workouts[i].duration);
          }

          resolve({
            totalWorkouts: workouts.length,
            totalMinutes: totalMinutes
          });
        } catch (error) {
          reject("Error processing workout data: " + error.message);
        }
      });
  });
}

module.exports = { workoutCalculator };
