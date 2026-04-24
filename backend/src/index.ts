import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http';
import { WebSocketServer } from 'ws';
import taskRoutes from './routes/task';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/sxx_tasks';

// Routes
app.use('/task', taskRoutes);

// Database connection
mongoose.connect(MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Create HTTP server
const server = http.createServer(app);

// WebSocket server for real-time updates
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  console.log('Client connected');
  
  ws.on('message', (message) => {
    console.log('Received:', message.toString());
    // Basic echo for testing, real app would broadcast based on team_id
  });

  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

// Pass wss to app so routes can broadcast
app.set('wss', wss);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
