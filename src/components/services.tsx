'use client';
import React from 'react';
import { Box, Container, Grid, Typography, Stack } from '@mui/material';
import { motion } from 'framer-motion';

const serviceData = [
    {
        title: 'Enterprise Systems Engineering9999',
        description: 'Architecting high-performance, mission-critical systems engineered for global scalability.',
    },
    {
        title: 'Digital Strategy & Transformation',
        description: 'Modernizing legacy infrastructure into high-velocity digital ecosystems for competitive growth.',
    },
    {
        title: 'Infrastructure & Cyber-Resilience',
        description: 'Securing enterprise cores with zero-trust, cloud-native environments and 99.9% uptime.',
    },
];

const Services = () => {
    return (
        <Box
            component="section"
            id="solutions"
            sx={{
                py: { xs: 10, md: 15 },
                backgroundColor: '#f8f9ff',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <Container maxWidth="lg">
                {/* Header Animation */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <Stack spacing={2} sx={{ mb: 8, alignItems: 'center', textAlign: 'center' }}>
                        <Box
                            sx={{
                                backgroundColor: 'rgba(212, 175, 55, 0.1)',
                                color: '#D4AF37',
                                px: 2,
                                py: 0.5,
                                borderRadius: '20px',
                                fontSize: '0.85rem',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: '0.1em'
                            }}
                        >
                            Why Brookstack
                        </Box>
                        <Typography
                            variant="h2"
                            sx={{
                                fontWeight: 800,
                                color: '#1a1a1a',
                                fontSize: { xs: '2.2rem', md: '3rem' },
                                letterSpacing: '-0.03em'
                            }}
                        >
                            Our <Box component="span" sx={{ color: '#b52841' }}>Expertise</Box>
                        </Typography>
                    </Stack>
                </motion.div>

                <Grid container spacing={4}>
                    {serviceData.map((service, index) => (
                        <Grid size={{ xs: 12, md: 4 }} key={index}>
                            {/* FIX: Wrap the content in a motion.div instead of animating the Grid itself.
                               This avoids the TypeScript "item" or "size" overload errors.
                            */}
                            <motion.div
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ 
                                    duration: 0.7, 
                                    delay: index * 0.2,
                                    ease: [0.21, 0.47, 0.32, 0.98] 
                                }}
                                style={{ height: '100%' }} // Ensure the motion div fills the grid height
                            >
                                <Box
                                    sx={{
                                        backgroundColor: '#ffffff',
                                        borderRadius: '35px',
                                        padding: { xs: '3rem 2rem', md: '4rem 3rem' },
                                        height: '100%',
                                        boxShadow: '0 15px 50px rgba(0,0,0,0.03)',
                                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                                        borderTop: '4px solid transparent',
                                        borderLeft: '1px solid rgba(0,0,0,0.01)',
                                        borderRight: '1px solid rgba(0,0,0,0.01)',
                                        borderBottom: '1px solid rgba(0,0,0,0.01)',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        cursor: 'pointer',
                                        '&:hover': {
                                            transform: 'translateY(-12px)',
                                            borderColor: 'rgba(0,0,0,0.05)',
                                            borderTopColor: '#b52841',
                                            boxShadow: '0 30px 60px rgba(183, 65, 14, 0.1)',
                                            '& .service-title': { color: '#b52841' }
                                        },
                                    }}
                                >
                                    <Typography
                                        variant="h5"
                                        className="service-title"
                                        sx={{
                                            color: '#D4AF37',
                                            fontWeight: 700,
                                            mb: 3,
                                            fontSize: '1.45rem',
                                            transition: 'color 0.3s ease',
                                        }}
                                    >
                                        {service.title}
                                    </Typography>
                                    <Typography
                                        variant="body1"
                                        sx={{ color: '#5a5a66', lineHeight: 1.8, fontSize: '1.05rem' }}
                                    >
                                        {service.description}
                                    </Typography>
                                </Box>
                            </motion.div>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default Services;