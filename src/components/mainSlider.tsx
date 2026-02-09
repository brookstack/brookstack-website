'use client';

import React from 'react';
import {
    Box, Container, Typography, Button, Stack,
    Grid, AvatarGroup, Avatar,
    Link
} from '@mui/material';
import { motion } from 'framer-motion';
import CallMadeIcon from '@mui/icons-material/CallMade';

// Updated to use 'Plus Jakarta Sans' which matches the modern tech look in your images
const COLORS = {
    obsidian: '#0A0A0A',
    crimson: '#b52841',
    gold: '#ebcf9dff',
    border: 'rgba(255, 255, 255, 0.15)'
};

const BrookStackLandingPage = () => {
    return (
        <Box sx={{
            bgcolor: COLORS.obsidian,
            color: '#fff',
            overflow: 'hidden',
            fontFamily: '"Plus Jakarta Sans", "Inter", sans-serif' // High-end tech font stack
        }}>

            <Box sx={{
                position: 'relative',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                backgroundImage: `
          radial-gradient(circle at center, rgba(10, 10, 10, 0.1) 0%, rgba(10, 10, 10, 0.8) 100%), 
          url("/images/itguy.png")
        `,
                backgroundSize: 'cover',
                backgroundPosition: { xs: 'right 35% center', md: 'center' },
                backgroundAttachment: { xs: 'scroll', md: 'fixed' },
                py: { xs: 10, md: 0 }
            }}>

                <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
                    <Grid container spacing={{ xs: 8, md: 2 }} sx={{ alignItems: 'center' }}>

                        {/* LEFT SIDE: Mission-Critical Copy */}
                        <Grid size={{ xs: 12, md: 7 }} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
                            <Typography variant="h1" sx={{
                                fontWeight: 800,
                                fontSize: { xs: '2.8rem', sm: '3.5rem', md: '3rem' },
                                lineHeight: { xs: 1.1, md: 1.05 },
                                mb: 3,
                                letterSpacing: '-0.04em',
                                textShadow: '0 4px 15px rgba(0,0,0,0.6)'
                            }}>
                                Engineering <Box component="span" sx={{ color: COLORS.crimson }}>Systems </Box><br></br>
                                Powering Modern Enterprises
                            </Typography>

                            <Typography sx={{
                                color: 'rgba(255,255,255,0.85)',
                                fontSize: { xs: '1.1rem', md: '1.25rem' },
                                mb: 5,
                                maxWidth: { xs: '100%', md: '580px' },
                                mx: { xs: 'auto', md: 0 },
                                lineHeight: 1.6,
                                fontWeight: 400
                            }}>
                                We design and engineer modern software platforms — from enterprise systems and APIs to scalable digital products built for performance, security, and long-term growth.
                            </Typography>

                            <Stack
                                direction={{ xs: 'column', sm: 'row' }}
                                spacing={2}
                                sx={{ justifyContent: { xs: 'center', md: 'flex-start' } }}
                            >
                                <Button 
                                    component={Link}
                                    href='/services'
                                    variant="contained" sx={{
                                    bgcolor: COLORS.crimson,
                                    borderRadius: '100px',
                                    px: 4,
                                    py: 2,
                                    fontWeight: 400,
                                    fontSize: '1rem',
                                    textTransform: 'none',
                                    '&:hover': { bgcolor: '#961f34' }
                                }}>
                                    Our Solutions
                                </Button>
                                <Button 
                                    component= {Link}
                                    href='/services'
                                    variant="outlined" sx={{
                                    color: '#fff',
                                    borderColor: 'rgba(255,255,255,0.4)',
                                    borderRadius: '100px',
                                    px: 4,
                                    textTransform: 'none',
                                    backdropFilter: 'blur(10px)',
                                    '&:hover': { borderColor: '#fff' }
                                    
                                }}>
                                    Explore Projects →
                                </Button>
                            </Stack>
                        </Grid>

                        {/* RIGHT SIDE: The "Pulse" Feature Card */}
                        <Grid size={{ xs: 12, md: 5 }} sx={{ display: 'flex', justifyContent: { xs: 'center', md: 'flex-end' } }}>
                            <Box
                                component={motion.div}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                viewport={{ once: true }}
                                sx={{
                                    position: 'relative',
                                    width: '100%',
                                    maxWidth: { xs: '340px', md: '380px' },
                                    p: { xs: 4, md: 5 },
                                    bgcolor: 'rgba(255, 255, 255, 0.04)',
                                    backdropFilter: 'blur(45px)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    borderRadius: '48px',
                                    boxShadow: '0 40px 100px rgba(0,0,0,0.5)',
                                }}
                            >
                                {/* Gold Action Notch */}
                                <Box sx={{
                                    position: 'absolute',
                                    top: -12,
                                    right: -12,
                                    bgcolor: COLORS.gold,
                                    borderRadius: '50%',
                                    p: 1.8,
                                    display: 'flex',
                                    boxShadow: '0 15px 30px rgba(235, 207, 157, 0.3)',
                                    zIndex: 2,
                                    cursor: 'pointer',
                                    '&:hover': { transform: 'scale(1.1) rotate(15deg)' },
                                    transition: '0.3s'
                                }}>
                                    <CallMadeIcon sx={{ color: '#000', fontSize: '1.6rem' }} />
                                </Box>

                                <Typography variant="h4" sx={{
                                    fontWeight: 600,
                                    mb: 2,
                                    fontSize: { xs: '1.6rem', md: '1.5rem' },
                                    lineHeight: 1.1,
                                    letterSpacing: '-0.02em'
                                }}>
                                    Engineering <br /> Software that Scales
                                </Typography>
                                {/* Authority Pill */}
                                <Typography
                                    sx={{
                                        color: 'rgba(255,255,255,0.7)',
                                        mb: 6,
                                        fontSize: '0.95rem',
                                        lineHeight: 1.7,
                                        fontWeight: 400
                                    }}
                                >
                                    Scaling African innovation through borderless infrastructure and
                                    world-class software architecture designed for global impact.
                                </Typography>

                                {/* Authority Pill */}
                                <Stack
                                    direction="row"
                                    spacing={2}
                                    alignItems="center"
                                    sx={{
                                        bgcolor: COLORS.gold,
                                        borderRadius: '100px',
                                        p: 0.7,
                                        pr: 3,
                                        width: 'fit-content',
                                        boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
                                    }}
                                >
                                    <AvatarGroup max={3} sx={{ '& .MuiAvatar-root': { width: 32, height: 32, border: '1px solid rgba(0,0,0,0.1)' } }}>
                                        <Avatar
                                            alt="Kenya"
                                            src="https://flagcdn.com/w80/ke.png"
                                            imgProps={{ sx: { objectFit: 'cover' } }}
                                        />
                                        <Avatar
                                            alt="Nigeria"
                                            src="https://flagcdn.com/w80/tz.png"
                                            imgProps={{ sx: { objectFit: 'cover' } }}
                                        />
                                        <Avatar
                                            alt="South Africa"
                                            src="https://flagcdn.com/w80/za.png"
                                            imgProps={{ sx: { objectFit: 'cover' } }}
                                        />
                                    </AvatarGroup>

                                    <Box>
                                        <Typography sx={{ color: '#000', fontWeight: 900, fontSize: '0.85rem', lineHeight: 1 }}>
                                            Pan-African Tech
                                        </Typography>
                                        <Typography sx={{ color: '#000', fontSize: '0.65rem', fontWeight: 600 }}>
                                            Global Engineering Standards
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Box>
                        </Grid>

                    </Grid>
                </Container>
            </Box>
        </Box>
    );
};

export default BrookStackLandingPage;