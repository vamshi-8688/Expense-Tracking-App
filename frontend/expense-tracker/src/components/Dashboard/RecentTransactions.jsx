import React from "react";
import { LuArrowRight } from "react-icons/lu";
import moment from 'moment';
import TransactionInfoCard from "../Cards/TransactionInfoCard"; 

const RecentTransactions = ({ transactions, onSeeMore }) => {

  // --- Logic to Group Duplicates (Salary + Rent) ---
  const getUniqueTransactions = () => {
    const groupedData = {};

    transactions?.forEach((item) => {
      // Determine the name based on type (Expense uses 'category', Income uses 'source')
      const key = item.type === "expense" ? item.category : item.source;

      if (groupedData[key]) {
        // If exists, add amount
        groupedData[key].amount += item.amount;
        // Keep the latest date
        if (new Date(item.date) > new Date(groupedData[key].date)) {
          groupedData[key].date = item.date;
        }
      } else {
        // If new, add to list
        groupedData[key] = { ...item };
      }
    });

    // Return array sorted by date
    return Object.values(groupedData).sort((a, b) => new Date(b.date) - new Date(a.date));
  };

  const uniqueTransactions = getUniqueTransactions();

  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Recent Transactions</h5>
        
        <button className="card-btn" onClick={onSeeMore}>
          See All <LuArrowRight className="text-base" />
        </button>
      </div>

      <div className="mt-6">
        {/* Use uniqueTransactions instead of raw transactions */}
        {uniqueTransactions?.slice(0, 5).map((item) => (
          <TransactionInfoCard
            key={item._id}
            // Handle title correctly for both Income and Expense
            title={item.type === 'expense' ? item.category : item.source} 
            icon={item.icon}
            date={moment(item.date).format("Do MMM YYYY")}
            amount={item.amount}
            type={item.type}
            hideDeleteBtn
          />
        ))}
      </div>
    </div>
  );
};

export default RecentTransactions;