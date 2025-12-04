import React, { useEffect, useState } from 'react';
import CustomPieChart from '../Charts/CustomPieChart';

const COLORS = ["#875CF5", "#FA2C37", "#FF6900", "#4ADE80"];

const RecentIncomeWithChart = ({ data, totalIncome }) => {
  const [chartData, setChartData] = useState([]);

  const prepareChartData = () => {
    // --- FIX: Aggregate/Group duplicate sources together ---
    // This combines multiple "Salary" entries into one big number for the chart
    const aggregatedData = data?.reduce((acc, curr) => {
      const existing = acc.find(item => item.name === curr.source);
      if (existing) {
        existing.amount += curr.amount;
      } else {
        acc.push({ name: curr.source, amount: curr.amount });
      }
      return acc;
    }, []) || [];

    setChartData(aggregatedData);
  };

  useEffect(() => {
    prepareChartData();
  }, [data]);

  return (
    <div className="card">
      <div className="flex items-center justify-between ">
        <h5 className="text-lg">Last 60 Days Income</h5>
      </div>

      <CustomPieChart
        data={chartData}
        label="Total Income"
        totalAmount={`${totalIncome?.toLocaleString() || 0}`}
        showTextAnchor
        colors={COLORS}
      />
    </div>
  );
};

export default RecentIncomeWithChart;