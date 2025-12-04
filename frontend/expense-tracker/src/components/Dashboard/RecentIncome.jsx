import React from "react";
import { LuArrowRight } from "react-icons/lu";
import moment from "moment";
import TransactionInfoCard from "../Cards/TransactionInfoCard";

const RecentIncome = ({ transactions, onSeeMore }) => {
  
  // --- NEW: Function to group duplicates ---
  const getUniqueTransactions = () => {
    const groupedData = {};

    transactions?.forEach((item) => {
      // If this source (e.g., "Salary") already exists, just add the amount
      if (groupedData[item.source]) {
        groupedData[item.source].amount += item.amount;
        // Optional: Update date to the most recent one
        if (new Date(item.date) > new Date(groupedData[item.source].date)) {
          groupedData[item.source].date = item.date;
        }
      } else {
        // If it's new, add it to our list
        groupedData[item.source] = { ...item };
      }
    });

    // Convert back to an array
    return Object.values(groupedData);
  };

  const uniqueTransactions = getUniqueTransactions();

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Income</h5>

        <button className="card-btn" onClick={onSeeMore}>
          See All <LuArrowRight className="text-base" />
        </button>
      </div>

      <div className="mt-6">
        {/* Map through the UNIQUE list instead of the raw list */}
        {uniqueTransactions?.slice(0, 5)?.map((item) => (
          <TransactionInfoCard
            key={item._id || item.source} // Use source as key fallback
            title={item.source}
            icon={item.icon}
            date={moment(item.date).format("Do MMM YYYY")}
            amount={item.amount}
            type="income"
            hideDeleteBtn
          />
        ))}
      </div>
    </div>
  );
};

export default RecentIncome;