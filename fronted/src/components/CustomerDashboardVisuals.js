import React from 'react';
import { Box, Typography } from '@mui/material';
import { useThemeMode } from '../context/ThemeContext';

/**
 * Variant configurations for the Customer Dashboard.
 * All visual tokens, sidebar items, stat cards, activity series, and quick actions
 * are driven by these variant maps.
 */
export const DASHBOARD_THEME_VARIANTS = {
  mint: {
    shellBg: 'linear-gradient(135deg, #F3FBF4 0%, #EAF7ED 55%, #F4FBF5 100%)',
    sidebarBg: '#FFFFFF',
    cardBg: '#FFFFFF',
    cardBorder: '1px solid rgba(11, 138, 67, 0.12)',
    cardShadow: '0 10px 28px rgba(15, 45, 28, 0.05)',
    bannerBg: 'linear-gradient(120deg, #EBF9EE 0%, #D7F3DE 58%, #C6EED1 100%)',
    safetyCardBg: 'linear-gradient(160deg, #E8F8EC 0%, #D3F1DB 100%)',
    primary: '#087C3D',
    primaryHover: '#075B32',
    primaryGradient: 'linear-gradient(135deg, #087C3D 0%, #0B8A43 100%)',
    accentMint: '#E7F7EA',
    surfaceMuted: '#F8FCF9',
    textPrimary: '#17243A',
    textSecondary: '#4E5D52',
    headerBg: 'rgba(255, 255, 255, 0.85)',
  },
  mintDark: {
    shellBg: 'linear-gradient(135deg, #08110C 0%, #0D1B13 55%, #09140E 100%)',
    sidebarBg: '#0E1B13',
    cardBg: '#112017',
    cardBorder: '1px solid rgba(74, 222, 128, 0.16)',
    cardShadow: '0 12px 30px rgba(0, 0, 0, 0.36)',
    bannerBg: 'linear-gradient(120deg, #10261A 0%, #153523 58%, #1A422B 100%)',
    safetyCardBg: 'linear-gradient(160deg, #11261A 0%, #173524 100%)',
    primary: '#22C55E',
    primaryHover: '#16A34A',
    primaryGradient: 'linear-gradient(135deg, #0B8A43 0%, #16A34A 100%)',
    accentMint: 'rgba(34, 197, 94, 0.16)',
    surfaceMuted: '#15281D',
    textPrimary: '#ECFDF3',
    textSecondary: '#9FC0AA',
    headerBg: 'rgba(14, 27, 19, 0.88)',
  },
};

export const ACTIVITY_RANGE_VARIANTS = {
  '30d': {
    label: 'Last 30 Days',
    peakCount: 12,
    peakIndex: 6,
    points: [2, 3.2, 5.8, 4.1, 6.2, 7.6, 10.2, 7.5, 6.9, 9.6, 7.2],
  },
  '7d': {
    label: 'Last 7 Days',
    peakCount: 5,
    peakIndex: 4,
    points: [1.5, 2.8, 2.2, 3.9, 5.0, 4.1, 3.6, 4.4, 3.8, 4.6, 4.2],
  },
  '90d': {
    label: 'Last 90 Days',
    peakCount: 15,
    peakIndex: 7,
    points: [3.0, 4.8, 6.5, 5.9, 8.2, 9.4, 11.1, 14.2, 11.8, 12.9, 10.6],
  },
};

export const SERVICE_MEDIA_MAP = {
  plumber: '/images/services/plumber.jpg',
  electrician: '/images/services/electrician.jpg',
  carpenter: '/images/services/carpenter.jpg',
  painter: '/images/services/painter.jpg',
  mason: '/images/services/mason.jpg',
  cleaner: '/images/services/cleaner.jpg',
};

/**
 * Coded SVG illustration for the sidebar bottom "Your Safety Our Priority" card.
 */
