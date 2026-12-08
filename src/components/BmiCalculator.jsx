import { useState } from 'react';

function BmiCalculator() {
  // States for the inputs and the calculated result
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);

  const calculateBMI = (e) => {
    e.preventDefault();
    
    // Convert string inputs to numbers
    const w = parseFloat(weight);
    const h = parseFloat(height);

    // Simple validation
    if (w > 0 && h > 0) {
      const heightInMeters = h / 100; // Assuming height is input in cm
      const bmiValue = (w / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(bmiValue);
    } else {
      alert("Please enter valid numbers for weight and height.");
    }
  };

  const resetCalculator = () => {
    setWeight('');
    setHeight('');
    setBmi(null);
  };

  return (
    // Added mt-8 for spacing at the top, and fixed the title nesting
    <div className="bg-white p-6 rounded-3xl shadow-md w-full max-w-sm mx-auto mt-8">
      
      <div className="text-center mb-6">
        <h1 className="text-2xl font-black text-green-700">EATS</h1>
        <h2 className="text-2xl font-bold text-green-700">BMI</h2>
      </div>

      {/* If BMI is null, show the form. If it has a value, show the result. */}
      {bmi === null ? (
        <form onSubmit={calculateBMI} className="flex flex-col items-center">
          
          <label className="font-bold text-green-700 mb-1 w-full text-center">Weight in KG <span className="text-red-500">*</span></label>
          <input 
            type="number" 
            placeholder="Please enter your weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full p-2 mb-4 bg-green-600 text-white placeholder-green-200 rounded-xl text-center focus:outline-none"
          />

          <div className="text-3xl font-bold text-green-700 mb-4">÷</div>

          <label className="font-bold text-green-700 mb-1 w-full text-center">Height in CM <span className="text-red-500">*</span></label>
          <input 
            type="number" 
            placeholder="Please enter your height (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full p-2 mb-6 bg-green-600 text-white placeholder-green-200 rounded-xl text-center focus:outline-none"
          />

          <button 
            type="submit"
            className="bg-green-700 text-white px-8 py-2 rounded-full font-bold hover:bg-green-800 transition"
          >
            CALCULATE
          </button>
        </form>
      ) : (
        <div className="text-center flex flex-col items-center">
          <p className="text-green-700 font-bold text-lg mb-1">Your current BMI is at:</p>
          <h3 className="text-6xl font-black text-green-700 mb-6">{bmi}</h3>
          
          {/* A simple visual representation instead of the complex gauge */}
          <div className="w-full h-4 bg-gray-200 rounded-full mb-6 relative overflow-hidden">
             <div className="absolute top-0 left-0 h-full bg-green-500" style={{ width: `${Math.min((bmi / 40) * 100, 100)}%` }}></div>
          </div>

          <button 
            onClick={resetCalculator}
            className="bg-green-700 text-white px-8 py-2 rounded-full font-bold hover:bg-green-800 transition"
          >
            BACK
          </button>
        </div>
      )}
    </div>
  );
}

export default BmiCalculator;