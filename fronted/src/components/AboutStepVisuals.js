import React from 'react';
import { Box } from '@mui/material';

/**
 * Faint Left-Side House & Tree Architectural Silhouette for About Hero
 */
export const AboutHeroLeftHouseSilhouette = () => (
  <Box
    sx={{
      position: 'absolute',
      left: { xs: '-60px', md: '-20px' },
      bottom: { xs: '50px', md: '75px' },
      width: { xs: '200px', sm: '260px', md: '340px' },
      height: { xs: '220px', sm: '280px', md: '360px' },
      pointerEvents: 'none',
      zIndex: 1,
      opacity: 0.14,
    }}
  >
    <svg viewBox="0 0 340 360" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <g fill="#16a34a">
        {/* Main 2-story house */}
        <path d="M90 140 L200 60 L310 140 H290 V310 H110 V140 Z" />
        <rect x="245" y="75" width="22" height="45" rx="2" />
        {/* Windows */}
        <rect x="145" y="155" width="38" height="36" rx="4" fill="#f3faf4" />
        <rect x="215" y="155" width="38" height="36" rx="4" fill="#f3faf4" />
        <rect x="145" y="220" width="38" height="46" rx="4" fill="#f3faf4" />
        <rect x="215" y="220" width="38" height="65" rx="4" fill="#f3faf4" />
        {/* Left Tree */}
        <circle cx="58" cy="205" r="46" opacity="0.85" />
        <circle cx="32" cy="240" r="34" opacity="0.75" />
        <circle cx="88" cy="245" r="32" opacity="0.7" />
        <rect x="52" y="240" width="12" height="80" rx="3" />
      </g>
    </svg>
  </Box>
);

/**
 * Purely Coded SVG Step Illustrations driven by `variant`:
 * - 'find': Search results list + magnifying glass + smiling GharFix technician
 * - 'book': Calendar grid with green checkmark + overlapping clock
 * - 'relax': Happy homeowner relaxing on sofa + floating green checkmark badge
 */
