import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useThemeMode } from '../context/ThemeContext';
import Navbar from '../components/Navbar';
import API from '../services/api';
import {
  DASHBOARD_THEME_VARIANTS,
  ACTIVITY_RANGE_VARIANTS,
  DashboardSafetyCardVisual,
  DashboardActivityChart,
  buildCustomerDashboardObjects,
  buildWorkerDashboardObjects,
} from '../components/CustomerDashboardVisuals';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  TextField,
  MenuItem,
  Alert,
  Divider,
  Avatar,
  IconButton,
  Drawer,
  Menu,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
} from '@mui/material';
import {
  Home as HomeIcon,
  CalendarMonth,
  Favorite,
  FavoriteBorder,
  Star,
  AccountBalanceWallet,
  Notifications,
  HeadsetMic,
  Settings,
  Logout,
  ArrowForward,
  CheckCircle,
  History,
  LocationOn,
  BarChart,
  Add,
  CardGiftcard,
  ChevronRight,
  Bolt,
  VerifiedUser,
  KeyboardArrowDown,
  Menu as MenuIcon,
  Work,
  PhotoCamera,
  DeleteOutline,
  ChatBubbleOutline,
} from '@mui/icons-material';

const STAT_ICON_MAP = {
  bookings: CalendarMonth,
  completed: CheckCircle,
  progress: History,
  rating: Star,
};

const ROLE_DASHBOARD_VARIANTS = {
  customer: {
    sidebarNav: [
      { id: 'dashboard', label: 'Dashboard', icon: HomeIcon },
      { id: 'bookings', label: 'My Bookings', icon: CalendarMonth },
      { id: 'messages', label: 'Messages', icon: ChatBubbleOutline, badgeType: 'messagesCount' },
      { id: 'favorites', label: 'Favorites', icon: FavoriteBorder },
      { id: 'reviews', label: 'Reviews', icon: Star },
      { id: 'wallet', label: 'Wallet', icon: AccountBalanceWallet, badgeType: 'wallet' },
      { id: 'notifications', label: 'Notifications', icon: Notifications, badgeType: 'count' },
      { id: 'support', label: 'Support', icon: HeadsetMic },
      { id: 'settings', label: 'Settings', icon: Settings },
      { id: 'logout', label: 'Log Out', icon: Logout },
    ],
    quickActions: [
      {
        id: 'book',
        label: 'Book a Service',
        icon: CalendarMonth,
        iconBg: '#E7F7EA',
        iconColor: '#0B8A43',
        actionType: 'route',
        target: '/workers',
      },
      {
        id: 'favorites',
        label: 'Add to Favorites',
        icon: FavoriteBorder,
        iconBg: '#E7F7EA',
        iconColor: '#0B8A43',
        actionType: 'tab',
        target: 'favorites',
      },
      {
        id: 'support',
        label: 'Contact Support',
        icon: HeadsetMic,
        iconBg: '#E7F7EA',
        iconColor: '#0B8A43',
        actionType: 'tab',
        target: 'support',
      },
      {
        id: 'reviews',
        label: 'View Reviews',
        icon: Star,
        iconBg: '#FEF7DF',
        iconColor: '#F5B400',
        actionType: 'tab',
        target: 'reviews',
      },
    ],
    bannerSubtitle: 'Find and manage your home services with ease.',
    bannerCta: 'Book a Service',
    upcomingTitle: 'Upcoming Bookings',
    activityTitle: 'Your Activity',
    activityUnit: 'Bookings',
    walletTitle: 'Wallet Balance',
    walletCta: 'Add Money',
    promoText: 'Get 10% Cashback on your next booking!',
    verifiedBadge: 'Verified User',
    ratingScore: '4.8',
    ratingCountLabel: '(24 reviews)',
    defaultBalance: 2500,
    bannerImage: '/images/modern-villa-showcase.jpg',
  },
  worker: {
    sidebarNav: [
      { id: 'dashboard', label: 'Dashboard', icon: HomeIcon },
      { id: 'bookings', label: 'Job Requests', icon: CalendarMonth },
      { id: 'messages', label: 'Messages', icon: ChatBubbleOutline, badgeType: 'messagesCount' },
      { id: 'workerProfile', label: 'Worker Profile', icon: Work },
      { id: 'reviews', label: 'Reviews', icon: Star },
      { id: 'wallet', label: 'Earnings', icon: AccountBalanceWallet, badgeType: 'wallet' },
      { id: 'notifications', label: 'Notifications', icon: Notifications, badgeType: 'count' },
      { id: 'support', label: 'Support', icon: HeadsetMic },
      { id: 'settings', label: 'Settings', icon: Settings },
      { id: 'logout', label: 'Log Out', icon: Logout },
    ],
    quickActions: [
      {
        id: 'editProfile',
        label: 'Edit Worker Profile',
        icon: Work,
        iconBg: '#E7F7EA',
        iconColor: '#0B8A43',
        actionType: 'tab',
        target: 'workerProfile',
      },
      {
        id: 'jobs',
        label: 'View Job Requests',
        icon: CalendarMonth,
        iconBg: '#E7F7EA',
        iconColor: '#0B8A43',
        actionType: 'route',
        target: '/my-bookings',
      },
      {
        id: 'support',
        label: 'Contact Support',
        icon: HeadsetMic,
        iconBg: '#E7F7EA',
        iconColor: '#0B8A43',
        actionType: 'tab',
        target: 'support',
      },
      {
        id: 'reviews',
        label: 'Client Reviews',
        icon: Star,
        iconBg: '#FEF7DF',
        iconColor: '#F5B400',
        actionType: 'tab',
        target: 'reviews',
      },
    ],
    bannerSubtitle: 'Manage your job requests, earnings, and professional profile.',
    bannerCta: 'Update Profile',
    upcomingTitle: 'Upcoming Job Requests',
    activityTitle: 'Job Activity',
    activityUnit: 'Jobs',
    walletTitle: 'Earnings Balance',
    walletCta: 'Withdraw',
    promoText: 'Complete 5 jobs this week to unlock a 5% bonus!',
    verifiedBadge: 'Verified Pro',
    ratingScore: '4.9',
    ratingCountLabel: '(42 reviews)',
    defaultBalance: 18500,
    bannerImage: '/images/pakistani-workers-team.jpg',
  },
};

const getFieldInputStyle = (isDark) => ({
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
});

const resizeImageToDataUrl = (file, maxDim = 320, quality = 0.84) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

