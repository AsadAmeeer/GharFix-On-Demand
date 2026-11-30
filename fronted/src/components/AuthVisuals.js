import React from 'react';
import { Box } from '@mui/material';
import { useThemeMode } from '../context/ThemeContext';

/**
 * Minar-e-Pakistan Landmark Silhouette with Flying Birds
 * Matches the right background in media_1795896056146_f71113ae.jpg
 */
export const MinarEPakistanWatermark = ({ sx = {} }) => (
  <Box
    sx={{
      position: 'absolute',
      right: { xs: '-20px', md: '-24px', lg: '-16px' },
      bottom: { xs: '55px', md: '75px' },
      width: { xs: '120px', sm: '150px', md: '190px' },
      height: { xs: '200px', sm: '250px', md: '315px' },
      pointerEvents: 'none',
      zIndex: 0,
      opacity: { xs: 0.28, md: 0.5 },
      overflow: 'visible',
      ...sx,
    }}
  >
    <svg
      viewBox="0 0 300 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%' }}
    >
      {/* Flying Birds in Sky */}
      <g stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" opacity="0.75" fill="none">
        <path d="M40 70 Q 48 64 56 70 Q 64 64 72 70" />
        <path d="M75 50 Q 81 45 87 50 Q 93 45 99 50" transform="scale(0.85) translate(10, 10)" />
        <path d="M25 105 Q 31 100 37 105 Q 43 100 49 105" transform="scale(0.7) translate(20, 20)" />
        <path d="M90 90 Q 96 85 102 90 Q 108 85 114 90" transform="scale(0.8) translate(30, 20)" />
        <path d="M120 40 Q 128 34 136 40 Q 144 34 152 40" transform="scale(0.75)" />
      </g>

      {/* Minar-e-Pakistan Tower Silhouette in Emerald Sage */}
      <g fill="#16a34a" opacity="0.32">
        {/* Crescent and Star Finial at Apex */}
        <line x1="215" y1="35" x2="215" y2="75" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
        <circle cx="215" cy="35" r="4.5" fill="#16a34a" />
        <path d="M211 42 A 8 8 0 1 0 220 54 A 6 6 0 1 1 211 42 Z" fill="#16a34a" />

        {/* Top Dome & Cupola */}
        <path d="M205 75 C 205 60, 225 60, 225 75 Z" />
        <rect x="202" y="75" width="26" height="6" rx="2" />

        {/* Upper Balcony Tier 3 */}
        <rect x="200" y="85" width="30" height="8" rx="2" />
        <rect x="204" y="93" width="22" height="25" />

        {/* Balcony Tier 2 */}
        <rect x="196" y="118" width="38" height="10" rx="3" />
        <line x1="196" y1="120" x2="234" y2="120" stroke="#0e4b20" strokeWidth="2" opacity="0.4" />

        {/* Main Shaft (Fluted Tower Column tapering upwards) */}
        <path d="M200 128 L194 300 L236 300 L230 128 Z" />

        {/* Fluting vertical accent lines */}
        <line x1="207" y1="130" x2="204" y2="298" stroke="#ffffff" strokeWidth="1.5" opacity="0.25" />
        <line x1="215" y1="130" x2="215" y2="298" stroke="#ffffff" strokeWidth="1.8" opacity="0.25" />
        <line x1="223" y1="130" x2="226" y2="298" stroke="#ffffff" strokeWidth="1.5" opacity="0.25" />

        {/* Lower Main Viewing Balcony */}
        <rect x="188" y="300" width="54" height="14" rx="4" />
        <rect x="184" y="314" width="62" height="10" rx="3" />

        {/* Base Transition Pillars */}
        <path d="M190 324 L175 390 L255 390 L240 324 Z" />

        {/* Star-Shaped Flower Petal Base (8-Point Crescent Memorial Podium) */}
        <path d="M150 430 C 170 380, 260 380, 280 430 Z" />
        <path d="M130 455 C 160 410, 270 410, 300 455 Z" opacity="0.7" />
        <rect x="120" y="455" width="190" height="20" rx="5" />
        <rect x="100" y="475" width="220" height="25" rx="6" />

        {/* Surrounding Park Foliage / Tree Silhouettes */}
        <circle cx="95" cy="485" r="24" opacity="0.6" />
        <circle cx="120" cy="490" r="28" opacity="0.7" />
        <circle cx="65" cy="495" r="20" opacity="0.5" />
        <circle cx="280" cy="488" r="30" opacity="0.6" />
        <circle cx="310" cy="495" r="25" opacity="0.5" />
      </g>
    </svg>
  </Box>
);

/**
 * Multi-Layered Organic Green Bottom Waves
 * Matches the bottom wave framing in media_1795896056146_f71113ae.jpg
 */
