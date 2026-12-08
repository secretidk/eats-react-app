function StatMeter({ label, current, target, unit }) {
  const percentage = Math.min((current / target) * 100, 100);
  
  return (
    <div className= "mb-4">
        <div className="flex justify-between items-center mb-1">
            <h6 className="font-bold text-green-700">{label}</h6>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                    className="bg-green-700 h-2.5 rounded-full" 
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
            <p className="text-sm text-gray-600 mt-1">{current}{unit} / {target}{unit}</p>
    </div>
    );
}
export default StatMeter;