import React, { useState } from 'react';
import axios from 'axios';
import { Box, TextField, Button, Typography, Alert, Paper, Container } from '@mui/material';

const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: 'admin@shopsphere.com',
    password: 'Admin@123'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      console.log('Attempting login with:', formData.email);
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      console.log('Login successful:', res.data);
      onLogin(res.data.user, res.data.token);
    } catch (err) {
      const errorMsg = err.response?.data?.error || err.message || 'Login failed';
      console.error('Login error:', errorMsg);
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: '#e0e5ec',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 2,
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
            radial-gradient(circle at 10% 40%, rgba(90, 143, 176, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 90% 60%, rgba(139, 111, 71, 0.1) 0%, transparent 50%)
          `,
          pointerEvents: 'none'
        }
      }}
    >
      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 1 }}>
        <Paper
          elevation={0}
          sx={{
            padding: 5,
            borderRadius: 4,
            background: '#e0e5ec',
            boxShadow: '20px 20px 40px #a3b1c6, -20px -20px 40px #ffffff, inset 0 1px 2px rgba(255,255,255,0.4)',
            border: '1px solid rgba(255,255,255,0.3)',
            backdropFilter: 'blur(10px)'
          }}
        >
          <Box sx={{ textAlign: 'center', marginBottom: 4 }}>
            <Box
              sx={{
                width: 80,
                height: 80,
                borderRadius: '16px',
                background: '#e0e5ec',
                boxShadow: '10px 10px 20px #a3b1c6, -10px -10px 20px #ffffff, inset 0 1px 2px rgba(255,255,255,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2.5rem',
                margin: '0 auto 1.5rem',
                transition: 'all 0.4s ease',
                '&:hover': {
                  transform: 'rotateY(360deg)',
                  boxShadow: '12px 12px 24px #a3b1c6, -12px -12px 24px #ffffff'
                }
              }}
            >
              🔐
            </Box>
            <Typography variant="h4" sx={{ fontWeight: '800', color: '#3a3a4a', letterSpacing: '0.5px', mb: 0.5 }}>
              Admin Login
            </Typography>
            <Typography variant="body2" sx={{ color: '#8b9dc3', marginTop: 1, fontSize: '0.95rem', fontWeight: 500 }}>
              Secure access to your ShopSphere dashboard
            </Typography>
          </Box>

          <Alert 
            severity="info" 
            sx={{ 
              marginBottom: 3, 
              background: '#e0e5ec', 
              color: '#3a3a4a',
              boxShadow: 'inset 4px 4px 8px #a3b1c6, inset -4px -4px 8px #ffffff',
              border: 'none',
              borderRadius: '12px',
              fontSize: '0.95rem',
              fontWeight: 500
            }}
          >
            📧 <strong>admin@shopsphere.com</strong> / 🔐 <strong>Admin@123</strong>
          </Alert>

          <Box component="form" onSubmit={handleSubmit}>
            <Typography variant="caption" sx={{ color: '#8b9dc3', fontWeight: 600, display: 'block', mb: 1 }}>
              Email Address
            </Typography>
            <TextField
              label="Email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              fullWidth
              margin="normal"
              variant="outlined"
              type="email"
              placeholder="admin@shopsphere.com"
              sx={{
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  background: '#e0e5ec',
                  borderRadius: '12px',
                  boxShadow: 'inset 4px 4px 8px #a3b1c6, inset -4px -4px 8px #ffffff',
                  border: 'none',
                  fontSize: '0.95rem',
                  '& fieldset': { border: 'none' },
                  '&:hover fieldset': { borderColor: 'transparent' },
                  '&.Mui-focused fieldset': { borderColor: 'transparent' },
                  transition: 'all 0.3s ease',
                  '&.Mui-focused': {
                    boxShadow: 'inset 6px 6px 12px #a3b1c6, inset -6px -6px 12px #ffffff'
                  }
                },
                '& .MuiOutlinedInput-input': { color: '#3a3a4a', fontWeight: 500 },
                '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                '& .MuiInputLabel-root': { color: '#8b9dc3', fontWeight: 600 }
              }}
            />
            
            <Typography variant="caption" sx={{ color: '#8b9dc3', fontWeight: 600, display: 'block', mb: 1 }}>
              Password
            </Typography>
            <TextField
              label="Password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              fullWidth
              margin="normal"
              variant="outlined"
              placeholder="Enter your password"
              sx={{
                mb: 2,
                '& .MuiOutlinedInput-root': {
                  background: '#e0e5ec',
                  borderRadius: '12px',
                  boxShadow: 'inset 4px 4px 8px #a3b1c6, inset -4px -4px 8px #ffffff',
                  border: 'none',
                  fontSize: '0.95rem',
                  '& fieldset': { border: 'none' },
                  '&:hover fieldset': { borderColor: 'transparent' },
                  '&.Mui-focused fieldset': { borderColor: 'transparent' },
                  transition: 'all 0.3s ease',
                  '&.Mui-focused': {
                    boxShadow: 'inset 6px 6px 12px #a3b1c6, inset -6px -6px 12px #ffffff'
                  }
                },
                '& .MuiOutlinedInput-input': { color: '#3a3a4a', fontWeight: 500 },
                '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                '& .MuiInputLabel-root': { color: '#8b9dc3', fontWeight: 600 }
              }}
            />
            
            {error && (
              <Alert 
                severity="error" 
                sx={{ 
                  marginTop: 2, 
                  marginBottom: 2,
                  background: '#e0e5ec', 
                  color: '#d32f2f',
                  boxShadow: 'inset 4px 4px 8px #a3b1c6, inset -4px -4px 8px #ffffff',
                  border: 'none',
                  borderRadius: '12px',
                  fontWeight: 500
                }}
              >
                {error}
              </Alert>
            )}
            
            <Button
              type="submit"
              variant="contained"
              fullWidth
              sx={{
                marginTop: 4,
                padding: '14px',
                fontSize: '1.05rem',
                fontWeight: '700',
                background: '#e0e5ec',
                color: '#3a3a4a',
                boxShadow: '10px 10px 20px #a3b1c6, -10px -10px 20px #ffffff, inset 0 1px 2px rgba(255,255,255,0.3)',
                border: 'none',
                borderRadius: '12px',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: '-100%',
                  width: '100%',
                  height: '100%',
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                  transition: 'left 0.5s ease'
                },
                '&:hover::before': {
                  left: '100%'
                },
                '&:hover': {
                  boxShadow: '14px 14px 28px #a3b1c6, -14px -14px 28px #ffffff, inset 0 2px 4px rgba(255,255,255,0.4)',
                  transform: 'translateY(-2px)',
                },
                transition: 'all 0.4s ease',
              }}
              disabled={loading}
            >
              {loading ? '⏳ Logging in...' : '🔓 Login to Dashboard'}
            </Button>
          </Box>

          <Box sx={{ marginTop: 3, pt: 3, borderTop: '1px solid rgba(163, 177, 198, 0.2)', textAlign: 'center' }}>
            <Typography variant="caption" sx={{ color: '#a3b1c6', fontWeight: 600 }}>
              ShopSphere © 2024 • All rights reserved
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;