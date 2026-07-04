import React from 'react';
import { Box, Button, Typography, Container } from '@mui/material';
import { ArrowForward } from '@mui/icons-material';

const LandingPage = ({ onGetStarted }) => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: '#e0e5ec',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#3a3a4a',
        textAlign: 'center',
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
            radial-gradient(circle at 20% 50%, rgba(90, 143, 176, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(139, 111, 71, 0.08) 0%, transparent 50%),
            radial-gradient(circle at 40% 20%, rgba(165, 108, 125, 0.06) 0%, transparent 50%)
          `,
          pointerEvents: 'none',
          zIndex: 1
        }
      }}
    >
      <Container maxWidth="sm" sx={{ position: 'relative', zIndex: 2 }}>
        <Box
          sx={{
            padding: 5,
            borderRadius: 4,
            background: '#e0e5ec',
            boxShadow: '24px 24px 48px #a3b1c6, -24px -24px 48px #ffffff, inset 0 1px 2px rgba(255,255,255,0.5)',
            border: '1px solid rgba(255,255,255,0.4)',
            backdropFilter: 'blur(10px)'
          }}
        >
          {/* Logo */}
          <Box
            sx={{
              width: 100,
              height: 100,
              borderRadius: '20px',
              background: '#e0e5ec',
              boxShadow: '12px 12px 24px #a3b1c6, -12px -12px 24px #ffffff, inset 0 1px 2px rgba(255,255,255,0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3rem',
              margin: '0 auto 2rem',
              transition: 'all 0.4s ease',
              '&:hover': {
                transform: 'scale(1.1) rotateY(10deg)',
                boxShadow: '16px 16px 32px #a3b1c6, -16px -16px 32px #ffffff'
              }
            }}
          >
            🛍️
          </Box>

          <Typography
            variant="h2"
            sx={{
              fontWeight: '900',
              marginBottom: 1,
              color: '#3a3a4a',
              textShadow: '2px 2px 4px rgba(255,255,255,0.6), -2px -2px 4px rgba(163,177,198,0.3)',
              letterSpacing: '1px',
              fontSize: { xs: '2rem', sm: '3rem' }
            }}
          >
            ShopSphere
          </Typography>

          <Box
            sx={{
              height: '3px',
              width: '60px',
              background: 'linear-gradient(90deg, #5a8fb0 0%, #8b6f47 50%, #a56c7d 100%)',
              margin: '1.5rem auto 2rem',
              borderRadius: '2px',
              boxShadow: '0 4px 8px rgba(90, 143, 176, 0.2)'
            }}
          />
          
          <Typography
            variant="h5"
            sx={{
              marginBottom: 2,
              fontWeight: '600',
              color: '#5a8fb0',
              fontSize: '1.4rem',
              letterSpacing: '0.5px'
            }}
          >
            Advanced Analytics Dashboard
          </Typography>

          <Typography
            variant="body1"
            sx={{
              marginBottom: 4,
              fontSize: '1.05rem',
              color: '#8b9dc3',
              lineHeight: 1.9,
              fontWeight: 500
            }}
          >
            Track your sales in real-time, analyze top customers, and monitor monthly trends with powerful insights. 
            Make data-driven decisions to grow your business faster.
          </Typography>

          <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap', mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#5a8fb0', fontWeight: 600 }}>
              <span style={{ fontSize: '1.3rem' }}>📊</span> Real-time Analytics
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#8b6f47', fontWeight: 600 }}>
              <span style={{ fontSize: '1.3rem' }}>💡</span> Smart Insights
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#a56c7d', fontWeight: 600 }}>
              <span style={{ fontSize: '1.3rem' }}>⚡</span> Easy to Use
            </Box>
          </Box>

          <Button
            onClick={onGetStarted}
            variant="contained"
            endIcon={<ArrowForward />}
            sx={{
              backgroundColor: '#e0e5ec',
              color: '#3a3a4a',
              padding: '16px 48px',
              fontSize: '1.1rem',
              fontWeight: '700',
              borderRadius: '50px',
              border: 'none',
              boxShadow: '12px 12px 24px #a3b1c6, -12px -12px 24px #ffffff, inset 0 1px 2px rgba(255,255,255,0.3)',
              background: 'linear-gradient(135deg, #e0e5ec 0%, #e8eef5 100%)',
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
                boxShadow: '16px 16px 32px #a3b1c6, -16px -16px 32px #ffffff, inset 0 2px 4px rgba(255,255,255,0.4)',
                transform: 'translateY(-4px)',
              },
              transition: 'all 0.4s ease',
            }}
          >
            Get Started
          </Button>

          <Box sx={{ marginTop: 5, pt: 3, borderTop: '1px solid rgba(163, 177, 198, 0.2)' }}>
            <Typography variant="caption" sx={{ color: '#a3b1c6', fontWeight: 600, fontSize: '0.9rem' }}>
              Join thousands of merchants tracking their analytics
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default LandingPage;
