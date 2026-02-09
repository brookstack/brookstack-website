'use client';
import React from 'react';
import { Box, Container, Grid, Typography, Link, Stack, Divider } from '@mui/material';

// Updated Logo Component: Pure Image using BrookStack2-01.png
const FooterLogo = () => (
    <Box
        sx={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
            mb: 3
        }}
        component="a"
        href="/"
    >
        <Box
            component="img"
            src="/images/logos/BrookStack2-01.png"
            alt="Brookstack Technologies"
            sx={{
                width: { xs: '210px', md: '270px' }, // Slightly smaller than navbar for footer balance
                height: 'auto',
                display: 'block',
                transition: 'opacity 0.3s ease',
                '&:hover': { opacity: 0.85 }
            }}
        />
    </Box>
);

const Footer = () => {
    const handleScroll = (e: React.MouseEvent, id: string): void => {
        e.preventDefault();
        const element = document.getElementById(id);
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
    };

    const goldAccent = '#D4AF37';
    const linkActionStyle = {
        fontSize: '0.9rem',
        color: 'rgba(255,255,255,0.7)',
        background: 'none',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
        textAlign: 'left',
        fontFamily: 'inherit',
        transition: 'all 0.3s ease',
        '&:hover': { color: '#b52841', transform: 'translateX(4px)' }
    };

    return (
        <Box
            component="footer"
            sx={{
                position: 'relative',
                overflow: 'hidden',
                backgroundColor: '#000',
                py: 10,
                mt: 'auto'
            }}
        >
            {/* 1. Background Image Layer */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundImage: 'url(/images/lagos-dark.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center center',
                    filter: 'blur(6px)',
                    transform: 'scale(1.1)',
                    zIndex: 1
                }}
            />

            {/* 2. Black Overlay Layer */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.75)',
                    zIndex: 2
                }}
            />
            {/* 3. Content Layer */}
            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 3 }}>
                <Grid container spacing={4} justifyContent="space-between">

                    {/* Column 1: Brand */}
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <FooterLogo />
                        <Typography variant="body2" sx={{ pr: { md: 4 }, color: 'rgba(255,255,255,0.6)' }}>
                            Strategic software architecture and precision software engineering for high-growth enterprise systems.
                        </Typography>
                    </Grid>

                    {/* Column 2: Expertise */}
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Typography variant="subtitle2" sx={{ color: goldAccent, fontWeight: 700, mb: 3, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                            Expertise
                        </Typography>
                        <Stack spacing={2}>
                            <Link href="/services" underline="none" sx={linkActionStyle}>
                                Enterprise Systems
                            </Link>
                            <Link href="/services" underline="none" sx={linkActionStyle}>
                                Digital Strategy
                            </Link>
                            <Link href="/services" underline="none" sx={linkActionStyle}>
                                Cyber Resilience
                            </Link>
                        </Stack>
                    </Grid>

                    {/* Column 3: Quick Links */}
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Typography variant="subtitle2" sx={{ color: goldAccent, fontWeight: 700, mb: 3, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                            Quick Links
                        </Typography>
                        <Stack spacing={2}>
                            <Link
                                href="/"
                                underline="none"
                                sx={linkActionStyle}
                            >
                                Home
                            </Link>

                            <Link
                                href="/about"
                                underline="none"
                                sx={linkActionStyle}
                            >
                                About Us
                            </Link>
                            <Link
                                href="/services"
                                underline="none"
                                sx={linkActionStyle}
                            >
                                Our Services
                            </Link>
                            <Link
                                href="/contacts"
                                underline="none"
                                sx={linkActionStyle}
                            >
                                Contact Us
                            </Link>
                            <Link
                                href="https://www.office.brookstack.com"
                                underline="none"
                                sx={linkActionStyle}
                                target="_blank"
                                rel="noopener"
                            >
                                Office Logins
                            </Link>

                        </Stack>
                    </Grid>

                    {/* Column 4: Inquiries */}
                    <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                        <Typography variant="subtitle2" sx={{ color: goldAccent, fontWeight: 700, mb: 3, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em' }}>Direct Inquiries</Typography>
                        <Typography variant="h6" sx={{ mb: 1, color: '#fff', fontWeight: 600, fontSize: '1rem' }}>business@brookstack.com</Typography>
                        <Typography variant="body2" sx={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>
                            Building the future of software with absolute precision.
                        </Typography>
                    </Grid>
                </Grid>
                <Divider sx={{ mt: 8, mb: 2, borderColor: 'rgba(255,255,255,0.1)' }} />
                {/* Copyright Section */}
                <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', letterSpacing: '0.05em', display: 'block' }}>
                        © {new Date().getFullYear()} Brookstack Technologies Limited | All rights reserved.
                    </Typography>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;