import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useThemeMode } from '../context/ThemeContext';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import API from '../services/api';
import {
  Container,
  Typography,
  Box,
  Paper,
  Button,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Rating,
  TextField,
  Avatar,
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  Chip,
  IconButton,
} from '@mui/material';
import {
  CalendarMonth,
  AccessTime,
  CheckCircle,
  Cancel,
  LocationOn,
  EventRepeat,
  ArrowForward,
  Build,
  ElectricalServices,
  Plumbing,
  Carpenter,
  FormatPaint,
  Construction,
  CleaningServices,
  RateReview,
  Payments,
  ChatBubbleOutline,
} from '@mui/icons-material';

const SERVICE_IMAGES = {
  plumber: '/images/services/plumber.jpg',
  electrician: '/images/services/electrician.jpg',
  carpenter: '/images/services/carpenter.jpg',
  painter: '/images/services/painter.jpg',
  mason: '/images/services/mason.jpg',
  cleaner: '/images/services/cleaner.jpg',
};

const TIME_SLOTS = [
  '9:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
];

const getProfessionMeta = (profession = '') => {
  const key = profession.toLowerCase();
  if (key.includes('plumb')) {
    return { title: 'Plumber Service', image: SERVICE_IMAGES.plumber, Icon: Plumbing };
  }
  if (key.includes('elect')) {
    return { title: 'Electrician Service', image: SERVICE_IMAGES.electrician, Icon: ElectricalServices };
  }
  if (key.includes('carp')) {
    return { title: 'Carpenter Service', image: SERVICE_IMAGES.carpenter, Icon: Carpenter };
  }
  if (key.includes('paint')) {
    return { title: 'Painter Service', image: SERVICE_IMAGES.painter, Icon: FormatPaint };
  }
  if (key.includes('mason')) {
    return { title: 'Mason Service', image: SERVICE_IMAGES.mason, Icon: Construction };
  }
  if (key.includes('clean')) {
    return { title: 'Cleaning Service', image: SERVICE_IMAGES.cleaner, Icon: CleaningServices };
  }
  const label = profession
    ? `${profession.charAt(0).toUpperCase() + profession.slice(1)} Service`
    : 'Home Service';
  return { title: label, image: SERVICE_IMAGES.plumber, Icon: Build };
};

const getStatusConfig = (status, isDark) => {
  const s = (status || 'pending').toLowerCase();
  if (s === 'completed') {
    return {
      label: 'Completed',
      bg: isDark ? 'rgba(34, 197, 94, 0.18)' : '#DCFCE7',
      color: isDark ? '#4ADE80' : '#087C3D',
      Icon: CheckCircle,
      message: 'Your service has been completed successfully.',
      stepIndex: 3,
    };
  }
  if (s === 'cancelled') {
    return {
      label: 'Cancelled',
      bg: isDark ? 'rgba(239, 68, 68, 0.16)' : '#FEE2E2',
      color: isDark ? '#FCA5A5' : '#DC2626',
      Icon: Cancel,
      message: 'This booking has been cancelled.',
      stepIndex: -1,
    };
  }
  if (s === 'in-progress') {
    return {
      label: 'In Progress',
      bg: isDark ? 'rgba(59, 130, 246, 0.18)' : '#DBEAFE',
      color: isDark ? '#93C5FD' : '#1D4ED8',
      Icon: AccessTime,
      message: 'Your professional is currently working on this service.',
      stepIndex: 2,
    };
  }
  if (s === 'confirmed' || s === 'accepted') {
    return {
      label: 'Upcoming',
      bg: isDark ? 'rgba(34, 197, 94, 0.16)' : '#E2F6E9',
      color: isDark ? '#4ADE80' : '#064E2B',
      Icon: AccessTime,
      message: 'Your service is scheduled and will be started soon.',
      stepIndex: 1,
    };
  }
  return {
    label: 'Pending',
    bg: isDark ? 'rgba(250, 204, 21, 0.16)' : '#FEF3C7',
    color: isDark ? '#FDE047' : '#B45309',
    Icon: AccessTime,
    message: 'Your booking request is awaiting confirmation.',
    stepIndex: 0,
  };
};

/**
 * Coded Home-Services + Calendar + Clock Header Illustration
 */
