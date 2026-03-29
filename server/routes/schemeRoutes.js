const express = require('express');
const router = express.Router();
const { getSchemes, getScheme, createScheme, updateScheme, deleteScheme } = require('../controllers/schemeController');
const { protect, protectAdmin } = require('../middleware/authMiddleware');

router.route('/')
    .get(getSchemes)
    .post(protect, protectAdmin, createScheme);

router.route('/:id')
    .get(getScheme)
    .put(protect, protectAdmin, updateScheme)
    .delete(protect, protectAdmin, deleteScheme);

module.exports = router;
