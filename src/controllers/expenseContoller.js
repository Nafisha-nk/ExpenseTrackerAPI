const mongoose = require('mongoose');
const Expense = require('../models/Expense');

// Helper function to calculate date range
const getDateRange = (filter) => {
  const now = new Date();
  let startDate;
  
  switch(filter) {
    case 'week':
      startDate = new Date(now.setDate(now.getDate() - 7));
      break;
    case 'month':
      startDate = new Date(now.setMonth(now.getMonth() - 1));
      break;
    case '3months':
      startDate = new Date(now.setMonth(now.getMonth() - 3));
      break;
    default:
      return null;
  }
  
  return startDate;
};

const createExpense = async (req, res) => {
  try {
    const { description, amount, category, date } = req.body;
    
    const expense = await Expense.create({
      user: req.userId,
      description,
      amount,
      category,
      date: date || Date.now()
    });
    
    res.status(201).json({
      success: true,
      expense
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error creating expense' });
  }
};

const getExpenses = async (req, res) => {
  try {
    const { filter, startDate, endDate, category } = req.query;
    let query = { user: req.userId };
    
    // Apply date filters
    if (filter) {
      const dateStart = getDateRange(filter);
      if (dateStart) {
        query.date = { $gte: dateStart };
      }
    }
    
    // Custom date range
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }
    
    // Category filter
    if (category) {
      query.category = category;
    }
    
    const expenses = await Expense.find(query)
      .sort({ date: -1, createdAt: -1 });
    
    // Calculate totals
    const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    res.json({
      success: true,
      count: expenses.length,
      totalAmount,
      expenses
    });
  } catch (error) {
    console.error('Error fetching expenses:', error);
    res.status(500).json({ error: 'Server error fetching expenses' });
  }
};

const getExpense = async (req, res) => {
  try {
    const expense = await Expense.findOne({
      _id: req.params.id,
      user: req.userId
    });
    
    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    
    res.json({
      success: true,
      expense
    });
  } catch (error) {
    console.error('Error fetching expense:', error);
    res.status(500).json({ error: 'Server error fetching expense' });
  }
};

const updateExpense = async (req, res) => {
  try {
    const { description, amount, category, date } = req.body;
    
    let expense = await Expense.findOne({
      _id: req.params.id,
      user: req.userId
    });
    
    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    
    // Update fields if provided
    if (description !== undefined) expense.description = description;
    if (amount !== undefined) expense.amount = amount;
    if (category !== undefined) expense.category = category;
    if (date !== undefined) expense.date = date;
    
    await expense.save();
    
    res.json({
      success: true,
      expense
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error updating expense' });
  }
};

const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      user: req.userId
    });
    
    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    
    res.json({
      success: true,
      message: 'Expense deleted successfully'
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error deleting expense' });
  }
};

const getExpenseSummary = async (req, res) => {
  try {
    const summary = await Expense.aggregate([
      {
        $match: { user: mongoose.Types.ObjectId(req.userId) }
      },
      {
        $group: {
          _id: '$category',
          totalAmount: { $sum: '$amount' },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { totalAmount: -1 }
      }
    ]);
    
    res.json({
      success: true,
      summary
    });
  } catch (error) {
    res.status(500).json({ error: 'Server error generating summary' });
  }
};

module.exports = {
  createExpense,
  getExpenses,
  getExpense,
  updateExpense,
  deleteExpense,
  getExpenseSummary
};