const Dashboard = ({ themeVariant, dashboardRole }) => {
  const { user, logout, updateProfilePicture, updateUserProfile } = useAuth();
  const fileInputRef = useRef(null);
  const { isDark } = useThemeMode();
  const fieldInputStyle = getFieldInputStyle(isDark);
  const navigate = useNavigate();
  const isWorker = (dashboardRole || user?.role) === 'worker';
  const roleConfig = isWorker
    ? ROLE_DASHBOARD_VARIANTS.worker
    : ROLE_DASHBOARD_VARIANTS.customer;
  const resolvedVariant = themeVariant || (isDark ? 'mintDark' : 'mint');
  const themeTokens =
    DASHBOARD_THEME_VARIANTS[resolvedVariant] || DASHBOARD_THEME_VARIANTS.mint;

  // Shared Dashboard state
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activityRange, setActivityRange] = useState('30d');
  const [rangeMenuAnchor, setRangeMenuAnchor] = useState(null);
  const [walletBalance, setWalletBalance] = useState(roleConfig.defaultBalance);
  const [walletDialogOpen, setWalletDialogOpen] = useState(false);
  const [walletAmount, setWalletAmount] = useState('1000');
  const [bookings, setBookings] = useState([]);
  const [unreadMessageCount, setUnreadMessageCount] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);
  const [supportMessage, setSupportMessage] = useState('');
  const [notice, setNotice] = useState(null);

  // Worker profile state
  const [workerProfile, setWorkerProfile] = useState(null);
  const [formData, setFormData] = useState({
    profession: '',
    experience: '',
    description: '',
    hourlyRate: '',
    location: { city: '', area: '' },
    skills: '',
  });

  // Personal details form state (for both Customer & Worker)
  const [personalForm, setPersonalForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    cnic: user?.cnic || '',
    city: user?.address?.city || '',
    street: user?.address?.street || '',
    pincode: user?.address?.pincode || '',
  });

  useEffect(() => {
    if (user) {
      setPersonalForm({
        name: user.name || '',
        phone: user.phone || '',
        cnic: user.cnic || '',
        city: user.address?.city || '',
        street: user.address?.street || '',
        pincode: user.address?.pincode || '',
      });
    }
  }, [user]);

  useEffect(() => {
    setWalletBalance(
      isWorker
        ? ROLE_DASHBOARD_VARIANTS.worker.defaultBalance
        : ROLE_DASHBOARD_VARIANTS.customer.defaultBalance
    );
  }, [isWorker]);

  const fetchBookings = useCallback(async () => {
    try {
      const response = await API.get('/bookings/my-bookings');
      if (Array.isArray(response?.data)) {
        setBookings(response.data);
        const uid = user?.id || user?._id || 'guest';
        const seenRaw = localStorage.getItem(`gharfix_seen_notifs_${uid}`);
        const seenSet = new Set(seenRaw ? JSON.parse(seenRaw) : []);
        const activeNotifIds = response.data
          .filter((b) =>
            ['pending', 'confirmed', 'accepted', 'in-progress'].includes(
              (b.status || '').toLowerCase()
            )
          )
          .map((b) => `${b._id}:${b.status}`);
        const newCount = activeNotifIds.filter((id) => !seenSet.has(id)).length;
        setUnreadCount(newCount);
      }
    } catch (error) {
      // Fallback sample objects in builder handle offline/empty state
    }
  }, [user?.id, user?._id]);

  const fetchWorkerProfile = useCallback(async () => {
    try {
      let response;
      try {
        response = await API.get('/workers/profile/me');
      } catch (err) {
        if (user?.id) {
          response = await API.get(`/workers/profile/${user.id}`);
        }
      }
      if (response?.data) {
        setWorkerProfile(response.data);
        setFormData({
          profession: response.data.profession || '',
          experience: response.data.experience || '',
          description: response.data.description || '',
          hourlyRate: response.data.hourlyRate || '',
          location: response.data.location || { city: '', area: '' },
          skills: Array.isArray(response.data.skills)
            ? response.data.skills.join(', ')
            : '',
        });
      }
    } catch (error) {
      const cleanEmail = (user?.email || '').trim().toLowerCase();
      const savedLocal = cleanEmail
        ? localStorage.getItem(`gharfix_worker_profile_${cleanEmail}`)
        : null;
      if (savedLocal) {
        const parsed = JSON.parse(savedLocal);
        setWorkerProfile(parsed);
        setFormData({
          profession: parsed.profession || '',
          experience: parsed.experience || '',
          description: parsed.description || '',
          hourlyRate: parsed.hourlyRate || '',
          location: parsed.location || { city: '', area: '' },
          skills: Array.isArray(parsed.skills) ? parsed.skills.join(', ') : '',
        });
      }
    }
  }, [user?.id, user?.email]);

  const fetchMessageNotifications = useCallback(async () => {
    const activeToken = localStorage.getItem('token');
    if (!activeToken || activeToken.startsWith('mock-')) return;
    try {
      const response = await API.get('/messages/conversations');
      if (Array.isArray(response?.data)) {
        const totalUnread = response.data.reduce((sum, c) => sum + (c.unreadCount || 0), 0);
        setUnreadMessageCount(totalUnread);
      }
    } catch {
      // Ignore silent poll errors
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchBookings();
      fetchMessageNotifications();
      if (isWorker) {
        fetchWorkerProfile();
      }
      const msgTimer = setInterval(fetchMessageNotifications, 4000);
      return () => clearInterval(msgTimer);
    }
  }, [user, isWorker, fetchBookings, fetchMessageNotifications, fetchWorkerProfile]);

  const dashboardObjects = useMemo(
    () =>
      isWorker
        ? buildWorkerDashboardObjects(user, workerProfile, bookings)
        : buildCustomerDashboardObjects(user, bookings),
    [isWorker, user, workerProfile, bookings]
  );

  const handleSidebarClick = (item) => {
    setMobileOpen(false);
    if (item.id === 'logout') {
      logout();
      navigate('/');
      return;
    }
    if (item.id === 'messages') {
      navigate('/messages');
      return;
    }
    if (item.id === 'notifications') {
      const uid = user?.id || user?._id || 'guest';
      const activeNotifIds = bookings
        .filter((b) =>
          ['pending', 'confirmed', 'accepted', 'in-progress'].includes(
            (b.status || '').toLowerCase()
          )
        )
        .map((b) => `${b._id}:${b.status}`);
      localStorage.setItem(`gharfix_seen_notifs_${uid}`, JSON.stringify(activeNotifIds));
      setUnreadCount(0);
    }
    setActiveTab(item.id);
  };

  const handleQuickAction = (action) => {
    if (action.actionType === 'route') {
      navigate(action.target);
    } else if (action.actionType === 'tab') {
      setActiveTab(action.target);
    }
  };

  const handleWalletConfirm = () => {
    const amount = Number(walletAmount);
    if (!Number.isNaN(amount) && amount > 0) {
      if (isWorker) {
        setWalletBalance((prev) => Math.max(0, prev - amount));
        setNotice({
          type: 'success',
          text: `Withdrawal request for Rs. ${amount.toLocaleString()} submitted!`,
        });
      } else {
        setWalletBalance((prev) => prev + amount);
        setNotice({
          type: 'success',
          text: `Rs. ${amount.toLocaleString()} added to your GharFix Wallet.`,
        });
      }
    }
    setWalletDialogOpen(false);
  };

  const handleWorkerChange = (e) => {
    const { name, value } = e.target;
    if (name === 'city' || name === 'area') {
      setFormData({
        ...formData,
        location: { ...formData.location, [name]: value },
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleWorkerSubmit = async (e) => {
    e.preventDefault();
    const submitData = {
      ...formData,
      skills: formData.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };
    const cleanEmail = (user?.email || '').trim().toLowerCase();
    try {
      await API.post('/workers/profile', submitData);
      if (cleanEmail) {
        localStorage.setItem(
          `gharfix_worker_profile_${cleanEmail}`,
          JSON.stringify(submitData)
        );
      }
      setNotice({
        type: 'success',
        text: 'Worker profile updated successfully!',
      });
      fetchWorkerProfile();
    } catch (error) {
      if (cleanEmail) {
        localStorage.setItem(
          `gharfix_worker_profile_${cleanEmail}`,
          JSON.stringify(submitData)
        );
        setWorkerProfile(submitData);
        setNotice({
          type: 'success',
          text: 'Worker details saved to your profile!',
        });
      } else {
        setNotice({
          type: 'error',
          text: error.response?.data?.message || 'Failed to update profile',
        });
      }
    }
  };

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setPersonalForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePersonalSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateUserProfile({
        name: personalForm.name,
        phone: personalForm.phone,
        cnic: personalForm.cnic,
        address: {
          city: personalForm.city,
          street: personalForm.street,
          pincode: personalForm.pincode,
        },
      });
      setNotice({
        type: 'success',
        text: 'Personal details updated successfully!',
      });
    } catch (error) {
      setNotice({
        type: 'error',
        text: 'Failed to update personal details.',
      });
    }
  };

  const handleProfilePictureChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setNotice({ type: 'error', text: 'Please select a valid image file (JPG, PNG, WEBP).' });
      return;
    }
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      await updateProfilePicture(dataUrl);
      setNotice({ type: 'success', text: 'Profile picture saved to your account!' });
    } catch (err) {
      setNotice({
        type: 'error',
        text: err?.response?.data?.message || 'Could not save profile picture to database. Please try again.',
      });
    } finally {
      e.target.value = '';
    }
  };

  const handleRemoveProfilePicture = async () => {
    try {
      await updateProfilePicture('');
      setNotice({ type: 'info', text: 'Profile picture removed.' });
    } catch (err) {
      setNotice({
        type: 'error',
        text: err?.response?.data?.message || 'Failed to remove profile picture from database.',
      });
    }
  };

  // Sidebar Content (shared between Desktop fixed sidebar and Mobile Drawer)
  const sidebarContent = (
    <Box
      sx={{
        width: 248,
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        bgcolor: themeTokens.sidebarBg,
        borderRight: '1px solid rgba(11, 138, 67, 0.1)',
        px: 2,
        py: 2.5,
      }}
    >
      <Box>
        {/* Navigation Items */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.6 }}>
          {roleConfig.sidebarNav.map((item) => {
            const IconComp = item.icon;
            const isActive = activeTab === item.id;
            return (
              <Box
                key={item.id}
                onClick={() => handleSidebarClick(item)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 1.75,
                  py: 1.15,
                  borderRadius: '12px',
                  cursor: 'pointer',
                  background: isActive ? themeTokens.primaryGradient : 'transparent',
                  color: isActive ? '#FFFFFF' : isDark ? '#D1FAE5' : '#2C3A30',
                  boxShadow: isActive ? '0 8px 18px rgba(8, 124, 61, 0.22)' : 'none',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    bgcolor: isActive ? undefined : isDark ? '#173021' : '#F1FAF3',
                    color: isActive ? '#FFFFFF' : isDark ? '#4ADE80' : '#087C3D',
                  },
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.4 }}>
                  <IconComp
                    sx={{
                      fontSize: 20,
                      color: isActive ? '#FFFFFF' : '#536458',
                    }}
                  />
                  <Typography
                    sx={{
                      fontSize: '0.92rem',
                      fontWeight: isActive ? 700 : 600,
                    }}
                  >
                    {item.label}
                  </Typography>
                </Box>

                {item.badgeType === 'wallet' && (
                  <Box
                    sx={{
                      px: 1.1,
                      py: 0.25,
                      borderRadius: '999px',
                      bgcolor: isActive ? 'rgba(255,255,255,0.22)' : themeTokens.accentMint,
                      color: isActive ? '#FFFFFF' : themeTokens.primary,
                      fontSize: '0.73rem',
                      fontWeight: 800,
                    }}
                  >
                    Rs. {walletBalance.toLocaleString()}
                  </Box>
                )}

                {item.badgeType === 'messagesCount' && unreadMessageCount > 0 && (
                  <Box
                    sx={{
                      minWidth: 20,
                      height: 20,
                      px: 0.6,
                      borderRadius: '50%',
                      bgcolor: '#EF4444',
                      color: '#FFFFFF',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {unreadMessageCount}
                  </Box>
                )}

                {item.badgeType === 'count' && unreadCount > 0 && (
                  <Box
                    sx={{
                      minWidth: 20,
                      height: 20,
                      px: 0.6,
                      borderRadius: '50%',
                      bgcolor: '#EF4444',
                      color: '#FFFFFF',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {unreadCount}
                  </Box>
                )}
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* Bottom Safety Card */}
      <Box
        sx={{
          mt: 3,
          p: 2,
          borderRadius: '18px',
          background: themeTokens.safetyCardBg,
          border: '1px solid rgba(11, 138, 67, 0.14)',
          textAlign: 'center',
        }}
      >
        <DashboardSafetyCardVisual variant={isWorker ? 'emerald' : 'default'} />
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: '0.95rem',
            lineHeight: 1.25,
            color: themeTokens.textPrimary,
            mb: 0.6,
          }}
        >
          Your Safety
          <br />
          Our Priority
        </Typography>
        <Typography
          sx={{
            fontSize: '0.74rem',
            color: themeTokens.textSecondary,
            fontWeight: 600,
          }}
        >
          Trusted &amp; Verified Professionals
        </Typography>
      </Box>
    </Box>
  );

  const userDisplayName = user?.name || (isWorker ? 'Muhammad Abdullah' : 'Asad Ameer');
  const userEmail = user?.email || 'asadameer656@gmail.com';

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        background: themeTokens.shellBg,
      }}
    >
      <Navbar />
      <Box sx={{ display: 'flex', flexGrow: 1, minHeight: 0 }}>
      {/* Desktop Sidebar */}
      <Box sx={{ display: { xs: 'none', lg: 'block' }, flexShrink: 0 }}>
        {sidebarContent}
      </Box>

      {/* Mobile Drawer Sidebar */}
      <Drawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{ display: { xs: 'block', lg: 'none' } }}
        PaperProps={{
          sx: {
            width: 268,
            maxWidth: '85vw',
            bgcolor: themeTokens.sidebarBg,
            overflowY: 'auto',
          },
        }}
      >
        {sidebarContent}
      </Drawer>

      {/* Main Content Area */}
      <Box sx={{ flexGrow: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        {/* Clean Mobile Dashboard Header Bar */}
        <Box
          sx={{
            px: 2,
            pt: 1.5,
            display: { xs: 'flex', lg: activeTab !== 'dashboard' ? 'flex' : 'none' },
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1.2,
              px: { xs: 1.5, lg: 0 },
              py: { xs: 1, lg: 0 },
              borderRadius: { xs: '16px', lg: 0 },
              bgcolor: { xs: themeTokens.cardBg, lg: 'transparent' },
              border: { xs: themeTokens.cardBorder, lg: 'none' },
              boxShadow: { xs: themeTokens.cardShadow, lg: 'none' },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton
                size="small"
                aria-label="Open dashboard menu"
                onClick={() => setMobileOpen(true)}
                sx={{
                  display: { xs: 'inline-flex', lg: 'none' },
                  color: themeTokens.primary,
                  bgcolor: themeTokens.accentMint,
                  borderRadius: '10px',
                }}
              >
                <MenuIcon fontSize="small" />
              </IconButton>
              <Typography
                sx={{
                  display: { xs: 'block', lg: 'none' },
                  fontWeight: 800,
                  fontSize: '0.94rem',
                  color: themeTokens.textPrimary,
                }}
              >
                {roleConfig.sidebarNav.find((n) => n.id === activeTab)?.label || 'Dashboard'}
              </Typography>
            </Box>

            {activeTab !== 'dashboard' && (
              <Button
                size="small"
                onClick={() => setActiveTab('dashboard')}
                sx={{
                  color: themeTokens.primary,
                  fontWeight: 700,
                  borderRadius: '999px',
                  bgcolor: themeTokens.accentMint,
                  px: 1.6,
                  textTransform: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                ← Overview
              </Button>
            )}
          </Box>
        </Box>

        {/* Dashboard Body */}
        <Box sx={{ p: { xs: 2, md: 3 }, flexGrow: 1 }}>
          {notice && (
            <Alert
              severity={notice.type}
              onClose={() => setNotice(null)}
              sx={{ mb: 2.5, borderRadius: '14px' }}
            >
              {notice.text}
            </Alert>
          )}

          {activeTab === 'dashboard' && (
            <Grid container spacing={2.5} alignItems="stretch">
              {/* Center Main Column */}
              <Grid item xs={12} xl={8.7} lg={8.5}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                  {/* 1. Welcome Banner */}
                  <Paper
                    elevation={0}
                    sx={{
                      position: 'relative',
                      overflow: 'hidden',
                      borderRadius: '20px',
                      background: themeTokens.bannerBg,
                      border: themeTokens.cardBorder,
                      boxShadow: themeTokens.cardShadow,
                      px: { xs: 2.5, sm: 3.5 },
                      py: { xs: 2.75, sm: 3.25 },
                      minHeight: 162,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <Box
                      sx={{
                        display: { xs: 'none', sm: 'block' },
                        position: 'absolute',
                        right: 0,
                        top: 0,
                        bottom: 0,
                        width: { sm: '46%', md: '44%' },
                        pointerEvents: 'none',
                      }}
                    >
                      <Box
                        component="img"
                        src={roleConfig.bannerImage}
                        alt="GharFix"
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'center top',
                          WebkitMaskImage:
                            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.92) 32%, #000 100%)',
                          maskImage:
                            'linear-gradient(to right, transparent 0%, rgba(0,0,0,0.92) 32%, #000 100%)',
                        }}
                      />
                      <Box
                        sx={{
                          position: 'absolute',
                          bottom: -14,
                          right: -10,
                          width: '78%',
                          height: 44,
                          borderRadius: '50% 0 0 0',
                          background: 'linear-gradient(90deg, #43B962 0%, #087C3D 100%)',
                          opacity: 0.9,
                        }}
                      />
                    </Box>

                    <Box sx={{ position: 'relative', zIndex: 2, maxWidth: { xs: '100%', sm: '58%' } }}>
                      <Typography
                        variant="h4"
                        sx={{
                          fontWeight: 900,
                          fontSize: { xs: '1.45rem', sm: '1.85rem' },
                          color: themeTokens.textPrimary,
                          mb: 0.75,
                          letterSpacing: '-0.02em',
                        }}
                      >
                        Welcome back, {dashboardObjects.firstName}! 👋
                      </Typography>
                      <Typography
                        sx={{
                          color: themeTokens.textSecondary,
                          fontSize: '0.94rem',
                          fontWeight: 500,
                          mb: 2.25,
                        }}
                      >
                        {roleConfig.bannerSubtitle}
                      </Typography>
                      <Button
                        variant="contained"
                        endIcon={<ArrowForward sx={{ fontSize: 18 }} />}
                        onClick={() =>
                          isWorker
                            ? setActiveTab('workerProfile')
                            : navigate('/workers')
                        }
                        sx={{
                          background: themeTokens.primaryGradient,
                          color: '#FFFFFF',
                          borderRadius: '999px',
                          px: 2.75,
                          py: 1,
                          fontWeight: 700,
                          fontSize: '0.9rem',
                          boxShadow: '0 8px 18px rgba(8, 124, 61, 0.28)',
                          '&:hover': {
                            background: themeTokens.primaryHover,
                          },
                        }}
                      >
                        {roleConfig.bannerCta}
                      </Button>
                    </Box>
                  </Paper>

                  {/* 2. 4 Stat Cards Row */}
                  <Grid container spacing={2}>
                    {dashboardObjects.statCards.map((stat) => {
                      const StatIcon = STAT_ICON_MAP[stat.variant] || CalendarMonth;
                      return (
                        <Grid item xs={6} sm={3} key={stat.variant}>
                          <Paper
                            elevation={0}
                            onClick={() => setActiveTab(stat.targetTab)}
                            sx={{
                              p: 2,
                              borderRadius: '18px',
                              bgcolor: themeTokens.cardBg,
                              border: themeTokens.cardBorder,
                              boxShadow: themeTokens.cardShadow,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              cursor: 'pointer',
                              transition: 'all 0.22s ease',
                              '&:hover': {
                                transform: 'translateY(-3px)',
                                borderColor: 'rgba(11, 138, 67, 0.28)',
                              },
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.4 }}>
                              <Box
                                sx={{
                                  width: 42,
                                  height: 42,
                                  borderRadius: '50%',
                                  bgcolor: isDark
                                    ? stat.iconColor === '#FFFFFF'
                                      ? '#0B8A43'
                                      : stat.iconColor === '#F5B400'
                                      ? 'rgba(250, 204, 21, 0.16)'
                                      : 'rgba(34, 197, 94, 0.16)'
                                    : stat.iconBg,
                                  color: stat.iconColor,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  flexShrink: 0,
                                }}
                              >
                                <StatIcon sx={{ fontSize: 21 }} />
                              </Box>
                              <Box>
                                <Typography
                                  sx={{
                                    fontWeight: 900,
                                    fontSize: '1.25rem',
                                    lineHeight: 1.15,
                                    color: themeTokens.textPrimary,
                                  }}
                                >
                                  {stat.value}
                                </Typography>
                                <Typography
                                  sx={{
                                    fontSize: '0.76rem',
                                    fontWeight: 600,
                                    color: themeTokens.textSecondary,
                                    whiteSpace: 'nowrap',
                                  }}
                                >
                                  {stat.label}
                                </Typography>
                              </Box>
                            </Box>
                            <ArrowForward sx={{ fontSize: 16, color: '#64748B', display: { xs: 'none', sm: 'block' } }} />
                          </Paper>
                        </Grid>
                      );
                    })}
                  </Grid>

                  {/* 3. Upcoming Bookings / Job Requests Card */}
                  <Paper
                    elevation={0}
                    sx={{
                      p: { xs: 2, sm: 2.5 },
                      borderRadius: '20px',
                      bgcolor: themeTokens.cardBg,
                      border: themeTokens.cardBorder,
                      boxShadow: themeTokens.cardShadow,
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        mb: 2,
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <CalendarMonth sx={{ fontSize: 20, color: '#087C3D' }} />
                        <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: themeTokens.textPrimary }}>
                          {roleConfig.upcomingTitle}
                        </Typography>
                      </Box>
                      <Button
                        size="small"
                        endIcon={<ArrowForward sx={{ fontSize: 15 }} />}
                        onClick={() => navigate('/my-bookings')}
                        sx={{
                          color: themeTokens.textPrimary,
                          fontWeight: 700,
                          fontSize: '0.84rem',
                          '&:hover': { bgcolor: '#F3FBF4', color: '#087C3D' },
                        }}
                      >
                        View All
                      </Button>
                    </Box>

                    {dashboardObjects.upcomingBooking ? (
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: { xs: 'column', sm: 'row' },
                          alignItems: { xs: 'flex-start', sm: 'center' },
                          justifyContent: 'space-between',
                          gap: 2,
                          p: 1.5,
                          borderRadius: '16px',
                          bgcolor: themeTokens.surfaceMuted,
                          border: '1px solid rgba(11, 138, 67, 0.1)',
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box
                            component="img"
                            src={dashboardObjects.upcomingBooking.image}
                            alt={dashboardObjects.upcomingBooking.title}
                            sx={{
                              width: { xs: 88, sm: 132 },
                              height: { xs: 80, sm: 92 },
                              borderRadius: '14px',
                              objectFit: 'cover',
                              flexShrink: 0,
                            }}
                          />
                          <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap', mb: 0.7 }}>
                              <Typography sx={{ fontWeight: 800, fontSize: '1rem', color: themeTokens.textPrimary }}>
                                {dashboardObjects.upcomingBooking.title}
                              </Typography>
                              <Box
                                sx={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: 0.5,
                                  px: 1.1,
                                  py: 0.25,
                                  borderRadius: '999px',
                                  bgcolor: themeTokens.accentMint,
                                  color: themeTokens.primary,
                                  fontSize: '0.74rem',
                                  fontWeight: 700,
                                }}
                              >
                                <CheckCircle sx={{ fontSize: 13 }} />
                                {dashboardObjects.upcomingBooking.status}
                              </Box>
                            </Box>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 0.4, color: themeTokens.textSecondary }}>
                              <CalendarMonth sx={{ fontSize: 15, color: '#64748B' }} />
                              <Typography sx={{ fontSize: '0.82rem', fontWeight: 500 }}>
                                {dashboardObjects.upcomingBooking.dateLabel} &bull; {dashboardObjects.upcomingBooking.timeLabel}
                              </Typography>
                            </Box>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 0.9, color: themeTokens.textSecondary }}>
                              <LocationOn sx={{ fontSize: 15, color: '#64748B' }} />
                              <Typography sx={{ fontSize: '0.82rem', fontWeight: 500 }}>
                                {dashboardObjects.upcomingBooking.locationLabel}
                              </Typography>
                            </Box>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Avatar
                                src={dashboardObjects.upcomingBooking.avatar || undefined}
                                sx={{ width: 26, height: 26, fontSize: '0.75rem', bgcolor: '#087C3D' }}
                              >
                                {dashboardObjects.upcomingBooking.workerName.charAt(0)}
                              </Avatar>
                              <Box>
                                <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: themeTokens.textPrimary, lineHeight: 1.1 }}>
                                  {dashboardObjects.upcomingBooking.workerName}
                                </Typography>
                                <Typography sx={{ fontSize: '0.7rem', color: themeTokens.textSecondary, lineHeight: 1.1 }}>
                                  {dashboardObjects.upcomingBooking.workerRole}
                                </Typography>
                              </Box>
                            </Box>
                          </Box>
                        </Box>

                        <Button
                          variant="outlined"
                          endIcon={<ArrowForward sx={{ fontSize: 16 }} />}
                          onClick={() => navigate('/my-bookings')}
                          sx={{
                            borderRadius: '999px',
                            borderColor: isDark ? 'rgba(74, 222, 128, 0.35)' : 'rgba(11, 138, 67, 0.35)',
                            color: themeTokens.primary,
                            fontWeight: 700,
                            fontSize: '0.84rem',
                            px: 2.2,
                            py: 0.8,
                            whiteSpace: 'nowrap',
                            alignSelf: { xs: 'flex-end', sm: 'center' },
                            '&:hover': {
                              borderColor: themeTokens.primary,
                              bgcolor: themeTokens.accentMint,
                            },
                          }}
                        >
                          View Details
                        </Button>
                      </Box>
                    ) : (
                      <Box
                        sx={{
                          p: 3,
                          borderRadius: '16px',
                          bgcolor: themeTokens.surfaceMuted,
                          border: '1px dashed rgba(11, 138, 67, 0.25)',
                          textAlign: 'center',
                        }}
                      >
                        <Typography sx={{ fontWeight: 700, color: themeTokens.textPrimary, mb: 0.5 }}>
                          {isWorker ? 'No upcoming job requests yet' : 'No upcoming bookings yet'}
                        </Typography>
                        <Typography variant="body2" sx={{ color: themeTokens.textSecondary, mb: isWorker ? 0 : 1.5 }}>
                          {isWorker
                            ? 'When a customer books your service, the request will appear here.'
                            : 'Book a verified professional and your upcoming service will appear here.'}
                        </Typography>
                        {!isWorker && (
                          <Button
                            size="small"
                            variant="contained"
                            onClick={() => navigate('/workers')}
                            sx={{ background: themeTokens.primaryGradient, borderRadius: '999px', textTransform: 'none', fontWeight: 700 }}
                          >
                            Find Professionals
                          </Button>
                        )}
                      </Box>
                    )}
                  </Paper>

                  {/* 4. Bottom Row: Activity Chart + Wallet / Earnings Balance */}
                  <Grid container spacing={2.5}>
                    <Grid item xs={12} md={6.8}>
                      <Paper
                        elevation={0}
                        sx={{
                          p: 2.5,
                          height: '100%',
                          borderRadius: '20px',
                          bgcolor: themeTokens.cardBg,
                          border: themeTokens.cardBorder,
                          boxShadow: themeTokens.cardShadow,
                        }}
                      >
                        <Box
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            mb: 1,
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <BarChart sx={{ fontSize: 20, color: '#087C3D' }} />
                            <Typography sx={{ fontWeight: 800, fontSize: '1.02rem', color: themeTokens.textPrimary }}>
                              {roleConfig.activityTitle}
                            </Typography>
                          </Box>

                          <Button
                            size="small"
                            endIcon={<KeyboardArrowDown sx={{ fontSize: 17 }} />}
                            onClick={(e) => setRangeMenuAnchor(e.currentTarget)}
                            sx={{
                              color: themeTokens.textPrimary,
                              fontWeight: 700,
                              fontSize: '0.82rem',
                              borderRadius: '999px',
                              px: 1.2,
                            }}
                          >
                            {ACTIVITY_RANGE_VARIANTS[activityRange].label}
                          </Button>

                          <Menu
                            anchorEl={rangeMenuAnchor}
                            open={Boolean(rangeMenuAnchor)}
                            onClose={() => setRangeMenuAnchor(null)}
                          >
                            {Object.entries(ACTIVITY_RANGE_VARIANTS).map(([key, cfg]) => (
                              <MenuItem
                                key={key}
                                selected={activityRange === key}
                                onClick={() => {
                                  setActivityRange(key);
                                  setRangeMenuAnchor(null);
                                }}
                              >
                                {cfg.label}
                              </MenuItem>
                            ))}
                          </Menu>
                        </Box>

                        <DashboardActivityChart
                          rangeVariant={activityRange}
                          unitLabel={roleConfig.activityUnit}
                        />
                      </Paper>
                    </Grid>

                    <Grid item xs={12} md={5.2}>
                      <Paper
                        elevation={0}
                        sx={{
                          p: 2.5,
                          height: '100%',
                          borderRadius: '20px',
                          bgcolor: themeTokens.cardBg,
                          border: themeTokens.cardBorder,
                          boxShadow: themeTokens.cardShadow,
                          display: 'flex',
                          flexDirection: 'column',
                          justifyContent: 'space-between',
                        }}
                      >
                        <Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                            <AccountBalanceWallet sx={{ fontSize: 20, color: '#087C3D' }} />
                            <Typography sx={{ fontWeight: 800, fontSize: '1.02rem', color: themeTokens.textPrimary }}>
                              {roleConfig.walletTitle}
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 1.5,
                              mb: 2.5,
                            }}
                          >
                            <Typography
                              sx={{
                                fontWeight: 900,
                                fontSize: '1.65rem',
                                color: themeTokens.textPrimary,
                                letterSpacing: '-0.02em',
                              }}
                            >
                              Rs. {walletBalance.toLocaleString()}
                            </Typography>
                            <Button
                              variant="contained"
                              size="small"
                              endIcon={<Add sx={{ fontSize: 17 }} />}
                              onClick={() => setWalletDialogOpen(true)}
                              sx={{
                                background: themeTokens.primaryGradient,
                                color: '#FFFFFF',
                                borderRadius: '999px',
                                px: 2,
                                py: 0.8,
                                fontWeight: 700,
                                fontSize: '0.82rem',
                                whiteSpace: 'nowrap',
                                boxShadow: '0 6px 14px rgba(8, 124, 61, 0.25)',
                              }}
                            >
                              {roleConfig.walletCta}
                            </Button>
                          </Box>
                        </Box>

                        <Box
                          onClick={() =>
                            isWorker ? navigate('/my-bookings') : navigate('/workers')
                          }
                          sx={{
                            p: 1.6,
                            borderRadius: '14px',
                            bgcolor: themeTokens.accentMint,
                            border: '1px solid rgba(11, 138, 67, 0.14)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 1.2,
                            cursor: 'pointer',
                            transition: 'background-color 0.2s ease',
                            '&:hover': { bgcolor: isDark ? '#1B3626' : '#D9F3DF' },
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                            <CardGiftcard sx={{ fontSize: 22, color: themeTokens.primary, flexShrink: 0 }} />
                            <Typography sx={{ fontSize: '0.82rem', fontWeight: 700, color: themeTokens.textPrimary, lineHeight: 1.35 }}>
                              {roleConfig.promoText}
                            </Typography>
                          </Box>
                          <ChevronRight sx={{ fontSize: 20, color: themeTokens.primary, flexShrink: 0 }} />
                        </Box>
                      </Paper>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>

              {/* Right Column: Profile Card + Quick Actions */}
              <Grid item xs={12} xl={3.3} lg={3.5}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, height: '100%' }}>
                  {/* Profile Card */}
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: '20px',
                      bgcolor: themeTokens.cardBg,
                      border: themeTokens.cardBorder,
                      boxShadow: themeTokens.cardShadow,
                      textAlign: 'center',
                    }}
                  >
                    <Box sx={{ position: 'relative', display: 'inline-block', mb: 1.5 }}>
                      <Avatar
                        src={user?.profileImage || undefined}
                        onClick={() => fileInputRef.current?.click()}
                        sx={{
                          width: 82,
                          height: 82,
                          bgcolor: '#087C3D',
                          fontSize: '2rem',
                          fontWeight: 800,
                          border: '3px solid #E7F7EA',
                          cursor: 'pointer',
                        }}
                      >
                        {userDisplayName.charAt(0).toUpperCase()}
                      </Avatar>
                      <Tooltip title="Upload Profile Picture">
                        <IconButton
                          size="small"
                          onClick={() => fileInputRef.current?.click()}
                          sx={{
                            position: 'absolute',
                            bottom: 0,
                            right: -2,
                            width: 28,
                            height: 28,
                            bgcolor: '#0B8A43',
                            color: '#FFFFFF',
                            border: '2px solid #FFFFFF',
                            '&:hover': { bgcolor: '#075B32' },
                          }}
                        >
                          <PhotoCamera sx={{ fontSize: 15 }} />
                        </IconButton>
                      </Tooltip>
                    </Box>

                    <Typography sx={{ fontWeight: 800, fontSize: '1.18rem', color: themeTokens.textPrimary }}>
                      {userDisplayName}
                    </Typography>
                    <Typography sx={{ fontSize: '0.82rem', color: themeTokens.textSecondary, mb: 1.2 }}>
                      {isWorker
                        ? `${dashboardObjects.professionLabel} • Rs. ${dashboardObjects.hourlyRate}/hr`
                        : userEmail}
                    </Typography>

                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.6, mb: 1.6 }}>
                      <Star sx={{ fontSize: 18, color: '#F5B400' }} />
                      <Typography sx={{ fontWeight: 800, fontSize: '0.88rem', color: themeTokens.textPrimary }}>
                        {roleConfig.ratingScore}
                      </Typography>
                      <Typography sx={{ fontSize: '0.84rem', color: themeTokens.textSecondary }}>
                        {roleConfig.ratingCountLabel}
                      </Typography>
                    </Box>

                    <Box
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 0.7,
                        px: 1.75,
                        py: 0.6,
                        borderRadius: '999px',
                        bgcolor: '#E5F7E9',
                        color: '#087C3D',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        mb: 2.2,
                      }}
                    >
                      <VerifiedUser sx={{ fontSize: 16 }} />
                      {roleConfig.verifiedBadge}
                    </Box>

                    <Divider sx={{ borderColor: 'rgba(11, 138, 67, 0.1)', mb: 1.8 }} />

                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 2 }}>
                      <CalendarMonth sx={{ fontSize: 18, color: '#087C3D' }} />
                      <Box sx={{ textAlign: 'left' }}>
                        <Typography sx={{ fontSize: '0.74rem', color: themeTokens.textSecondary, lineHeight: 1.15 }}>
                          Member Since
                        </Typography>
                        <Typography sx={{ fontSize: '0.86rem', fontWeight: 800, color: themeTokens.textPrimary, lineHeight: 1.2 }}>
                          {dashboardObjects.memberSince}
                        </Typography>
                      </Box>
                    </Box>

                    <Button
                      fullWidth
                      size="small"
                      variant="outlined"
                      onClick={() => setActiveTab('settings')}
                      sx={{
                        borderRadius: '999px',
                        borderColor: isDark ? 'rgba(74, 222, 128, 0.35)' : 'rgba(11, 138, 67, 0.3)',
                        color: themeTokens.primary,
                        fontWeight: 700,
                        fontSize: '0.8rem',
                      }}
                    >
                      Edit My Details
                    </Button>
                  </Paper>

                  {/* Quick Actions Card */}
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.5,
                      flexGrow: 1,
                      borderRadius: '20px',
                      bgcolor: themeTokens.cardBg,
                      border: themeTokens.cardBorder,
                      boxShadow: themeTokens.cardShadow,
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 2 }}>
                      <Bolt sx={{ fontSize: 20, color: '#0B8A43' }} />
                      <Typography sx={{ fontWeight: 800, fontSize: '1.02rem', color: themeTokens.textPrimary }}>
                        Quick Actions
                      </Typography>
                    </Box>

                    <Grid container spacing={1.5}>
                      {roleConfig.quickActions.map((action) => {
                        const ActionIcon = action.icon;
                        return (
                          <Grid item xs={6} key={action.id}>
                            <Box
                              onClick={() => handleQuickAction(action)}
                              sx={{
                                p: 1.75,
                                borderRadius: '16px',
                                bgcolor: themeTokens.surfaceMuted,
                                border: '1px solid rgba(11, 138, 67, 0.1)',
                                textAlign: 'center',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease',
                                '&:hover': {
                                  bgcolor: isDark ? '#1B3626' : '#EFFAF1',
                                  borderColor: 'rgba(11, 138, 67, 0.28)',
                                  transform: 'translateY(-2px)',
                                },
                              }}
                            >
                              <Box
                                sx={{
                                  width: 40,
                                  height: 40,
                                  borderRadius: '50%',
                                  bgcolor: isDark
                                    ? action.iconColor === '#F5B400'
                                      ? 'rgba(250, 204, 21, 0.16)'
                                      : 'rgba(34, 197, 94, 0.16)'
                                    : action.iconBg,
                                  color: action.iconColor,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  mx: 'auto',
                                  mb: 1,
                                }}
                              >
                                <ActionIcon sx={{ fontSize: 20 }} />
                              </Box>
                              <Typography
                                sx={{
                                  fontSize: '0.78rem',
                                  fontWeight: 700,
                                  color: themeTokens.textPrimary,
                                  lineHeight: 1.25,
                                }}
                              >
                                {action.label}
                              </Typography>
                            </Box>
                          </Grid>
                        );
                      })}
                    </Grid>
                  </Paper>
                </Box>
              </Grid>
            </Grid>
          )}

          {/* Worker Profile Setup / Edit View */}
          {activeTab === 'workerProfile' && isWorker && (
            <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3.5 }, borderRadius: '20px', border: themeTokens.cardBorder }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 3 }}>
                <Box>
                  <Typography variant="h6" fontWeight={800} color={themeTokens.textPrimary}>
                    Worker Profile Setup
                  </Typography>
                  <Typography variant="body2" color={themeTokens.textSecondary}>
                    Keep your trade, hourly rate, city, and skills up to date for customers.
                  </Typography>
                </Box>
                {workerProfile && (
                  <Button
                    variant="outlined"
                    onClick={() => navigate(`/workers/${user.id}`)}
                    sx={{ borderRadius: '999px', fontWeight: 700 }}
                  >
                    View Public Profile
                  </Button>
                )}
              </Box>

              <form onSubmit={handleWorkerSubmit}>
                <Grid container spacing={2.5}>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      select
                      label="Profession"
                      name="profession"
                      value={formData.profession}
                      onChange={handleWorkerChange}
                      required
                      SelectProps={{ displayEmpty: true }}
                      sx={fieldInputStyle}
                    >
                      <MenuItem value="electrician">Electrician</MenuItem>
                      <MenuItem value="plumber">Plumber</MenuItem>
                      <MenuItem value="carpenter">Carpenter</MenuItem>
                      <MenuItem value="painter">Painter</MenuItem>
                      <MenuItem value="mason">Mason</MenuItem>
                      <MenuItem value="cleaner">Cleaner</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Years of Experience"
                      name="experience"
                      type="number"
                      value={formData.experience}
                      onChange={handleWorkerChange}
                      required
                      sx={fieldInputStyle}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Description"
                      name="description"
                      multiline
                      rows={3}
                      value={formData.description}
                      onChange={handleWorkerChange}
                      required
                      sx={fieldInputStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="Hourly Rate (Rs.)"
                      name="hourlyRate"
                      type="number"
                      value={formData.hourlyRate}
                      onChange={handleWorkerChange}
                      required
                      sx={fieldInputStyle}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      label="City"
                      name="city"
                      value={formData.location.city}
                      onChange={handleWorkerChange}
                      required
                      sx={fieldInputStyle}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Skills (comma separated)"
                      name="skills"
                      value={formData.skills}
                      onChange={handleWorkerChange}
                      helperText="e.g., Wiring, Repair, Installation"
                      sx={fieldInputStyle}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      sx={{
                        px: 4,
                        py: 1.3,
                        background: themeTokens.primaryGradient,
                        borderRadius: '999px',
                        fontWeight: 700,
                      }}
                    >
                      {workerProfile ? 'Update Profile' : 'Create Profile'}
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Paper>
          )}

          {/* Secondary Sidebar Views */}
          {activeTab === 'bookings' && (
            <Paper elevation={0} sx={{ p: 3, borderRadius: '20px', border: themeTokens.cardBorder }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
                <Typography variant="h6" fontWeight={800} color={themeTokens.textPrimary}>
                  {isWorker ? 'Job Requests' : 'My Bookings'}
                </Typography>
                <Button variant="contained" onClick={() => navigate('/my-bookings')} sx={{ background: themeTokens.primaryGradient, borderRadius: '999px' }}>
                  Open Full Bookings Page
                </Button>
              </Box>
              {dashboardObjects.upcomingBooking ? (
                <Typography color={themeTokens.textSecondary} sx={{ mb: 2 }}>
                  Next scheduled {isWorker ? 'job' : 'service'}: <strong>{dashboardObjects.upcomingBooking.title}</strong> ({dashboardObjects.upcomingBooking.workerName}) on {dashboardObjects.upcomingBooking.dateLabel} at {dashboardObjects.upcomingBooking.timeLabel}.
                </Typography>
              ) : (
                <Typography color={themeTokens.textSecondary} sx={{ mb: 2 }}>
                  {isWorker
                    ? 'You have no upcoming job requests at the moment.'
                    : 'You have no upcoming bookings at the moment.'}
                </Typography>
              )}
              {!isWorker && (
                <Button variant="outlined" onClick={() => navigate('/workers')} sx={{ borderRadius: '999px' }}>
                  Book Another Service
                </Button>
              )}
            </Paper>
          )}

          {activeTab === 'favorites' && (
            <Paper elevation={0} sx={{ p: 3, borderRadius: '20px', border: themeTokens.cardBorder }}>
              <Typography variant="h6" fontWeight={800} color={themeTokens.textPrimary} sx={{ mb: 2.5 }}>
                Favorite Professionals
              </Typography>
              <Grid container spacing={2.5}>
                {dashboardObjects.favorites.map((fav) => (
                  <Grid item xs={12} sm={6} key={fav.id}>
                    <Box sx={{ p: 2, borderRadius: '16px', bgcolor: themeTokens.surfaceMuted, border: '1px solid rgba(11, 138, 67, 0.12)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar src={fav.image} sx={{ width: 52, height: 52 }} />
                        <Box>
                          <Typography fontWeight={800} color={themeTokens.textPrimary}>{fav.name}</Typography>
                          <Typography variant="body2" color={themeTokens.textSecondary}>{fav.profession} &bull; {fav.city}</Typography>
                          <Typography variant="caption" fontWeight={700} color="#087C3D">{fav.rate} &bull; ⭐ {fav.rating}</Typography>
                        </Box>
                      </Box>
                      <IconButton onClick={() => navigate('/workers')} sx={{ color: '#087C3D' }}>
                        <Favorite />
                      </IconButton>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          )}

          {activeTab === 'reviews' && (
            <Paper elevation={0} sx={{ p: 3, borderRadius: '20px', border: themeTokens.cardBorder }}>
              <Typography variant="h6" fontWeight={800} color={themeTokens.textPrimary} sx={{ mb: 2.5 }}>
                {isWorker ? 'Client Reviews & Ratings' : 'Your Reviews & Ratings'}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {dashboardObjects.reviews.map((rev) => (
                  <Box key={rev.id} sx={{ p: 2, borderRadius: '16px', bgcolor: themeTokens.surfaceMuted, border: '1px solid rgba(11, 138, 67, 0.12)' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography fontWeight={800} color={themeTokens.textPrimary}>{rev.workerName} — {rev.service}</Typography>
                      <Typography fontWeight={800} color="#087C3D">⭐ {rev.rating}</Typography>
                    </Box>
                    <Typography variant="body2" color={themeTokens.textSecondary} sx={{ mb: 0.5 }}>{rev.comment}</Typography>
                    <Typography variant="caption" color="#64748B">{rev.date}</Typography>
                  </Box>
                ))}
              </Box>
            </Paper>
          )}

          {activeTab === 'wallet' && (
            <Paper elevation={0} sx={{ p: 3, borderRadius: '20px', border: themeTokens.cardBorder }}>
              <Typography variant="h6" fontWeight={800} color={themeTokens.textPrimary} sx={{ mb: 1 }}>
                {isWorker ? 'GharFix Earnings' : 'GharFix Wallet'}
              </Typography>
              <Typography variant="h4" fontWeight={900} color="#087C3D" sx={{ mb: 2 }}>
                Rs. {walletBalance.toLocaleString()}
              </Typography>
              <Button variant="contained" startIcon={<Add />} onClick={() => setWalletDialogOpen(true)} sx={{ background: themeTokens.primaryGradient, borderRadius: '999px' }}>
                {isWorker ? 'Request Withdrawal' : 'Add Money to Wallet'}
              </Button>
            </Paper>
          )}

          {activeTab === 'notifications' && (
            <Paper elevation={0} sx={{ p: 3, borderRadius: '20px', border: themeTokens.cardBorder }}>
              <Typography variant="h6" fontWeight={800} color={themeTokens.textPrimary} sx={{ mb: 2.5 }}>
                Notifications
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                {dashboardObjects.notifications.map((n) => (
                  <Box key={n.id} sx={{ p: 2, borderRadius: '14px', bgcolor: themeTokens.surfaceMuted, border: '1px solid rgba(11, 138, 67, 0.12)', display: 'flex', justifyContent: 'space-between', gap: 2 }}>
                    <Box>
                      <Typography fontWeight={800} color={themeTokens.textPrimary}>{n.title}</Typography>
                      <Typography variant="body2" color={themeTokens.textSecondary}>{n.detail}</Typography>
                    </Box>
                    <Typography variant="caption" color="#64748B" sx={{ whiteSpace: 'nowrap' }}>{n.time}</Typography>
                  </Box>
                ))}
              </Box>
            </Paper>
          )}

          {activeTab === 'support' && (
            <Paper elevation={0} sx={{ p: 3, borderRadius: '20px', border: themeTokens.cardBorder }}>
              <Typography variant="h6" fontWeight={800} color={themeTokens.textPrimary} sx={{ mb: 1 }}>
                {isWorker ? 'Partner Support' : 'Customer Support'}
              </Typography>
              <Typography variant="body2" color={themeTokens.textSecondary} sx={{ mb: 2 }}>
                Need help with a booking or payout? Send us a message and our support desk will reply promptly.
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={3}
                placeholder="Describe how we can help..."
                value={supportMessage}
                onChange={(e) => setSupportMessage(e.target.value)}
                sx={{ ...fieldInputStyle, mb: 2 }}
              />
              <Button
                variant="contained"
                onClick={() => {
                  if (supportMessage.trim()) {
                    setNotice({
                      type: 'success',
                      text: 'Support ticket submitted! Our team will reach out shortly.',
                    });
                    setSupportMessage('');
                  }
                }}
                sx={{ background: themeTokens.primaryGradient, borderRadius: '999px' }}
              >
                Send Message
              </Button>
            </Paper>
          )}

          {activeTab === 'settings' && (
            <Paper elevation={0} sx={{ p: 3, borderRadius: '20px', border: themeTokens.cardBorder }}>
              <Typography variant="h6" fontWeight={800} color={themeTokens.textPrimary} sx={{ mb: 2.5 }}>
                Account Settings
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2.5,
                  flexWrap: 'wrap',
                  mb: 3,
                  p: 2,
                  borderRadius: '16px',
                  bgcolor: themeTokens.surfaceMuted,
                  border: '1px solid rgba(11, 138, 67, 0.14)',
                }}
              >
                <Avatar
                  src={user?.profileImage || undefined}
                  sx={{
                    width: 68,
                    height: 68,
                    bgcolor: '#087C3D',
                    fontSize: '1.6rem',
                    fontWeight: 800,
                  }}
                >
                  {userDisplayName.charAt(0).toUpperCase()}
                </Avatar>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography fontWeight={800} color={themeTokens.textPrimary} sx={{ mb: 0.4 }}>
                    Profile Picture
                  </Typography>
                  <Typography variant="body2" color={themeTokens.textSecondary} sx={{ mb: 1.2 }}>
                    Upload a clear photo (JPG, PNG, or WEBP) to display on your profile.
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1.2, flexWrap: 'wrap' }}>
                    <Button
                      size="small"
                      variant="contained"
                      startIcon={<PhotoCamera />}
                      onClick={() => fileInputRef.current?.click()}
                      sx={{ background: themeTokens.primaryGradient, borderRadius: '999px' }}
                    >
                      Upload Photo
                    </Button>
                    {user?.profileImage && (
                      <Button
                        size="small"
                        variant="outlined"
                        color="error"
                        startIcon={<DeleteOutline />}
                        onClick={handleRemoveProfilePicture}
                        sx={{ borderRadius: '999px' }}
                      >
                        Remove
                      </Button>
                    )}
                  </Box>
                </Box>
              </Box>
              <form onSubmit={handlePersonalSubmit}>
                <Grid container spacing={2.5}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Full Name"
                      name="name"
                      value={personalForm.name}
                      onChange={handlePersonalChange}
                      required
                      sx={fieldInputStyle}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email Address"
                      value={userEmail}
                      disabled
                      sx={fieldInputStyle}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Phone Number"
                      name="phone"
                      placeholder="e.g. +92 300 1234567"
                      value={personalForm.phone}
                      onChange={handlePersonalChange}
                      sx={fieldInputStyle}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="CNIC (Optional)"
                      name="cnic"
                      placeholder="e.g. 35202-1234567-1"
                      value={personalForm.cnic}
                      onChange={handlePersonalChange}
                      sx={fieldInputStyle}
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label="City"
                      name="city"
                      placeholder="e.g. Lahore"
                      value={personalForm.city}
                      onChange={handlePersonalChange}
                      sx={fieldInputStyle}
                    />
                  </Grid>
                  <Grid item xs={12} sm={5}>
                    <TextField
                      fullWidth
                      label="Street Address"
                      name="street"
                      placeholder="e.g. House 12, Block B, Gulberg"
                      value={personalForm.street}
                      onChange={handlePersonalChange}
                      sx={fieldInputStyle}
                    />
                  </Grid>
                  <Grid item xs={12} sm={3}>
                    <TextField
                      fullWidth
                      label="Postal Code"
                      name="pincode"
                      placeholder="e.g. 54000"
                      value={personalForm.pincode}
                      onChange={handlePersonalChange}
                      sx={fieldInputStyle}
                    />
                  </Grid>
                  <Grid item xs={12} sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', alignItems: 'center' }}>
                    <Button
                      type="submit"
                      variant="contained"
                      sx={{
                        background: themeTokens.primaryGradient,
                        borderRadius: '999px',
                        px: 3.5,
                        py: 1.1,
                        fontWeight: 700,
                      }}
                    >
                      Save Personal Details
                    </Button>
                    {isWorker && (
                      <Button
                        variant="outlined"
                        onClick={() => setActiveTab('workerProfile')}
                        sx={{ borderRadius: '999px', fontWeight: 700 }}
                      >
                        Edit Worker Trade Details
                      </Button>
                    )}
                  </Grid>
                </Grid>
              </form>
            </Paper>
          )}
        </Box>
      </Box>

      {/* Hidden File Input for Profile Picture Upload */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleProfilePictureChange}
      />

      {/* Wallet / Withdrawal Dialog */}
      <Dialog open={walletDialogOpen} onClose={() => setWalletDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ fontWeight: 800, color: themeTokens.textPrimary }}>
          {isWorker ? 'Withdraw Earnings' : 'Add Money to Wallet'}
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Amount (Rs.)"
            type="number"
            value={walletAmount}
            onChange={(e) => setWalletAmount(e.target.value)}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={() => setWalletDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleWalletConfirm} sx={{ background: themeTokens.primaryGradient, borderRadius: '999px' }}>
            {isWorker ? 'Confirm Withdrawal' : 'Confirm Top-Up'}
          </Button>
        </DialogActions>
      </Dialog>
      </Box>
    </Box>
  );
};

export default Dashboard;
