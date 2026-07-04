require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const http = require('http');
const { Server } = require('socket.io');

const authRoutes = require('./routes/auth');
const orderRoutes = require('./routes/orders');

const app = express();
const server = http.createServer(app);

// Socket.IO Setup
const io = new Server(server, {
  cors: { origin: process.env.FRONTEND_URL, methods: ['GET', 'POST'] }
});

// Log Socket.IO connections and send initial analytics to newly connected sockets
io.on('connection', (socket) => {
  console.log('Socket connected:', socket.id);
  try {
    // If orders router exposes emitAnalytics, use it to send current analytics to this socket
    const ordersRouter = require('./routes/orders');
    if (ordersRouter && typeof ordersRouter.emitAnalytics === 'function') {
      // send analytics only to this socket
      ordersRouter.emitAnalytics(socket);
    }
  } catch (err) {
    console.error('Error handling socket connection:', err);
  }

  socket.on('disconnect', (reason) => {
    console.log('Socket disconnected:', socket.id, reason);
  });
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.set('io', io);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);

// Temporary test route to trigger socket events (dev only)
app.get('/test/emit', (req, res) => {
  try {
    io.emit('newOrder', { _id: 'test-' + Date.now(), amount: 42, status: 'completed', userId: 'tester' });
    return res.json({ ok: true, emitted: 'newOrder' });
  } catch (err) {
    console.error('Test emit error:', err);
    return res.status(500).json({ ok: false, error: String(err) });
  }
});

// Status route to report connected Socket.IO clients
app.get('/test/status', (req, res) => {
  try {
    const namespace = io.of('/');
    const count = namespace.sockets.size || 0;
    const ids = Array.from(namespace.sockets.keys());
    return res.json({ ok: true, count, ids });
  } catch (err) {
    console.error('Status route error:', err);
    return res.status(500).json({ ok: false, error: String(err) });
  }
});

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB Connected');
    server.listen(process.env.PORT || 5000, () => {
      console.log('🚀 Server running on port 5000');
    });

    // Try to enable a MongoDB change stream to detect external order inserts/updates
    try {
      const ordersRouter = require('./routes/orders');
      const Order = require('./models/Order');
      const changeStream = Order.watch();
      changeStream.on('change', (change) => {
        console.log('Order collection change detected:', change.operationType);
        // Emit updated analytics to all connected clients
        if (ordersRouter && typeof ordersRouter.emitAnalytics === 'function') {
          try { ordersRouter.emitAnalytics(io); } catch (err) { console.error('ChangeStream emit error:', err); }
        }
      });
      changeStream.on('error', (err) => console.warn('ChangeStream error:', err));
      console.log('MongoDB change stream for orders initialized');
    } catch (err) {
      console.warn('Could not initialize MongoDB change stream (not a replica set?):', err.message || err);
    }
    // Fallback: periodic poll to emit analytics to all clients (helps when change streams are unavailable)
    try {
      const ordersRouter = require('./routes/orders');
      if (ordersRouter && typeof ordersRouter.emitAnalytics === 'function') {
        setInterval(() => {
          try {
            ordersRouter.emitAnalytics(io);
            console.debug('Periodic analytics emit to all clients');
          } catch (err) {
            console.warn('Periodic emit failed:', err.message || err);
          }
        }, 5000);
        console.log('Periodic analytics emitter initialized (5s)');
      }
    } catch (err) {
      console.warn('Could not initialize periodic analytics emitter:', err.message || err);
    }
  })
  .catch(err => console.error('❌ MongoDB Error:', err));
