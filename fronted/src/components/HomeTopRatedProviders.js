import React from 'react';
import { useThemeMode } from '../context/ThemeContext';
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  Button,
} from '@mui/material';
import {
  Star,
  ArrowForward,
  AccessTime,
  CalendarMonth,
  ChevronRight,
  CheckCircle,
  Bolt,
  HeadsetMic,
  Place,
} from '@mui/icons-material';
import { Link } from 'react-router-dom';

/**
 * 3 Top Rated Featured Providers Dataset matching reference image media_1795881674841_e6b8b77e.jpg
 */
const featuredProviders = [
  {
    id: 'w-ele-1',
    name: 'Kashif Chaudhry',
    location: 'Karachi, Sindh',
    profession: 'Electrician',
    categoryChip: {
      label: 'ELECTRICIAN',
      icon: (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="#b45309" style={{ marginRight: 4 }}>
          <path d="M7 2v11h3v9l7-12h-4l4-8z" />
        </svg>
      ),
      bg: '#fef3c7',
      color: '#b45309',
      border: '#fde68a',
    },
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviews: 120,
    experience: 10,
    description: 'Experienced electrician technician with strong expertise in modern electrical lighting, displays.',
    hourlyRate: 1000,
  },
  {
    id: 'w-ele-2',
    name: 'Ghulam Leghari',
    location: 'Model Town, Islamabad',
    profession: 'Plumber',
    categoryChip: {
      label: 'PLUMBER',
      icon: (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="#0369a1" style={{ marginRight: 4 }}>
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      ),
      bg: '#e0f2fe',
      color: '#0369a1',
      border: '#bae6fd',
    },
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviews: 95,
    experience: 8,
    description: 'Reliable expert in domestic wiring, UPS and battery maintenance, heavy load appliance wiring, etc.',
    hourlyRate: 800,
  },
  {
    id: 'w-ele-3',
    name: 'Salman Mehmood',
    location: 'Wapda Town, Lahore',
    profession: 'Carpenter',
    categoryChip: {
      label: 'CARPENTER',
      icon: (
        <svg viewBox="0 0 24 24" width="14" height="14" fill="#c2410c" style={{ marginRight: 4 }}>
          <path d="M14.7 9.3 12.6 7.2l1.4-1.4a1 1 0 0 1 1.4 0l4.2 4.2a1 1 0 0 1 0 1.4l-1.4 1.4-2.1-2.1-7.8 7.8a1.5 1.5 0 0 1-2.1 0l-.7-.7a1.5 1.5 0 0 1 0-2.1l7.8-7.8zm5.7-4.3-1.4-1.4a1.5 1.5 0 0 0-2.1 0l-1.2 1.2 3.5 3.5 1.2-1.2a1.5 1.5 0 0 0 0-2.1z" />
        </svg>
      ),
      bg: '#ffedd5',
      color: '#c2410c',
      border: '#fed7aa',
    },
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviews: 75,
    experience: 12,
    description: 'Certified carpenter and commercial electrician. Specialist in sofa panel inventors, automatic...',
    hourlyRate: 1000,
  },
];

/**
 * Decorative Dot Matrix Grid
 */
