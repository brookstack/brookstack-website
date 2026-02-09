'use client';
import React, { useState, useEffect } from 'react';
import { 
    AppBar, 
    Toolbar, 
    Stack, 
    Link, 
    IconButton, 
    Container, 
    Drawer, 
    List, 
    ListItem, 
    ListItemText, 
    Box, 
    ListItemButton 
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { useRouter, usePathname } from 'next/navigation';

// 1. Updated labels to Sentence case
const navLinks = [
    { name: 'Home', id: 'home', type: 'scroll' },
    { name: 'About us', id: '/about', type: 'path' },
    { name: 'Our Services', id: '/services', type: 'path' },
    { name: 'Contact us', id: '/contacts', type: 'path' }
];

const Logo = ({ scrolled }: { scrolled: boolean }) => (
    <Box 
        sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            textDecoration: 'none' 
        }} 
        component="a" 
        href="/"
    >
        <Box
            component="img"
            src="/images/logos/BrookStack2-01.png"
            alt="Brookstack Technologies"
            sx={{
                width: { xs: '180px', md: '250px' }, 
                height: 'auto',
                display: 'block',
                flexShrink: 0,
                transition: 'all 0.4s ease',
                transform: scrolled ? 'scale(0.9)' : 'scale(1)',
            }}
        />
    </Box>
);

const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const handleNavbarScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleNavbarScroll);
        return () => window.removeEventListener('scroll', handleNavbarScroll);
    }, []);

    const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

    const handleNavigation = (item: typeof navLinks[0]) => {
        if (item.type === 'path') {
            router.push(item.id);
        } else {
            if (pathname !== '/') {
                router.push(`/#${item.id}`);
            } else {
                const element = document.getElementById(item.id);
                if (element) {
                    const offset = 80; 
                    const bodyRect = document.body.getBoundingClientRect().top;
                    const elementRect = element.getBoundingClientRect().top;
                    const elementPosition = elementRect - bodyRect;
                    const offsetPosition = elementPosition - offset;
                    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                }
            }
        }
        setMobileOpen(false);
    };

    const whatsappUrl = "https://wa.me/254711927833";

    return (
        <AppBar
            position="fixed"
            elevation={0}
            sx={{
                backgroundColor: scrolled ? 'rgba(10, 10, 10, 0.85)' : 'transparent',
                backdropFilter: scrolled ? 'blur(16px)' : 'none',
                borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                zIndex: 1100,
                boxShadow: 'none'
            }}
        >
            <Container maxWidth="lg">
                <Toolbar 
                    disableGutters 
                    sx={{ 
                        justifyContent: 'space-between', 
                        height: { xs: 70, md: scrolled ? 70 : 90 },
                        transition: 'height 0.4s ease'
                    }}
                >
                    <Logo scrolled={scrolled} />

                    <Stack 
                        direction="row" 
                        spacing={4} 
                        alignItems="center" 
                        sx={{ display: { xs: 'none', md: 'flex' } }}
                    >
                        {navLinks.map((item) => (
                            <Link
                                key={item.id}
                                component="button"
                                onClick={() => handleNavigation(item)}
                                underline="none"
                                sx={{
                                    color: '#ffffff',
                                    fontSize: '1rem', // Slightly larger for better readability in sentence case
                                    fontWeight: 600,
                                    letterSpacing: '0.02em', // Natural letter spacing
                                    textTransform: 'none', // 2. Changed from 'uppercase' to 'none'
                                    border: 'none',
                                    background: 'none',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease',
                                    opacity: scrolled ? 1 : 0.8,
                                    '&:hover': { 
                                        color: '#b52841',
                                        opacity: 1 
                                    }
                                }}
                            >
                                {item.name}
                            </Link>
                        ))}

                        <IconButton
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            size="small"
                            sx={{
                                color: '#ffffff',
                                backgroundColor: 'rgba(181, 40, 65, 0.2)',
                                border: '1px solid rgba(181, 40, 65, 0.4)',
                                '&:hover': {
                                    backgroundColor: '#b52841',
                                    borderColor: '#b52841',
                                    transform: 'scale(1.1)'
                                },
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <WhatsAppIcon fontSize="small" />
                        </IconButton>
                    </Stack>

                    <Stack direction="row" spacing={1} sx={{ display: { md: 'none' } }}>
                        <IconButton href={whatsappUrl} target="_blank" size="small" sx={{ color: '#ffffff' }}>
                            <WhatsAppIcon fontSize="small" />
                        </IconButton>
                        <IconButton onClick={handleDrawerToggle} sx={{ color: '#ffffff' }}>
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
                    sx: { 
                        width: '85%', 
                        maxWidth: 320, 
                        backgroundColor: '#0A0A0A',
                        color: '#fff',
                        borderLeft: '1px solid rgba(255,255,255,0.1)'
                    }
                }}
            >
                <Box sx={{ p: 3 }}>
                    <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center', pt: 2 }}>
                        <Box
                            component="img"
                            src="/images/logos/BrookStack2-01.png"
                            alt="Brookstack Logo"
                            sx={{ width: '160px', height: 'auto' }}
                        />
                    </Box>
                    <List sx={{ gap: 1, display: 'flex', flexDirection: 'column' }}>
                        {navLinks.map((item) => (
                            <ListItem key={item.id} disablePadding>
                                <ListItemButton
                                    onClick={() => handleNavigation(item)}
                                    sx={{
                                        borderRadius: '12px',
                                        py: 1.5,
                                        '&:hover': { backgroundColor: 'rgba(181, 40, 65, 0.1)' }
                                    }}
                                >
                                    <ListItemText
                                        primary={item.name}
                                        primaryTypographyProps={{
                                            fontWeight: 500,
                                            color: '#fff',
                                            fontSize: '1.1rem',
                                            letterSpacing: '0.5px',
                                            textTransform: 'none' // 3. Also applied to mobile menu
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