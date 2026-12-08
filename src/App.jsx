import { useState } from 'react';
import StatMeter from './components/StatMeter';
import BottomNav from './components/BottomNav';
import BmiCalculator from './components/BmiCalculator';
import AccountInfo from './components/AccountInfo';
import LogMeals from './components/LogMeals';
import Login from './components/Login';
import Signup from './components/Signup';
import ForgotPassword from './components/ForgotPassword';
import ResetPassword from './components/ResetPassword';

function App() {
  const [currentScreen, setCurrentScreen] = useState('login');
  const [activeTab, setActiveTab] = useState('home');
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [loggedMeals, setLoggedMeals] = useState({ breakfast: [], lunch: [], dinner: [] });

  const goalAdvice = {
    cut: "Cut on the typical calorie consumption by 500 calories, but maintain the current protein target consumption.",
    maintain: "Maintain your daily current target calorie target and daily protein target.",
    bulk: "Increase your daily current target calorie consumption by +500 calories and daily protein target (+20g)."
  };

  const handleAddMeal = (category, mealData, quantity) => {
    setLoggedMeals(prev => {
      const categoryMeals = prev[category];
      const existingMealIndex = categoryMeals.findIndex(meal => meal.id === mealData.id);
      if (existingMealIndex !== -1) {
        const updatedMeals = [...categoryMeals];
        updatedMeals[existingMealIndex] = {
          ...updatedMeals[existingMealIndex],
          quantity: updatedMeals[existingMealIndex].quantity + quantity
        };
        return { ...prev, [category]: updatedMeals };
      } else {
        return { ...prev, [category]: [...categoryMeals, { ...mealData, quantity }] };
      }
    });
  };

  const handleRemoveMeal = (category, index) => {
    setLoggedMeals(prev => ({
      ...prev,
      [category]: prev[category].filter((_, i) => i !== index)
    }));
  };

  const calculateTotals = () => {
    let totals = { calories: 0, sodium: 0, protein: 0 };
    Object.values(loggedMeals).forEach(categoryMeals => {
      categoryMeals.forEach(meal => {
        totals.calories += meal.calories * meal.quantity;
        totals.sodium += meal.sodium * meal.quantity;
        totals.protein += meal.protein * meal.quantity;
      });
    });
    return totals;
  };

  const totals = calculateTotals();

  return (
    <div 
      className="min-h-screen flex justify-center bg-cover bg-center bg-fixed"
      style={{ 
        backgroundImage: `linear-gradient(rgba(40, 70, 40, 0.7), rgba(40, 70, 40, 0.7)), url('/eats icons and images/app-background.jpg')` 
      }}
    >
      {/* Auth Screens */}
      {currentScreen === 'login' && (
        <Login onLogin={() => setCurrentScreen('app')} onNavigate={(screen) => setCurrentScreen(screen)} />
      )}

      {currentScreen === 'signup' && (
        <Signup onSignup={() => setCurrentScreen('app')} onNavigate={(screen) => setCurrentScreen(screen)} />
      )}

      {currentScreen === 'forgot-password' && (
        <ForgotPassword onNavigate={(screen) => setCurrentScreen(screen)} />
      )}

      {currentScreen === 'reset-password' && (
        <ResetPassword onNavigate={(screen) => setCurrentScreen(screen)} />
      )}

      {/* Main App */}
      {currentScreen === 'app' && (
        <div className="w-full max-w-md md:max-w-3xl lg:max-w-5xl relative min-h-screen pb-20 transition-all duration-300">
          
          {(activeTab === 'home' || activeTab === 'meals') && (
            <header className="bg-white/90 text-center py-4 rounded-b-2xl shadow-sm mb-4">
              <h1 className="text-2xl font-black text-green-700 tracking-wider">EATS</h1>
            </header>
          )}

          <main className="px-4">
            {activeTab === 'home' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                <div>
                  <h2 className="text-lg font-bold text-white mb-3">Today's intake:</h2>
                  <div className="bg-white p-4 rounded-3xl shadow-md">
                    <StatMeter label="Calorie meter" current={totals.calories} target={3000} unit=" calories" tooltip="Displays the energy you gained from logged meals against your daily target." />
                    <StatMeter label="Sodium meter" current={totals.sodium} target={2300} unit=" mg" tooltip="Displays the milligrams (mg) of sodium consumed from logged meals against a daily target." />
                    <StatMeter label="Protein meter" current={totals.protein} target={150} unit=" g" tooltip="Displays the grams (g) of protein consumed from logged meals against a daily target." />
                  </div>
                </div>

                <div className="bg-white p-5 rounded-3xl shadow-md text-center mb-6">
                  <h2 className="text-xl font-bold text-green-700 mb-4">Goal advice:</h2>
                  <div className="flex justify-between gap-3 mb-4">
                    <button onClick={() => setSelectedGoal('cut')} className={`flex-1 py-1 rounded-full border text-sm transition-all ${selectedGoal === 'cut' ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}>Cut</button>
                    <button onClick={() => setSelectedGoal('maintain')} className={`flex-1 py-1 rounded-full border text-sm transition-all ${selectedGoal === 'maintain' ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}>Maintain</button>
                    <button onClick={() => setSelectedGoal('bulk')} className={`flex-1 py-1 rounded-full border text-sm transition-all ${selectedGoal === 'bulk' ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}>Bulk</button>
                  </div>
                  <div className="bg-[#7b9e7b] text-white p-4 rounded-2xl min-h-[120px] flex items-center justify-center italic text-sm text-center">
                    {selectedGoal ? goalAdvice[selectedGoal] : "Please choose one of the goals for an insight."}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'meals' && (
              <LogMeals loggedMeals={loggedMeals} onAddMeal={handleAddMeal} onRemoveMeal={handleRemoveMeal} />
            )}

            {activeTab === 'bmi' && <BmiCalculator />}

            {activeTab === 'account' && <AccountInfo onLogout={() => setCurrentScreen('login')} />}
          </main>

          <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      )}
    </div>
  );
}

export default App;