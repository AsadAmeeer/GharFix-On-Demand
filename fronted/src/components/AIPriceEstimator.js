import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Button,
  Avatar,
  AvatarGroup,
  InputBase,
} from '@mui/material';
import {
  Search,
  NotificationsNone,
  ArrowForward,
  Bolt,
  Plumbing,
  Carpenter,
  FormatPaint,
  Star,
  VerifiedUser,
} from '@mui/icons-material';

const CATEGORIES = [
  { id: 'electrician', label: 'Electrician', icon: Bolt, color: '#D97706', bg: '#FEF3C7' },
  { id: 'plumber', label: 'Plumber', icon: Plumbing, color: '#0284C7', bg: '#E0F2FE' },
  { id: 'carpenter', label: 'Carpenter', icon: Carpenter, color: '#EA580C', bg: '#FFEDD5' },
  { id: 'painter', label: 'Painter', icon: FormatPaint, color: '#9333EA', bg: '#F3E8FF' },
];

const KEYWORD_TO_PROFESSION = [
  { profession: 'electrician', keywords: ['wire', 'switch', 'fan', 'light', 'ups', 'ac', 'electric'] },
  { profession: 'plumber', keywords: ['tap', 'leak', 'pipe', 'sink', 'water', 'plumb', 'geyser'] },
  { profession: 'carpenter', keywords: ['wood', 'door', 'cabinet', 'furniture', 'carpenter'] },
  { profession: 'painter', keywords: ['paint', 'wall', 'color', 'polish'] },
  { profession: 'mason', keywords: ['brick', 'tile', 'cement', 'mason'] },
  { profession: 'cleaner', keywords: ['clean', 'wash', 'tank', 'dust'] },
];

const detectProfession = (text) => {
  const q = (text || '').toLowerCase().trim();
  if (!q) return '';
  for (const item of KEYWORD_TO_PROFESSION) {
    if (item.keywords.some((kw) => q.includes(kw))) return item.profession;
  }
  return '';
};

