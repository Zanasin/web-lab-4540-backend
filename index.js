const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load environment variables from .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use((req, res, next) => {
  console.log(`${req.method} request for ${req.url}`);
  next();
});

// Route imports
const workoutRoutes = require('./routes/workoutRoutes');
const userRoutes = require('./routes/userRoutes');
const trainerRoutes = require('./routes/trainerRoutes');
const scheduleRoutes = require('./routes/scheduleRoutes');

// Mount routes with /api prefixes
app.use('/api/workouts', workoutRoutes);
app.use('/api/users', userRoutes);
app.use('/api/trainers', trainerRoutes);
app.use('/api/schedules', scheduleRoutes);

// Optional check endpoint
app.get('/check', (req, res) => {
  res.json({ message: 'Hello from the router!' });
});

// Connect to MongoDB and start server
mongoose.connect(process.env.MongoDB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
  });

//install node js
// npm init -y
//npm i express dotenv
//nodemon -g  npm run dev
//env dotenv
//postman

//mongodv: 
//npm i mongodb mongoose (mongoose is what's known as an odm library and odm stands for object data modeling it basically wraps mongodb with
// an extra layer that allows us to use methods to read and write database documents and it also gives us a way to declare models and 
// schemas to ensure a more strict data structure)
//.env  MongoDB_URI="your_mongodb_connection_string"