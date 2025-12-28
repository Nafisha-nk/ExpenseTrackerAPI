const express = require('express');
const router = express.Router();
const {
  createExpense,
  getExpenses,
  getExpense,
  updateExpense,
  deleteExpense,
  getExpenseSummary
} = require('../controllers/expenseContoller');
const { expenseValidation } = require('../middleware/validation');
const auth = require('../middleware/auth');

// All routes require authentication
router.use(auth);

router.post('/', expenseValidation, createExpense);
router.get('/', getExpenses);
router.get('/summary', getExpenseSummary);
router.get('/:id', getExpense);
router.put('/:id', expenseValidation, updateExpense);
router.delete('/:id', deleteExpense);

module.exports = router;