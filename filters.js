// Filter logic and state management
// This module manages filter state and applies filtering logic

// Current filter state
let currentFilters = {
  cuisine: 'all',
  priceRange: 'all',
  distance: 'all'
};

// Set a specific filter
function setFilter(filterType, value) {
  if (currentFilters.hasOwnProperty(filterType)) {
    currentFilters[filterType] = value;
  }
}

// Clear all filters
function clearFilters() {
  currentFilters = {
    cuisine: 'all',
    priceRange: 'all',
    distance: 'all'
  };
}

// Get current active filters
function getActiveFilters() {
  return { ...currentFilters };
}

// Apply filters to restaurant list
function applyFilters(restaurants) {
  return restaurants.filter(restaurant => {
    // Check cuisine filter
    if (currentFilters.cuisine !== 'all') {
      if (restaurant.cuisine !== currentFilters.cuisine) {
        return false;
      }
    }

    // Check price range filter
    if (currentFilters.priceRange !== 'all') {
      if (restaurant.priceRange !== currentFilters.priceRange) {
        return false;
      }
    }

    // Check distance filter
    if (currentFilters.distance !== 'all') {
      if (restaurant.distance !== currentFilters.distance) {
        return false;
      }
    }

    // Restaurant passed all active filters
    return true;
  });
}

// Check if any filters are active
function hasActiveFilters() {
  return currentFilters.cuisine !== 'all' ||
         currentFilters.priceRange !== 'all' ||
         currentFilters.distance !== 'all';
}