const BookingsHeaderIllustration = ({ isDark }) => (
  <Box
    sx={{
      width: { xs: '100%', md: 390 },
      maxWidth: 420,
      height: { xs: 145, md: 170 },
      position: 'relative',
      display: { xs: 'none', sm: 'flex' },
      alignItems: 'flex-end',
      justifyContent: 'flex-end',
      pointerEvents: 'none',
    }}
  >
    <svg
      viewBox="0 0 420 175"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%' }}
    >
      {/* Soft Ground */}
      <ellipse
        cx="235"
        cy="158"
        rx="170"
        ry="14"
        fill={isDark ? '#163522' : '#C8EED4'}
        opacity="0.85"
      />

      {/* Left & Center Trees */}
      <circle cx="88" cy="122" r="24" fill="#2FA858" opacity="0.85" />
      <circle cx="110" cy="130" r="18" fill="#1F8A44" opacity="0.9" />
      <rect x="85" y="138" width="6" height="20" rx="2" fill="#064E2B" />

      {/* Modern House */}
      <path
        d="M118 82 L195 36 L272 82 V152 H118 V82 Z"
        fill={isDark ? '#152B1E' : '#FFFFFF'}
        stroke={isDark ? '#2B5B3E' : '#CBEAD4'}
        strokeWidth="2"
      />
      <path
        d="M108 85 L195 31 L282 85"
        stroke="#087C3D"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="234" y="42" width="16" height="28" rx="2" fill="#064E2B" />
      {/* House Windows & Door */}
      <rect x="142" y="84" width="28" height="24" rx="3" fill={isDark ? '#1F442E' : '#DCFCE7'} stroke="#86EFAC" strokeWidth="1.5" />
      <rect x="220" y="84" width="28" height="24" rx="3" fill={isDark ? '#1F442E' : '#DCFCE7'} stroke="#86EFAC" strokeWidth="1.5" />
      <rect x="180" y="114" width="28" height="38" rx="3" fill="#087C3D" />
      <rect x="142" y="118" width="26" height="22" rx="3" fill={isDark ? '#1F442E' : '#DCFCE7'} stroke="#86EFAC" strokeWidth="1.5" />
      <rect x="220" y="118" width="26" height="22" rx="3" fill={isDark ? '#1F442E' : '#DCFCE7'} stroke="#86EFAC" strokeWidth="1.5" />

      {/* Calendar Card on Right */}
      <rect
        x="284"
        y="50"
        width="96"
        height="94"
        rx="14"
        fill={isDark ? '#112017' : '#FFFFFF'}
        stroke={isDark ? '#2B5B3E' : '#CBEAD4'}
        strokeWidth="2"
      />
      <path
        d="M284 64 C284 56.268 290.268 50 298 50 H366 C373.732 50 380 56.268 380 64 V75 H284 V64 Z"
        fill="#087C3D"
      />
      <rect x="304" y="42" width="7" height="14" rx="3.5" fill="#064E2B" />
      <rect x="353" y="42" width="7" height="14" rx="3.5" fill="#064E2B" />
      {/* Calendar Grid */}
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const x = 296 + c * 19;
          const y = 85 + r * 16;
          const active = r === 1 && c === 1;
          return (
            <rect
              key={`${r}-${c}`}
              x={x}
              y={y}
              width="14"
              height="11"
              rx="2.5"
              fill={active ? '#087C3D' : isDark ? '#1D3828' : '#E2EFE6'}
            />
          );
        })
      )}

      {/* Overlapping Clock */}
      <circle
        cx="374"
        cy="128"
        r="26"
        fill={isDark ? '#112017' : '#FFFFFF'}
        stroke="#087C3D"
        strokeWidth="4"
      />
      <circle cx="374" cy="128" r="20" fill={isDark ? '#193524' : '#ECFDF5'} />
      <line x1="374" y1="128" x2="374" y2="115" stroke="#064E2B" strokeWidth="3" strokeLinecap="round" />
      <line x1="374" y1="128" x2="385" y2="122" stroke="#087C3D" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="374" cy="128" r="3" fill="#064E2B" />
    </svg>
  </Box>
);

