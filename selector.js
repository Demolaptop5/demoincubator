// Random selection logic with history tracking
// This module handles the random selection algorithm

// History of recently selected restaurant IDs (to avoid repetition)
let selectionHistory = [];
const MAX_HISTORY_SIZE = 3;

// Select a random restaurant from the provided list
function selectRandom(restaurants) {
  // Handle edge cases
  if (!restaurants || restaurants.length === 0) {
    return null;
  }

  if (restaurants.length === 1) {
    return restaurants[0];
  }

  // Filter out recently selected restaurants if possible
  const availableRestaurants = restaurants.filter(
    restaurant => !selectionHistory.includes(restaurant.id)
  );

  // Use available pool if it has options, otherwise use full list
  const selectionPool = availableRestaurants.length > 0
    ? availableRestaurants
    : restaurants;

  // Random selection
  const randomIndex = Math.floor(Math.random() * selectionPool.length);
  const selected = selectionPool[randomIndex];

  // Add to history
  addToHistory(selected.id);

  return selected;
}

// Add a restaurant ID to the selection history
function addToHistory(restaurantId) {
  selectionHistory.push(restaurantId);

  // Keep history size limited
  if (selectionHistory.length > MAX_HISTORY_SIZE) {
    selectionHistory.shift(); // Remove oldest entry
  }
}

// Clear the selection history
function clearHistory() {
  selectionHistory = [];
}

// Get the current selection history
function getHistory() {
  return [...selectionHistory];
}