export const AuthBottomWaves = () => (
  <Box
    sx={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: { xs: '70px', sm: '90px', md: '110px' },
      pointerEvents: 'none',
      zIndex: 2,
      overflow: 'hidden',
    }}
  >
    <svg
      viewBox="0 0 1440 220"
      fill="none"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%' }}
    >
      {/* Light Mint Accent Wave (Back Layer) */}
      <path
        d="M0 160 C 280 120, 520 220, 840 150 C 1120 90, 1340 180, 1440 160 L 1440 220 L 0 220 Z"
        fill="#8BD64A"
        opacity="0.45"
      />
      {/* Emerald Wave (Middle Layer) */}
      <path
        d="M0 180 C 320 130, 680 190, 960 140 C 1220 90, 1380 150, 1440 170 L 1440 220 L 0 220 Z"
        fill="#087C3D"
        opacity="0.75"
      />
      {/* Deep Rich Forest Green Wave (Front Layer) */}
      <path
        d="M0 195 C 240 160, 560 210, 880 165 C 1180 120, 1360 175, 1440 185 L 1440 220 L 0 220 Z"
        fill="#075B32"
      />
      {/* Sweeping Left Swoosh Accent */}
      <path
        d="M-20 170 C 180 140, 360 215, 520 220 L -20 220 Z"
        fill="#054625"
        opacity="0.85"
      />
    </svg>
  </Box>
);

/**
 * Green House Roof Logo Icon
 * Matches the roof icon above "Welcome Back!" in media_1795896056146_f71113ae.jpg
 */
export const GharFixHouseRoofIcon = ({ size = 52, color = '#16a34a' }) => (
  <svg
    width={size}
    height={(size * 44) / 52}
    viewBox="0 0 52 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Chimney on Left (matches reference screenshot) */}
    <path
      d="M14 19 V9 H19 V15"
      stroke={color}
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Gabled Roof */}
    <path
      d="M7 26 L26 7 L45 26"
      stroke={color}
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Subtle Side Eave Pillars */}
    <line x1="13" y1="26" x2="13" y2="34" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
    <line x1="39" y1="26" x2="39" y2="34" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
    {/* Warm Glowing 4-Pane Attic Window */}
    <rect x="22" y="16" width="8" height="8" rx="1.5" fill="#fef08a" stroke="#16a34a" strokeWidth="1.8" />
    <line x1="26" y1="16" x2="26" y2="24" stroke="#16a34a" strokeWidth="1.2" />
    <line x1="22" y1="20" x2="30" y2="20" stroke="#16a34a" strokeWidth="1.2" />
  </svg>
);

/**
 * Soft Subtle Sky Clouds SVG for Mint Backdrop
 */
export const AuthSkyClouds = () => {
  const { isDark } = useThemeMode();
  const cloudFill = isDark ? 'rgba(34, 197, 94, 0.14)' : '#FFFFFF';
  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '220px',
        pointerEvents: 'none',
        zIndex: 1,
        opacity: isDark ? 0.35 : 0.65,
        overflow: 'hidden',
      }}
    >
      <svg
        viewBox="0 0 1440 220"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: '100%' }}
      >
        <path
          d="M-40 150 Q 60 95, 160 130 Q 250 85, 360 135 Q 440 115, 510 155 L -40 155 Z"
          fill={cloudFill}
          opacity="0.55"
        />
        <path
          d="M880 120 Q 980 65, 1110 105 Q 1220 55, 1340 100 Q 1410 85, 1480 125 L 880 125 Z"
          fill={cloudFill}
          opacity="0.45"
        />
      </svg>
    </Box>
  );
};

/**
 * Authentic Multi-Color Google "G" Icon
 */
export const GoogleBrandIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      fill="#EA4335"
    />
  </svg>
);

/**
 * Authentic Facebook "f" Icon
 */
export const FacebookBrandIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#1877F2" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

/**
 * Curved Green Brush Underline
 * Renders the authentic organic green stroke under "Back!"
 */
export const GreenBrushUnderline = ({ width = '100%', color = '#087C3D' }) => (
  <svg
    width={width}
    height="10"
    viewBox="0 0 120 10"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: 'block' }}
  >
    <path
      d="M2 6.5 C 25 1.5, 75 1.5, 118 7"
      stroke={color}
      strokeWidth="3.5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * 24/7 Support Headset Icon with "24/7" typography
 */
export const Support247Icon = ({ size = 28, color = '#087C3D' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    {/* Headset Arc */}
    <path
      d="M5 14 A 9 9 0 0 1 23 14 V 20 A 2 2 0 0 1 21 22 H 19"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Left Earpiece */}
    <rect x="3.5" y="13" width="3.5" height="7" rx="1.75" fill={color} />
    {/* Right Earpiece */}
    <rect x="21" y="13" width="3.5" height="7" rx="1.75" fill={color} />
    {/* Microphone Boom */}
    <path d="M7 19 L 10 23 H 13" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    {/* "24/7" Text */}
    <text
      x="14"
      y="15"
      textAnchor="middle"
      fill={color}
      fontSize="7"
      fontWeight="900"
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      24/7
    </text>
  </svg>
);
