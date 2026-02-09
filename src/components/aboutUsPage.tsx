'use client';
import React from 'react';
import {
    Box,
    Container,
    Typography,
    Button,
    Stack,
    Avatar,
    Breadcrumbs,
    Link,
    Grid
} from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import TargetIcon from '@mui/icons-material/AdsClick';
import VisionIcon from '@mui/icons-material/Visibility';
import AwardIcon from '@mui/icons-material/EmojiEvents';
import Navbar from './navBar';

const AboutBrookstack = () => {
    // Brand Colors
    const maroon = '#b52841';
    const obsidian = '#0d1b54';

    return (
        <Box sx={{ bgcolor: '#fff' }}>
            <Navbar />

            {/* 1. HERO BANNER */}
            <Box
                sx={{
                    height: '300px',
                    position: 'relative',
                    backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        bgcolor: 'rgba(31, 31, 33, 0.85)',
                        zIndex: 1,
                    },
                }}
            >
                <Box sx={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
                    <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                        About us
                    </Typography>
                    <Breadcrumbs
                        separator={<NavigateNextIcon fontSize="small" sx={{ color: '#fff' }} />}
                        sx={{ display: 'flex', justifyContent: 'center', '& .MuiBreadcrumbs-li': { color: '#fff' } }}
                    >
                        <Link underline="hover" color="inherit" href="/" sx={{ fontSize: '0.9rem' }}>
                            Home
                        </Link>
                        <Typography sx={{ fontSize: '0.9rem', fontWeight: 600 }}>
                            About Us
                        </Typography>
                    </Breadcrumbs>
                </Box>
            </Box>

            {/* 2. CONTENT SECTION */}
            <Container maxWidth="lg" sx={{ py: 10 }}>
                <Grid container spacing={4} alignItems="flex-start">
                    <Grid size={{ xs: 12, md: 4 }}>
                        <Typography variant="h6" sx={{ color: maroon, fontWeight: 'bold', mb: 1 }}>
                            About Brookstack
                        </Typography>
                        <Typography variant="h4" sx={{ fontWeight: 800, color: obsidian, lineHeight: 1.2, mb: 6 }}>
                            The Tech Stack for Business Success
                        </Typography>

                        <Stack spacing={4}>
                            {[
                                { title: 'Our Mission', icon: <TargetIcon />, content: "To bridge the gap between complex challenges and elegant software through architectural excellence." },
                                { title: 'Our Vision', icon: <VisionIcon />, content: "To become the global gold standard for software architecture, defining how market leaders build, scale, and secure their digital legacies." },
                                { title: 'Our Core Values', icon: <AwardIcon />, content: "We build with integrity, ensuring every solution we create is simple to use, impossible to break, and designed to scale with your success." }
                            ].map((item, index) => (
                                <Box key={index} sx={{ display: 'flex', gap: 2.5 }}>
                                    <Avatar sx={{ bgcolor: 'rgba(181, 40, 65, 0.08)', color: maroon, borderRadius: 2, width: 56, height: 56 }}>
                                        {item.icon}
                                    </Avatar>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 700, color: obsidian }}>{item.title}</Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, lineHeight: 1.6 }}>
                                            {item.content}
                                        </Typography>
                                    </Box>
                                </Box>
                            ))}
                        </Stack>
                    </Grid>

                    <Grid size={{ xs: 12, md: 8 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 4 }}>
                            <Button
                                variant="outlined"
                                sx={{
                                    borderRadius: 2,
                                    textTransform: 'none',
                                    px: 4,
                                    py: 1.5,
                                    fontWeight: 600,
                                    color: maroon,
                                    borderColor: maroon,
                                    '&:hover': { borderColor: maroon, bgcolor: 'rgba(181, 40, 65, 0.04)' }
                                }}
                            >
                                Know More
                            </Button>
                        </Box>
                        <Grid container spacing={3}>
                            <Grid size={{ xs: 12, sm: 7 }}>
                                <Box
                                    component="img"
                                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
                                    sx={{ width: '100%', height: 320, objectFit: 'cover', borderRadius: 6 }}
                                />
                                <Typography variant="body2" sx={{ mt: 3, color: 'text.secondary', lineHeight: 1.8 }}>
                                    Brookstack focuses on delivering scalable digital solutions that bridge the gap between complex engineering and user-centric design. We believe that great software should be a silent engine for your success, sophisticated under the hood, yet simple and reliable on the surface.
                                </Typography>
                            </Grid>
                            <Grid size={{ xs: 12, sm: 5 }}>
                                <Box
                                    component="img"
                                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2"
                                    sx={{ width: '100%', height: 480, objectFit: 'cover', borderRadius: '50px 50px 50px 0px' }}
                                />
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </Container>

            {/* 3. IT SOLUTIONS SECTION */}
            <Box sx={{ bgcolor: '#fdfaf5', py: 10 }}> {/* Light cream to contrast the obsidian/maroon */}
                <Container maxWidth="lg">
                    <Grid container spacing={6} alignItems="center">
                        <Grid size={{ xs: 12, md: 6 }}>
                            <Box
                                component="img"
                                src="https://images.unsplash.com/photo-1556761175-b413da4baf72"
                                sx={{ width: '100%', borderRadius: '40px 40px 0 40px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                            />
                        </Grid>

                        <Grid size={{ xs: 12, md: 6 }}>
                            <Typography variant="subtitle2" sx={{ color: maroon, fontWeight: 'bold' }}>
                                Why Choose Us
                            </Typography>
                            <Typography variant="h4" fontWeight="bold" sx={{ mb: 3, color: obsidian }}>
                                Turning Ambitious Ideas Into Global Digital Assets
                            </Typography>
                            <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>
                                We believe in deep-rooted partnerships. When we join your project, we integrate into your culture, align with your KPIs, and treat your codebase like our own masterpiece.
                            </Typography>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                <Box sx={{
                                    width: 130, height: 130, borderRadius: '50%',
                                    border: `2px dashed ${maroon}`, display: 'flex',
                                    alignItems: 'center', justifyContent: 'center', flexDirection: 'column'
                                }}>
                                    <Typography variant="h3" fontWeight="900" sx={{ color: maroon }}>7</Typography>
                                    <Typography variant="caption" sx={{ textAlign: 'center', px: 1, fontWeight: 700, color: obsidian }}>YEARS OF EXPERIENCE</Typography>
                                </Box>
                                <Box
                                    component="img"
                                    src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
                                    sx={{ width: 220, height: 150, objectFit: 'cover', borderRadius: 4 }}
                                />
                            </Box>
                        </Grid>
                    </Grid>

                    <Grid container spacing={4} sx={{ mt: 8 }}>
                        {[
                            { title: 'Technical Audit', icon: <TargetIcon />, desc: 'Deconstructing architecture to identify bottlenecks and performance.' },
                            { title: 'Rapid Development', icon: <VisionIcon />, desc: 'Elite engineers building with high-transparency sprints and CI/CD.' },
                            { title: 'Strategic Advisory', icon: <AwardIcon />, desc: 'World-class tech leadership to guide your enterprise scaling.' }
                        ].map((item, index) => (
                            <Grid size={{ xs: 12, md: 4 }} key={index}>
                                <Box sx={{ display: 'flex', gap: 2 }}>
                                    <Avatar sx={{ bgcolor: '#fff', color: maroon, borderRadius: 2, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
                                        {item.icon}
                                    </Avatar>
                                    <Box>
                                        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: obsidian }}>{item.title}</Typography>
                                        <Typography variant="caption" color="text.secondary" sx={{ lineHeight: 1.5 }}>
                                            {item.desc}
                                        </Typography>
                                    </Box>
                                </Box>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
            </Box>
        </Box>
    );
};

export default AboutBrookstack;