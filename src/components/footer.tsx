'use client';
import React from 'react';
import { Box, Container, Grid, Typography, Link, Stack, Divider } from '@mui/material';

// Reusable Logo Component for consistency
const Logo = () => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none', mb: 2 }} component="a" href="/">
        <Box
            sx={{
                width: 44,
                height: 38,
                borderRadius: '10px',
                backgroundColor: '#b52740',
                display: 'grid',
                placeItems: 'center',
            }}
        >
            <Box
                sx={{
                    width: 14,
                    height: 14,
                    borderRadius: '4px',
                    backgroundColor: '#fff',
                    boxShadow: '0 -4px 0 #fff, 0 4px 0 #fff',
                }}
            />
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.1rem', color: '#fff', letterSpacing: '-0.03em' }}>
                BROOKSTACK
            </Typography>
            <Typography variant="caption" sx={{ fontSize: '0.6rem', fontWeight: 600, color: '#b9a052', letterSpacing: '0.15em', textTransform: 'uppercase' }}>
                TECHNOLOGIES
            </Typography>
        </Box>
    </Box>
);

const Footer = () => {
    // Title color variable from your prompt
    const titleColor = '#b9a052';

    return (
        <Box component="footer" sx={{ backgroundColor: '#111', color: 'rgba(255,255,255,0.6)', py: 8, mt: 'auto' }}>
            <Container maxWidth="lg">
                <Grid container spacing={4}>

                    {/* Column 1: Brand */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Logo />
                        <Typography variant="body2" sx={{ lineHeight: 1.8, maxWidth: 300, mt: 1 }}>
                            Strategic software architecture and precision engineering for high-growth enterprise systems.
                        </Typography>
                    </Grid>

                    {/* Column 2: Solutions */}
                    <Grid size={{ xs: 6, md: 2 }}>
                        <Typography variant="subtitle2" sx={{ color: titleColor, fontWeight: 700, mb: 2, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
                            Our Expertise
                        </Typography>
                        <Stack spacing={1.5}>
                            <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#fff' } }}>Enterprise Systems Engineering</Link>
                            <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#fff' } }}>Digital Strategy & Transformation</Link>
                            <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#fff' } }}>Infrastructure & Cyber Resilliance</Link>
                        </Stack>
                    </Grid>

                    {/* Column 3: Company */}
                    <Grid size={{ xs: 6, md: 2 }}>
                        <Typography variant="subtitle2" sx={{ color: titleColor, fontWeight: 700, mb: 2, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
                            Useful Links
                        </Typography>
                        <Stack spacing={1.5}>
                            <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#fff' } }}>Home</Link>
                            <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#fff' } }}>About Brookstack</Link>
                            <Link href="#" color="inherit" underline="none" sx={{ fontSize: '0.9rem', '&:hover': { color: '#fff' } }}>Contact Us</Link>
                        </Stack>
                    </Grid>

                    {/* Column 4: Contact */}
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Typography variant="subtitle2" sx={{ color: titleColor, fontWeight: 700, mb: 2, textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '0.05em' }}>
                            Inquiries
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 1, color: '#fff', fontWeight: 500 }}>
                            business@brookstack.com
                        </Typography>
                        <Typography variant="body2" sx={{ fontStyle: 'italic' }}>
                            Building the future of enterprise tech with precision.
                        </Typography>
                    </Grid>

                </Grid>

                <Divider sx={{ my: 6, borderColor: 'rgba(255,255,255,0.1)' }} />

                <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', opacity: 0.5, letterSpacing: '0.02em' }}>
                    © {new Date().getFullYear()} Brookstack Technologies Limited | All rights reserved.
                </Typography>
            </Container>
        </Box>
    );
};

export default Footer;