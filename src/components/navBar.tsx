'use client';
import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, Stack, Link, IconButton, Container, Drawer, List, ListItem, ListItemText, Box, ListItemButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About Us', id: 'about' },
    { name: 'Solutions', id: 'solutions' },
    { name: 'Case Studies', id: 'case-studies' },
    { name: 'Contact Us', id: 'contact' }
];

// 1. Pass 'scrolled' as a prop to the Logo
const Logo = ({ scrolled }: { scrolled: boolean }) => (
    <Box 
        sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: { xs: 2, md: 1.5 }, 
            textDecoration: 'none' 
        }} 
        component="a" 
        href="/"
    >
        {/* The Orange Icon Mark */}
        <Box
            sx={{
                width: { xs: 30, md: 44 },
                height: { xs: 30, md: 38 },
                borderRadius: '10px',
                backgroundColor: '#B7410E',
                display: 'grid',
                placeItems: 'center',
                // Increased glow when at the top to make it look "lit"
                boxShadow: scrolled 
                    ? '0 4px 12px rgba(183, 65, 14, 0.2)' 
                    : '0 0 20px rgba(183, 65, 14, 0.5)', 
                flexShrink: 0,
                transition: 'all 0.4s ease'
            }}
        >
            <Box
                sx={{
                    width: { xs: 13, md: 14 },
                    height: { xs: 13, md: 14 },
                    borderRadius: '4px',
                    backgroundColor: '#f7f7ff',
                    boxShadow: {
                        xs: '0 -6px 0 #f7f7ff, 0 6px 0 #f7f7ff',
                        md: '0 -4px 0 #f7f7ff, 0 4px 0 #f7f7ff'
                    },
                }}
            />
        </Box>

        {/* The Logo Text Column */}
        <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <Typography 
                variant="h6" 
                sx={{
                    mt: "0.5rem",
                    fontWeight: 800,
                    fontSize: { xs: '1.4rem', md: '1.5rem' },
                    // DYNAMIC COLOR: White at top, Rust when scrolled
                    color: scrolled ? '#B7410E' : '#ffffff', 
                    letterSpacing: '-0.03em',
                    transition: 'color 0.4s ease',
                    // Sharpness helper: subtle shadow to define edges against image
                    textShadow: scrolled ? 'none' : '0 2px 8px rgba(0,0,0,0.3)',
                }}
            >
                BROOKSTACK
            </Typography>
            <Typography 
                variant="caption" 
                sx={{
                    fontSize: { xs: '0.7rem', md: '0.6rem' },
                    fontWeight: 800,
                    // DYNAMIC COLOR: Muted Gold vs Sharp Gold (#D4AF37)
                    color: scrolled ? '#b9a052' : '#D4AF37', 
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    transition: 'color 0.4s ease',
                }}
            >
                TECHNOLOGIES
            </Typography>
        </Box>
    </Box>
);

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    React.useEffect(() => {
        const handleNavbarScroll = () => {
            if (window.scrollY > 20) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleNavbarScroll);
        return () => window.removeEventListener('scroll', handleNavbarScroll);
    }, []);

    const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

    const handleScroll = (id: string) => {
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

            setMobileOpen(false);
        }
    };

    const whatsappUrl = "https://wa.me/254711927833";

    return (
        <AppBar
            position="fixed"
            elevation={0}
            sx={{
                backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.7)' : 'transparent',
                backdropFilter: scrolled ? 'blur(16px)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(0,0,0,0.08)' : 'none',
                transition: 'all 0.4s ease',
                zIndex: 1100,
                pt: { xs: 0, md: 1 },
            }}
        >
            <Container maxWidth="lg">
                <Toolbar disableGutters sx={{ justifyContent: 'space-between', height: { xs: 70, md: 80 } }}>

                   <Logo scrolled={scrolled} />

                    {/* Desktop Links & WhatsApp */}
                    <Stack direction="row" spacing={4} alignItems="center" sx={{ display: { xs: 'none', md: 'flex' } }}>
                        {navLinks.map((item) => (
                            <Link
                                key={item.id}
                                component="button"
                                onClick={() => handleScroll(item.id)}
                                underline="none"
                                sx={{
                                    // ADJUSTMENT: Color toggles based on scroll
                                    color: scrolled ? '#1a1a1a' : '#ffffff',
                                    fontSize: '0.85rem',
                                    fontWeight: 700,
                                    border: 'none',
                                    background: 'none',
                                    cursor: 'pointer',
                                    transition: 'color 0.3s ease',
                                    // Safety shadow for readability on images
                                    textShadow: scrolled ? 'none' : '0 1px 2px rgba(0,0,0,0.2)',
                                    '&:hover': { color: '#B7410E' }
                                }}
                            >
                                {item.name}
                            </Link>
                        ))}

                        <IconButton
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{
                                color: '#25D366',
                                backgroundColor: scrolled ? 'rgba(37, 211, 102, 0.1)' : 'rgba(255, 255, 255, 0.1)',
                                '&:hover': {
                                    backgroundColor: '#25D366',
                                    color: '#fff'
                                }
                            }}
                        >
                            <WhatsAppIcon fontSize="small" />
                        </IconButton>
                    </Stack>

                    <Stack direction="row" spacing={1} sx={{ display: { md: 'none' } }}>
                        <IconButton
                            href={whatsappUrl}
                            target="_blank"
                            sx={{ color: '#25D366' }}
                        >
                            <WhatsAppIcon />
                        </IconButton>
                        <IconButton
                            onClick={handleDrawerToggle}
                            // ADJUSTMENT: Mobile Icon Color toggles based on scroll
                            sx={{ 
                                color: scrolled ? '#1a1a1a' : '#ffffff',
                                transition: 'color 0.3s ease'
                            }}
                        >
                            <MenuIcon />
                        </IconButton>
                    </Stack>
                </Toolbar>
            </Container>

            <Drawer
                anchor="right"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                PaperProps={{
                    sx: { width: 300, backgroundColor: '#f7f7ff' }
                }}
            >
                <Box sx={{ p: 4 }}>
                    <Box sx={{ mb: 6 }}>
                        <Logo scrolled={scrolled} />
                    </Box>
                    <List sx={{ gap: 2, display: 'flex', flexDirection: 'column' }}>
                        {navLinks.map((item) => (
                            <ListItem key={item.id} disablePadding>
                                <ListItemButton
                                    onClick={() => handleScroll(item.id)}
                                    sx={{
                                        borderRadius: '12px',
                                        '&:hover': { backgroundColor: 'rgba(181, 39, 64, 0.05)' }
                                    }}
                                >
                                    <ListItemText
                                        primary={item.name}
                                        primaryTypographyProps={{
                                            fontWeight: 700,
                                            color: '#1a1a1a',
                                            fontSize: '1.1rem'
                                        }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </Box>
            </Drawer>
        </AppBar>
    );
};

export default Navbar;