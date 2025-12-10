// Restaurant data storage
// This module provides the hardcoded restaurant data and data access methods

const restaurants = [
  {
    id: 1,
    name: "Taco Haven",
    cuisine: "Mexican",
    priceRange: "$",
    distance: "near",
    description: "Authentic street tacos and fresh salsas"
  },
  {
    id: 2,
    name: "Pasta Paradise",
    cuisine: "Italian",
    priceRange: "$$",
    distance: "medium",
    description: "Handmade pasta and classic Italian dishes"
  },
  {
    id: 3,
    name: "Sushi Master",
    cuisine: "Japanese",
    priceRange: "$$$",
    distance: "far",
    description: "Fresh sushi and traditional Japanese cuisine"
  },
  {
    id: 4,
    name: "The Burger Joint",
    cuisine: "American",
    priceRange: "$",
    distance: "near",
    description: "Juicy burgers and crispy fries"
  },
  {
    id: 5,
    name: "Mediterranean Grill",
    cuisine: "Mediterranean",
    priceRange: "$$",
    distance: "medium",
    description: "Fresh mezze, kebabs, and grilled specialties"
  },
  {
    id: 6,
    name: "Thai Spice",
    cuisine: "Thai",
    priceRange: "$",
    distance: "near",
    description: "Authentic Thai curries and pad thai"
  },
  {
    id: 7,
    name: "Steakhouse Supreme",
    cuisine: "American",
    priceRange: "$$$",
    distance: "far",
    description: "Premium cuts and fine dining experience"
  },
  {
    id: 8,
    name: "Pho House",
    cuisine: "Vietnamese",
    priceRange: "$",
    distance: "medium",
    description: "Traditional pho and Vietnamese specialties"
  },
  {
    id: 9,
    name: "Pizza Palace",
    cuisine: "Italian",
    priceRange: "$",
    distance: "near",
    description: "New York-style pizza by the slice"
  },
  {
    id: 10,
    name: "Indian Spice Garden",
    cuisine: "Indian",
    priceRange: "$$",
    distance: "medium",
    description: "Flavorful curries and tandoori specialties"
  },
  {
    id: 11,
    name: "El Mariachi",
    cuisine: "Mexican",
    priceRange: "$$",
    distance: "far",
    description: "Upscale Mexican with craft margaritas"
  },
  {
    id: 12,
    name: "Dim Sum Delight",
    cuisine: "Chinese",
    priceRange: "$$",
    distance: "medium",
    description: "Traditional dim sum and Cantonese dishes"
  },
  {
    id: 13,
    name: "Greek Taverna",
    cuisine: "Mediterranean",
    priceRange: "$",
    distance: "near",
    description: "Greek salads, gyros, and souvlaki"
  },
  {
    id: 14,
    name: "Ramen Station",
    cuisine: "Japanese",
    priceRange: "$",
    distance: "near",
    description: "Rich broth ramen bowls and appetizers"
  },
  {
    id: 15,
    name: "BBQ Pit",
    cuisine: "American",
    priceRange: "$$",
    distance: "medium",
    description: "Slow-smoked meats and classic sides"
  },
  {
    id: 16,
    name: "Bistro Français",
    cuisine: "French",
    priceRange: "$$$",
    distance: "far",
    description: "Classic French cuisine and wine selection"
  },
  {
    id: 17,
    name: "Curry Express",
    cuisine: "Indian",
    priceRange: "$",
    distance: "near",
    description: "Quick curry bowls and naan bread"
  },
  {
    id: 18,
    name: "Seoul Kitchen",
    cuisine: "Korean",
    priceRange: "$$",
    distance: "medium",
    description: "Korean BBQ and bibimbap"
  },
  {
    id: 19,
    name: "Tapas Bar",
    cuisine: "Mediterranean",
    priceRange: "$$",
    distance: "far",
    description: "Spanish tapas and sangria"
  },
  {
    id: 20,
    name: "Sandwich Shop",
    cuisine: "American",
    priceRange: "$",
    distance: "near",
    description: "Fresh sandwiches and salads"
  },
  {
    id: 21,
    name: "Poke Bowl",
    cuisine: "Hawaiian",
    priceRange: "$",
    distance: "near",
    description: "Fresh poke bowls with custom toppings"
  },
  {
    id: 22,
    name: "Ethiopian Feast",
    cuisine: "Ethiopian",
    priceRange: "$$",
    distance: "far",
    description: "Traditional Ethiopian platters and injera"
  },
  {
    id: 23,
    name: "Noodle Bar",
    cuisine: "Chinese",
    priceRange: "$",
    distance: "near",
    description: "Hand-pulled noodles and dumplings"
  },
  {
    id: 24,
    name: "Trattoria Italiana",
    cuisine: "Italian",
    priceRange: "$$$",
    distance: "far",
    description: "Authentic Italian fine dining"
  },
  {
    id: 25,
    name: "Falafel Stop",
    cuisine: "Mediterranean",
    priceRange: "$",
    distance: "near",
    description: "Fresh falafel wraps and hummus"
  }
];

// Get all restaurants
function getAllRestaurants() {
  return restaurants;
}

// Get unique filter options from the restaurant data
function getFilterOptions() {
  const cuisines = [...new Set(restaurants.map(r => r.cuisine))].sort();
  const priceRanges = ["$", "$$", "$$$"];
  const distances = ["near", "medium", "far"];

  return {
    cuisines,
    priceRanges,
    distances
  };
}

// Get restaurant by ID
function getRestaurantById(id) {
  return restaurants.find(r => r.id === id);
}
