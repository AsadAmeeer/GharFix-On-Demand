import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  Container,
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  InputAdornment,
  IconButton,
  Divider,
  Stack,
  Chip,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Email,
  Lock,
  Visibility,
  VisibilityOff,
  Person,
  Shield,
  Bolt,
  Login as LoginIcon,
  Close as CloseIcon,
  CheckCircle,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { getRoleHomePath } from '../utils/rbac';
import Navbar from '../components/Navbar';
import { useThemeMode } from '../context/ThemeContext';
import {
  AuthSkyClouds,
  MinarEPakistanWatermark,
  AuthBottomWaves,
  GharFixHouseRoofIcon,
  GreenBrushUnderline,
  Support247Icon,
  GoogleBrandIcon,
  FacebookBrandIcon,
} from '../components/AuthVisuals';

/**
 * GharFix – Login Page (100% Code-Built UI & Graphics)
 * Layout & aesthetic modeled after reference:
 * - Soft mint-green sky gradient (#F1F9F2 -> #DCFCE7) with SVG clouds,
 *   Minar-e-Pakistan silhouette + birds on far right, and organic green bottom waves
 * - Lower-left blended photograph of GharFix technician & modern Pakistani home
 *   (no baked-in text or card in the image)
 * - Left panel: House roof SVG icon, "Welcome Back!" in navy + green with brush stroke,
 *   subtitle, and 3 clean circular trust badges
 * - Right panel: Pure white rounded card with circular user icon, flanking lines,
 *   ice-blue input fields with green icon squares, gradient Sign In button,
 *   Forgot Password modal, OR divider, Google/Facebook buttons, and Sign Up link
 */
