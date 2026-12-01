import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Card, Box, Typography, Button, Tooltip } from '@mui/material';
import { useThemeMode } from '../context/ThemeContext';
import {
  LocationOn,
  Star,
  AccessTime,
  CalendarMonth,
  ChevronRight,
} from '@mui/icons-material';

/**
 * Maps profession to color theme, icon, and local fallback photo
 */
export const getProfessionMeta = (prof) => {
  const p = (prof || '').toLowerCase();
  if (p.includes('elect')) {
    return {
      label: 'ELECTRICIAN',
      color: '#92400e',
      bgcolor: '#fef3c7',
      border: '#fde68a',
      fallbackImg: '/images/workers/kashif-electrician.jpg',
      icon: (
        <svg viewBox="0 0 24 24" width="13" height="13" fill="#b45309">
          <path d="M7 2v11h3v9l7-12h-4l4-8z" />
        </svg>
      ),
    };
  }
  if (p.includes('plumb')) {
    return {
      label: 'PLUMBER',
      color: '#0369a1',
      bgcolor: '#e0f2fe',
      border: '#bae6fd',
      fallbackImg: '/images/workers/ghulam-plumber.jpg',
      icon: (
        <svg viewBox="0 0 24 24" width="13" height="13" fill="#0284c7">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
        </svg>
      ),
    };
  }
  if (p.includes('carp')) {
    return {
      label: 'CARPENTER',
      color: '#9a3412',
      bgcolor: '#ffedd5',
      border: '#fed7aa',
      fallbackImg: '/images/workers/salman-carpenter.jpg',
      icon: (
        <svg viewBox="0 0 24 24" width="13" height="13" fill="#ea580c">
          <path d="M14.7 9.3 12.6 7.2l1.4-1.4a1 1 0 0 1 1.4 0l4.2 4.2a1 1 0 0 1 0 1.4l-1.4 1.4-2.1-2.1-7.8 7.8a1.5 1.5 0 0 1-2.1 0l-.7-.7a1.5 1.5 0 0 1 0-2.1l7.8-7.8z" />
        </svg>
      ),
    };
  }
  if (p.includes('paint')) {
    return {
      label: 'PAINTER',
      color: '#6b21a8',
      bgcolor: '#f3e8ff',
      border: '#e9d5ff',
      fallbackImg: '/images/services/painter.jpg',
      icon: (
        <svg viewBox="0 0 24 24" width="13" height="13" fill="#9333ea">
          <path d="M18 4V3c0-.55-.45-1-1-1H5c-.55 0-1 .45-1 1v4c0 .55.45 1 1 1h12c.55 0 1-.45 1-1V6h1v4H9v11c0 .55.45 1 1 1h2c.55 0 1-.45 1-1v-9h6c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-1z" />
        </svg>
      ),
    };
  }
  if (p.includes('mason')) {
    return {
      label: 'MASON',
      color: '#c2410c',
      bgcolor: '#ffedd5',
      border: '#fed7aa',
      fallbackImg: '/images/services/mason.jpg',
      icon: (
        <svg viewBox="0 0 24 24" width="13" height="13" fill="#ea580c">
          <path d="M19 4H5c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 2v3h-6V6h6zm-8 0v3H5V6h6zm-6 5h4v3H5v-3zm6 0h8v3h-8v-3zm8 7H5v-3h14v3z" />
        </svg>
      ),
    };
  }
  if (p.includes('clean')) {
    return {
      label: 'CLEANER',
      color: '#15803d',
      bgcolor: '#dcfce7',
      border: '#bbf7d0',
      fallbackImg: '/images/services/cleaner.jpg',
      icon: (
        <svg viewBox="0 0 24 24" width="13" height="13" fill="#16a34a">
          <path d="M19.36 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.64-4.96z" />
        </svg>
      ),
    };
  }
  return {
    label: (prof || 'SPECIALIST').toUpperCase(),
    color: '#0e4b25',
    bgcolor: '#dcfce7',
    border: '#bbf7d0',
    fallbackImg: '/images/workers/kashif-electrician.jpg',
    icon: (
      <svg viewBox="0 0 24 24" width="13" height="13" fill="#16a34a">
        <path d="M12 2L1 21h22L12 2zm0 3.99L19.53 19H4.47L12 5.99z" />
      </svg>
    ),
  };
};

