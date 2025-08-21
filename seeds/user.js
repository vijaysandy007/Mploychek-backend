const User = require('../model/user');
const bcrypt = require('bcrypt');
async function seedUsers() {
    try {

        if (await User.countDocuments() > 0) {
            return;
        }
        const salt = await bcrypt.genSalt(10);

        const users = [
            {
                userId: "admin001",
                password: await bcrypt.hash("admin123", salt),
                role: "Admin",
                name: "Super Admin",
            },
            {
                userId: "user001",
                password: await bcrypt.hash("user123", salt),
                role: "User",
                name: "John Doe",
            },
        ];
        await User.insertMany(users);

    } catch (err) {
        console.error("Error @seeding users:", err);
    } 
}

module.exports = seedUsers;