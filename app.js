// Application orchestration layer
// This module coordinates all other modules and handles the application flow

// Initialize the application when the DOM is ready
document.addEventListener('DOMContentLoaded', initApp);

function initApp() {
  // Initialize UI elements
  initElements();

  // Get filter options from data and render filters
  const filterOptions = getFilterOptions();
  renderFilters(filterOptions);

  // Set up event listeners
  setupEventListeners();

  // Update initial count
  updateCount();
}

// Set up all event listeners
function setupEventListeners() {
  // Cuisine filter change
  const cuisineFilter = document.getElementById('cuisine-filter');
  if (cuisineFilter) {
    cuisineFilter.addEventListener('change', handleCuisineChange);
  }

  // Price filter buttons
  const priceButtons = document.querySelectorAll('.price-btn');
  priceButtons.forEach(btn => {
    btn.addEventListener('click', () => handlePriceChange(btn));
  });

  // Distance filter buttons
  const distanceButtons = document.querySelectorAll('.distance-btn');
  distanceButtons.forEach(btn => {
    btn.addEventListener('click', () => handleDistanceChange(btn));
  });

  // Clear filters button
  const clearFiltersBtn = document.getElementById('clear-filters');
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', handleClearFilters);
  }

  // Decide button
  const decideBtn = document.getElementById('decide-btn');
  if (decideBtn) {
    decideBtn.addEventListener('click', handleDecide);
  }

  // Reroll button
  const rerollBtn = document.getElementById('reroll-btn');
  if (rerollBtn) {
    rerollBtn.addEventListener('click', handleDecide);
  }
}

// Handle cuisine filter change
function handleCuisineChange(event) {
  setFilter('cuisine', event.target.value);
  updateCount();
  clearDisplay();
}

// Handle price filter change
function handlePriceChange(btn) {
  const value = btn.dataset.value;
  setFilter('priceRange', value);
  updateFilterButton(document.querySelectorAll('.price-btn'), value);
  updateCount();
  clearDisplay();
}

// Handle distance filter change
function handleDistanceChange(btn) {
  const value = btn.dataset.value;
  setFilter('distance', value);
  updateFilterButton(document.querySelectorAll('.distance-btn'), value);
  updateCount();
  clearDisplay();
}

// Handle clear filters
function handleClearFilters() {
  clearFilters();
  resetFilterButtons();
  updateCount();
  clearDisplay();
}

// Handle decide button click
function handleDecide() {
  // Get all restaurants
  const allRestaurants = getAllRestaurants();

  // Apply current filters
  const filteredRestaurants = applyFilters(allRestaurants);

  // Select a random restaurant
  const selected = selectRandom(filteredRestaurants);

  // Display the result
  displayResult(selected);
}

// Update the options count based on current filters
function updateCount() {
  const allRestaurants = getAllRestaurants();
  const filteredRestaurants = applyFilters(allRestaurants);
  updateOptionsCount(filteredRestaurants.length);
}
