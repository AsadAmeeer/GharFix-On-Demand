import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Avatar,
  AvatarGroup,
  Chip,
  keyframes,
} from '@mui/material';
import {
  VerifiedUser,
  Star,
  WorkOutline,
  CheckCircle,
  ThumbUpAlt,
  Schedule,
  TrendingUp,
  Groups,
} from '@mui/icons-material';

const floatSlow = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-6px); }
`;

const floatAlt = keyframes`
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(5px); }
`;

const PORTFOLIO_ITEMS = [
  { img: '/images/services/electrician.jpg', label: 'Electrical' },
  { img: '/images/services/plumber.jpg', label: 'Plumbing' },
  { img: '/images/services/carpenter.jpg', label: 'Carpentry' },
  { img: '/images/services/painter.jpg', label: 'Maintenance' },
];

const glassCardSx = {
  background:
    'linear-gradient(145deg, rgba(255, 255, 255, 0.96) 0%, rgba(240, 253, 244, 0.94) 100%)',
  backdropFilter: 'blur(14px)',
  WebkitBackdropFilter: 'blur(14px)',
  border: '1px solid rgba(255, 255, 255, 0.95)',
  boxShadow: '0 14px 32px rgba(6, 78, 43, 0.24), 0 0 18px rgba(56, 239, 125, 0.16)',
  borderRadius: '14px',
  color: '#172321',
};

const HeroProDashboard = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: { xs: '100%', sm: '460px', md: '490px' },
        mx: 'auto',
        py: { xs: 1, md: 3 },
        px: { xs: 0, sm: 1.5 },
      }}
    >
      {/* Subtle Green Ambient Glow Behind Showcase */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: '55%',
          transform: 'translate(-50%, -50%)',
          width: '90%',
          height: '85%',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(56, 239, 125, 0.34) 0%, rgba(8, 124, 61, 0.16) 48%, transparent 72%)',
          filter: 'blur(26px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* Decorative Orbital Light Arc + Sparkle Dots */}
      <Box
        component="svg"
        viewBox="0 0 500 380"
        fill="none"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 1,
          display: { xs: 'none', sm: 'block' },
        }}
      >
        <path
          d="M40 280 C 120 355, 390 355, 475 210"
          stroke="rgba(74, 222, 128, 0.55)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx="95" cy="70" r="2.5" fill="#4ADE80" opacity="0.85" />
        <circle cx="448" cy="112" r="3" fill="#86EFAC" opacity="0.85" />
        <circle cx="465" cy="245" r="2.2" fill="#4ADE80" opacity="0.85" />
      </Box>

      {/* FLOATING CARD 1: 100% Verified Professionals (Top-Left) */}
      <Box
        sx={{
          ...glassCardSx,
          display: { xs: 'none', sm: 'flex' },
          alignItems: 'center',
          gap: 1,
          px: 1.5,
          py: 0.9,
          position: 'absolute',
          top: { sm: -2, md: 4 },
          left: { sm: 4, md: -12 },
          zIndex: 4,
          animation: `${floatSlow} 5.2s ease-in-out infinite`,
        }}
      >
        <Box
          sx={{
            width: 30,
            height: 30,
            borderRadius: '9px',
            bgcolor: '#DCFCE7',
            border: '1px solid rgba(8, 124, 61, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#087C3D',
          }}
        >
          <VerifiedUser sx={{ fontSize: 17 }} />
        </Box>
        <Box>
          <Typography sx={{ fontWeight: 800, fontSize: '0.74rem', color: '#172321', lineHeight: 1.15 }}>
            100% Verified
          </Typography>
          <Typography sx={{ fontWeight: 600, fontSize: '0.67rem', color: '#475569', lineHeight: 1.15 }}>
            Professionals
          </Typography>
        </Box>
      </Box>

      {/* FLOATING CARD 2: 4.9/5 Customer Rating (Top-Right) */}
      <Box
        sx={{
          ...glassCardSx,
          display: { xs: 'none', sm: 'flex' },
          alignItems: 'center',
          gap: 1.1,
          px: 1.5,
          py: 0.9,
          position: 'absolute',
          top: { sm: -6, md: 0 },
          right: { sm: 0, md: -14 },
          zIndex: 4,
          animation: `${floatAlt} 5.8s ease-in-out infinite`,
        }}
      >
        <Star sx={{ fontSize: 22, color: '#F59E0B' }} />
        <Box>
          <Typography sx={{ fontWeight: 900, fontSize: '0.92rem', color: '#172321', lineHeight: 1.1 }}>
            4.9/5
          </Typography>
          <Typography sx={{ fontWeight: 600, fontSize: '0.66rem', color: '#475569', lineHeight: 1.15 }}>
            Customer Rating
          </Typography>
        </Box>
        <TrendingUp sx={{ fontSize: 19, color: '#087C3D' }} />
      </Box>

      {/* FLOATING CARD 3: 10,000+ Happy Families (Bottom-Right) */}
      <Box
        sx={{
          ...glassCardSx,
          display: { xs: 'none', sm: 'flex' },
          alignItems: 'center',
          gap: 1,
          px: 1.5,
          py: 0.9,
          position: 'absolute',
          bottom: { sm: -2, md: 6 },
          right: { sm: -4, md: -16 },
          zIndex: 4,
          animation: `${floatAlt} 6s ease-in-out infinite`,
        }}
      >
        <AvatarGroup
          max={3}
          sx={{
            '& .MuiAvatar-root': {
              width: 24,
              height: 24,
              fontSize: '0.68rem',
              border: '1.5px solid #FFFFFF',
            },
          }}
        >
          <Avatar src="/images/workers/kashif-electrician.jpg" alt="Pro 1" />
          <Avatar src="/images/workers/ghulam-plumber.jpg" alt="Pro 2" />
          <Avatar src="/images/workers/salman-carpenter.jpg" alt="Pro 3" />
        </AvatarGroup>
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
            <Groups sx={{ fontSize: 14, color: '#087C3D' }} />
            <Typography sx={{ fontWeight: 900, fontSize: '0.82rem', color: '#172321', lineHeight: 1.1 }}>
              10,000+
            </Typography>
          </Box>
          <Typography sx={{ fontWeight: 600, fontSize: '0.65rem', color: '#475569', lineHeight: 1.15 }}>
            Happy Families
          </Typography>
        </Box>
      </Box>

      {/* CENTRAL BRIGHT WHITE & MINT GLASS PROFESSIONAL DASHBOARD */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 2,
          ml: { xs: 0, md: 3 },
          p: { xs: 2, sm: 2.3 },
          borderRadius: '22px',
          background:
            'linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(244, 250, 246, 0.95) 60%, rgba(225, 247, 232, 0.93) 100%)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border: '1.5px solid rgba(255, 255, 255, 0.98)',
          boxShadow:
            '0 24px 60px rgba(6, 78, 43, 0.34), 0 0 42px rgba(56, 239, 125, 0.24)',
          color: '#172321',
          transform: {
            xs: 'none',
            md: 'perspective(1100px) rotateY(-7deg) rotateX(2deg)',
          },
          transition: 'transform 0.35s ease',
          '&:hover': {
            transform: {
              xs: 'none',
              md: 'perspective(1100px) rotateY(-3deg) rotateX(1deg) translateY(-3px)',
            },
          },
        }}
      >
        {/* Top Profile Section */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1.5, mb: 1.8 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{ position: 'relative' }}>
              <Avatar
                src="/images/workers/kashif-electrician.jpg"
                alt="Ali Raza"
                sx={{
                  width: 60,
                  height: 60,
                  border: '2.5px solid #087C3D',
                  boxShadow: '0 4px 14px rgba(8, 124, 61, 0.25)',
                }}
              />
              <CheckCircle
                sx={{
                  position: 'absolute',
                  bottom: -2,
                  right: -2,
                  fontSize: 18,
                  color: '#087C3D',
                  bgcolor: '#FFFFFF',
                  borderRadius: '50%',
                }}
              />
            </Box>

            <Box>
              <Typography
                onClick={() => navigate('/workers?profession=electrician')}
                sx={{
                  fontWeight: 800,
                  fontSize: '1.08rem',
                  color: '#172321',
                  lineHeight: 1.15,
                  cursor: 'pointer',
                  '&:hover': { color: '#087C3D' },
                }}
              >
                Ali Raza
              </Typography>
              <Typography sx={{ fontSize: '0.78rem', color: '#087C3D', fontWeight: 700, mb: 0.35 }}>
                Electrician
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.45 }}>
                <Star sx={{ fontSize: 14, color: '#F59E0B' }} />
                <Typography sx={{ fontSize: '0.75rem', fontWeight: 800, color: '#172321' }}>
                  4.9
                </Typography>
                <Typography sx={{ fontSize: '0.72rem', color: '#64748B' }}>
                  (1.2k reviews)
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.45, mt: 0.25 }}>
                <WorkOutline sx={{ fontSize: 13, color: '#087C3D' }} />
                <Typography sx={{ fontSize: '0.72rem', color: '#475569', fontWeight: 600 }}>
                  10+ Years Experience
                </Typography>
              </Box>
            </Box>
          </Box>

          <Chip
            icon={<CheckCircle sx={{ fontSize: '14px !important', color: '#FFFFFF !important' }} />}
            label="Verified"
            size="small"
            sx={{
              bgcolor: '#087C3D',
              color: '#FFFFFF',
              fontWeight: 800,
              fontSize: '0.72rem',
            }}
          />
        </Box>

        {/* Portfolio Preview Strip */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Typography sx={{ fontWeight: 800, fontSize: '0.84rem', color: '#172321' }}>
            Portfolio
          </Typography>
          <Typography
            onClick={() => navigate('/workers')}
            sx={{
              fontWeight: 700,
              fontSize: '0.74rem',
              color: '#087C3D',
              cursor: 'pointer',
              '&:hover': { textDecoration: 'underline' },
            }}
          >
            View All &rarr;
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: 0.9,
            mb: 1.8,
          }}
        >
          {PORTFOLIO_ITEMS.map((item) => (
            <Box
              key={item.label}
              onClick={() => navigate('/workers')}
              sx={{
                cursor: 'pointer',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid rgba(8, 124, 61, 0.18)',
                position: 'relative',
                height: { xs: 54, sm: 62 },
                transition: 'transform 0.2s ease, border-color 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  borderColor: '#087C3D',
                },
              }}
            >
              <Box
                component="img"
                src={item.img}
                alt={item.label}
                sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(6, 78, 43, 0.82) 0%, transparent 55%)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  p: 0.45,
                }}
              >
                <Typography sx={{ fontSize: '0.58rem', fontWeight: 700, color: '#FFFFFF', lineHeight: 1 }} noWrap>
                  {item.label}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

        {/* Bottom 3 Stats Tiles */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: 1,
          }}
        >
          <Box
            sx={{
              p: 1,
              borderRadius: '12px',
              bgcolor: '#FFFFFF',
              border: '1px solid rgba(8, 124, 61, 0.14)',
              boxShadow: '0 4px 12px rgba(8, 124, 61, 0.06)',
              textAlign: 'center',
            }}
          >
            <CheckCircle sx={{ fontSize: 16, color: '#087C3D', mb: 0.2 }} />
            <Typography sx={{ fontWeight: 900, fontSize: '0.88rem', color: '#172321', lineHeight: 1.1 }}>
              100+
            </Typography>
            <Typography sx={{ fontSize: '0.62rem', color: '#475569', fontWeight: 600 }}>
              Completed Jobs
            </Typography>
          </Box>

          <Box
            sx={{
              p: 1,
              borderRadius: '12px',
              bgcolor: '#FFFFFF',
              border: '1px solid rgba(8, 124, 61, 0.14)',
              boxShadow: '0 4px 12px rgba(8, 124, 61, 0.06)',
              textAlign: 'center',
            }}
          >
            <ThumbUpAlt sx={{ fontSize: 16, color: '#087C3D', mb: 0.2 }} />
            <Typography sx={{ fontWeight: 900, fontSize: '0.88rem', color: '#172321', lineHeight: 1.1 }}>
              98%
            </Typography>
            <Typography sx={{ fontSize: '0.62rem', color: '#475569', fontWeight: 600 }}>
              Satisfaction
            </Typography>
          </Box>

          <Box
            sx={{
              p: 1,
              borderRadius: '12px',
              bgcolor: '#FFFFFF',
              border: '1px solid rgba(8, 124, 61, 0.14)',
              boxShadow: '0 4px 12px rgba(8, 124, 61, 0.06)',
              textAlign: 'center',
            }}
          >
            <Schedule sx={{ fontSize: 16, color: '#087C3D', mb: 0.2 }} />
            <Typography sx={{ fontWeight: 900, fontSize: '0.82rem', color: '#172321', lineHeight: 1.1 }}>
              Within
            </Typography>
            <Typography sx={{ fontSize: '0.62rem', color: '#475569', fontWeight: 600 }}>
              2 Hours
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Mobile Compact Floating Summary Chips */}
      <Box
        sx={{
          display: { xs: 'grid', sm: 'none' },
          gridTemplateColumns: '1fr 1fr',
          gap: 1,
          mt: 1.5,
        }}
      >
        <Box sx={{ ...glassCardSx, p: 1, display: 'flex', alignItems: 'center', gap: 0.8 }}>
          <VerifiedUser sx={{ fontSize: 16, color: '#087C3D' }} />
          <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, color: '#172321' }}>100% Verified</Typography>
        </Box>
        <Box sx={{ ...glassCardSx, p: 1, display: 'flex', alignItems: 'center', gap: 0.8 }}>
          <Star sx={{ fontSize: 16, color: '#F59E0B' }} />
          <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, color: '#172321' }}>4.9/5 Rating</Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default HeroProDashboard;