export const AboutStepIllustration = ({ variant = 'find' }) => {
  if (variant === 'find') {
    return (
      <svg viewBox="0 0 280 145" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: '280px', height: 'auto', maxHeight: '142px', display: 'block' }}>
        {/* Mini Search Results Card */}
        <rect x="8" y="34" width="142" height="102" rx="12" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.5" />
        {/* Result Row 1 */}
        <circle cx="30" cy="64" r="13" fill="#DCFCE7" />
        <circle cx="30" cy="60" r="5" fill="#15803D" />
        <path d="M21 73 C21 68 39 68 39 73" fill="#15803D" />
        <rect x="50" y="55" width="54" height="5" rx="2.5" fill="#CBD5E1" />
        <text x="50" y="72" fill="#F59E0B" fontSize="11" fontWeight="900">★★★★★</text>

        {/* Result Row 2 */}
        <circle cx="30" cy="106" r="13" fill="#DCFCE7" />
        <circle cx="30" cy="102" r="5" fill="#15803D" />
        <path d="M21 115 C21 110 39 110 39 115" fill="#15803D" />
        <rect x="50" y="97" width="46" height="5" rx="2.5" fill="#CBD5E1" />
        <text x="50" y="114" fill="#F59E0B" fontSize="11" fontWeight="900">★★★★★</text>

        {/* Floating Green Magnifying Glass Badge */}
        <circle cx="136" cy="52" r="19" fill="#087C3D" stroke="#FFFFFF" strokeWidth="3" />
        <circle cx="134" cy="50" r="6.5" stroke="#FFFFFF" strokeWidth="2.4" />
        <line x1="139" y1="55" x2="145" y2="61" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />

        {/* Smiling GharFix Technician Vector Portrait */}
        {/* Torso / Green Polo */}
        <path d="M168 140 C168 106 184 96 212 96 C240 96 256 106 256 140 Z" fill="#087C3D" />
        <path d="M198 96 L212 114 L226 96" fill="#075B32" />
        {/* Folded Arms */}
        <rect x="174" y="116" width="76" height="22" rx="11" fill="#075B32" />
        <rect x="180" y="119" width="64" height="16" rx="8" fill="#15803D" />
        {/* Neck & Face */}
        <rect x="203" y="80" width="18" height="20" rx="6" fill="#E8B896" />
        <ellipse cx="212" cy="64" rx="22" ry="25" fill="#F2C6A5" />
        {/* Beard & Smile */}
        <path d="M191 68 C191 84 202 90 212 90 C222 90 233 84 233 68 C229 74 221 77 212 77 C203 77 195 74 191 68 Z" fill="#1E293B" />
        <path d="M205 74 Q212 79 219 74" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        {/* Eyes & Brows */}
        <circle cx="203" cy="60" r="2.3" fill="#1E293B" />
        <circle cx="221" cy="60" r="2.3" fill="#1E293B" />
        <path d="M198 54 Q203 52 208 54" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        <path d="M216 54 Q221 52 226 54" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        {/* Green Cap */}
        <path d="M188 52 C188 34 236 34 236 52 Z" fill="#087C3D" />
        <path d="M186 52 Q212 46 244 53 Q226 58 186 52 Z" fill="#16A34A" />
      </svg>
    );
  }

  if (variant === 'book') {
    return (
      <svg viewBox="0 0 280 145" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: '280px', height: 'auto', maxHeight: '142px', display: 'block' }}>
        {/* Calendar Card */}
        <rect x="44" y="20" width="144" height="114" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        {/* Calendar Header */}
        <path d="M44 34 C44 26.268 50.268 20 58 20 H174 C181.732 20 188 26.268 188 34 V48 H44 V34 Z" fill="#087C3D" />
        {/* Calendar Rings */}
        <rect x="70" y="10" width="8" height="18" rx="4" fill="#15803D" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="112" y="10" width="8" height="18" rx="4" fill="#15803D" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="154" y="10" width="8" height="18" rx="4" fill="#15803D" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* Date Grid (4 cols x 3 rows) */}
        {[0, 1, 2].map((row) =>
          [0, 1, 2, 3].map((col) => {
            const x = 60 + col * 30;
            const y = 60 + row * 22;
            const isSelected = row === 1 && col === 2;
            return (
              <g key={`${row}-${col}`}>
                <rect
                  x={x}
                  y={y}
                  width="22"
                  height="16"
                  rx="4"
                  fill={isSelected ? '#087C3D' : '#E2E8F0'}
                />
                {isSelected && (
                  <path
                    d={`M${x + 6} ${y + 8} L${x + 10} ${y + 12} L${x + 16} ${y + 5}`}
                    stroke="#FFFFFF"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
              </g>
            );
          })
        )}

        {/* Overlapping Clock */}
        <circle cx="196" cy="96" r="38" fill="#FFFFFF" stroke="#087C3D" strokeWidth="4" />
        <circle cx="196" cy="96" r="30" fill="#F0FDF4" />
        <line x1="196" y1="96" x2="196" y2="76" stroke="#075B32" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="196" y1="96" x2="212" y2="104" stroke="#16A34A" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="196" cy="96" r="4" fill="#075B32" />

        {/* Subtle Sparkle Accents */}
        <g stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" opacity="0.7">
          <line x1="238" y1="62" x2="246" y2="54" />
          <line x1="244" y1="76" x2="254" y2="74" />
          <line x1="226" y1="52" x2="230" y2="43" />
        </g>
      </svg>
    );
  }

  // variant === 'relax'
  return (
    <svg viewBox="0 0 280 145" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: '280px', height: 'auto', maxHeight: '142px', display: 'block' }}>
      {/* Soft Sofa Back & Cushions */}
      <rect x="26" y="72" width="184" height="66" rx="18" fill="#E7E5E4" />
      <rect x="18" y="92" width="28" height="46" rx="12" fill="#D6D3D1" />
      <rect x="190" y="92" width="28" height="46" rx="12" fill="#D6D3D1" />
      <rect x="44" y="106" width="148" height="32" rx="10" fill="#F5F5F4" />

      {/* Happy Homeowner Relaxing (Hands behind head) */}
      {/* Arms raised behind head */}
      <path d="M74 68 C64 46 84 32 104 42" stroke="#E8B896" strokeWidth="13" strokeLinecap="round" />
      <path d="M162 68 C172 46 152 32 132 42" stroke="#E8B896" strokeWidth="13" strokeLinecap="round" />
      {/* Green T-Shirt Torso */}
      <path d="M76 118 C78 82 96 74 118 74 C140 74 158 82 160 118 Z" fill="#087C3D" />
      {/* Head & Hair */}
      <rect x="110" y="62" width="16" height="16" rx="6" fill="#E8B896" />
      <ellipse cx="118" cy="48" rx="20" ry="22" fill="#F2C6A5" />
      <path d="M98 44 C98 24 138 24 138 44 C132 34 104 34 98 44 Z" fill="#1E293B" />
      {/* Beard & Big Happy Smile */}
      <path d="M99 52 C99 66 108 71 118 71 C128 71 137 66 137 52 C133 57 126 60 118 60 C110 60 103 57 99 52 Z" fill="#1E293B" />
      <path d="M111 56 Q118 62 125 56" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      {/* Happy Squinting Eyes */}
      <path d="M107 45 Q110 42 113 45" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M123 45 Q126 42 129 45" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />

      {/* Floating Green Checkmark Badge */}
      <circle cx="236" cy="76" r="24" fill="#16A34A" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M225 76 L233 84 L248 68" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