const AIPriceEstimator = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const prof = detectProfession(searchText);
    navigate(prof ? `/workers?profession=${encodeURIComponent(prof)}` : '/workers');
  };

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: { xs: '340px', sm: '400px', md: '440px' },
        mx: 'auto',
        py: { xs: 1.5, md: 2 },
        px: { xs: 0.5, sm: 2 },
      }}
    >
      {/* Ambient Emerald Glow Behind Smartphone */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '92%',
          height: '86%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(56, 239, 125, 0.34) 0%, rgba(8, 124, 61, 0.16) 45%, transparent 72%)',
          filter: 'blur(24px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Top-Right Decorative Green Sparkle Rays */}
      <Box
        component="svg"
        viewBox="0 0 48 48"
        fill="none"
        sx={{
          position: 'absolute',
          top: { xs: 4, md: 10 },
          right: { xs: 8, md: 12 },
          width: 38,
          height: 38,
          zIndex: 4,
          pointerEvents: 'none',
          display: { xs: 'none', sm: 'block' },
        }}
      >
        <line x1="12" y1="30" x2="26" y2="10" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" />
        <line x1="20" y1="34" x2="38" y2="20" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" />
        <line x1="24" y1="40" x2="42" y2="34" stroke="#4ADE80" strokeWidth="3" strokeLinecap="round" />
      </Box>

      {/* FLOATING CARD 1: 100% Verified Professionals (Top-Left) */}
      <Paper
        elevation={0}
        sx={{
          display: { xs: 'none', sm: 'flex' },
          alignItems: 'center',
          gap: 1.1,
          px: 1.6,
          py: 1,
          borderRadius: '16px',
          bgcolor: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.95)',
          boxShadow: '0 14px 32px rgba(6, 78, 43, 0.24)',
          position: 'absolute',
          top: { sm: 34, md: 42 },
          left: { sm: -66, md: -84 },
          zIndex: 5,
          transform: 'rotate(-4deg)',
        }}
      >
        <Box
          sx={{
            width: 32,
            height: 32,
            borderRadius: '10px',
            bgcolor: '#DCFCE7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#087C3D',
            flexShrink: 0,
          }}
        >
          <VerifiedUser sx={{ fontSize: 19 }} />
        </Box>
        <Box>
          <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#172321', lineHeight: 1.15 }}>
            100% Verified
          </Typography>
          <Typography sx={{ fontWeight: 600, fontSize: '0.7rem', color: '#475569', lineHeight: 1.15 }}>
            Professionals
          </Typography>
        </Box>

        {/* Subtle Curved Connector Arrow */}
        <Box
          component="svg"
          viewBox="0 0 36 28"
          fill="none"
          sx={{
            position: 'absolute',
            bottom: -24,
            right: 22,
            width: 30,
            height: 24,
            pointerEvents: 'none',
          }}
        >
          <path
            d="M4 2 C8 16, 20 22, 32 22"
            stroke="#4ADE80"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="3 3"
          />
          <path
            d="M27 17 L33 22 L27 26"
            stroke="#4ADE80"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Box>
      </Paper>

      {/* FLOATING CARD 3: 10,000+ Happy Families (Bottom-Right) */}
      <Paper
        elevation={0}
        sx={{
          display: { xs: 'none', sm: 'flex' },
          alignItems: 'center',
          gap: 1.1,
          px: 1.5,
          py: 0.95,
          borderRadius: '16px',
          bgcolor: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255, 255, 255, 0.95)',
          boxShadow: '0 14px 32px rgba(6, 78, 43, 0.26)',
          position: 'absolute',
          bottom: { sm: -2, md: 2 },
          right: { sm: -14, md: -28 },
          zIndex: 5,
          transform: 'rotate(-2deg)',
        }}
      >
        <AvatarGroup
          max={3}
          sx={{
            '& .MuiAvatar-root': {
              width: 26,
              height: 26,
              fontSize: '0.7rem',
              border: '2px solid #FFFFFF',
            },
          }}
        >
          <Avatar src="/images/workers/kashif-electrician.jpg" alt="Pro 1" />
          <Avatar src="/images/workers/ghulam-plumber.jpg" alt="Pro 2" />
          <Avatar src="/images/workers/salman-carpenter.jpg" alt="Pro 3" />
        </AvatarGroup>
        <Box>
          <Typography sx={{ fontWeight: 900, fontSize: '0.84rem', color: '#172321', lineHeight: 1.1 }}>
            10,000+
          </Typography>
          <Typography sx={{ fontWeight: 600, fontSize: '0.68rem', color: '#475569', lineHeight: 1.15 }}>
            Happy Families
          </Typography>
        </Box>
      </Paper>

      {/* 3D FLOATING SMARTPHONE MOCKUP */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 2,
          width: { xs: '292px', sm: '304px', md: '312px' },
          mx: 'auto',
          borderRadius: '38px',
          p: '9px',
          background: 'linear-gradient(145deg, #27392E 0%, #0E1B13 55%, #1E3A2A 100%)',
          boxShadow:
            '0 28px 65px rgba(0, 0, 0, 0.55), 0 0 38px rgba(56, 239, 125, 0.24), inset 0 0 0 1.5px rgba(255,255,255,0.22)',
          transform: {
            xs: 'none',
            md: 'perspective(1100px) rotateY(-9deg) rotateX(3deg) rotateZ(2deg)',
          },
          transition: 'transform 0.35s ease',
          '&:hover': {
            transform: {
              xs: 'none',
              md: 'perspective(1100px) rotateY(-4deg) rotateX(1deg) rotateZ(0.5deg) translateY(-4px)',
            },
          },
        }}
      >
        {/* Inner White Phone Screen */}
        <Box
          sx={{
            bgcolor: '#FFFFFF',
            borderRadius: '30px',
            overflow: 'hidden',
            px: 1.8,
            pt: 1.2,
            pb: 1.8,
          }}
        >
          {/* Phone Top Notch / Dynamic Island */}
          <Box
            sx={{
              width: 78,
              height: 16,
              borderRadius: '999px',
              bgcolor: '#111827',
              mx: 'auto',
              mb: 1.2,
            }}
          />

          {/* App Header: GharFix Logo + Notification Bell */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.1 }}>
            <Box
              component="img"
              src="/images/gharfix-navbar-logo.png"
              alt="GharFix"
              sx={{ height: 22, width: 'auto', objectFit: 'contain' }}
            />
            <Box
              onClick={() => navigate('/workers')}
              sx={{
                position: 'relative',
                width: 28,
                height: 28,
                borderRadius: '50%',
                bgcolor: '#F4FAF6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <NotificationsNone sx={{ fontSize: 17, color: '#172321' }} />
              <Box
                sx={{
                  position: 'absolute',
                  top: 5,
                  right: 6,
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  bgcolor: '#EF4444',
                  border: '1.5px solid #FFFFFF',
                }}
              />
            </Box>
          </Box>

          {/* Personalized Welcome */}
          <Typography sx={{ fontWeight: 900, fontSize: '1rem', color: '#172321', lineHeight: 1.15 }}>
            Hello, Asad!
          </Typography>
          <Typography sx={{ fontSize: '0.72rem', color: '#64748B', fontWeight: 500, mb: 1 }}>
            What service are you looking for?
          </Typography>

          {/* Service Search Bar */}
          <Box
            component="form"
            onSubmit={handleSearchSubmit}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 0.7,
              px: 1.2,
              py: 0.55,
              borderRadius: '12px',
              bgcolor: '#F4FAF6',
              border: '1px solid rgba(8, 124, 61, 0.14)',
              mb: 1.2,
            }}
          >
            <Search sx={{ fontSize: 16, color: '#087C3D' }} />
            <InputBase
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search for services..."
              sx={{
                fontSize: '0.74rem',
                color: '#172321',
                flexGrow: 1,
                '& input': { p: 0 },
              }}
            />
          </Box>

          {/* Promotional Home-Services Banner */}
          <Box
            sx={{
              position: 'relative',
              borderRadius: '16px',
              p: 1.4,
              mb: 1.3,
              overflow: 'hidden',
              background: 'linear-gradient(135deg, #064E2B 0%, #087C3D 100%)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              minHeight: 82,
            }}
          >
            <Box sx={{ position: 'relative', zIndex: 2, maxWidth: '62%' }}>
              <Typography sx={{ fontWeight: 800, fontSize: '0.76rem', lineHeight: 1.25, mb: 0.8 }}>
                Expert Home Services Across Pakistan
              </Typography>
              <Button
                size="small"
                onClick={() => navigate('/workers')}
                endIcon={<ArrowForward sx={{ fontSize: 12 }} />}
                sx={{
                  bgcolor: '#FFFFFF',
                  color: '#064E2B',
                  fontWeight: 800,
                  fontSize: '0.66rem',
                  textTransform: 'none',
                  borderRadius: '999px',
                  px: 1.2,
                  py: 0.25,
                  minHeight: 22,
                  '&:hover': { bgcolor: '#ECFDF3' },
                }}
              >
                Book Now
              </Button>
            </Box>
            <Box
              component="img"
              src="/images/modern-villa-showcase.jpg"
              alt="Home Services"
              sx={{
                position: 'absolute',
                right: 0,
                top: 0,
                width: '46%',
                height: '100%',
                objectFit: 'cover',
                opacity: 0.9,
                WebkitMaskImage: 'linear-gradient(to right, transparent 0%, #000 35%)',
                maskImage: 'linear-gradient(to right, transparent 0%, #000 35%)',
              }}
            />
          </Box>

          {/* Popular Categories */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.8 }}>
            <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#172321' }}>
              Popular Categories
            </Typography>
            <Typography
              onClick={() => navigate('/workers')}
              sx={{
                fontWeight: 700,
                fontSize: '0.68rem',
                color: '#087C3D',
                cursor: 'pointer',
              }}
            >
              See All →
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: 0.8,
              mb: 1.3,
            }}
          >
            {CATEGORIES.map((cat) => {
              const IconComp = cat.icon;
              return (
                <Box
                  key={cat.id}
                  onClick={() => navigate(`/workers?profession=${cat.id}`)}
                  sx={{
                    cursor: 'pointer',
                    textAlign: 'center',
                    py: 0.85,
                    px: 0.3,
                    borderRadius: '12px',
                    bgcolor: '#F8FCF9',
                    border: '1px solid rgba(8, 124, 61, 0.1)',
                    transition: 'transform 0.2s ease',
                    '&:hover': { transform: 'translateY(-2px)', borderColor: '#087C3D' },
                  }}
                >
                  <Box
                    sx={{
                      width: 28,
                      height: 28,
                      borderRadius: '8px',
                      bgcolor: cat.bg,
                      color: cat.color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 0.4,
                    }}
                  >
                    <IconComp sx={{ fontSize: 16 }} />
                  </Box>
                  <Typography sx={{ fontSize: '0.62rem', fontWeight: 700, color: '#172321' }} noWrap>
                    {cat.label}
                  </Typography>
                </Box>
              );
            })}
          </Box>

          {/* Featured Professionals */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.7 }}>
            <Typography sx={{ fontWeight: 800, fontSize: '0.78rem', color: '#172321' }}>
              Featured Professionals
            </Typography>
            <Typography
              onClick={() => navigate('/workers')}
              sx={{ fontWeight: 700, fontSize: '0.68rem', color: '#087C3D', cursor: 'pointer' }}
            >
              See All →
            </Typography>
          </Box>

          <Box
            sx={{
              p: 1,
              borderRadius: '14px',
              bgcolor: '#F4FAF6',
              border: '1px solid rgba(8, 124, 61, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
              <Avatar
                src="/images/workers/kashif-electrician.jpg"
                alt="Ali Raza"
                sx={{ width: 38, height: 38, border: '2px solid #087C3D', flexShrink: 0 }}
              />
              <Box sx={{ minWidth: 0 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.35 }}>
                  <Typography sx={{ fontWeight: 800, fontSize: '0.76rem', color: '#172321' }} noWrap>
                    Ali Raza
                  </Typography>
                  <VerifiedUser sx={{ fontSize: 13, color: '#087C3D' }} />
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
                  <Star sx={{ fontSize: 12, color: '#F5B400' }} />
                  <Typography sx={{ fontSize: '0.64rem', fontWeight: 700, color: '#172321' }}>
                    4.9
                  </Typography>
                  <Typography sx={{ fontSize: '0.62rem', color: '#64748B' }}>
                    (2.1k reviews)
                  </Typography>
                </Box>
                <Typography sx={{ fontSize: '0.6rem', color: '#475569' }} noWrap>
                  10+ Years Experience
                </Typography>
              </Box>
            </Box>

            <Button
              size="small"
              variant="contained"
              onClick={() => navigate('/workers?profession=electrician')}
              sx={{
                bgcolor: '#087C3D',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: '0.64rem',
                textTransform: 'none',
                borderRadius: '999px',
                px: 1.2,
                py: 0.4,
                minWidth: 0,
                whiteSpace: 'nowrap',
                flexShrink: 0,
                '&:hover': { bgcolor: '#064E2B' },
              }}
            >
              Book Now
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Mobile-only compact trust badges row below phone */}
      <Box
        sx={{
          display: { xs: 'flex', sm: 'none' },
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: 1,
          mt: 1.5,
        }}
      >
        <Paper
          elevation={0}
          sx={{
            px: 1.2,
            py: 0.6,
            borderRadius: '999px',
            bgcolor: 'rgba(255,255,255,0.95)',
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
          }}
        >
          <VerifiedUser sx={{ fontSize: 14, color: '#087C3D' }} />
          <Typography sx={{ fontSize: '0.7rem', fontWeight: 800, color: '#172321' }}>
            100% Verified
          </Typography>
        </Paper>
        <Paper
          elevation={0}
          sx={{
            px: 1.2,
            py: 0.6,
            borderRadius: '999px',
            bgcolor: 'rgba(255,255,255,0.95)',
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
          }}
        >
          <Star sx={{ fontSize: 14, color: '#F5B400' }} />
          <Typography sx={{ fontSize: '0.7rem', fontWeight: 800, color: '#172321' }}>
            4.9/5 Rating
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default AIPriceEstimator;
