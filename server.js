const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db'); 
const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile'); 
const session = require('express-session');
const path = require("path");

dotenv.config();
connectDB(); 

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('frontend'));

app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);  

app.get('/', (req, res) => res.send('API Running'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
