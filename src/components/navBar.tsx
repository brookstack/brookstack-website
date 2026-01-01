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

const Logo = () => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, md: 1.5 }, textDecoration: 'none' }} component="a" href="/">
        <Box
            sx={{
                width: { xs: 30, md: 44 },
                height: { xs: 30, md: 38 },
                borderRadius: '10px',
                backgroundColor: '#b52740',
                display: 'grid',
                placeItems: 'center',
                boxShadow: '0 4px 12px rgba(181, 39, 64, 0.2)',
                flexShrink: 0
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

        <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
            <Typography variant="h6" sx={{
                fontWeight: 800,
                fontSize: { xs: '1.3rem', md: '1.1rem' },
                color: '#b52740',
                letterSpacing: '-0.03em'
            }}>
                BROOKSTACK
            </Typography>
            <Typography variant="caption" sx={{
                fontSize: { xs: '0.7rem', md: '0.6rem' },
                fontWeight: 700,
                color: '#b9a052',
                letterSpacing: '0.15em',
                textTransform: 'uppercase'
            }}>
                TECHNOLOGIES
            </Typography>
        </Box>
    </Box>
);

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);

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

    // WhatsApp URL
    const whatsappUrl = "https://wa.me/254711927833";

    return (
        <AppBar
            position="fixed"
            elevation={0}
            sx={{
                backgroundColor: 'rgba(247, 247, 255, 0.85)',
                backdropFilter: 'blur(12px)',
                pt: { xs: 0, md: 1 },
                zIndex: 1100,
                borderBottom: '1px solid rgba(0,0,0,0.05)',
            }}
        >
            <Container maxWidth="lg">
                <Toolbar disableGutters sx={{ justifyContent: 'space-between', height: { xs: 70, md: 80 } }}>

                    <Logo />

                    {/* Desktop Links & WhatsApp */}
                    <Stack direction="row" spacing={4} alignItems="center" sx={{ display: { xs: 'none', md: 'flex' } }}>
                        {navLinks.map((item) => (
                            <Link
                                key={item.id}
                                component="button"
                                onClick={() => handleScroll(item.id)}
                                underline="none"
                                sx={{
                                    color: '#1a1a1a',
                                    fontSize: '0.85rem',
                                    fontWeight: 700,
                                    border: 'none',
                                    background: 'none',
                                    cursor: 'pointer',
                                    transition: '0.3s',
                                    '&:hover': { color: '#b52740' }
                                }}
                            >
                                {item.name}
                            </Link>
                        ))}

                        {/* WhatsApp Icon Button */}
                        <IconButton 
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            sx={{ 
                                color: '#25D366', // WhatsApp Green
                                backgroundColor: 'rgba(37, 211, 102, 0.1)',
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
                        {/* Mobile WhatsApp Icon */}
                        <IconButton 
                            href={whatsappUrl}
                            target="_blank"
                            sx={{ color: '#25D366' }}
                        >
                            <WhatsAppIcon />
                        </IconButton>
                        <IconButton
                            onClick={handleDrawerToggle}
                            sx={{ color: '#1a1a1a' }}
                        >
                            <MenuIcon />
                        </IconButton>
                    </Stack>
                </Toolbar>
            </Container>

            {/* Mobile Drawer */}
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
                        <Logo />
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