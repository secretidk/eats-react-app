function MealCard({name, calories, image}) {
    return (
        <div className="flex items-center bg-white p-3 rounded xl shadow-sm mb-3">
            <img src={image} alt={name} className="w-12 h-12 rounded-full object-cover mr-4" />
            <div className="flex-grow">
                <h6 className="font-bold text-gray-800">{name}</h6>
                <p className="text-xs text-gray-600">{calories} calories</p>
            </div>
            <div className="text-green-700 font-bold tracking-widest cursor-pointer">•••</div>
        </div>
    );
}

export default MealCard;