const DotMatrix = ({ sx = {} }) => (
  <Box
    sx={{
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 5px)',
      gap: '9px',
      opacity: 0.35,
      pointerEvents: 'none',
      zIndex: 1,
      ...sx,
    }}
  >
    {[...Array(25)].map((_, i) => (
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
 * Floating Leaf Decoration
 */
const FloatingLeaf = ({ sx = {}, rotation = 0 }) => (
  <Box
    sx={{
      position: 'absolute',
      width: '28px',
      height: '16px',
      pointerEvents: 'none',
      opacity: 0.65,
      transform: `rotate(${rotation}deg)`,
      zIndex: 1,
      ...sx,
    }}
  >
    <svg viewBox="0 0 32 18" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M2 9 C 8 2, 24 1, 30 9 C 24 17, 8 16, 2 9 Z"
        fill="#86efac"
        fillOpacity="0.85"
      />
      <path
        d="M2 9 C 14 8, 22 9, 30 9"
        stroke="#16a34a"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  </Box>
);

/**
 * HomeTopRatedProviders Component
 * Pixel-accurate reproduction of user reference image media_1795881674841_e6b8b77e.jpg
 */
const HomeTopRatedProviders = () => {
  const { isDark } = useThemeMode();
  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        width: '100%',
        bgcolor: isDark ? '#0A140E' : '#f4fbf6',
        background: isDark
          ? 'radial-gradient(ellipse at 50% 12%, rgba(22, 163, 74, 0.14) 0%, rgba(10, 20, 14, 0.98) 65%, #0A140E 100%)'
          : 'radial-gradient(ellipse at 50% 12%, rgba(220, 252, 231, 0.55) 0%, rgba(244, 251, 246, 0.95) 60%, #ffffff 100%)',
        pt: { xs: 6, md: 8 },
        pb: { xs: 8, md: 10 },
        overflow: 'hidden',
      }}
    >
      {/* Upper-Right Architectural House Watermark (Matches Reference Image) */}
      <Box
        component="img"
        src="/images/modern-villa-showcase.jpg"
        alt="Watermark House"
        sx={{
          position: 'absolute',
          top: 0,
          right: '-5%',
          width: { xs: '70%', sm: '50%', md: '44%' },
          maxHeight: '440px',
          objectFit: 'cover',
          opacity: 0.12,
          filter: 'grayscale(100%) contrast(1.1)',
          pointerEvents: 'none',
          maskImage: 'linear-gradient(to bottom left, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)',
          WebkitMaskImage: 'linear-gradient(to bottom left, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 70%)',
          zIndex: 1,
        }}
      />

      {/* Decorative Floating Leaves */}
      <FloatingLeaf sx={{ top: '12%', left: '3%' }} rotation={25} />
      <FloatingLeaf sx={{ top: '65%', left: '1.5%' }} rotation={-35} />
      <FloatingLeaf sx={{ top: '15%', right: '4%' }} rotation={-45} />
      <FloatingLeaf sx={{ top: '80%', right: '2%' }} rotation={40} />

      {/* Dot Matrices */}
      <DotMatrix sx={{ position: 'absolute', top: { xs: '18%', md: '22%' }, left: { xs: '12px', md: '36px' } }} />
      <DotMatrix sx={{ position: 'absolute', top: { xs: '45%', md: '52%' }, right: { xs: '12px', md: '36px' } }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        {/* ========================================================= */}
        {/* SECTION HEADER (TOP RATED PROVIDERS + HEADLINE + VIEW ALL) */}
        {/* ========================================================= */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'flex-end' },
            flexWrap: 'wrap',
            gap: 3,
            mb: { xs: 5, md: 6 },
          }}
        >
          {/* Left Column: Badge, Title & Subtitle */}
          <Box sx={{ maxWidth: '650px' }}>
            {/* Top Badge: ★ TOP RATED PROVIDERS + 3 Radiating Green Sparkles */}
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
              <Box
                sx={{
                  bgcolor: '#0e4b25',
                  color: '#ffffff',
                  px: 2,
                  py: 0.65,
                  borderRadius: '24px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.8,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                  boxShadow: '0 4px 12px rgba(14, 75, 37, 0.25)',
                }}
              >
                <Star sx={{ color: '#facc15', fontSize: 17, flexShrink: 0 }} />
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 800,
                    letterSpacing: '1px',
                    fontSize: '0.74rem',
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    textTransform: 'uppercase',
                    color: '#FFFFFF',
                  }}
                >
                  TOP RATED PROVIDERS
                </Typography>
              </Box>

              {/* 3 Radiating Sparkle Lines */}
              <Box component="svg" viewBox="0 0 24 24" width="22" height="22" fill="none">
                <path d="M4 12 L1 12 M7 6 L4 3 M12 4 L12 1" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
              </Box>
            </Box>

            {/* Headline with Organic Green Underline */}
            <Typography
              variant="h2"
              sx={{
                fontWeight: 900,
                fontSize: { xs: '1.9rem', sm: '2.5rem', md: '3rem' },
                color: isDark ? '#ECFDF3' : '#0f172a',
                letterSpacing: '-0.025em',
                lineHeight: 1.15,
                mb: 1.2,
              }}
            >
              Verified{' '}
              <Box component="span" sx={{ color: '#16a34a', position: 'relative', display: 'inline-block' }}>
                Professionals
                {/* Curved Brush Underline */}
                <Box
                  component="svg"
                  viewBox="0 0 220 12"
                  fill="none"
                  sx={{
                    position: 'absolute',
                    bottom: { xs: -5, md: -6 },
                    left: 0,
                    width: '100%',
                    height: '10px',
                    overflow: 'visible',
                  }}
                >
                  <path d="M3 8 C 60 2, 160 2, 217 8" stroke="#16a34a" strokeWidth="3.5" strokeLinecap="round" />
                </Box>
              </Box>
            </Typography>

            {/* Subtitle */}
            <Typography
              variant="body1"
              sx={{
                color: isDark ? '#9FC0AA' : '#475569',
                fontSize: { xs: '0.95rem', md: '1.06rem' },
                lineHeight: 1.5,
              }}
            >
              Handpicked, top-rated experts ready to serve you across Pakistan.
            </Typography>
          </Box>

          {/* Right Column: View All Capsule Button */}
          <Button
            component={Link}
            to="/workers"
            endIcon={<ArrowForward sx={{ color: isDark ? '#ECFDF3' : '#0f172a', fontSize: 18 }} />}
            sx={{
              bgcolor: isDark ? '#112017' : '#FFFFFF',
              color: isDark ? '#ECFDF3' : '#0f172a',
              fontWeight: 700,
              fontSize: '0.92rem',
              textTransform: 'none',
              borderRadius: '30px',
              px: 3.2,
              py: 1.2,
              border: '1.5px solid #16a34a',
              boxShadow: '0 4px 14px rgba(22, 163, 74, 0.12)',
              transition: 'all 0.25s ease',
              '&:hover': {
                bgcolor: isDark ? '#173021' : '#f0fdf4',
                borderColor: '#15803d',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 20px rgba(22, 163, 74, 0.2)',
              },
            }}
          >
            View All 150+ Workers
          </Button>
        </Box>

        {/* ========================================================= */}
        {/* 3 FEATURED VERIFIED PROVIDER CARDS GRID                   */}
        {/* ========================================================= */}
        <Grid container spacing={{ xs: 2.5, md: 3.5 }}>
          {featuredProviders.map((worker) => (
            <Grid item xs={12} md={4} key={worker.id}>
              <Card
                sx={{
                  height: '100%',
                  borderRadius: '28px',
                  bgcolor: isDark ? '#112017' : '#FFFFFF',
                  border: isDark ? '1.5px solid rgba(74, 222, 128, 0.2)' : '1.5px solid rgba(22, 163, 74, 0.18)',
                  boxShadow: isDark
                    ? '0 10px 30px rgba(0, 0, 0, 0.36)'
                    : '0 10px 30px rgba(15, 81, 40, 0.05), 0 2px 6px rgba(0,0,0,0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  p: { xs: 2.4, sm: 2.8 },
                  position: 'relative',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: '0 20px 42px rgba(15, 81, 40, 0.12)',
                    borderColor: '#16a34a',
                    '& .worker-arrow-btn': {
                      bgcolor: '#16a34a',
                      color: '#ffffff',
                      transform: 'translateX(3px)',
                    },
                    '& .worker-avatar-img': {
                      transform: 'scale(1.05)',
                    },
                  },
                }}
              >
                <Box>
                  {/* Top Profile Header: Avatar (Left) + Details (Right) */}
                  <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start', mb: 2 }}>
                    {/* Worker Avatar with Soft Green Aura */}
                    <Box
                      sx={{
                        width: { xs: 90, sm: 100 },
                        height: { xs: 90, sm: 100 },
                        borderRadius: '20px',
                        overflow: 'hidden',
                        flexShrink: 0,
                        bgcolor: '#86efac',
                        background: 'radial-gradient(circle, #bbf7d0 0%, #4ade80 75%, #16a34a 100%)',
                        boxShadow: '0 4px 14px rgba(22, 163, 74, 0.25)',
                      }}
                    >
                      <Box
                        component="img"
                        src={worker.image}
                        alt={worker.name}
                        className="worker-avatar-img"
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'center top',
                          display: 'block',
                          transition: 'transform 0.35s ease',
                        }}
                      />
                    </Box>

                    {/* Right Details: Verified Chip + Name + Location + Profession Chip */}
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      {/* Top Row: Verified Capsule Badge */}
                      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 0.5 }}>
                        <Box
                          sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 0.5,
                            bgcolor: '#16a34a',
                            color: '#FFFFFF',
                            borderRadius: '16px',
                            px: 1.2,
                            py: 0.35,
                            boxShadow: '0 2px 6px rgba(22, 163, 74, 0.25)',
                          }}
                        >
                          <svg viewBox="0 0 24 24" width="12" height="12" fill="#FFFFFF">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                          </svg>
                          <Typography variant="caption" sx={{ fontWeight: 700, fontSize: '0.72rem', letterSpacing: '0.2px' }}>
                            Verified
                          </Typography>
                        </Box>
                      </Box>

                      {/* Worker Name */}
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 800,
                          fontSize: { xs: '1.2rem', sm: '1.28rem' },
                          color: isDark ? '#ECFDF3' : '#0f172a',
                          lineHeight: 1.2,
                          mb: 0.4,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {worker.name}
                      </Typography>

                      {/* Location with Pin */}
                      <Typography
                        variant="body2"
                        sx={{
                          color: isDark ? '#9FC0AA' : '#64748b',
                          fontSize: '0.82rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 0.4,
                          mb: 1.2,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        <Place sx={{ fontSize: 15, color: '#16a34a' }} />
                        {worker.location}
                      </Typography>

                      {/* Profession Chip */}
                      <Box
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          bgcolor: worker.categoryChip.bg,
                          color: worker.categoryChip.color,
                          border: `1px solid ${worker.categoryChip.border}`,
                          borderRadius: '14px',
                          px: 1.2,
                          py: 0.35,
                        }}
                      >
                        {worker.categoryChip.icon}
                        <Typography
                          variant="caption"
                          sx={{
                            fontWeight: 800,
                            fontSize: '0.72rem',
                            letterSpacing: '0.5px',
                          }}
                        >
                          {worker.categoryChip.label}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  {/* Middle Row: Rating & Experience Stats */}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      my: 1.6,
                      pt: 0.5,
                    }}
                  >
                    {/* Rating */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <Star sx={{ color: '#facc15', fontSize: 18 }} />
                      <Typography variant="body2" sx={{ fontWeight: 800, color: isDark ? '#ECFDF3' : '#0f172a', fontSize: '0.9rem' }}>
                        {worker.rating}
                      </Typography>
                      <Typography variant="caption" sx={{ color: isDark ? '#9FC0AA' : '#64748b', fontSize: '0.82rem' }}>
                        ({worker.reviews} reviews)
                      </Typography>
                    </Box>

                    {/* Vertical Divider */}
                    <Box sx={{ width: '1.2px', height: '14px', bgcolor: isDark ? 'rgba(74, 222, 128, 0.25)' : '#cbd5e1' }} />

                    {/* Experience */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <AccessTime sx={{ color: isDark ? '#9FC0AA' : '#64748b', fontSize: 16 }} />
                      <Typography variant="body2" sx={{ fontWeight: 600, color: isDark ? '#D1FAE5' : '#334155', fontSize: '0.84rem' }}>
                        {worker.experience} yrs exp.
                      </Typography>
                    </Box>
                  </Box>

                  {/* Description (2 lines clamp) */}
                  <Typography
                    variant="body2"
                    sx={{
                      color: isDark ? '#9FC0AA' : '#475569',
                      fontSize: '0.84rem',
                      lineHeight: 1.48,
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      minHeight: '40px',
                      mb: 1.5,
                    }}
                  >
                    {worker.description}
                  </Typography>

                  {/* Hourly Rate */}
                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.5, mb: 1.5 }}>
                    <Typography
                      variant="h4"
                      sx={{
                        fontWeight: 900,
                        color: '#15803d',
                        fontSize: '1.45rem',
                      }}
                    >
                      Rs. {worker.hourlyRate}
                    </Typography>
                    <Typography variant="body2" sx={{ color: isDark ? '#9FC0AA' : '#64748b', fontWeight: 500, fontSize: '0.86rem' }}>
                      /hour
                    </Typography>
                  </Box>
                </Box>

                {/* Bottom Action Row: Wide Button + Circular Arrow Button */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, pt: 1 }}>
                  {/* View Profile & Book Button */}
                  <Button
                    fullWidth
                    variant="contained"
                    component={Link}
                    to={`/workers/${worker.id}`}
                    startIcon={<CalendarMonth sx={{ fontSize: 19 }} />}
                    sx={{
                      bgcolor: '#0e4b25',
                      color: '#FFFFFF',
                      fontWeight: 700,
                      fontSize: '0.88rem',
                      textTransform: 'none',
                      borderRadius: '16px',
                      py: 1.25,
                      boxShadow: '0 4px 14px rgba(14, 75, 37, 0.28)',
                      transition: 'all 0.25s ease',
                      '&:hover': {
                        bgcolor: '#16a34a',
                        boxShadow: '0 6px 20px rgba(22, 163, 74, 0.38)',
                      },
                    }}
                  >
                    View Profile & Book
                  </Button>

                  {/* Circular Light-Green Arrow Button */}
                  <Box
                    component={Link}
                    to={`/workers/${worker.id}`}
                    className="worker-arrow-btn"
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      bgcolor: '#dcfce7',
                      border: '1px solid #bbf7d0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#15803d',
                      flexShrink: 0,
                      transition: 'all 0.25s ease',
                      textDecoration: 'none',
                    }}
                  >
                    <ChevronRight sx={{ fontSize: 24 }} />
                  </Box>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* ========================================================= */}
        {/* BOTTOM FLOATING TRUST BAR (4 PILLARS ACROSS PAKISTAN)     */}
        {/* ========================================================= */}
        <Box
          sx={{
            width: '100%',
            maxWidth: '1180px',
            mx: 'auto',
            mt: { xs: 6, md: 8 },
            bgcolor: isDark ? '#112017' : '#FFFFFF',
            borderRadius: '40px',
            py: { xs: 2.2, md: 2.5 },
            px: { xs: 2, sm: 4, md: 6 },
            boxShadow: isDark
              ? '0 12px 35px rgba(0, 0, 0, 0.36)'
              : '0 12px 35px rgba(0, 0, 0, 0.05), 0 2px 6px rgba(0,0,0,0.02)',
            border: isDark ? '1.5px solid rgba(74, 222, 128, 0.2)' : '1.5px solid rgba(22, 163, 74, 0.2)',
            position: 'relative',
            zIndex: 10,
          }}
        >
          <Grid container alignItems="center" spacing={{ xs: 2, sm: 0 }}>
            {[
              {
                icon: <CheckCircle sx={{ color: '#16a34a', fontSize: 30 }} />,
                title: 'Trusted & Verified Professionals',
              },
              {
                icon: <Bolt sx={{ color: '#16a34a', fontSize: 30 }} />,
                title: 'Fast & Reliable Service',
              },
              {
                icon: <HeadsetMic sx={{ color: '#16a34a', fontSize: 30 }} />,
                title: '24/7 Support',
              },
              {
                icon: (
                  <Box sx={{ width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {/* Pakistan Map / Flag Icon */}
                    <svg viewBox="0 0 24 24" width="28" height="28" fill="#16a34a">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
                    </svg>
                  </Box>
                ),
                title: 'Across Pakistan',
              },
            ].map((item, index) => (
              <React.Fragment key={item.title}>
                <Grid item xs={6} sm={3}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      justifyContent: { xs: 'flex-start', sm: 'center' },
                      px: { xs: 1, sm: 1.5 },
                      borderRight: {
                        sm: index < 3 ? '1.5px solid #e2e8f0' : 'none',
                      },
                    }}
                  >
                    {item.icon}
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 700,
                        color: isDark ? '#ECFDF3' : '#1e293b',
                        fontSize: { xs: '0.84rem', sm: '0.92rem', md: '0.98rem' },
                        lineHeight: 1.25,
                        whiteSpace: { xs: 'normal', sm: 'nowrap' },
                      }}
                    >
                      {item.title}
                    </Typography>
                  </Box>
                </Grid>
              </React.Fragment>
            ))}
          </Grid>
        </Box>
      </Container>

      {/* Multi-layered Organic Green Waves at the Bottom */}
      <Box
        component="svg"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        sx={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '55px',
          pointerEvents: 'none',
          zIndex: 1,
        }}
      >
        <path
          d="M0 45 C 320 80, 680 15, 1040 55 C 1220 75, 1380 40, 1440 50 L 1440 80 L 0 80 Z"
          fill="#0e4b25"
          fillOpacity="0.06"
        />
        <path
          d="M0 60 C 380 30, 800 80, 1150 45 C 1300 30, 1400 55, 1440 50 L 1440 80 L 0 80 Z"
          fill="#16a34a"
          fillOpacity="0.08"
        />
      </Box>
    </Box>
  );
};

export default HomeTopRatedProviders;
