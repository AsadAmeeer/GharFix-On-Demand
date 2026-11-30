import React from 'react';
import { Box, Typography } from '@mui/material';

/**
 * Exact GharFix Toolbox Icon matching the user's uploaded branding image.
 * Features:
 * - Top arch handle
 * - Rounded toolbox body
 * - Horizontal separation line
 * - Left and right metal latches
 */
export const GharFixToolboxIcon = ({
  size = 32,
  color = '#135c27',
  latchColor = '#ffffff',
  style = {},
}) => {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.85)}
      viewBox="0 0 44 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0, ...style }}
    >
      {/* Top Handle */}
      <path
        d="M15 10V4.5C15 3.39543 15.8954 2.5 17 2.5H27C28.1046 2.5 29 3.39543 29 4.5V10"
        stroke={color}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Toolbox Main Body */}
      <rect
        x="3"
        y="9.5"
        width="38"
        height="24"
        rx="4.5"
        fill={color}
      />
      {/* Lid Separation Groove */}
      <rect
        x="3"
        y="17.5"
        width="38"
        height="2"
        fill={latchColor}
        fillOpacity="0.8"
      />
      {/* Left Metal Latch */}
      <rect
        x="11"
        y="15"
        width="4.5"
        height="7"
        rx="1.2"
        fill={latchColor}
      />
      {/* Right Metal Latch */}
      <rect
        x="28.5"
        y="15"
        width="4.5"
        height="7"
        rx="1.2"
        fill={latchColor}
      />
    </svg>
  );
};

/**
 * Top Header Wave - Left Wing
 * Layered dark green, emerald green, and lime green curved ribbon waves
 */
export const HeaderWaveLeft = () => (
  <svg
    viewBox="0 0 500 85"
    preserveAspectRatio="none"
    style={{
      width: '100%',
      height: '100%',
      display: 'block',
      overflow: 'visible',
    }}
  >
    <defs>
      {/* Dark Forest Green Gradient */}
      <linearGradient id="hdrDarkGreenLeft" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0b3d18" />
        <stop offset="60%" stopColor="#0d4e1f" />
        <stop offset="100%" stopColor="#14662b" />
      </linearGradient>

      {/* Vibrant Emerald Green Gradient */}
      <linearGradient id="hdrMidGreenLeft" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#126b2b" />
        <stop offset="50%" stopColor="#1fa348" />
        <stop offset="100%" stopColor="#28b852" />
      </linearGradient>
    </defs>

    {/* Top Dark Green Layer */}
    <path
      d="M0 0 H500 C430 18 360 48 240 54 C130 59 50 38 0 32 Z"
      fill="url(#hdrDarkGreenLeft)"
    />

    {/* Middle Emerald Green Layer */}
    <path
      d="M0 24 C60 32 140 56 250 56 C370 56 440 28 500 12 C440 32 370 66 240 66 C120 66 40 42 0 35 Z"
      fill="url(#hdrMidGreenLeft)"
      opacity="0.95"
    />

    {/* Lower Lime Accent Curve Line */}
    <path
      d="M0 36 C50 44 130 70 250 70 C360 70 435 42 500 22"
      fill="none"
      stroke="#73d13d"
      strokeWidth="3.5"
      strokeLinecap="round"
      opacity="0.9"
    />
  </svg>
);

/**
 * Top Header Wave - Right Wing (Symmetrical reflection of Left Wing)
 */
export const HeaderWaveRight = () => (
  <svg
    viewBox="0 0 500 85"
    preserveAspectRatio="none"
    style={{
      width: '100%',
      height: '100%',
      display: 'block',
      overflow: 'visible',
      transform: 'scaleX(-1)',
    }}
  >
    <defs>
      <linearGradient id="hdrDarkGreenRight" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0b3d18" />
        <stop offset="60%" stopColor="#0d4e1f" />
        <stop offset="100%" stopColor="#14662b" />
      </linearGradient>
      <linearGradient id="hdrMidGreenRight" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#126b2b" />
        <stop offset="50%" stopColor="#1fa348" />
        <stop offset="100%" stopColor="#28b852" />
      </linearGradient>
    </defs>

    <path
      d="M0 0 H500 C430 18 360 48 240 54 C130 59 50 38 0 32 Z"
      fill="url(#hdrDarkGreenRight)"
    />
    <path
      d="M0 24 C60 32 140 56 250 56 C370 56 440 28 500 12 C440 32 370 66 240 66 C120 66 40 42 0 35 Z"
      fill="url(#hdrMidGreenRight)"
      opacity="0.95"
    />
    <path
      d="M0 36 C50 44 130 70 250 70 C360 70 435 42 500 22"
      fill="none"
      stroke="#73d13d"
      strokeWidth="3.5"
      strokeLinecap="round"
      opacity="0.9"
    />
  </svg>
);

