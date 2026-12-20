
const RESULTS_KEY = "pulse-hunt-results";

export function readResults() {
  try {
    const results = JSON.parse(window.localStorage.getItem(RESULTS_KEY));

    if (
      results &&
      Number.isSafeInteger(results.finalScore) &&
      Number.isSafeInteger(results.personalBest) &&
      results.finalScore >= 0 &&
      results.personalBest >= results.finalScore
    ) {
      return results;
    }
  } catch {
    // Storage can be unavailable or contain invalid JSON.
  }

  return null;
}

export function saveResults(results) {
  try {
    window.localStorage.setItem(RESULTS_KEY, JSON.stringify(results));
  } catch {
    // The app can still display the result it holds in memory.
  }
}
