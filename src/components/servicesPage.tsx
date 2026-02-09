'use client';
import React from 'react';
import {
    Box,
    Container,
    Typography,
    Button,
    Stack,
    Grid,
    Card,
    useTheme,
    useMediaQuery,
    Breadcrumbs,
    Chip,
    Link
} from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { motion } from 'framer-motion';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SettingsSuggestIcon from '@mui/icons-material/SettingsSuggest';
import CodeIcon from '@mui/icons-material/Code';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import RouterIcon from '@mui/icons-material/Router';
import HeadsetIcon from '@mui/icons-material/Headset';
import SecurityIcon from '@mui/icons-material/Security';

const BrookStackServicesPage = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const BRAND_LIME = '#b52841';
    const DEEP_NAVY = '#fff';

    const coreServices = [
        {
            title: "Full-Stack Software Engineering",
            category: "Development",
            desc: "Building high-performance web and mobile platforms that bridge elite engineering with premium design.",
            icon: <CodeIcon />,
            image: "/images/engineer.jpeg"
        },
        {
            title: "Enterprise Digital Transformation",
            category: "Strategy",
            desc: "Architecting the roadmap for your enterprise to evolve through modern tech and streamlined digital workflows.",
            icon: <SettingsSuggestIcon />,
            image: "/images/transform.jpg"
        },
        {
            title: "Cloud & Domain Ecosystems",
            category: "Infrastructure",
            desc: "Engineering the resilient cloud foundations and secure domain architectures that power your global presence.",
            icon: <CloudQueueIcon />,
            image: "/images/cloud2.jpg"
        },
        {
            title: "Managed Network Architecture",
            category: "Connectivity",
            desc: "Designing unbreakable, high-speed networks and IT environments for seamless, secure enterprise operations.",
            icon: <RouterIcon />, // Import from '@mui/icons-material/Router'
            image: "/images/network1.webp"
        },
        {
            title: "Omni-Channel Support Systems",
            category: "Operations",
            desc: "Deploying intelligent, scalable call center and communication hubs to modernize your customer engagement.",
            icon: <HeadsetIcon />, // Import from '@mui/icons-material/Headset'
            image: "/images/callcenter.jpg"
        },
        {
            title: "Cyber-Security & Resilliance",
            category: "Security",
            desc: "Hardening your digital perimeter with advanced encryption and proactive threat detection to protect your assets.",
            icon: <SecurityIcon />,
            image: "/images/cybersec2.jpg"
        }
    ];

    return (
        <Box sx={{ bgcolor: '#fff' }}>
            {/* 1. HERO BANNER */}
            <Box
                sx={{
                    height: '300px',
                    position: 'relative',
                    backgroundImage: `url('/images/engteam.jpg')`,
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
                        Our Services
                    </Typography>
                    <Breadcrumbs
                        separator={<NavigateNextIcon fontSize="small" sx={{ color: '#fff' }} />}
                        sx={{ display: 'flex', justifyContent: 'center', '& .MuiBreadcrumbs-li': { color: '#fff' } }}
                    >
                        <Link underline="hover" color="inherit" href="/" sx={{ fontSize: '0.9rem' }}>
                            Home
                        </Link>
                        <Typography sx={{ fontSize: '0.9rem', fontWeight: 600 }}>
                            Our Services
                        </Typography>
                    </Breadcrumbs>
                </Box>
            </Box>

            {/* 1. HERO SECTION: Service Focus */}
            <Box sx={{ pt: { xs: 10, md: 7}, pb: { xs: 10, md: 2 }, bgcolor: '#fdfaf5' }}>
                <Container maxWidth="lg">
                    <Box sx={{ maxWidth: '800px' }}>
                        <Typography  sx={{ fontWeight: 700, fontSize: { xs: '1.8rem', md: '2.5rem' }, mt: 2, mb: 3, color: '#111', lineHeight: 1.1 }}>
                        Built to Scale. Engineered to Last
                        </Typography>
                        <Typography sx={{ fontSize: '1.2rem', color: '#4b5563', mb: 5, lineHeight: 1.6 }}>
                            We provide the technical muscle and architectural foresight required to build, secure, and scale high-impact digital products.
                        </Typography>
                    </Box>
                </Container>
            </Box>

            <Box sx={{ bgcolor: '#fff' }}>

                {/* 2. SERVICES GRID (Based exactly on your Card Reference) */}
                <Box sx={{ py: 5 }}>
                    <Container maxWidth="lg">
                        <Grid container spacing={4} sx={{mb:4}}>
                            {coreServices.map((service, i) => (
                                <Grid size={{ xs: 12, md: 4 }} key={i}>
                                    <Card
                                        elevation={0}
                                        sx={{
                                            borderRadius: '32px',
                                            border: '1px solid #eee',
                                            height: '100%',
                                            transition: '0.3s',
                                            '&:hover': { transform: 'translateY(-10px)', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }
                                        }}
                                    >
                                        <Box sx={{ position: 'relative', p: 1.5 }}>
                                            <Box
                                                component="img"
                                                src={service.image}
                                                sx={{ width: '100%', height: 250, objectFit: 'cover', borderRadius: '24px' }}
                                            />
                                            <Chip
                                                label={service.category}
                                                sx={{
                                                    position: 'absolute',
                                                    bottom: 30,
                                                    left: 30,
                                                    bgcolor: BRAND_LIME,
                                                    color: DEEP_NAVY,
                                                    fontWeight: 800,
                                                    borderRadius: '12px',
                                                    height: '40px',
                                                    px: 1
                                                }}
                                            />
                                        </Box>
                                        <Box sx={{ p: 4, pt: 1, display: 'flex', alignItems: 'flex-start' }}>
                                            <Box sx={{ mt: 0.5, mr: 2 }}>
                                                <PlayArrowIcon sx={{ color: BRAND_LIME, fontSize: '2.5rem' }} />
                                            </Box>
                                            <Box>
                                                <Typography variant="h5" sx={{ fontWeight: 900, color: "#111", mb: 1 }}>
                                                    {service.title}
                                                </Typography>
                                                <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.7 }}>
                                                    {service.desc}
                                                </Typography>
                                            </Box>
                                        </Box>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                        <Stack direction={{ xs: 'column', sm: 'row', }} spacing={2}>
                            <Button variant="contained" sx={{ bgcolor: '#111', color: '#fff', px: 5, py: 2, borderRadius: '40px', fontWeight: 700, textTransform: 'none' }}>
                                Request a Service
                            </Button>
                            <Button variant="outlined" sx={{ borderColor: '#111', color: '#111', px: 5, py: 2, borderRadius: '40px', fontWeight: 700, textTransform: 'none' }}>
                                View Case Studies
                            </Button>
                        </Stack>
                    </Container>
                </Box>
            </Box>
        </Box>
    );
};

export default BrookStackServicesPage;