/**
 * Hanging Top Brand Badge / Tab (from the image)
 * White/Cream rounded pill dipping down from the top edge with green border.
 */
export const GharFixHeaderBadge = ({ onClick }) => {
  return (
    <Box
      onClick={onClick}
      sx={{
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: { xs: 0.8, sm: 1.2, md: 1.5 },
        bgcolor: '#FFFFFF',
        px: { xs: 2, sm: 2.8, md: 3.2, lg: 4 },
        py: { xs: 0.6, sm: 0.8, md: 0.9, lg: 1.1 },
        border: '2.5px solid #145e28',
        borderTop: 'none',
        borderBottomLeftRadius: { xs: '20px', md: '26px' },
        borderBottomRightRadius: { xs: '20px', md: '26px' },
        boxShadow: '0 8px 24px rgba(11, 65, 25, 0.18)',
        transition: 'all 0.25s ease',
        userSelect: 'none',
        '&:hover': {
          transform: 'translateY(2px)',
          boxShadow: '0 10px 28px rgba(11, 65, 25, 0.24)',
        },
      }}
    >
      <GharFixToolboxIcon size={30} color="#145e28" latchColor="#ffffff" />
      <Typography
        variant="h4"
        component="span"
        sx={{
          fontWeight: 900,
          color: '#145e28',
          letterSpacing: '-0.5px',
          fontSize: { xs: '1.25rem', sm: '1.45rem', md: '1.65rem', lg: '1.85rem' },
          lineHeight: 1,
        }}
      >
        GharFix
      </Typography>
    </Box>
  );
};

/**
 * Bottom Footer Wave - Left Wing
 * Sweeps up from the bottom-left corner with green waves
 */
export const FooterWaveLeft = () => (
  <svg
    viewBox="0 0 320 80"
    preserveAspectRatio="none"
    style={{
      width: '100%',
      height: '100%',
      display: 'block',
      overflow: 'visible',
    }}
  >
    <defs>
      <linearGradient id="ftrMidGreenLeft" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#1fa348" />
        <stop offset="100%" stopColor="#28b852" />
      </linearGradient>
    </defs>

    {/* Lime Accent Wave Ribbon */}
    <path
      d="M0 45 C70 42 160 55 260 76 L0 80 Z"
      fill="none"
      stroke="#73d13d"
      strokeWidth="4"
      opacity="0.9"
    />

    {/* Mid Green Wave Ribbon */}
    <path
      d="M0 52 C70 50 160 62 270 78 L260 80 L0 80 Z"
      fill="url(#ftrMidGreenLeft)"
      opacity="0.95"
    />

    {/* Dark Green Base Wave */}
    <path
      d="M0 62 C80 62 180 72 290 80 L0 80 Z"
      fill="#0d4e1f"
    />
  </svg>
);

/**
 * Bottom Footer Wave - Right Wing (Mirrored)
 */
export const FooterWaveRight = () => (
  <svg
    viewBox="0 0 320 80"
    preserveAspectRatio="none"
    style={{
      width: '100%',
      height: '100%',
      display: 'block',
      overflow: 'visible',
      transform: 'scaleX(-1)',
    }}
  >
    <defs>
      <linearGradient id="ftrMidGreenRight" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#1fa348" />
        <stop offset="100%" stopColor="#28b852" />
      </linearGradient>
    </defs>

    <path
      d="M0 45 C70 42 160 55 260 76 L0 80 Z"
      fill="none"
      stroke="#73d13d"
      strokeWidth="4"
      opacity="0.9"
    />
    <path
      d="M0 52 C70 50 160 62 270 78 L260 80 L0 80 Z"
      fill="url(#ftrMidGreenRight)"
      opacity="0.95"
    />
    <path
      d="M0 62 C80 62 180 72 290 80 L0 80 Z"
      fill="#0d4e1f"
    />
  </svg>
);

/**
 * Center bottom brand badge with horizontal lines:
 * --- [Toolbox] GharFix ---
 */
