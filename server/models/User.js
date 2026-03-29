const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    mobile: { type: String, required: true },
    category: { 
        type: String, 
        enum: ['Student', 'Farmer', 'Woman', 'Job Seeker', 'Senior Citizen', 'General'], 
        default: 'General' 
    },
    savedSchemes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Scheme' }],
    age: { type: Number },
    gender: { type: String, enum: ['Male', 'Female', 'Other'] },
    incomeRange: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
