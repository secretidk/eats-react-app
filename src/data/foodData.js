// src/data/foodData.js

// Database of available meals and their nutritional information
export const foodDatabase = {
  chickenjoy: { 
    id: 'chickenjoy', 
    name: 'Chickenjoy', 
    calories: 280, 
    fats: 18,
    protein: 16, 
    satFat: 4,
    sodium: 750, 
    image: '/eats icons and images/chickenjoy.png', 
    serving: 'per piece (85g)' 
  },
  adobo: { 
    id: 'adobo', 
    name: 'Chicken Adobo', 
    calories: 410, 
    fats: 14,
    protein: 32, 
    satFat: 3,
    sodium: 1100, 
    image: '/eats icons and images/adobo.png', 
    serving: 'per bowl (200g)' 
  },
  egg: { 
    id: 'egg', 
    name: 'Boiled Egg', 
    calories: 70, 
    fats: 5,
    protein: 6, 
    satFat: 1.5,
    sodium: 65, 
    image: '/eats icons and images/egg.png', 
    serving: 'per piece (50g)' 
  }
};