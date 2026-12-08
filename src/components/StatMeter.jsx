import { FaInfoCircle } from 'react-icons/fa';

// Component for individual stat meters with a hover tooltip
function StatMeter({ label, current, target, unit, tooltip }) {
  // Calculate percentage for the progress bar, capped at 100
  const percentage = Math.min((current / target) * 100, 100);
  
  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-1">
        <h6 className="font-bold text-green-700">{label}</h6>
        
        {/* Tooltip Container */}
        <div className="group relative cursor-pointer">
          <FaInfoCircle className="text-green-700 text-sm" />
          
          {/* Tooltip Text (Hidden by default, shows on hover) */}
          <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block w-48 bg-[#4a7c4a] text-white text-xs p-2 rounded-lg shadow-lg z-50 text-left">
            {tooltip}
          </div>
        </div>

      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div 
          className="bg-green-700 h-2.5 rounded-full transition-all duration-500" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
      <p className="text-right text-sm text-gray-500">{current} / {target} {unit}</p>
    </div>
  );
}

export default StatMeter;