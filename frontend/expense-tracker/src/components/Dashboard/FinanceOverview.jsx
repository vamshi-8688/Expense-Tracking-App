import React from "react";
// --- FIX 3: Import the (assumed) CustomPieChart component ---
// (You will need to create this file)
import CustomPieChart from "../Charts/CustomPieChart";

// These colors are for the slices. 
// You only need two, but we'll keep the array as-is.
const COLORS = ["#875CF5", "#FA2C37", "#FF6900"];

const FinanceOverview = ({ totalBalance, totalIncome, totalExpense }) => {
  
  // --- FIX 1: Corrected the pie chart data ---
  // The "slices" of the pie chart should be "Balance" and "Expenses",
  // which together make up the "whole" (Total Income).
  const balanceData = [
    { name: "Balance", amount: totalBalance },
    { name: "Expenses", amount: totalExpense },
    {name:"Income",amount:totalIncome},
  ];

  return (
    <div className="card"> {/* 'card' class must be in your main CSS */}
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Financial Overview</h5>
      </div>

      {/* --- FIX 2: Corrected the props being sent --- */}
      <CustomPieChart
        data={balanceData}
        label="Total Income" // The label for the *whole* chart
        totalAmount={`$${totalIncome.toLocaleString()}`} // The center amount
        colors={COLORS}
        showTextAnchor
      />
    </div>
  );
};

export default FinanceOverview;