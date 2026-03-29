const Scheme = require('../models/Scheme');

// @desc    Get all schemes
// @route   GET /api/schemes
const getSchemes = async (req, res) => {
    try {
        // Build query object for filtering if query params exist
        const query = {};
        if (req.query.category) query.category = req.query.category;
        if (req.query.search) query.title = { $regex: req.query.search, $options: 'i' };

        const schemes = await Scheme.find(query);
        res.status(200).json(schemes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get single scheme
// @route   GET /api/schemes/:id
const getScheme = async (req, res) => {
    try {
        const scheme = await Scheme.findById(req.params.id);
        if (!scheme) {
            return res.status(404).json({ message: 'Scheme not found' });
        }
        res.status(200).json(scheme);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a scheme
// @route   POST /api/schemes
const createScheme = async (req, res) => {
    try {
        const scheme = await Scheme.create(req.body);
        res.status(201).json(scheme);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update a scheme
// @route   PUT /api/schemes/:id
const updateScheme = async (req, res) => {
    try {
        const scheme = await Scheme.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!scheme) {
            return res.status(404).json({ message: 'Scheme not found' });
        }
        res.status(200).json(scheme);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Delete a scheme
// @route   DELETE /api/schemes/:id
const deleteScheme = async (req, res) => {
    try {
        const scheme = await Scheme.findByIdAndDelete(req.params.id);
        if (!scheme) {
            return res.status(404).json({ message: 'Scheme not found' });
        }
        res.status(200).json({ id: req.params.id, message: 'Scheme deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getSchemes,
    getScheme,
    createScheme,
    updateScheme,
    deleteScheme
};
