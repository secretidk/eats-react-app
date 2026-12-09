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
  // State to manage the current screen (login, signup, app, etc.)
  const [currentScreen, setCurrentScreen] = useState('login');
  
  // State to manage the active tab in the main app
  const [activeTab, setActiveTab] = useState('home');
  
  // State to track the selected goal advice
  const [selectedGoal, setSelectedGoal] = useState(null);
  
  // State to hold the logged meals data
  const [loggedMeals, setLoggedMeals] = useState({ breakfast: [], lunch: [], dinner: [] });

  // Object containing the advice text for each goal
  const goalAdvice = {
    cut: "Cut on the typical calorie consumption by 500 calories, but maintain the current protein target consumption.",
    maintain: "Maintain your daily current target calorie target and daily protein target.",
    bulk: "Increase your daily current target calorie consumption by +500 calories and daily protein target (+20g)."
  };

  // Function to add a meal to the state, merging quantities if it already exists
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

  // Function to remove a meal from the state
  const handleRemoveMeal = (category, index) => {
    setLoggedMeals(prev => ({
      ...prev,
      [category]: prev[category].filter((_, i) => i !== index)
    }));
  };

  // Function to calculate the total macros from the logged meals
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
      {/* Renders authentication screens */}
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

      {/* Renders the main application interface */}
      {currentScreen === 'app' && (
        <div className="w-full max-w-md md:max-w-5xl relative min-h-screen pb-20 md:pb-8 transition-all duration-300">
          
          {/* Header with conditional visibility based on active tab */}
          <header 
            className={`bg-white/95 md:bg-white/90 py-4 px-6 shadow-sm mb-4 md:mb-6 flex justify-between items-center md:rounded-b-3xl 
            ${(activeTab === 'home' || activeTab === 'meals') ? 'flex' : 'hidden md:flex'}`}
          >
            <h1 className="text-2xl font-black text-green-700 tracking-wider">EATS</h1>
            
            {/* Renders desktop navigation in the header */}
            <div className="hidden md:block">
              <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} isDesktop={true} />
            </div>
          </header>

          <main className="px-4 md:px-8">
            {/* Home Tab Content */}
            {activeTab === 'home' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div>
                  <h2 className="text-lg font-bold text-white mb-3">Today's intake:</h2>
                  <div className="bg-white p-6 rounded-3xl shadow-md">
                    <StatMeter label="Calorie meter" current={totals.calories} target={3000} unit=" calories" tooltip="Displays the energy you gained from logged meals against your daily target." />
                    <StatMeter label="Sodium meter" current={totals.sodium} target={2300} unit=" mg" tooltip="Displays the milligrams (mg) of sodium consumed from logged meals against a daily target." />
                    <StatMeter label="Protein meter" current={totals.protein} target={150} unit=" g" tooltip="Displays the grams (g) of protein consumed from logged meals against a daily target." />
                  </div>
                </div>

                <div className="bg-white p-9 rounded-3xl shadow-md text-center">
                  <h2 className="text-xl font-bold text-green-700 mb-4">Goal advice:</h2>
                  <div className="flex justify-between gap-3 mb-4">
                    <button onClick={() => setSelectedGoal('cut')} className={`flex-1 py-2 rounded-full border text-sm transition-all ${selectedGoal === 'cut' ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}>Cut</button>
                    <button onClick={() => setSelectedGoal('maintain')} className={`flex-1 py-2 rounded-full border text-sm transition-all ${selectedGoal === 'maintain' ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}>Maintain</button>
                    <button onClick={() => setSelectedGoal('bulk')} className={`flex-1 py-2 rounded-full border text-sm transition-all ${selectedGoal === 'bulk' ? 'bg-green-700 text-white border-green-700' : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'}`}>Bulk</button>
                  </div>
                  <div className="bg-[#7b9e7b] text-white p-5 rounded-2xl min-h-[140px] flex items-center justify-center italic text-sm text-center">
                    {selectedGoal ? goalAdvice[selectedGoal] : "Please choose one of the goals for an insight."}
                  </div>
                </div>
              </div>
            )}

            {/* Meals Tab Content */}
            {activeTab === 'meals' && (
              <LogMeals loggedMeals={loggedMeals} onAddMeal={handleAddMeal} onRemoveMeal={handleRemoveMeal} />
            )}

            {/* BMI Tab Content */}
            {activeTab === 'bmi' && <BmiCalculator />}

            {/* Account Tab Content */}
            {activeTab === 'account' && <AccountInfo onLogout={() => setCurrentScreen('login')} />}
          </main>

          {/* Renders mobile navigation at the bottom */}
          <div className="md:hidden">
            <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} isDesktop={false} />
          </div>

        </div>
      )}
    </div>
  );
}

export default App;