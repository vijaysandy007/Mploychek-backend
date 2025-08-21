require('dotenv').config({ path: './config/.env' });
const express = require('express');
const connectDB = require('./config/db');
connectDB();
const cors = require("cors");
const userRoutes = require('./router/user');
const recordRoutes = require('./router/record');
const app = express();
app.use(express.json());

app.use(cors({
    origin: ["http://localhost:4200", "http://localhost:4300", "http://localhost:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Origin", "X-Requested-With", "Content-Type", "Accept", "Authorization"]
}));

// app.use(function (req, res, next) {
//     const allowedOrigins = ["http://localhost:4200", "http://localhost:4300", "http://localhost:3000"];
//     const origin = req.headers.origin;
//     console.log("Origin:", origin);
//     if (allowedOrigins.includes(origin)) {
//         res.setHeader('Access-Control-Allow-Origin', origin);
//     }
//     res.header('Access-Control-Allow-Credentials', true);
//     res.header('Access-Control-Allow-Methods', 'POST, GET, PUT, DELETE, PATCH, OPTIONS');
//     res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept')

//     if (req.method === "OPTIONS") {
//         return res.sendStatus(200);
//     }
//     next();
// })

app.use('/api/users', userRoutes);
app.use('/api/records', recordRoutes);

const seedUsers = require('./seeds/user');
seedUsers();



app.get('/', (req, res) => res.send('API Running'));

app.listen(3000, () => console.log('Server started on port 3000'));