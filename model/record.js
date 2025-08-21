const mongoose = require('mongoose');

const RecordSchema = new mongoose.Schema({
    userId: { type: String, required: true },
    name: { type: String, required: true }, 
    data: { type: String, required: true },
    status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' }
}, { timestamps: true });

const Record = mongoose.model('Record', RecordSchema);
module.exports = Record;
