const Expense = require("../models/Expense"); // <-- BUG 2: Fixed variable name
const xlsx = require("xlsx");

// Add Expense Source
exports.addExpense = async (req, res) => { // <-- BUG 1: Fixed function name
  const userId = req.user.id;

  try {
    const { icon, category, amount, date } = req.body;

    // Validation: Check for missing fields
    if (!category || !amount || !date) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newExpense = new Expense({ // <-- BUG 2: Fixed
      userId,
      icon,
      category,
      amount,
      date: new Date(date),
    });

    await newExpense.save();
    res.status(200).json(newExpense);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Get All Expense Source
exports.getAllExpense = async (req, res) => {
  const userId = req.user.id;

  try {
    const expense = await Expense.find({ userId }).sort({ date: -1 }); // <-- BUG 2: Fixed
    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Delete Expense Source
exports.deleteExpense = async (req, res) => {
  // --- THIS IS THE SECURE VERSION ---
  const userId = req.user.id;
  const expenseId = req.params.id;

  try {
    const expense = await Expense.findOneAndDelete({
      _id: expenseId,
      userId: userId,
    });

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }
    res.json({ message: "Expense deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Download Excel
exports.downloadExpenseExcel = async (req, res) => {
  // --- THIS IS THE SECURE (BUFFER) VERSION ---
  const userId = req.user.id;
  try {
    const expense = await Expense.find({ userId }).sort({ date: -1 }); // <-- BUG 2: Fixed

    const data = expense.map((item) => ({
      Category: item.category,
      Amount: item.amount,
      Date: new Date(item.date).toLocaleDateString(), // Formatted date
    }));

    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(data);
    xlsx.utils.book_append_sheet(wb, ws, "Expense");

    // Create buffer instead of writing to file
    const buffer = xlsx.write(wb, { type: "buffer", bookType: "xlsx" });

    // Set headers
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=expense_details.xlsx"
    );

    // Send buffer
    res.send(buffer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};