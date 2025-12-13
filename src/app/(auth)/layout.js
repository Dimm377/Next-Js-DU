"use client";

import Box from '@mui/material/Box';

export default function AuthLayout({ children }) {
  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #1a1b2e 0%, #16172b 50%, #0f1020 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Circles */}
      <Box
        sx={{
          position: 'absolute',
          width: '120px',
          height: '120px',
          background: 'rgba(137, 180, 250, 0.06)',
          borderRadius: '50%',
          top: '10%',
          left: '5%',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '80px',
          height: '80px',
          background: 'rgba(137, 180, 250, 0.05)',
          borderRadius: '50%',
          bottom: '25%',
          left: '10%',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          width: '150px',
          height: '150px',
          background: 'rgba(137, 180, 250, 0.04)',
          borderRadius: '50%',
          bottom: '10%',
          right: '5%',
        }}
      />

      {/* Small stars/dots */}
      {[
        { top: '20%', left: '20%' },
        { top: '40%', left: '15%' },
        { top: '60%', right: '25%' },
        { top: '75%', left: '30%' },
        { top: '30%', right: '35%' },
        { bottom: '15%', left: '50%' },
        { top: '15%', right: '20%' },
        { bottom: '30%', right: '15%' },
      ].map((pos, i) => (
        <Box
          key={i}
          sx={{
            position: 'absolute',
            width: '4px',
            height: '4px',
            background: 'rgba(137, 180, 250, 0.4)',
            borderRadius: '50%',
            boxShadow: '0 0 4px rgba(137, 180, 250, 0.3)',
            ...pos,
          }}
        />
      ))}

      {/* Content */}
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        {children}
      </Box>
    </Box>
  );
}
