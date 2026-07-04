import React from 'react';
import { Typography, Box } from '@mui/material';
import { TrendingUp, ShoppingCart, People } from '@mui/icons-material';

const AnalyticsCards = ({ data }) => {
  const totalRevenue = data?.totalRevenue ?? data?.total ?? 0;

  const CardItem = ({ icon: Icon, title, value, color, iconImage }) => (
    <Box sx={{
      mb: 2,
      borderRadius: 3,
      p: 3,
      background: '#e0e5ec',
      boxShadow: '10px 10px 20px #a3b1c6, -10px -10px 20px #ffffff, inset 0 1px 2px rgba(255,255,255,0.4)',
      border: '1px solid rgba(255,255,255,0.2)',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: '-100%',
        width: '100%',
        height: '100%',
        background: `linear-gradient(90deg, transparent, ${color}15, transparent)`,
        transition: 'left 0.6s ease',
        pointerEvents: 'none'
      },
      '&:hover::before': {
        left: '100%'
      },
      '&:hover': {
        boxShadow: '14px 14px 28px #a3b1c6, -14px -14px 28px #ffffff, inset 0 1px 2px rgba(255,255,255,0.4)',
        transform: 'translateY(-6px)',
      }
    }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="caption" sx={{ 
            color: '#8b9dc3', 
            fontWeight: '800', 
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            fontSize: '0.7rem'
          }}>
            {title}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
            <Typography variant="h4" sx={{ 
              fontWeight: '900', 
              color: color,
              letterSpacing: '-0.5px'
            }}>
              {value}
            </Typography>
          </Box>
        </Box>
        <Box sx={{
          width: 60,
          height: 60,
          borderRadius: '14px',
          background: '#e0e5ec',
          boxShadow: '6px 6px 12px #a3b1c6, -6px -6px 12px #ffffff, inset 0 1px 0 rgba(255,255,255,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.8rem'
        }}>
          <img 
            src={iconImage} 
            alt={title}
            style={{ width: '32px', height: '32px', objectFit: 'contain', color: color }}
          />
        </Box>
      </Box>
    </Box>
  );

  return (
    <>
      <CardItem icon={TrendingUp} title="Total Revenue" value={`₹${totalRevenue.toLocaleString()}`} color="#5a8fb0" iconImage="/revenue-icon.svg" />
      <CardItem icon={ShoppingCart} title="Total Orders" value={data?.orderCount ?? 7} color="#8b6f47" iconImage="/orders-icon.svg" />
      <CardItem icon={People} title="Active Customers" value={data?.customerCount ?? 3} color="#a56c7d" iconImage="/customers-icon.svg" />
    </>
  );
};

export default AnalyticsCards;
