import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { useUserAuth } from "../../hooks/useUserAuth";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import IncomeOverview from "../../components/Income/IncomeOverview";
 // You will need this component next

const Income = () => {
 const [incomeData, setIncomeData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  });
  const [openAddIncomeModal, setOpenAddIncomeModal] = useState(false);

  // Get All Income Details
  const fetchIncomeDetails = async () => {
  if (loading) return;

  setLoading(true);

  try {
    const response = await axiosInstance.get(
      `${API_PATHS.INCOME.GET_ALL_INCOME}`
    );

    if (response.data) {
      setIncomeData(response.data);
    }
  } catch (error) {
    console.log("Something went wrong. Please try again.", error);
  } finally {
    setLoading(false);
  }
};

  // Handle Add Income
  const handleAddIncome = async (income) => {};

  // Delete Income
  const deleteIncome = async (id) => {};

  // handle download income details
  const handleDownloadIncomeDetails = async () => {};
  useEffect(() => {
    fetchIncomeDetails();
  }, []);

  return (
    <DashboardLayout activeMenu="Income">
      <div className="my-5 mx-auto">
        <IncomeOverview
          transactions={incomeData}
          onAddIncome={() => setOpenAddIncomeModal(true)}
          onDelete={(id) => deleteIncome(id)} // Pass delete function
          onDownload={handleDownloadIncomeDetails} // Pass download function
        />

        {/* Add Income Modal */}
        <AddIncomeModal
          isOpen={openAddIncomeModal}
          onRequestClose={() => setOpenAddIncomeModal(false)}
          onAddIncome={handleAddIncome}
        />
      </div>
    </DashboardLayout>
  );
};

export default Income;