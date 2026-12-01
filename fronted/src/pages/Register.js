import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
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
  MenuItem,
  Stepper,
  Step,
  StepLabel,
  Grid,
  Stack,
  Divider,
} from '@mui/material';
import {
  Person,
  Email,
  Phone,
  Lock,
  Visibility,
  VisibilityOff,
  Home as HomeIcon,
  Work,
  AttachMoney,
  Badge,
  Build,
  Shield,
  Bolt,
  PersonAdd,
  ArrowForward,
  ArrowBack,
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

const professions = [
  { value: 'electrician', label: 'Electrician (بجلی کا ماہر)' },
  { value: 'plumber', label: 'Plumber (پلمبر)' },
  { value: 'carpenter', label: 'Carpenter (بڑھئی)' },
  { value: 'painter', label: 'Painter (پینٹر)' },
  { value: 'mason', label: 'Mason (راج مستری)' },
  { value: 'cleaner', label: 'Cleaner (صفائی کا ماہر)' },
];

const cities = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Gujranwala',
  'Sialkot',
  'Hyderabad',
];

const Register = () => {
  const { isDark } = useThemeMode();
  const navigate = useNavigate();
  const { register, user } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cnic: '',
    password: '',
    confirmPassword: '',
    role: 'customer',
    profession: 'electrician',
    experience: 3,
    hourlyRate: 800,
    skills: '',
    description: '',
    address: { street: '', city: 'Lahore', pincode: '' },
  });

  const isWorker = formData.role === 'worker';
  const steps = isWorker
    ? ['Account Type', 'Skills & Rates', 'Contact Info', 'Security']
    : ['Account Type', 'Contact Info', 'Security'];

  React.useEffect(() => {
    if (user) {
      navigate(getRoleHomePath(user.role));
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData({
        ...formData,
        [parent]: { ...formData[parent], [child]: value },
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
    setError('');
  };

  const handleNext = () => {
    if (activeStep === 0) {
      if (!formData.name.trim() || !formData.email.trim()) {
        setError('Please provide both your name and email address.');
        return;
      }
    }
    if (isWorker && activeStep === 1) {
      if (!formData.profession || !formData.experience || !formData.hourlyRate) {
        setError('Please fill in your trade details, experience, and hourly rate.');
        return;
      }
    }
    setError('');
    setActiveStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setError('');
    setActiveStep((prev) => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }
    setLoading(true);
    try {
      const { confirmPassword, ...registerData } = formData;
      const data = await register(registerData);
      if (data?.pendingApproval || !data?.token) {
        setSuccessMsg(
          data?.message ||
            'Account created! Your account is pending approval by an administrator.'
        );
        return;
      }
      navigate(getRoleHomePath(data?.user?.role || formData.role));
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please check all fields.');
    } finally {
      setLoading(false);
    }
  };

  const renderFieldWithBadge = (icon, label, children) => (
    <Box sx={{ mb: 1.6 }}>
      <Typography
        sx={{
          display: 'block',
          fontWeight: 700,
          fontSize: '0.82rem',
          color: isDark ? '#ECFDF3' : '#1e293b',
          mb: 0.5,
        }}
      >
        {label}
      </Typography>
      {children}
    </Box>
  );

  const inputStyle = {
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
      py: '9px',
    },
  };

  const renderIconBadge = (icon) => (
    <InputAdornment position="start">
      <Box
        sx={{
          bgcolor: '#0f5128',
          width: 32,
          height: 32,
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mr: 0.6,
          color: '#ffffff',
        }}
      >
        {icon}
      </Box>
    </InputAdornment>
  );

  const renderStepContent = () => {
    // STEP 0: Account Type & Basic Personal Info
    if (activeStep === 0) {
      return (
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          {/* Account Type Toggle Switch */}
          <Box sx={{ mb: 3 }}>
            <Typography sx={{ fontWeight: 700, fontSize: '0.88rem', color: isDark ? '#ECFDF3' : '#1e293b', mb: 1 }}>
              Account Type / اکاؤنٹ کی قسم *
            </Typography>
            <Grid container spacing={1.5}>
              <Grid item xs={6}>
                <Button
                  fullWidth
                  variant={!isWorker ? 'contained' : 'outlined'}
                  onClick={() => {
                    setFormData({ ...formData, role: 'customer' });
                    setActiveStep(0);
                  }}
                  startIcon={<Person sx={{ fontSize: 20 }} />}
                  sx={{
                    py: 1.2,
                    borderRadius: '20px',
                    fontWeight: 800,
                    fontSize: '0.92rem',
                    textTransform: 'none',
                    bgcolor: !isWorker ? '#087C3D' : isDark ? '#15281D' : '#FFFFFF',
                    color: !isWorker ? '#FFFFFF' : isDark ? '#D1FAE5' : '#1e293b',
                    borderColor: !isWorker ? '#087C3D' : isDark ? 'rgba(74, 222, 128, 0.32)' : '#86efac',
                    boxShadow: !isWorker ? '0 4px 14px rgba(15, 81, 40, 0.3)' : 'none',
                    '&:hover': {
                      bgcolor: !isWorker ? '#075B32' : isDark ? '#1E3F2B' : '#f0fdf4',
                    },
                  }}
                >
                  Customer
                </Button>
              </Grid>
              <Grid item xs={6}>
                <Button
                  fullWidth
                  variant={isWorker ? 'contained' : 'outlined'}
                  onClick={() => {
                    setFormData({ ...formData, role: 'worker' });
                    setActiveStep(0);
                  }}
                  startIcon={<Work sx={{ fontSize: 20 }} />}
                  sx={{
                    py: 1.2,
                    borderRadius: '20px',
                    fontWeight: 800,
                    fontSize: '0.92rem',
                    textTransform: 'none',
                    bgcolor: isWorker ? '#087C3D' : isDark ? '#15281D' : '#FFFFFF',
                    color: isWorker ? '#FFFFFF' : isDark ? '#D1FAE5' : '#1e293b',
                    borderColor: isWorker ? '#087C3D' : isDark ? 'rgba(74, 222, 128, 0.32)' : '#86efac',
                    boxShadow: isWorker ? '0 4px 14px rgba(15, 81, 40, 0.3)' : 'none',
                    '&:hover': {
                      bgcolor: isWorker ? '#075B32' : isDark ? '#1E3F2B' : '#f0fdf4',
                    },
                  }}
                >
                  Worker / کاریگر
                </Button>
              </Grid>
            </Grid>
          </Box>

          {/* Full Name */}
          {renderFieldWithBadge(
            <Person sx={{ fontSize: 18 }} />,
            'Full Name *',
            <TextField
              fullWidth
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g. Kashif Chaudhry"
              InputProps={{ startAdornment: renderIconBadge(<Person sx={{ fontSize: 18 }} />) }}
              sx={inputStyle}
            />
          )}

          {/* Email Address */}
          {renderFieldWithBadge(
            <Email sx={{ fontSize: 18 }} />,
            'Email Address *',
            <TextField
              fullWidth
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="e.g. kashif@example.com"
              InputProps={{ startAdornment: renderIconBadge(<Email sx={{ fontSize: 18 }} />) }}
              sx={inputStyle}
            />
          )}

          {isWorker && (
            <Alert severity="info" sx={{ mt: 1, borderRadius: '14px', bgcolor: 'rgba(22, 163, 74, 0.08)', color: '#0f5128' }}>
              As a Service Provider, you can showcase your skills, set your hourly rate, and receive verified job bookings across Pakistan.
            </Alert>
          )}
        </Box>
      );
    }

    // STEP 1 (Worker only): Professional Trade & Rates
    if (isWorker && activeStep === 1) {
      return (
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              {renderFieldWithBadge(
                <Work sx={{ fontSize: 18 }} />,
                'Trade / Profession *',
                <TextField
                  fullWidth
                  select
                  name="profession"
                  value={formData.profession}
                  onChange={handleChange}
                  required
                  SelectProps={{
                    displayEmpty: true,
                    renderValue: (selected) => {
                      if (!selected) {
                        return (
                          <Box component="span" sx={{ color: '#64748b', fontWeight: 500 }}>
                            Select Trade / Profession
                          </Box>
                        );
                      }
                      const match = professions.find((p) => p.value === selected);
                      return match ? match.label : selected;
                    },
                  }}
                  InputProps={{ startAdornment: renderIconBadge(<Work sx={{ fontSize: 18 }} />) }}
                  sx={inputStyle}
                >
                  {professions.map((p) => (
                    <MenuItem key={p.value} value={p.value} sx={{ py: 1, fontWeight: 600 }}>
                      {p.label}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            </Grid>
            <Grid item xs={12} sm={6}>
              {renderFieldWithBadge(
                <Build sx={{ fontSize: 18 }} />,
                'Years Experience *',
                <TextField
                  fullWidth
                  name="experience"
                  type="number"
                  inputProps={{ min: 1, max: 40 }}
                  value={formData.experience}
                  onChange={handleChange}
                  required
                  InputProps={{ startAdornment: renderIconBadge(<Build sx={{ fontSize: 18 }} />) }}
                  sx={inputStyle}
                />
              )}
            </Grid>
          </Grid>

          {renderFieldWithBadge(
            <AttachMoney sx={{ fontSize: 18 }} />,
            'Hourly Rate (PKR / hour) *',
            <TextField
              fullWidth
              name="hourlyRate"
              type="number"
              inputProps={{ min: 200, step: 50 }}
              value={formData.hourlyRate}
              onChange={handleChange}
              required
              placeholder="e.g. 1000"
              InputProps={{ startAdornment: renderIconBadge(<AttachMoney sx={{ fontSize: 18 }} />) }}
              sx={inputStyle}
              helperText="Average rate: Rs. 600 - Rs. 1,500/hour"
            />
          )}

          {renderFieldWithBadge(
            <Build sx={{ fontSize: 18 }} />,
            'Specialized Skills',
            <TextField
              fullWidth
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g. AC Installation, UPS Inverters, DB Wiring"
              InputProps={{ startAdornment: renderIconBadge(<Build sx={{ fontSize: 18 }} />) }}
              sx={inputStyle}
            />
          )}

          {renderFieldWithBadge(
            null,
            'Short Bio / Experience Description',
            <TextField
              fullWidth
              multiline
              rows={2}
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Tell customers about your training and commitment to quality service..."
              sx={inputStyle}
            />
          )}
        </Box>
      );
    }

    // CONTACT & LOCATION STEP
    const isContactStep = (isWorker && activeStep === 2) || (!isWorker && activeStep === 1);
    if (isContactStep) {
      return (
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          {renderFieldWithBadge(
            <Phone sx={{ fontSize: 18 }} />,
            'Phone Number *',
            <TextField
              fullWidth
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="0300-1234567"
              InputProps={{ startAdornment: renderIconBadge(<Phone sx={{ fontSize: 18 }} />) }}
              sx={inputStyle}
            />
          )}

          {renderFieldWithBadge(
            <Badge sx={{ fontSize: 18 }} />,
            isWorker ? 'CNIC Number (Verification Required) *' : 'CNIC Number (Optional)',
            <TextField
              fullWidth
              name="cnic"
              value={formData.cnic}
              onChange={handleChange}
              required={isWorker}
              placeholder="35201-XXXXXXX-X"
              InputProps={{ startAdornment: renderIconBadge(<Badge sx={{ fontSize: 18 }} />) }}
              sx={inputStyle}
              helperText={isWorker ? 'Required for official GharFix verified green badge' : ''}
            />
          )}

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              {renderFieldWithBadge(
                <HomeIcon sx={{ fontSize: 18 }} />,
                'City *',
                <TextField
                  fullWidth
                  select
                  name="address.city"
                  value={formData.address.city}
                  onChange={handleChange}
                  required
                  SelectProps={{
                    displayEmpty: true,
                    renderValue: (selected) =>
                      selected || (
                        <Box component="span" sx={{ color: '#64748b', fontWeight: 500 }}>
                          Select City
                        </Box>
                      ),
                  }}
                  InputProps={{ startAdornment: renderIconBadge(<HomeIcon sx={{ fontSize: 18 }} />) }}
                  sx={inputStyle}
                >
                  {cities.map((city) => (
                    <MenuItem key={city} value={city} sx={{ py: 1, fontWeight: 600 }}>
                      {city}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            </Grid>
            <Grid item xs={12} sm={6}>
              {renderFieldWithBadge(
                null,
                'Postal Code',
                <TextField
                  fullWidth
                  name="address.pincode"
                  value={formData.address.pincode}
                  onChange={handleChange}
                  placeholder="e.g. 54000"
                  sx={inputStyle}
                />
              )}
            </Grid>
          </Grid>

          {renderFieldWithBadge(
            <HomeIcon sx={{ fontSize: 18 }} />,
            'Area / Street Address',
            <TextField
              fullWidth
              name="address.street"
              value={formData.address.street}
              onChange={handleChange}
              placeholder="e.g. House 14, Street 3, Gulberg III"
              InputProps={{ startAdornment: renderIconBadge(<HomeIcon sx={{ fontSize: 18 }} />) }}
              sx={inputStyle}
            />
          )}
        </Box>
      );
    }

    // FINAL STEP: Security & Password Setup
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        {renderFieldWithBadge(
          <Lock sx={{ fontSize: 18 }} />,
          'Password *',
          <TextField
            fullWidth
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="••••••••"
            InputProps={{
              startAdornment: renderIconBadge(<Lock sx={{ fontSize: 18 }} />),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" sx={{ color: '#64748b' }}>
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={inputStyle}
            helperText="Minimum 6 characters long"
          />
        )}

        {renderFieldWithBadge(
          <Lock sx={{ fontSize: 18 }} />,
          'Confirm Password *',
          <TextField
            fullWidth
            name="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            value={formData.confirmPassword}
            onChange={handleChange}
            required
            placeholder="••••••••"
            InputProps={{
              startAdornment: renderIconBadge(<Lock sx={{ fontSize: 18 }} />),
            }}
            sx={inputStyle}
          />
        )}

        <Box
          sx={{
            p: 2,
            mt: 1,
            borderRadius: '16px',
            bgcolor: 'rgba(22, 163, 74, 0.08)',
            border: '1.5px solid rgba(22, 163, 74, 0.25)',
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
          }}
        >
          <CheckCircle sx={{ color: '#16a34a', fontSize: 24, flexShrink: 0 }} />
          <Typography variant="caption" sx={{ color: '#14532d', fontWeight: 600, lineHeight: 1.4 }}>
            Bank-grade encryption: Your password is encrypted with BCrypt hash algorithms to keep your profile secure.
          </Typography>
        </Box>
      </Box>
    );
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

      {/* Main 2-Column Screen (Fitted in First Window) */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          zIndex: 5,
          py: { xs: 3, md: 0 },
          pb: { xs: 9, md: 0 },
          overflow: { xs: 'visible', md: 'hidden' },
        }}
      >
        <Container maxWidth={false} sx={{ maxWidth: '1400px', position: 'relative', zIndex: 5 }}>
          <Grid container spacing={{ xs: 3, md: 3, lg: 4 }} alignItems="center">
            {/* ========================================================= */}
            {/* LEFT COLUMN: HOUSE ROOF ICON, JOIN GHARFIX & 3 BADGES     */}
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

                {/* Main Headline */}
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
                  Join{' '}
                  <Box
                    component="span"
                    sx={{
                      color: isDark ? '#4ADE80' : '#087C3D',
                      position: 'relative',
                      display: 'inline-block',
                    }}
                  >
                    GharFix!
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
                  Create your account to connect with verified professionals across Pakistan
                </Typography>

                {/* 3 Clean Circular Trust Benefits */}
                <Stack
                  spacing={1.7}
                  sx={{
                    display: 'inline-flex',
                    textAlign: 'left',
                    pl: { md: 4, lg: 7 },
                  }}
                >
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
            {/* RIGHT COLUMN: FLOATING REGISTER CARD                     */}
            {/* ========================================================= */}
            <Grid item xs={12} md={5}>
              <Paper
                elevation={0}
                sx={{
                  maxWidth: '450px',
                  mx: 'auto',
                  p: { xs: 2.4, sm: 2.8, md: 3.2 },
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
                {/* Card Top Avatar with Flanking Lines */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 1.5,
                    mb: 1.8,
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
                    <PersonAdd sx={{ fontSize: 25, color: '#075B32' }} />
                  </Box>
                  <Box sx={{ flexGrow: 1, height: '1.5px', bgcolor: '#8BD64A', opacity: 0.55 }} />
                </Box>

                {/* Modern Stepper */}
                <Stepper
                  activeStep={activeStep}
                  sx={{
                    mb: 2.2,
                    '& .MuiStepIcon-root.Mui-active': { color: '#16a34a' },
                    '& .MuiStepIcon-root.Mui-completed': { color: '#0f5128' },
                  }}
                  alternativeLabel
                >
                  {steps.map((label) => (
                    <Step key={label}>
                      <StepLabel sx={{ '& .MuiStepLabel-label': { fontSize: '0.74rem', fontWeight: 700 } }}>
                        {label}
                      </StepLabel>
                    </Step>
                  ))}
                </Stepper>

                {error && (
                  <Alert severity="error" sx={{ mb: 3, borderRadius: '14px' }}>
                    {error}
                  </Alert>
                )}

                {successMsg && (
                  <Alert
                    severity="success"
                    sx={{ mb: 3, borderRadius: '14px' }}
                    action={
                      <Button color="inherit" size="small" component={Link} to="/login" sx={{ fontWeight: 700 }}>
                        Login
                      </Button>
                    }
                  >
                    {successMsg}
                  </Alert>
                )}

                <form onSubmit={handleSubmit}>
                  {renderStepContent()}

                  {/* Actions / Navigation Buttons */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 4 }}>
                    <Button
                      disabled={activeStep === 0}
                      onClick={handleBack}
                      startIcon={<ArrowBack sx={{ fontSize: 18 }} />}
                      sx={{
                        borderRadius: '24px',
                        px: 3,
                        py: 1.1,
                        color: isDark ? '#D1FAE5' : '#475569',
                        fontWeight: 700,
                        textTransform: 'none',
                        border: isDark ? '1.5px solid rgba(74, 222, 128, 0.28)' : '1.5px solid #cbd5e1',
                        '&:hover': {
                          bgcolor: isDark ? '#173021' : '#f8fafc',
                          borderColor: isDark ? '#4ADE80' : '#94a3b8',
                        },
                      }}
                    >
                      Back
                    </Button>

                    {activeStep === steps.length - 1 ? (
                      <Button
                        type="submit"
                        disabled={loading}
                        variant="contained"
                        size="large"
                        endIcon={<CheckCircle sx={{ fontSize: 18 }} />}
                        sx={{
                          py: 1.3,
                          px: 3.8,
                          borderRadius: '30px',
                          background: 'linear-gradient(90deg, #0b5e28 0%, #16a34a 60%, #22c55e 100%)',
                          color: '#FFFFFF',
                          fontWeight: 800,
                          fontSize: '1rem',
                          textTransform: 'none',
                          boxShadow: '0 8px 24px rgba(22, 163, 74, 0.45)',
                          '&:hover': {
                            background: 'linear-gradient(90deg, #084c20 0%, #15803d 60%, #16a34a 100%)',
                            transform: 'translateY(-2px)',
                          },
                        }}
                      >
                        {loading ? 'Registering...' : 'Create Account'}
                      </Button>
                    ) : (
                      <Button
                        onClick={handleNext}
                        variant="contained"
                        size="large"
                        endIcon={<ArrowForward sx={{ fontSize: 18 }} />}
                        sx={{
                          py: 1.3,
                          px: 4,
                          borderRadius: '30px',
                          background: 'linear-gradient(90deg, #0b5e28 0%, #16a34a 60%, #22c55e 100%)',
                          color: '#FFFFFF',
                          fontWeight: 800,
                          fontSize: '1rem',
                          textTransform: 'none',
                          boxShadow: '0 8px 24px rgba(22, 163, 74, 0.45)',
                          '&:hover': {
                            background: 'linear-gradient(90deg, #084c20 0%, #15803d 60%, #16a34a 100%)',
                            transform: 'translateY(-2px)',
                          },
                        }}
                      >
                        Next
                      </Button>
                    )}
                  </Box>
                </form>

                {/* OR Divider */}
                <Divider sx={{ my: 3 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#94a3b8',
                      fontWeight: 700,
                      fontSize: '0.82rem',
                      letterSpacing: '0.5px',
                    }}
                  >
                    OR
                  </Typography>
                </Divider>

                {/* Social Sign-Up Buttons */}
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <Button
                      fullWidth
                      variant="outlined"
                      startIcon={<GoogleBrandIcon size={18} />}
                      sx={{
                        py: 1.1,
                        borderRadius: '24px',
                        border: isDark ? '1.5px solid rgba(74, 222, 128, 0.24)' : '1.5px solid #cbd5e1',
                        color: isDark ? '#ECFDF3' : '#1e293b',
                        fontWeight: 700,
                        fontSize: '0.92rem',
                        textTransform: 'none',
                        bgcolor: isDark ? '#15281D' : '#FFFFFF',
                        '&:hover': {
                          borderColor: isDark ? '#4ADE80' : '#94a3b8',
                          bgcolor: isDark ? '#1E3F2B' : '#f8fafc',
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
                      startIcon={<FacebookBrandIcon size={18} />}
                      sx={{
                        py: 1.1,
                        borderRadius: '24px',
                        border: isDark ? '1.5px solid rgba(74, 222, 128, 0.24)' : '1.5px solid #cbd5e1',
                        color: isDark ? '#ECFDF3' : '#1e293b',
                        fontWeight: 700,
                        fontSize: '0.92rem',
                        textTransform: 'none',
                        bgcolor: isDark ? '#15281D' : '#FFFFFF',
                        '&:hover': {
                          borderColor: isDark ? '#4ADE80' : '#94a3b8',
                          bgcolor: isDark ? '#1E3F2B' : '#f8fafc',
                        },
                      }}
                    >
                      Facebook
                    </Button>
                  </Grid>
                </Grid>

                {/* Switch to Sign In Prompt */}
                <Box sx={{ mt: 3.5, textAlign: 'center' }}>
                  <Typography variant="body2" sx={{ color: '#475569', fontSize: '0.92rem' }}>
                    Already have an account?{' '}
                    <Link
                      to="/login"
                      style={{
                        color: '#16a34a',
                        fontWeight: 800,
                        textDecoration: 'none',
                      }}
                    >
                      Sign In
                    </Link>
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Multi-Layered Bottom Green Waves */}
      <AuthBottomWaves />
    </Box>
  );
};

export default Register;
