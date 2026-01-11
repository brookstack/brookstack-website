'use client';
import React from 'react';
import { Box, Container, Grid, Typography, Stack, Divider } from '@mui/material';
import StorageIcon from '@mui/icons-material/Storage'; 
import SpeedIcon from '@mui/icons-material/Speed'; 
import HubIcon from '@mui/icons-material/Hub'; 
import ShieldCheckIcon from '@mui/icons-material/Shield'; 
import { motion } from 'framer-motion'; // Animation library

const stats = [
  {
    value: '70+',
    label: 'Cloud Native Systems',
    icon: <StorageIcon sx={{ color: '#b9a052' }} />,
    description: 'Highly resilient software architectures built and deployed across global cloud infrastructures.',
  },
  {
    value: '75%+',
    label: 'Operational Impact',
    icon: <SpeedIcon sx={{ color: '#b9a052' }} />,
    description: 'Streamlined organizational throughput via automated workflows and reduced manual overhead.'
  },
  {
    value: '12+',
    label: 'Core Technologies',
    icon: <HubIcon sx={{ color: '#b9a052' }} />,
    // Optimized phrasing used here
    description: 'Expertly building fast, reliable software using modern tools like Java, React, Node.js, Go, and Python.',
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
              {/* Animation Wrapper */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1, // Creates a staggered "wave" effect
                  ease: "easeOut" 
                }}
              >
                <Stack spacing={2} sx={{ textAlign: 'left' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                     {stat.icon}
                     <Divider sx={{ width: 20, borderColor: '#b52841', borderBottomWidth: 2 }} />
                  </Box>
                  
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      color: '#1a1a1a',
                      fontSize: { xs: '2.2rem', md: '2.8rem' },
                      letterSpacing: '-0.04em',
                      fontFamily: 'inherit' // Ensures font safety
                    }}
                  >
                    {stat.value}
                  </Typography>

                  <Typography
                    variant="subtitle2"
                    sx={{
                      fontWeight: 700,
                      color: '#b52841', 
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
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Statistics;