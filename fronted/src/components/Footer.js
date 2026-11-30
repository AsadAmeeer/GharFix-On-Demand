import React from 'react';
import { Link } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Typography,
  IconButton,
  Stack,
  Chip,
} from '@mui/material';
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  Phone,
  Email,
  LocationOn,
  VerifiedUser,
  Shield,
} from '@mui/icons-material';
import {
  FooterWaveLeft,
  FooterWaveRight,
  GharFixFooterCenter,
} from './GharFixBranding';
import { useThemeMode } from '../context/ThemeContext';

const Footer = () => {
  const { isDark } = useThemeMode();
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: isDark ? '#06110A' : '#0a3515',
        color: '#FFFFFF',
        pt: 6,
        position: 'relative',
        overflow: 'hidden',
        borderTop: isDark ? '2px solid rgba(74, 222, 128, 0.35)' : '3px solid #1fa348',
      }}
    >
      {/* Upper Footer: Multi-column content */}
      <Container maxWidth="lg" sx={{ pb: 5 }}>
        <Grid container spacing={4}>
          {/* Brand & Mission Column */}
          <Grid item xs={12} md={4}>
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                bgcolor: isDark ? '#112017' : '#FFFFFF',
                border: isDark ? '1px solid rgba(74, 222, 128, 0.24)' : 'none',
                borderRadius: '14px',
                px: 1.8,
                py: 0.75,
                mb: 2,
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.2)',
              }}
            >
              <Box
                component="img"
                src="/images/gharfix-navbar-logo.png"
                alt="GharFix"
                sx={{
                  height: 34,
                  width: 'auto',
                  display: 'block',
                  objectFit: 'contain',
                }}
              />
            </Box>
            <Typography variant="body2" sx={{ opacity: 0.85, mb: 2.5, lineHeight: 1.7 }}>
              Pakistan's leading trusted platform connecting households with verified local
              professionals for electrical, plumbing, carpentry, painting, masonry, and cleaning
              services.
            </Typography>

            <Stack direction="row" spacing={1} sx={{ mb: 3 }}>
              <Chip
                icon={<VerifiedUser sx={{ color: '#73d13d !important', fontSize: 16 }} />}
                label="150+ Verified Pros"
                size="small"
                sx={{
                  bgcolor: 'rgba(255,255,255,0.1)',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  fontSize: '0.75rem',
                }}
              />
              <Chip
                icon={<Shield sx={{ color: '#73d13d !important', fontSize: 16 }} />}
                label="Safe & Inspected"
                size="small"
                sx={{
                  bgcolor: 'rgba(255,255,255,0.1)',
                  color: '#FFFFFF',
                  fontWeight: 600,
                  fontSize: '0.75rem',
                }}
              />
            </Stack>

            <Stack direction="row" spacing={1}>
              <IconButton
                sx={{
                  color: '#FFFFFF',
                  bgcolor: 'rgba(255,255,255,0.08)',
                  '&:hover': { bgcolor: '#1fa348', transform: 'translateY(-2px)' },
                  transition: 'all 0.2s',
                }}
              >
                <Facebook fontSize="small" />
              </IconButton>
              <IconButton
                sx={{
                  color: '#FFFFFF',
                  bgcolor: 'rgba(255,255,255,0.08)',
                  '&:hover': { bgcolor: '#1fa348', transform: 'translateY(-2px)' },
                  transition: 'all 0.2s',
                }}
              >
                <Twitter fontSize="small" />
              </IconButton>
              <IconButton
                sx={{
                  color: '#FFFFFF',
                  bgcolor: 'rgba(255,255,255,0.08)',
                  '&:hover': { bgcolor: '#1fa348', transform: 'translateY(-2px)' },
                  transition: 'all 0.2s',
                }}
              >
                <Instagram fontSize="small" />
              </IconButton>
              <IconButton
                sx={{
                  color: '#FFFFFF',
                  bgcolor: 'rgba(255,255,255,0.08)',
                  '&:hover': { bgcolor: '#1fa348', transform: 'translateY(-2px)' },
                  transition: 'all 0.2s',
                }}
              >
                <LinkedIn fontSize="small" />
              </IconButton>
            </Stack>
          </Grid>

          {/* Services Column */}
          <Grid item xs={6} sm={6} md={2}>
            <Typography variant="subtitle1" fontWeight={800} gutterBottom sx={{ color: '#73d13d' }}>
              Our Services
            </Typography>
            {[
              { label: 'Electricians', path: '/workers?profession=electrician' },
              { label: 'Plumbers', path: '/workers?profession=plumber' },
              { label: 'Carpenters', path: '/workers?profession=carpenter' },
              { label: 'Painters', path: '/workers?profession=painter' },
              { label: 'Masons', path: '/workers?profession=mason' },
              { label: 'Cleaners', path: '/workers?profession=cleaner' },
            ].map((service) => (
              <Typography
                key={service.label}
                component={Link}
                to={service.path}
                variant="body2"
                sx={{
                  display: 'block',
                  mb: 1.2,
                  opacity: 0.8,
                  textDecoration: 'none',
                  color: '#FFFFFF',
                  transition: 'all 0.2s',
                  '&:hover': { opacity: 1, color: '#73d13d', transform: 'translateX(4px)' },
                }}
              >
                {service.label}
              </Typography>
            ))}
          </Grid>

          {/* Quick Links Column */}
          <Grid item xs={6} sm={6} md={2}>
            <Typography variant="subtitle1" fontWeight={800} gutterBottom sx={{ color: '#73d13d' }}>
              Quick Links
            </Typography>
            {[
              { label: 'Find Professionals', path: '/workers' },
              { label: 'About GharFix', path: '/about' },
              { label: 'Customer Dashboard', path: '/dashboard' },
              { label: 'My Bookings', path: '/my-bookings' },
              { label: 'Admin Portal', path: '/admin' },
              { label: 'Register as Worker', path: '/register' },
            ].map((item) => (
              <Typography
                key={item.label}
                component={Link}
                to={item.path}
                variant="body2"
                sx={{
                  display: 'block',
                  mb: 1.2,
                  opacity: 0.8,
                  textDecoration: 'none',
                  color: '#FFFFFF',
                  transition: 'all 0.2s',
                  '&:hover': { opacity: 1, color: '#73d13d', transform: 'translateX(4px)' },
                }}
              >
                {item.label}
              </Typography>
            ))}
          </Grid>

          {/* Cities Coverage & Contact */}
          <Grid item xs={12} sm={12} md={4}>
            <Typography variant="subtitle1" fontWeight={800} gutterBottom sx={{ color: '#73d13d' }}>
              Coverage Across Pakistan
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8, mb: 2.5 }}>
              {[
                'Lahore',
                'Karachi',
                'Islamabad',
                'Rawalpindi',
                'Multan',
                'Faisalabad',
                'Peshawar',
                'Gujranwala',
                'Sialkot',
                'Quetta',
                'Hyderabad',
              ].map((city) => (
                <Chip
                  key={city}
                  component={Link}
                  to={`/workers?city=${city}`}
                  clickable
                  label={city}
                  size="small"
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.08)',
                    color: '#FFFFFF',
                    fontSize: '0.75rem',
                    textDecoration: 'none',
                    '&:hover': { bgcolor: '#1fa348' },
                  }}
                />
              ))}
            </Box>

            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1, color: '#73d13d' }}>
              Need Assistance?
            </Typography>
            <Stack spacing={0.8}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, opacity: 0.85 }}>
                <Phone sx={{ fontSize: 16, color: '#73d13d' }} />
                <Typography variant="body2">+92 300 1234567 / 042-111-GHARFIX</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, opacity: 0.85 }}>
                <Email sx={{ fontSize: 16, color: '#73d13d' }} />
                <Typography variant="body2">support@gharfix.com</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, opacity: 0.85 }}>
                <LocationOn sx={{ fontSize: 16, color: '#73d13d' }} />
                <Typography variant="body2">Gulberg III, Lahore, Pakistan</Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </Container>

      {/* 
        BOTTOM BRAND BAR WITH WAVES
        Exact reproduction of the bottom bar from the user's uploaded image:
        - Deep green base horizontal bar
        - Swooping wave ribbons on bottom-left and bottom-right
        - Centered `--- [Toolbox] GharFix ---` badge
      */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          bgcolor: isDark ? '#040B06' : '#082b11',
          borderTop: isDark
            ? '1px solid rgba(74, 222, 128, 0.22)'
            : '1px solid rgba(115, 209, 61, 0.25)',
          py: 2,
          overflow: 'hidden',
        }}
      >
        {/* Left Bottom Wave Ribbon */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: { xs: '120px', sm: '200px', md: '280px' },
            height: '65px',
            pointerEvents: 'none',
          }}
        >
          <FooterWaveLeft />
        </Box>

        {/* Right Bottom Wave Ribbon */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: { xs: '120px', sm: '200px', md: '280px' },
            height: '65px',
            pointerEvents: 'none',
          }}
        >
          <FooterWaveRight />
        </Box>

        {/* Center Logo with Horizontal Divider Lines */}
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <GharFixFooterCenter />

          <Typography
            variant="caption"
            sx={{
              display: 'block',
              textAlign: 'center',
              opacity: 0.65,
              mt: 1,
              fontSize: '0.78rem',
            }}
          >
            © {new Date().getFullYear()} GharFix. All Rights Reserved. Trusted Home Repairs Across Pakistan.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
};

export default Footer;
