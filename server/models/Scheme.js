const mongoose = require('mongoose');

const schemeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    eligibility: { type: String, required: true },
    documents: [{ type: String }],
    benefits: { type: String, required: true },
    howToApply: { type: String, required: true },
    officialLink: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Scheme', schemeSchema);
