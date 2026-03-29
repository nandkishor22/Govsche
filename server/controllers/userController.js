const User = require('../models/User');

// @desc    Get user profile (includes saved schemes)
// @route   GET /api/users/profile
const getUserProfile = async (req, res) => {
    try {
        if (req.isAdmin) {
             return res.json({
                  _id: req.user._id,
                  email: req.user.email,
                  name: 'Admin User',
                  isAdmin: true
             });
        }
        
        const user = await User.findById(req.user.id).populate('savedSchemes').select('-password');
        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (user) {
            user.name = req.body.name || user.name;
            user.mobile = req.body.mobile || user.mobile;
            user.category = req.body.category || user.category;
            user.age = req.body.age || user.age;
            user.gender = req.body.gender || user.gender;
            user.incomeRange = req.body.incomeRange || user.incomeRange;

            const updatedUser = await user.save();
            res.json(updatedUser);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Save/Bookmark a scheme
// @route   POST /api/users/saved-schemes/:id
const toggleSavedScheme = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const schemeId = req.params.id;

        if (user.savedSchemes.includes(schemeId)) {
            // Remove it
            user.savedSchemes = user.savedSchemes.filter(id => id.toString() !== schemeId);
            await user.save();
            return res.json({ message: 'Scheme removed from saved list', savedSchemes: user.savedSchemes });
        } else {
            // Add it
            user.savedSchemes.push(schemeId);
            await user.save();
            return res.json({ message: 'Scheme saved successfully', savedSchemes: user.savedSchemes });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getUserProfile, updateUserProfile, toggleSavedScheme };
