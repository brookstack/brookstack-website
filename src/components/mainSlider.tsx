'use client';

import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';

const MainSlider = () => {
    return (
        <Box
            component="section"
            id="home"
            sx={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                overflow: 'hidden',
                // --- BACKGROUND IMAGE CONFIGURATION ---
                backgroundImage: 'url("/images/itguy.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',

                // Light overlay to ensure black text is legible against the image
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    // backgroundColor: 'rgba(255, 255, 255, 0.45)', 
                    zIndex: 0,
                },
                // pt: 0 because the image should start at the very top
                pb: 8
            }}
        >
            {/* Ambient subtle glow sphere - moved zIndex up to sit above background */}
            <Box
                sx={{
                    position: 'absolute',
                    top: '-10%',
                    right: '-5%',
                    width: 600,
                    height: 600,
                    background: 'radial-gradient(circle, rgba(181, 39, 64, 0.05) 0%, transparent 70%)',
                    zIndex: 1,
                }}
            />

            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, pt: 12 }}>
                <Box sx={{ maxWidth: 900 }}>
                    <Typography
                        variant="h1"
                        sx={{
                            fontSize: { xs: '2.5rem', md: '4rem' }, // Slightly larger for impact
                            fontWeight: 800,
                            lineHeight: 1.05,
                            mb: 3,
                            color: '#ffffff', 
                            letterSpacing: '-0.04em',
                            fontFamily: 'var(--font)',
                            textShadow: '0 2px 10px rgba(0,0,0,0.3)',
                        }}
                    > 
                    Architecting <Box component="span" sx={{ color: '#b52841', fontWeight: 800, }}>Software Systems</Box> That Power Business Growth.
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{
                            fontSize: '1.2rem',
                            color: '#fff',
                            textShadow: '0 2px 10px rgba(0,0,0,0.3)',
                            maxWidth: 550,
                            mb: 5,
                            fontWeight: 400,
                            lineHeight: 1.6,
                        }}
                    >
                        We design and engineer modern software platforms — from enterprise systems
                        and APIs to scalable digital products built for performance, security,
                        and long-term growth.
                    </Typography>

                    <Button
                        href="#contact"
                        onClick={(e) => {
                            e.preventDefault();
                            const element = document.getElementById('contact');
                            if (element) {
                                const offset = 80;
                                const bodyRect = document.body.getBoundingClientRect().top;
                                const elementRect = element.getBoundingClientRect().top;
                                const elementPosition = elementRect - bodyRect;
                                const offsetPosition = elementPosition - offset;

                                window.scrollTo({
                                    top: offsetPosition,
                                    behavior: 'smooth'
                                });
                            }
                        }}
                        variant="contained"
                        sx={{
                            background: 'linear-gradient(135deg, #b52841 0%, #961f34 100%)',
                            color: '#ffffff',
                            padding: '1.1rem 2.8rem',
                            borderRadius: '16px',
                            fontWeight: 700,
                            fontSize: '1rem',
                            textTransform: 'none',
                            position: 'relative',
                            overflow: 'hidden',
                            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                            boxShadow: '0 8px 20px rgba(181, 39, 64, 0.25)',

                            '&::after': {
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                left: '-100%',
                                width: '100%',
                                height: '100%',
                                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)',
                                transition: 'all 0.6s ease',
                            },

                            '&:hover': {
                                background: 'linear-gradient(135deg, #c62d49 0%, #b52841 100%)',
                                transform: 'translateY(-4px)',
                                boxShadow: '0 15px 35px rgba(181, 39, 64, 0.4)',

                                '&::after': {
                                    left: '100%',
                                },
                            },
                            '&:active': {
                                transform: 'translateY(-1px)',
                            }
                        }}
                    >
                        Get In Touch
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

export default MainSlider;