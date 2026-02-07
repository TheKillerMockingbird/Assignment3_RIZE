const { healthMetricsCounter } = require("../healthReader");

describe("healthMetricsCounter", () => {
  test("reads valid JSON and returns total health entries", async () => {
    const result = await healthMetricsCounter("./data/health-metrics.json");

    expect(result).toBe(8);
  });

  test("throws an error when JSON file is missing", async () => {
    await expect(
      healthMetricsCounter("./data/missing.json")
    ).rejects.toMatch(/Error reading health file/);
  });
});
