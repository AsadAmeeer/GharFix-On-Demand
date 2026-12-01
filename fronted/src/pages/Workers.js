import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Container,
  Typography,
  Grid,
  Button,
  TextField,
  MenuItem,
  Box,
  CircularProgress,
  Paper,
  InputAdornment,
  Stack,
  Pagination,
} from '@mui/material';
import {
  Search,
  LocationOn,
  Work,
  Clear,
  CheckCircle,
  VerifiedUser,
  Bolt,
  People,
  Tune,
} from '@mui/icons-material';
import API from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useThemeMode } from '../context/ThemeContext';
import { AuthSkyClouds } from '../components/AuthVisuals';
import {
  WorkersHeroHouseWatermark,
  WorkersHeroBirds,
  WorkersHeroMinarSilhouette,
  WorkersHeroBottomWaves,
} from '../components/GharFixBranding';
import AIPriceEstimator from '../components/AIPriceEstimator';
import WorkerCard from '../components/WorkerCard';
import { mockWorkers } from '../data/mockData';

const HERO_BADGE_VARIANTS = [
  {
    key: 'verified',
    icon: <VerifiedUser sx={{ color: '#16a34a', fontSize: 26 }} />,
    line1: 'Verified',
    line2: 'Professionals',
  },
  {
    key: 'reliable',
    icon: <Bolt sx={{ color: '#16a34a', fontSize: 28 }} />,
    line1: 'Fast &',
    line2: 'Reliable',
  },
  {
    key: 'pakistan',
    icon: <LocationOn sx={{ color: '#16a34a', fontSize: 27 }} />,
    line1: 'Across',
    line2: 'Pakistan',
  },
];

const professions = [
  { value: '', label: 'All Professionals' },
  { value: 'electrician', label: 'Electrician (بجلی کا کام)' },
  { value: 'plumber', label: 'Plumber (پلمبر)' },
  { value: 'carpenter', label: 'Carpenter (بڑھئی)' },
  { value: 'painter', label: 'Painter (پینٹر)' },
  { value: 'mason', label: 'Mason (راج مستری)' },
  { value: 'cleaner', label: 'Cleaner (صفائی کا عملہ)' },
];

const cities = [
  { value: '', label: 'All Cities (تمام شہر)' },
  { value: 'Lahore', label: 'Lahore' },
  { value: 'Karachi', label: 'Karachi' },
  { value: 'Islamabad', label: 'Islamabad' },
  { value: 'Rawalpindi', label: 'Rawalpindi' },
  { value: 'Multan', label: 'Multan' },
  { value: 'Faisalabad', label: 'Faisalabad' },
  { value: 'Peshawar', label: 'Peshawar' },
  { value: 'Gujranwala', label: 'Gujranwala' },
  { value: 'Sialkot', label: 'Sialkot' },
  { value: 'Quetta', label: 'Quetta' },
  { value: 'Hyderabad', label: 'Hyderabad' },
];

