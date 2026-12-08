import { useState } from 'react';
import StatMeter from './components/StatMeter';
import BottomNav from './components/BottomNav';
import MealCard from './components/MealCard';
import BmiCalculator from './components/BmiCalculator';
import AccountInfo from './components/AccountInfo';

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [searchTerm, setSearchTerm] = useState('');

  const mealsData = [
    { id: 1, name: '1x Chickenjoy', calories: 280, image: '/eats icons and images/chickenjoy.png' },
    { id: 2, name: '2x Boiled Egg', calories: 140, image: '/eats icons and images/egg.png' },
    { id: 3, name: '1x Chicken Adobo', calories: 410, image: '/eats icons and images/adobo.png' },
  ];

  const filteredMeals = mealsData.filter((meal) =>
    meal.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    // UPDATED: Using your local app-background.jpg image
    <div 
      className="min-h-screen flex justify-center pb-20 bg-cover bg-center bg-fixed"
      style={{ 
        backgroundImage: `linear-gradient(rgba(40, 70, 40, 0.7), rgba(40, 70, 40, 0.7)), url('/eats icons and images/app-background.jpg')` 
      }}
    >
      <div className="w-full max-w-md relative min-h-screen">

        {/* Header Home and meal tabs only */}

        {(activeTab === 'home' || activeTab === 'meals') && (
          <header className="bg-white/90 text-center py-4 rounded-b-2xl shadow-sm mb-4">
            <h1 className="text-2xl font-black text-green-700 tracking-wider">EATS</h1>
          </header>
        )}

        <main className="px-4">
          
          {activeTab === 'home' && (
            <div>
              <h2 className="text-lg font-bold text-white mb-3">Today's intake:</h2>
              <div className="bg-white p-4 rounded-3xl shadow-md">
                <StatMeter label="Calorie meter" current={1500} target={3000} unit=" calories" />
                <StatMeter label="Sodium meter" current={1800} target={2300} unit=" mg" />
                <StatMeter label="Protein meter" current={60} target={150} unit=" g" />
              </div>
            </div>
          )}

          {activeTab === 'meals' && (
            <div>
              <h2 className="text-lg font-bold text-white mb-4">Log your meals for the day</h2>
              <input 
                type="text" 
                placeholder="Search a meal" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full p-3 mb-4 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              {filteredMeals.length > 0 ? (
                filteredMeals.map((meal) => (
                  <MealCard 
                    key={meal.id} 
                    name={meal.name} 
                    calories={meal.calories} 
                    image={meal.image} 
                  />
                ))
              ) : (
                <p className="text-center text-white mt-4 bg-black/50 p-2 rounded-lg">No meals found.</p>
              )}
            </div>
          )}

          {activeTab === 'bmi' && (
            <div>
              <BmiCalculator />
            </div>
          )}

          {activeTab === 'account' && (
           <div>
              <AccountInfo />
           </div>
          )}
          
        </main>

        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </div>
  );
}

export default App;