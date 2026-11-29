import React from 'react';
import { Box, Container, Typography, Grid, Paper, Fade } from '@mui/material';
import { Search, EventAvailable, CheckCircleOutline } from '@mui/icons-material';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const About = () => {
  const steps = [
    {
      icon: <Search sx={{ fontSize: 60, color: '#0f5128' }} />,
      title: '1. Find a Professional',
      description: 'Search for verified workers based on your specific home service needs, from plumbing to electrical work.',
    },
    {
      icon: <EventAvailable sx={{ fontSize: 60, color: '#1fa348' }} />,
      title: '2. Book a Service',
      description: 'Select your preferred professional, choose a convenient date and time, and instantly confirm your booking.',
    },
    {
      icon: <CheckCircleOutline sx={{ fontSize: 60, color: '#28a745' }} />,
      title: '3. Relax & Enjoy',
      description: 'The professional will arrive at your doorstep to complete the job. Pay securely and leave a review!',
    },
  ];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#f7fcf8' }}>
      <Navbar />
      <Box 
        component="main"
        sx={{ 
          flexGrow: 1,
          py: { xs: 6, md: 9 }, 
          background: 'linear-gradient(135deg, #f7fcf8 0%, #edf8ef 50%, #f7fcf8 100%)',
        }}
      >
        <Container>
          <Fade in timeout={800}>
            <Box sx={{ textAlign: 'center', mb: 8 }}>
              <Typography variant="h2" fontWeight={800} gutterBottom sx={{ color: '#0f5128' }}>
                How GharFix Works
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
                We make it incredibly simple to find, book, and manage professional home services.
              </Typography>
            </Box>
          </Fade>

          <Grid container spacing={4}>
            {steps.map((step, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Fade in timeout={1000 + index * 200}>
                  <Paper 
                    elevation={0}
                    sx={{ 
                      p: 5, 
                      textAlign: 'center', 
                      borderRadius: 4, 
                      height: '100%',
                      background: '#FFFFFF',
                      border: '1.5px solid #dcfce7',
                      boxShadow: '0 12px 32px rgba(15, 81, 40, 0.08)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-6px)',
                        boxShadow: '0 20px 40px rgba(15, 81, 40, 0.14)',
                        borderColor: '#86efac',
                      }
                    }}
                  >
                    <Box sx={{ mb: 3 }}>
                      {step.icon}
                    </Box>
                    <Typography variant="h5" fontWeight={700} gutterBottom sx={{ color: '#0f5128' }}>
                      {step.title}
                    </Typography>
                    <Typography color="text.secondary" sx={{ lineHeight: 1.6 }}>
                      {step.description}
                    </Typography>
                  </Paper>
                </Fade>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
};

export default About;
