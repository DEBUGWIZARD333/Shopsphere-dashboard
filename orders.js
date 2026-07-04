const express = require('express');
const Order = require('../models/Order');
const { authMiddleware, adminOnly } = require('../middleware/auth');
const router = express.Router();

// Helper to emit analytics to connected clients
// Emit analytics to a provided target (either the io instance or a specific socket)
async function emitAnalytics(target) {
  try {
    const totalResult = await Order.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: null, total: { $sum: '$amount' } } }
    ]);
    const totalRevenue = totalResult[0]?.total || 0;

    const monthly = await Order.aggregate([
      { $match: { status: 'completed' } },
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          total: { $sum: '$amount' }
        }
      }
    ]);

    const topCustomers = await Order.aggregate([
      { $match: { status: 'completed' } },
      { $group: { _id: '$userId', total: { $sum: '$amount' } } },
      { $sort: { total: -1 } },
      { $limit: 5 },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'userInfo' } },
      { $unwind: { path: '$userInfo', preserveNullAndEmptyArrays: true } },
      { $project: { userId: '$_id', name: { $ifNull: ['$userInfo.name', 'Unknown'] }, total: 1, _id: 0 } }
    ]);

    const orderCount = await Order.countDocuments();
    const customerCount = (await Order.distinct('userId')).length;

    // Use the provided target to emit (it can be io or a socket)
    if (target && typeof target.emit === 'function') {
      target.emit('analytics', { totalRevenue, monthly, topCustomers, orderCount, customerCount });
    }
  } catch (err) {
    console.error('Error emitting analytics:', err);
  }
}

// expose emitAnalytics for server-side use
router.emitAnalytics = emitAnalytics;

router.use(authMiddleware);

// CREATE single order
router.post('/', async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ error: 'User not authenticated' });
    }

    const order = await Order.create({ ...req.body, userId: req.user._id });
    
    // Socket.IO Real-time
    const io = req.app.get('io');
    io.emit('newOrder', order);
    // Emit updated analytics to connected clients
    await emitAnalytics(io);
    
    res.status(201).json(order);
  } catch (err) {
    console.error('Order creation error:', err.message || err);
    res.status(400).json({ error: err.message || 'Failed to create order' });
  }
});

// BULK OPERATIONS (25 Marks)
router.post('/bulk', adminOnly, async (req, res) => {
  const orders = await Order.insertMany(req.body.orders);
  // Notify clients and emit analytics
  const io = req.app.get('io');
  io.emit('newOrdersBulk', { count: orders.length });
  await emitAnalytics(io);
  res.json({ count: orders.length });
});

router.get('/', async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { userId: req.user._id };
  const orders = await Order.find(filter);
  res.json(orders);
});

router.put('/bulk-update', adminOnly, async (req, res) => {
  const { ids, status } = req.body;
  const result = await Order.updateMany({ _id: { $in: ids } }, { status });
  const io = req.app.get('io');
  await emitAnalytics(io);
  res.json(result);
});

router.delete('/bulk-delete', adminOnly, async (req, res) => {
  const { ids } = req.body;
  const result = await Order.deleteMany({ _id: { $in: ids } });
  const io = req.app.get('io');
  await emitAnalytics(io);
  res.json(result);
});

// AGGREGATION ANALYTICS (20 Marks) ⭐
router.get('/analytics/revenue', adminOnly, async (req, res) => {
  const result = await Order.aggregate([
    { $match: { status: 'completed' } },
    { $group: { _id: null, total: { $sum: '$amount' } } }
  ]);
  res.json({ totalRevenue: result[0]?.total || 0 });
});

router.get('/analytics/monthly', adminOnly, async (req, res) => {
  const result = await Order.aggregate([
    { $match: { status: 'completed' } },
    {
      $group: {
        _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
        total: { $sum: '$amount' }
      }
    }
  ]);
  res.json(result);
});

router.get('/analytics/top-customers', adminOnly, async (req, res) => {
  const result = await Order.aggregate([
    { $match: { status: 'completed' } },
    { $group: { _id: '$userId', total: { $sum: '$amount' } } },
    { $sort: { total: -1 } },
    { $limit: 5 }
  ]);
  res.json(result);
});

module.exports = router;
