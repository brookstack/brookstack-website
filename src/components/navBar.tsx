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
import { useRouter, usePathname } from 'next/navigation'; // Import navigation hooks

const navLinks = [
    { name: 'Home', id: 'home', type: 'scroll' },
    { name: 'About Us', id: 'about', type: 'scroll' },
    { name: 'Solutions', id: 'solutions', type: 'scroll' },
    { name: 'Case Studies', id: 'case-studies', type: 'scroll' },
    { name: 'Contact Us', id: '/contacts', type: 'path' } // Set to your new page path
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
                width: { xs: '180px', md: '230px' }, 
                height: 'auto',
                display: 'block',
                flexShrink: 0,
                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                transform: scrolled ? 'scale(0.92)' : 'scale(1)',
                filter: scrolled ? 'drop-shadow(0 2px 8px rgba(0,0,0,0.5))' : 'none',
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
            // If it's a separate page, navigate there
            router.push(item.id);
        } else {
            // If it's a scroll link
            if (pathname !== '/') {
                // If we aren't on the home page, go home first then scroll
                router.push(`/#${item.id}`);
            } else {
                // If already on home page, scroll smoothly
                const element = document.getElementById(item.id);
                if (element) {
                    const offset = 70; 
                    const bodyRect = document.body.getBoundingClientRect().top;
                    const elementRect = element.getBoundingClientRect().top;
                    const elementPosition = elementRect - bodyRect;
                    const offsetPosition = elementPosition - offset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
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
                backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.2)' : '#ffffff',
                backdropFilter: scrolled ? 'blur(12px)' : 'none',
                borderBottom: scrolled ? 'none' : '1px solid rgba(0,0,0,0.06)',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                zIndex: 1100,
            }}
        >
            <Container maxWidth="lg">
                <Toolbar 
                    disableGutters 
                    sx={{ 
                        justifyContent: 'space-between', 
                        height: { xs: scrolled ? 60 : 65, md: scrolled ? 65 : 75 },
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
                                    // Make text white on transparent scroll for visibility
                                    color: scrolled ? '#ffffff' : '#000000',
                                    fontSize: '0.85rem',
                                    fontWeight: 600,
                                    border: 'none',
                                    background: 'none',
                                    cursor: 'pointer',
                                    transition: 'color 0.3s ease',
                                    textShadow: scrolled ? '0 1px 4px rgba(0,0,0,0.6)' : 'none',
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
                            size="small"
                            sx={{
                                color: scrolled ? '#ffffff' : '#b52841',
                                backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.04)',
                                '&:hover': {
                                    backgroundColor: '#b52841',
                                    color: '#fff',
                                }
                            }}
                        >
                            <WhatsAppIcon fontSize="small" />
                        </IconButton>
                    </Stack>

                    {/* Mobile Menu */}
                    <Stack direction="row" spacing={1} sx={{ display: { md: 'none' } }}>
                        <IconButton
                            href={whatsappUrl}
                            target="_blank"
                            size="small"
                            sx={{ color: scrolled ? '#ffffff' : '#b52841' }}
                        >
                            <WhatsAppIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                            onClick={handleDrawerToggle}
                            sx={{ color: scrolled ? '#ffffff' : '#000000' }}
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
                    sx: { width: '85%', maxWidth: 320, backgroundColor: '#ffffff' }
                }}
            >
                <Box sx={{ p: 3 }}>
                    <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center' }}>
                        <Box
                            component="img"
                            src="/images/logos/BrookStack2-04.png"
                            alt="Brookstack Logo"
                            sx={{ width: '180px', height: 'auto', display: 'block' }}
                        />
                    </Box>
                    <List sx={{ gap: 0.5, display: 'flex', flexDirection: 'column' }}>
                        {navLinks.map((item) => (
                            <ListItem key={item.id} disablePadding>
                                <ListItemButton
                                    onClick={() => handleNavigation(item)}
                                    sx={{
                                        borderRadius: '8px',
                                        py: 1.5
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