import React from 'react';
import { Box, Typography, Button, Container, Grid, useTheme, useMediaQuery } from '@mui/material';
import {
  Groups,
  Engineering,
  VerifiedUser,
  Star,
  CheckCircle,
  Bolt,
  HeadsetMic,
  LocalOffer,
  ArrowForward,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useThemeMode } from '../context/ThemeContext';

/**
 * Sparkle decorative accent lines (radiating 3 lines)
 */
const SparkleAccent = ({ direction = 'left' }) => {
  const isLeft = direction === 'left';
  return (
    <svg
      width="24"
      height="30"
      viewBox="0 0 24 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        transform: isLeft ? 'none' : 'scaleX(-1)',
        opacity: 0.85,
      }}
    >
      <line x1="3" y1="6" x2="16" y2="10" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="1" y1="15" x2="18" y2="15" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="3" y1="24" x2="16" y2="20" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
};

/**
 * 5x6 Dot Matrix Pattern
 */
const DotMatrix = ({ sx = {} }) => (
  <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 7px)',
      gap: '10px',
      opacity: 0.38,
      pointerEvents: 'none',
      userSelect: 'none',
      ...sx,
    }}
  >
    {Array.from({ length: 30 }).map((_, i) => (
      <Box
        key={i}
        sx={{
          width: '5px',
          height: '5px',
          borderRadius: '50%',
          bgcolor: '#16a34a',
        }}
      />
    ))}
  </Box>
);

/**
 * HomeFeatureShowcase Component
 * Purely code-crafted section matching the user's reference graphic:
 * 1. Top floating Stats Card (10,000+ Happy Customers, 1,500+ Skilled Workers, 50,000+ Services Completed, 4.8/5 Average Rating)
 * 2. Section Header with "OUR SERVICES" badge, "Professional Home Services" with brush underline
 * 3. Central 3D Modern Villa Architecture showcase with 4 connected feature pill cards:
 *    - Verified Professionals
 *    - Fast & Reliable
 *    - 24/7 Support
 *    - Affordable Prices
 * 4. Center bottom CTA: "Book a Service Now →"
 * 5. Multi-layered organic green waves at the bottom
 */
