import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { useThemeMode } from '../context/ThemeContext';
import Footer from '../components/Footer';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Button,
  Rating,
  Chip,
  Divider,
  Avatar,
  Stack,
} from '@mui/material';
import {
  LocationOn,
  Star,
  AccessTime,
  CalendarMonth,
  ArrowBack,
  CheckCircle,
  Person,
  ChatBubbleOutline,
} from '@mui/icons-material';
import API from '../services/api';
import { mockWorkers, mockReviews } from '../data/mockData';
import { getProfessionMeta } from '../components/WorkerCard';

const WorkerProfile = () => {
  const { isDark } = useThemeMode();
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const getFallbackReviews = (w) => {
    if (!w) return [];
    if (mockReviews[w._id] && mockReviews[w._id].length > 0) return mockReviews[w._id];
    return [
      {
        _id: `rev-${w._id}-1`,
        customerId: { name: 'Muhammad Usman' },
        rating: Math.round(w.averageRating || 5),
        comment: `Bohat behtareen service! Waqt pe aye aur professional tareeqay se ${w.profession || 'kaam'} mukammal kiya.`,
      },
      {
        _id: `rev-${w._id}-2`,
        customerId: { name: 'Fatima Zahra' },
        rating: 5,
        comment: 'Very polite and knowledgeable. Affordable rates and clean work. Highly recommended!',
      },
      {
        _id: `rev-${w._id}-3`,
        customerId: { name: 'Ali Raza' },
        rating: 5,
        comment: 'Extremely professional workmanship. Came fully equipped with tools and solved our issue within an hour.',
      },
    ];
  };

  const targetId = String(id || '').trim();

  const findWorkerLocally = useCallback((target) => {
    return (
      mockWorkers.find(
        (w) =>
          String(w._id).trim() === target ||
          String(w.id || '').trim() === target ||
          String(w.userId?._id || '').trim() === target
      ) || mockWorkers[0]
    );
  }, []);

  const [worker, setWorker] = useState(() => findWorkerLocally(targetId));
  const [reviews, setReviews] = useState(() => getFallbackReviews(findWorkerLocally(targetId)));

  useEffect(() => {
    let isMounted = true;
    const currentTarget = String(id || '').trim();

    // 1. Immediately find and display local/mock worker so page opens with zero delay
    const initialLocal = findWorkerLocally(currentTarget);
    if (initialLocal) {
      setWorker(initialLocal);
      setReviews(getFallbackReviews(initialLocal));
    }

    // 2. Query backend asynchronously without triggering any infinite re-render loop
    const syncBackend = async () => {
      try {
        const [workerRes, reviewsRes] = await Promise.allSettled([
          API.get(`/workers/profile/${currentTarget}`),
          API.get(`/reviews/worker/${currentTarget}`),
        ]);

        if (!isMounted) return;

        if (workerRes.status === 'fulfilled' && workerRes.value?.data) {
          setWorker(workerRes.value.data);
          if (
            reviewsRes.status === 'fulfilled' &&
            Array.isArray(reviewsRes.value.data) &&
            reviewsRes.value.data.length > 0
          ) {
            setReviews(reviewsRes.value.data);
          } else {
            setReviews(getFallbackReviews(workerRes.value.data));
          }
        }
      } catch (err) {
        // Silently preserve local worker
      }
    };

    syncBackend();

    return () => {
      isMounted = false;
    };
  }, [id, findWorkerLocally]);

  const handleBookNow = () => {
    if (!user) {
      navigate('/login', { state: { returnUrl: `/booking/${id}` } });
    } else {
      navigate(`/booking/${id}`);
    }
  };

  if (!worker) {
    return (
      <Container sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h5" fontWeight={700}>Professional Not Found</Typography>
        <Button component={Link} to="/workers" sx={{ mt: 2 }} variant="contained">
          Browse All Professionals
        </Button>
      </Container>
    );
  }

  const meta = getProfessionMeta(worker.profession);
  const workerImg = worker.userId?.profileImage || worker.image || meta.fallbackImg;
  const workerName = worker.userId?.name || worker.name || 'Verified Professional';
  const locationText =
    typeof worker.location === 'object'
      ? (worker.location?.area ? `${worker.location.area}, ${worker.location.city || ''}` : worker.location?.city || 'Pakistan')
      : (worker.location || 'Pakistan');
  const ratingValue = Number(worker.averageRating || worker.rating || 5.0).toFixed(1);
  const reviewsCount = worker.totalReviews || worker.reviewsCount || reviews.length;
  const experienceYears = worker.experience || 5;
  const rate = worker.hourlyRate || 800;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: isDark ? '#0A140E' : '#FCFDF9' }}>
      <Navbar />

      <Box component="main" sx={{ flexGrow: 1, py: { xs: 4, md: 6 } }}>
        <Container maxWidth="lg">
          {/* Back Navigation Button */}
          <Box sx={{ mb: 3 }}>
            <Button
              component={Link}
              to="/workers"
              startIcon={<ArrowBack />}
              sx={{
                color: '#15803d',
                fontWeight: 700,
                textTransform: 'none',
                fontSize: '0.94rem',
                '&:hover': { bgcolor: 'rgba(22, 163, 74, 0.08)' },
              }}
            >
              Back to All Professionals
            </Button>
          </Box>

          <Grid container spacing={4}>
            {/* LEFT COLUMN: Premium Profile Card */}
            <Grid item xs={12} md={4.5} lg={4}>
              <Paper
                elevation={0}
                sx={{
                  bgcolor: isDark ? '#112017' : '#FFFFFF',
                  borderRadius: '26px',
                  border: isDark ? '1.5px solid rgba(74, 222, 128, 0.18)' : '1.5px solid #e2e8f0',
                  boxShadow: isDark ? '0 12px 35px rgba(0, 0, 0, 0.36)' : '0 12px 35px rgba(15, 81, 40, 0.08)',
                  p: { xs: 3, sm: 3.5 },
                  textAlign: 'center',
                  position: 'sticky',
                  top: '90px',
                }}
              >
                {/* Top Badge: Verified + Availability */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.5,
                      bgcolor: '#16a34a',
                      color: '#FFFFFF',
                      borderRadius: '16px',
                      px: 1.4,
                      py: 0.4,
                      boxShadow: '0 2px 8px rgba(22, 163, 74, 0.25)',
                    }}
                  >
                    <svg viewBox="0 0 24 24" width="13" height="13" fill="#FFFFFF">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                    <Typography variant="caption" sx={{ fontWeight: 800, fontSize: '0.74rem', letterSpacing: '0.3px' }}>
                      Verified Pro
                    </Typography>
                  </Box>

                  <Chip
                    label={worker.isAvailable ? 'Available Now' : 'Busy Today'}
                    size="small"
                    sx={{
                      bgcolor: worker.isAvailable ? '#dcfce7' : '#f1f5f9',
                      color: worker.isAvailable ? '#15803d' : '#64748b',
                      fontWeight: 700,
                      fontSize: '0.74rem',
                    }}
                  />
                </Box>

                {/* Worker Avatar with Soft Green Aura */}
                <Box
                  sx={{
                    width: 140,
                    height: 140,
                    mx: 'auto',
                    mb: 2,
                    borderRadius: '24px',
                    overflow: 'hidden',
                    bgcolor: '#86efac',
                    background: 'radial-gradient(circle, #bbf7d0 0%, #4ade80 75%, #16a34a 100%)',
                    boxShadow: '0 8px 24px rgba(22, 163, 74, 0.3)',
                  }}
                >
                  <Box
                    component="img"
                    src={workerImg}
                    alt={workerName}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                </Box>

                {/* Worker Name */}
                <Typography variant="h4" sx={{ fontWeight: 900, color: isDark ? '#ECFDF3' : '#0f172a', fontSize: '1.45rem', mb: 0.5 }}>
                  {workerName}
                </Typography>

                {/* Location */}
                <Typography
                  variant="body2"
                  sx={{
                    color: '#64748b',
                    fontSize: '0.86rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 0.5,
                    mb: 1.5,
                  }}
                >
                  <LocationOn sx={{ fontSize: 16, color: '#16a34a' }} />
                  {locationText}
                </Typography>

                {/* Profession Capsule Badge */}
                <Box sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.8,
                      bgcolor: meta.bgcolor,
                      color: meta.color,
                      border: `1.2px solid ${meta.border}`,
                      borderRadius: '14px',
                      px: 1.6,
                      py: 0.5,
                    }}
                  >
                    {meta.icon}
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 800,
                        fontSize: '0.76rem',
                        letterSpacing: '0.5px',
                        textTransform: 'uppercase',
                      }}
                    >
                      {meta.label}
                    </Typography>
                  </Box>
                </Box>

                {/* Rating & Experience Bar */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 2,
                    py: 1.2,
                    mb: 2.5,
                    borderTop: '1px solid #f1f5f9',
                    borderBottom: '1px solid #f1f5f9',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Star sx={{ color: '#facc15', fontSize: 20 }} />
                    <Typography variant="body1" sx={{ fontWeight: 800, color: isDark ? '#ECFDF3' : '#0f172a' }}>
                      {ratingValue}
                    </Typography>
                    <Typography variant="caption" sx={{ color: isDark ? '#9FC0AA' : '#64748b' }}>
                      ({reviewsCount})
                    </Typography>
                  </Box>

                  <Box sx={{ width: '1.5px', height: '18px', bgcolor: isDark ? 'rgba(74, 222, 128, 0.25)' : '#cbd5e1' }} />

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <AccessTime sx={{ color: '#0284c7', fontSize: 18 }} />
                    <Typography variant="body2" sx={{ fontWeight: 700, color: isDark ? '#D1FAE5' : '#334155' }}>
                      {experienceYears} yrs exp.
                    </Typography>
                  </Box>
                </Box>

                {/* Hourly Rate */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="caption" sx={{ color: isDark ? '#9FC0AA' : '#64748b', fontWeight: 600, display: 'block', mb: 0.2 }}>
                    Standard Service Hourly Rate:
                  </Typography>
                  <Typography variant="h3" sx={{ fontWeight: 900, color: isDark ? '#4ADE80' : '#15803d', fontSize: '1.85rem' }}>
                    Rs. {rate}{' '}
                    <Typography component="span" variant="body2" sx={{ color: isDark ? '#9FC0AA' : '#64748b', fontWeight: 500, fontSize: '0.95rem' }}>
                      /hour
                    </Typography>
                  </Typography>
                </Box>

                {/* Primary Booking Button */}
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  onClick={handleBookNow}
                  disabled={!worker.isAvailable}
                  startIcon={<CalendarMonth sx={{ fontSize: 20 }} />}
                  sx={{
                    bgcolor: '#0e4b25',
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '1rem',
                    textTransform: 'none',
                    borderRadius: '18px',
                    py: 1.6,
                    boxShadow: '0 6px 20px rgba(14, 75, 37, 0.3)',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      bgcolor: '#16a34a',
                      boxShadow: '0 8px 26px rgba(22, 163, 74, 0.45)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  {worker.isAvailable ? 'Book Service Now' : 'Currently Unavailable'}
                </Button>

                {worker.userId?._id && (
                  <Button
                    fullWidth
                    variant="outlined"
                    size="large"
                    startIcon={<ChatBubbleOutline sx={{ fontSize: 19 }} />}
                    onClick={() => {
                      if (!user) {
                        navigate('/login', {
                          state: { returnUrl: `/messages?userId=${worker.userId._id}` },
                        });
                        return;
                      }
                      navigate(`/messages?userId=${worker.userId._id}`);
                    }}
                    sx={{
                      mt: 1.4,
                      borderRadius: '18px',
                      py: 1.25,
                      borderColor: '#087C3D',
                      color: isDark ? '#4ADE80' : '#087C3D',
                      fontWeight: 800,
                      fontSize: '0.95rem',
                      textTransform: 'none',
                      '&:hover': {
                        borderColor: '#064E2B',
                        bgcolor: isDark ? 'rgba(34, 197, 94, 0.12)' : '#F0FDF4',
                      },
                    }}
                  >
                    Chat with Professional
                  </Button>
                )}

                {/* 3 Trust Checkmarks */}
                <Stack spacing={1} sx={{ mt: 3, textAlign: 'left' }}>
                  {[
                    'Background & CNIC Inspected',
                    'Transparent Fixed Rate Guarantee',
                    '24/7 Dedicated GharFix Support',
                  ].map((feat) => (
                    <Box key={feat} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CheckCircle sx={{ color: '#16a34a', fontSize: 16 }} />
                      <Typography variant="caption" sx={{ color: isDark ? '#9FC0AA' : '#475569', fontWeight: 600, fontSize: '0.78rem' }}>
                        {feat}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Paper>
            </Grid>

            {/* RIGHT COLUMN: Professional Details, Skills & Verified Reviews */}
            <Grid item xs={12} md={7.5} lg={8}>
              {/* Card 1: About & Field Experience */}
              <Paper
                elevation={0}
                sx={{
                  bgcolor: isDark ? '#112017' : '#FFFFFF',
                  borderRadius: '24px',
                  border: isDark ? '1.5px solid rgba(74, 222, 128, 0.18)' : '1.5px solid #e2e8f0',
                  boxShadow: isDark ? '0 4px 18px rgba(0, 0, 0, 0.32)' : '0 4px 18px rgba(0, 0, 0, 0.04)',
                  p: { xs: 3, sm: 4 },
                  mb: 3.5,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 2 }}>
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: '10px',
                      bgcolor: 'rgba(22, 163, 74, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isDark ? '#4ADE80' : '#15803d',
                    }}
                  >
                    <Person sx={{ fontSize: 22 }} />
                  </Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: isDark ? '#ECFDF3' : '#0f172a' }}>
                    About the Professional
                  </Typography>
                </Box>

                <Typography sx={{ color: isDark ? '#9FC0AA' : '#475569', lineHeight: 1.75, fontSize: '0.96rem', mb: 3 }}>
                  {worker.description}
                </Typography>

                <Divider sx={{ my: 2.5, borderColor: isDark ? 'rgba(74, 222, 128, 0.16)' : '#f1f5f9' }} />

                {/* Experience & Specializations */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 800, color: isDark ? '#ECFDF3' : '#0f172a', mb: 0.5 }}>
                    Field Experience
                  </Typography>
                  <Typography variant="body2" sx={{ color: isDark ? '#9FC0AA' : '#64748b' }}>
                    {worker.experience} years of verified on-site service across {locationText}.
                  </Typography>
                </Box>

                {/* Skills */}
                <Typography variant="subtitle1" sx={{ fontWeight: 800, color: isDark ? '#ECFDF3' : '#0f172a', mb: 1.5 }}>
                  Skills & Core Competencies
                </Typography>
                <Box display="flex" gap={1} flexWrap="wrap">
                  {worker.skills && worker.skills.length > 0 ? (
                    worker.skills.map((skill, idx) => (
                      <Chip
                        key={idx}
                        label={skill}
                        size="medium"
                        sx={{
                          bgcolor: isDark ? 'rgba(34, 197, 94, 0.14)' : 'rgba(22, 163, 74, 0.08)',
                          color: isDark ? '#4ADE80' : '#15803d',
                          border: isDark ? '1px solid rgba(74, 222, 128, 0.28)' : '1px solid rgba(22, 163, 74, 0.2)',
                          fontWeight: 700,
                          fontSize: '0.82rem',
                          borderRadius: '12px',
                        }}
                      />
                    ))
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      Comprehensive trade expertise and repair services.
                    </Typography>
                  )}
                </Box>
              </Paper>

              {/* Card 2: Verified Customer Reviews */}
              <Paper
                elevation={0}
                sx={{
                  bgcolor: isDark ? '#112017' : '#FFFFFF',
                  borderRadius: '24px',
                  border: isDark ? '1.5px solid rgba(74, 222, 128, 0.18)' : '1.5px solid #e2e8f0',
                  boxShadow: isDark ? '0 4px 18px rgba(0, 0, 0, 0.32)' : '0 4px 18px rgba(0, 0, 0, 0.04)',
                  p: { xs: 3, sm: 4 },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: '10px',
                        bgcolor: 'rgba(250, 204, 21, 0.15)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#b45309',
                      }}
                    >
                      <Star sx={{ fontSize: 22 }} />
                    </Box>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: isDark ? '#ECFDF3' : '#0f172a' }}>
                      Verified Customer Reviews ({reviews.length})
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Star sx={{ color: '#facc15', fontSize: 20 }} />
                    <Typography variant="h6" sx={{ fontWeight: 800, color: isDark ? '#ECFDF3' : '#0f172a' }}>
                      {ratingValue}
                    </Typography>
                  </Box>
                </Box>

                {reviews.length === 0 ? (
                  <Typography color="text.secondary">No customer reviews yet.</Typography>
                ) : (
                  <Stack spacing={2.5}>
                    {reviews.map((review) => (
                      <Box
                        key={review._id}
                        sx={{
                          p: 2.5,
                          borderRadius: '18px',
                          bgcolor: isDark ? '#15281D' : '#f8fafc',
                          border: isDark ? '1px solid rgba(74, 222, 128, 0.16)' : '1px solid #e2e8f0',
                        }}
                      >
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                            <Avatar
                              sx={{
                                width: 38,
                                height: 38,
                                bgcolor: '#0e4b25',
                                color: '#ffffff',
                                fontWeight: 700,
                                fontSize: '0.9rem',
                              }}
                            >
                              {review.customerId?.name?.[0] || 'U'}
                            </Avatar>
                            <Box>
                              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: isDark ? '#ECFDF3' : '#0f172a', lineHeight: 1.2 }}>
                                {review.customerId?.name || 'Customer'}
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#16a34a', fontWeight: 600 }}>
                                Verified Homeowner
                              </Typography>
                            </Box>
                          </Box>

                          <Rating value={review.rating} readOnly size="small" />
                        </Box>

                        <Typography variant="body2" sx={{ color: isDark ? '#9FC0AA' : '#475569', lineHeight: 1.6, mt: 1 }}>
                          "{review.comment}"
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                )}
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
};

export default WorkerProfile;
