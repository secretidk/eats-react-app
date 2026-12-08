// src/components/MealModal.jsx
import { useState } from 'react';
import { foodDatabase } from '../data/foodData';

function MealModal({ category, onClose, onAddMeal, viewingMeal, onRemoveMeal }) {
  // State to track which meal is currently selected
  const [selectedKey, setSelectedKey] = useState(viewingMeal ? viewingMeal.id : 'chickenjoy');
  // State to track the quantity input
  const [quantity, setQuantity] = useState(viewingMeal ? viewingMeal.quantity : 1);
  // State to toggle the nutrition facts table
  const [showFacts, setShowFacts] = useState(false);

  // Get the data for the currently selected meal
  const currentMeal = foodDatabase[selectedKey];

  // Handle adding a new meal
  const handleAdd = () => {
    onAddMeal(category, currentMeal, quantity);
    onClose();
  };

  // Handle removing a logged meal
  const handleRemove = () => {
    onRemoveMeal();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-[100] px-4">
      <div className="bg-gray-50 w-full max-w-sm rounded-3xl p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 font-bold text-xl"
        >
          ✕
        </button>

        <h2 className="text-lg font-bold text-green-700 mb-4 capitalize">
          {viewingMeal ? category : `Choose your ${category}`}
        </h2>

        {/* Meal Selection Buttons (Only show if adding) */}
        {!viewingMeal && (
          <div className="flex gap-2 mb-4">
            {Object.keys(foodDatabase).map((key) => (
              <button
                key={key}
                onClick={() => setSelectedKey(key)}
                className={`flex-1 py-1 text-xs rounded-full border transition ${
                  selectedKey === key ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-600 border-gray-300'
                }`}
              >
                {foodDatabase[key].name}
              </button>
            ))}
          </div>
        )}

        {/* Meal Image */}
        <img src={currentMeal.image} alt={currentMeal.name} className="w-full h-40 object-cover rounded-2xl mb-4" />

        {/* Macro Breakdown */}
        <div className="flex justify-between text-center mb-4 divide-x divide-gray-300">
          <div className="flex-1">
            <h4 className="font-bold text-green-700">{currentMeal.calories}</h4>
            <p className="text-[10px] text-gray-500">Calories</p>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-green-700">{currentMeal.fats}g</h4>
            <p className="text-[10px] text-gray-500">Total fats</p>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-green-700">{currentMeal.protein}g</h4>
            <p className="text-[10px] text-gray-500">Protein</p>
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-green-700">{currentMeal.satFat}g</h4>
            <p className="text-[10px] text-gray-500">Sat fat</p>
          </div>
        </div>

        {/* Inputs */}
        <div className="flex gap-4 mb-4">
          <div className="w-1/3">
            <label className="block text-xs text-gray-500 mb-1">Quantity:</label>
            <input 
              type="number" 
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
              className="w-full p-2 border border-gray-300 rounded-lg text-center focus:outline-none focus:ring-2 focus:ring-green-500"
              disabled={viewingMeal} // Disable if viewing an already logged meal
            />
          </div>
          <div className="w-2/3">
            <label className="block text-xs text-gray-500 mb-1">Serving type:</label>
            <input 
              type="text" 
              value={currentMeal.serving}
              className="w-full p-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 focus:outline-none"
              readOnly
            />
          </div>
        </div>

        {/* Nutrition Facts Toggle */}
        <div className="text-center mb-4">
          <button 
            onClick={() => setShowFacts(!showFacts)}
            className="text-green-700 text-sm underline hover:text-green-900"
          >
            ⓘ More nutrition facts
          </button>
          
          {/* Collapsible Table */}
          {showFacts && (
            <div className="mt-2 text-left bg-white p-3 rounded-lg border text-xs shadow-sm">
              <p className="font-bold border-b pb-1 mb-1">{currentMeal.name} Nutrition Facts</p>
              <div className="flex justify-between"><span>Serving Size</span><span>{currentMeal.serving}</span></div>
              <div className="flex justify-between font-bold mt-1"><span>Calories</span><span>{currentMeal.calories}</span></div>
              <div className="flex justify-between border-b pb-1"><span>Total Fat</span><span>{currentMeal.fats}g</span></div>
              <div className="flex justify-between border-b pb-1"><span>Sodium</span><span>{currentMeal.sodium}mg</span></div>
              <div className="flex justify-between"><span>Protein</span><span>{currentMeal.protein}g</span></div>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        {viewingMeal ? (
          <button 
            onClick={handleRemove}
            className="w-full bg-red-500 text-white font-bold py-3 rounded-full hover:bg-red-600 transition"
          >
            Remove from Meal
          </button>
        ) : (
          <button 
            onClick={handleAdd}
            className="w-full bg-green-700 text-white font-bold py-3 rounded-full hover:bg-green-800 transition"
          >
            Add to Meal
          </button>
        )}
      </div>
    </div>
  );
}

export default MealModal;