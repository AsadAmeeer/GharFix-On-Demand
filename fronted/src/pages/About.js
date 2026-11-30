import React from 'react';
import { Box, Container, Typography, Paper, Fade } from '@mui/material';
import { CheckCircle, ArrowForward, ArrowDownward } from '@mui/icons-material';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useThemeMode } from '../context/ThemeContext';
import { AuthSkyClouds } from '../components/AuthVisuals';
import {
  WorkersHeroBirds,
  WorkersHeroMinarSilhouette,
  WorkersHeroBottomWaves,
} from '../components/GharFixBranding';
import {
  AboutHeroLeftHouseSilhouette,
  AboutStepIllustration,
} from '../components/AboutStepVisuals';

const ABOUT_STEP_VARIANTS = [
  {
    variant: 'find',
    number: '1',
    title: 'Find a Professional',
    description:
      'Search for verified workers based on your specific home service needs, from plumbing to electrical work.',
    badgeBg: '#0B8A43',
    cardHoverBorder: 'rgba(11, 138, 67, 0.28)',
    glowTint: 'rgba(139, 214, 74, 0.14)',
  },
  {
    variant: 'book',
    number: '2',
    title: 'Book a Service',
    description:
      'Select your preferred professional, choose a convenient date and time, and instantly confirm your booking.',
    badgeBg: '#0B8A43',
    cardHoverBorder: 'rgba(11, 138, 67, 0.28)',
    glowTint: 'rgba(11, 138, 67, 0.12)',
  },
  {
    variant: 'relax',
    number: '3',
    title: 'Relax & Enjoy',
    description:
      'The professional will arrive at your doorstep to complete the job. Pay securely and leave a review!',
    badgeBg: '#0B8A43',
    cardHoverBorder: 'rgba(11, 138, 67, 0.28)',
    glowTint: 'rgba(139, 214, 74, 0.14)',
  },
];

const HERO_VARIANTS = {
  mint: {
    pageBg: '#F4FBF5',
    background:
      'linear-gradient(135deg, #F3FBF4 0%, #E7F7EA 46%, #F4FBF5 100%)',
    badgeBg: 'rgba(215, 243, 221, 0.85)',
    badgeBorder: 'rgba(11, 138, 67, 0.16)',
    badgeColor: '#0A5E31',
    titlePrimary: '#17243A',
    titleAccent: '#087C3D',
    subtitleColor: '#4E5D52',
    cardBg: 'rgba(255, 255, 255, 0.96)',
    cardBorder: 'rgba(255, 255, 255, 0.9)',
    cardTitleColor: '#17243A',
    cardDescColor: '#4F5E54',
    connectorBg: '#D8F1DE',
    connectorColor: '#0B6E37',
  },
  mintDark: {
    pageBg: '#0A140E',
    background:
      'linear-gradient(135deg, #09130D 0%, #102418 48%, #0A160F 100%)',
    badgeBg: 'rgba(34, 197, 94, 0.16)',
    badgeBorder: 'rgba(74, 222, 128, 0.28)',
    badgeColor: '#86EFAC',
    titlePrimary: '#ECFDF3',
    titleAccent: '#4ADE80',
    subtitleColor: '#9FC0AA',
    cardBg: 'rgba(17, 32, 23, 0.96)',
    cardBorder: 'rgba(74, 222, 128, 0.18)',
    cardTitleColor: '#ECFDF3',
    cardDescColor: '#A7C8B3',
    connectorBg: '#193524',
    connectorColor: '#4ADE80',
  },
};

