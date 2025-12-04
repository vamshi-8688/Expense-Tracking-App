import React, { useEffect, useState } from "react";
import { LuPlus } from "react-icons/lu";
import CustomBarChart from "../Charts/CustomBarChart";
import { prepareIncomeBarChartData } from "../../utils/helper";

const IncomeOverview = ({ transactions, onAddIncome }) => {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const result = prepareIncomeBarChartData(transactions);
    setChartData(result);
  }, [transactions]);

  return (
    <div className="card"> {/* Ensure this has 'bg-white p-6 rounded-2xl...' */}
      
      {/* Header Section */}
      <div className="flex items-center justify-between">
        <div>
          <h5 className="text-lg font-semibold text-gray-800">Income Overview</h5>
          <p className="text-sm text-gray-500 mt-1">
            Track your earnings over time and analyze your income trends.
          </p>
        </div>

        {/* Add Income Button */}
        <button 
          className="flex items-center gap-2 bg-purple-50 text-purple-600 px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-100 transition-colors" 
          onClick={onAddIncome}
        >
          <LuPlus className="text-lg" />
          Add Income
        </button>
      </div>

      {/* Chart Section */}
      <div className="mt-8"> {/* Added margin-top for spacing */}
        <CustomBarChart data={chartData} />
      </div>
    </div>
  );
};

export default IncomeOverview;