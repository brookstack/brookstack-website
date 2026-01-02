'use client';
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#B7410E', // Hardcode here for initial load performance
    },
    secondary: {
      main: '#b9a052',
    },
    background: {
      default: '#f7f7ff',
    },
  },
  typography: {
    // This connects MUI Typography to your CSS variable
    fontFamily: 'var(--font)', 
  },
});

export default theme;