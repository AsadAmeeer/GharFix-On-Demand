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
  Bolt,
  People,
  Tune,
} from '@mui/icons-material';
import API from '../services/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { HeroWaveLeft, HeroWaveRight } from '../components/GharFixBranding';
import PakistanMapBackground from '../components/PakistanMapBackground';
import HeroProsShowcase from '../components/HeroProsShowcase';
import WorkerCard from '../components/WorkerCard';
import { mockWorkers } from '../data/mockData';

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
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: '#fbfdfc' }}>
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
          bgcolor: '#f2faf3',
          background: 'linear-gradient(135deg, #f5fbf6 0%, #eaf6ec 45%, #f2faf3 100%)',
          minHeight: { xs: 'auto', lg: 'calc(100vh - 64px)' },
          display: 'flex',
          alignItems: 'center',
          py: { xs: 5, md: 6, lg: 3 },
          overflow: 'hidden',
          borderBottom: '1px solid rgba(20, 94, 40, 0.1)',
        }}
      >
        {/* Authentic National Pakistani Map Watermark Background with City Hub Nodes */}
        <PakistanMapBackground opacity={0.20} />

        {/* Organic Green Wave Swoosh (Bottom Left Corner) */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: { xs: '150px', sm: '220px', md: '280px' },
            height: { xs: '90px', sm: '130px', md: '160px' },
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          <HeroWaveLeft />
        </Box>

        {/* Organic Green Wave Swoosh (Bottom Right Corner) */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: { xs: '150px', sm: '220px', md: '280px' },
            height: { xs: '90px', sm: '130px', md: '160px' },
            pointerEvents: 'none',
            zIndex: 1,
          }}
        >
          <HeroWaveRight />
        </Box>

        {/* Decorative Green Dot Matrix (Left edge) */}
        <Box
          sx={{
            position: 'absolute',
            left: { xs: '10px', md: '30px' },
            bottom: '90px',
            display: { xs: 'none', sm: 'grid' },
            gridTemplateColumns: 'repeat(4, 8px)',
            gap: '8px',
            opacity: 0.45,
            zIndex: 2,
            pointerEvents: 'none',
          }}
        >
          {Array.from({ length: 24 }).map((_, i) => (
            <Box key={i} sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: '#1fa348' }} />
          ))}
        </Box>

        {/* Decorative Green Dot Matrix (Right edge) */}
        <Box
          sx={{
            position: 'absolute',
            right: { xs: '10px', md: '30px' },
            bottom: '90px',
            display: { xs: 'none', sm: 'grid' },
            gridTemplateColumns: 'repeat(4, 8px)',
            gap: '8px',
            opacity: 0.45,
            zIndex: 2,
            pointerEvents: 'none',
          }}
        >
          {Array.from({ length: 24 }).map((_, i) => (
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
                  color: '#0f172a',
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
                  color: '#16a34a',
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
                  color: '#475569',
                  fontWeight: 500,
                  fontSize: { xs: '0.98rem', md: '1.08rem' },
                  lineHeight: 1.6,
                  mb: 3,
                  maxWidth: '520px',
                }}
              >
                Connect with verified and trusted service providers across Pakistan
              </Typography>

              {/* 3 Individual Rounded Feature Cards from Reference Image */}
              <Stack direction="row" spacing={1.5} flexWrap="wrap" useFlexGap sx={{ mb: 1 }}>
                {/* Card 1: Verified Professionals */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.2,
                    bgcolor: 'rgba(255, 255, 255, 0.95)',
                    border: '1.5px solid #dcfce7',
                    borderRadius: '16px',
                    px: 2,
                    py: 1,
                    boxShadow: '0 4px 14px rgba(22, 101, 52, 0.05)',
                  }}
                >
                  <CheckCircle sx={{ color: '#16a34a', fontSize: 28 }} />
                  <Box>
                    <Typography variant="body2" fontWeight={800} color="#0f172a" sx={{ lineHeight: 1.2 }}>
                      Verified
                    </Typography>
                    <Typography variant="body2" fontWeight={800} color="#0f172a" sx={{ lineHeight: 1.2 }}>
                      Professionals
                    </Typography>
                  </Box>
                </Box>

                {/* Card 2: Fast & Reliable */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.2,
                    bgcolor: 'rgba(255, 255, 255, 0.95)',
                    border: '1.5px solid #dcfce7',
                    borderRadius: '16px',
                    px: 2,
                    py: 1,
                    boxShadow: '0 4px 14px rgba(22, 101, 52, 0.05)',
                  }}
                >
                  <Bolt sx={{ color: '#16a34a', fontSize: 30 }} />
                  <Box>
                    <Typography variant="body2" fontWeight={800} color="#0f172a" sx={{ lineHeight: 1.2 }}>
                      Fast &
                    </Typography>
                    <Typography variant="body2" fontWeight={800} color="#0f172a" sx={{ lineHeight: 1.2 }}>
                      Reliable
                    </Typography>
                  </Box>
                </Box>

                {/* Card 3: Across Pakistan */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.2,
                    bgcolor: 'rgba(255, 255, 255, 0.95)',
                    border: '1.5px solid #dcfce7',
                    borderRadius: '16px',
                    px: 2,
                    py: 1,
                    boxShadow: '0 4px 14px rgba(22, 101, 52, 0.05)',
                  }}
                >
                  <Box
                    sx={{
                      width: 28,
                      height: 22,
                      borderRadius: '4px',
                      bgcolor: '#145e28',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#ffffff',
                      fontSize: '13px',
                      fontWeight: 900,
                    }}
                  >
                    🇵🇰
                  </Box>
                  <Box>
                    <Typography variant="body2" fontWeight={800} color="#0f172a" sx={{ lineHeight: 1.2 }}>
                      Across
                    </Typography>
                    <Typography variant="body2" fontWeight={800} color="#0f172a" sx={{ lineHeight: 1.2 }}>
                      Pakistan
                    </Typography>
                  </Box>
                </Box>
              </Stack>
            </Box>

            {/* Right Column: Clean Generated Pakistani Workers Team Visual + Live Coded Pro Card */}
            <Box
              sx={{
                width: { xs: '100%', lg: '54%' },
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
                position: 'relative',
              }}
            >
              {/* Clean Generated Pakistani Craftsmen & Modern House Visual */}
              <Box
                component="img"
                src="/images/pakistani-workers-team.jpg"
                alt="Pakistani Verified Professionals"
                sx={{
                  width: { xs: '100%', sm: '48%', md: '50%' },
                  height: 'auto',
                  maxHeight: '340px',
                  borderRadius: '24px',
                  objectFit: 'cover',
                  boxShadow: '0 16px 36px rgba(22, 101, 52, 0.12)',
                  border: '2px solid #dcfce7',
                }}
              />

              {/* 100% Coded Muhammad Tariq Live Pro Card */}
              <Box sx={{ width: { xs: '100%', sm: '52%', md: '50%' } }}>
                <HeroProsShowcase />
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
          elevation={10}
          sx={{
            mb: 3,
            p: { xs: 2, sm: 2.5 },
            borderRadius: '28px',
            bgcolor: '#FFFDF5',
            border: '2px solid #d4ecd5',
            boxShadow: '0 18px 40px rgba(20, 94, 40, 0.12)',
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
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ color: '#145e28' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                bgcolor: '#FFFFFF',
                borderRadius: '16px',
                '& .MuiOutlinedInput-root': {
                  borderRadius: '16px',
                  '& fieldset': { borderColor: '#d4ecd5' },
                  '&:hover fieldset': { borderColor: '#145e28' },
                  '&.Mui-focused fieldset': { borderColor: '#145e28' },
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
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Work sx={{ color: '#145e28' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                bgcolor: '#FFFFFF',
                borderRadius: '16px',
                '& .MuiOutlinedInput-root': {
                  borderRadius: '16px',
                  '& fieldset': { borderColor: '#d4ecd5' },
                  '&:hover fieldset': { borderColor: '#145e28' },
                  '&.Mui-focused fieldset': { borderColor: '#145e28' },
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
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationOn sx={{ color: '#145e28' }} />
                  </InputAdornment>
                ),
              }}
              sx={{
                bgcolor: '#FFFFFF',
                borderRadius: '16px',
                '& .MuiOutlinedInput-root': {
                  borderRadius: '16px',
                  '& fieldset': { borderColor: '#d4ecd5' },
                  '&:hover fieldset': { borderColor: '#145e28' },
                  '&.Mui-focused fieldset': { borderColor: '#145e28' },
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
                bgcolor: '#0f5128',
                color: '#FFFFFF',
                borderRadius: '16px',
                fontWeight: 800,
                textTransform: 'none',
                fontSize: '1rem',
                boxShadow: '0 4px 14px rgba(15, 81, 40, 0.3)',
                '&:hover': {
                  bgcolor: '#0a381c',
                  boxShadow: '0 6px 18px rgba(15, 81, 40, 0.4)',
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
              sx={{ mt: 2, pt: 2, borderTop: '1px solid #d4ecd5' }}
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
                    bgcolor: '#FFFFFF',
                    borderRadius: '12px',
                    '& .MuiOutlinedInput-root': { borderRadius: '12px' },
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
                    bgcolor: '#FFFFFF',
                    borderRadius: '12px',
                    '& .MuiOutlinedInput-root': { borderRadius: '12px' },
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
                  color="secondary"
                  sx={{ fontWeight: 800 }}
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
            bgcolor: '#f4fbf5',
            border: '1.5px solid #dcfce7',
            borderRadius: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
            boxShadow: '0 8px 24px rgba(20, 94, 40, 0.06)',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                bgcolor: '#e6f7ec',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#0f5128',
              }}
            >
              <People sx={{ fontSize: 26, color: '#0f5128' }} />
            </Box>
            <Box>
              <Typography
                variant="h6"
                fontWeight={900}
                color="#0f5128"
                sx={{ fontSize: { xs: '1.05rem', sm: '1.18rem' }, lineHeight: 1.2 }}
              >
                Showing {displayedWorkers.length} of {filteredWorkers.length} Verified Professionals
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.86rem', mt: 0.2 }}>
                {workers.length} active verified workers registered across 11 Pakistani cities
              </Typography>
            </Box>
          </Box>

          {/* View Mode Segmented Controls */}
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Typography variant="body2" fontWeight={700} color="#2d3748">
              View:
            </Typography>
            <Box
              sx={{
                display: 'inline-flex',
                bgcolor: '#FFFFFF',
                borderRadius: '18px',
                border: '1.5px solid #d4ecd5',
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
                  bgcolor: pageSize === '18' ? '#0f5128' : 'transparent',
                  color: pageSize === '18' ? '#FFFFFF' : '#0f5128',
                  '&:hover': {
                    bgcolor: pageSize === '18' ? '#0a381c' : 'rgba(20, 94, 40, 0.08)',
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
                  bgcolor: pageSize === '36' ? '#0f5128' : 'transparent',
                  color: pageSize === '36' ? '#FFFFFF' : '#0f5128',
                  '&:hover': {
                    bgcolor: pageSize === '36' ? '#0a381c' : 'rgba(20, 94, 40, 0.08)',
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
                  bgcolor: pageSize === 'all' ? '#0f5128' : 'transparent',
                  color: pageSize === 'all' ? '#FFFFFF' : '#0f5128',
                  '&:hover': {
                    bgcolor: pageSize === 'all' ? '#0a381c' : 'rgba(20, 94, 40, 0.08)',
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
            <CircularProgress size={60} />
          </Box>
        ) : filteredWorkers.length === 0 ? (
          <Paper sx={{ p: 6, textAlign: 'center', bgcolor: '#FFF9E6', borderRadius: 4 }}>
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

