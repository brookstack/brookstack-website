'use client';
import React from 'react';
import { Box, Container, Grid, Typography, Button, Stack } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

const About = () => {
    const points = [
        "Enterprise-Grade Software Architecture",
        "Scalable Cloud-Native Infrastructure",
        "Security-First Engineering Protocols",
        "Strategic Legacy Modernization"
    ];

    return (
        <Box
            component="section"
            sx={{
                py: { xs: 7, md: 10 },
                backgroundColor: '#fff',
                overflow: 'hidden'
            }}
        >
            <Container maxWidth="lg">
                <Grid container spacing={8} alignItems="center">

                    {/* Left Side: Branded Visual / Image */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box sx={{ position: 'relative' }}>
                            {/* Decorative Gold Element */}
                            <Box
                                sx={{
                                    position: 'absolute',
                                    top: -20,
                                    left: -20,
                                    width: 100,
                                    height: 100,
                                    borderTop: '4px solid #b9a052',
                                    borderLeft: '4px solid #b9a052',
                                    zIndex: 0
                                }}
                            />

                            <Box
                                component="img"
                                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80"
                                alt="Software Architecture and Systems"
                                sx={{
                                    width: '100%',
                                    height: 'auto',
                                    borderRadius: '24px',
                                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                                    position: 'relative',
                                    zIndex: 1
                                }}
                            />

                            {/* Floating "Experience" Badge */}
                            <Box
                                sx={{
                                    position: 'absolute',
                                    bottom: -30,
                                    right: { xs: 20, md: -30 },
                                    backgroundColor: '#b52740',
                                    color: '#fff',
                                    p: 3,
                                    borderRadius: '16px',
                                    boxShadow: '0 10px 30px rgba(181, 39, 64, 0.3)',
                                    zIndex: 2,
                                    textAlign: 'center'
                                }}
                            >
                                <Typography variant="h4" sx={{ fontWeight: 800, lineHeight: 1 }}>8+</Typography>
                                <Typography variant="caption" sx={{ textTransform: 'uppercase', fontWeight: 600, letterSpacing: 1 }}>
                                    Years of Precision
                                </Typography>
                            </Box>
                        </Box>
                    </Grid>

                    {/* Right Side: Content */}
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Stack spacing={3}>
                            <Typography
                                variant="subtitle2"
                                sx={{
                                    color: '#b9a052',
                                    fontWeight: 700,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.2em'
                                }}
                            >
                                Our Core Identity
                            </Typography>

                            <Typography
                                variant="h2"
                                sx={{
                                    fontWeight: 800,
                                    color: '#1a1a1a',
                                    lineHeight: 1.2,
                                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                                    letterSpacing: '-0.04em'
                                }}
                            >
                                Precision
                                <Box component="span" sx={{ color: '#b52740' }}> Software.</Box>
                            </Typography>

                            <Typography variant="body1" sx={{ color: '#5a5a66', fontSize: '1.1rem', lineHeight: 1.8 }}>
                                At Brookstack Technologies, we don't just develop software; we architect the digital
                                foundations of global enterprises. Our engineering philosophy is rooted in precision,
                                scalability, and the relentless pursuit of technical excellence. From complex
                                microservices to high-throughput APIs, we build with a security-first mindset.
                            </Typography>

                            <Grid container spacing={2} sx={{ my: 2 }}>
                                {points.map((point) => (
                                    <Grid size={{ xs: 12, sm: 6 }} key={point}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                            <CheckCircleOutlineIcon sx={{ color: '#b52740', fontSize: 20 }} />
                                            <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                                                {point}
                                            </Typography>
                                        </Box>
                                    </Grid>
                                ))}
                            </Grid>

                            <Box sx={{ pt: 2 }}>
                                <Button
                                    variant="outlined"
                                    sx={{
                                        borderColor: '#b52740',
                                        color: '#b52740',
                                        px: 4,
                                        py: 1.5,
                                        borderRadius: '12px',
                                        fontWeight: 700,
                                        '&:hover': {
                                            borderColor: '#961f34',
                                            backgroundColor: 'rgba(181, 39, 64, 0.05)'
                                        }
                                    }}
                                >
                                    Learn About Our Process
                                </Button>
                            </Box>
                        </Stack>
                    </Grid>

                </Grid>
            </Container>
        </Box>
    );
};

export default About;