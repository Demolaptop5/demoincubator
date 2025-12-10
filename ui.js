// UI and DOM manipulation
// This module handles all display updates and user interface rendering

// DOM element cache (initialized after DOM loads)
let elements = {};

// Initialize DOM element references
function initElements() {
  elements = {
    cuisineFilter: document.getElementById('cuisine-filter'),
    priceFilter: document.querySelectorAll('.price-btn'),
    distanceFilter: document.querySelectorAll('.distance-btn'),
    clearFiltersBtn: document.getElementById('clear-filters'),
    decideBtn: document.getElementById('decide-btn'),
    rerollBtn: document.getElementById('reroll-btn'),
    optionsCount: document.getElementById('options-count'),
    resultCard: document.getElementById('result-card'),
    resultName: document.getElementById('result-name'),
    resultCuisine: document.getElementById('result-cuisine'),
    resultPrice: document.getElementById('result-price'),
    resultDistance: document.getElementById('result-distance'),
    resultDescription: document.getElementById('result-description'),
    noResults: document.getElementById('no-results')
  };
}

// Render filter controls with options from data
function renderFilters(filterOptions) {
  // Populate cuisine dropdown
  if (elements.cuisineFilter) {
    elements.cuisineFilter.innerHTML = '<option value="all">All Cuisines</option>';
    filterOptions.cuisines.forEach(cuisine => {
      const option = document.createElement('option');
      option.value = cuisine;
      option.textContent = cuisine;
      elements.cuisineFilter.appendChild(option);
    });
  }
}

// Update the options counter
function updateOptionsCount(count) {
  if (elements.optionsCount) {
    elements.optionsCount.textContent = `${count} places match your criteria`;
  }
}

// Display the selected restaurant result
function displayResult(restaurant) {
  if (!restaurant) {
    showNoResults();
    return;
  }

  // Hide no results message
  if (elements.noResults) {
    elements.noResults.style.display = 'none';
  }

  // Update result card content
  if (elements.resultName) {
    elements.resultName.textContent = restaurant.name;
  }

  if (elements.resultCuisine) {
    elements.resultCuisine.textContent = restaurant.cuisine;
  }

  if (elements.resultPrice) {
    elements.resultPrice.textContent = restaurant.priceRange;
  }

  if (elements.resultDistance) {
    elements.resultDistance.textContent = capitalizeFirst(restaurant.distance);
  }

  if (elements.resultDescription) {
    elements.resultDescription.textContent = restaurant.description;
  }

  // Show result card with animation
  if (elements.resultCard) {
    elements.resultCard.style.display = 'block';
    // Trigger reflow to restart animation
    elements.resultCard.classList.remove('show');
    void elements.resultCard.offsetWidth;
    elements.resultCard.classList.add('show');
  }

  // Show reroll button
  if (elements.rerollBtn) {
    elements.rerollBtn.style.display = 'inline-block';
  }
}

// Show no results message
function showNoResults() {
  // Hide result card
  if (elements.resultCard) {
    elements.resultCard.style.display = 'none';
  }

  // Hide reroll button
  if (elements.rerollBtn) {
    elements.rerollBtn.style.display = 'none';
  }

  // Show no results message
  if (elements.noResults) {
    elements.noResults.style.display = 'block';
  }
}

// Clear the result display
function clearDisplay() {
  if (elements.resultCard) {
    elements.resultCard.style.display = 'none';
    elements.resultCard.classList.remove('show');
  }

  if (elements.rerollBtn) {
    elements.rerollBtn.style.display = 'none';
  }

  if (elements.noResults) {
    elements.noResults.style.display = 'none';
  }
}

// Update active state for filter buttons
function updateFilterButton(buttons, value) {
  buttons.forEach(btn => {
    if (btn.dataset.value === value) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// Reset all filters to default state
function resetFilterButtons() {
  // Reset cuisine dropdown
  if (elements.cuisineFilter) {
    elements.cuisineFilter.value = 'all';
  }

  // Reset price buttons
  if (elements.priceFilter) {
    updateFilterButton(elements.priceFilter, 'all');
  }

  // Reset distance buttons
  if (elements.distanceFilter) {
    updateFilterButton(elements.distanceFilter, 'all');
  }
}

// Helper function to capitalize first letter
function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