export const GharFixFooterCenter = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: { xs: 1.5, sm: 2.5 },
        py: 1,
      }}
    >
      {/* Left White Line */}
      <Box
        sx={{
          width: { xs: '35px', sm: '80px', md: '130px' },
          height: '2px',
          bgcolor: 'rgba(255, 255, 255, 0.75)',
          borderRadius: '1px',
        }}
      />

      {/* Center Logo Pill */}
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          bgcolor: '#FFFFFF',
          borderRadius: '12px',
          px: 1.5,
          py: 0.5,
          userSelect: 'none',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
        }}
      >
        <Box
          component="img"
          src="/images/gharfix-navbar-logo.png"
          alt="GharFix"
          sx={{
            height: { xs: 24, sm: 28 },
            width: 'auto',
            display: 'block',
            objectFit: 'contain',
          }}
        />
      </Box>

      {/* Right White Line */}
      <Box
        sx={{
          width: { xs: '35px', sm: '80px', md: '130px' },
          height: '2px',
          bgcolor: 'rgba(255, 255, 255, 0.75)',
          borderRadius: '1px',
        }}
      />
    </Box>
  );
};

/**
 * Hero Banner Organic Wave - Left Swoosh
 */
export const HeroWaveLeft = () => (
  <svg
    viewBox="0 0 260 180"
    preserveAspectRatio="none"
    style={{
      width: '100%',
      height: '100%',
      display: 'block',
      overflow: 'visible',
    }}
  >
    <defs>
      <linearGradient id="heroGreenGradLeft" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#0b3d18" />
        <stop offset="50%" stopColor="#14662b" />
        <stop offset="100%" stopColor="#28b852" />
      </linearGradient>
    </defs>
    {/* Dark swoosh */}
    <path
      d="M0 180 C40 140 100 100 180 85 C230 75 250 85 260 110 C210 100 140 120 0 180 Z"
      fill="url(#heroGreenGradLeft)"
      opacity="0.9"
    />
    {/* Vibrant Lime accent ribbon */}
    <path
      d="M0 150 C50 110 120 75 200 68 C240 64 255 72 260 85"
      fill="none"
      stroke="#73d13d"
      strokeWidth="3.5"
      opacity="0.85"
    />
  </svg>
);

/**
 * Hero Banner Organic Wave - Right Swoosh (Mirrored)
 */
export const HeroWaveRight = () => (
  <svg
    viewBox="0 0 260 180"
    preserveAspectRatio="none"
    style={{
      width: '100%',
      height: '100%',
      display: 'block',
      overflow: 'visible',
      transform: 'scaleX(-1)',
    }}
  >
    <defs>
      <linearGradient id="heroGreenGradRight" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#0b3d18" />
        <stop offset="50%" stopColor="#14662b" />
        <stop offset="100%" stopColor="#28b852" />
      </linearGradient>
    </defs>
    <path
      d="M0 180 C40 140 100 100 180 85 C230 75 250 85 260 110 C210 100 140 120 0 180 Z"
      fill="url(#heroGreenGradRight)"
      opacity="0.9"
    />
    <path
      d="M0 150 C50 110 120 75 200 68 C240 64 255 72 260 85"
      fill="none"
      stroke="#73d13d"
      strokeWidth="3.5"
      opacity="0.85"
    />
  </svg>
);

/**
 * Faint Translucent House Watermark for Workers Hero Left Sky
 */
export const WorkersHeroHouseWatermark = ({ variant = 'subtle' }) => {
  const opacity = variant === 'subtle' ? 0.08 : 0.14;
  return (
    <Box
      sx={{
        position: 'absolute',
        top: { xs: '20px', md: '36px' },
        left: { xs: '15%', md: '21%' },
        width: { xs: '140px', md: '200px' },
        height: { xs: '120px', md: '175px' },
        pointerEvents: 'none',
        zIndex: 1,
        opacity,
      }}
    >
      <svg viewBox="0 0 200 175" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <path d="M134 55 V25 H154 V72" fill="#16a34a" />
        <path d="M16 92 L100 18 L184 92 H164 V162 H36 V92 Z" fill="#16a34a" />
        <rect x="82" y="74" width="16" height="16" rx="2" fill="#f2faf3" />
        <rect x="102" y="74" width="16" height="16" rx="2" fill="#f2faf3" />
        <rect x="82" y="94" width="16" height="16" rx="2" fill="#f2faf3" />
        <rect x="102" y="94" width="16" height="16" rx="2" fill="#f2faf3" />
      </svg>
    </Box>
  );
};

/**
 * Minimal Flying Birds SVG for Upper-Right Hero Sky
 */