const About = ({ heroVariant }) => {
  const { isDark } = useThemeMode();
  const resolvedVariant = heroVariant || (isDark ? 'mintDark' : 'mint');
  const theme = HERO_VARIANTS[resolvedVariant] || HERO_VARIANTS.mint;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        bgcolor: theme.pageBg,
      }}
    >
      <Navbar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          position: 'relative',
          overflow: 'hidden',
          background: theme.background,
          minHeight: { lg: 'calc(100vh - 64px)' },
          display: 'flex',
          alignItems: { xs: 'flex-start', lg: 'center' },
          pt: { xs: 4, md: 6 },
          pb: { xs: 9, md: 12 },
        }}
      >
        {/* Coded atmospheric backdrop */}
        <AuthSkyClouds />
        <AboutHeroLeftHouseSilhouette />
        <WorkersHeroBirds />
        <WorkersHeroMinarSilhouette />
        <WorkersHeroBottomWaves variant="workers" />

        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Fade in timeout={650}>
            <Box>
              {/* Centered Header */}
              <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 5.5 } }}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1.75,
                    mb: 2,
                  }}
                >
                  <Box
                    sx={{
                      display: { xs: 'none', sm: 'block' },
                      width: 28,
                      height: '1px',
                      bgcolor: 'rgba(11, 138, 67, 0.25)',
                    }}
                  />
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.9,
                      px: 2,
                      py: 0.65,
                      borderRadius: '999px',
                      bgcolor: theme.badgeBg,
                      border: `1px solid ${theme.badgeBorder}`,
                      boxShadow: '0 4px 14px rgba(8, 124, 61, 0.06)',
                    }}
                  >
                    <CheckCircle sx={{ fontSize: 16, color: '#0B8A43' }} />
                    <Typography
                      sx={{
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        color: theme.badgeColor,
                        letterSpacing: '0.01em',
                      }}
                    >
                      Simple &bull; Fast &bull; Reliable
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: { xs: 'none', sm: 'block' },
                      width: 28,
                      height: '1px',
                      bgcolor: 'rgba(11, 138, 67, 0.25)',
                    }}
                  />
                </Box>

                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: 900,
                    fontSize: { xs: '2.1rem', sm: '2.7rem', md: '3.15rem' },
                    lineHeight: 1.15,
                    letterSpacing: '-0.025em',
                    color: theme.titlePrimary,
                    mb: 1.6,
                  }}
                >
                  How{' '}
                  <Box component="span" sx={{ color: theme.titleAccent }}>
                    GharFix Works
                  </Box>
                </Typography>

                <Typography
                  sx={{
                    maxWidth: 560,
                    mx: 'auto',
                    color: theme.subtitleColor,
                    fontSize: { xs: '0.98rem', md: '1.08rem' },
                    lineHeight: 1.55,
                    fontWeight: 500,
                  }}
                >
                  We make it incredibly simple to find, book, and manage
                  professional home services.
                </Typography>
              </Box>

              {/* 3 Step Cards + Circular Arrow Connectors */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', md: 'row' },
                  alignItems: 'stretch',
                  justifyContent: 'center',
                  gap: { xs: 2.5, md: 1.5, lg: 2 },
                }}
              >
                {ABOUT_STEP_VARIANTS.map((step, index) => (
                  <React.Fragment key={step.variant}>
                    <Paper
                      elevation={0}
                      sx={{
                        flex: { xs: '0 0 auto', md: '1 1 0' },
                        width: { xs: '100%', md: 'auto' },
                        minWidth: 0,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        borderRadius: '22px',
                        bgcolor: theme.cardBg,
                        border: `1px solid ${theme.cardBorder}`,
                        boxShadow: '0 16px 38px rgba(15, 45, 28, 0.08)',
                        pt: { xs: 3, md: 3.25 },
                        px: { xs: 2.75, md: 3 },
                        pb: 0,
                        overflow: 'hidden',
                        position: 'relative',
                        transition:
                          'transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease',
                        '&:hover': {
                          transform: 'translateY(-6px)',
                          borderColor: step.cardHoverBorder,
                          boxShadow: '0 22px 46px rgba(8, 124, 61, 0.14)',
                        },
                      }}
                    >
                      <Box>
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.4,
                            mb: 1.75,
                          }}
                        >
                          <Box
                            sx={{
                              width: 34,
                              height: 34,
                              borderRadius: '50%',
                              bgcolor: step.badgeBg,
                              color: '#FFFFFF',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 800,
                              fontSize: '1.05rem',
                              flexShrink: 0,
                              boxShadow: '0 4px 10px rgba(11, 138, 67, 0.28)',
                            }}
                          >
                            {step.number}
                          </Box>
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 800,
                              fontSize: { xs: '1.15rem', lg: '1.22rem' },
                              color: theme.cardTitleColor,
                              lineHeight: 1.25,
                            }}
                          >
                            {step.title}
                          </Typography>
                        </Box>

                        <Typography
                          sx={{
                            color: theme.cardDescColor,
                            fontSize: '0.92rem',
                            lineHeight: 1.58,
                            mb: 2,
                          }}
                        >
                          {step.description}
                        </Typography>
                      </Box>

                      <Box
                        sx={{
                          mt: 'auto',
                          pt: 0.5,
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'flex-end',
                        }}
                      >
                        <AboutStepIllustration variant={step.variant} />
                      </Box>
                    </Paper>

                    {index < ABOUT_STEP_VARIANTS.length - 1 && (
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          py: { xs: 0.25, md: 0 },
                          px: { md: 0.25, lg: 0.5 },
                        }}
                      >
                        <Box
                          sx={{
                            width: 36,
                            height: 36,
                            borderRadius: '50%',
                            bgcolor: theme.connectorBg,
                            color: theme.connectorColor,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 12px rgba(8, 124, 61, 0.1)',
                          }}
                        >
                          <ArrowDownward sx={{ fontSize: 19, display: { xs: 'block', md: 'none' } }} />
                          <ArrowForward sx={{ fontSize: 19, display: { xs: 'none', md: 'block' } }} />
                        </Box>
                      </Box>
                    )}
                  </React.Fragment>
                ))}
              </Box>
            </Box>
          </Fade>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
};

export default About;
