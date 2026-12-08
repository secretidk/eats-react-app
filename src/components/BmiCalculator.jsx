import { useState } from 'react';

function BmiCalculator() {
  // States for the inputs and the calculated result
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState(null);
  
  // State to store the calculated BMI category
  const [category, setCategory] = useState('');
  
  // State to store the needle rotation angle
  const [angle, setAngle] = useState(-90);

  const calculateBMI = (e) => {
    e.preventDefault();
    
    // Convert string inputs to numbers
    const w = parseFloat(weight);
    const h = parseFloat(height);

    // Simple validation
    if (w > 0 && h > 0) {
      const heightInMeters = h / 100;
      const bmiValue = parseFloat((w / (heightInMeters * heightInMeters)).toFixed(1));
      setBmi(bmiValue);

      // Determine the category based on standard BMI ranges
      if (bmiValue < 18.5) {
        setCategory("UNDERWEIGHT");
      } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
        setCategory("NORMAL");
      } else if (bmiValue >= 25 && bmiValue <= 29.9) {
        setCategory("OVERWEIGHT");
      } else {
        setCategory("OBESE");
      }

      // Calculate the needle angle. Gauge ranges from BMI 15 to 40.
      let clampedBMI = bmiValue;
      if (clampedBMI < 15) clampedBMI = 15;
      if (clampedBMI > 40) clampedBMI = 40;
      
      const percentage = (clampedBMI - 15) / 25; 
      const calculatedAngle = -90 + (percentage * 180);
      setAngle(calculatedAngle);
    } else {
      alert("Please enter valid numbers for weight and height.");
    }
  };

  const resetCalculator = () => {
    setWeight('');
    setHeight('');
    setBmi(null);
    setCategory('');
    setAngle(-90);
  };

  return (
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
            className="w-full p-2 mb-4 bg-[#6b8e6b] text-white placeholder-white/70 rounded-xl text-center focus:outline-none"
          />

          <div className="text-3xl font-bold text-green-700 mb-4">÷</div>

          <label className="font-bold text-green-700 mb-1 w-full text-center">Height in CM <span className="text-red-500">*</span></label>
          <input 
            type="number" 
            placeholder="Please enter your height (cm)"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full p-2 mb-6 bg-[#6b8e6b] text-white placeholder-white/70 rounded-xl text-center focus:outline-none"
          />

          <button 
            type="submit"
            className="bg-[#6b8e6b] text-white px-8 py-2 rounded-full font-bold hover:bg-[#557555] transition"
          >
            CALCULATE
          </button>
        </form>
      ) : (
        <div className="text-center flex flex-col items-center">
          <p className="text-green-700 font-bold text-base leading-tight mb-1">
            Your current<br/>BMI is<br/>at:
          </p>
          <h3 className="text-6xl font-black text-green-700 mb-6">{bmi}</h3>
          
          {/* Custom Gauge Board */}
          <div className="relative w-[200px] h-[100px] mx-auto mb-4">
            {/* The colored semi-circle background using conic-gradient */}
            <div 
              className="w-full h-full rounded-t-full overflow-hidden relative"
              style={{
                background: `conic-gradient(from 270deg at 50% 100%, 
                  #999 0deg 25deg, 
                  #4a7c4a 25deg 72deg, 
                  #ffc107 72deg 108deg, 
                  #fd7e14 108deg 144deg, 
                  #dc3545 144deg 180deg)`
              }}
            ></div>
            
            {/* The rotating needle */}
            <div 
              className="absolute bottom-0 left-1/2 w-1 h-[90px] bg-[#333] origin-bottom rounded-t-full transition-transform duration-1000 ease-out"
              style={{ transform: `translateX(-50%) rotate(${angle}deg)` }}
            ></div>
            
            {/* The center pivot circle */}
            <div className="absolute bottom-[-8px] left-1/2 w-4 h-4 bg-[#333] rounded-full -translate-x-1/2 z-10"></div>
          </div>

          <h4 className="text-xl font-black text-green-700 mb-6 tracking-wide">
            {category}
          </h4>

          <button 
            onClick={resetCalculator}
            className="bg-[#6b8e6b] text-white px-8 py-2 rounded-full font-bold hover:bg-[#557555] transition"
          >
            BACK
          </button>
        </div>
      )}
    </div>
  );
}

export default BmiCalculator;