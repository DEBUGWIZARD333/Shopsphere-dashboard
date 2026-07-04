import React, { useState, useEffect } from 'react';
import axios from 'axios';
import io from 'socket.io-client';
import AnalyticsCards from './AnalyticsCards';
import { Grid, Box, Paper, Typography, List, ListItem, ListItemText, Table, TableBody, TableCell, TableHead, TableRow, Chip } from '@mui/material';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Dashboard = ({ token }) => {
  const [analytics, setAnalytics] = useState({});
  const [monthlySales, setMonthlySales] = useState([]);
  const [topCustomers, setTopCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [socketStatus, setSocketStatus] = useState('disconnected');

  useEffect(() => {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    
    // Socket.IO connection with robust reconnection handling
    setSocketStatus('connecting');
    const newSocket = io('http://localhost:5000', {
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
      transports: ['websocket', 'polling']
    });

    const safeFetchAnalytics = () => {
      if (newSocket.connected) fetchAnalytics();
      else console.debug('Socket not connected yet; skipping analytics fetch');
    };

    newSocket.on('connect', () => {
      console.info('Socket connected:', newSocket.id);
      setSocketStatus('connected');
      // Fetch latest data once connected
      fetchAnalytics();
      fetchTopCustomers();
      fetchOrders();
    });

    newSocket.on('connect_error', (err) => {
      console.warn('Socket connect_error:', err?.message || err);
      setSocketStatus('error');
    });

    newSocket.on('disconnect', (reason) => {
      console.warn('Socket disconnected:', reason);
      setSocketStatus('disconnected');
    });

    // When server notifies of new order, fetch updated analytics/orders
    newSocket.on('newOrder', (order) => {
      try {
        if (order && order._id) {
          // add to orders list locally and bump orderCount as an immediate update
          setOrders(prev => {
            try { return [...(prev || []), order]; } catch { return [order]; }
          });
          setAnalytics(prev => ({ ...(prev || {}), orderCount: (prev?.orderCount || 0) + 1 }));
        }
      } catch (e) {
        console.error('newOrder handler error:', e);
      }

      if (newSocket.connected) fetchAnalytics(); else safeFetchAnalytics();
    });

    // Listen for aggregated analytics pushed from server
    newSocket.on('analytics', (data) => {
      try {
        // merge incoming analytics payload into existing analytics state
        if (data && Object.keys(data).length) setAnalytics(prev => ({ ...(prev || {}), ...data }));
        if (data?.monthly) setMonthlySales(data.monthly);
        if (data?.topCustomers) setTopCustomers(data.topCustomers);
        if (data?.orderCount || data?.orders) fetchOrders();
      } catch (err) {
        console.error('Analytics socket handler error:', err);
      }
    });

    // If socket isn't connected immediately, still attempt initial fetches; they'll be refreshed on connect
    fetchTopCustomers();
    fetchOrders();

    return () => {
      newSocket.off('connect');
      newSocket.off('connect_error');
      newSocket.off('disconnect');
      newSocket.off('newOrder');
      newSocket.off('analytics');
      try { newSocket.close(); } catch (e) { /* ignore */ }
    };
  }, [token]);

  const fetchAnalytics = async () => {
    try {
      const [revenue, monthly] = await Promise.all([
        axios.get('http://localhost:5000/api/orders/analytics/revenue'),
        axios.get('http://localhost:5000/api/orders/analytics/monthly')
      ]);
      setAnalytics(prev => ({ ...(prev || {}), ...(revenue.data || {}) }));
      setMonthlySales(monthly.data);
    } catch (error) {
      console.error('Analytics error:', error);
    }
  };

  const fetchTopCustomers = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/orders/analytics/top-customers');
      setTopCustomers(res.data || []);
    } catch (err) {
      console.error('Top customers error:', err);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/orders');
      const list = res.data || [];
      setOrders(list);
      // Update analytics counts based on fetched orders as a fallback
      try {
        const orderCount = list.length;
        const customerCount = new Set((list || []).map(o => String(o.userId))).size;
        setAnalytics(prev => ({ ...(prev || {}), orderCount, customerCount }));
      } catch (err) {
        console.error('Error updating analytics from orders:', err);
      }
    } catch (err) {
      console.error('Orders fetch error:', err);
    }
  };

  return (
    <Box sx={{ 
      p: 3, 
      background: '#e0e5ec',
      minHeight: '100vh',
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      position: 'relative',
      overflow: 'hidden',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(circle at 15% 50%, rgba(90, 143, 176, 0.05) 0%, transparent 50%),
          radial-gradient(circle at 85% 80%, rgba(139, 111, 71, 0.05) 0%, transparent 50%)
        `,
        pointerEvents: 'none',
        zIndex: 0
      }
    }}>
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: '14px',
                background: '#e0e5ec',
                boxShadow: '8px 8px 16px #a3b1c6, -8px -8px 16px #ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem'
              }}
            >
              📊
            </Box>
            <Box>
              <Typography variant="h3" sx={{ 
                fontWeight: '900', 
                color: '#3a3a4a',
                textShadow: '2px 2px 4px rgba(255,255,255,0.8), -2px -2px 4px rgba(163,177,198,0.2)',
                letterSpacing: '0.5px',
                margin: 0
              }}>
                Analytics Dashboard
              </Typography>
              <Typography variant="subtitle1" sx={{ 
                color: '#5a8fb0', 
                fontWeight: '600',
                mt: 0.5
              }}>
                Real-time performance tracking & insights
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', mt: 2 }}>
            <Typography variant="body1" sx={{ 
              color: '#8b9dc3', 
              fontWeight: 500,
              fontSize: '1rem'
            }}>
              Live Status:
            </Typography>
            {/* Socket status indicator */}
            {(() => {
              const statusConfig = {
                connected: { label: '🟢 Connected', color: 'success', bgColor: '#c8e6c9' },
                connecting: { label: '🟡 Connecting...', color: 'warning', bgColor: '#fff9c4' },
                disconnected: { label: '⚪ Disconnected', color: 'default', bgColor: '#eeeeee' },
                error: { label: '🔴 Error', color: 'error', bgColor: '#ffcdd2' }
              };
              const config = statusConfig[socketStatus] || { label: '❓ Unknown', color: 'default', bgColor: '#eeeeee' };
              return (
                <Chip 
                  label={config.label} 
                  color={config.color} 
                  size="medium"
                  sx={{ 
                    fontWeight: '700',
                    boxShadow: '6px 6px 12px #a3b1c6, -6px -6px 12px #ffffff',
                    fontSize: '0.9rem',
                    background: config.bgColor,
                    animation: socketStatus === 'connecting' ? 'pulse 2s infinite' : 'none',
                    '@keyframes pulse': {
                      '0%, 100%': { opacity: 1 },
                      '50%': { opacity: 0.7 }
                    }
                  }} 
                />
              );
            })()}
          </Box>
        </Box>
      </Box>

        <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <AnalyticsCards data={analytics} />
        </Grid>
        <Grid item xs={12} md={8}>
          <Paper sx={{ 
            p: 4, 
            borderRadius: 3, 
            background: '#e0e5ec',
            boxShadow: '12px 12px 24px #a3b1c6, -12px -12px 24px #ffffff, inset 0 1px 2px rgba(255,255,255,0.3)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <img 
                  src="/graph-icon.svg" 
                  alt="Monthly Sales" 
                  style={{ width: '24px', height: '24px', objectFit: 'contain', color: '#3a3a4a' }}
                />
                <Typography variant="h6" sx={{ fontWeight: '800', color: '#3a3a4a', m: 0 }}>
                  Monthly Sales Revenue
                </Typography>
              </Box>
              <Box sx={{ 
                px: 1.5, 
                py: 0.5,
                background: '#e0e5ec',
                boxShadow: 'inset 3px 3px 6px #a3b1c6, inset -3px -3px 6px #ffffff',
                borderRadius: '20px',
                fontSize: '0.75rem',
                fontWeight: '700',
                color: '#5a8fb0'
              }}>
                LIVE
              </Box>
            </Box>
            <Bar
              data={{
                labels: monthlySales.map(m => `${m._id.year}-${String(m._id.month).padStart(2,'0')}`),
                datasets: [{
                  label: 'Revenue (₹)',
                  data: monthlySales.map(m => m.total || 0),
                  backgroundColor: [
                    'rgba(90, 143, 176, 0.8)',
                    'rgba(139, 111, 71, 0.8)',
                    'rgba(165, 108, 125, 0.8)',
                    'rgba(90, 143, 176, 0.6)',
                  ],
                  borderColor: [
                    'rgba(90, 143, 176, 1)',
                    'rgba(139, 111, 71, 1)',
                    'rgba(165, 108, 125, 1)',
                    'rgba(90, 143, 176, 1)',
                  ],
                  borderWidth: 3,
                  borderRadius: 8,
                }]
              }}
              options={{
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                  legend: {
                    labels: { font: { size: 12, weight: 'bold' } }
                  }
                },
                scales: {
                  y: {
                    beginAtZero: true,
                    ticks: { font: { size: 11 } }
                  },
                  x: {
                    ticks: { font: { size: 11 } }
                  }
                }
              }}
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ 
            p: 4, 
            borderRadius: 3, 
            background: '#e0e5ec',
            boxShadow: '12px 12px 24px #a3b1c6, -12px -12px 24px #ffffff, inset 0 1px 2px rgba(255,255,255,0.3)',
            border: '1px solid rgba(255,255,255,0.2)',
            height: '100%'
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
              <img 
                src="/top-customers-icon.svg" 
                alt="Top Customers" 
                style={{ width: '24px', height: '24px', objectFit: 'contain' }}
              />
              <Typography variant="h6" sx={{ fontWeight: '800', color: '#3a3a4a', m: 0 }}>
                Top Customers
              </Typography>
            </Box>
            <List sx={{ maxHeight: 300, overflow: 'auto' }}>
              {topCustomers.map((c, i) => (
                <ListItem key={i} divider sx={{ 
                  borderLeft: '4px solid #8b6f47', 
                  pl: 2, 
                  mb: 1.5,
                  background: '#e0e5ec',
                  borderRadius: '10px',
                  boxShadow: '4px 4px 8px #a3b1c6, inset 0 1px 2px rgba(255,255,255,0.5)',
                  '&:hover': {
                    boxShadow: '6px 6px 12px #a3b1c6, inset 0 1px 2px rgba(255,255,255,0.5)',
                    transform: 'translateX(4px)',
                    transition: 'all 0.3s ease'
                  }
                }}>
                  <ListItemText 
                    primary={`${i + 1}. ${c.name || c._id || 'N/A'}`}
                    secondary={`₹${c.total || 0}`}
                    primaryTypographyProps={{ fontWeight: 'bold', sx: { color: '#3a3a4a' } }}
                    secondaryTypographyProps={{ sx: { color: '#8b9dc3', fontWeight: 'bold' } }}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ 
            p: 4, 
            borderRadius: 3, 
            background: '#e0e5ec',
            boxShadow: '12px 12px 24px #a3b1c6, -12px -12px 24px #ffffff, inset 0 1px 2px rgba(255,255,255,0.3)',
            border: '1px solid rgba(255,255,255,0.2)'
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
              <img 
                src="/recent-orders-icon.svg" 
                alt="Recent Orders" 
                style={{ width: '24px', height: '24px', objectFit: 'contain' }}
              />
              <Typography variant="h6" sx={{ fontWeight: '800', color: '#3a3a4a', m: 0 }}>
                Recent Orders
              </Typography>
              <Box sx={{ 
                px: 1.5, 
                py: 0.5,
                background: '#e0e5ec',
                boxShadow: 'inset 3px 3px 6px #a3b1c6, inset -3px -3px 6px #ffffff',
                borderRadius: '20px',
                fontSize: '0.75rem',
                fontWeight: '700',
                color: '#5a8fb0'
              }}>
                TOP 10
              </Box>
            </Box>
            <Table sx={{ '& td': { borderBottom: '1px solid rgba(163, 177, 198, 0.2)' } }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>
                  <TableCell sx={{ fontWeight: '800', color: '#3a3a4a', fontSize: '0.95rem' }}>Order ID</TableCell>
                  <TableCell align="right" sx={{ fontWeight: '800', color: '#3a3a4a', fontSize: '0.95rem' }}>Amount</TableCell>
                  <TableCell sx={{ fontWeight: '800', color: '#3a3a4a', fontSize: '0.95rem' }}>Status</TableCell>
                  <TableCell sx={{ fontWeight: '800', color: '#3a3a4a', fontSize: '0.95rem' }}>Customer</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {orders.slice().reverse().slice(0,10).map(o => (
                  <TableRow key={o._id} sx={{ 
                    '&:hover': { 
                      backgroundColor: 'rgba(90, 143, 176, 0.05)',
                      boxShadow: '0 2px 4px rgba(163, 177, 198, 0.2)',
                      transition: 'all 0.3s ease'
                    } 
                  }}>
                    <TableCell sx={{ fontSize: '0.85rem', color: '#3a3a4a', fontWeight: '600' }}>{o._id.substring(0, 8)}...</TableCell>
                    <TableCell align="right" sx={{ fontWeight: '700', color: '#5a8fb0', fontSize: '0.95rem' }}>₹{o.amount}</TableCell>
                    <TableCell>
                      <Box sx={{
                        display: 'inline-block',
                        padding: '6px 14px',
                        borderRadius: '16px',
                        fontSize: '0.85rem',
                        fontWeight: 'bold',
                        backgroundColor: o.status === 'completed' ? '#c8e6c9' : '#fff9c4',
                        color: o.status === 'completed' ? '#2e7d32' : '#f57f17'
                      }}>
                        {o.status}
                      </Box>
                    </TableCell>
                    <TableCell sx={{ fontSize: '0.85rem' }}>{String(o.userId).substring(0, 8)}...</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Paper>
        </Grid>
        </Grid>
    </Box>
  );
};

export default Dashboard;
