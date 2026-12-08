// src/components/LogMeals.jsx
import { useState } from 'react';
import MealCard from './MealCard';
import MealModal from './MealModal';

function LogMeals({ loggedMeals, onAddMeal, onRemoveMeal }) {
  // State to track which category's modal is open (for adding)
  const [activeModal, setActiveModal] = useState(null);
  // State to track if we are viewing a logged meal (for the 3 dots)
  const [viewingMeal, setViewingMeal] = useState(null);

  const categories = [
    { id: 'breakfast', title: 'Breakfast', icon: '/eats icons and images/breakfast-icon.png' },
    { id: 'lunch', title: 'Lunch', icon: '/eats icons and images/lunch-icon.png' },
    { id: 'dinner', title: 'Dinner', icon: '/eats icons and images/dinner-icon.png' }
  ];

  // Opens the modal specifically for a logged meal
  const handleViewLoggedMeal = (category, meal, index) => {
    setViewingMeal({ category, meal, index });
  };

  return (
    <div>
      <h2 className="text-lg font-bold text-white mb-4 text-center">Log your meals for the day</h2>
      
     <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {categories.map((cat) => (
        <div key={cat.id} className="bg-gray-100 rounded-2xl shadow-md mb-4 overflow-hidden">
          
          <div className="flex justify-between items-center p-3 border-b-2 border-green-700">
            <div className="flex items-center gap-2">
              <img src={cat.icon} alt={cat.title} className="w-8 h-8 object-contain" />
              <h3 className="font-bold text-green-700 text-lg">{cat.title}</h3>
            </div>
            <button 
              onClick={() => setActiveModal(cat.id)}
              className="text-green-700 text-2xl font-bold hover:text-green-900"
            >
              +
            </button>
          </div>

          <div className="p-3 bg-gray-200 min-h-[80px]">
            {loggedMeals[cat.id].length === 0 ? (
              <p className="text-gray-500 text-sm italic text-center mt-3">No meals logged yet.</p>
            ) : (
              loggedMeals[cat.id].map((meal, index) => (
                <MealCard 
                  key={index} 
                  name={`${meal.quantity}x ${meal.name}`} 
                  calories={meal.calories * meal.quantity} 
                  image={meal.image} 
                  onView={() => handleViewLoggedMeal(cat.id, meal, index)}
                />
              ))
            )}
          </div>

        </div>
      ))}

      {/* Render Modal for Adding a New Meal */}
      {activeModal && (
        <MealModal 
          category={activeModal} 
          onClose={() => setActiveModal(null)} 
          onAddMeal={onAddMeal} 
        />
      )}

      {/* Render Modal for Viewing/Removing a Logged Meal */}
      {viewingMeal && (
        <MealModal 
          category={viewingMeal.category}
          viewingMeal={viewingMeal.meal}
          onClose={() => setViewingMeal(null)}
          onRemoveMeal={() => onRemoveMeal(viewingMeal.category, viewingMeal.index)}
        />
      )}
      </div>
    </div>
  );
}

export default LogMeals;