export const DashboardSafetyCardVisual = ({ variant = 'default' }) => {
  const shieldMain = variant === 'emerald' ? '#075B32' : '#0B8A43';
  const shieldAccent = variant === 'emerald' ? '#087C3D' : '#19A854';

  return (
    <Box
      sx={{
        width: 88,
        height: 68,
        mx: 'auto',
        mb: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        width="88"
        height="68"
        viewBox="0 0 88 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft ground ellipse */}
        <ellipse cx="44" cy="60" rx="34" ry="5" fill="#B9E7C4" opacity="0.65" />

        {/* Mini House */}
        <path
          d="M15 33L37 16L59 33V56H15V33Z"
          fill="#FFFFFF"
          stroke="#CBEAD2"
          strokeWidth="1.5"
        />
        <path
          d="M11 34L37 13L63 34"
          stroke={shieldMain}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* House Window */}
        <rect x="24" y="34" width="12" height="10" rx="2" fill="#DDF4E3" />
        <line x1="30" y1="34" x2="30" y2="44" stroke="#9BD8AB" strokeWidth="1.2" />
        <line x1="24" y1="39" x2="36" y2="39" stroke="#9BD8AB" strokeWidth="1.2" />
        {/* House Door */}
        <rect x="41" y="40" width="9" height="16" rx="1.5" fill="#BBE6C6" />

        {/* Small bush left */}
        <circle cx="13" cy="52" r="5.5" fill="#70C77B" opacity="0.85" />
        <circle cx="18" cy="54" r="4.5" fill="#4BAE61" opacity="0.9" />

        {/* Safety Shield Badge on Right */}
        <path
          d="M61 24L75 29.5V40.5C75 49.2 68.9 56.2 61 59C53.1 56.2 47 49.2 47 40.5V29.5L61 24Z"
          fill={shieldMain}
          stroke="#FFFFFF"
          strokeWidth="2.5"
        />
        <path
          d="M61 27L72 31.3V40.3C72 47.2 67.2 52.9 61 55.3V27Z"
          fill={shieldAccent}
          opacity="0.45"
        />
        <path
          d="M55.5 41.2L59.3 45L66.8 37"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Box>
  );
};

/**
 * Pure coded SVG smooth spline chart for "Your Activity" / "Job Activity".
 */
export const DashboardActivityChart = ({
  rangeVariant = '30d',
  unitLabel = 'Bookings',
}) => {
  const { isDark } = useThemeMode();
  const config = ACTIVITY_RANGE_VARIANTS[rangeVariant] || ACTIVITY_RANGE_VARIANTS['30d'];
  const values = config.points;
  const peakLabel = `${config.peakCount} ${unitLabel}`;
  const maxVal = 15;
  const width = 460;
  const height = 148;
  const padLeft = 28;
  const padRight = 14;
  const padTop = 26;
  const padBottom = 18;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const coords = values.map((v, idx) => {
    const x = padLeft + (idx / (values.length - 1)) * plotW;
    const y = padTop + plotH - (Math.min(v, maxVal) / maxVal) * plotH;
    return { x, y, v };
  });

  // Build smooth cubic bezier path
  const linePath = coords.reduce((acc, pt, idx) => {
    if (idx === 0) return `M ${pt.x} ${pt.y}`;
    const prev = coords[idx - 1];
    const cx = (prev.x + pt.x) / 2;
    return `${acc} C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
  }, '');

  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${
    padTop + plotH
  } L ${coords[0].x} ${padTop + plotH} Z`;

  const peakPt = coords[config.peakIndex] || coords[Math.floor(coords.length / 2)];
  const yTicks = [0, 5, 10, 15];

  return (
    <Box sx={{ position: 'relative', width: '100%', pt: 0.5 }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height="150"
        style={{ display: 'block', overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="gharfixActivityArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B8A43" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#0B8A43" stopOpacity="0.01" />
          </linearGradient>
        </defs>

        {/* Horizontal grid lines + Y-axis labels */}
        {yTicks.map((tick) => {
          const y = padTop + plotH - (tick / maxVal) * plotH;
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke={isDark ? '#1E3727' : '#E5EFE7'}
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 3.5}
                textAnchor="end"
                fontSize="10"
                fontWeight="600"
                fill={isDark ? '#9FC0AA' : '#7D8C82'}
              >
                {tick}
              </text>
            </g>
          );
        })}

        {/* Area Fill */}
        <path d={areaPath} fill="url(#gharfixActivityArea)" />

        {/* Smooth Line */}
        <path
          d={linePath}
          fill="none"
          stroke="#0B8A43"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* Data Nodes */}
        {coords.map((pt, idx) => {
          const isPeak = idx === config.peakIndex;
          return (
            <circle
              key={idx}
              cx={pt.x}
              cy={pt.y}
              r={isPeak ? 5 : 3.4}
              fill={isPeak ? '#22C55E' : isDark ? '#112017' : '#FFFFFF'}
              stroke={isDark ? '#4ADE80' : '#0B8A43'}
              strokeWidth={isPeak ? 2.5 : 2}
            />
          );
        })}

        {/* Peak Tooltip Pill */}
        <g transform={`translate(${peakPt.x}, ${peakPt.y - 26})`}>
          <rect
            x="-44"
            y="-11"
            width="88"
            height="22"
            rx="11"
            fill={isDark ? '#22C55E' : '#17243A'}
          />
          <polygon points="-4,11 4,11 0,15" fill={isDark ? '#22C55E' : '#17243A'} />
          <text
            x="0"
            y="3.5"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill={isDark ? '#072210' : '#FFFFFF'}
          >
            {peakLabel}
          </text>
        </g>
      </svg>
    </Box>
  );
};

/**
 * Generates structured customer dashboard objects from live user & bookings data
 * with realistic defaults when a customer has no bookings yet.
 */
export const buildCustomerDashboardObjects = (user, bookings = []) => {
  const safeBookings = Array.isArray(bookings) ? bookings : [];
  const totalCount = safeBookings.length;
  const completedCount = safeBookings.filter(
    (b) => b.status === 'completed'
  ).length;
  const inProgressCount = safeBookings.filter((b) =>
    ['pending', 'accepted', 'in-progress', 'confirmed'].includes(
      (b.status || '').toLowerCase()
    )
  ).length;

  const upcomingRaw = safeBookings.find((b) =>
    ['pending', 'accepted', 'in-progress', 'confirmed'].includes(
      (b.status || '').toLowerCase()
    )
  );

  const firstName = (user?.name || 'Asad Ameer').trim().split(' ')[0];

  const upcomingBooking = upcomingRaw
    ? {
        id: upcomingRaw._id,
        title: `${
          upcomingRaw.worker?.profession
            ? upcomingRaw.worker.profession.charAt(0).toUpperCase() +
              upcomingRaw.worker.profession.slice(1)
            : 'Home'
        } Service`,
        status:
          upcomingRaw.status === 'accepted'
            ? 'Confirmed'
            : (upcomingRaw.status || 'Confirmed').replace(/^\w/, (c) =>
                c.toUpperCase()
              ),
        dateLabel: upcomingRaw.serviceDate
          ? new Date(upcomingRaw.serviceDate).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })
          : 'Dec 5, 2026',
        timeLabel: upcomingRaw.serviceTime || '10:00 AM',
        locationLabel:
          upcomingRaw.address?.city ||
          upcomingRaw.address?.street ||
          'DHA Phase 2, Lahore',
        workerName: upcomingRaw.worker?.name || 'Ali Raza',
        workerRole: 'Professional',
        image:
          SERVICE_MEDIA_MAP[
            (upcomingRaw.worker?.profession || 'plumber').toLowerCase()
          ] || '/images/services/plumber.jpg',
      }
    : {
        id: 'sample-1',
        title: 'Plumber Service',
        status: 'Confirmed',
        dateLabel: 'Dec 5, 2026',
        timeLabel: '10:00 AM',
        locationLabel: 'DHA Phase 2, Lahore',
        workerName: 'Ali Raza',
        workerRole: 'Professional',
        image: '/images/services/plumber.jpg',
      };

  const statCards = [
    {
      variant: 'bookings',
      label: 'Total Bookings',
      value: totalCount > 0 ? totalCount : 3,
      iconBg: '#E7F7EA',
      iconColor: '#0B8A43',
      targetTab: 'bookings',
    },
    {
      variant: 'completed',
      label: 'Completed',
      value: totalCount > 0 ? completedCount : 1,
      iconBg: '#0B8A43',
      iconColor: '#FFFFFF',
      targetTab: 'bookings',
    },
    {
      variant: 'progress',
      label: 'In Progress',
      value: totalCount > 0 ? inProgressCount : 1,
      iconBg: '#E7F7EA',
      iconColor: '#0B8A43',
      targetTab: 'bookings',
    },
    {
      variant: 'rating',
      label: 'Your Rating',
      value: '4.8',
      iconBg: '#FEF7DF',
      iconColor: '#F5B400',
      targetTab: 'reviews',
    },
  ];

  const notifications = [
    {
      id: 'n1',
      title: 'Booking Confirmed',
      detail: `${upcomingBooking.workerName} confirmed ${upcomingBooking.title} for ${upcomingBooking.dateLabel}.`,
      time: '15m ago',
      unread: true,
    },
    {
      id: 'n2',
      title: '10% Cashback Unlocked',
      detail: 'Use your GharFix Wallet on your next home service booking.',
      time: '2h ago',
      unread: true,
    },
    {
      id: 'n3',
      title: 'Account Verified',
      detail: 'Your customer profile is verified for priority dispatch.',
      time: '1d ago',
      unread: true,
    },
  ];

  const favorites = [
    {
      id: 'fav-1',
      name: 'Ghulam Mustafa',
      profession: 'Plumber',
      city: 'Lahore',
      rating: '4.9',
      rate: 'Rs. 800/hr',
      image: '/images/workers/ghulam-plumber.jpg',
    },
    {
      id: 'fav-2',
      name: 'Kashif Mehmood',
      profession: 'Electrician',
      city: 'Islamabad',
      rating: '4.9',
      rate: 'Rs. 900/hr',
      image: '/images/workers/kashif-electrician.jpg',
    },
  ];

  const reviews = [
    {
      id: 'rev-1',
      workerName: 'Salman Tariq',
      service: 'Carpenter Service',
      rating: 5,
      comment: 'Clean work, arrived right on time and fixed all cabinet hinges.',
      date: 'Nov 18, 2026',
    },
    {
      id: 'rev-2',
      workerName: 'Ali Raza',
      service: 'Plumber Service',
      rating: 4.8,
      comment: 'Quick leak detection and transparent pricing.',
      date: 'Nov 04, 2026',
    },
  ];

  return {
    firstName,
    upcomingBooking,
    statCards,
    notifications,
    favorites,
    reviews,
    memberSince: 'Aug 2026',
  };
};

export const buildWorkerDashboardObjects = (
  user,
  workerProfile = null,
  bookings = []
) => {
  const safeBookings = Array.isArray(bookings) ? bookings : [];
  const totalJobs = safeBookings.length;
  const completedJobs = safeBookings.filter(
    (b) => b.status === 'completed'
  ).length;
  const pendingJobs = safeBookings.filter((b) =>
    ['pending', 'accepted', 'in-progress', 'confirmed'].includes(
      (b.status || '').toLowerCase()
    )
  ).length;

  const upcomingRaw = safeBookings.find((b) =>
    ['pending', 'accepted', 'in-progress', 'confirmed'].includes(
      (b.status || '').toLowerCase()
    )
  );

  const firstName = (user?.name || 'Muhammad Abdullah').trim().split(' ')[0];
  const professionLabel = workerProfile?.profession
    ? workerProfile.profession.charAt(0).toUpperCase() +
      workerProfile.profession.slice(1)
    : 'Electrician';

  const upcomingJob = upcomingRaw
    ? {
        id: upcomingRaw._id,
        title: `${professionLabel} Job Request`,
        status:
          upcomingRaw.status === 'accepted'
            ? 'Confirmed'
            : (upcomingRaw.status || 'Pending').replace(/^\w/, (c) =>
                c.toUpperCase()
              ),
        dateLabel: upcomingRaw.serviceDate
          ? new Date(upcomingRaw.serviceDate).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })
          : 'Dec 6, 2026',
        timeLabel: upcomingRaw.serviceTime || '11:30 AM',
        locationLabel:
          upcomingRaw.address?.city ||
          upcomingRaw.address?.street ||
          workerProfile?.location?.city ||
          'Gulberg III, Lahore',
        workerName: upcomingRaw.customer?.name || 'Ahmed Khan',
        workerRole: 'Customer',
        image:
          SERVICE_MEDIA_MAP[
            (workerProfile?.profession || 'electrician').toLowerCase()
          ] || '/images/services/electrician.jpg',
      }
    : {
        id: 'worker-sample-1',
        title: `${professionLabel} Job Request`,
        status: 'Confirmed',
        dateLabel: 'Dec 6, 2026',
        timeLabel: '11:30 AM',
        locationLabel: workerProfile?.location?.city || 'Gulberg III, Lahore',
        workerName: 'Ahmed Khan',
        workerRole: 'Customer',
        image:
          SERVICE_MEDIA_MAP[
            (workerProfile?.profession || 'electrician').toLowerCase()
          ] || '/images/services/electrician.jpg',
      };

  const statCards = [
    {
      variant: 'bookings',
      label: 'Total Jobs',
      value: totalJobs > 0 ? totalJobs : 18,
      iconBg: '#E7F7EA',
      iconColor: '#0B8A43',
      targetTab: 'bookings',
    },
    {
      variant: 'completed',
      label: 'Completed',
      value: totalJobs > 0 ? completedJobs : 14,
      iconBg: '#0B8A43',
      iconColor: '#FFFFFF',
      targetTab: 'bookings',
    },
    {
      variant: 'progress',
      label: 'Active Jobs',
      value: totalJobs > 0 ? pendingJobs : 2,
      iconBg: '#E7F7EA',
      iconColor: '#0B8A43',
      targetTab: 'bookings',
    },
    {
      variant: 'rating',
      label: 'Worker Rating',
      value: workerProfile?.rating ? Number(workerProfile.rating).toFixed(1) : '4.9',
      iconBg: '#FEF7DF',
      iconColor: '#F5B400',
      targetTab: 'reviews',
    },
  ];

  const notifications = [
    {
      id: 'wn1',
      title: 'New Job Request',
      detail: `${upcomingJob.workerName} booked ${upcomingJob.title} for ${upcomingJob.dateLabel}.`,
      time: '10m ago',
      unread: true,
    },
    {
      id: 'wn2',
      title: 'Weekly Payout Ready',
      detail: 'Your completed job earnings are ready for withdrawal.',
      time: '3h ago',
      unread: true,
    },
    {
      id: 'wn3',
      title: 'Verified Badge Active',
      detail: 'Your profile ranks higher in local customer searches.',
      time: '1d ago',
      unread: true,
    },
  ];

  const reviews = [
    {
      id: 'wrev-1',
      workerName: 'Ahmed Khan',
      service: `${professionLabel} Service`,
      rating: 5,
      comment: 'Very professional, punctual, and neat installation work.',
      date: 'Nov 22, 2026',
    },
    {
      id: 'wrev-2',
      workerName: 'Sara Malik',
      service: `${professionLabel} Repair`,
      rating: 4.9,
      comment: 'Diagnosed the issue quickly and charged a fair rate.',
      date: 'Nov 10, 2026',
    },
  ];

  return {
    firstName,
    professionLabel,
    hourlyRate: workerProfile?.hourlyRate || 800,
    upcomingBooking: upcomingJob,
    statCards,
    notifications,
    favorites: [],
    reviews,
    memberSince: 'Aug 2026',
  };
};

