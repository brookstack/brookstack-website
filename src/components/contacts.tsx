
'use client';
import React, { useState, useEffect } from 'react';
import {
  Box, Container, Grid, Typography, Stack, TextField, Button,
  Alert, Snackbar
} from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';

// Validation Schema
const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const Contact = () => {
  const [open, setOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    // Simulate API processing
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setOpen(true); // This now triggers the Snackbar below
    reset();
  };

  const handleClose = (event?: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') return;
    setOpen(false);
  };

  return (
    <Box
      component="section"
      id="contact"
      sx={{
        py: { xs: 10, md: 15 },
        backgroundColor: '#f8f9ff',
        position: 'relative'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={8} alignItems="center">

          {/* Left Side: Contact Info */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{
              backgroundColor: 'rgba(212, 175, 55, 0.1)',
              color: '#D4AF37',
              px: 2, py: 0.5,
              borderRadius: '20px',
              display: 'inline-block',
              fontSize: '0.85rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              mb: 2
            }}>
              Connect with us
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 700, mb: 2, color: '#1a1a1a', lineHeight: 1.2 }}>
              Let's build something
              <Box component="span" sx={{ color: '#B7410E' }}> extraordinary.</Box>
            </Typography>

            <Typography variant="body1" sx={{ color: '#5a5a66', mb: 4, fontSize: '1.1rem' }}>
              Whether you're looking for enterprise architecture or digital transformation, our engineers are here to help.
            </Typography>

            <Stack spacing={1}>
              <Stack direction="row" spacing={3} alignItems="center">
                <Box sx={{ p: 1.5, borderRadius: '12px' }}>
                  <PhoneIphoneIcon sx={{ color: '#B7410E' }} />
                </Box>
                <Typography sx={{ color: '#1a1a1a', fontWeight: 600 }}>+254 705266455</Typography>
              </Stack>
              <Stack direction="row" spacing={3} alignItems="center">
                <Box sx={{ p: 1.5, borderRadius: '12px' }}>
                  <MailOutlineIcon sx={{ color: '#B7410E' }} />
                </Box>
                <Typography sx={{ color: '#1a1a1a', fontWeight: 600 }}>business@brookstack.com</Typography>
              </Stack>
              <Stack direction="row" spacing={3} alignItems="flex-start">
                <Box sx={{ p: 1.5, borderRadius: '12px' }}>
                  <LocationOnOutlinedIcon sx={{ color: '#B7410E' }} />
                </Box>
                <Box>
                  <Typography sx={{ color: '#1a1a1a', fontWeight: 600 }}>Head Office</Typography>
                  <Typography variant="body2" sx={{ color: '#5a5a66' }}>Galant Plaza, Parklands Road, Nairobi</Typography>
                </Box>
              </Stack>
            </Stack>
          </Grid>

          {/* Right Side: Validated Form */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Box
              component="form"
              onSubmit={handleSubmit(onSubmit)}
              sx={{
                backgroundColor: '#ffffff',
                p: { xs: 4, md: 6 },
                borderRadius: '40px',
                boxShadow: '0 30px 60px rgba(0,0,0,0.05)',
                border: '1px solid rgba(0,0,0,0.02)'
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 4, color: '#1a1a1a' }}>Send a message</Typography>

              <Stack spacing={3}>
                <TextField
                  fullWidth label="Full Name"
                  {...register('name')}
                  error={!!errors.name}
                  helperText={errors.name?.message}
                  sx={inputStyles}
                />

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <TextField
                    fullWidth label="Email Address"
                    {...register('email')}
                    error={!!errors.email}
                    helperText={errors.email?.message}
                    sx={inputStyles}
                  />
                  <TextField
                    fullWidth label="Phone Number"
                    {...register('phone')}
                    error={!!errors.phone}
                    helperText={errors.phone?.message}
                    sx={inputStyles}
                  />
                </Stack>

                <TextField
                  fullWidth label="Tell us about your project"
                  multiline rows={4}
                  {...register('message')}
                  error={!!errors.message}
                  helperText={errors.message?.message}
                  sx={inputStyles}
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  variant="contained"
                  sx={{
                    backgroundColor: '#B7410E',
                    color: '#fff',
                    py: 2,
                    borderRadius: '15px',
                    fontWeight: 700,
                    fontSize: '1rem',
                    textTransform: 'none',
                    boxShadow: '0 10px 25px rgba(183, 65, 14, 0.2)',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: '#D94D0F',
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  {isSubmitting ? 'Processing...' : 'Submit Inquiry'}
                </Button>
              </Stack>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* SUCCESS NOTIFICATION - ADDED THIS SECTION */}
      <Snackbar 
        open={open} 
        autoHideDuration={5000} 
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        sx={{ mt: { xs: 2, md: 10 } }} // Margin top to avoid overlapping fixed Navbar
      >
        <Alert 
          onClose={handleClose} 
          severity="success" 
          variant="filled"
          sx={{ 
            width: '100%', 
            borderRadius: '12px',
            backgroundColor: '#1a1a1a', // Engineering Black
            color: '#fff',
            fontWeight: 600,
            boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
            '& .MuiAlert-icon': { color: '#B7410E' } // Vibrant Rust Icon
          }}
        >
          Inquiry sent! We'll be in touch shortly.
        </Alert>
      </Snackbar>
    </Box>
  );
};

const inputStyles = {
  '& .MuiOutlinedInput-root': {
    borderRadius: '15px',
    backgroundColor: '#fcfcfc',
    '& fieldset': { borderColor: 'rgba(0,0,0,0.08)' },
    '&:hover fieldset': { borderColor: 'rgba(0,0,0,0.2)' },
    '&.Mui-focused fieldset': { borderColor: '#B7410E' },
  },
  '& .MuiInputLabel-root': { color: '#888' },
  '& .MuiFormHelperText-root': { color: '#B7410E', fontWeight: 500 }
};

export default Contact;