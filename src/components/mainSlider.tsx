'use client';

import React from 'react';
import { Box, Container, Typography, Button, Stack } from '@mui/material';

const Logo = () => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        {/* The Crimson Logo Mark */}
        <Box
            sx={{
                width: 38,
                height: 38,
                borderRadius: '12px',
                backgroundColor: 'var(--accent)',
                display: 'grid',
                placeItems: 'center',
                boxShadow: '0 8px 20px rgba(181, 39, 64, 0.2)',
            }}
        >
            <Box
                sx={{
                    width: 16,
                    height: 16,
                    borderRadius: '5px',
                    backgroundColor: 'var(--bg)',
                    boxShadow: '0 -5px 0 var(--bg), 0 5px 0 var(--bg)',
                }}
            />
        </Box>
        {/* The Logo Text */}
        <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <Typography
                variant="h6"
                sx={{
                    fontWeight: 700,
                    fontSize: '1.25rem',
                    letterSpacing: '-0.03em',
                    color: 'var(--accent)',
                }}
            >
                BROOKSTACK
            </Typography>
            <Typography
                variant="caption"
                sx={{
                    fontSize: '0.65rem',
                    fontWeight: 600,
                    letterSpacing: '0.2em',
                    color: 'var(--secondary)',
                    textTransform: 'uppercase',
                }}
            >
                TECHNOLOGIES
            </Typography>
        </Box>
    </Box>
);

const MainSlider = () => {
    return (
        <Box
            component="section"
            sx={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                overflow: 'hidden',
                pt: 12, // Space for the navbar
                pb: 8
            }}
        >
            {/* Ambient subtle glow sphere */}
            <Box
                sx={{
                    position: 'absolute',
                    top: '-10%',
                    right: '-5%',
                    width: 600,
                    height: 600,
                    background: 'radial-gradient(circle, rgba(181, 39, 64, 0.05) 0%, transparent 70%)',
                    zIndex: -1,
                }}
            />

            <Container maxWidth="lg">
                <Box sx={{ maxWidth: 900 }}>
                    <Typography
                        variant="h1"
                        sx={{
                            fontSize: { xs: '2.6rem', md: '4.2rem' },
                            fontWeight: 700,
                            lineHeight: 1.1,
                            mb: 3,
                            color: 'var(--text-main)',
                            letterSpacing: '-0.04em',
                            fontFamily: 'var(--font)',
                        }}
                    >
                        Building <Box component="span" sx={{ color: 'var(--accent)' }}>Software Systems</Box><br />
                        That Scale With Precision.
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{
                            fontSize: '1.2rem',
                            color: 'var(--text-muted)',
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
                            // Use a slight linear gradient for a "metallic" high-end feel
                            background: 'linear-gradient(135deg, #b52740 0%, #961f34 100%)',
                            color: '#ffffff',
                            padding: '1.1rem 2.8rem',
                            borderRadius: '16px',
                            fontWeight: 700,
                            fontSize: '1rem',
                            textTransform: 'none',
                            position: 'relative',
                            overflow: 'hidden', // Necessary for the "shine" effect
                            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                            boxShadow: '0 8px 20px rgba(181, 39, 64, 0.25)',

                            // The "Highlight" Overlay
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
                                background: 'linear-gradient(135deg, #c62d49 0%, #b52740 100%)',
                                transform: 'translateY(-4px)', // Lift effect
                                boxShadow: '0 15px 35px rgba(181, 39, 64, 0.4)', // Glowing highlight

                                '&::after': {
                                    left: '100%', // Moving shine effect on hover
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