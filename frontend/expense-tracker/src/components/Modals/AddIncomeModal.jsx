import React, { useState } from "react";
import Input from "../Inputs/Input"; // Reuse your existing Input component
import { IoMdClose } from "react-icons/io";

const AddIncomeModal = ({ isOpen, onRequestClose, onAddIncome }) => {
  const [source, setSource] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  // Handle Form Submit
  const handleAdd = async () => {
    if (!source || !amount || !date) {
      alert("Please fill in all fields");
      return;
    }

    // Call the parent function
    await onAddIncome({ 
      source, 
      amount: Number(amount), 
      date,
      icon: "" // You can add icon selection logic later
    });

    // Reset and Close
    setSource("");
    setAmount("");
    setDate("");
    onRequestClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-[90%] max-w-md rounded-2xl bg-white p-6 shadow-xl border border-gray-100">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h5 className="text-xl font-semibold text-gray-800">Add Income</h5>
          <button onClick={onRequestClose} className="text-gray-500 hover:text-red-500">
            <IoMdClose className="text-2xl" />
          </button>
        </div>

        {/* Form Inputs */}
        <div className="flex flex-col gap-4">
          <Input
            value={source}
            onChange={({ target }) => setSource(target.value)}
            label="Income Source"
            placeholder="e.g. Salary, Freelance"
            type="text"
          />
          
          <Input
            value={amount}
            onChange={({ target }) => setAmount(target.value)}
            label="Amount"
            placeholder="e.g. 5000"
            type="number"
          />

          <Input
            value={date}
            onChange={({ target }) => setDate(target.value)}
            label="Date"
            placeholder="Date"
            type="date"
          />
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-end gap-3">
          <button 
            className="px-6 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 border border-gray-300"
            onClick={onRequestClose}
          >
            Cancel
          </button>
          <button 
            className="btn-primary px-6 py-2.5 rounded-lg text-sm font-medium"
            onClick={handleAdd}
          >
            Add Income
          </button>
        </div>

      </div>
    </div>
  );
};

export default AddIncomeModal;