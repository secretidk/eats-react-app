// src/components/MealCard.jsx

function MealCard({ name, calories, image, onView }) {
  return (
    <div className="flex items-center bg-white p-3 rounded-xl shadow-sm mb-2">
      <img src={image} alt={name} className="w-12 h-12 rounded-full object-cover mr-4" />
      <div className="flex-grow">
        <h6 className="font-bold text-gray-800">{name}</h6>
        <p className="text-xs text-gray-500">{calories} calories</p>
      </div>
      
      {/* Renders the three dots menu button if onView is provided */}
      {onView && (
        <button 
          onClick={onView} 
          className="text-green-700 font-bold tracking-widest px-2 hover:text-green-900 text-xl leading-none"
        >
          •••
        </button>
      )}
    </div>
  );
}

export default MealCard;