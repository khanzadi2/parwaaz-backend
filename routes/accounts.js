const express = require('express');
const router = express.Router();
const Account = require('../models/Account');
const { protect } = require('../middleware/auth');

// @route   GET /api/accounts
// @desc    Get all accounts for a user
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const accounts = await Account.find({ user: req.user._id });
    res.json(accounts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   POST /api/accounts
// @desc    Create a new account
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { accountType, currency } = req.body;
    
    // Generate a random account number
    const accountNumber = Math.floor(Math.random() * 9000000000) + 1000000000;
    
    const account = await Account.create({
      user: req.user._id,
      accountNumber: accountNumber.toString(),
      accountType,
      currency: currency || 'USD',
      balance: 0
    });
    
    res.status(201).json(account);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   GET /api/accounts/:id
// @desc    Get account by ID
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const account = await Account.findById(req.params.id);
    
    // Check if account exists
    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }
    
    // Make sure user owns account
    if (account.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ error: 'Not authorized to access this account' });
    }
    
    res.json(account);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// @route   PUT /api/accounts/:id
// @desc    Update account status
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    let account = await Account.findById(req.params.id);
    
    // Check if account exists
    if (!account) {
      return res.status(404).json({ error: 'Account not found' });
    }
    
    // Make sure user owns account
    if (account.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ error: 'Not authorized to update this account' });
    }
    
    // Update account
    account = await Account.findByIdAndUpdate(
      req.params.id,
      { isActive: req.body.isActive },
      { new: true }
    );
    
    res.json(account);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;