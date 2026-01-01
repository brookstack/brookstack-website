'use client';
import React from 'react';
import { 
  Box, 
  Container, 
  Grid, 
  Typography, 
  Stack, 
  TextField, 
  Button 
} from '@mui/material';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

const ContactInfo = ({ icon, text, subtext }: { icon: React.ReactNode, text: string, subtext?: string }) => (
  <Stack direction="row" spacing={3} alignItems="flex-start" sx={{ mb: 4 }}>
    <Box sx={{ color: '#b52740', mt: 0.5 }}> {/* Icon accent color to Maroon */}
      {icon}
    </Box>
    <Box>
      <Typography variant="h6" sx={{ fontWeight: 600, fontSize: '1.1rem', color: '#1a1a1a' }}>
        {text}
      </Typography>
      {subtext && (
        <Typography variant="body2" sx={{ color: '#5a5a66', mt: 0.5, lineHeight: 1.6 }}>
          {subtext}
        </Typography>
      )}
    </Box>
  </Stack>
);

const Contact = () => {
  return (
    <Box 
      component="section" 
      sx={{ 
        py: { xs: 10, md: 15 }, 
        backgroundColor: '#f7f7ff', // Uniform light background
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">
          
          {/* Left Side: Contact Info */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box 
              sx={{ 
                backgroundColor: 'rgba(185, 160, 82, 0.1)', 
                color: '#b9a052', 
                px: 2, 
                py: 0.5, 
                borderRadius: '20px',
                display: 'inline-block',
                fontSize: '0.85rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                mb: 2
              }}
            >
              Contact Us
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 6, color: '#1a1a1a' }}>
              Let's build something <br />
              <Box component="span" sx={{ color: '#b52740' }}>extraordinary.</Box>
            </Typography>

            <ContactInfo 
              icon={<PhoneIphoneIcon fontSize="medium" />} 
              text="+254 711927833" 
            />
            <ContactInfo 
              icon={<MailOutlineIcon fontSize="medium" />} 
              text="delivery@brookstack.com" 
            />
            <ContactInfo 
              icon={<LocationOnOutlinedIcon fontSize="medium" />} 
              text="Head office" 
              subtext="Galant Plaza, Parklands Road, Nairobi - Kenya"
            />
          </Grid>

          {/* Right Side: Contact Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              sx={{
                backgroundColor: '#ffffff',
                p: { xs: 4, md: 6 },
                borderRadius: '35px', // Matching the high-radius from your Services section
                boxShadow: '0 20px 50px rgba(0,0,0,0.05)',
                border: '1px solid rgba(0,0,0,0.02)'
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 4, color: '#1a1a1a' }}>
                Send us a message
              </Typography>

              <Stack spacing={3} component="form">
                <TextField 
                  fullWidth 
                  label="Name" 
                  variant="outlined" 
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: '15px' } }}
                />
                <TextField 
                  fullWidth 
                  label="Email" 
                  variant="outlined" 
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: '15px' } }}
                />
                <TextField 
                  fullWidth 
                  label="Subject" 
                  variant="outlined" 
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: '15px' } }}
                />
                <TextField 
                  fullWidth 
                  label="Message" 
                  multiline 
                  rows={4} 
                  variant="outlined" 
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: '15px' } }}
                />
                
                <Button 
                  fullWidth 
                  variant="contained" 
                  size="large"
                  sx={{ 
                    backgroundColor: '#b52740', // Primary button Maroon
                    color: '#fff', 
                    py: 2, 
                    borderRadius: '15px',
                    fontWeight: 700,
                    fontSize: '1rem',
                    textTransform: 'none',
                    '&:hover': { backgroundColor: '#961f34' }
                  }}
                >
                  Send Message
                </Button>
              </Stack>
            </Box>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
};

export default Contact;