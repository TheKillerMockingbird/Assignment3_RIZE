// Test your workoutReader.js module here
const { workoutCalculator } = require("../workoutReader");

describe("workoutCalculator", () => {
  test("reads valid CSV and returns correct totals", async () => {
    const result = await workoutCalculator("./data/workouts.csv");

    expect(result).toHaveProperty("totalWorkouts");
    expect(result).toHaveProperty("totalMinutes");

    expect(result.totalWorkouts).toBe(10);
    expect(result.totalMinutes).toBe(330);
  });

  test("throws an error when CSV file is missing", async () => {
    await expect(
      workoutCalculator("./data/missing.csv")
    ).rejects.toMatch(/Error reading workout file/);
  });
});