/**
 * WorkerCard Component
 * Reusable, pixel-accurate profile card matching the top-rated providers reference design:
 * - Rounded square avatar with soft radiant emerald aura
 * - Verified capsule badge
 * - Worker name & location
 * - Profession capsule badge with custom color & icon
 * - Rating & experience stats row
 * - Description (clamped to 2 lines)
 * - Bold green hourly rate
 * - "Book Now" primary button & circular arrow button
 */
const WorkerCard = ({ worker }) => {
  const meta = getProfessionMeta(worker.profession);
  const initialImg = worker.userId?.profileImage || worker.image || meta.fallbackImg;
  const [imgSrc, setImgSrc] = useState(initialImg);

  useEffect(() => {
    setImgSrc(initialImg);
  }, [initialImg]);

  const workerId = worker._id || worker.id || worker.userId?._id;
  const workerName = worker.userId?.name || worker.name || 'Verified Professional';
  const locationText =
    typeof worker.location === 'object'
      ? (worker.location?.area ? `${worker.location.area}, ${worker.location.city || ''}` : worker.location?.city || 'Pakistan')
      : (worker.location || 'Pakistan');
  const ratingValue = Number(worker.averageRating || worker.rating || 5.0).toFixed(1);
  const reviewsCount = worker.totalReviews || worker.reviewsCount || 0;
  const experienceYears = worker.experience || 5;
  const rate = worker.hourlyRate || 800;
  const descriptionText =
    worker.description || 'Experienced verified professional ready to serve with guaranteed workmanship and customer satisfaction.';

  const { isDark } = useThemeMode();
  return (
    <Card
      sx={{
        height: '100%',
        bgcolor: isDark ? '#112017' : '#FFFFFF',
        borderRadius: '26px',
        border: isDark ? '1.5px solid rgba(74, 222, 128, 0.18)' : '1.5px solid #e2e8f0',
        boxShadow: '0 8px 24px rgba(15, 81, 40, 0.06)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        p: { xs: 2.2, sm: 2.6 },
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
        <Box sx={{ display: 'flex', gap: 1.8, alignItems: 'flex-start', mb: 1.8 }}>
          {/* Worker Avatar with Soft Green Aura */}
          <Box
            component={Link}
            to={`/workers/${workerId}`}
            sx={{
              width: { xs: 84, sm: 94 },
              height: { xs: 84, sm: 94 },
              borderRadius: '20px',
              overflow: 'hidden',
              flexShrink: 0,
              bgcolor: '#86efac',
              background: 'radial-gradient(circle, #bbf7d0 0%, #4ade80 75%, #16a34a 100%)',
              boxShadow: '0 4px 14px rgba(22, 163, 74, 0.25)',
              position: 'relative',
              display: 'block',
              textDecoration: 'none',
              cursor: 'pointer',
            }}
          >
            <Box
              component="img"
              src={imgSrc}
              alt={workerName}
              onError={() => setImgSrc(meta.fallbackImg)}
              className="worker-avatar-img"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                transition: 'transform 0.35s ease',
              }}
            />
          </Box>

          {/* Right Details: Verified Chip + Name + Location + Profession Chip */}
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            {/* Top Row: Verified Capsule Badge + Status */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 0.8, mb: 0.5 }}>
              {worker.isAvailable === false ? (
                <Box
                  sx={{
                    bgcolor: isDark ? '#173021' : '#f1f5f9',
                    color: isDark ? '#9FC0AA' : '#64748b',
                    borderRadius: '12px',
                    px: 1,
                    py: 0.25,
                    fontSize: '0.68rem',
                    fontWeight: 700,
                  }}
                >
                  Busy
                </Box>
              ) : null}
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

            {/* Worker Name (clickable) */}
            <Typography
              variant="h5"
              component={Link}
              to={`/workers/${workerId}`}
              sx={{
                fontWeight: 800,
                fontSize: { xs: '1.15rem', sm: '1.24rem' },
                color: isDark ? '#ECFDF3' : '#0f172a',
                lineHeight: 1.2,
                mb: 0.3,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                display: 'block',
                textDecoration: 'none',
                transition: 'color 0.2s ease',
                '&:hover': {
                  color: '#16a34a',
                },
              }}
            >
              {workerName}
            </Typography>

            {/* Location with Pin */}
            <Typography
              variant="body2"
              sx={{
                color: '#64748b',
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: 0.4,
                mb: 1,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              <LocationOn sx={{ fontSize: 15, color: '#16a34a', flexShrink: 0 }} />
              {locationText}
            </Typography>

            {/* Profession Capsule Badge */}
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 0.6,
                bgcolor: meta.bgcolor,
                color: meta.color,
                border: `1px solid ${meta.border}`,
                borderRadius: '12px',
                px: 1.1,
                py: 0.3,
              }}
            >
              {meta.icon}
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 800,
                  fontSize: '0.7rem',
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase',
                }}
              >
                {meta.label}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Rating & Experience Stats Row */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            mb: 1.4,
            py: 0.7,
            borderTop: '1px solid #f1f5f9',
            borderBottom: '1px solid #f1f5f9',
          }}
        >
          {/* Star Rating */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Star sx={{ color: '#facc15', fontSize: 17 }} />
            <Typography variant="body2" sx={{ fontWeight: 800, color: isDark ? '#ECFDF3' : '#0f172a', fontSize: '0.85rem' }}>
              {ratingValue}
            </Typography>
            <Typography variant="body2" sx={{ color: isDark ? '#9FC0AA' : '#64748b', fontSize: '0.8rem' }}>
              ({reviewsCount} reviews)
            </Typography>
          </Box>

          {/* Vertical Divider */}
          <Box sx={{ width: '1px', height: '14px', bgcolor: isDark ? 'rgba(74, 222, 128, 0.25)' : '#cbd5e1' }} />

          {/* Experience */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <AccessTime sx={{ color: '#0284c7', fontSize: 15 }} />
            <Typography variant="body2" sx={{ fontWeight: 700, color: isDark ? '#D1FAE5' : '#334155', fontSize: '0.82rem' }}>
              {experienceYears} yrs exp.
            </Typography>
          </Box>
        </Box>

        {/* Description (2 lines clamp) */}
        <Typography
          variant="body2"
          sx={{
            color: isDark ? '#9FC0AA' : '#475569',
            fontSize: '0.82rem',
            lineHeight: 1.45,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '38px',
            mb: 1.4,
          }}
        >
          {descriptionText}
        </Typography>

        {/* Hourly Rate */}
        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.5, mb: 1.4 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 900,
              color: '#15803d',
              fontSize: '1.4rem',
            }}
          >
            Rs. {rate}
          </Typography>
          <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 500, fontSize: '0.84rem' }}>
            /hour
          </Typography>
        </Box>
      </Box>

      {/* Bottom Action Row: Wide Button + Circular Arrow Button */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, pt: 1 }}>
        <Button
          fullWidth
          variant="contained"
          component={Link}
          to={`/workers/${workerId}`}
          startIcon={<CalendarMonth sx={{ fontSize: 18 }} />}
          sx={{
            bgcolor: '#0e4b25',
            color: '#FFFFFF',
            fontWeight: 700,
            fontSize: '0.86rem',
            textTransform: 'none',
            borderRadius: '16px',
            py: 1.2,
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

        {/* Circular Light-Green Arrow Button (links to full Profile) */}
        <Tooltip title="View Full Profile">
          <Box
            component={Link}
            to={`/workers/${workerId}`}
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
        </Tooltip>
      </Box>
    </Card>
  );
};

export default WorkerCard;
