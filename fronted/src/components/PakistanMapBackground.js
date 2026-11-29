import React from 'react';
import { Box } from '@mui/material';

/**
 * PakistanMapBackground
 * Accurate SVG Vector Map of Pakistan with Provinces, 
 * City Beacons (Lahore, Karachi, Islamabad, Quetta, Peshawar, Multan, etc.),
 * and Animated Service Network Arcs.
 * Designed to serve as an authentic national watermark in the hero section.
 */
const PakistanMapBackground = ({ opacity = 0.14 }) => {
  const cities = [
    { name: 'Islamabad', urdu: 'اسلام آباد', x: 547.7, y: 242.8, hub: true },
    { name: 'Rawalpindi', urdu: 'راولپنڈی', x: 546.5, y: 247.8, hub: false },
    { name: 'Lahore', urdu: 'لاہور', x: 598.2, y: 339.7, hub: true },
    { name: 'Karachi', urdu: 'کراچی', x: 312.6, y: 638.6, hub: true },
    { name: 'Peshawar', urdu: 'پشاور', x: 488.2, y: 228.0, hub: true },
    { name: 'Multan', urdu: 'ملتان', x: 488.2, y: 400.8, hub: true },
    { name: 'Faisalabad', urdu: 'فیصل آباد', x: 550.8, y: 342.9, hub: true },
    { name: 'Quetta', urdu: 'کوئٹہ', x: 311.4, y: 399.9, hub: true },
    { name: 'Gujranwala', urdu: 'گوجرانوالہ', x: 592.0, y: 309.7, hub: false },
    { name: 'Sialkot', urdu: 'سیالکوٹ', x: 604.8, y: 296.2, hub: false },
    { name: 'Hyderabad', urdu: 'حیدرآباد', x: 365.4, y: 614.8, hub: false },
  ];

  return (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 1,
        opacity: opacity,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        viewBox="0 0 800 780"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: '100%',
          maxWidth: '880px',
          height: '100%',
          maxHeight: '620px',
          objectFit: 'contain',
        }}
      >
        <defs>
          {/* Gradients for Pakistan map fill and borders */}
          <linearGradient id="pakistanMapFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#15803d" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#22c55e" stopOpacity="0.30" />
            <stop offset="100%" stopColor="#166534" stopOpacity="0.50" />
          </linearGradient>

          <linearGradient id="provinceStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#15803d" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#16a34a" stopOpacity="0.3" />
          </linearGradient>

          <filter id="pakistanGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* --- MAIN PAKISTAN GEOGRAPHIC OUTLINE --- */}
        <path
          d="M 106.6 627.8 L 98.9 578.4 L 87.2 529.1 L 75.5 475.2 L 75.5 414.7 L 110.5 419.2 L 149.4 432.6 L 188.2 428.1 L 227.1 432.6 L 273.7 421.4 L 289.3 367.6 L 324.2 354.1 L 359.2 340.6 L 401.9 322.7 L 401.9 291.3 L 429.1 268.9 L 425.3 233.0 L 444.7 228.5 L 471.9 224.0 L 487.4 192.6 L 475.8 161.2 L 491.3 129.8 L 526.3 100.6 L 572.9 96.1 L 607.9 90.3 L 650.6 105.1 L 685.6 138.7 L 724.5 158.9 L 697.3 192.6 L 646.7 206.0 L 611.8 203.8 L 580.7 210.5 L 588.5 241.9 L 604.0 284.6 L 611.8 298.0 L 609.8 336.2 L 604.0 358.6 L 580.7 394.5 L 553.5 414.7 L 522.4 450.6 L 475.8 495.4 L 440.8 502.2 L 413.6 515.6 L 436.9 551.5 L 456.3 600.9 L 469.9 650.2 L 471.9 663.7 L 436.9 668.2 L 405.8 672.7 L 370.9 689.7 L 343.7 679.4 L 328.1 663.7 L 312.6 639.0 L 293.1 621.1 L 250.4 621.1 L 219.3 623.3 L 172.7 622.4 L 129.9 626.9 Z"
          fill="url(#pakistanMapFill)"
          stroke="#15803d"
          strokeWidth="3.2"
          strokeLinejoin="round"
          strokeLinecap="round"
          filter="url(#pakistanGlow)"
        />

        {/* --- PROVINCIAL INTERNAL BOUNDARIES --- */}
        {/* Balochistan - Sindh boundary */}
        <path
          d="M 312.6 639.0 C 310 580 325 530 345 495"
          stroke="url(#provinceStroke)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Balochistan - Punjab / KPK boundary */}
        <path
          d="M 345 495 C 380 465 405 435 425 385 C 435 355 415 330 401.9 322.7"
          stroke="url(#provinceStroke)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Punjab - Sindh boundary (near Rahim Yar Khan) */}
        <path
          d="M 345 495 C 385 495 435 498 475.8 495.4"
          stroke="url(#provinceStroke)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Punjab - KPK / Islamabad boundary */}
        <path
          d="M 401.9 322.7 C 445 295 495 270 547.7 242.8 C 565 235 580 238 588.5 241.9"
          stroke="url(#provinceStroke)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* Northern Areas / Gilgit-Baltistan & Kashmir line */}
        <path
          d="M 487.4 192.6 C 520 185 555 190 580.7 210.5"
          stroke="url(#provinceStroke)"
          strokeWidth="2"
          strokeDasharray="4 4"
        />

        {/* --- NETWORK CONNECTION ARCS (Live Service Hub Network) --- */}
        {/* Karachi to Multan */}
        <path
          d="M 312.6 638.6 Q 380 510 488.2 400.8"
          stroke="#16a34a"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          opacity="0.8"
        />
        {/* Multan to Lahore */}
        <path
          d="M 488.2 400.8 Q 540 375 598.2 339.7"
          stroke="#16a34a"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          opacity="0.8"
        />
        {/* Lahore to Islamabad */}
        <path
          d="M 598.2 339.7 Q 580 290 547.7 242.8"
          stroke="#16a34a"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          opacity="0.8"
        />
        {/* Islamabad to Peshawar */}
        <path
          d="M 547.7 242.8 Q 518 230 488.2 228.0"
          stroke="#16a34a"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          opacity="0.8"
        />
        {/* Quetta to Multan */}
        <path
          d="M 311.4 399.9 Q 400 412 488.2 400.8"
          stroke="#16a34a"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          opacity="0.8"
        />
        {/* Karachi to Hyderabad */}
        <path
          d="M 312.6 638.6 L 365.4 614.8"
          stroke="#16a34a"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          opacity="0.8"
        />
        {/* Lahore to Faisalabad */}
        <path
          d="M 598.2 339.7 L 550.8 342.9"
          stroke="#16a34a"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          opacity="0.8"
        />
        {/* Lahore to Gujranwala to Sialkot */}
        <path
          d="M 598.2 339.7 L 592.0 309.7 L 604.8 296.2"
          stroke="#16a34a"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          opacity="0.8"
        />

        {/* --- CITY NODES & PULSING BEACONS --- */}
        {cities.map((city, idx) => (
          <g key={idx} transform={`translate(${city.x}, ${city.y})`}>
            {/* Pulsing beacon radar ring */}
            <circle cx="0" cy="0" r={city.hub ? 12 : 8} fill="#22c55e" opacity="0.3">
              <animate
                attributeName="r"
                values={city.hub ? "6;18;6" : "4;12;4"}
                dur={city.hub ? "3s" : "4s"}
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                values="0.4;0.05;0.4"
                dur={city.hub ? "3s" : "4s"}
                repeatCount="indefinite"
              />
            </circle>

            {/* Outer solid halo */}
            <circle
              cx="0"
              cy="0"
              r={city.hub ? 5 : 3.5}
              fill="#15803d"
              stroke="#ffffff"
              strokeWidth="1.5"
            />

            {/* Inner green core */}
            <circle
              cx="0"
              cy="0"
              r={city.hub ? 2.5 : 1.8}
              fill="#22c55e"
            />

            {/* City Label (English + Urdu) */}
            <text
              x={city.x > 500 ? -8 : 8}
              y={city.hub ? -8 : 12}
              textAnchor={city.x > 500 ? "end" : "start"}
              fill="#064e3b"
              fontSize={city.hub ? "11px" : "9.5px"}
              fontWeight="800"
              fontFamily="sans-serif"
              letterSpacing="0.2px"
            >
              {city.name} ({city.urdu})
            </text>
          </g>
        ))}

        {/* Central National Watermark Branding */}
        <text
          x="280"
          y="560"
          fill="#14532d"
          fontSize="13px"
          fontWeight="900"
          letterSpacing="2.5px"
          opacity="0.6"
        >
          PAKISTAN SERVICE NETWORK
        </text>
        <text
          x="280"
          y="578"
          fill="#166534"
          fontSize="10px"
          fontWeight="700"
          letterSpacing="1px"
          opacity="0.5"
        >
          150+ VERIFIED HUBS ACROSS 11 CITIES
        </text>
      </svg>
    </Box>
  );
};

export default PakistanMapBackground;
