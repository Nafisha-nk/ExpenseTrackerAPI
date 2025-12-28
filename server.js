const app = require('./src/app');
const connectDB = require('./src/config/database');
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const { MongoMemoryServer } = require('mongodb-memory-server');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Connect to MongoDB - Using in-memory for development
const connectDB = async () => {
  try {
    let mongoURI = process.env.MONGODB_URI;
    
    // If using localhost and it fails, use in-memory MongoDB
    if (process.env.NODE_ENV === 'development' && mongoURI.includes('localhost')) {
      console.log('Using MongoDB Memory Server for development...');
      const mongoServer = await MongoMemoryServer.create();
      mongoURI = mongoServer.getUri();
    }
    
    await mongoose.connect(mongoURI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    
    // Fallback to in-memory MongoDB
    console.log('Falling back to MongoDB Memory Server...');
    const mongoServer = await MongoMemoryServer.create();
    const mongoURI = mongoServer.getUri();
    await mongoose.connect(mongoURI);
    console.log('Connected to MongoDB Memory Server');
  }
};

// Import routes
const authRoutes = require('./src/routes/authRoutes');
const expenseRoutes = require('./src/routes/expenseRoutes');

// Use routes
app.use('/api/auth', authRoutes);
app.use('/api/expenses', expenseRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
    databaseType: 'In-Memory MongoDB'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 3000;

// Start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Expense Tracker API running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV}`);
    console.log(`Database: In-Memory MongoDB`);
  });
});