const Workers = () => {
  const location = useLocation();
  const { isDark } = useThemeMode();
  const queryParams = new URLSearchParams(location.search);
  const initialProfession = queryParams.get('profession') || '';
  const initialCity = queryParams.get('city') || '';

  const [workers, setWorkers] = useState(mockWorkers);
  const [loading, setLoading] = useState(false);
  const [showFilters, setShowFilters] = useState(Boolean(initialProfession || initialCity));
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState('18'); // '18', '36', 'all'
  const [filters, setFilters] = useState({
    keyword: '',
    profession: initialProfession,
    city: initialCity,
    minRate: '',
    maxRate: '',
  });

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const prof = params.get('profession') || '';
    const city = params.get('city') || '';
    setFilters((prev) => {
      if (prev.profession !== prof || prev.city !== city) {
        return { ...prev, profession: prof, city: city };
      }
      return prev;
    });
    if (prof || city) {
      setShowFilters(true);
    }
  }, [location.search]);

  const fetchWorkers = useCallback(async () => {
    setLoading(true);
    try {
      let fetchedList = [];
      try {
        const response = await API.get('/workers/workers');
        if (Array.isArray(response.data) && response.data.length > 0) {
          fetchedList = response.data;
        }
      } catch (err) {
        console.warn('Backend API request error, fallback to mock data:', err);
      }

      if (fetchedList.length >= mockWorkers.length) {
        setWorkers(fetchedList);
      } else if (fetchedList.length > 0) {
        // Merge backend workers with mockWorkers to ensure all 150 workers are available
        const existingIds = new Set(
          fetchedList.map((w) => w._id?.toString() || w.userId?._id?.toString())
        );
        const uniqueMocks = mockWorkers.filter(
          (w) =>
            !existingIds.has(w._id?.toString()) &&
            !existingIds.has(w.userId?._id?.toString())
        );
        setWorkers([...fetchedList, ...uniqueMocks]);
      } else {
        setWorkers(mockWorkers);
      }
    } catch (error) {
      setWorkers(mockWorkers);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWorkers();
  }, [fetchWorkers]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    setPage(1); // Reset to page 1 on filter change
  };

  const clearFilters = () => {
    setFilters({ keyword: '', profession: '', city: '', minRate: '', maxRate: '' });
    setPage(1);
  };

  // Filtered workers list
  const filteredWorkers = useMemo(() => {
    return workers.filter((worker) => {
      // Profession filter
      if (
        filters.profession &&
        worker.profession?.toLowerCase() !== filters.profession.toLowerCase()
      ) {
        return false;
      }
      // City filter
      if (
        filters.city &&
        worker.location?.city?.toLowerCase() !== filters.city.toLowerCase()
      ) {
        return false;
      }
      // Min Rate filter
      if (filters.minRate && Number(worker.hourlyRate) < Number(filters.minRate)) {
        return false;
      }
      // Max Rate filter
      if (filters.maxRate && Number(worker.hourlyRate) > Number(filters.maxRate)) {
        return false;
      }
      // Keyword filter (name, area, city, skills, description)
      if (filters.keyword) {
        const term = filters.keyword.toLowerCase().trim();
        const name = (worker.userId?.name || '').toLowerCase();
        const city = (worker.location?.city || '').toLowerCase();
        const area = (worker.location?.area || '').toLowerCase();
        const skills = (worker.skills || []).join(' ').toLowerCase();
        const profession = (worker.profession || '').toLowerCase();
        const desc = (worker.description || '').toLowerCase();

        const matches =
          name.includes(term) ||
          city.includes(term) ||
          area.includes(term) ||
          skills.includes(term) ||
          profession.includes(term) ||
          desc.includes(term);

        if (!matches) return false;
      }

      return true;
    });
  }, [workers, filters]);

  // Pagination calculation
  const totalCount = filteredWorkers.length;
  const isAll = pageSize === 'all' || Number(pageSize) >= totalCount;
  const effectivePageSize = isAll ? Math.max(totalCount, 1) : Number(pageSize);
  const totalPages = isAll ? 1 : Math.max(1, Math.ceil(totalCount / effectivePageSize));

  const displayedWorkers = useMemo(() => {
    if (isAll) return filteredWorkers;
    const startIndex = (page - 1) * effectivePageSize;
    return filteredWorkers.slice(startIndex, startIndex + effectivePageSize);
  }, [filteredWorkers, isAll, page, effectivePageSize]);

  const handlePageChange = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 380, behavior: 'smooth' });
  };

  const handlePageSizeChange = (newSize) => {
    setPageSize(newSize);
    setPage(1);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: isDark ? '#0A140E' : '#fbfdfc' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1 }}>
      {/* 
        WORKERS HERO BANNER SECTION
        Exact pixel-accurate reproduction of the user's reference graphic:
        - Mint green background (#f4fbf5)
        - Left & Right organic green ribbon wave swooshes
        - Decorative green dot matrices on left and right
        - Right: High-resolution cutout of the 4 Pakistani workers with Badshahi Mosque & Minar-e-Pakistan watermark & green roof canopy
        - Left: "Find a Professional", "(ماہر کاریگر تلاش کریں)", Subtitle, 3 Badges with vertical divider lines
        - Bottom: Floating Cream Search & Filter Bar
        - Results & View Mode Bar directly underneath (Showing 18 of 150... View: 18 / page | 36 / page | Show All)
      */}
      <Box
        sx={{
          position: 'relative',
          bgcolor: isDark ? '#0A140E' : '#f2faf3',
          background: isDark
            ? 'linear-gradient(135deg, #09130D 0%, #102418 50%, #0A160F 100%)'
            : 'linear-gradient(135deg, #f3faf4 0%, #e7f6ea 50%, #f2faf3 100%)',
          minHeight: { xs: 'auto', lg: 'calc(100vh - 64px)' },
          display: 'flex',
          alignItems: 'center',
          py: { xs: 5, md: 6, lg: 2 },
          pb: { xs: 10, md: 12, lg: 6 },
          overflow: 'hidden',
          borderBottom: isDark
            ? '1px solid rgba(74, 222, 128, 0.14)'
            : '1px solid rgba(20, 94, 40, 0.1)',
        }}
      >
        {/* Purely Coded Hero Backdrop Layers */}
        <AuthSkyClouds />
        <WorkersHeroHouseWatermark variant="subtle" />
        <WorkersHeroBirds />
        <WorkersHeroMinarSilhouette />
        <WorkersHeroBottomWaves variant="workers" />

        {/* Decorative Green Dot Matrix (Bottom-Left above wave) */}
        <Box
          sx={{
            position: 'absolute',
            left: { xs: '12px', md: '28px' },
            bottom: { xs: '80px', md: '105px' },
            display: { xs: 'none', sm: 'grid' },
            gridTemplateColumns: 'repeat(5, 7px)',
            gap: '8px',
            opacity: 0.45,
            zIndex: 2,
            pointerEvents: 'none',
          }}
        >
          {Array.from({ length: 20 }).map((_, i) => (
            <Box key={i} sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: '#1fa348' }} />
          ))}
        </Box>

        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 3 }}>
          {/* Top Hero Row: Left Typography & Badges + Right Visual & Pro Showcase */}
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', lg: 'row' },
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: { xs: 4, lg: 3 },
              mb: 0,
            }}
          >
            {/* Left Column: Platform Badge, Headings, Subtitle, 3 Feature Cards */}
            <Box sx={{ maxWidth: { xs: '100%', lg: '46%' }, zIndex: 5 }}>
              {/* Trust Platform Badge */}
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  bgcolor: '#e6f7ec',
                  border: '1.2px solid #bbf7d0',
                  borderRadius: '24px',
                  px: 1.8,
                  py: 0.5,
                  mb: 1.8,
                }}
              >
                <CheckCircle sx={{ color: '#16a34a', fontSize: 18 }} />
                <Typography variant="caption" fontWeight={800} color="#15803d" sx={{ fontSize: '0.84rem' }}>
                  Pakistan's Trusted Service Platform
                </Typography>
              </Box>

              <Typography
                variant="h2"
                sx={{
                  fontWeight: 900,
                  color: isDark ? '#ECFDF3' : '#0f172a',
                  fontSize: { xs: '2.4rem', sm: '3.1rem', md: '3.5rem' },
                  lineHeight: 1.08,
                  mb: 0.8,
                  letterSpacing: '-0.5px',
                }}
              >
                Find a Professional
              </Typography>

              <Typography
                sx={{
                  fontWeight: 900,
                  color: isDark ? '#4ADE80' : '#16a34a',
                  fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                  lineHeight: 1.25,
                  mb: 1.8,
                  letterSpacing: '0px',
                }}
              >
                (ماہر کاریگر تلاش کریں)
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  color: isDark ? '#9FC0AA' : '#475569',
                  fontWeight: 500,
                  fontSize: { xs: '0.98rem', md: '1.08rem' },
                  lineHeight: 1.6,
                  mb: 3,
                  maxWidth: '520px',
                }}
              >
                Connect with verified and trusted service providers across Pakistan
              </Typography>

              {/* 3 Variant-Driven White Feature Cards */}
              <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
                {HERO_BADGE_VARIANTS.map((badge) => (
                  <Box
                    key={badge.key}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.2,
                      bgcolor: isDark ? 'rgba(17, 32, 23, 0.94)' : 'rgba(255, 255, 255, 0.96)',
                      border: isDark ? '1.5px solid rgba(74, 222, 128, 0.22)' : '1.5px solid #dcfce7',
                      borderRadius: '16px',
                      px: 2,
                      py: 1,
                      boxShadow: '0 6px 18px rgba(22, 101, 52, 0.06)',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 10px 24px rgba(22, 101, 52, 0.1)',
                      },
                    }}
                  >
                    {badge.icon}
                    <Box>
                      <Typography variant="body2" fontWeight={800} color={isDark ? '#ECFDF3' : '#0f172a'} sx={{ lineHeight: 1.2 }}>
                        {badge.line1}
                      </Typography>
                      <Typography variant="body2" fontWeight={800} color={isDark ? '#ECFDF3' : '#0f172a'} sx={{ lineHeight: 1.2 }}>
                        {badge.line2}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Box>

            {/* Right Column: Edge-Blended Workers + House Visual with Overlapping Live Pro Card */}
            <Box
              sx={{
                width: { xs: '100%', lg: '55%' },
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                alignItems: 'center',
                justifyContent: { xs: 'center', lg: 'flex-end' },
                position: 'relative',
              }}
            >
              {/* Seamlessly Blended Workers + Luxury Home Visual (No Rectangular Frame) */}
              <Box
                component="img"
                src="/images/pakistani-workers-team.jpg"
                alt="Pakistani Verified Professionals"
                sx={{
                  width: { xs: '100%', sm: '85%', md: '68%', lg: '72%' },
                  height: 'auto',
                  maxHeight: { xs: '320px', md: '390px', lg: '430px' },
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  position: 'relative',
                  transform: { xs: 'none', md: 'translate(-96px, 48px)' },
                  zIndex: 3,
                  WebkitMaskImage:
                    'linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 14%, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%), linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 14%, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)',
                  WebkitMaskComposite: 'source-in',
                  maskImage:
                    'linear-gradient(to top, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 14%, rgba(0,0,0,1) 82%, rgba(0,0,0,0) 100%), linear-gradient(to right, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 14%, rgba(0,0,0,1) 86%, rgba(0,0,0,0) 100%)',
                  maskComposite: 'intersect',
                }}
              />

              {/* 3D Tilted Smartphone Mockup */}
              <Box
                sx={{
                  width: { xs: '100%', sm: '380px', md: '390px' },
                  ml: { xs: 0, md: '-70px', lg: '-85px' },
                  mt: { xs: -2, md: 0 },
                  position: 'relative',
                  zIndex: 10,
                  flexShrink: 0,
                  transform: 'scale(0.95)',
                  transformOrigin: 'center center',
                }}
              >
                <AIPriceEstimator />
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Main Content Area: Search & Filter Bar + Results Bar + Worker Cards Grid */}
      <Container sx={{ py: 5 }}>
        {/* 
          SEARCH & FILTER BAR (Moved after Hero Section)
          - Warm Cream background `#FFFDF5` with soft green border `#d4ecd5`
          - 3 Inputs (Search, Profession, City) + "More Filters" rounded button
        */}
        <Paper
          elevation={0}
          sx={{
            mb: 3,
            p: { xs: 2, sm: 2.5 },
            borderRadius: '26px',
            bgcolor: isDark ? 'rgba(17, 32, 23, 0.96)' : 'rgba(255, 255, 255, 0.96)',
            backdropFilter: 'blur(12px)',
            border: isDark ? '1.5px solid rgba(74, 222, 128, 0.18)' : '1.5px solid rgba(11, 138, 67, 0.16)',
            boxShadow: isDark ? '0 16px 38px rgba(0, 0, 0, 0.36)' : '0 16px 38px rgba(15, 45, 28, 0.08)',
            position: 'relative',
            zIndex: 10,
          }}
        >
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} alignItems="center">
            {/* Field 1: Search by Name or Skill */}
            <TextField
              fullWidth
              label="Search by Name or Skill"
              name="keyword"
              placeholder="e.g. Tariq, AC, Wiring, Lahore..."
              value={filters.keyword}
              onChange={handleFilterChange}
              InputLabelProps={{ shrink: true }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: '#087C3D' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                bgcolor: isDark ? '#0D1912' : '#F6FCF7',
                borderRadius: '16px',
                '& .MuiInputLabel-root': {
                  color: isDark ? '#9FC0AA' : '#3F5246',
                  fontWeight: 600,
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: isDark ? '#4ADE80' : '#087C3D',
                },
                '& .MuiOutlinedInput-root': {
                  borderRadius: '16px',
                  color: isDark ? '#ECFDF3' : '#17243A',
                  '& fieldset': { borderColor: isDark ? 'rgba(74, 222, 128, 0.22)' : 'rgba(11, 138, 67, 0.2)' },
                  '&:hover fieldset': { borderColor: isDark ? '#4ADE80' : '#0B8A43' },
                  '&.Mui-focused fieldset': { borderColor: isDark ? '#4ADE80' : '#087C3D', borderWidth: '1.5px' },
                },
              }}
            />

            {/* Field 2: Profession */}
            <TextField
              fullWidth
              select
              label="Profession"
              name="profession"
              value={filters.profession}
              onChange={handleFilterChange}
              InputLabelProps={{ shrink: true }}
              SelectProps={{ displayEmpty: true }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Work sx={{ color: '#087C3D' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                bgcolor: isDark ? '#0D1912' : '#F6FCF7',
                borderRadius: '16px',
                '& .MuiInputLabel-root': {
                  color: isDark ? '#9FC0AA' : '#3F5246',
                  fontWeight: 600,
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: isDark ? '#4ADE80' : '#087C3D',
                },
                '& .MuiOutlinedInput-root': {
                  borderRadius: '16px',
                  color: isDark ? '#ECFDF3' : '#17243A',
                  '& fieldset': { borderColor: isDark ? 'rgba(74, 222, 128, 0.22)' : 'rgba(11, 138, 67, 0.2)' },
                  '&:hover fieldset': { borderColor: isDark ? '#4ADE80' : '#0B8A43' },
                  '&.Mui-focused fieldset': { borderColor: isDark ? '#4ADE80' : '#087C3D', borderWidth: '1.5px' },
                },
              }}
            >
              {professions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </TextField>

            {/* Field 3: City */}
            <TextField
              fullWidth
              select
              label="City"
              name="city"
              value={filters.city}
              onChange={handleFilterChange}
              InputLabelProps={{ shrink: true }}
              SelectProps={{ displayEmpty: true }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationOn sx={{ color: '#087C3D' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                bgcolor: isDark ? '#0D1912' : '#F6FCF7',
                borderRadius: '16px',
                '& .MuiInputLabel-root': {
                  color: isDark ? '#9FC0AA' : '#3F5246',
                  fontWeight: 600,
                },
                '& .MuiInputLabel-root.Mui-focused': {
                  color: isDark ? '#4ADE80' : '#087C3D',
                },
                '& .MuiOutlinedInput-root': {
                  borderRadius: '16px',
                  color: isDark ? '#ECFDF3' : '#17243A',
                  '& fieldset': { borderColor: isDark ? 'rgba(74, 222, 128, 0.22)' : 'rgba(11, 138, 67, 0.2)' },
                  '&:hover fieldset': { borderColor: isDark ? '#4ADE80' : '#0B8A43' },
                  '&.Mui-focused fieldset': { borderColor: isDark ? '#4ADE80' : '#087C3D', borderWidth: '1.5px' },
                },
              }}
            >
              {cities.map((city) => (
                <MenuItem key={city.value} value={city.value}>
                  {city.label}
                </MenuItem>
              ))}
            </TextField>

            {/* Field 4: More Filters Button */}
            <Button
              variant="contained"
              onClick={() => setShowFilters(!showFilters)}
              startIcon={<Tune sx={{ color: '#FFFFFF', fontSize: 22 }} />}
              sx={{
                whiteSpace: 'nowrap',
                minWidth: { xs: '100%', md: '175px' },
                height: '56px',
                background: 'linear-gradient(135deg, #087C3D 0%, #0B8A43 100%)',
                color: '#FFFFFF',
                borderRadius: '16px',
                fontWeight: 800,
                textTransform: 'none',
                fontSize: '1rem',
                boxShadow: '0 8px 20px rgba(8, 124, 61, 0.28)',
                transition: 'all 0.2s ease',
                '&:hover': {
                  background: 'linear-gradient(135deg, #075B32 0%, #087C3D 100%)',
                  boxShadow: '0 10px 24px rgba(8, 124, 61, 0.36)',
                  transform: 'translateY(-1px)',
                },
              }}
            >
              {showFilters ? 'Hide Filters' : 'More Filters'}
            </Button>
          </Stack>

          {/* Expandable Advanced Filters */}
          {showFilters && (
            <Grid
              container
              spacing={2}
              sx={{ mt: 2, pt: 2, borderTop: '1px solid rgba(11, 138, 67, 0.14)' }}
            >
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Min Hourly Rate (Rs.)"
                  name="minRate"
                  type="number"
                  value={filters.minRate}
                  onChange={handleFilterChange}
                  size="small"
                  sx={{
                    bgcolor: isDark ? '#0D1912' : '#F6FCF7',
                    borderRadius: '14px',
                    '& .MuiInputLabel-root': { color: isDark ? '#9FC0AA' : '#3F5246', fontWeight: 600 },
                    '& .MuiInputLabel-root.Mui-focused': { color: isDark ? '#4ADE80' : '#087C3D' },
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '14px',
                      color: isDark ? '#ECFDF3' : '#17243A',
                      '& fieldset': { borderColor: isDark ? 'rgba(74, 222, 128, 0.22)' : 'rgba(11, 138, 67, 0.2)' },
                      '&:hover fieldset': { borderColor: isDark ? '#4ADE80' : '#0B8A43' },
                      '&.Mui-focused fieldset': { borderColor: isDark ? '#4ADE80' : '#087C3D', borderWidth: '1.5px' },
                    },
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Max Hourly Rate (Rs.)"
                  name="maxRate"
                  type="number"
                  value={filters.maxRate}
                  onChange={handleFilterChange}
                  size="small"
                  sx={{
                    bgcolor: isDark ? '#0D1912' : '#F6FCF7',
                    borderRadius: '14px',
                    '& .MuiInputLabel-root': { color: isDark ? '#9FC0AA' : '#3F5246', fontWeight: 600 },
                    '& .MuiInputLabel-root.Mui-focused': { color: isDark ? '#4ADE80' : '#087C3D' },
                    '& .MuiOutlinedInput-root': {
                      borderRadius: '14px',
                      color: isDark ? '#ECFDF3' : '#17243A',
                      '& fieldset': { borderColor: isDark ? 'rgba(74, 222, 128, 0.22)' : 'rgba(11, 138, 67, 0.2)' },
                      '&:hover fieldset': { borderColor: isDark ? '#4ADE80' : '#0B8A43' },
                      '&.Mui-focused fieldset': { borderColor: isDark ? '#4ADE80' : '#087C3D', borderWidth: '1.5px' },
                    },
                  }}
                />
              </Grid>
              <Grid
                item
                xs={12}
                md={4}
                sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
              >
                <Button
                  variant="text"
                  startIcon={<Clear />}
                  onClick={clearFilters}
                  size="small"
                  sx={{
                    fontWeight: 800,
                    color: '#087C3D',
                    borderRadius: '12px',
                    px: 1.5,
                    '&:hover': { bgcolor: 'rgba(11, 138, 67, 0.08)' },
                  }}
                >
                  Clear All Filters
                </Button>
              </Grid>
            </Grid>
          )}
        </Paper>
        {/* 
          RESULTS & VIEW MODE SELECTOR BAR
          Moved outside the hero section to sit cleanly above the worker cards grid
        */}
        <Paper
          elevation={0}
          sx={{
            mb: 4,
            p: { xs: 2, sm: 2.2 },
            px: { xs: 2.5, sm: 3.5 },
            bgcolor: isDark ? 'rgba(17, 32, 23, 0.96)' : 'rgba(255, 255, 255, 0.96)',
            border: isDark ? '1.5px solid rgba(74, 222, 128, 0.18)' : '1.5px solid rgba(11, 138, 67, 0.16)',
            borderRadius: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
            boxShadow: isDark ? '0 10px 28px rgba(0, 0, 0, 0.32)' : '0 10px 28px rgba(15, 45, 28, 0.06)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                bgcolor: isDark ? 'rgba(34, 197, 94, 0.18)' : '#E7F7EA',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isDark ? '#4ADE80' : '#087C3D',
              }}
            >
              <People sx={{ fontSize: 26, color: isDark ? '#4ADE80' : '#087C3D' }} />
            </Box>
            <Box>
              <Typography
                variant="h6"
                fontWeight={900}
                color={isDark ? '#ECFDF3' : '#17243A'}
                sx={{ fontSize: { xs: '1.05rem', sm: '1.18rem' }, lineHeight: 1.2 }}
              >
                Showing {displayedWorkers.length} of {filteredWorkers.length} Verified Professionals
              </Typography>
              <Typography variant="body2" color={isDark ? '#9FC0AA' : '#4E5D52'} sx={{ fontSize: '0.86rem', mt: 0.2 }}>
                {workers.length} active verified workers registered across 11 Pakistani cities
              </Typography>
            </Box>
          </Box>

          {/* View Mode Segmented Controls */}
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Typography variant="body2" fontWeight={700} color={isDark ? '#ECFDF3' : '#17243A'}>
              View:
            </Typography>
            <Box
              sx={{
                display: 'inline-flex',
                bgcolor: isDark ? '#0D1912' : '#F6FCF7',
                borderRadius: '18px',
                border: isDark ? '1.5px solid rgba(74, 222, 128, 0.22)' : '1.5px solid rgba(11, 138, 67, 0.18)',
                p: 0.4,
                gap: 0.5,
              }}
            >
              <Button
                size="small"
                onClick={() => handlePageSizeChange('18')}
                sx={{
                  borderRadius: '14px',
                  px: 2,
                  py: 0.5,
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  textTransform: 'none',
                  bgcolor: pageSize === '18' ? '#087C3D' : 'transparent',
                  color: pageSize === '18' ? '#FFFFFF' : isDark ? '#4ADE80' : '#087C3D',
                  '&:hover': {
                    bgcolor: pageSize === '18' ? '#075B32' : 'rgba(11, 138, 67, 0.12)',
                  },
                }}
              >
                18 / page
              </Button>
              <Button
                size="small"
                onClick={() => handlePageSizeChange('36')}
                sx={{
                  borderRadius: '14px',
                  px: 2,
                  py: 0.5,
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  textTransform: 'none',
                  bgcolor: pageSize === '36' ? '#087C3D' : 'transparent',
                  color: pageSize === '36' ? '#FFFFFF' : isDark ? '#4ADE80' : '#087C3D',
                  '&:hover': {
                    bgcolor: pageSize === '36' ? '#075B32' : 'rgba(11, 138, 67, 0.12)',
                  },
                }}
              >
                36 / page
              </Button>
              <Button
                size="small"
                onClick={() => handlePageSizeChange('all')}
                sx={{
                  borderRadius: '14px',
                  px: 2.2,
                  py: 0.5,
                  fontWeight: 800,
                  fontSize: '0.85rem',
                  textTransform: 'none',
                  bgcolor: pageSize === 'all' ? '#087C3D' : 'transparent',
                  color: pageSize === 'all' ? '#FFFFFF' : isDark ? '#4ADE80' : '#087C3D',
                  '&:hover': {
                    bgcolor: pageSize === 'all' ? '#075B32' : 'rgba(11, 138, 67, 0.08)',
                  },
                }}
              >
                Show All ({totalCount})
              </Button>
            </Box>
          </Stack>
        </Paper>

        {loading ? (
          <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
            <CircularProgress size={60} sx={{ color: '#087C3D' }} />
          </Box>
        ) : filteredWorkers.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              p: 6,
              textAlign: 'center',
              bgcolor: 'rgba(255, 255, 255, 0.96)',
              border: '1.5px solid rgba(11, 138, 67, 0.16)',
              borderRadius: '24px',
              boxShadow: '0 12px 30px rgba(15, 45, 28, 0.06)',
            }}
          >
            <Typography variant="h5" fontWeight={700} gutterBottom>
              No professionals found
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              Try adjusting your search criteria, selecting another city or clearing your filters.
            </Typography>
            <Button variant="contained" onClick={clearFilters} startIcon={<Clear />}>
              Reset Filters & Show All {workers.length} Workers
            </Button>
          </Paper>
        ) : (
          <>
            {/* Workers Cards Grid */}
            <Grid container spacing={3}>
              {displayedWorkers.map((worker) => (
                <Grid item xs={12} sm={6} md={4} key={worker._id}>
                  <WorkerCard worker={worker} />
                </Grid>
              ))}
            </Grid>

            {/* Bottom Pagination if multiple pages */}
            {!isAll && totalPages > 1 && (
              <Box display="flex" justifyContent="center" sx={{ mt: 5 }}>
                <Pagination
                  count={totalPages}
                  page={page}
                  onChange={handlePageChange}
                  color="primary"
                  size="large"
                  showFirstButton
                  showLastButton
                />
              </Box>
            )}
          </>
        )}
      </Container>
      </Box>
      <Footer />
    </Box>
  );
};

export default Workers;

