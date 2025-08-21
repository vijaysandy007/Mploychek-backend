const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    userId: { type: String, unique: true },
    password: { type: String },
    role: { type: String, enum: ['User', 'Admin'] },
    name: { type: String }

}, { timestamps: true });

const User = mongoose.model('User', UserSchema);
module.exports = User;