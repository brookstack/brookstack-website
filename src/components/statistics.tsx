'use client';
import React from 'react';
import { Box, Container, Grid, Typography, Stack, Divider } from '@mui/material';
import StorageIcon from '@mui/icons-material/Storage'; // Represents Architecture
import SpeedIcon from '@mui/icons-material/Speed'; // Represents Impact
import HubIcon from '@mui/icons-material/Hub'; // Represents Tech/Integrations
import ShieldCheckIcon from '@mui/icons-material/Shield'; // Represents Trust

const stats = [
  {
    value: '250+',
    label: 'Cloud Native Systems',
    icon: <StorageIcon sx={{ color: '#b9a052' }} />,
    description: 'Highly resilient architectures deployed across global cloud infrastructures.',
  },
  {
    value: '65%',
    label: 'Operational Impact',
    icon: <SpeedIcon sx={{ color: '#b9a052' }} />,
    description: 'Mean reduction in system latency and operational overhead for global partners.',
  },
  {
    value: '12+',
    label: 'Core Technologies',
    icon: <HubIcon sx={{ color: '#b9a052' }} />,
    description: 'Mastery in React, Node.js, Go, and Python to build language-agnostic systems.',
  },
  {
    value: 'Zero',
    label: 'Vulnerability Target',
    icon: <ShieldCheckIcon sx={{ color: '#b9a052' }} />,
    description: 'Implementing Zero-Trust security layers as a standard for every enterprise build.',
  },
];

const Statistics = () => {
  return (
    <Box 
      component="section" 
      sx={{ 
        py: { xs: 10, md: 15 }, 
        backgroundColor: '#ffffff',
        position: 'relative'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={5}>
          {stats.map((stat, index) => (
            <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
              <Stack spacing={2} sx={{ textAlign: 'left' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                   {stat.icon}
                   <Divider sx={{ width: 20, borderColor: '#B7410E', borderBottomWidth: 2 }} />
                </Box>
                
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 800,
                    color: '#1a1a1a',
                    fontSize: { xs: '2.2rem', md: '2.8rem' },
                    letterSpacing: '-0.04em',
                  }}
                >
                  {stat.value}
                </Typography>

                <Typography
                  variant="subtitle2"
                  sx={{
                    fontWeight: 700,
                    color: '#B7410E', // Brand Crimson
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                  }}
                >
                  {stat.label}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: '#5a5a66',
                    lineHeight: 1.7,
                    pr: 2
                  }}
                >
                  {stat.description}
                </Typography>
              </Stack>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Statistics;