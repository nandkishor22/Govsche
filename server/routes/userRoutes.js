const express = require('express');
const router = express.Router();
const { getUserProfile, updateUserProfile, toggleSavedScheme } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.route('/profile')
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile);

router.post('/saved-schemes/:id', protect, toggleSavedScheme);

module.exports = router;
