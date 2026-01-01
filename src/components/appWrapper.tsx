'use client';

import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Navbar from './navBar'; 
import theme from '@/theme';
import Footer from './footer';

interface AppWrapperProps {
  children: React.ReactNode;
}

const AppWrapper: React.FC<AppWrapperProps> = ({ children }) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      
      <Box 
        sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          minHeight: '100vh',
          backgroundColor: 'var(--bg)', 
        }}
      >
        <Navbar />

        <Box 
          component="main" 
          sx={{ 
            flexGrow: 1, // This pushes the footer down
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          {children}
        </Box>

        {/* Footer is now included globally */}
        <Footer />
      </Box>
    </ThemeProvider>
  );
};

export default AppWrapper;