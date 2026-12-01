import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Stack,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  useTheme,
  Divider,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard,
  BookOnline,
  Login,
  PersonAdd,
  Logout,
  Person,
  Info as InfoIcon,
  People,
  Home as HomeIcon,
  ChatBubbleOutline,
  Close as CloseIcon,
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useThemeMode } from '../context/ThemeContext';
import { ROLES, getRoleHomePath, isAnyAdminRole } from '../utils/rbac';
import ThemeToggleButton from './ThemeToggleButton';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { isDark } = useThemeMode();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    handleMenuClose();
  };

  const handleLogoClick = () => {
    if (user) {
      navigate(getRoleHomePath(user.role));
    } else {
      navigate('/');
    }
  };

  const isItemActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  // Role-based navbar links:
  // - Admin: Admin Portal, About Us
  // - Worker: Worker Dashboard, Job Requests, About Us (no customer Find Workers page)
  // - Customer: Dashboard, Find Workers, My Bookings, About Us
  // - Guest: Home, Find Workers, About Us
  const mainNavItems = user
    ? isAnyAdminRole(user.role)
      ? [
          {
            label: user.role === ROLES.SUB_ADMIN ? 'Sub-Admin Portal' : 'Admin Portal',
            path: getRoleHomePath(user.role),
            icon: <Person />,
          },
          { label: 'About Us', path: '/about', icon: <InfoIcon /> },
        ]
      : user.role === ROLES.WORKER
      ? [
          { label: 'Worker Dashboard', path: getRoleHomePath(ROLES.WORKER), icon: <Dashboard /> },
          { label: 'Job Requests', path: '/my-bookings', icon: <BookOnline /> },
          { label: 'About Us', path: '/about', icon: <InfoIcon /> },
        ]
      : [
          { label: 'Dashboard', path: getRoleHomePath(ROLES.CUSTOMER), icon: <Dashboard /> },
          { label: 'Find Workers', path: '/workers', icon: <People /> },
          { label: 'My Bookings', path: '/my-bookings', icon: <BookOnline /> },
          { label: 'About Us', path: '/about', icon: <InfoIcon /> },
        ]
    : [
        { label: 'Home', path: '/', icon: <HomeIcon /> },
        { label: 'Find Workers', path: '/workers', icon: <People /> },
        { label: 'About Us', path: '/about', icon: <InfoIcon /> },
      ];

  // Full items for mobile drawer
  const drawerNavItems =
    user && !isAnyAdminRole(user.role)
      ? [
          ...mainNavItems,
          { label: 'Messages', path: '/messages', icon: <ChatBubbleOutline /> },
        ]
      : [...mainNavItems];

  const drawerContent = (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        p: 2,
        display: 'flex',
        flexDirection: 'column',
        bgcolor: isDark ? '#0D1912' : '#FFFFFF',
        color: isDark ? '#ECFDF3' : '#17243A',
      }}
    >
      {/* Brand + Close in Drawer */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 2,
          px: 0.5,
          py: 0.5,
        }}
      >
        <Box
          onClick={() => {
            handleLogoClick();
            setDrawerOpen(false);
          }}
          sx={{
            display: 'flex',
            alignItems: 'center',
            cursor: 'pointer',
          }}
        >
          <Box
            component="img"
            src="/images/gharfix-navbar-logo.png"
            alt="GharFix"
            sx={{
              height: 34,
              width: 'auto',
              display: 'block',
              objectFit: 'contain',
            }}
          />
        </Box>
        <IconButton
          size="small"
          onClick={() => setDrawerOpen(false)}
          sx={{
            color: isDark ? '#9FC0AA' : '#475569',
            bgcolor: isDark ? 'rgba(255,255,255,0.06)' : '#F1F5F9',
          }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      {user && (
        <Box
          sx={{
            p: 2,
            mb: 2,
            bgcolor: 'rgba(20, 94, 40, 0.08)',
            borderRadius: 3,
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
          }}
        >
          <Avatar src={user.profileImage || undefined} sx={{ bgcolor: '#145e28', fontWeight: 700 }}>
            {user.name?.[0] || 'U'}
          </Avatar>
          <Box sx={{ overflow: 'hidden' }}>
            <Typography variant="subtitle1" fontWeight={700} noWrap>
              {user.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {user.role?.toUpperCase()} • {user.email}
            </Typography>
          </Box>
        </Box>
      )}

      <List>
        {drawerNavItems.map((item) => {
          const isActive = isItemActive(item.path);
          return (
            <ListItem
              button
              key={item.label}
              onClick={() => {
                navigate(item.path);
                setDrawerOpen(false);
              }}
              sx={{
                borderRadius: 2,
                mb: 0.8,
                bgcolor: isActive ? 'rgba(20, 94, 40, 0.12)' : 'transparent',
                color: isActive ? '#145e28' : 'inherit',
                fontWeight: isActive ? 700 : 500,
              }}
            >
              <ListItemIcon sx={{ color: isActive ? '#145e28' : 'inherit' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItem>
          );
        })}

        <Divider sx={{ my: 2 }} />

        {!user ? (
          <>
            <ListItem
              button
              onClick={() => {
                navigate('/login');
                setDrawerOpen(false);
              }}
              sx={{ borderRadius: 2, mb: 1, color: '#145e28', fontWeight: 600 }}
            >
              <ListItemIcon sx={{ color: '#145e28' }}>
                <Login />
              </ListItemIcon>
              <ListItemText primary="Login" />
            </ListItem>
            <ListItem
              button
              onClick={() => {
                navigate('/register');
                setDrawerOpen(false);
              }}
              sx={{
                borderRadius: 2,
                bgcolor: '#145e28',
                color: '#ffffff',
                '&:hover': { bgcolor: '#0b3d18' },
              }}
            >
              <ListItemIcon sx={{ color: '#ffffff' }}>
                <PersonAdd />
              </ListItemIcon>
              <ListItemText primary="Sign Up" />
            </ListItem>
          </>
        ) : (
          <ListItem
            button
            onClick={handleLogout}
            sx={{ borderRadius: 2, color: 'error.main', mt: 1 }}
          >
            <ListItemIcon>
              <Logout color="error" />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItem>
        )}
      </List>
    </Box>
  );

  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 1100,
        bgcolor: '#07240f',
        pt: { xs: 1, md: 1.2 },
        pb: { xs: 1, md: 1.2 },
        px: { xs: 1.5, sm: 2.5, md: 4, lg: 6 },
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      {/* 
        EXACT FLOATING CAPSULE NAVBAR
        Matches reference image media_1795575053760_2e16090f.jpg 100%:
        - Outer deep forest green canopy background
        - Inner pure white floating capsule card (border-radius: 36px)
        - Left: [🧰 GharFix] logo (+ Back button if !isHomePage)
        - Center: [🏠 Home] (mint pill), [💼 Find Workers], [ℹ About Us]
        - Right: [Login] (pill outline) and [Sign Up] (solid dark green pill)
      */}
      <Box
        sx={{
          maxWidth: '1380px',
          mx: 'auto',
          bgcolor: isDark ? '#112017' : '#FFFFFF',
          border: isDark ? '1px solid rgba(74, 222, 128, 0.16)' : 'none',
          borderRadius: { xs: '20px', md: '36px' },
          px: { xs: 2, sm: 3, md: 3.5 },
          py: { xs: 0.8, md: 1 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 8px 30px rgba(0, 0, 0, 0.22)',
          position: 'relative',
          zIndex: 10,
        }}
      >
        {/* LEFT GROUP: Brand Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 1.5 } }}>
          <Box
            onClick={handleLogoClick}
            sx={{
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              userSelect: 'none',
              transition: 'transform 0.2s ease',
              '&:hover': { transform: 'scale(1.02)' },
            }}
          >
            <Box
              component="img"
              src="/images/gharfix-navbar-logo.png"
              alt="GharFix"
              sx={{
                height: { xs: 32, sm: 36, md: 40 },
                width: 'auto',
                display: 'block',
                objectFit: 'contain',
              }}
            />
          </Box>
        </Box>

        {/* CENTER GROUP: Desktop Nav Items */}
        <Stack
          direction="row"
          spacing={{ md: 0.8, lg: 1.2 }}
          alignItems="center"
          sx={{ display: { xs: 'none', md: 'flex' } }}
        >
          {mainNavItems.map((item) => {
            const isActive = isItemActive(item.path);
            return (
              <Button
                key={item.label}
                component={Link}
                to={item.path}
                startIcon={React.cloneElement(item.icon, {
                  sx: {
                    fontSize: 18,
                    color: isActive
                      ? isDark
                        ? '#4ADE80'
                        : '#0f5128'
                      : isDark
                        ? '#9FC0AA'
                        : '#374151',
                  },
                })}
                sx={{
                  px: { md: 1.8, lg: 2.4 },
                  py: 0.65,
                  borderRadius: '24px',
                  fontWeight: isActive ? 800 : 600,
                  fontSize: { md: '0.88rem', lg: '0.94rem' },
                  color: isActive
                    ? isDark
                      ? '#4ADE80'
                      : '#0f5128'
                    : isDark
                      ? '#ECFDF3'
                      : '#2d3748',
                  bgcolor: isActive
                    ? isDark
                      ? '#1E3F2B'
                      : '#d4edd9'
                    : 'transparent',
                  border: isActive
                    ? isDark
                      ? '1.5px solid rgba(74, 222, 128, 0.35)'
                      : '1.5px solid #a7f3d0'
                    : '1.5px solid transparent',
                  boxShadow: isActive ? '0 2px 6px rgba(15, 81, 40, 0.12)' : 'none',
                  textTransform: 'none',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    bgcolor: isActive
                      ? isDark
                        ? '#1E3F2B'
                        : '#d4edd9'
                      : isDark
                        ? 'rgba(74, 222, 128, 0.1)'
                        : 'rgba(20, 94, 40, 0.08)',
                    color: isDark ? '#4ADE80' : '#0f5128',
                    borderColor: isActive ? '#86efac' : 'transparent',
                  },
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </Stack>

        {/* RIGHT GROUP: Theme Toggle + Mobile Hamburger OR Auth / Profile Controls */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.8, sm: 1.25 } }}>
          <ThemeToggleButton variant="compact" />
          {isMobile && (
            <IconButton
              aria-label="Open navigation menu"
              onClick={() => setDrawerOpen(true)}
              sx={{
                width: 38,
                height: 38,
                bgcolor: isDark ? 'rgba(74, 222, 128, 0.14)' : 'rgba(20, 94, 40, 0.08)',
                color: isDark ? '#4ADE80' : '#145e28',
                border: isDark ? '1px solid rgba(74, 222, 128, 0.25)' : '1px solid rgba(20, 94, 40, 0.2)',
                '&:hover': { bgcolor: isDark ? 'rgba(74, 222, 128, 0.22)' : 'rgba(20, 94, 40, 0.15)' },
              }}
            >
              <MenuIcon fontSize="small" />
            </IconButton>
          )}

          {user ? (
            <>
              <Button
                onClick={handleMenuOpen}
                variant="outlined"
                sx={{
                  borderRadius: '24px',
                  borderColor: isDark ? 'rgba(74, 222, 128, 0.32)' : 'rgba(20, 94, 40, 0.35)',
                  color: isDark ? '#ECFDF3' : '#145e28',
                  py: 0.5,
                  px: { xs: 0.65, sm: 1.8 },
                  minWidth: { xs: 'auto', sm: 64 },
                  fontWeight: 700,
                  textTransform: 'none',
                  bgcolor: isDark ? '#15281D' : 'rgba(255, 255, 255, 0.9)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  '&:hover': {
                    borderColor: isDark ? '#4ADE80' : '#145e28',
                    bgcolor: isDark ? '#1E3F2B' : '#FFFFFF',
                  },
                }}
              >
                <Avatar
                  src={user.profileImage || undefined}
                  sx={{
                    width: 28,
                    height: 28,
                    bgcolor: '#145e28',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                  }}
                >
                  {user.name?.[0] || 'U'}
                </Avatar>
                <Typography
                  variant="body2"
                  fontWeight={700}
                  sx={{ display: { xs: 'none', sm: 'inline' } }}
                >
                  {user.name}
                </Typography>
              </Button>

              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                PaperProps={{
                  sx: {
                    mt: 1,
                    minWidth: 200,
                    borderRadius: 3,
                    boxShadow: '0 10px 30px rgba(15, 45, 28, 0.12)',
                    border: isDark
                      ? '1px solid rgba(74, 222, 128, 0.2)'
                      : '1px solid rgba(11, 138, 67, 0.16)',
                    bgcolor: isDark ? '#112017' : '#FFFFFF',
                  },
                }}
              >
                <Box sx={{ px: 2, py: 1.5, borderBottom: isDark ? '1px solid rgba(74, 222, 128, 0.14)' : '1px solid rgba(0,0,0,0.06)' }}>
                  <Typography variant="subtitle2" fontWeight={700} color={isDark ? '#ECFDF3' : '#145e28'}>
                    {user.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    {user.role?.toUpperCase()}
                    {user.role === ROLES.WORKER && user.workerProfile?.profession
                      ? ` • ${user.workerProfile.profession.toUpperCase()}`
                      : ''}
                  </Typography>
                  {user.email && (
                    <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block', maxWidth: 190 }}>
                      {user.email}
                    </Typography>
                  )}
                </Box>

                <MenuItem
                  onClick={() => {
                    navigate(getRoleHomePath(user.role));
                    handleMenuClose();
                  }}
                >
                  <ListItemIcon>
                    <Person fontSize="small" sx={{ color: isDark ? '#4ADE80' : '#145e28' }} />
                  </ListItemIcon>
                  {user.role === ROLES.ADMIN
                    ? 'Super Admin Portal'
                    : user.role === ROLES.SUB_ADMIN
                    ? 'Sub-Admin Portal'
                    : user.role === ROLES.WORKER
                    ? 'Worker Dashboard'
                    : 'Customer Dashboard'}
                </MenuItem>

                {!isAnyAdminRole(user?.role) && (
                  <>
                    <MenuItem
                      onClick={() => {
                        navigate('/my-bookings');
                        handleMenuClose();
                      }}
                    >
                      <ListItemIcon>
                        <BookOnline fontSize="small" sx={{ color: isDark ? '#4ADE80' : '#145e28' }} />
                      </ListItemIcon>
                      {user.role === ROLES.WORKER ? 'Job Requests' : 'My Bookings'}
                    </MenuItem>
                    <MenuItem
                      onClick={() => {
                        navigate('/messages');
                        handleMenuClose();
                      }}
                    >
                      <ListItemIcon>
                        <ChatBubbleOutline fontSize="small" sx={{ color: isDark ? '#4ADE80' : '#145e28' }} />
                      </ListItemIcon>
                      Messages
                    </MenuItem>
                  </>
                )}

                <Divider sx={{ my: 0.5 }} />

                <MenuItem onClick={handleLogout} sx={{ color: 'error.main' }}>
                  <ListItemIcon>
                    <Logout fontSize="small" color="error" />
                  </ListItemIcon>
                  Logout
                </MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button
                variant="outlined"
                component={Link}
                to="/login"
                sx={{
                  display: { xs: 'none', sm: 'inline-flex' },
                  borderRadius: '24px',
                  border: isDark ? '1.5px solid #4ADE80' : '1.5px solid #087C3D',
                  color: isDark ? '#4ADE80' : '#087C3D',
                  fontWeight: 700,
                  py: { xs: 0.4, md: 0.6 },
                  px: { xs: 1.8, md: 2.8 },
                  textTransform: 'none',
                  fontSize: { xs: '0.82rem', md: '0.92rem' },
                  bgcolor: isDark ? '#112017' : '#FFFFFF',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    border: '1.5px solid #0b3d18',
                    bgcolor: 'rgba(20, 94, 40, 0.08)',
                  },
                }}
              >
                Login
              </Button>
              <Button
                variant="contained"
                component={Link}
                to="/register"
                sx={{
                  display: { xs: 'none', sm: 'inline-flex' },
                  borderRadius: '24px',
                  bgcolor: '#0f5128',
                  color: '#FFFFFF',
                  fontWeight: 800,
                  py: { xs: 0.4, md: 0.6 },
                  px: { xs: 2, md: 3 },
                  textTransform: 'none',
                  fontSize: { xs: '0.82rem', md: '0.92rem' },
                  boxShadow: '0 4px 14px rgba(15, 81, 40, 0.35)',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    bgcolor: '#0a381c',
                    boxShadow: '0 6px 18px rgba(15, 81, 40, 0.45)',
                  },
                }}
              >
                Sign Up
              </Button>
            </>
          )}
        </Box>
      </Box>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 290,
            maxWidth: '85vw',
            bgcolor: isDark ? '#0D1912' : '#FFFFFF',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
};

export default Navbar;
