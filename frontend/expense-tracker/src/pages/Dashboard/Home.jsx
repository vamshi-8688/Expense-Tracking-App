import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useUserAuth } from "../../hooks/useUserAuth";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import { UserContext } from '../../context/UserContext';
import { LuHandCoins, LuWalletMinimal } from "react-icons/lu";
import { IoMdCard } from "react-icons/io";
import InfoCard from "../../components/Cards/InfoCard";
import FinanceOverview from "../../components/Dashboard/FinanceOverview";
import RecentTransactions from '../../components/Dashboard/RecentTransactions'; 
import ExpenseTransactions from '../../components/Dashboard/ExpenseTransactions';
import Last30DaysExpenses from '../../components/Dashboard/Last30DaysExpenses';
import RecentIncomeWithChart from '../../components/Dashboard/RecentIncomeWithChart';
import RecentIncome from '../../components/Dashboard/RecentIncome';

const addThousandsSeparator = (number) => {
  if (number === null || number === undefined) {
    return "0";
  }
  return number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

const Home = () => {
  useUserAuth(); 
  const { user } = useContext(UserContext); 
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    const fetchDashboardData = async () => {
      setLoading(true);
      try {
        const response = await axiosInstance.get(API_PATHS.DASHBOARD.GET_DATA);
        if (response.data) {
          setDashboardData(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []); // Run only once

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="my-5 mx-auto p-4 md:p-0">
        
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
          Welcome back, {user?.fullName || 'User'}!
        </h1>

        {loading && <p>Loading your dashboard...</p>}
        
        {!loading && dashboardData && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <InfoCard
                icon={<IoMdCard className="text-2xl" />}
                label="Total Balance"
                value={addThousandsSeparator(dashboardData.totalBalance)}
                color="bg-primary"
              />
              <InfoCard
                icon={<LuWalletMinimal className="text-2xl" />}
                label="Total Income"
                value={addThousandsSeparator(dashboardData.totalIncome)}
                color="bg-green-500"
              />
              <InfoCard
                icon={<LuHandCoins className="text-2xl" />}
                label="Total Expenses"
                value={addThousandsSeparator(dashboardData.totalExpenses)}
                color="bg-red-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              {/* This section is commented out, as in your code */}
              <RecentTransactions
                transactions={dashboardData.recentTransactions}
                onSeeMore={() => navigate("/expense")}
              />
              <FinanceOverview
                totalBalance={dashboardData.totalBalance}
                totalIncome={dashboardData.totalIncome}
                totalExpense={dashboardData.totalExpenses}
              />
              

            <ExpenseTransactions
                transactions={dashboardData?.last30DaysExpenses?.transactions || []}
                onSeeMore={()=> navigate("/expense")}
              />
              
              <Last30DaysExpenses
                data={dashboardData?.last30DaysExpenses?.transactions || []}
              />
           
            <RecentIncomeWithChart
             data={dashboardData?.last60DaysIncome?.transactions?.slice(0,4)}
             totalIncome={dashboardData?.totalIncome || 0}
            />
           {/* List Component */}
              <RecentIncome
                // --- FIX: Pass the ARRAY of transactions, not the whole object ---
                transactions={dashboardData?.last60DaysIncome?.transactions || []}
                onSeeMore={() => navigate("/income")}
              />
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Home;