const HomeFeatureShowcase = () => {
  const navigate = useNavigate();
  const { isDark } = useThemeMode();
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'));

  const stats = [
    {
      icon: <Groups sx={{ fontSize: 28, color: '#16a34a' }} />,
      value: '10,000+',
      label: 'Happy Customers',
    },
    {
      icon: <Engineering sx={{ fontSize: 26, color: '#16a34a' }} />,
      value: '1,500+',
      label: 'Skilled Workers',
    },
    {
      icon: <VerifiedUser sx={{ fontSize: 26, color: '#16a34a' }} />,
      value: '50,000+',
      label: 'Services Completed',
    },
    {
      icon: <Star sx={{ fontSize: 28, color: '#16a34a' }} />,
      value: '4.8/5',
      label: 'Average Rating',
    },
  ];

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        width: '100%',
        bgcolor: isDark ? '#0A140E' : '#ffffff',
        background: isDark
          ? 'radial-gradient(ellipse 90% 60% at 50% 35%, rgba(22, 163, 74, 0.14) 0%, rgba(10, 20, 14, 0.96) 60%, #0A140E 100%)'
          : 'radial-gradient(ellipse 90% 60% at 50% 35%, rgba(220, 252, 231, 0.45) 0%, rgba(240, 253, 244, 0.2) 55%, #ffffff 85%)',
        pt: { xs: 5, md: 7 },
        pb: { xs: 8, md: 10 },
        overflow: 'hidden',
      }}
    >
      {/* Decorative Dot Matrices on Far Left & Far Right */}
      <DotMatrix sx={{ position: 'absolute', top: { xs: '12%', md: '18%' }, left: { xs: '12px', md: '36px' } }} />
      <DotMatrix sx={{ position: 'absolute', top: { xs: '45%', md: '48%' }, right: { xs: '12px', md: '36px' } }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        
        {/* ========================================================= */}
        {/* 1. TOP FLOATING STATS CARD WITH RADIATING SPARKLE ACCENTS */}
        {/* ========================================================= */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: 1, sm: 2 },
            mb: { xs: 6, md: 8 },
            maxWidth: '1080px',
            mx: 'auto',
          }}
        >
          {/* Left Sparkle Accent */}
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            <SparkleAccent direction="left" />
          </Box>

          {/* Stats Capsule Card */}
          <Box
            sx={{
              flexGrow: 1,
              bgcolor: isDark ? '#112017' : '#ffffff',
              borderRadius: { xs: '20px', md: '36px' },
              border: isDark ? '1.5px solid rgba(74, 222, 128, 0.2)' : '1.5px solid rgba(22, 163, 74, 0.18)',
              boxShadow: isDark
                ? '0 12px 36px rgba(0, 0, 0, 0.36)'
                : '0 12px 36px rgba(22, 101, 52, 0.08), 0 2px 8px rgba(0, 0, 0, 0.03)',
              py: { xs: 2.2, md: 2.5 },
              px: { xs: 2, sm: 3, md: 5 },
            }}
          >
            <Grid container alignItems="center" spacing={{ xs: 2, sm: 0 }}>
              {stats.map((stat, idx) => (
                <Grid item xs={6} sm={3} key={stat.label}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: { xs: 'flex-start', sm: 'center' },
                      gap: { xs: 1.2, md: 1.8 },
                      borderRight: {
                        sm: idx !== stats.length - 1 ? '1.5px solid rgba(22, 163, 74, 0.15)' : 'none',
                      },
                      pr: { sm: 1.5 },
                      pl: { sm: 1.5 },
                    }}
                  >
                    {/* Soft Green Icon Badge */}
                    <Box
                      sx={{
                        width: { xs: 44, md: 50 },
                        height: { xs: 44, md: 50 },
                        borderRadius: { xs: '12px', md: '14px' },
                        bgcolor: 'rgba(22, 163, 74, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {stat.icon}
                    </Box>

                    {/* Stat Typography */}
                    <Box>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 800,
                          color: isDark ? '#ECFDF3' : '#0f172a',
                          fontSize: { xs: '1.15rem', md: '1.45rem' },
                          lineHeight: 1.15,
                        }}
                      >
                        {stat.value}
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          color: isDark ? '#9FC0AA' : '#64748b',
                          fontWeight: 500,
                          fontSize: { xs: '0.78rem', md: '0.88rem' },
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {stat.label}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Right Sparkle Accent */}
          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            <SparkleAccent direction="right" />
          </Box>
        </Box>

        {/* ========================================================= */}
        {/* 2. SECTION HEADER (OUR SERVICES BADGE + HEADLINE + SUBTITLE) */}
        {/* ========================================================= */}
        <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 }, width: '100%' }}>
          {/* Badge with horizontal flanking lines (Dedicated Centered Block) */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 1.5,
              mb: 2,
              width: '100%',
            }}
          >
            <Box sx={{ width: { xs: 30, sm: 48 }, height: '1.5px', bgcolor: '#16a34a', opacity: 0.7 }} />
            <Box
              sx={{
                bgcolor: '#0e4b25',
                color: '#ffffff',
                px: 2.5,
                py: 0.6,
                borderRadius: '24px',
                fontSize: { xs: '0.75rem', md: '0.82rem' },
                fontWeight: 700,
                letterSpacing: '1.4px',
                textTransform: 'uppercase',
                boxShadow: '0 4px 14px rgba(14, 75, 37, 0.25)',
              }}
            >
              OUR SERVICES
            </Box>
            <Box sx={{ width: { xs: 30, sm: 48 }, height: '1.5px', bgcolor: '#16a34a', opacity: 0.7 }} />
          </Box>

          {/* Main Headline (Dedicated Centered Block) */}
          <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%', mb: 1.5 }}>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '1.85rem', sm: '2.5rem', md: '3.1rem' },
                fontWeight: 800,
                color: isDark ? '#ECFDF3' : '#0f172a',
                letterSpacing: '-0.02em',
                position: 'relative',
                display: 'inline-block',
                textAlign: 'center',
              }}
            >
              Professional{' '}
              <Box component="span" sx={{ color: '#16a34a', position: 'relative', display: 'inline-block' }}>
                Home Services
                {/* Organic Curved Green Underline SVG */}
                <Box
                  component="svg"
                  viewBox="0 0 250 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  sx={{
                    position: 'absolute',
                    bottom: { xs: -6, md: -8 },
                    left: 0,
                    width: '100%',
                    height: '12px',
                    display: 'block',
                  }}
                >
                  <path
                    d="M4 10 C 65 3, 175 3, 246 10"
                    stroke="#16a34a"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                </Box>
              </Box>
            </Typography>
          </Box>

          {/* Subtitle */}
          <Typography
            variant="body1"
            sx={{
              color: isDark ? '#9FC0AA' : '#475569',
              fontSize: { xs: '0.98rem', sm: '1.1rem', md: '1.18rem' },
              fontWeight: 400,
              maxWidth: '680px',
              mx: 'auto',
              lineHeight: 1.6,
              textAlign: 'center',
            }}
          >
            Expert solutions for all your home maintenance needs at competitive prices.
          </Typography>
        </Box>

        {/* ========================================================= */}
        {/* 3. 3D VILLA CENTERPIECE & CONNECTED FEATURE PILL CARDS */}
        {/* ========================================================= */}
        <Box
          sx={{
            position: 'relative',
            maxWidth: '1100px',
            mx: 'auto',
            my: { xs: 3, md: 5 },
            minHeight: { xs: 'auto', md: '480px' },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* DESKTOP CONNECTING LINES OVERLAY (Visible on md+ screens) */}
          {isMdUp && (
            <Box
              component="svg"
              viewBox="0 0 1100 480"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 1,
              }}
            >
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#16a34a" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity="0.8" />
                </linearGradient>
              </defs>

              {/* Top-Left Card Connector to Upper-Left of House/Tree */}
              <path
                d="M 285 130 C 330 130, 325 180, 375 180"
                stroke="url(#lineGrad)"
                strokeWidth="1.8"
                fill="none"
              />
              <circle cx="375" cy="180" r="4.5" fill="#16a34a" />
              <circle cx="375" cy="180" r="8" stroke="#16a34a" strokeWidth="1.5" strokeOpacity="0.3" fill="none" />

              {/* Bottom-Left Card Connector to Foundation of House */}
              <path
                d="M 285 345 C 330 345, 335 345, 370 345"
                stroke="url(#lineGrad)"
                strokeWidth="1.8"
                fill="none"
              />
              <circle cx="370" cy="345" r="4.5" fill="#16a34a" />
              <circle cx="370" cy="345" r="8" stroke="#16a34a" strokeWidth="1.5" strokeOpacity="0.3" fill="none" />

              {/* Top-Right Card Connector to Upper-Right Balcony/Roof */}
              <path
                d="M 815 130 C 770 130, 775 180, 725 180"
                stroke="url(#lineGrad)"
                strokeWidth="1.8"
                fill="none"
              />
              <circle cx="725" cy="180" r="4.5" fill="#16a34a" />
              <circle cx="725" cy="180" r="8" stroke="#16a34a" strokeWidth="1.5" strokeOpacity="0.3" fill="none" />

              {/* Bottom-Right Card Connector to Lawn/Foundation Right */}
              <path
                d="M 815 345 C 770 345, 765 345, 730 345"
                stroke="url(#lineGrad)"
                strokeWidth="1.8"
                fill="none"
              />
              <circle cx="730" cy="345" r="4.5" fill="#16a34a" />
              <circle cx="730" cy="345" r="8" stroke="#16a34a" strokeWidth="1.5" strokeOpacity="0.3" fill="none" />
            </Box>
          )}

          {/* MAIN 3-COLUMN CONTENT GRID */}
          <Grid container alignItems="center" justifyContent="center" spacing={{ xs: 3, md: 2 }}>
            
            {/* LEFT COLUMN: 2 FEATURE CARDS */}
            <Grid
              item
              xs={12}
              sm={6}
              md={3.3}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: { xs: 2.5, md: 8 },
                zIndex: 2,
              }}
            >
              {/* Feature 1: Verified Professionals */}
              <FeaturePillCard
                icon={
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      bgcolor: '#16a34a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                    }}
                  >
                    <CheckCircle sx={{ fontSize: 26 }} />
                  </Box>
                }
                title="Verified Professionals"
                desc="Trusted & background checked experts"
                align="left"
              />

              {/* Feature 2: Fast & Reliable */}
              <FeaturePillCard
                icon={
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      bgcolor: 'rgba(22, 163, 74, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#16a34a',
                    }}
                  >
                    <Bolt sx={{ fontSize: 26 }} />
                  </Box>
                }
                title="Fast & Reliable"
                desc="Get services on time, every time"
                align="left"
              />
            </Grid>

            {/* CENTER COLUMN: 3 SKILLED PROFESSIONALS (HALF-BODY SHOWCASE) */}
            <Grid
              item
              xs={12}
              sm={10}
              md={5.4}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                zIndex: 2,
                order: { xs: -1, md: 0 }, // on mobile, show professionals on top
              }}
            >
              {/* Soft radial glow behind professionals */}
              <Box
                sx={{
                  position: 'absolute',
                  width: '85%',
                  height: '85%',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(134, 239, 172, 0.35) 0%, rgba(220, 252, 231, 0) 70%)',
                  filter: 'blur(30px)',
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />

              {/* 3 Professionals Half-Body Showcase Image */}
              <Box
                component="img"
                src="/images/services-team-trio.jpg"
                alt="GharFix Verified Professionals - Electrician, Plumber & Carpenter"
                sx={{
                  width: '100%',
                  maxWidth: { xs: '380px', sm: '460px', md: '520px' },
                  height: 'auto',
                  objectFit: 'contain',
                  position: 'relative',
                  zIndex: 1,
                  mixBlendMode: 'multiply',
                  WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)',
                  maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)',
                  filter: 'drop-shadow(0 16px 36px rgba(15, 60, 25, 0.14))',
                  transition: 'transform 0.4s ease',
                  '&:hover': {
                    transform: 'scale(1.025)',
                  },
                }}
              />
            </Grid>

            {/* RIGHT COLUMN: 2 FEATURE CARDS */}
            <Grid
              item
              xs={12}
              sm={6}
              md={3.3}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                gap: { xs: 2.5, md: 8 },
                zIndex: 2,
              }}
            >
              {/* Feature 3: 24/7 Support */}
              <FeaturePillCard
                icon={
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      bgcolor: 'rgba(22, 163, 74, 0.12)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#16a34a',
                    }}
                  >
                    <HeadsetMic sx={{ fontSize: 26 }} />
                  </Box>
                }
                title="24/7 Support"
                desc="Always here to help you"
                align="right"
              />

              {/* Feature 4: Affordable Prices */}
              <FeaturePillCard
                icon={
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '12px',
                      bgcolor: '#16a34a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                    }}
                  >
                    <LocalOffer sx={{ fontSize: 24 }} />
                  </Box>
                }
                title="Affordable Prices"
                desc="Quality service within your budget"
                align="right"
              />
            </Grid>
          </Grid>
        </Box>

        {/* ========================================================= */}
        {/* 4. CALL TO ACTION BUTTON WITH HORIZONTAL ACCENT LINES */}
        {/* ========================================================= */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: { xs: 1.5, sm: 3 },
            mt: { xs: 4, md: 6 },
            mb: { xs: 2, md: 3 },
          }}
        >
          {/* Left Decorative Line */}
          <Box
            sx={{
              width: { xs: 40, sm: 80, md: 120 },
              height: '1.5px',
              bgcolor: '#16a34a',
              opacity: 0.65,
            }}
          />

          {/* Pill CTA Button */}
          <Button
            variant="contained"
            onClick={() => navigate('/workers')}
            endIcon={<ArrowForward sx={{ fontSize: 20 }} />}
            sx={{
              bgcolor: '#0e4b25',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: { xs: '0.95rem', md: '1.05rem' },
              borderRadius: '36px',
              px: { xs: 3.5, sm: 4.5, md: 5 },
              py: { xs: 1.2, md: 1.4 },
              textTransform: 'none',
              boxShadow: '0 8px 24px rgba(14, 75, 37, 0.35)',
              transition: 'all 0.25s ease',
              '&:hover': {
                bgcolor: '#15803d',
                boxShadow: '0 12px 28px rgba(22, 163, 74, 0.5)',
                transform: 'translateY(-2px)',
              },
            }}
          >
            Book a Service Now
          </Button>

          {/* Right Decorative Line */}
          <Box
            sx={{
              width: { xs: 40, sm: 80, md: 120 },
              height: '1.5px',
              bgcolor: '#16a34a',
              opacity: 0.65,
            }}
          />
        </Box>
      </Container>

      {/* ========================================================= */}
      {/* 5. MULTI-LAYERED ORGANIC GREEN WAVES AT BOTTOM */}
      {/* ========================================================= */}
      <Box
        component="svg"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: { xs: '55px', sm: '75px', md: '95px' },
          display: 'block',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        <defs>
          <linearGradient id="waveForestDark" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#082f14" />
            <stop offset="50%" stopColor="#0e4b25" />
            <stop offset="100%" stopColor="#082f14" />
          </linearGradient>
          <linearGradient id="waveLimeAccent" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="50%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#4ade80" />
          </linearGradient>
        </defs>

        {/* Top Lime Ribbon Accent */}
        <path
          d="M0 60 C 320 20, 680 95, 1080 35 C 1240 10, 1360 40, 1440 50 L 1440 120 L 0 120 Z"
          fill="url(#waveLimeAccent)"
          fillOpacity="0.45"
        />

        {/* Foreground Forest Green Ribbon */}
        <path
          d="M0 75 C 360 35, 720 110, 1140 45 C 1260 25, 1370 55, 1440 65 L 1440 120 L 0 120 Z"
          fill="url(#waveForestDark)"
        />
      </Box>
    </Box>
  );
};

