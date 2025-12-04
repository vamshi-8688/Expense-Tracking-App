import React, { useState, useEffect } from 'react'; // --- FIX 1: Added imports
import { prepareExpenseBarChartData } from '../../utils/helper';
// --- FIX 2: Corrected component import typo ---
import CustomBarChart from '../Charts/CustomBarChart';

const Last30DaysExpenses = ({ data }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const result = prepareExpenseBarChartData(data);
    setChartData(result);
    return () => {};
  }, [data]);

  return (
    <div className="card col-span-1">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Last 30 Days Expenses</h5>
      </div>
      {/* --- FIX 3: Corrected component name usage --- */}
      <CustomBarChart data={chartData} />
    </div>
  );
}

export default Last30DaysExpenses;