const Login = () => {
  const { isDark } = useThemeMode();
  const navigate = useNavigate();
  const location = useLocation();
  const returnUrl = location.state?.returnUrl;
  const { login, user } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Forgot Password Dialog
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);

  React.useEffect(() => {
    if (user) {
      if (returnUrl) {
        navigate(returnUrl);
      } else {
        navigate(getRoleHomePath(user.role));
      }
    }
  }, [user, navigate, returnUrl]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await login(formData.email, formData.password);
      if (returnUrl) {
        navigate(returnUrl);
      } else {
        navigate(getRoleHomePath(data?.user?.role));
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    if (!forgotEmail) return;
    setForgotSent(true);
    setTimeout(() => {
      setForgotOpen(false);
      setForgotSent(false);
      setForgotEmail('');
    }, 2800);
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: { xs: 'auto', md: '100vh' },
        minHeight: '100vh',
        maxHeight: { xs: 'none', md: '100vh' },
        overflow: { xs: 'auto', md: 'hidden' },
        position: 'relative',
        background: isDark
          ? 'linear-gradient(135deg, #09130D 0%, #102418 52%, #0A160F 100%)'
          : 'linear-gradient(135deg, #F1F9F2 0%, #E6F7EA 52%, #DCFCE7 100%)',
      }}
    >
      {/* 1. Soft White Clouds in Upper Mint Sky */}
      <AuthSkyClouds />

      {/* 2. Lower-Left Blended Technician & Pakistani Home Photograph */}
      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'absolute',
          left: 0,
          bottom: 0,
          width: { md: '56%', lg: '54%' },
          height: { md: '66%', lg: '70%' },
          backgroundImage: `url('/images/auth-hero-technician-villa.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'left bottom',
          backgroundRepeat: 'no-repeat',
          pointerEvents: 'none',
          zIndex: 1,
          // Smoothly fade top and right edges into the #F1F9F2 mint background
          WebkitMaskImage:
            'linear-gradient(to top, rgba(0,0,0,1) 58%, rgba(0,0,0,0.65) 80%, rgba(0,0,0,0) 100%), linear-gradient(to right, rgba(0,0,0,1) 62%, rgba(0,0,0,0.5) 84%, rgba(0,0,0,0) 100%)',
          WebkitMaskComposite: 'source-in',
          maskImage:
            'linear-gradient(to top, rgba(0,0,0,1) 58%, rgba(0,0,0,0.65) 80%, rgba(0,0,0,0) 100%), linear-gradient(to right, rgba(0,0,0,1) 62%, rgba(0,0,0,0.5) 84%, rgba(0,0,0,0) 100%)',
          maskComposite: 'intersect',
        }}
      />

      {/* Soft Mint / Dark Twilight Readability Wash behind Left Welcome Typography */}
      <Box
        sx={{
          display: { xs: 'none', md: 'block' },
          position: 'absolute',
          inset: 0,
          background: isDark
            ? 'linear-gradient(115deg, rgba(9, 19, 13, 0.45) 0%, rgba(9, 19, 13, 0.86) 48%, #09130D 85%)'
            : 'radial-gradient(circle at 44% 19%, rgba(241, 249, 242, 0.88) 0%, rgba(241, 249, 242, 0.55) 36%, rgba(241, 249, 242, 0) 65%)',
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />

      {/* Top Navigation Bar */}
      <Box sx={{ position: 'relative', zIndex: 10, flexShrink: 0 }}>
        <Navbar />
      </Box>

      {/* 3. Right-Side Minar-e-Pakistan Skyline & Flying Birds SVG */}
      <MinarEPakistanWatermark sx={{ zIndex: 2, opacity: { xs: 0.25, md: 0.55 } }} />

      {/* 4. Main Split-Screen Auth Content (Fitted in First Window) */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 5,
          py: { xs: 3.5, md: 0 },
          pb: { xs: 9, md: 0 },
          overflow: { xs: 'visible', md: 'hidden' },
        }}
      >
        <Container maxWidth={false} sx={{ maxWidth: '1400px', position: 'relative', zIndex: 5 }}>
          <Grid container spacing={{ xs: 3, md: 3, lg: 4 }} alignItems="center">
            {/* ========================================================= */}
            {/* LEFT COLUMN: HOUSE ROOF ICON, WELCOME BACK & 3 BADGES     */}
            {/* ========================================================= */}
            <Grid item xs={12} md={7}>
              <Box
                sx={{
                  maxWidth: { xs: '470px', md: '100%' },
                  mx: { xs: 'auto', md: 0 },
                  pl: { md: '236px', lg: '288px' },
                  mt: { md: '-160px', lg: '-168px' },
                  textAlign: { xs: 'center', md: 'left' },
                }}
              >
                {/* Clickable House Roof Outline Illustration -> Home */}
                <Box
                  component={Link}
                  to="/"
                  title="Back to GharFix Home"
                  sx={{
                    mb: 0.8,
                    display: 'inline-flex',
                    transition: 'transform 0.2s ease',
                    '&:hover': { transform: 'scale(1.06)' },
                  }}
                >
                  <GharFixHouseRoofIcon size={54} color="#16a34a" />
                </Box>

                {/* Main Headline: "Welcome" Dark Navy + "Back!" Brand Green */}
                <Typography
                  variant="h1"
                  sx={{
                    fontWeight: 900,
                    fontSize: { xs: '2.3rem', sm: '2.75rem', md: '3.1rem', lg: '3.4rem' },
                    lineHeight: 1.1,
                    letterSpacing: '-1px',
                    color: isDark ? '#ECFDF3' : '#17243A',
                    mb: 1,
                  }}
                >
                  Welcome{' '}
                  <Box
                    component="span"
                    sx={{
                      color: isDark ? '#4ADE80' : '#087C3D',
                      position: 'relative',
                      display: 'inline-block',
                    }}
                  >
                    Back!
                    <Box sx={{ position: 'absolute', bottom: -5, left: 0, width: '100%' }}>
                      <GreenBrushUnderline width="100%" color={isDark ? '#4ADE80' : '#087C3D'} />
                    </Box>
                  </Box>
                </Typography>

                {/* Subtitle */}
                <Typography
                  sx={{
                    color: isDark ? '#9FC0AA' : '#334155',
                    fontWeight: 600,
                    fontSize: { xs: '0.94rem', md: '1.02rem' },
                    mb: { xs: 2.4, md: 2.8 },
                  }}
                >
                  Sign in to continue to your GharFix account
                </Typography>

                {/* 3 Clean Circular Trust Benefits (Aligned cleanly like Reference) */}
                <Stack
                  spacing={1.7}
                  sx={{
                    display: 'inline-flex',
                    textAlign: 'left',
                    pl: { md: 4, lg: 7 },
                  }}
                >
                  {/* Benefit 1 */}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.8,
                      transition: 'transform 0.2s ease',
                      '&:hover': { transform: 'translateX(4px)' },
                    }}
                  >
                    <Box
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: '50%',
                        bgcolor: isDark ? 'rgba(17, 32, 23, 0.9)' : 'rgba(220, 252, 231, 0.92)',
                        border: isDark ? '1.5px solid rgba(74, 222, 128, 0.32)' : '1.5px solid rgba(134, 239, 172, 0.9)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 4px 12px rgba(8, 124, 61, 0.12)',
                      }}
                    >
                      <Shield sx={{ color: isDark ? '#4ADE80' : '#087C3D', fontSize: 24 }} />
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', color: isDark ? '#ECFDF3' : '#17243A', lineHeight: 1.22 }}>
                        Trusted Services
                      </Typography>
                      <Typography sx={{ fontWeight: 600, fontSize: '0.84rem', color: isDark ? '#9FC0AA' : '#475569', lineHeight: 1.22 }}>
                        Across Pakistan
                      </Typography>
                    </Box>
                  </Box>

                  {/* Benefit 2 */}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.8,
                      transition: 'transform 0.2s ease',
                      '&:hover': { transform: 'translateX(4px)' },
                    }}
                  >
                    <Box
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: '50%',
                        bgcolor: isDark ? 'rgba(17, 32, 23, 0.9)' : 'rgba(220, 252, 231, 0.92)',
                        border: isDark ? '1.5px solid rgba(74, 222, 128, 0.32)' : '1.5px solid rgba(134, 239, 172, 0.9)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 4px 12px rgba(8, 124, 61, 0.12)',
                      }}
                    >
                      <Bolt sx={{ color: isDark ? '#4ADE80' : '#087C3D', fontSize: 25 }} />
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', color: isDark ? '#ECFDF3' : '#17243A', lineHeight: 1.22 }}>
                        Fast & Reliable
                      </Typography>
                      <Typography sx={{ fontWeight: 600, fontSize: '0.84rem', color: isDark ? '#9FC0AA' : '#475569', lineHeight: 1.22 }}>
                        Support
                      </Typography>
                    </Box>
                  </Box>

                  {/* Benefit 3 */}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.8,
                      transition: 'transform 0.2s ease',
                      '&:hover': { transform: 'translateX(4px)' },
                    }}
                  >
                    <Box
                      sx={{
                        width: 46,
                        height: 46,
                        borderRadius: '50%',
                        bgcolor: isDark ? 'rgba(17, 32, 23, 0.9)' : 'rgba(220, 252, 231, 0.92)',
                        border: isDark ? '1.5px solid rgba(74, 222, 128, 0.32)' : '1.5px solid rgba(134, 239, 172, 0.9)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 4px 12px rgba(8, 124, 61, 0.12)',
                      }}
                    >
                      <Support247Icon size={25} color={isDark ? '#4ADE80' : '#087C3D'} />
                    </Box>
                    <Box>
                      <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', color: isDark ? '#ECFDF3' : '#17243A', lineHeight: 1.22 }}>
                        24/7 Customer
                      </Typography>
                      <Typography sx={{ fontWeight: 600, fontSize: '0.84rem', color: isDark ? '#9FC0AA' : '#475569', lineHeight: 1.22 }}>
                        Assistance
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </Box>
            </Grid>

            {/* ========================================================= */}
            {/* RIGHT COLUMN: FLOATING WHITE AUTHENTICATION CARD          */}
            {/* ========================================================= */}
            <Grid item xs={12} md={5}>
              <Paper
                elevation={0}
                sx={{
                  width: '100%',
                  maxWidth: '435px',
                  mx: 'auto',
                  p: { xs: 2.6, sm: 3.2, md: 3.5 },
                  borderRadius: '30px',
                  bgcolor: isDark ? '#112017' : '#FFFFFF',
                  position: 'relative',
                  zIndex: 10,
                  boxShadow: isDark
                    ? '0 20px 50px rgba(0, 0, 0, 0.45)'
                    : '0 20px 50px rgba(8, 124, 61, 0.14), 0 4px 18px rgba(0, 0, 0, 0.04)',
                  border: isDark
                    ? '1.5px solid rgba(74, 222, 128, 0.2)'
                    : '1.5px solid rgba(220, 252, 231, 0.95)',
                  maxHeight: { xs: 'none', md: 'calc(100vh - 96px)' },
                  overflowY: 'auto',
                }}
              >
                {/* Top Circular Green User Icon Flanked by Horizontal Lines */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1.5,
                    mb: 2,
                  }}
                >
                  <Box sx={{ flexGrow: 1, height: '1.5px', bgcolor: '#8BD64A', opacity: 0.55 }} />
                  <Box
                    sx={{
                      width: 46,
                      height: 46,
                      borderRadius: '50%',
                      bgcolor: '#e8f7ed',
                      border: '1.8px solid #8BD64A',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 3px 10px rgba(8, 124, 61, 0.14)',
                    }}
                  >
                    <Person sx={{ fontSize: 27, color: '#075B32' }} />
                  </Box>
                  <Box sx={{ flexGrow: 1, height: '1.5px', bgcolor: '#8BD64A', opacity: 0.55 }} />
                </Box>

                {error && (
                  <Alert severity="error" sx={{ mb: 1.6, py: 0.4, borderRadius: '12px', fontSize: '0.84rem' }}>
                    {error}
                  </Alert>
                )}

                <form onSubmit={handleSubmit}>
                  {/* Field 1: Email Address */}
                  <Box sx={{ mb: 1.7 }}>
                    <Typography
                      component="label"
                      htmlFor="login-email"
                      sx={{
                        display: 'block',
                        fontWeight: 700,
                        fontSize: '0.84rem',
                        color: isDark ? '#ECFDF3' : '#17243A',
                        mb: 0.6,
                      }}
                    >
                      Email Address *
                    </Typography>
                    <TextField
                      id="login-email"
                      fullWidth
                      name="email"
                      type="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Box
                              sx={{
                                bgcolor: '#075B32',
                                width: 32,
                                height: 32,
                                borderRadius: '9px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mr: 0.7,
                              }}
                            >
                              <Email sx={{ color: '#ffffff', fontSize: 16 }} />
                            </Box>
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '14px',
                          bgcolor: isDark ? '#0D1912' : '#eef4ff',
                          fontSize: '0.9rem',
                          fontWeight: 500,
                          color: isDark ? '#ECFDF3' : '#17243A',
                          '& fieldset': { borderColor: isDark ? 'rgba(74, 222, 128, 0.22)' : '#e2e8f0', borderWidth: '1px' },
                          '&:hover fieldset': { borderColor: '#087C3D' },
                          '&.Mui-focused fieldset': { borderColor: '#087C3D', borderWidth: '2px' },
                        },
                        '& .MuiOutlinedInput-input': {
                          py: '9.5px',
                        },
                      }}
                    />
                  </Box>

                  {/* Field 2: Password */}
                  <Box sx={{ mb: 2 }}>
                    <Typography
                      component="label"
                      htmlFor="login-password"
                      sx={{
                        display: 'block',
                        fontWeight: 700,
                        fontSize: '0.84rem',
                        color: isDark ? '#ECFDF3' : '#17243A',
                        mb: 0.6,
                      }}
                    >
                      Password *
                    </Typography>
                    <TextField
                      id="login-password"
                      fullWidth
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Box
                              sx={{
                                bgcolor: '#075B32',
                                width: 32,
                                height: 32,
                                borderRadius: '9px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mr: 0.7,
                              }}
                            >
                              <Lock sx={{ color: '#ffffff', fontSize: 16 }} />
                            </Box>
                          </InputAdornment>
                        ),
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={() => setShowPassword(!showPassword)}
                              edge="end"
                              size="small"
                              sx={{ color: '#64748B' }}
                            >
                              {showPassword ? <VisibilityOff sx={{ fontSize: 19 }} /> : <Visibility sx={{ fontSize: 19 }} />}
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          borderRadius: '14px',
                          bgcolor: isDark ? '#0D1912' : '#eef4ff',
                          fontSize: '0.9rem',
                          fontWeight: 500,
                          color: isDark ? '#ECFDF3' : '#17243A',
                          '& fieldset': { borderColor: isDark ? 'rgba(74, 222, 128, 0.22)' : '#e2e8f0', borderWidth: '1px' },
                          '&:hover fieldset': { borderColor: '#087C3D' },
                          '&.Mui-focused fieldset': { borderColor: '#087C3D', borderWidth: '2px' },
                        },
                        '& .MuiOutlinedInput-input': {
                          py: '9.5px',
                        },
                      }}
                    />
                  </Box>

                  {/* Sign In Button */}
                  <Button
                    type="submit"
                    fullWidth
                    disabled={loading}
                    variant="contained"
                    startIcon={<LoginIcon sx={{ fontSize: 19 }} />}
                    sx={{
                      py: 1.15,
                      borderRadius: '28px',
                      background: 'linear-gradient(90deg, #075B32 0%, #087C3D 50%, #8BD64A 100%)',
                      color: '#FFFFFF',
                      fontWeight: 800,
                      fontSize: '0.96rem',
                      textTransform: 'none',
                      boxShadow: '0 8px 22px rgba(8, 124, 61, 0.35)',
                      transition: 'all 0.25s ease',
                      '&:hover': {
                        background: 'linear-gradient(90deg, #054625 0%, #075B32 50%, #087C3D 100%)',
                        boxShadow: '0 10px 26px rgba(8, 124, 61, 0.48)',
                        transform: 'translateY(-1.5px)',
                      },
                    }}
                  >
                    {loading ? 'Signing In...' : 'Sign In'}
                  </Button>

                  {/* Forgot Password Link */}
                  <Box sx={{ textAlign: 'right', mt: 1 }}>
                    <Typography
                      onClick={() => setForgotOpen(true)}
                      sx={{
                        color: '#087C3D',
                        fontWeight: 700,
                        fontSize: '0.82rem',
                        cursor: 'pointer',
                        display: 'inline-block',
                        '&:hover': { textDecoration: 'underline' },
                      }}
                    >
                      Forgot Password?
                    </Typography>
                  </Box>
                </form>

                {/* OR Divider */}
                <Divider sx={{ my: 1.5 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#64748B',
                      fontWeight: 700,
                      fontSize: '0.76rem',
                      letterSpacing: '0.5px',
                    }}
                  >
                    OR
                  </Typography>
                </Divider>

                {/* Social Sign-In Buttons */}
                <Grid container spacing={1.4}>
                  <Grid item xs={6}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<GoogleBrandIcon size={17} />}
                      sx={{
                        py: 0.78,
                        borderRadius: '18px',
                        border: isDark ? '1.2px solid rgba(74, 222, 128, 0.24)' : '1.2px solid #cbd5e1',
                        color: isDark ? '#ECFDF3' : '#17243A',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        textTransform: 'none',
                        bgcolor: isDark ? '#15281D' : '#FFFFFF',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          borderColor: isDark ? '#4ADE80' : '#94a3b8',
                          bgcolor: isDark ? '#1E3F2B' : '#f8fafc',
                          transform: 'translateY(-1px)',
                        },
                      }}
                    >
                      Google
                    </Button>
                  </Grid>
                  <Grid item xs={6}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<FacebookBrandIcon size={17} />}
                      sx={{
                        py: 0.78,
                        borderRadius: '18px',
                        border: isDark ? '1.2px solid rgba(74, 222, 128, 0.24)' : '1.2px solid #cbd5e1',
                        color: isDark ? '#ECFDF3' : '#17243A',
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        textTransform: 'none',
                        bgcolor: isDark ? '#15281D' : '#FFFFFF',
                        transition: 'all 0.2s ease',
                        '&:hover': {
                          borderColor: isDark ? '#4ADE80' : '#94a3b8',
                          bgcolor: isDark ? '#1E3F2B' : '#f8fafc',
                          transform: 'translateY(-1px)',
                        },
                      }}
                    >
                      Facebook
                    </Button>
                  </Grid>
                </Grid>

                {/* Bottom Link */}
                <Box sx={{ mt: 1.7, textAlign: 'center' }}>
                  <Typography variant="body2" sx={{ color: '#64748B', fontSize: '0.86rem' }}>
                    Don&apos;t have an account?{' '}
                    <Link
                      to="/register"
                      style={{
                        color: '#087C3D',
                        fontWeight: 800,
                        textDecoration: 'none',
                      }}
                    >
                      Sign Up
                    </Link>
                  </Typography>
                </Box>

                {/* Quick Demo Accounts Helper */}
                <Box
                  sx={{
                    mt: 1.5,
                    p: 1.1,
                    bgcolor: isDark ? 'rgba(34, 197, 94, 0.08)' : 'rgba(8, 124, 61, 0.05)',
                    borderRadius: '14px',
                    border: isDark
                      ? '1.2px dashed rgba(74, 222, 128, 0.35)'
                      : '1.2px dashed rgba(8, 124, 61, 0.3)',
                  }}
                >
                  <Typography
                    variant="caption"
                    fontWeight={800}
                    color={isDark ? '#86EFAC' : '#075B32'}
                    display="block"
                    sx={{ mb: 0.6, fontSize: '0.73rem' }}
                  >
                    Quick Demo Accounts (ایک کلک پر لاگ ان کریں):
                  </Typography>
                  <Stack
                    direction="row"
                    spacing={0.55}
                    alignItems="center"
                    sx={{ flexWrap: { xs: 'wrap', sm: 'nowrap' } }}
                  >
                    <Chip
                      label="🔑 Admin"
                      size="small"
                      onClick={() => setFormData({ email: 'admin@gharfix.com', password: 'password123' })}
                      sx={{
                        cursor: 'pointer',
                        fontWeight: 700,
                        fontSize: '0.69rem',
                        height: '24px',
                        '& .MuiChip-label': { px: 0.9 },
                        bgcolor: '#087C3D',
                        color: '#FFFFFF',
                        '&:hover': { bgcolor: '#075B32' },
                      }}
                    />
                    <Chip
                      label="🛡️ Sub-Admin"
                      size="small"
                      onClick={() => setFormData({ email: 'subadmin@gharfix.com', password: 'password123' })}
                      sx={{
                        cursor: 'pointer',
                        fontWeight: 700,
                        fontSize: '0.69rem',
                        height: '24px',
                        '& .MuiChip-label': { px: 0.9 },
                        bgcolor: isDark ? '#15281D' : '#FFFFFF',
                        color: isDark ? '#D1FAE5' : '#087C3D',
                        border: isDark ? '1px solid rgba(74, 222, 128, 0.35)' : '1px solid #8BD64A',
                        '&:hover': { bgcolor: isDark ? '#1E3F2B' : '#f0fdf4' },
                      }}
                    />
                    <Chip
                      label="👤 Customer"
                      size="small"
                      onClick={() => setFormData({ email: 'asad.customer@gmail.com', password: 'password123' })}
                      sx={{
                        cursor: 'pointer',
                        fontWeight: 700,
                        fontSize: '0.69rem',
                        height: '24px',
                        '& .MuiChip-label': { px: 0.9 },
                        bgcolor: isDark ? '#15281D' : '#FFFFFF',
                        color: isDark ? '#D1FAE5' : '#087C3D',
                        border: isDark ? '1px solid rgba(74, 222, 128, 0.35)' : '1px solid #8BD64A',
                        '&:hover': { bgcolor: isDark ? '#1E3F2B' : '#f0fdf4' },
                      }}
                    />
                    <Chip
                      label="🧰 Worker"
                      size="small"
                      onClick={() => setFormData({ email: 'abdullah@electrician.com', password: 'password123' })}
                      sx={{
                        cursor: 'pointer',
                        fontWeight: 700,
                        fontSize: '0.69rem',
                        height: '24px',
                        '& .MuiChip-label': { px: 0.9 },
                        bgcolor: isDark ? '#15281D' : '#FFFFFF',
                        color: isDark ? '#D1FAE5' : '#087C3D',
                        border: isDark ? '1px solid rgba(74, 222, 128, 0.35)' : '1px solid #8BD64A',
                        '&:hover': { bgcolor: isDark ? '#1E3F2B' : '#f0fdf4' },
                      }}
                    />
                  </Stack>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 5. Multi-Layered Organic Green Bottom Waves SVG */}
      <AuthBottomWaves />

      {/* Interactive Forgot Password Dialog */}
      <Dialog
        open={forgotOpen}
        onClose={() => setForgotOpen(false)}
        PaperProps={{
          sx: {
            borderRadius: '24px',
            p: 1.5,
            maxWidth: '420px',
            width: '100%',
          },
        }}
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1 }}>
          <Typography sx={{ fontWeight: 800, fontSize: '1.15rem', color: '#17243A' }}>
            Reset Your Password
          </Typography>
          <IconButton size="small" onClick={() => setForgotOpen(false)}>
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
        <form onSubmit={handleForgotSubmit}>
          <DialogContent sx={{ pt: 1 }}>
            {forgotSent ? (
              <Box sx={{ textAlign: 'center', py: 2 }}>
                <CheckCircle sx={{ color: '#087C3D', fontSize: 48, mb: 1.5 }} />
                <Typography sx={{ fontWeight: 700, color: '#17243A', mb: 0.5 }}>
                  Password Reset Link Sent!
                </Typography>
                <Typography variant="body2" sx={{ color: '#64748B' }}>
                  Please check your inbox at <strong>{forgotEmail}</strong> for instructions to reset your password.
                </Typography>
              </Box>
            ) : (
              <>
                <Typography variant="body2" sx={{ color: '#64748B', mb: 2 }}>
                  Enter your registered GharFix email address and we will send you a secure link to reset your password.
                </Typography>
                <TextField
                  fullWidth
                  type="email"
                  label="Email Address"
                  placeholder="name@example.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '14px',
                      '& fieldset': { borderColor: '#e2e8f0' },
                      '&:hover fieldset': { borderColor: '#087C3D' },
                      '&.Mui-focused fieldset': { borderColor: '#087C3D' },
                    },
                  }}
                />
              </>
            )}
          </DialogContent>
          {!forgotSent && (
            <DialogActions sx={{ px: 3, pb: 2 }}>
              <Button
                onClick={() => setForgotOpen(false)}
                sx={{ color: '#64748B', fontWeight: 600, textTransform: 'none' }}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="contained"
                sx={{
                  bgcolor: '#087C3D',
                  borderRadius: '20px',
                  px: 3,
                  fontWeight: 700,
                  textTransform: 'none',
                  '&:hover': { bgcolor: '#075B32' },
                }}
              >
                Send Reset Link
              </Button>
            </DialogActions>
          )}
        </form>
      </Dialog>
    </Box>
  );
};

export default Login;
