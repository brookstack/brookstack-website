'use client';
import React from 'react';
import { Box, Container, Grid, Typography, Link, Stack, Divider } from '@mui/material';

// Revised Logo with "Razor-Thin" precision
const Logo = () => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none', mb: 2 }} component="a" href="/">
        <Box 
            sx={{ 
                width: 44, 
                height: 38, 
                borderRadius: '6px', 
                backgroundColor: '#B7410E', 
                display: 'grid', 
                placeItems: 'center',
                boxShadow: '0 4px 12px rgba(183, 65, 14, 0.3)' 
            }}
        >
            <Box sx={{ width: 14, height: 14, borderRadius: '2px', backgroundColor: '#fff', boxShadow: '0 -4px 0 #fff, 0 4px 0 #fff' }} />
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, fontSize: '1.1rem', color: '#fff', letterSpacing: '-0.05em' }}>BROOKSTACK</Typography>
            <Typography variant="caption" sx={{ fontSize: '0.6rem', fontWeight: 800, color: '#D4AF37', letterSpacing: '0.25em', textTransform: 'uppercase' }}>TECHNOLOGIES</Typography>
        </Box>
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
        color: 'rgba(255,255,255,0.7)', // Slightly brighter for dark background
        background: 'none', 
        border: 'none',
        padding: 0, 
        cursor: 'pointer', 
        textAlign: 'left', 
        fontFamily: 'inherit',
        transition: 'all 0.3s ease',
        '&:hover': { color: '#B7410E', transform: 'translateX(4px)' }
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
                    filter: 'blur(6px)', // Reduced blur slightly for better definition
                    transform: 'scale(1.1)',
                    zIndex: 1
                }}
            />

            {/* 2. Black Overlay Layer - Adjusted transparency to show image more */}
            <Box
                sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0, 0, 0, 0.75)', // Lightened from 0.85
                    zIndex: 2
                }}
            />

            {/* 3. Content Layer */}
            <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 3 }}>
                <Grid container spacing={4} justifyContent="space-between">
                    
                    {/* Column 1: Brand - Spread to 3/12 width */}
                    <Grid size={{xs: 12, sm:6, md: 3}}>
                        <Logo />
                        <Typography variant="body2" sx={{ lineHeight: 1.8, pr: { md: 4 }, color: 'rgba(255,255,255,0.6)' }}>
                            Strategic software architecture and precision software engineering for high-growth enterprise systems.
                        </Typography>
                    </Grid>

                    {/* Column 2: Expertise - Spread to 3/12 width */}
                    <Grid size={{xs: 12, sm:6, md: 3}}>
                        <Typography variant="subtitle2" sx={{ color: goldAccent, fontWeight: 700, mb: 3, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                            Expertise
                        </Typography>
                        <Stack spacing={2}>
                            <Link component="button" onClick={(e) => handleScroll(e, 'solutions')} underline="none" sx={linkActionStyle}>Enterprise Systems</Link>
                            <Link component="button" onClick={(e) => handleScroll(e, 'solutions')} underline="none" sx={linkActionStyle}>Digital Strategy</Link>
                            <Link component="button" onClick={(e) => handleScroll(e, 'solutions')} underline="none" sx={linkActionStyle}>Cyber Resilience</Link>
                        </Stack>
                    </Grid>

                    {/* Column 3: Quick Links - Spread to 3/12 width */}
                    <Grid size={{xs: 12, sm:6, md: 3}}>
                        <Typography variant="subtitle2" sx={{ color: goldAccent, fontWeight: 700, mb: 3, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.1em' }}>
                            Quick Links
                        </Typography>
                        <Stack spacing={2}>
                            <Link component="button" onClick={(e) => handleScroll(e, 'home')} underline="none" sx={linkActionStyle}>Home</Link>
                            <Link component="button" onClick={(e) => handleScroll(e, 'about')} underline="none" sx={linkActionStyle}>About Us</Link>
                            <Link component="button" onClick={(e) => handleScroll(e, 'contact')} underline="none" sx={linkActionStyle}>Contact Us</Link>
                        </Stack>
                    </Grid>

                    {/* Column 4: Inquiries - Spread to 3/12 width */}
                    <Grid size={{xs: 12, sm:6, md: 3}}>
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