const MyBookings = () => {
  const { isDark } = useThemeMode();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const isWorker = user?.role === 'worker';

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [message, setMessage] = useState(location.state?.message || '');
  const [activeFilter, setActiveFilter] = useState('all');

  // Dialog states
  const [reviewDialog, setReviewDialog] = useState({ open: false, booking: null });
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });
  const [trackDialog, setTrackDialog] = useState({ open: false, booking: null });
  const [rescheduleDialog, setRescheduleDialog] = useState({
    open: false,
    booking: null,
    serviceDate: '',
    serviceTime: '10:00 AM',
  });
  const [cancelDialog, setCancelDialog] = useState({ open: false, booking: null });

  const localStorageKey = `gharfix_bookings_${user?.id || user?.email || 'guest'}`;

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      let apiBookings = [];
      let apiFailed = false;
      try {
        let response;
        if (user?.role === 'customer') {
          response = await API.get('/bookings/my-bookings');
        } else if (user?.role === 'worker') {
          response = await API.get('/workers/my-bookings');
        }
        if (Array.isArray(response?.data)) {
          apiBookings = response.data;
        }
      } catch (apiErr) {
        apiFailed = true;
      }

      let localBookings = [];
      try {
        localBookings = JSON.parse(localStorage.getItem(localStorageKey) || '[]');
      } catch (err) {
        localBookings = [];
      }

      const combined = [...localBookings];
      const seenIds = new Set(localBookings.map((b) => b._id?.toString()));
      for (const b of apiBookings) {
        if (!seenIds.has(b._id?.toString())) {
          combined.push(b);
          seenIds.add(b._id?.toString());
        }
      }

      if (apiFailed && combined.length === 0) {
        setErrorMsg('Unable to reach the server right now. Showing any locally saved bookings.');
      }

      setBookings(combined);
    } catch (error) {
      setErrorMsg('Failed to load bookings. Please try again.');
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, [user?.role, localStorageKey]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const updateLocalBooking = (bookingId, patch) => {
    try {
      const localList = JSON.parse(localStorage.getItem(localStorageKey) || '[]');
      const exists = localList.some((b) => b._id === bookingId);
      if (exists) {
        const updated = localList.map((b) =>
          b._id === bookingId ? { ...b, ...patch } : b
        );
        localStorage.setItem(localStorageKey, JSON.stringify(updated));
      }
    } catch (e) {}
    setBookings((prev) =>
      prev.map((b) => (b._id === bookingId ? { ...b, ...patch } : b))
    );
  };

  const handleConfirmCancel = async () => {
    const target = cancelDialog.booking;
    if (!target) return;
    setCancelDialog({ open: false, booking: null });

    try {
      await API.put(`/bookings/${target._id}/cancel`);
      updateLocalBooking(target._id, { status: 'cancelled' });
      setMessage('Booking cancelled successfully.');
      fetchBookings();
    } catch (error) {
      // If locally created offline booking, update locally; otherwise show server error
      if (String(target._id).startsWith('local-')) {
        updateLocalBooking(target._id, { status: 'cancelled' });
        setMessage('Booking cancelled successfully.');
      } else {
        setErrorMsg(error.response?.data?.message || 'Failed to cancel booking.');
      }
    }
  };

  const handleOpenReschedule = (booking) => {
    const isoDate = booking.serviceDate
      ? new Date(booking.serviceDate).toISOString().split('T')[0]
      : new Date().toISOString().split('T')[0];
    setRescheduleDialog({
      open: true,
      booking,
      serviceDate: isoDate,
      serviceTime: booking.serviceTime || '10:00 AM',
    });
  };

  const handleConfirmReschedule = async () => {
    const { booking, serviceDate, serviceTime } = rescheduleDialog;
    if (!booking || !serviceDate) return;

    try {
      await API.put(`/bookings/${booking._id}/reschedule`, {
        serviceDate,
        serviceTime,
      });
    } catch (err) {
      // Gracefully persist updated schedule locally if backend doesn't expose /reschedule
    }

    updateLocalBooking(booking._id, { serviceDate, serviceTime });
    setRescheduleDialog({ open: false, booking: null, serviceDate: '', serviceTime: '10:00 AM' });
    setMessage('Booking rescheduled successfully!');
  };

  const handleUpdateStatus = async (bookingId, status) => {
    try {
      await API.put(`/workers/booking/${bookingId}`, { status });
      updateLocalBooking(bookingId, { status });
      setMessage(`Booking marked as ${status}.`);
      fetchBookings();
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Failed to update status.');
    }
  };

  const handleSubmitReview = async () => {
    try {
      await API.post('/reviews', {
        bookingId: reviewDialog.booking._id,
        rating: reviewData.rating,
        comment: reviewData.comment,
      });
      setReviewDialog({ open: false, booking: null });
      setReviewData({ rating: 5, comment: '' });
      setMessage('Review submitted successfully!');
      fetchBookings();
    } catch (error) {
      setErrorMsg(error.response?.data?.message || 'Failed to submit review.');
    }
  };

  const counts = useMemo(() => {
    const upcomingStatuses = ['pending', 'confirmed', 'accepted', 'in-progress'];
    return {
      all: bookings.length,
      upcoming: bookings.filter((b) =>
        upcomingStatuses.includes((b.status || '').toLowerCase())
      ).length,
      completed: bookings.filter(
        (b) => (b.status || '').toLowerCase() === 'completed'
      ).length,
      cancelled: bookings.filter(
        (b) => (b.status || '').toLowerCase() === 'cancelled'
      ).length,
    };
  }, [bookings]);

  const filteredBookings = useMemo(() => {
    if (activeFilter === 'all') return bookings;
    if (activeFilter === 'upcoming') {
      return bookings.filter((b) =>
        ['pending', 'confirmed', 'accepted', 'in-progress'].includes(
          (b.status || '').toLowerCase()
        )
      );
    }
    return bookings.filter(
      (b) => (b.status || '').toLowerCase() === activeFilter
    );
  }, [bookings, activeFilter]);

  const filterTabs = [
    { id: 'all', label: 'All Bookings', count: counts.all, Icon: CalendarMonth },
    { id: 'upcoming', label: 'Upcoming', count: counts.upcoming, Icon: AccessTime },
    { id: 'completed', label: 'Completed', count: counts.completed, Icon: CheckCircle },
    { id: 'cancelled', label: 'Cancelled', count: counts.cancelled, Icon: Cancel },
  ];

  const surfaceBg = isDark ? '#0A140E' : '#F4FAF6';
  const cardBg = isDark ? '#112017' : '#FFFFFF';
  const textPrimary = isDark ? '#ECFDF3' : '#172321';
  const textSecondary = isDark ? '#9FC0AA' : '#4E5D52';

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        bgcolor: surfaceBg,
      }}
    >
      <Navbar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          position: 'relative',
          overflow: 'hidden',
          background: isDark
            ? 'linear-gradient(180deg, #0B1910 0%, #0A140E 100%)'
            : 'linear-gradient(180deg, #EAF7EE 0%, #F4FAF6 34%, #F4FAF6 100%)',
          pt: { xs: 4, md: 5 },
          pb: { xs: 10, md: 12 },
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          {/* 1. ATTRACTIVE HEADER WITH CODED ILLUSTRATION */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 3,
              mb: { xs: 3, md: 3.5 },
            }}
          >
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.2 }}>
                <Box
                  sx={{
                    width: 54,
                    height: 54,
                    borderRadius: '50%',
                    bgcolor: isDark ? 'rgba(34, 197, 94, 0.16)' : '#D7F3DF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: isDark ? '#4ADE80' : '#087C3D',
                    flexShrink: 0,
                  }}
                >
                  <CalendarMonth sx={{ fontSize: 28 }} />
                </Box>
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: 900,
                    fontSize: { xs: '1.9rem', sm: '2.35rem', md: '2.6rem' },
                    color: textPrimary,
                    letterSpacing: '-0.025em',
                    lineHeight: 1.1,
                  }}
                >
                  {isWorker ? 'Job Requests' : 'My Bookings'}
                </Typography>
              </Box>

              <Typography
                sx={{
                  color: textSecondary,
                  fontSize: { xs: '0.95rem', md: '1.05rem' },
                  fontWeight: 500,
                  mb: 1.8,
                }}
              >
                Track and manage your service bookings all in one place.
              </Typography>

              <Box
                sx={{
                  width: 58,
                  height: 4,
                  borderRadius: '999px',
                  bgcolor: '#087C3D',
                }}
              />
            </Box>

            <BookingsHeaderIllustration isDark={isDark} />
          </Box>

          {/* 2. FILTER TABS */}
          <Box
            sx={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              gap: 1,
              p: 0.75,
              mb: 3.5,
              borderRadius: '999px',
              bgcolor: isDark ? 'rgba(17, 32, 23, 0.9)' : 'rgba(255, 255, 255, 0.85)',
              border: isDark
                ? '1px solid rgba(74, 222, 128, 0.16)'
                : '1px solid rgba(8, 124, 61, 0.1)',
              boxShadow: '0 6px 20px rgba(6, 78, 43, 0.05)',
            }}
          >
            {filterTabs.map((tab) => {
              const TabIcon = tab.Icon;
              const isActive = activeFilter === tab.id;
              return (
                <Button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  startIcon={<TabIcon sx={{ fontSize: 17 }} />}
                  sx={{
                    borderRadius: '999px',
                    px: { xs: 1.8, sm: 2.3 },
                    py: 0.85,
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    textTransform: 'none',
                    bgcolor: isActive
                      ? '#087C3D'
                      : isDark
                      ? '#15281D'
                      : '#F4FAF6',
                    color: isActive ? '#FFFFFF' : textPrimary,
                    boxShadow: isActive
                      ? '0 6px 16px rgba(8, 124, 61, 0.25)'
                      : 'none',
                    '&:hover': {
                      bgcolor: isActive
                        ? '#064E2B'
                        : isDark
                        ? '#1E3F2B'
                        : '#E5F5EA',
                    },
                  }}
                >
                  {tab.label} ({tab.count})
                </Button>
              );
            })}
          </Box>

          {/* ALERTS */}
          {message && (
            <Alert
              severity="success"
              sx={{ mb: 2.5, borderRadius: '14px' }}
              onClose={() => setMessage('')}
            >
              {message}
            </Alert>
          )}
          {errorMsg && (
            <Alert
              severity="error"
              sx={{ mb: 2.5, borderRadius: '14px' }}
              onClose={() => setErrorMsg('')}
            >
              {errorMsg}
            </Alert>
          )}

          {/* 3. LOADING / EMPTY / BOOKING CARDS */}
          {loading ? (
            <Paper
              elevation={0}
              sx={{
                p: 7,
                textAlign: 'center',
                borderRadius: '24px',
                bgcolor: cardBg,
                border: isDark
                  ? '1px solid rgba(74, 222, 128, 0.16)'
                  : '1px solid rgba(8, 124, 61, 0.1)',
              }}
            >
              <CircularProgress sx={{ color: '#087C3D', mb: 2 }} />
              <Typography color={textSecondary} fontWeight={600}>
                Loading your bookings...
              </Typography>
            </Paper>
          ) : filteredBookings.length === 0 ? (
            <Paper
              elevation={0}
              sx={{
                p: { xs: 4, md: 6 },
                textAlign: 'center',
                borderRadius: '24px',
                bgcolor: cardBg,
                border: isDark
                  ? '1.5px solid rgba(74, 222, 128, 0.18)'
                  : '1.5px solid #DCFCE7',
                boxShadow: '0 10px 30px rgba(6, 78, 43, 0.06)',
              }}
            >
              <Typography
                variant="h5"
                fontWeight={800}
                color={isDark ? '#4ADE80' : '#064E2B'}
                gutterBottom
              >
                {bookings.length === 0
                  ? isWorker
                    ? 'No Job Requests Yet'
                    : 'No Bookings Yet'
                  : `No ${activeFilter} bookings found`}
              </Typography>
              <Typography
                color={textSecondary}
                sx={{ maxWidth: 520, mx: 'auto', mb: 3 }}
              >
                {bookings.length === 0
                  ? isWorker
                    ? 'When customers in your city book your services, incoming job orders will appear here.'
                    : 'You have not placed any service bookings yet. Browse verified professionals to book your first service!'
                  : 'Try switching to another filter tab to view your other service bookings.'}
              </Typography>
              {bookings.length === 0 && !isWorker ? (
                <Button
                  variant="contained"
                  component={Link}
                  to="/workers"
                  sx={{
                    bgcolor: '#087C3D',
                    color: '#FFFFFF',
                    fontWeight: 700,
                    borderRadius: '999px',
                    px: 4,
                    py: 1.2,
                    '&:hover': { bgcolor: '#064E2B' },
                  }}
                >
                  Find a Professional Now
                </Button>
              ) : (
                bookings.length > 0 && (
                  <Button
                    variant="outlined"
                    onClick={() => setActiveFilter('all')}
                    sx={{
                      borderRadius: '999px',
                      borderColor: '#087C3D',
                      color: isDark ? '#4ADE80' : '#087C3D',
                      fontWeight: 700,
                    }}
                  >
                    Show All Bookings
                  </Button>
                )
              )}
            </Paper>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {filteredBookings.map((booking) => {
                const profession = booking.workerProfileId?.profession || 'plumber';
                const meta = getProfessionMeta(profession);
                const CategoryIcon = meta.Icon;
                const statusCfg = getStatusConfig(booking.status, isDark);
                const StatusIcon = statusCfg.Icon;
                const statusLower = (booking.status || 'pending').toLowerCase();

                const counterpart = isWorker
                  ? booking.customerId
                  : booking.workerId;
                const counterpartName = counterpart?.name || (isWorker ? 'Customer' : 'Verified Professional');
                const counterpartAvatar = counterpart?.profileImage || undefined;

                const locationLabel =
                  [booking.address?.street, booking.address?.city]
                    .filter(Boolean)
                    .join(', ') || 'Lahore, Pakistan';
                const formattedDate = booking.serviceDate
                  ? new Date(booking.serviceDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })
                  : 'Scheduled';

                const canCustomerModify =
                  !isWorker && ['pending', 'confirmed', 'accepted'].includes(statusLower);

                return (
                  <Paper
                    key={booking._id}
                    elevation={0}
                    sx={{
                      p: { xs: 2.2, md: 2.8 },
                      borderRadius: '24px',
                      bgcolor: cardBg,
                      border: isDark
                        ? '1px solid rgba(74, 222, 128, 0.16)'
                        : '1px solid rgba(8, 124, 61, 0.1)',
                      boxShadow: isDark
                        ? '0 12px 30px rgba(0, 0, 0, 0.35)'
                        : '0 12px 32px rgba(6, 78, 43, 0.07)',
                      display: 'grid',
                      gridTemplateColumns: {
                        xs: '1fr',
                        md: '1.55fr 1fr 0.9fr auto',
                      },
                      alignItems: 'center',
                      gap: { xs: 2.5, md: 3 },
                      transition: 'all 0.25s ease',
                      '&:hover': {
                        borderColor: isDark
                          ? 'rgba(74, 222, 128, 0.35)'
                          : 'rgba(8, 124, 61, 0.28)',
                        boxShadow: '0 16px 38px rgba(8, 124, 61, 0.12)',
                      },
                    }}
                  >
                    {/* COLUMN 1: Service Image, Details, Location, Date/Time, Professional */}
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        alignItems: { xs: 'flex-start', sm: 'center' },
                        gap: 2.2,
                        minWidth: 0,
                      }}
                    >
                      <Box sx={{ position: 'relative', flexShrink: 0 }}>
                        <Box
                          component="img"
                          src={meta.image}
                          alt={meta.title}
                          sx={{
                            width: { xs: '100%', sm: 168 },
                            height: { xs: 160, sm: 124 },
                            borderRadius: '18px',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                        <Box
                          sx={{
                            position: 'absolute',
                            top: -10,
                            left: -10,
                            width: 38,
                            height: 38,
                            borderRadius: '50%',
                            bgcolor: '#087C3D',
                            color: '#FFFFFF',
                            border: '3px solid #FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 12px rgba(8, 124, 61, 0.3)',
                          }}
                        >
                          <CategoryIcon sx={{ fontSize: 18 }} />
                        </Box>
                      </Box>

                      <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 0.6 }}>
                          <Typography
                            variant="h6"
                            sx={{
                              fontWeight: 800,
                              fontSize: '1.15rem',
                              color: textPrimary,
                              lineHeight: 1.2,
                            }}
                          >
                            {meta.title}
                          </Typography>
                          <Chip
                            size="small"
                            icon={<Payments sx={{ fontSize: 14 }} />}
                            label={`Rs. ${Number(booking.totalAmount || 0).toLocaleString()}`}
                            sx={{
                              bgcolor: isDark ? 'rgba(34, 197, 94, 0.14)' : '#EAF7EE',
                              color: isDark ? '#4ADE80' : '#064E2B',
                              fontWeight: 800,
                              fontSize: '0.75rem',
                              height: 24,
                            }}
                          />
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 0.45 }}>
                          <LocationOn sx={{ fontSize: 16, color: '#087C3D', flexShrink: 0 }} />
                          <Typography
                            variant="body2"
                            sx={{ color: textSecondary, fontWeight: 500 }}
                            noWrap
                          >
                            {locationLabel}
                          </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 1.3 }}>
                          <CalendarMonth sx={{ fontSize: 16, color: '#087C3D', flexShrink: 0 }} />
                          <Typography
                            variant="body2"
                            sx={{ color: textSecondary, fontWeight: 500 }}
                          >
                            {formattedDate} &bull; {booking.serviceTime || '10:00 AM'}
                          </Typography>
                        </Box>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.1 }}>
                          <Avatar
                            src={counterpartAvatar}
                            sx={{
                              width: 34,
                              height: 34,
                              bgcolor: '#087C3D',
                              fontSize: '0.85rem',
                              fontWeight: 700,
                            }}
                          >
                            {counterpartName.charAt(0).toUpperCase()}
                          </Avatar>
                          <Box>
                            <Typography
                              sx={{
                                fontWeight: 800,
                                fontSize: '0.88rem',
                                color: textPrimary,
                                lineHeight: 1.15,
                              }}
                            >
                              {counterpartName}
                            </Typography>
                            <Typography
                              sx={{
                                fontSize: '0.74rem',
                                color: textSecondary,
                                lineHeight: 1.15,
                              }}
                            >
                              {isWorker ? 'Customer' : 'Professional'}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    </Box>

                    {/* COLUMN 2: Status Pill, Description, Track Booking CTA */}
                    <Box
                      sx={{
                        borderLeft: {
                          md: isDark
                            ? '1.5px dashed rgba(74, 222, 128, 0.2)'
                            : '1.5px dashed #D7E6DC',
                        },
                        borderRight: {
                          md: isDark
                            ? '1.5px dashed rgba(74, 222, 128, 0.2)'
                            : '1.5px dashed #D7E6DC',
                        },
                        px: { md: 2.5 },
                        py: { xs: 1.5, md: 0 },
                        borderTop: {
                          xs: isDark
                            ? '1px dashed rgba(74, 222, 128, 0.2)'
                            : '1px dashed #D7E6DC',
                          md: 'none',
                        },
                        borderBottom: {
                          xs: isDark
                            ? '1px dashed rgba(74, 222, 128, 0.2)'
                            : '1px dashed #D7E6DC',
                          md: 'none',
                        },
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 1.1,
                      }}
                    >
                      <Box
                        sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 0.7,
                          px: 1.8,
                          py: 0.55,
                          borderRadius: '999px',
                          bgcolor: statusCfg.bg,
                          color: statusCfg.color,
                          fontWeight: 800,
                          fontSize: '0.84rem',
                        }}
                      >
                        <StatusIcon sx={{ fontSize: 16 }} />
                        {statusCfg.label}
                      </Box>

                      <Typography
                        variant="body2"
                        sx={{
                          color: textSecondary,
                          fontSize: '0.82rem',
                          lineHeight: 1.45,
                          maxWidth: 220,
                        }}
                      >
                        {statusCfg.message}
                      </Typography>

                      <Button
                        variant="contained"
                        startIcon={<LocationOn sx={{ fontSize: 17 }} />}
                        onClick={() => setTrackDialog({ open: true, booking })}
                        sx={{
                          bgcolor: '#087C3D',
                          color: '#FFFFFF',
                          borderRadius: '999px',
                          px: 2.6,
                          py: 0.85,
                          fontWeight: 700,
                          fontSize: '0.84rem',
                          boxShadow: '0 6px 16px rgba(8, 124, 61, 0.24)',
                          '&:hover': { bgcolor: '#064E2B' },
                        }}
                      >
                        Track Booking
                      </Button>
                    </Box>

                    {/* COLUMN 3: Reschedule / Cancel / Review / Worker Status Actions */}
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 1.15,
                        minWidth: { md: 168 },
                      }}
                    >
                      {canCustomerModify && (
                        <>
                          <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<EventRepeat sx={{ fontSize: 17 }} />}
                            onClick={() => handleOpenReschedule(booking)}
                            sx={{
                              borderRadius: '999px',
                              borderColor: isDark
                                ? 'rgba(74, 222, 128, 0.45)'
                                : '#087C3D',
                              color: isDark ? '#4ADE80' : '#064E2B',
                              fontWeight: 700,
                              fontSize: '0.84rem',
                              py: 0.75,
                              '&:hover': {
                                bgcolor: isDark
                                  ? 'rgba(34, 197, 94, 0.14)'
                                  : '#E7F7EA',
                                borderColor: '#087C3D',
                              },
                            }}
                          >
                            Reschedule
                          </Button>

                          <Button
                            fullWidth
                            variant="outlined"
                            startIcon={<Cancel sx={{ fontSize: 17 }} />}
                            onClick={() =>
                              setCancelDialog({ open: true, booking })
                            }
                            sx={{
                              borderRadius: '999px',
                              borderColor: isDark
                                ? 'rgba(248, 113, 113, 0.45)'
                                : '#FCA5A5',
                              color: isDark ? '#FCA5A5' : '#DC2626',
                              fontWeight: 700,
                              fontSize: '0.84rem',
                              py: 0.75,
                              '&:hover': {
                                bgcolor: isDark
                                  ? 'rgba(239, 68, 68, 0.14)'
                                  : '#FEF2F2',
                                borderColor: '#DC2626',
                              },
                            }}
                          >
                            Cancel Booking
                          </Button>
                        </>
                      )}

                      {counterpart?._id && (
                        <Button
                          fullWidth
                          variant="outlined"
                          startIcon={<ChatBubbleOutline sx={{ fontSize: 17 }} />}
                          onClick={() =>
                            navigate(
                              `/messages?userId=${counterpart._id}&bookingId=${booking._id}`
                            )
                          }
                          sx={{
                            borderRadius: '999px',
                            borderColor: isDark
                              ? 'rgba(74, 222, 128, 0.45)'
                              : '#087C3D',
                            color: isDark ? '#4ADE80' : '#087C3D',
                            fontWeight: 700,
                            fontSize: '0.84rem',
                            py: 0.75,
                            '&:hover': {
                              bgcolor: isDark
                                ? 'rgba(34, 197, 94, 0.14)'
                                : '#E7F7EA',
                              borderColor: '#087C3D',
                            },
                          }}
                        >
                          {isWorker ? 'Chat with Customer' : 'Chat with Pro'}
                        </Button>
                      )}

                      {!isWorker && statusLower === 'completed' && (
                        <Button
                          fullWidth
                          variant="outlined"
                          startIcon={<RateReview sx={{ fontSize: 17 }} />}
                          onClick={() =>
                            setReviewDialog({ open: true, booking })
                          }
                          sx={{
                            borderRadius: '999px',
                            borderColor: '#087C3D',
                            color: isDark ? '#4ADE80' : '#087C3D',
                            fontWeight: 700,
                            fontSize: '0.84rem',
                          }}
                        >
                          Write Review
                        </Button>
                      )}

                      {isWorker && statusLower === 'pending' && (
                        <Button
                          fullWidth
                          variant="contained"
                          onClick={() =>
                            handleUpdateStatus(booking._id, 'confirmed')
                          }
                          sx={{
                            bgcolor: '#087C3D',
                            borderRadius: '999px',
                            fontWeight: 700,
                            '&:hover': { bgcolor: '#064E2B' },
                          }}
                        >
                          Accept Job
                        </Button>
                      )}

                      {isWorker && statusLower === 'confirmed' && (
                        <Button
                          fullWidth
                          variant="contained"
                          onClick={() =>
                            handleUpdateStatus(booking._id, 'in-progress')
                          }
                          sx={{
                            bgcolor: '#087C3D',
                            borderRadius: '999px',
                            fontWeight: 700,
                            '&:hover': { bgcolor: '#064E2B' },
                          }}
                        >
                          Start Job
                        </Button>
                      )}

                      {isWorker && statusLower === 'in-progress' && (
                        <Button
                          fullWidth
                          variant="contained"
                          onClick={() =>
                            handleUpdateStatus(booking._id, 'completed')
                          }
                          sx={{
                            bgcolor: '#087C3D',
                            borderRadius: '999px',
                            fontWeight: 700,
                            '&:hover': { bgcolor: '#064E2B' },
                          }}
                        >
                          Complete Job
                        </Button>
                      )}

                      {!canCustomerModify &&
                        !( !isWorker && statusLower === 'completed') &&
                        !(isWorker && ['pending', 'confirmed', 'in-progress'].includes(statusLower)) && (
                          <Button
                            fullWidth
                            variant="outlined"
                            onClick={() =>
                              setTrackDialog({ open: true, booking })
                            }
                            sx={{
                              borderRadius: '999px',
                              borderColor: isDark
                                ? 'rgba(74, 222, 128, 0.35)'
                                : '#CBEAD4',
                              color: textSecondary,
                              fontWeight: 700,
                              fontSize: '0.84rem',
                            }}
                          >
                            View Summary
                          </Button>
                        )}
                    </Box>

                    {/* Far-right Circular Arrow Action */}
                    <Box sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'center' }}>
                      <IconButton
                        onClick={() => setTrackDialog({ open: true, booking })}
                        sx={{
                          width: 38,
                          height: 38,
                          bgcolor: isDark ? 'rgba(34, 197, 94, 0.16)' : '#E5F7EA',
                          color: isDark ? '#4ADE80' : '#087C3D',
                          '&:hover': {
                            bgcolor: '#087C3D',
                            color: '#FFFFFF',
                          },
                        }}
                      >
                        <ArrowForward sx={{ fontSize: 18 }} />
                      </IconButton>
                    </Box>
                  </Paper>
                );
              })}
            </Box>
          )}
        </Container>

        {/* Bottom Green Wave Ribbon */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: { xs: 44, md: 66 },
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          <svg
            viewBox="0 0 1440 70"
            preserveAspectRatio="none"
            style={{ width: '100%', height: '100%', display: 'block' }}
          >
            <path
              d="M0 32 C 260 68, 520 4, 840 34 C 1100 58, 1280 22, 1440 36 V 70 H 0 Z"
              fill="#38B55B"
              opacity={isDark ? '0.28' : '0.65'}
            />
            <path
              d="M0 46 C 320 14, 640 68, 980 42 C 1180 28, 1320 52, 1440 44 V 70 H 0 Z"
              fill="#087C3D"
              opacity={isDark ? '0.45' : '0.92'}
            />
          </svg>
        </Box>
      </Box>

      {/* Track Booking Dialog */}
      <Dialog
        open={trackDialog.open}
        onClose={() => setTrackDialog({ open: false, booking: null })}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 800, color: textPrimary }}>
          Booking Progress &amp; Details
        </DialogTitle>
        <DialogContent dividers>
          {trackDialog.booking && (() => {
            const b = trackDialog.booking;
            const cfg = getStatusConfig(b.status, isDark);
            const steps = ['Requested', 'Confirmed', 'In Progress', 'Completed'];
            return (
              <Box>
                {cfg.stepIndex >= 0 ? (
                  <Stepper activeStep={cfg.stepIndex} alternativeLabel sx={{ mb: 3, pt: 1 }}>
                    {steps.map((label) => (
                      <Step key={label}>
                        <StepLabel>{label}</StepLabel>
                      </Step>
                    ))}
                  </Stepper>
                ) : (
                  <Alert severity="error" sx={{ mb: 2 }}>
                    This booking was cancelled.
                  </Alert>
                )}
                <Typography variant="body2" color={textSecondary} sx={{ mb: 1 }}>
                  <strong>Service:</strong>{' '}
                  {getProfessionMeta(b.workerProfileId?.profession).title}
                </Typography>
                <Typography variant="body2" color={textSecondary} sx={{ mb: 1 }}>
                  <strong>Schedule:</strong>{' '}
                  {b.serviceDate
                    ? new Date(b.serviceDate).toLocaleDateString()
                    : 'Scheduled'}{' '}
                  at {b.serviceTime || '10:00 AM'}
                </Typography>
                <Typography variant="body2" color={textSecondary} sx={{ mb: 1 }}>
                  <strong>Location:</strong>{' '}
                  {[b.address?.street, b.address?.city].filter(Boolean).join(', ') ||
                    'Lahore'}
                </Typography>
                <Typography variant="body2" color={textSecondary} sx={{ mb: 1 }}>
                  <strong>Total Amount:</strong> Rs.{' '}
                  {Number(b.totalAmount || 0).toLocaleString()} (
                  {(b.paymentMethod || 'cash').toUpperCase()})
                </Typography>
                {b.description && (
                  <Typography variant="body2" color={textSecondary}>
                    <strong>Notes:</strong> {b.description}
                  </Typography>
                )}
              </Box>
            );
          })()}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button
            variant="contained"
            onClick={() => setTrackDialog({ open: false, booking: null })}
            sx={{ bgcolor: '#087C3D', borderRadius: '999px' }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Reschedule Dialog */}
      <Dialog
        open={rescheduleDialog.open}
        onClose={() =>
          setRescheduleDialog({
            open: false,
            booking: null,
            serviceDate: '',
            serviceTime: '10:00 AM',
          })
        }
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 800, color: textPrimary }}>
          Reschedule Booking
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            type="date"
            label="New Service Date"
            value={rescheduleDialog.serviceDate}
            onChange={(e) =>
              setRescheduleDialog((prev) => ({
                ...prev,
                serviceDate: e.target.value,
              }))
            }
            InputLabelProps={{ shrink: true }}
            sx={{ mt: 1.5, mb: 2 }}
          />
          <TextField
            fullWidth
            select
            label="Preferred Time"
            value={rescheduleDialog.serviceTime}
            onChange={(e) =>
              setRescheduleDialog((prev) => ({
                ...prev,
                serviceTime: e.target.value,
              }))
            }
          >
            {TIME_SLOTS.map((slot) => (
              <MenuItem key={slot} value={slot}>
                {slot}
              </MenuItem>
            ))}
          </TextField>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button
            onClick={() =>
              setRescheduleDialog({
                open: false,
                booking: null,
                serviceDate: '',
                serviceTime: '10:00 AM',
              })
            }
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleConfirmReschedule}
            sx={{ bgcolor: '#087C3D', borderRadius: '999px' }}
          >
            Confirm Reschedule
          </Button>
        </DialogActions>
      </Dialog>

      {/* Cancel Confirmation Dialog */}
      <Dialog
        open={cancelDialog.open}
        onClose={() => setCancelDialog({ open: false, booking: null })}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 800, color: textPrimary }}>
          Cancel Booking?
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color={textSecondary}>
            Are you sure you want to cancel this service booking? This action cannot
            be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setCancelDialog({ open: false, booking: null })}>
            Keep Booking
          </Button>
          <Button
            variant="contained"
            color="error"
            onClick={handleConfirmCancel}
            sx={{ borderRadius: '999px' }}
          >
            Yes, Cancel
          </Button>
        </DialogActions>
      </Dialog>

      {/* Review Dialog */}
      <Dialog
        open={reviewDialog.open}
        onClose={() => setReviewDialog({ open: false, booking: null })}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: 800, color: textPrimary }}>
          Write a Review
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <Rating
              value={reviewData.rating}
              onChange={(e, v) => setReviewData({ ...reviewData, rating: v })}
              size="large"
            />
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Your Review"
              sx={{ mt: 2 }}
              value={reviewData.comment}
              onChange={(e) =>
                setReviewData({ ...reviewData, comment: e.target.value })
              }
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setReviewDialog({ open: false, booking: null })}>
            Cancel
          </Button>
          <Button
            onClick={handleSubmitReview}
            variant="contained"
            sx={{ bgcolor: '#087C3D', borderRadius: '999px' }}
          >
            Submit Review
          </Button>
        </DialogActions>
      </Dialog>

      <Footer />
    </Box>
  );
};

export default MyBookings;
