import React from 'react';
import {
  Typography,
  Button,
  Container,
  Grid,
  Box,
  Stack,
  Fade,
} from '@mui/material';
import {
  Star,
  ArrowForward,
  PlayArrow,
  CheckCircle,
  Engineering,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getRoleHomePath } from '../utils/rbac';
import { useThemeMode } from '../context/ThemeContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroProDashboard from '../components/HeroProDashboard';
import HomeFeatureShowcase from '../components/HomeFeatureShowcase';
import HomeServicesGrid from '../components/HomeServicesGrid';
import HomeTopRatedProviders from '../components/HomeTopRatedProviders';
import { HeroWaveLeft, HeroWaveRight } from '../components/GharFixBranding';

const Home = () => {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const { isDark } = useThemeMode();

  React.useEffect(() => {
    if (!loading && user) {
      navigate(getRoleHomePath(user.role), { replace: true });
    }
  }, [user, loading, navigate]);

  if (loading || user) {
    return null;
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: isDark ? '#0A140E' : '#ffffff' }}>
      <Navbar />

      <Box component="main" sx={{ flexGrow: 1 }}>
        {/* 
          HOME HERO SECTION
          Exact reproduction of user's reference image media_1795575053760_2e16090f.jpg:
          - Authentic AC technician background (/images/home-hero-technician.jpg)
          - Left: ⭐ Trusted by 10,000+ families badge
          - Headline: Transform Your Home with [Expert Care] (in neon lime green with curved green underline)
          - Subtitle: "From fixing a leaky faucet to complete home renovation, connect with verified professionals for all your home service needs."
          - Buttons: [Book a Service Now →] (solid green pill) + [▶ How It Works] (translucent dark pill)
          - Right: AI Price Estimator Card with glowing house roof outline behind it
          - Bottom: Floating cream Trust Strip (Verified Professionals | Service Guarantee | 24/7 Support | Best Prices)
          - Organic green corner waves (HeroWaveLeft and HeroWaveRight)
        */}
        <Box
          sx={{
            position: 'relative',
            minHeight: { xs: 'auto', md: 'calc(100vh - 68px)' },
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            backgroundImage: `url('/images/home-hero-technician.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: { xs: 'center', md: 'center 20%' },
            pt: { xs: 5, md: 5, lg: 6 },
            pb: { xs: 6, md: 6, lg: 7 },
            overflow: 'hidden',
            boxSizing: 'border-box',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: {
                xs: 'linear-gradient(180deg, rgba(5,23,9,0.92) 0%, rgba(5,23,9,0.85) 60%, rgba(5,23,9,0.95) 100%)',
                md: 'linear-gradient(90deg, rgba(5, 23, 9, 0.95) 0%, rgba(5, 23, 9, 0.88) 45%, rgba(5, 23, 9, 0.55) 75%, rgba(5, 23, 9, 0.3) 100%)',
              },
              zIndex: 1,
            },
          }}
        >
          {/* Organic Green Corner Wave Swooshes */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: { xs: '160px', sm: '240px', md: '320px' },
              height: { xs: '90px', sm: '130px', md: '170px' },
              pointerEvents: 'none',
              zIndex: 2,
            }}
          >
            <HeroWaveLeft />
          </Box>
          <Box
            sx={{
              position: 'absolute',
              bottom: 0,
              right: 0,
              width: { xs: '160px', sm: '240px', md: '320px' },
              height: { xs: '90px', sm: '130px', md: '170px' },
              pointerEvents: 'none',
              zIndex: 2,
            }}
          >
            <HeroWaveRight />
          </Box>

          {/* Main Hero Content (Left text + Right AI Card) */}
          <Container
            maxWidth="xl"
            sx={{
              position: 'relative',
              zIndex: 5,
              px: { xs: 2.5, sm: 4, md: 6 },
              my: 'auto',
            }}
          >
            <Fade in timeout={800}>
              <Grid
                container
                spacing={{ xs: 4, md: 4, lg: 6 }}
                alignItems="center"
              >
                {/* LEFT COLUMN: Headings, Subtitle, CTA Buttons */}
                <Grid item xs={12} md={7} lg={7.2} sx={{ mt: { xs: 0, md: '-48px' }, transform: { xs: 'none', md: 'translateY(-48px)' } }}>
                  {/* Trust Badge: ⭐ Trusted by 10,000+ families */}
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 1,
                      bgcolor: 'rgba(255, 255, 255, 0.08)',
                      backdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255, 255, 255, 0.22)',
                      borderRadius: '24px',
                      px: 2,
                      py: 0.5,
                      mb: 1.8,
                    }}
                  >
                    <Star sx={{ color: '#FACC15', fontSize: 17 }} />
                    <Typography
                      variant="caption"
                      sx={{
                        color: '#FFFFFF',
                        fontWeight: 650,
                        fontSize: { xs: '0.78rem', sm: '0.84rem' },
                        letterSpacing: '0.2px',
                      }}
                    >
                      Trusted by 10,000+ families
                    </Typography>
                  </Box>

                  {/* Main Headline */}
                  <Typography
                    variant="h1"
                    sx={{
                      fontWeight: 900,
                      color: '#FFFFFF',
                      fontSize: { xs: '2.1rem', sm: '2.7rem', md: '3.1rem', lg: '3.5rem' },
                      lineHeight: 1.14,
                      letterSpacing: '-1.2px',
                      mb: 1.6,
                      textShadow: '0 4px 20px rgba(0,0,0,0.3)',
                    }}
                  >
                    Transform Your Home with{' '}
                    <Box
                      component="span"
                      sx={{
                        color: '#38ef7d',
                        display: 'inline-block',
                        position: 'relative',
                      }}
                    >
                      Expert Care
                      {/* Vibrant Green Brush Stroke Underline */}
                      <Box
                        component="svg"
                        viewBox="0 0 240 14"
                        fill="none"
                        sx={{
                          position: 'absolute',
                          bottom: -8,
                          left: 0,
                          width: '100%',
                          height: '12px',
                          overflow: 'visible',
                        }}
                      >
                        <path
                          d="M3 10 C60 3 180 3 237 10"
                          stroke="#38ef7d"
                          strokeWidth="4.5"
                          strokeLinecap="round"
                        />
                      </Box>
                    </Box>
                  </Typography>

                  {/* Subtitle */}
                  <Typography
                    variant="h6"
                    sx={{
                      color: 'rgba(255, 255, 255, 0.88)',
                      fontWeight: 400,
                      fontSize: { xs: '0.92rem', sm: '1.02rem', md: '1.06rem' },
                      lineHeight: 1.55,
                      maxWidth: '540px',
                      mb: { xs: 2.5, md: 3 },
                    }}
                  >
                    From fixing a leaky faucet to complete home renovation, connect with verified professionals for all your home service needs.
                  </Typography>

                  {/* CTA Buttons */}
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: { xs: 2, md: 0 } }}>
                    <Button
                      variant="contained"
                      size="large"
                      onClick={() => navigate('/workers')}
                      endIcon={<ArrowForward sx={{ fontSize: 18 }} />}
                      sx={{
                        bgcolor: '#16a34a',
                        color: '#FFFFFF',
                        fontWeight: 800,
                        fontSize: { xs: '0.95rem', md: '1rem' },
                        borderRadius: '32px',
                        px: { xs: 3, md: 3.8 },
                        py: 1.25,
                        textTransform: 'none',
                        boxShadow: '0 8px 24px rgba(22, 163, 74, 0.45)',
                        transition: 'all 0.25s ease',
                        '&:hover': {
                          bgcolor: '#15803d',
                          boxShadow: '0 12px 30px rgba(22, 163, 74, 0.65)',
                          transform: 'translateY(-2px)',
                        },
                      }}
                    >
                      Book a Service Now
                    </Button>
                    <Button
                      variant="outlined"
                      size="large"
                      onClick={() => navigate('/about')}
                      startIcon={<PlayArrow sx={{ fontSize: 20 }} />}
                      sx={{
                        bgcolor: 'rgba(0, 0, 0, 0.45)',
                        backdropFilter: 'blur(8px)',
                        border: '1.5px solid rgba(255, 255, 255, 0.6)',
                        color: '#FFFFFF',
                        fontWeight: 700,
                        fontSize: { xs: '0.95rem', md: '1rem' },
                        borderRadius: '32px',
                        px: { xs: 2.5, md: 3.2 },
                        py: 1.25,
                        textTransform: 'none',
                        transition: 'all 0.25s ease',
                        '&:hover': {
                          borderColor: '#FFFFFF',
                          bgcolor: 'rgba(255, 255, 255, 0.15)',
                          transform: 'translateY(-2px)',
                        },
                      }}
                    >
                      How It Works
                    </Button>
                  </Stack>
                </Grid>

                {/* RIGHT COLUMN: Floating 3D Professional Profiles Showcase */}
                <Grid item xs={12} md={5} lg={4.8}>
                  <Box
                    sx={{
                      width: '100%',
                      display: 'flex',
                      justifyContent: { xs: 'center', md: 'flex-end' },
                      pt: { xs: 2, md: 0 },
                    }}
                  >
                    <HeroProDashboard />
                  </Box>
                </Grid>
              </Grid>
            </Fade>
          </Container>
        </Box>

        {/* 
          FEATURE SHOWCASE SECTION
          Exact reproduction of user's reference image media_1795856073367_616a025b.jpg:
          - Top floating stats capsule bar (10,000+ Happy Customers, 1,500+ Skilled Workers, 50,000+ Services Completed, 4.8/5 Average Rating)
          - Section Header: OUR SERVICES badge + "Professional Home Services" with green brush stroke underline
          - 3D Villa centerpiece with 4 connected feature cards (Verified Professionals, Fast & Reliable, 24/7 Support, Affordable Prices)
          - Center bottom CTA: "Book a Service Now →"
          - Bottom organic green waves
        */}
        <HomeFeatureShowcase />

        {/* 
          HOME SERVICES CATEGORIES GRID
          Exact reproduction of reference image media_1795871053236_e7299520.jpg:
          - 2x3 responsive grid with 6 trades (Electrician, Plumber, Carpenter, Painter, Mason, Cleaner)
          - Horizontal split cards: Left photo (~38%) with trade color bottom-left wave accent
          - Floating dark green circular trade icon badge overlapping photo and text
          - Right area: bold title, 2-line description, verified workers capsule chip, circular arrow button
          - Bottom decorative divider: Thin green lines flanking a centered home icon badge
          - Ambient floating leaves and subtle background glow
        */}
        <HomeServicesGrid />

        {/* 
          TOP RATED FEATURED PROVIDERS SECTION
          Exact pixel-accurate reproduction of user reference image media_1795881674841_e6b8b77e.jpg:
          - Top Badge: ★ TOP RATED PROVIDERS + 3 green radiating sparkles
          - Headline: Featured Verified Professionals with curved brush underline
          - View All 150+ Workers → pill button
          - 3 Profile Cards (Kashif Chaudhry Electrician, Ghulam Leghari Plumber, Salman Mehmood Carpenter)
          - Rounded photo with green aura, verified badge, stats, rate Rs. 1000/hr, View Profile & Book + > arrow
          - Upper right villa architectural watermark silhouette
          - Bottom floating 4-pillar trust bar (Trusted & Verified, Fast & Reliable, 24/7 Support, Across Pakistan)
          - Bottom organic green waves and floating leaves
        */}
        <HomeTopRatedProviders />

        {/* ========================================================= */}
        {/* BOTTOM CTA BANNER: COHESIVE GHARFIX BRAND IDENTITY         */}
        {/* ========================================================= */}
        <Box
          sx={{
            position: 'relative',
            py: { xs: 9, md: 12 },
            background: 'radial-gradient(ellipse at 50% 20%, #0d5c2e 0%, #062b11 50%, #031809 100%)',
            overflow: 'hidden',
            textAlign: 'center',
            color: '#FFFFFF',
          }}
        >
          {/* Subtle architectural watermark backdrop */}
          <Box
            component="img"
            src="/images/modern-luxury-villa.jpg"
            alt="Luxury Architecture"
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.07,
              filter: 'grayscale(100%) contrast(1.2)',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />

          {/* Organic Ambient Glow Circles */}
          <Box
            sx={{
              position: 'absolute',
              top: '-30%',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '700px',
              height: '400px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(34, 197, 94, 0.2) 0%, rgba(0,0,0,0) 70%)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />

          <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, px: { xs: 2.5, sm: 4 } }}>
            {/* Top Badge: ★ GET STARTED TODAY */}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                bgcolor: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.22)',
                borderRadius: '24px',
                px: 2.2,
                py: 0.6,
                mb: 3,
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
              }}
            >
              <Star sx={{ color: '#FACC15', fontSize: 18 }} />
              <Typography
                variant="caption"
                sx={{
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: { xs: '0.78rem', sm: '0.84rem' },
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                }}
              >
                YOUR HOME DESERVES THE BEST
              </Typography>
            </Box>

            {/* Headline */}
            <Typography
              variant="h2"
              sx={{
                fontWeight: 900,
                fontSize: { xs: '2rem', sm: '2.8rem', md: '3.5rem' },
                lineHeight: 1.18,
                letterSpacing: '-0.02em',
                color: '#FFFFFF',
                mb: 2.5,
                maxWidth: '920px',
                mx: 'auto',
                textShadow: '0 4px 20px rgba(0, 0, 0, 0.35)',
              }}
            >
              Ready to Experience{' '}
              <Box
                component="span"
                sx={{
                  color: '#38ef7d',
                  display: 'inline-block',
                  position: 'relative',
                }}
              >
                Hassle-Free
                <Box
                  component="svg"
                  viewBox="0 0 240 14"
                  fill="none"
                  sx={{
                    position: 'absolute',
                    bottom: -8,
                    left: 0,
                    width: '100%',
                    height: '12px',
                    overflow: 'visible',
                  }}
                >
                  <path
                    d="M3 10 C60 3 180 3 237 10"
                    stroke="#38ef7d"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </Box>
              </Box>{' '}
              Home Services?
            </Typography>

            {/* Subtitle */}
            <Typography
              variant="h6"
              sx={{
                color: 'rgba(255, 255, 255, 0.88)',
                fontWeight: 400,
                fontSize: { xs: '1rem', sm: '1.12rem', md: '1.2rem' },
                lineHeight: 1.65,
                maxWidth: '720px',
                mx: 'auto',
                mb: 4.5,
              }}
            >
              Join 10,000+ happy homeowners across Pakistan. Connect with verified, background-checked
              professionals with upfront transparent pricing and guaranteed satisfaction.
            </Typography>

            {/* Action Buttons */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2.2}
              justifyContent="center"
              alignItems="center"
              sx={{ mb: 5 }}
            >
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/workers')}
                endIcon={<ArrowForward sx={{ fontSize: 20 }} />}
                sx={{
                  bgcolor: '#16a34a',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  fontSize: { xs: '1rem', md: '1.08rem' },
                  borderRadius: '32px',
                  px: { xs: 4, md: 5 },
                  py: 1.6,
                  textTransform: 'none',
                  boxShadow: '0 8px 28px rgba(22, 163, 74, 0.45)',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    bgcolor: '#15803d',
                    boxShadow: '0 12px 36px rgba(22, 163, 74, 0.65)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                Book a Service Now
              </Button>

              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate('/register?role=worker')}
                startIcon={<Engineering sx={{ fontSize: 22 }} />}
                sx={{
                  bgcolor: 'rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(8px)',
                  border: '1.5px solid rgba(255, 255, 255, 0.6)',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: { xs: '1rem', md: '1.05rem' },
                  borderRadius: '32px',
                  px: { xs: 3.5, md: 4.5 },
                  py: 1.6,
                  textTransform: 'none',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    borderColor: '#FFFFFF',
                    bgcolor: 'rgba(255, 255, 255, 0.18)',
                    transform: 'translateY(-2px)',
                  },
                }}
              >
                Join as a Service Provider
              </Button>
            </Stack>

            {/* Trust feature bullets */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={{ xs: 1.5, sm: 3, md: 4 }}
              justifyContent="center"
              alignItems="center"
            >
              {[
                '100% Satisfaction Guarantee',
                'Verified & Background Checked',
                'Upfront Transparent Pricing',
                '24/7 Dedicated Support',
              ].map((feat) => (
                <Box key={feat} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CheckCircle sx={{ color: '#38ef7d', fontSize: 18 }} />
                  <Typography
                    variant="caption"
                    sx={{
                      color: 'rgba(255, 255, 255, 0.92)',
                      fontWeight: 650,
                      fontSize: { xs: '0.82rem', sm: '0.88rem' },
                      letterSpacing: '0.2px',
                    }}
                  >
                    {feat}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Container>
        </Box>

      </Box>

      <Footer />
    </Box>
  );
};

export default Home;