const express = require('express');
const router = express.Router();
const Account = require('../models/Account');
const Booking = require('../models/Booking');
const { protect } = require('../middleware/auth');

// @route   GET /api/dashboard/summary
// @desc    Get user dashboard summary data
// @access  Private
router.get('/summary', protect, async (req, res) => {
  try {
    // Get accounts summary
    const accounts = await Account.find({ user: req.user._id });
    const totalBalance = accounts.reduce((sum, account) => sum + account.balance, 0);
    const accountsCount = accounts.length;
    
    // Get bookings summary
    const bookings = await Booking.find({ user: req.user._id });
    const pendingBookings = bookings.filter(booking => booking.status === 'pending').length;
    const confirmedBookings = bookings.filter(booking => booking.status === 'confirmed').length;
    const completedBookings = bookings.filter(booking => booking.status === 'completed').length;
    
    // Get recent bookings
    const recentBookings = await Booking.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(5);
    
    res.json({
      accounts: {
        total: accountsCount,
        totalBalance,
        currencies: [...new Set(accounts.map(account => account.currency))]
      },
      bookings: {
        total: bookings.length,
        pending: pendingBookings,
        confirmed: confirmedBookings,
        completed: completedBookings,
        recent: recentBookings
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;