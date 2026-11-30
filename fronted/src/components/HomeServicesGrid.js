import React from 'react';
import { Box, Typography, Container, Grid, Card, CardActionArea } from '@mui/material';
import {
  CheckCircle,
  ArrowForward,
  Home as HomeIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useThemeMode } from '../context/ThemeContext';

/**
 * Pixel-Perfect Vector Icons matching Reference Image media_1795871053236_e7299520.jpg
 */

// 1. Electrician: Sharp solid lightning bolt
const ElectricianIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFFFFF">
    <path d="M7 2v11h3v9l7-12h-4l4-8z" />
  </svg>
);

// 2. Plumber: Water faucet with flowing droplet
const PlumberIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFFFFF">
    <path d="M19 7h-2V5a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v2H9c-1.1 0-2 .9-2 2v2H5a1 1 0 0 0 0 2h2v4a1 1 0 0 0 2 0v-4h4v1a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3h1a1 1 0 0 0 0-2z" />
    <path d="M16 17c0 1.1-.9 2-2 2s-2-.9-2-2 2-3 2-3 2 1.9 2 3z" />
  </svg>
);

// 3. Carpenter: Precision steel claw hammer
const CarpenterIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFFFFF">
    <path d="M14.7 9.3 12.6 7.2l1.4-1.4a1 1 0 0 1 1.4 0l4.2 4.2a1 1 0 0 1 0 1.4l-1.4 1.4-2.1-2.1-7.8 7.8a1.5 1.5 0 0 1-2.1 0l-.7-.7a1.5 1.5 0 0 1 0-2.1l7.8-7.8zm5.7-4.3-1.4-1.4a1.5 1.5 0 0 0-2.1 0l-1.2 1.2 3.5 3.5 1.2-1.2a1.5 1.5 0 0 0 0-2.1z" />
  </svg>
);

// 4. Painter: Paint roller with frame and handle
const PainterIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFFFFF">
    <rect x="4" y="3" width="13" height="6" rx="1.5" />
    <path d="M17 6h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-7v4.2a2 2 0 1 0 2 0V15h5a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4h-2v2z" />
    <rect x="11" y="17" width="2" height="5" rx="1" />
  </svg>
);

// 5. Mason: Clean stacked brick wall
const MasonIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFFFFF">
    <path d="M19 4H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 2v3h-6V6h6zm-8 0v3H5V6h6zm-6 5h4v3H5v-3zm6 0h8v3h-8v-3zm8 7H5v-3h14v3z" />
  </svg>
);

// 6. Cleaner: Cleaning squeegee / brush with handle
const CleanerIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="#FFFFFF">
    <path d="M21 4H3a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h8v12a1 1 0 0 0 2 0V8h8a1 1 0 0 0 1-1V5a1 1 0 0 0-1-1z" />
  </svg>
);

/**
 * Service Categories Dataset matching reference image media_1795871053236_e7299520.jpg
 */
const servicesData = [
  {
    id: 'electrician',
    name: 'Electrician',
    description: 'Expert wiring, repairs, installations & electrical maintenance',
    verifiedWorkers: '120+ verified workers',
    icon: <ElectricianIcon />,
    accentColor: '#16a34a', // Emerald Green wave
    image: '/images/services/electrician.jpg',
    fallbackBg: 'linear-gradient(135deg, #134e27 0%, #1e293b 100%)',
  },
  {
    id: 'plumber',
    name: 'Plumber',
    description: 'Pipe fitting, leakage repair, water heater & drainage solutions',
    verifiedWorkers: '95+ verified workers',
    icon: <PlumberIcon />,
    accentColor: '#2563eb', // Vivid Blue wave
    image: '/images/services/plumber.jpg',
    fallbackBg: 'linear-gradient(135deg, #1e3a8a 0%, #1e293b 100%)',
  },
  {
    id: 'carpenter',
    name: 'Carpenter',
    description: 'Custom furniture, wood work, modular kitchen & repairs',
    verifiedWorkers: '80+ verified workers',
    icon: <CarpenterIcon />,
    accentColor: '#d97706', // Amber / Wood Golden wave
    image: '/images/services/carpenter.jpg',
    fallbackBg: 'linear-gradient(135deg, #78350f 0%, #1e293b 100%)',
  },
  {
    id: 'painter',
    name: 'Painter',
    description: 'Interior/exterior painting, texture, waterproofing & designs',
    verifiedWorkers: '65+ verified workers',
    icon: <PainterIcon />,
    accentColor: '#7c3aed', // Purple / Violet wave
    image: '/images/services/painter.jpg',
    fallbackBg: 'linear-gradient(135deg, #581c87 0%, #1e293b 100%)',
  },
  {
    id: 'mason',
    name: 'Mason',
    description: 'Construction, brick work, tiling, flooring & renovation',
    verifiedWorkers: '70+ verified workers',
    icon: <MasonIcon />,
    accentColor: '#ea580c', // Orange / Brick Red wave
    image: '/images/services/mason.jpg',
    fallbackBg: 'linear-gradient(135deg, #7c2d12 0%, #1e293b 100%)',
  },
  {
    id: 'cleaner',
    name: 'Cleaner',
    description: 'Deep cleaning, pest control, sanitization & housekeeping',
    verifiedWorkers: '110+ verified workers',
    icon: <CleanerIcon />,
    accentColor: '#16a34a', // Emerald Green wave
    image: '/images/services/cleaner.jpg',
    fallbackBg: 'linear-gradient(135deg, #065f46 0%, #1e293b 100%)',
  },
];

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
 * HomeServicesGrid Component
 * Replaces the default services section with the pixel-accurate 2x3 split cards layout
 * matching user reference image media_1795871053236_e7299520.jpg
 */
