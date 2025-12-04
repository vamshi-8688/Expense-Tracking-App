import React from 'react';

// --- FIX 1: Props must be destructured with curly braces {} ---
const InfoCard = ({ icon, label, value, color }) => {
  return (
    // --- FIX 2: Corrected 'birder' to 'border' ---
    <div className={`flex gap-6 bg-white p-6 rounded-2xl shadow-md shadow-gray-100 border border-gray-200/50`}>
      <div className={`w-14 h-14 flex items-center justify-center text-[26px] text-white ${color} rounded-full drop-shadow-xl`}>
        {icon}
      </div>
      <div>
        <h6 className="text-sm text-gray-500 mb-1">{label}</h6>
        {/* --- FIX 3: Rendered the value variable with a $ sign --- */}
        <span className="text-[22px] font-semibold">{value}</span>
      </div>
    </div>
  );
}

export default InfoCard;