export const WorkersHeroBirds = () => (
  <Box
    sx={{
      position: 'absolute',
      top: { xs: '20px', md: '48px' },
      right: { xs: '12%', md: '26%' },
      width: '90px',
      height: '45px',
      pointerEvents: 'none',
      zIndex: 2,
      opacity: 0.55,
      display: { xs: 'none', sm: 'block' },
    }}
  >
    <svg viewBox="0 0 110 55" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <g stroke="#15803d" strokeWidth="1.8" strokeLinecap="round">
        <path d="M10 34 Q16 28 22 34 Q28 28 34 34" />
        <path d="M36 22 Q41 17 46 22 Q51 17 56 22" />
        <path d="M58 14 Q64 9 70 14 Q76 9 82 14" />
        <path d="M84 26 Q89 22 94 26 Q99 22 104 26" />
        <path d="M48 40 Q52 36 56 40 Q60 36 64 40" />
      </g>
    </svg>
  </Box>
);

/**
 * Subtle Bottom-Right Minar-e-Pakistan & Skyline Silhouette
 */
export const WorkersHeroMinarSilhouette = () => (
  <Box
    sx={{
      position: 'absolute',
      right: { xs: '-10px', md: '14px' },
      bottom: { xs: '35px', md: '48px' },
      width: { xs: '110px', md: '165px' },
      height: { xs: '130px', md: '190px' },
      pointerEvents: 'none',
      zIndex: 1,
      opacity: 0.32,
    }}
  >
    <svg viewBox="0 0 180 200" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <g fill="#16a34a">
        <rect x="18" y="130" width="22" height="70" rx="2" opacity="0.35" />
        <rect x="46" y="110" width="28" height="90" rx="2" opacity="0.45" />
        <rect x="80" y="140" width="20" height="60" rx="2" opacity="0.3" />
        {/* Minar Tower */}
        <line x1="138" y1="16" x2="138" y2="36" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="138" cy="16" r="3" />
        <path d="M132 36 C132 28 144 28 144 36 Z" />
        <rect x="130" y="36" width="16" height="5" rx="1.5" />
        <rect x="128" y="45" width="20" height="6" rx="1.5" />
        <path d="M131 51 L127 132 L149 132 L145 51 Z" />
        <rect x="122" y="132" width="32" height="8" rx="2" />
        <path d="M123 140 L114 170 L162 170 L153 140 Z" />
        <path d="M100 188 C115 168 161 168 176 188 Z" opacity="0.85" />
      </g>
    </svg>
  </Box>
);

/**
 * Full-Width Multi-Layered Organic Green Bottom Waves for Workers Hero
 * Supports variant="workers" (deep forest + emerald + lime swooshes)
 */
export const WorkersHeroBottomWaves = ({ variant = 'workers' }) => (
  <Box
    sx={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: variant === 'compact' ? { xs: '65px', md: '85px' } : { xs: '75px', sm: '95px', md: '120px' },
      pointerEvents: 'none',
      zIndex: 4,
      overflow: 'hidden',
    }}
  >
    <svg
      viewBox="0 0 1440 160"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <defs>
        <linearGradient id="workersWaveDark" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0b4f21" />
          <stop offset="50%" stopColor="#15803d" />
          <stop offset="100%" stopColor="#0f5c28" />
        </linearGradient>
        <linearGradient id="workersWaveLime" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#65d446" />
          <stop offset="50%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#84e162" />
        </linearGradient>
      </defs>
      {/* Back Soft Mint-Lime Wave */}
      <path
        d="M0 72 C220 35 450 110 740 122 C1020 134 1260 65 1440 82 L1440 160 L0 160 Z"
        fill="#a7f3d0"
        opacity="0.55"
      />
      {/* Vibrant Lime Accent Ribbon */}
      <path
        d="M0 92 C210 58 430 124 750 132 C1060 140 1290 78 1440 94 L1440 160 L0 160 Z"
        fill="url(#workersWaveLime)"
        opacity="0.85"
      />
      {/* Main Deep Forest Green Foreground Wave */}
      <path
        d="M0 112 C230 78 480 138 820 142 C1120 145 1310 95 1440 108 L1440 160 L0 160 Z"
        fill="url(#workersWaveDark)"
      />
      {/* Left Crisp Swoop Highlight */}
      <path
        d="M0 128 C160 105 330 136 520 160 L0 160 Z"
        fill="#073b17"
        opacity="0.7"
      />
    </svg>
  </Box>
);


