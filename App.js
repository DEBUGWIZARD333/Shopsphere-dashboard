import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import LandingPage from './components/LandingPage';
import { Box, AppBar, Toolbar, Typography, Button } from '@mui/material';
import { Logout as LogoutIcon } from '@mui/icons-material';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(null);

  const handleLogin = (userData, newToken) => {
    setToken(newToken);
    setUser(userData);
    localStorage.setItem('token', newToken);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    setCurrentPage('landing');
  };

  return (
    <Box sx={{ minHeight: '100vh', background: '#e0e5ec' }}>
      {token && (
        <AppBar 
          position="static" 
          elevation={0}
          sx={{ 
            background: '#e0e5ec',
            boxShadow: '0 8px 16px #a3b1c6, 0 -2px 4px #ffffff',
            borderBottom: '1px solid rgba(255,255,255,0.3)'
          }}
        >
          <Toolbar sx={{ py: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
              <Box 
                sx={{
                  width: 45,
                  height: 45,
                  borderRadius: '12px',
                  background: '#e0e5ec',
                  boxShadow: '8px 8px 16px #a3b1c6, -8px -8px 16px #ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  fontWeight: 'bold'
                }}
              >
                🛒
              </Box>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: '800', 
                  color: '#3a3a4a',
                  letterSpacing: '0.5px',
                  background: 'linear-gradient(135deg, #5a8fb0 0%, #8b6f47 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                ShopSphere
              </Typography>
            </Box>
            <Typography sx={{ mr: 3, color: '#3a3a4a', fontWeight: 500 }}>
              Welcome, <strong>{user?.name}</strong> <span style={{color: '#8b6f47'}}>({user?.role})</span>
            </Typography>
            <Button 
              color="inherit" 
              onClick={handleLogout} 
              startIcon={<LogoutIcon />}
              sx={{
                color: '#3a3a4a',
                background: '#e0e5ec',
                boxShadow: '4px 4px 8px #a3b1c6, -4px -4px 8px #ffffff',
                borderRadius: '8px',
                px: 2,
                '&:hover': {
                  boxShadow: '6px 6px 12px #a3b1c6, -6px -6px 12px #ffffff',
                  transform: 'translateY(-1px)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              Logout
            </Button>
          </Toolbar>
        </AppBar>
      )}

      {!token ? (
        <>
          {currentPage === 'landing' && (
            <LandingPage onGetStarted={() => setCurrentPage('login')} />
          )}
          {currentPage === 'login' && (
            <Login onLogin={handleLogin} />
          )}
        </>
      ) : (
        <Dashboard token={token} />
      )}
    </Box>
  );
}

export default App;
