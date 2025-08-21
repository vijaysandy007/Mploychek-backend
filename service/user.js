const User = require('../model/user');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

const login = async (userId, password) => {
  console.log("Attempting login for userId:", userId);
  const user = await User.findOne({ userId });
  console.log("User found:", user);
  if (!user) return null;
  const match = await bcrypt.compare(password, user.password);
  console.log("User found:", user);
  console.log("Password match:", match);
  if (!match) return null;
  const token = jwt.sign({ userId: user.userId, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
  return { token, user };
};

const getAllUsers = async () => User.find({ role: 'User' }).select('-password');

const createUser = async (user) => {
  user.password = await bcrypt.hash(user.password, 10);
  return User.create(user);
};

const deleteUser = async (userId) => User.deleteOne({ userId });

module.exports = { login, getAllUsers, createUser, deleteUser };