'use client';
import React from 'react';
import {
    Box,
    Container,
    Typography,
    Card,
    Button,
    Stack,
    Link,
    Grid, 
    Breadcrumbs
} from '@mui/material';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { motion, Variants } from 'framer-motion';
import ChatIcon from '@mui/icons-material/Chat';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PhoneInTalkOutlinedIcon from '@mui/icons-material/PhoneInTalkOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';

// Animation Variants
const cardVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.1,
            duration: 0.5,
            ease: "easeOut" as const 
        }
    }),
    hover: {
        y: -5,
        boxShadow: '0 8px 25px rgba(0,0,0,0.06)',
        transition: { duration: 0.3, ease: "easeInOut" as const }
    }
};

const ContactSection = () => {
    return (
        <Box sx={{ width: '100%', position: 'relative', overflow: 'hidden', bgcolor: '#fff' }}>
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
                        Contact Us
                    </Typography>
                    <Breadcrumbs
                        separator={<NavigateNextIcon fontSize="small" sx={{ color: '#fff' }} />}
                        sx={{ display: 'flex', justifyContent: 'center', '& .MuiBreadcrumbs-li': { color: '#fff' } }}
                    >
                        <Link underline="hover" color="inherit" href="/" sx={{ fontSize: '0.9rem' }}>
                            Home
                        </Link>
                        <Typography sx={{ fontSize: '0.9rem', fontWeight: 600 }}>
                            Contact Us
                        </Typography>
                    </Breadcrumbs>
                </Box>
            </Box>
            {/* 1. Hero Section */}
            <Box
                sx={{
                    background: '#f2e7d5ff',
                    pt: { xs: 10, md: 5 },
                    pb: { xs: 15, md: 22 },
                    position: 'relative'
                }}
            >
                <Container maxWidth="lg">
                    <Box
                        component={motion.div}
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4}>
                            <Box sx={{ flex: 2, zIndex: 2 }}>
                                <Typography
                                    variant="h1"
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: { xs: '1.8rem', md: '2.8rem' },
                                        color: '#111',
                                        mt: 4,
                                        mb: 2,
                                        lineHeight: 1.1,
                                        letterSpacing: '-0.02em'
                                    }}
                                >
                                    We're here to help 24/7
                                </Typography>
                                <Typography sx={{ fontSize: { xs: '1rem', md: '1.15rem' }, color: '#374151', lineHeight: 1.6, maxWidth: '750px', mb: 0 }}>
                                    Our tech team is ready and happy to help you, whether you need a quick technical fix or a dedicated partner to build your next big tech solution together.
                                </Typography>
                            </Box>
                        </Stack>
                    </Box>
                </Container>

                <Box
                    component={motion.img}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    src="/images/contact-person.png"
                    sx={{
                        display: { xs: 'none', md: 'block' },
                        position: 'absolute',
                        bottom: 0,
                        right: '5%',
                        height: '110%',
                        zIndex: 1,
                        filter: 'drop-shadow(-20px 0px 30px rgba(0,0,0,0.05))'
                    }}
                />
            </Box>

            {/* 2. Floating Chat Card */}
            <Container maxWidth="lg" sx={{ mt: { xs: -10, md: -14 }, position: 'relative', zIndex: 10 }}>
                <Box
                    component={motion.div}
                    variants={cardVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <Card
                        elevation={0}
                        sx={{
                            p: { xs: 4, md: 5 },
                            borderRadius: '16px',
                            border: '1px solid rgba(0,0,0,0.08)',
                            maxWidth: '720px',
                            boxShadow: '0 20px 40px rgba(0,0,0,0.06)',
                            bgcolor: '#fff',
                            mb: 6
                        }}
                    >
                        <Typography variant="h4" sx={{ fontWeight: 800, color: '#111', mb: 1, fontSize: { xs: '1.3rem', md: '1.8rem' } }}>Chat Now</Typography>
                        <Typography sx={{ color: '#6b7280', mb: 4, fontSize: '1rem' }}>Chat for quick help on product issues, your account, and more.</Typography>
                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                            <Button
                                variant="contained"
                                startIcon={<ChatIcon />}
                                sx={{ bgcolor: '#111', py: 1.5, px: 4, borderRadius: '8px', textTransform: 'none', fontWeight: 700, '&:hover': { bgcolor: '#333' } }}
                            >
                                Start Chat
                            </Button>
                            <Button
                                variant="outlined"
                                href="https://wa.me/254711927833"
                                target="_blank"
                                startIcon={<WhatsAppIcon />}
                                sx={{ borderColor: '#e5e7eb', color: '#111', py: 1.5, px: 4, borderRadius: '8px', textTransform: 'none', fontWeight: 700 }}
                            >
                                WhatsApp
                            </Button>
                        </Stack>
                    </Card>
                </Box>

                {/* 3. Three Reduced Info Cards */}
                <Grid container spacing={3} sx={{ pb: 10 }}>
                    {[
                        { 
                            title: "Visit Us", 
                            desc: "Gallant Mall, Parklands Road, Nairobi, Kenya", 
                            linkText: "View on Maps", 
                            icon: <LocationOnOutlinedIcon sx={{ fontSize: 26 }} />, 
                            color: "#ebcf9dff", 
                            action: "https://www.google.com/maps/search/?api=1&query=Gallant+Mall+Parklands+Road+Nairobi+Kenya&query_place_id=ChIJyxM5FKkXLxgReJRhViibU4k",
                            target: "_blank"
                        },
                        { 
                            title: "Call Us", 
                            desc: "Talk directly with our technical support team.", 
                            linkText: "+254 711 927 833", 
                            icon: <PhoneInTalkOutlinedIcon sx={{ fontSize: 26 }} />, 
                            color: "#ebcf9dff", 
                            action: "tel:+254711927833" 
                        },
                        { 
                            title: "Email Us", 
                            desc: "Drop us a line for project inquiries or help.", 
                            linkText: "business@brookstack.com", 
                            icon: <EmailOutlinedIcon sx={{ fontSize: 26 }} />, 
                            color: "#ebcf9dff", 
                            action: "mailto:business@brookstack.com" 
                        }
                    ].map((card, i) => (
                        <Grid size={{ xs: 12, md: 4 }} key={i}>
                            <Box
                                component={motion.div}
                                custom={i}
                                variants={cardVariants}
                                initial="hidden"
                                whileInView="visible"
                                whileHover="hover"
                                viewport={{ once: true }}
                                style={{ height: '100%' }}
                            >
                                <Card sx={{
                                    p: 3, 
                                    borderRadius: '12px', 
                                    border: '1px solid rgba(0,0,0,0.05)',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    '&::before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: '3px', bgcolor: card.color }
                                }}>
                                    <Box sx={{ color: card.color, mb: 1.5 }}>{card.icon}</Box>
                                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: '#111', fontSize: '1.1rem' }}>{card.title}</Typography>
                                    <Typography sx={{ color: '#6b7280', mb: 2, fontSize: '0.9rem', lineHeight: 1.5, flexGrow: 1 }}>{card.desc}</Typography>
                                    <Link 
                                        href={card.action} 
                                        target={card.target || "_self"}
                                        rel={card.target === "_blank" ? "noopener noreferrer" : ""}
                                        sx={{ color: '#111', fontWeight: 700, textDecoration: 'none', fontSize: '0.85rem', '&:hover': { textDecoration: 'underline' } }}
                                    >
                                        {card.linkText}
                                    </Link>
                                </Card>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </Box>
    );
};

export default ContactSection;