/**
 * Reusable Feature Pill Card
 */
const FeaturePillCard = ({ icon, title, desc, align = 'left' }) => {
  const { isDark } = useThemeMode();
  return (
    <Box
      sx={{
        bgcolor: isDark ? '#112017' : '#ffffff',
        borderRadius: '24px',
        border: isDark ? '1.5px solid rgba(74, 222, 128, 0.2)' : '1.5px solid rgba(22, 163, 74, 0.16)',
        boxShadow: isDark
          ? '0 10px 30px rgba(0, 0, 0, 0.32)'
          : '0 10px 30px rgba(15, 60, 25, 0.06), 0 2px 6px rgba(0, 0, 0, 0.02)',
        py: 1.8,
        px: 2.4,
        display: 'flex',
        alignItems: 'center',
        gap: 1.8,
        transition: 'all 0.28s ease',
        cursor: 'default',
        '&:hover': {
          transform: 'translateY(-3px)',
          boxShadow: '0 16px 36px rgba(22, 163, 74, 0.14)',
          borderColor: 'rgba(22, 163, 74, 0.35)',
        },
      }}
    >
      {/* Icon Badge */}
      <Box sx={{ flexShrink: 0 }}>{icon}</Box>

      {/* Texts */}
      <Box sx={{ textAlign: 'left' }}>
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 800,
            color: isDark ? '#ECFDF3' : '#0f172a',
            fontSize: { xs: '0.98rem', md: '1.05rem' },
            lineHeight: 1.2,
            mb: 0.3,
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: isDark ? '#9FC0AA' : '#64748b',
            fontSize: { xs: '0.8rem', md: '0.86rem' },
            lineHeight: 1.35,
          }}
        >
          {desc}
        </Typography>
      </Box>
    </Box>
  );
};

export default HomeFeatureShowcase;
