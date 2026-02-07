require("dotenv").config();

const { workoutCalculator } = require("./workoutReader");
const { healthMetricsCounter } = require("./healthReader");

async function processFiles() {
  try {
    const userName = process.env.USER_NAME;
    const weeklyGoal = Number(process.env.WEEKLY_GOAL);

    console.log(`Processing data for: ${userName}`);
    console.log("Reading workout data...");

    const workoutData = await workoutCalculator("./data/workouts.csv");

    console.log(`Total workouts: ${workoutData.totalWorkouts}`);
    console.log(`Total minutes: ${workoutData.totalMinutes}`);

    console.log("Reading health data...");
    const healthCount = await healthMetricsCounter("./data/health-metrics.json");

    console.log(`Total health entries: ${healthCount}`);

    console.log("\n=== SUMMARY ===");
    console.log(`Workouts found: ${workoutData.totalWorkouts}`);
    console.log(`Total workout minutes: ${workoutData.totalMinutes}`);
    console.log(`Health entries found: ${healthCount}`);
    console.log(`Weekly goal: ${weeklyGoal} minutes`);

    if (workoutData.totalMinutes >= weeklyGoal) {
      console.log(`Congratulations ${userName}! You have exceeded your weekly goal!`);
    } else {
      console.log(
        `Keep going ${userName}! You need ${
          weeklyGoal - workoutData.totalMinutes
        } more minutes to reach your goal.`
      );
    }
  } catch (error) {
    console.error("Error processing files:", error);
  }
}

processFiles();