export const buildAdminDashboardObjects = (
  user,
  users = [],
  workers = []
) => {
  const safeUsers = Array.isArray(users) ? users : [];
  const safeWorkers = Array.isArray(workers) ? workers : [];

  const customerCount = safeUsers.filter((u) => u.role === 'customer').length;
  const verifiedWorkers = safeWorkers.filter((w) => w.verified);
  const pendingWorkers = safeWorkers.filter((w) => !w.verified);

  const avgRating =
    safeWorkers.length > 0
      ? (
          safeWorkers.reduce((sum, w) => sum + (Number(w.averageRating) || 4.8), 0) /
          safeWorkers.length
        ).toFixed(1)
      : '4.8';

  const firstName = (user?.name || 'Admin').trim().split(' ')[0];
  const featuredWorker = pendingWorkers[0] || verifiedWorkers[0] || null;
  const featuredProfession = featuredWorker?.profession || 'electrician';

  const spotlightWorker = featuredWorker
    ? {
        id: featuredWorker._id,
        name: featuredWorker.userId?.name || 'Muhammad Bilal',
        profession:
          featuredProfession.charAt(0).toUpperCase() +
          featuredProfession.slice(1),
        city: featuredWorker.location?.city || 'Lahore',
        rating: featuredWorker.averageRating
          ? featuredWorker.averageRating.toFixed(1)
          : '4.9',
        reviews: featuredWorker.totalReviews || 12,
        verified: Boolean(featuredWorker.verified),
        image:
          SERVICE_MEDIA_MAP[featuredProfession.toLowerCase()] ||
          '/images/services/electrician.jpg',
      }
    : {
        id: 'admin-sample-1',
        name: 'Muhammad Bilal',
        profession: 'Electrician',
        city: 'Lahore',
        rating: '4.9',
        reviews: 12,
        verified: false,
        image: '/images/services/electrician.jpg',
      };

  const statCards = [
    {
      variant: 'bookings',
      label: 'Customers',
      value: customerCount,
      iconBg: '#E7F7EA',
      iconColor: '#0B8A43',
      targetTab: 'customers',
    },
    {
      variant: 'completed',
      label: 'Verified Pros',
      value: verifiedWorkers.length,
      iconBg: '#0B8A43',
      iconColor: '#FFFFFF',
      targetTab: 'workers',
    },
    {
      variant: 'progress',
      label: 'Pending Queue',
      value: pendingWorkers.length,
      iconBg: '#FEF7DF',
      iconColor: '#D97706',
      targetTab: 'verification',
    },
    {
      variant: 'rating',
      label: 'Avg Rating',
      value: avgRating,
      iconBg: '#FEF7DF',
      iconColor: '#F5B400',
      targetTab: 'workers',
    },
  ];

  const alerts = [
    {
      id: 'a1',
      title: `${pendingWorkers.length} Worker Verification${pendingWorkers.length === 1 ? '' : 's'} Pending`,
      detail: 'Review CNIC and trade credentials to approve new professionals.',
      time: 'Just now',
    },
    {
      id: 'a2',
      title: `${verifiedWorkers.length} Active Verified Professionals`,
      detail: 'Live across major Pakistani cities with active bookings.',
      time: '1h ago',
    },
    {
      id: 'a3',
      title: `${customerCount} Registered Customers`,
      detail: 'Platform customer accounts synced with backend API.',
      time: 'Today',
    },
  ];

  return {
    firstName,
    customerCount,
    verifiedCount: verifiedWorkers.length,
    pendingCount: pendingWorkers.length,
    spotlightWorker,
    statCards,
    alerts,
    memberSince: 'Aug 2026',
  };
};

export const DashboardSectionLabel = ({ children }) => (
  <Typography
    sx={{
      fontSize: '0.78rem',
      fontWeight: 700,
      color: '#4E5D52',
      letterSpacing: '0.02em',
    }}
  >
    {children}
  </Typography>
);