const HomeServicesGrid = () => {
  const navigate = useNavigate();
  const { isDark } = useThemeMode();

  return (
    <Box
      component="section"
      sx={{
        position: 'relative',
        width: '100%',
        bgcolor: isDark ? '#0A140E' : '#FCFDF9',
        background: isDark
          ? 'radial-gradient(ellipse at 50% 20%, rgba(22, 163, 74, 0.12) 0%, rgba(10, 20, 14, 0.96) 70%, #0A140E 100%)'
          : 'radial-gradient(ellipse at 50% 20%, rgba(240, 253, 244, 0.6) 0%, rgba(253, 253, 248, 0.9) 70%, #FCFDF9 100%)',
        pt: { xs: 5, md: 7 },
        pb: { xs: 8, md: 10 },
        overflow: 'hidden',
      }}
    >
      {/* Decorative Floating Leaves */}
      <FloatingLeaf sx={{ top: '15%', left: '3%' }} rotation={25} />
      <FloatingLeaf sx={{ top: '55%', left: '1.5%' }} rotation={-35} />
      <FloatingLeaf sx={{ top: '20%', right: '3%' }} rotation={-45} />
      <FloatingLeaf sx={{ top: '70%', right: '2%' }} rotation={40} />

      {/* Top Background Waves linking from previous section */}
      <Box
        component="svg"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '40px',
          pointerEvents: 'none',
          opacity: 0.15,
        }}
      >
        <path d="M0 0 C 360 40, 720 10, 1080 35 C 1260 45, 1380 20, 1440 25 L 1440 0 Z" fill="#16a34a" />
      </Box>

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 6 } }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '1.75rem', sm: '2.3rem', md: '2.8rem' },
              color: isDark ? '#ECFDF3' : '#0f172a',
              letterSpacing: '-0.02em',
              mb: 1.2,
            }}
          >
            Explore Our <Box component="span" sx={{ color: isDark ? '#4ADE80' : '#16a34a' }}>Specialized Services</Box>
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: isDark ? '#9FC0AA' : '#475569',
              fontSize: { xs: '0.95rem', md: '1.08rem' },
              maxWidth: 620,
              mx: 'auto',
            }}
          >
            Connect instantly with top-rated, certified technicians equipped for any domestic or commercial task.
          </Typography>
        </Box>

        {/* 2 Rows x 3 Columns Cards Grid */}
        <Grid container spacing={{ xs: 2.5, md: 3.5 }}>
          {servicesData.map((service) => (
            <Grid item xs={12} sm={6} md={4} key={service.id}>
              <Card
                sx={{
                  height: '100%',
                  minHeight: { xs: 'auto', sm: '195px' },
                  borderRadius: '26px',
                  bgcolor: isDark ? '#112017' : '#FFFFFF',
                  border: isDark ? '1.5px solid rgba(74, 222, 128, 0.18)' : '1.5px solid rgba(22, 163, 74, 0.14)',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05), 0 2px 6px rgba(0,0,0,0.02)',
                  overflow: 'visible',
                  position: 'relative',
                  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    transform: 'translateY(-6px)',
                    boxShadow: '0 20px 40px rgba(15, 60, 25, 0.12)',
                    borderColor: 'rgba(22, 163, 74, 0.35)',
                    '& .service-badge': {
                      transform: 'scale(1.1)',
                      boxShadow: '0 6px 18px rgba(15, 81, 40, 0.45)',
                    },
                    '& .service-arrow-btn': {
                      bgcolor: '#16a34a',
                      color: '#ffffff',
                      borderColor: '#16a34a',
                      transform: 'translateX(3px)',
                    },
                    '& .service-card-img': {
                      transform: 'scale(1.06)',
                    },
                  },
                }}
              >
                <CardActionArea
                  onClick={() => navigate(`/workers?profession=${service.id}`)}
                  sx={{
                    height: '100%',
                    borderRadius: '26px',
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: 'stretch',
                    p: 0,
                    overflow: 'visible',
                  }}
                >
                  {/* LEFT COLUMN: Photo (with rounded left corners & corner wave) */}
                  <Box
                    sx={{
                      width: { xs: '100%', sm: '38%', md: '36%' },
                      height: { xs: '150px', sm: 'auto' },
                      minHeight: { sm: '195px' },
                      position: 'relative',
                      overflow: 'hidden',
                      borderTopLeftRadius: '25px',
                      borderBottomLeftRadius: { xs: 0, sm: '25px' },
                      borderTopRightRadius: { xs: '25px', sm: 0 },
                      flexShrink: 0,
                      bgcolor: '#f1f5f9',
                    }}
                  >
                    {/* Background Trade Photo */}
                    <Box
                      component="img"
                      src={service.image}
                      alt={service.name}
                      className="service-card-img"
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        transition: 'transform 0.4s ease',
                      }}
                    />

                    {/* Bottom-Left Organic Colored Corner Wave Swoosh (Matches Reference) */}
                    <Box
                      component="svg"
                      viewBox="0 0 100 80"
                      preserveAspectRatio="none"
                      sx={{
                        position: 'absolute',
                        bottom: -1,
                        left: -1,
                        width: '72px',
                        height: '52px',
                        pointerEvents: 'none',
                        zIndex: 2,
                      }}
                    >
                      <path
                        d="M0 80 C 25 80, 55 50, 45 20 C 35 -5, 0 0, 0 0 Z"
                        fill={service.accentColor}
                      />
                    </Box>
                  </Box>

                  {/* RIGHT COLUMN: Service Info + Verified Chip + Arrow Button */}
                  <Box
                    sx={{
                      flexGrow: 1,
                      p: { xs: 2.2, sm: 2.4, md: 2.6 },
                      pl: { sm: 3.5 },
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      gap: 1.2,
                      minWidth: 0,
                      overflow: 'visible',
                    }}
                  >
                    {/* Header Row: Circular Icon Badge + Profession Title (Flexbox layout guarantees ZERO overriding) */}
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.4,
                        mb: 0.5,
                      }}
                    >
                      {/* Circular Floating Trade Icon Badge */}
                      <Box
                        className="service-badge"
                        sx={{
                          width: 44,
                          height: 44,
                          borderRadius: '50%',
                          bgcolor: '#0f5128', // Deep forest green
                          border: '3px solid #FFFFFF',
                          boxShadow: '0 4px 14px rgba(15, 81, 40, 0.4)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          ml: { sm: '-48px' }, // Cleanly overlaps onto the photo edge
                          zIndex: 10,
                          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                        }}
                      >
                        {service.icon}
                      </Box>

                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 800,
                          fontSize: { xs: '1.25rem', md: '1.35rem' },
                          color: isDark ? '#ECFDF3' : '#0f172a',
                          lineHeight: 1.2,
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {service.name}
                      </Typography>
                    </Box>

                    {/* Description */}
                    <Typography
                      variant="body2"
                      sx={{
                        color: isDark ? '#9FC0AA' : '#475569',
                        fontSize: { xs: '0.82rem', md: '0.86rem' },
                        lineHeight: 1.45,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {service.description}
                    </Typography>

                    {/* Bottom Row: Verified Badge + Circular Arrow Button */}
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        pt: 0.8,
                      }}
                    >
                      {/* Verified Workers Capsule Pill */}
                      <Box
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 0.8,
                          bgcolor: 'rgba(22, 163, 74, 0.09)',
                          border: '1px solid rgba(22, 163, 74, 0.22)',
                          borderRadius: '20px',
                          px: 1.4,
                          py: 0.45,
                        }}
                      >
                        <CheckCircle sx={{ fontSize: 15, color: '#16a34a' }} />
                        <Typography
                          variant="caption"
                          sx={{
                            color: '#15803d',
                            fontWeight: 700,
                            fontSize: '0.76rem',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {service.verifiedWorkers}
                        </Typography>
                      </Box>

                      {/* Circular Arrow Button */}
                      <Box
                        className="service-arrow-btn"
                        sx={{
                          width: 32,
                          height: 32,
                          borderRadius: '50%',
                          border: isDark ? '1.5px solid rgba(74, 222, 128, 0.25)' : '1.5px solid #e2e8f0',
                          bgcolor: isDark ? '#173021' : '#ffffff',
                          color: isDark ? '#ECFDF3' : '#0f172a',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                          transition: 'all 0.25s ease',
                          flexShrink: 0,
                        }}
                      >
                        <ArrowForward sx={{ fontSize: 16 }} />
                      </Box>
                    </Box>
                  </Box>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Section Bottom Center Accent (Green House Icon between decorative lines) */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            mt: { xs: 6, md: 8 },
          }}
        >
          <Box
            sx={{
              width: { xs: 60, sm: 120, md: 160 },
              height: '1.5px',
              bgcolor: '#16a34a',
              opacity: 0.45,
            }}
          />
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: '50%',
              bgcolor: 'rgba(22, 163, 74, 0.1)',
              border: '1.5px solid rgba(22, 163, 74, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isDark ? '#4ADE80' : '#0f5128',
            }}
          >
            <HomeIcon sx={{ fontSize: 24 }} />
          </Box>
          <Box
            sx={{
              width: { xs: 60, sm: 120, md: 160 },
              height: '1.5px',
              bgcolor: '#16a34a',
              opacity: 0.45,
            }}
          />
        </Box>
      </Container>
    </Box>
  );
};

export default HomeServicesGrid;
