import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useThemeMode } from '../context/ThemeContext';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { mockCustomers, mockWorkers } from '../data/mockData';
import {
  DASHBOARD_THEME_VARIANTS,
  ACTIVITY_RANGE_VARIANTS,
  DashboardSafetyCardVisual,
  DashboardActivityChart,
  buildAdminDashboardObjects,
} from '../components/CustomerDashboardVisuals';
import { ROLES, isAnyAdminRole } from '../utils/rbac';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Chip,
  Alert,
  Divider,
  Avatar,
  IconButton,
  Drawer,
  Menu,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Switch,
  FormControlLabel,
  Checkbox,
} from '@mui/material';
import {
  Home as HomeIcon,
  People,
  Work,
  VerifiedUser,
  Notifications,
  Settings,
  Logout,
  ArrowForward,
  CheckCircle,
  PendingActions,
  Star,
  LocationOn,
  BarChart,
  AdminPanelSettings,
  Refresh,
  Bolt,
  KeyboardArrowDown,
  Menu as MenuIcon,
  ChevronRight,
  Security,
  SupervisorAccount,
  HowToReg,
  Cancel,
  PersonAdd,
  DeleteOutline,
  Assessment,
} from '@mui/icons-material';

const ADMIN_SIDEBAR_VARIANTS = [
  { id: 'dashboard', label: 'Overview', icon: HomeIcon, roles: ['admin', 'sub_admin'] },
  { id: 'userApprovals', label: 'User Approvals', icon: HowToReg, badgeType: 'pendingUsers', roles: ['admin', 'sub_admin'], perm: 'canApproveUsers' },
  { id: 'verification', label: 'Worker Reviews & Verify', icon: VerifiedUser, badgeType: 'pending', roles: ['admin', 'sub_admin'], perm: 'canVerifyWorkers' },
  { id: 'workers', label: 'Verified Workers', icon: Work, roles: ['admin', 'sub_admin'], perm: 'canVerifyWorkers' },
  { id: 'customers', label: 'Customers', icon: People, roles: ['admin'] },
  { id: 'subAdmins', label: 'Admin Team', icon: SupervisorAccount, roles: ['admin'] },
  { id: 'notifications', label: 'Platform Alerts', icon: Notifications, badgeType: 'alerts', roles: ['admin'] },
  { id: 'settings', label: 'Admin Settings', icon: Settings, roles: ['admin'] },
  { id: 'logout', label: 'Log Out', icon: Logout, roles: ['admin', 'sub_admin'] },
];

const ADMIN_STAT_ICON_MAP = {
  bookings: People,
  completed: CheckCircle,
  progress: PendingActions,
  rating: Star,
};

const ADMIN_QUICK_ACTIONS = [
  {
    id: 'verify',
    label: 'Pending Approvals',
    icon: VerifiedUser,
    iconBg: '#FEF7DF',
    iconColor: '#D97706',
    actionType: 'tab',
    target: 'verification',
  },
  {
    id: 'workers',
    label: 'Verified Workers',
    icon: Work,
    iconBg: '#E7F7EA',
    iconColor: '#0B8A43',
    actionType: 'tab',
    target: 'workers',
  },
  {
    id: 'customers',
    label: 'All Customers',
    icon: People,
    iconBg: '#E7F7EA',
    iconColor: '#0B8A43',
    actionType: 'tab',
    target: 'customers',
  },
  {
    id: 'refresh',
    label: 'Sync Live Data',
    icon: Refresh,
    iconBg: '#E7F7EA',
    iconColor: '#087C3D',
    actionType: 'refresh',
  },
];

const AdminDashboard = ({ themeVariant }) => {
  const { user, logout } = useAuth();
  const { isDark } = useThemeMode();
  const navigate = useNavigate();
  const resolvedVariant = themeVariant || (isDark ? 'mintDark' : 'mint');
  const themeTokens =
    DASHBOARD_THEME_VARIANTS[resolvedVariant] || DASHBOARD_THEME_VARIANTS.mint;

  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activityRange, setActivityRange] = useState('30d');
  const [rangeMenuAnchor, setRangeMenuAnchor] = useState(null);
  const [users, setUsers] = useState([]);
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);
  const [unreadAlertsCount, setUnreadAlertsCount] = useState(0);
  const [userFilter, setUserFilter] = useState('pending');
  const [subAdmins, setSubAdmins] = useState([]);
  const [subAdminDialogOpen, setSubAdminDialogOpen] = useState(false);
  const [subAdminForm, setSubAdminForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    dashboardAccess: true,
    canApproveUsers: true,
    canVerifyWorkers: true,
  });
  const [perfDialog, setPerfDialog] = useState({ open: false, worker: null });

  const isSuperAdmin = user?.role === ROLES.ADMIN;
  const isSubAdmin = user?.role === ROLES.SUB_ADMIN;

  const visibleSidebarItems = useMemo(() => {
    return ADMIN_SIDEBAR_VARIANTS.filter((item) => {
      if (isSuperAdmin) return true;
      if (!isSubAdmin) return false;
      if (!item.roles.includes('sub_admin')) return false;
      if (item.perm && user?.permissions && user.permissions[item.perm] === false) {
        return false;
      }
      return true;
    });
  }, [isSuperAdmin, isSubAdmin, user?.permissions]);

  useEffect(() => {
    if (isAnyAdminRole(user?.role)) {
      fetchData();
    } else {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const requests = [API.get('/admin/users'), API.get('/admin/workers')];
      if (user?.role === ROLES.ADMIN) {
        requests.push(API.get('/admin/sub-admins'));
      }
      const [usersRes, workersRes, subAdminsRes] = await Promise.all(requests);
      setUsers(usersRes.data || []);
      setWorkers(workersRes.data || []);
      if (subAdminsRes?.data) {
        setSubAdmins(subAdminsRes.data);
      }
    } catch (err) {
      setUsers(mockCustomers);
      setWorkers(mockWorkers);
    } finally {
      setLoading(false);
    }
  };

  const handleUserApproval = async (userId, status) => {
    try {
      const res = await API.put(`/admin/users/${userId}/status`, { status });
      setUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, accountStatus: res.data?.user?.accountStatus || status } : u))
      );
      setNotice({
        type: status === 'approved' ? 'success' : 'info',
        text: `User ${status === 'approved' ? 'accepted' : 'rejected'} successfully.`,
      });
    } catch (err) {
      setNotice({
        type: 'error',
        text: err?.response?.data?.message || 'Failed to update user approval status.',
      });
    }
  };

  const handleCreateSubAdmin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/admin/sub-admins', {
        name: subAdminForm.name,
        email: subAdminForm.email,
        password: subAdminForm.password,
        phone: subAdminForm.phone,
        dashboardAccess: subAdminForm.dashboardAccess,
        permissions: {
          canApproveUsers: subAdminForm.canApproveUsers,
          canVerifyWorkers: subAdminForm.canVerifyWorkers,
        },
      });
      if (res.data?.subAdmin) {
        setSubAdmins((prev) => [res.data.subAdmin, ...prev]);
      }
      setSubAdminDialogOpen(false);
      setSubAdminForm({
        name: '',
        email: '',
        password: '',
        phone: '',
        dashboardAccess: true,
        canApproveUsers: true,
        canVerifyWorkers: true,
      });
      setNotice({ type: 'success', text: 'Sub-Admin account created successfully!' });
    } catch (err) {
      setNotice({
        type: 'error',
        text: err?.response?.data?.message || 'Failed to create Sub-Admin account.',
      });
    }
  };

  const handleToggleSubAdminAccess = async (subAdminId, nextAccess) => {
    try {
      const res = await API.put(`/admin/sub-admins/${subAdminId}/access`, {
        dashboardAccess: nextAccess,
      });
      setSubAdmins((prev) =>
        prev.map((s) => (s._id === subAdminId ? res.data.subAdmin : s))
      );
      setNotice({
        type: 'success',
        text: `Dashboard access ${nextAccess ? 'granted' : 'revoked'} for Sub-Admin.`,
      });
    } catch (err) {
      setNotice({ type: 'error', text: 'Failed to update Sub-Admin access.' });
    }
  };

  const handleDeleteSubAdmin = async (subAdminId) => {
    if (!window.confirm('Remove this Sub-Admin account permanently?')) return;
    try {
      await API.delete(`/admin/sub-admins/${subAdminId}`);
      setSubAdmins((prev) => prev.filter((s) => s._id !== subAdminId));
      setNotice({ type: 'info', text: 'Sub-Admin removed.' });
    } catch (err) {
      setNotice({ type: 'error', text: 'Failed to remove Sub-Admin.' });
    }
  };

  const handleVerify = async (workerProfileId) => {
    try {
      await API.put(`/admin/workers/${workerProfileId}/verify`);
      setWorkers((prev) =>
        prev.map((w) => (w._id === workerProfileId ? { ...w, verified: true } : w))
      );
      setNotice({ type: 'success', text: 'Worker verified successfully!' });
    } catch (err) {
      setNotice({ type: 'error', text: 'Failed to verify worker.' });
    }
  };

  const handleUnverify = async (workerProfileId) => {
    try {
      await API.put(`/admin/workers/${workerProfileId}/unverify`);
      setWorkers((prev) =>
        prev.map((w) => (w._id === workerProfileId ? { ...w, verified: false } : w))
      );
      setNotice({
        type: 'info',
        text: 'Worker unverified and moved to Worker Reviews & Verify.',
      });
    } catch (err) {
      setNotice({ type: 'error', text: 'Failed to unverify worker.' });
    }
  };

  const handleRemove = async (workerProfileId) => {
    if (
      !window.confirm(
        'Are you sure you want to remove this worker? Their role will be reverted to Customer.'
      )
    ) {
      return;
    }
    try {
      await API.delete(`/admin/workers/${workerProfileId}`);
      setWorkers((prev) => prev.filter((w) => w._id !== workerProfileId));
      setNotice({ type: 'info', text: 'Worker removed and reverted to customer.' });
    } catch (err) {
      setNotice({ type: 'error', text: 'Failed to remove worker.' });
    }
  };

  const adminObjects = useMemo(
    () => buildAdminDashboardObjects(user, users, workers),
    [user, users, workers]
  );

  const visibleQuickActions = useMemo(() => {
    if (isSuperAdmin) return ADMIN_QUICK_ACTIONS;
    return [
      ...(user?.permissions?.canApproveUsers !== false
        ? [
            {
              id: 'userApprovals',
              label: 'User Approvals',
              icon: HowToReg,
              iconBg: '#DBEAFE',
              iconColor: '#1D4ED8',
              actionType: 'tab',
              target: 'userApprovals',
            },
          ]
        : []),
      ...(user?.permissions?.canVerifyWorkers !== false
        ? [
            {
              id: 'verify',
              label: 'Worker Verify',
              icon: VerifiedUser,
              iconBg: '#FEF7DF',
              iconColor: '#D97706',
              actionType: 'tab',
              target: 'verification',
            },
            {
              id: 'workers',
              label: 'Verified Workers',
              icon: Work,
              iconBg: '#E7F7EA',
              iconColor: '#0B8A43',
              actionType: 'tab',
              target: 'workers',
            },
          ]
        : []),
      {
        id: 'refresh',
        label: 'Sync Live Data',
        icon: Refresh,
        iconBg: '#E7F7EA',
        iconColor: '#087C3D',
        actionType: 'refresh',
      },
    ];
  }, [isSuperAdmin, user?.permissions]);

  const overviewStatCards = useMemo(() => {
    if (isSuperAdmin) return adminObjects.statCards;
    const pendingUsersCount = users.filter((u) => u.accountStatus === 'pending').length;
    const approvedUsersCount = users.filter((u) => (u.accountStatus || 'approved') === 'approved').length;
    return [
      {
        variant: 'progress',
        label: 'Pending Users',
        value: pendingUsersCount,
        iconBg: '#DBEAFE',
        iconColor: '#1D4ED8',
        targetTab: 'userApprovals',
      },
      {
        variant: 'completed',
        label: 'Approved Users',
        value: approvedUsersCount,
        iconBg: '#0B8A43',
        iconColor: '#FFFFFF',
        targetTab: 'userApprovals',
      },
      {
        variant: 'rating',
        label: 'Pending Workers',
        value: adminObjects.pendingCount,
        iconBg: '#FEF7DF',
        iconColor: '#D97706',
        targetTab: 'verification',
      },
      {
        variant: 'bookings',
        label: 'Verified Workers',
        value: adminObjects.verifiedCount,
        iconBg: '#E7F7EA',
        iconColor: '#0B8A43',
        targetTab: 'workers',
      },
    ];
  }, [isSuperAdmin, adminObjects, users]);

  useEffect(() => {
    const pendingKey = adminObjects.pendingCount > 0 ? `pending:${adminObjects.pendingCount}` : '';
    if (!pendingKey) {
      setUnreadAlertsCount(0);
      return;
    }
    const seen = localStorage.getItem('gharfix_admin_seen_alert') || '';
    setUnreadAlertsCount(seen === pendingKey ? 0 : 1);
  }, [adminObjects.pendingCount]);

  const handleSidebarClick = (item) => {
    setMobileOpen(false);
    if (item.id === 'logout') {
      logout();
      navigate('/');
      return;
    }
    if (item.id === 'notifications') {
      if (adminObjects.pendingCount > 0) {
        localStorage.setItem('gharfix_admin_seen_alert', `pending:${adminObjects.pendingCount}`);
      }
      setUnreadAlertsCount(0);
    }
    setActiveTab(item.id);
  };

  const handleQuickAction = (action) => {
    if (action.actionType === 'tab') {
      setActiveTab(action.target);
    } else if (action.actionType === 'refresh') {
      fetchData();
      setNotice({ type: 'success', text: 'Platform data refreshed.' });
    }
  };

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
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.6 }}>
          {visibleSidebarItems.map((item) => {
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

                {item.badgeType === 'pendingUsers' &&
                  users.filter((u) => u.accountStatus === 'pending').length > 0 && (
                    <Box
                      sx={{
                        minWidth: 22,
                        height: 20,
                        px: 0.7,
                        borderRadius: '999px',
                        bgcolor: isActive ? 'rgba(255,255,255,0.25)' : '#DBEAFE',
                        color: isActive ? '#FFFFFF' : '#1D4ED8',
                        fontSize: '0.73rem',
                        fontWeight: 800,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {users.filter((u) => u.accountStatus === 'pending').length}
                    </Box>
                  )}

                {item.badgeType === 'pending' && adminObjects.pendingCount > 0 && (
                  <Box
                    sx={{
                      minWidth: 22,
                      height: 20,
                      px: 0.7,
                      borderRadius: '999px',
                      bgcolor: isActive ? 'rgba(255,255,255,0.25)' : '#FEF3C7',
                      color: isActive ? '#FFFFFF' : '#B45309',
                      fontSize: '0.73rem',
                      fontWeight: 800,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {adminObjects.pendingCount}
                  </Box>
                )}

                {item.badgeType === 'alerts' && unreadAlertsCount > 0 && (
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
                    {unreadAlertsCount}
                  </Box>
                )}
              </Box>
            );
          })}
        </Box>
      </Box>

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
        <DashboardSafetyCardVisual variant="emerald" />
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: '0.95rem',
            lineHeight: 1.25,
            color: themeTokens.textPrimary,
            mb: 0.6,
          }}
        >
          Platform Trust
          <br />
          &amp; Safety
        </Typography>
        <Typography
          sx={{
            fontSize: '0.74rem',
            color: themeTokens.textSecondary,
            fontWeight: 600,
          }}
        >
          Admin Verification Center
        </Typography>
      </Box>
    </Box>
  );

  const userDisplayName = user?.name || 'GharFix Administrator';
  const userEmail = user?.email || 'admin@gharfix.com';

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
        sx={{ background: themeTokens.shellBg }}
      >
        <CircularProgress sx={{ color: '#087C3D' }} />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', background: themeTokens.shellBg }}>
      <Navbar />
      <Box sx={{ display: 'flex', flexGrow: 1, minHeight: 0 }}>
        {/* Desktop Sidebar */}
        <Box sx={{ display: { xs: 'none', lg: 'block' }, flexShrink: 0 }}>
          {sidebarContent}
        </Box>

        {/* Mobile Drawer */}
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

        {/* Main Content */}
        <Box sx={{ flexGrow: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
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
                  aria-label="Open admin menu"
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
                  {ADMIN_SIDEBAR_VARIANTS.find((n) => n.id === activeTab)?.label || 'Admin Portal'}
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

          {/* Body */}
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
                    {/* Welcome Banner */}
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
                          src="/images/modern-villa-showcase.jpg"
                          alt="GharFix Admin"
                          sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            objectPosition: 'center',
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
                          Welcome back, {adminObjects.firstName}! 👋
                        </Typography>
                        <Typography
                          sx={{
                            color: themeTokens.textSecondary,
                            fontSize: '0.94rem',
                            fontWeight: 500,
                            mb: 2.25,
                          }}
                        >
                          {isSuperAdmin
                            ? 'Monitor platform activity, verify professionals, and manage users.'
                            : 'Review new user requests, check worker performance, and verify professionals.'}
                        </Typography>
                        <Button
                          variant="contained"
                          endIcon={<ArrowForward sx={{ fontSize: 18 }} />}
                          onClick={() =>
                            setActiveTab(
                              isSuperAdmin || user?.permissions?.canApproveUsers === false
                                ? 'verification'
                                : 'userApprovals'
                            )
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
                            '&:hover': { background: themeTokens.primaryHover },
                          }}
                        >
                          {isSuperAdmin || user?.permissions?.canApproveUsers === false
                            ? 'Review Verifications'
                            : 'Review User Approvals'}
                        </Button>
                      </Box>
                    </Paper>

                    {/* 4 Stat Cards */}
                    <Grid container spacing={2}>
                      {overviewStatCards.map((stat) => {
                        const StatIcon = ADMIN_STAT_ICON_MAP[stat.variant] || People;
                        return (
                          <Grid item xs={6} sm={3} key={stat.label}>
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
                                        : stat.iconColor === '#F5B400' || stat.iconColor === '#D97706'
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

                    {/* Verification Spotlight Card */}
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
                          <VerifiedUser sx={{ fontSize: 20, color: '#087C3D' }} />
                          <Typography sx={{ fontWeight: 800, fontSize: '1.05rem', color: themeTokens.textPrimary }}>
                            Verification Queue Spotlight
                          </Typography>
                        </Box>
                        <Button
                          size="small"
                          endIcon={<ArrowForward sx={{ fontSize: 15 }} />}
                          onClick={() => setActiveTab('verification')}
                          sx={{
                            color: themeTokens.textPrimary,
                            fontWeight: 700,
                            fontSize: '0.84rem',
                            '&:hover': { bgcolor: '#F3FBF4', color: '#087C3D' },
                          }}
                        >
                          View Queue
                        </Button>
                      </Box>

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
                            src={adminObjects.spotlightWorker.image}
                            alt={adminObjects.spotlightWorker.profession}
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
                                {adminObjects.spotlightWorker.name}
                              </Typography>
                              <Box
                                sx={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: 0.5,
                                  px: 1.1,
                                  py: 0.25,
                                  borderRadius: '999px',
                                  bgcolor: adminObjects.spotlightWorker.verified ? '#E0F5E6' : '#FEF3C7',
                                  color: adminObjects.spotlightWorker.verified ? '#087C3D' : '#B45309',
                                  fontSize: '0.74rem',
                                  fontWeight: 700,
                                }}
                              >
                                {adminObjects.spotlightWorker.verified ? 'Verified' : 'Pending Review'}
                              </Box>
                            </Box>

                            <Typography sx={{ fontSize: '0.84rem', fontWeight: 600, color: themeTokens.textSecondary, mb: 0.4 }}>
                              {adminObjects.spotlightWorker.profession} &bull; ⭐ {adminObjects.spotlightWorker.rating} ({adminObjects.spotlightWorker.reviews} reviews)
                            </Typography>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, color: themeTokens.textSecondary }}>
                              <LocationOn sx={{ fontSize: 15, color: '#64748B' }} />
                              <Typography sx={{ fontSize: '0.82rem', fontWeight: 500 }}>
                                {adminObjects.spotlightWorker.city}
                              </Typography>
                            </Box>
                          </Box>
                        </Box>

                        <Button
                          variant="outlined"
                          endIcon={<ArrowForward sx={{ fontSize: 16 }} />}
                          onClick={() =>
                            !adminObjects.spotlightWorker.verified &&
                              adminObjects.spotlightWorker.id !== 'admin-sample-1'
                              ? handleVerify(adminObjects.spotlightWorker.id)
                              : setActiveTab('verification')
                          }
                          sx={{
                            borderRadius: '999px',
                            borderColor: 'rgba(11, 138, 67, 0.35)',
                            color: '#087C3D',
                            fontWeight: 700,
                            fontSize: '0.84rem',
                            px: 2.2,
                            py: 0.8,
                            whiteSpace: 'nowrap',
                            alignSelf: { xs: 'flex-end', sm: 'center' },
                            '&:hover': { borderColor: '#087C3D', bgcolor: '#E7F7EA' },
                          }}
                        >
                          {adminObjects.spotlightWorker.verified ? 'Manage Workers' : 'Verify Now'}
                        </Button>
                      </Box>
                    </Paper>

                    {/* Bottom Row: Platform Activity + Security Summary (Super Admin ONLY) */}
                    {isSuperAdmin && (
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
                                Platform Activity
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
                            unitLabel="Requests"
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
                              <Security sx={{ fontSize: 20, color: '#087C3D' }} />
                              <Typography sx={{ fontWeight: 800, fontSize: '1.02rem', color: themeTokens.textPrimary }}>
                                Active Directory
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
                                {adminObjects.customerCount + adminObjects.verifiedCount} Users
                              </Typography>
                              <Button
                                variant="contained"
                                size="small"
                                onClick={() => setActiveTab('workers')}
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
                                Manage Pros
                              </Button>
                            </Box>
                          </Box>

                          <Box
                            onClick={() => setActiveTab('verification')}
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
                              '&:hover': { bgcolor: isDark ? '#1B3626' : '#D9F3DF' },
                            }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                              <VerifiedUser sx={{ fontSize: 22, color: themeTokens.primary, flexShrink: 0 }} />
                              <Typography sx={{ fontSize: '0.82rem', fontWeight: 700, color: themeTokens.textPrimary, lineHeight: 1.35 }}>
                                {adminObjects.pendingCount} worker application{adminObjects.pendingCount === 1 ? '' : 's'} awaiting approval
                              </Typography>
                            </Box>
                            <ChevronRight sx={{ fontSize: 20, color: themeTokens.primary, flexShrink: 0 }} />
                          </Box>
                        </Paper>
                      </Grid>
                    </Grid>
                    )}
                  </Box>
                </Grid>

                {/* Right Column */}
                <Grid item xs={12} xl={3.3} lg={3.5}>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, height: '100%' }}>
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
                          sx={{
                            width: 82,
                            height: 82,
                            bgcolor: '#087C3D',
                            fontSize: '2rem',
                            fontWeight: 800,
                            border: '3px solid #E7F7EA',
                          }}
                        >
                          <AdminPanelSettings sx={{ fontSize: 40 }} />
                        </Avatar>
                        <Box
                          sx={{
                            position: 'absolute',
                            bottom: 2,
                            right: 2,
                            width: 24,
                            height: 24,
                            borderRadius: '50%',
                            bgcolor: '#0B8A43',
                            border: '2px solid #FFFFFF',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <CheckCircle sx={{ fontSize: 15, color: '#FFFFFF' }} />
                        </Box>
                      </Box>

                      <Typography sx={{ fontWeight: 800, fontSize: '1.18rem', color: themeTokens.textPrimary }}>
                        {userDisplayName}
                      </Typography>
                      <Typography sx={{ fontSize: '0.82rem', color: themeTokens.textSecondary, mb: 1.4 }}>
                        {userEmail}
                      </Typography>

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
                        {isSuperAdmin ? 'Super Admin' : 'Sub-Admin'}
                      </Box>

                      <Divider sx={{ borderColor: 'rgba(11, 138, 67, 0.1)', mb: 1.8 }} />

                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                        <Security sx={{ fontSize: 18, color: '#087C3D' }} />
                        <Box sx={{ textAlign: 'left' }}>
                          <Typography sx={{ fontSize: '0.74rem', color: themeTokens.textSecondary, lineHeight: 1.15 }}>
                            Access Level
                          </Typography>
                          <Typography sx={{ fontSize: '0.86rem', fontWeight: 800, color: themeTokens.textPrimary, lineHeight: 1.2 }}>
                            {isSuperAdmin ? 'Full Platform Control' : 'User Approvals & Worker Verify'}
                          </Typography>
                        </Box>
                      </Box>
                    </Paper>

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
                        {visibleQuickActions.map((action) => {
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
                                      ? action.iconColor === '#D97706'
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

            {/* User Approvals (Super Admin & Sub-Admin) */}
            {activeTab === 'userApprovals' && (
              <Paper elevation={0} sx={{ p: 3, borderRadius: '20px', border: themeTokens.cardBorder }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1.5, mb: 2.5 }}>
                  <Typography variant="h6" fontWeight={800} color={themeTokens.textPrimary}>
                    New User Approvals
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {['pending', 'approved', 'rejected', 'all'].map((st) => (
                      <Button
                        key={st}
                        size="small"
                        variant={userFilter === st ? 'contained' : 'outlined'}
                        onClick={() => setUserFilter(st)}
                        sx={{
                          borderRadius: '999px',
                          textTransform: 'capitalize',
                          fontWeight: 700,
                          ...(userFilter === st
                            ? { background: themeTokens.primaryGradient }
                            : { borderColor: '#087C3D', color: themeTokens.primary }),
                        }}
                      >
                        {st} ({st === 'all' ? users.length : users.filter((u) => (u.accountStatus || 'approved') === st).length})
                      </Button>
                    ))}
                  </Box>
                </Box>

                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: themeTokens.surfaceMuted }}>
                        <TableCell><strong>User</strong></TableCell>
                        <TableCell><strong>Role</strong></TableCell>
                        <TableCell><strong>Phone</strong></TableCell>
                        <TableCell><strong>Status</strong></TableCell>
                        <TableCell><strong>Decision</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {users
                        .filter((u) => userFilter === 'all' || (u.accountStatus || 'approved') === userFilter)
                        .map((u) => {
                          const statusVal = u.accountStatus || 'approved';
                          return (
                            <TableRow key={u._id} hover>
                              <TableCell>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                                  <Avatar src={u.profileImage || undefined} sx={{ width: 32, height: 32, bgcolor: '#087C3D', fontSize: '0.85rem' }}>
                                    {(u.name || 'U').charAt(0).toUpperCase()}
                                  </Avatar>
                                  <Box>
                                    <Typography fontWeight={700} fontSize="0.88rem" color={themeTokens.textPrimary}>{u.name}</Typography>
                                    <Typography variant="caption" color={themeTokens.textSecondary}>{u.email}</Typography>
                                  </Box>
                                </Box>
                              </TableCell>
                              <TableCell>
                                <Chip label={u.role} size="small" sx={{ textTransform: 'capitalize', fontWeight: 700, bgcolor: themeTokens.accentMint, color: themeTokens.primary }} />
                              </TableCell>
                              <TableCell>{u.phone || '—'}</TableCell>
                              <TableCell>
                                <Chip
                                  label={statusVal}
                                  size="small"
                                  color={statusVal === 'approved' ? 'success' : statusVal === 'rejected' ? 'error' : 'warning'}
                                  sx={{ textTransform: 'capitalize', fontWeight: 700 }}
                                />
                              </TableCell>
                              <TableCell>
                                <Box sx={{ display: 'flex', gap: 1 }}>
                                  {statusVal !== 'approved' && (
                                    <Button
                                      size="small"
                                      variant="contained"
                                      startIcon={<CheckCircle sx={{ fontSize: 15 }} />}
                                      onClick={() => handleUserApproval(u._id, 'approved')}
                                      sx={{ background: themeTokens.primaryGradient, borderRadius: '999px', textTransform: 'none', fontWeight: 700 }}
                                    >
                                      Accept
                                    </Button>
                                  )}
                                  {statusVal !== 'rejected' && (
                                    <Button
                                      size="small"
                                      variant="outlined"
                                      color="error"
                                      startIcon={<Cancel sx={{ fontSize: 15 }} />}
                                      onClick={() => handleUserApproval(u._id, 'rejected')}
                                      sx={{ borderRadius: '999px', textTransform: 'none', fontWeight: 700 }}
                                    >
                                      Reject
                                    </Button>
                                  )}
                                </Box>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            )}

            {/* Admin Team / Sub-Admins (Super Admin ONLY) */}
            {isSuperAdmin && activeTab === 'subAdmins' && (
              <Paper elevation={0} sx={{ p: 3, borderRadius: '20px', border: themeTokens.cardBorder }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1.5, mb: 2.5 }}>
                  <Box>
                    <Typography variant="h6" fontWeight={800} color={themeTokens.textPrimary}>
                      Admin Team (Sub-Admins)
                    </Typography>
                    <Typography variant="body2" color={themeTokens.textSecondary}>
                      Create sub-admin accounts and control their dashboard access for user approvals and worker verification.
                    </Typography>
                  </Box>
                  <Button
                    variant="contained"
                    startIcon={<PersonAdd />}
                    onClick={() => setSubAdminDialogOpen(true)}
                    sx={{ background: themeTokens.primaryGradient, borderRadius: '999px', textTransform: 'none', fontWeight: 700 }}
                  >
                    Create Sub-Admin
                  </Button>
                </Box>

                {subAdmins.length === 0 ? (
                  <Box sx={{ p: 4, textAlign: 'center', bgcolor: themeTokens.surfaceMuted, borderRadius: '16px' }}>
                    <Typography fontWeight={700} color={themeTokens.textPrimary} sx={{ mb: 0.5 }}>
                      No Sub-Admins Created Yet
                    </Typography>
                    <Typography variant="body2" color={themeTokens.textSecondary}>
                      Click "Create Sub-Admin" to add a team member who can approve new users and verify workers.
                    </Typography>
                  </Box>
                ) : (
                  <TableContainer>
                    <Table>
                      <TableHead>
                        <TableRow sx={{ bgcolor: themeTokens.surfaceMuted }}>
                          <TableCell><strong>Sub-Admin</strong></TableCell>
                          <TableCell><strong>Phone</strong></TableCell>
                          <TableCell><strong>Permissions</strong></TableCell>
                          <TableCell><strong>Dashboard Access</strong></TableCell>
                          <TableCell><strong>Actions</strong></TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {subAdmins.map((sa) => (
                          <TableRow key={sa._id} hover>
                            <TableCell>
                              <Typography fontWeight={700} color={themeTokens.textPrimary}>{sa.name}</Typography>
                              <Typography variant="caption" color={themeTokens.textSecondary}>{sa.email}</Typography>
                            </TableCell>
                            <TableCell>{sa.phone}</TableCell>
                            <TableCell>
                              <Box sx={{ display: 'flex', gap: 0.6, flexWrap: 'wrap' }}>
                                {sa.permissions?.canApproveUsers !== false && (
                                  <Chip size="small" label="User Approvals" sx={{ bgcolor: themeTokens.accentMint, color: themeTokens.primary, fontWeight: 700 }} />
                                )}
                                {sa.permissions?.canVerifyWorkers !== false && (
                                  <Chip size="small" label="Worker Verify" sx={{ bgcolor: '#FEF7DF', color: '#B45309', fontWeight: 700 }} />
                                )}
                              </Box>
                            </TableCell>
                            <TableCell>
                              <FormControlLabel
                                control={
                                  <Switch
                                    color="success"
                                    checked={sa.dashboardAccess !== false}
                                    onChange={(e) => handleToggleSubAdminAccess(sa._id, e.target.checked)}
                                  />
                                }
                                label={sa.dashboardAccess !== false ? 'Active' : 'Revoked'}
                              />
                            </TableCell>
                            <TableCell>
                              <IconButton color="error" onClick={() => handleDeleteSubAdmin(sa._id)}>
                                <DeleteOutline />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                )}
              </Paper>
            )}

            {/* Customers Table */}
            {isSuperAdmin && activeTab === 'customers' && (
              <Paper elevation={0} sx={{ p: 3, borderRadius: '20px', border: themeTokens.cardBorder }}>
                <Typography variant="h6" fontWeight={800} color={themeTokens.textPrimary} sx={{ mb: 2 }}>
                  All Customers ({adminObjects.customerCount})
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: themeTokens.surfaceMuted }}>
                        <TableCell><strong>Name</strong></TableCell>
                        <TableCell><strong>Email</strong></TableCell>
                        <TableCell><strong>Phone</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {users
                        .filter((u) => u.role === 'customer')
                        .map((u) => (
                          <TableRow key={u._id} hover>
                            <TableCell>{u.name}</TableCell>
                            <TableCell>{u.email}</TableCell>
                            <TableCell>{u.phone}</TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            )}

            {/* Workers / Verification Table */}
            {(activeTab === 'workers' || activeTab === 'verification') && (
              <Paper elevation={0} sx={{ p: 3, borderRadius: '20px', border: themeTokens.cardBorder }}>
                <Typography variant="h6" fontWeight={800} color={themeTokens.textPrimary} sx={{ mb: 2 }}>
                  {activeTab === 'workers'
                    ? `Verified Workers (${adminObjects.verifiedCount})`
                    : `Pending Worker Verifications (${adminObjects.pendingCount})`}
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow sx={{ bgcolor: themeTokens.surfaceMuted }}>
                        <TableCell><strong>Worker Name</strong></TableCell>
                        <TableCell><strong>Profession</strong></TableCell>
                        <TableCell><strong>Feedback Rating</strong></TableCell>
                        <TableCell><strong>Status</strong></TableCell>
                        <TableCell><strong>Action</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {workers
                        .filter((w) => (activeTab === 'workers' ? w.verified : !w.verified))
                        .map((w) => (
                          <TableRow key={w._id} hover>
                            <TableCell>{w.userId?.name}</TableCell>
                            <TableCell>
                              <Chip
                                label={w.profession}
                                size="small"
                                sx={{ bgcolor: '#E7F7EA', color: '#087C3D', fontWeight: 700, textTransform: 'capitalize' }}
                              />
                            </TableCell>
                            <TableCell>
                              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Star sx={{ fontSize: 18, color: '#F5B400', mr: 0.5 }} />
                                <Typography
                                  fontWeight="bold"
                                  color={w.averageRating < 3 && w.totalReviews > 0 ? 'error' : '#17243A'}
                                >
                                  {w.averageRating ? w.averageRating.toFixed(1) : 'No rating'}
                                </Typography>
                                <Typography variant="caption" sx={{ ml: 1, color: '#4E5D52' }}>
                                  ({w.totalReviews || 0} reviews)
                                </Typography>
                              </Box>
                            </TableCell>
                            <TableCell>
                              <Chip
                                label={w.verified ? 'Verified' : 'Pending'}
                                color={w.verified ? 'success' : 'warning'}
                                size="small"
                              />
                            </TableCell>
                            <TableCell>
                              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                <Button
                                  variant="outlined"
                                  size="small"
                                  startIcon={<Assessment sx={{ fontSize: 16 }} />}
                                  onClick={() => setPerfDialog({ open: true, worker: w })}
                                  sx={{ borderRadius: '999px', borderColor: '#087C3D', color: themeTokens.primary, textTransform: 'none', fontWeight: 700 }}
                                >
                                  Review Performance
                                </Button>
                                {!w.verified && (
                                  <Button
                                    variant="contained"
                                    size="small"
                                    onClick={() => handleVerify(w._id)}
                                    sx={{ background: themeTokens.primaryGradient, borderRadius: '999px', textTransform: 'none', fontWeight: 700 }}
                                  >
                                    Verify
                                  </Button>
                                )}
                                {w.verified ? (
                                  <Button
                                    variant="outlined"
                                    color="warning"
                                    size="small"
                                    onClick={() => handleUnverify(w._id)}
                                    sx={{ borderRadius: '999px', textTransform: 'none', fontWeight: 700 }}
                                  >
                                    Unverify
                                  </Button>
                                ) : (
                                  isSuperAdmin && (
                                    <Button
                                      variant="outlined"
                                      color="error"
                                      size="small"
                                      onClick={() => handleRemove(w._id)}
                                      sx={{ borderRadius: '999px', textTransform: 'none', fontWeight: 700 }}
                                    >
                                      Remove
                                    </Button>
                                  )
                                )}
                              </Box>
                            </TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            )}

            {/* Platform Alerts */}
            {activeTab === 'notifications' && (
              <Paper elevation={0} sx={{ p: 3, borderRadius: '20px', border: themeTokens.cardBorder }}>
                <Typography variant="h6" fontWeight={800} color={themeTokens.textPrimary} sx={{ mb: 2.5 }}>
                  Platform Alerts
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {adminObjects.alerts.map((a) => (
                    <Box
                      key={a.id}
                      sx={{
                        p: 2,
                        borderRadius: '14px',
                        bgcolor: themeTokens.surfaceMuted,
                        border: '1px solid rgba(11, 138, 67, 0.12)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: 2,
                      }}
                    >
                      <Box>
                        <Typography fontWeight={800} color={themeTokens.textPrimary}>{a.title}</Typography>
                        <Typography variant="body2" color={themeTokens.textSecondary}>{a.detail}</Typography>
                      </Box>
                      <Typography variant="caption" color="#64748B" sx={{ whiteSpace: 'nowrap' }}>
                        {a.time}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Paper>
            )}

            {/* Admin Settings */}
            {activeTab === 'settings' && (
              <Paper elevation={0} sx={{ p: 3, borderRadius: '20px', border: themeTokens.cardBorder }}>
                <Typography variant="h6" fontWeight={800} color={themeTokens.textPrimary} sx={{ mb: 2.5 }}>
                  Admin Settings
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="overline" color={themeTokens.textSecondary}>Administrator</Typography>
                    <Typography variant="h6" fontWeight={700} color={themeTokens.textPrimary}>{userDisplayName}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="overline" color={themeTokens.textSecondary}>Email</Typography>
                    <Typography variant="h6" fontWeight={700} color={themeTokens.textPrimary}>{userEmail}</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="overline" color={themeTokens.textSecondary}>Role</Typography>
                    <Typography variant="h6" fontWeight={700} color="#087C3D">Admin</Typography>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="overline" color={themeTokens.textSecondary}>Verification Policy</Typography>
                    <Typography variant="h6" fontWeight={700} color={themeTokens.textPrimary}>Manual Review Enabled</Typography>
                  </Grid>
                </Grid>
              </Paper>
            )}
          </Box>
        </Box>
      </Box>

      {/* Create Sub-Admin Dialog (Super Admin ONLY) */}
      <Dialog open={subAdminDialogOpen} onClose={() => setSubAdminDialogOpen(false)} maxWidth="xs" fullWidth>
        <form onSubmit={handleCreateSubAdmin}>
          <DialogTitle sx={{ fontWeight: 800 }}>Create Sub-Admin Account</DialogTitle>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <TextField
              required
              label="Full Name"
              value={subAdminForm.name}
              onChange={(e) => setSubAdminForm((p) => ({ ...p, name: e.target.value }))}
              size="small"
            />
            <TextField
              required
              type="email"
              label="Email Address"
              value={subAdminForm.email}
              onChange={(e) => setSubAdminForm((p) => ({ ...p, email: e.target.value }))}
              size="small"
            />
            <TextField
              required
              label="Phone Number"
              value={subAdminForm.phone}
              onChange={(e) => setSubAdminForm((p) => ({ ...p, phone: e.target.value }))}
              size="small"
            />
            <TextField
              required
              type="password"
              label="Password"
              value={subAdminForm.password}
              onChange={(e) => setSubAdminForm((p) => ({ ...p, password: e.target.value }))}
              size="small"
            />
            <FormControlLabel
              control={
                <Checkbox
                  color="success"
                  checked={subAdminForm.canApproveUsers}
                  onChange={(e) => setSubAdminForm((p) => ({ ...p, canApproveUsers: e.target.checked }))}
                />
              }
              label="Can Accept / Reject New Users"
            />
            <FormControlLabel
              control={
                <Checkbox
                  color="success"
                  checked={subAdminForm.canVerifyWorkers}
                  onChange={(e) => setSubAdminForm((p) => ({ ...p, canVerifyWorkers: e.target.checked }))}
                />
              }
              label="Can Review Worker Performance & Verify"
            />
            <FormControlLabel
              control={
                <Switch
                  color="success"
                  checked={subAdminForm.dashboardAccess}
                  onChange={(e) => setSubAdminForm((p) => ({ ...p, dashboardAccess: e.target.checked }))}
                />
              }
              label="Grant Dashboard Access Immediately"
            />
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button onClick={() => setSubAdminDialogOpen(false)}>Cancel</Button>
            <Button type="submit" variant="contained" sx={{ background: themeTokens.primaryGradient, borderRadius: '999px' }}>
              Create Sub-Admin
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Worker Performance Review Dialog */}
      <Dialog open={perfDialog.open} onClose={() => setPerfDialog({ open: false, worker: null })} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 800 }}>
          Worker Performance: {perfDialog.worker?.userId?.name || 'Worker'}
        </DialogTitle>
        <DialogContent>
          {perfDialog.worker && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
              <Grid container spacing={1.5}>
                <Grid item xs={4}>
                  <Paper elevation={0} sx={{ p: 1.5, textAlign: 'center', bgcolor: themeTokens.surfaceMuted, borderRadius: '12px' }}>
                    <Typography variant="h5" fontWeight={900} color="#087C3D">
                      {perfDialog.worker.performance?.completedJobs ?? 0}
                    </Typography>
                    <Typography variant="caption" color={themeTokens.textSecondary}>Completed Jobs</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={4}>
                  <Paper elevation={0} sx={{ p: 1.5, textAlign: 'center', bgcolor: themeTokens.surfaceMuted, borderRadius: '12px' }}>
                    <Typography variant="h5" fontWeight={900} color={themeTokens.textPrimary}>
                      {perfDialog.worker.performance?.totalJobs ?? 0}
                    </Typography>
                    <Typography variant="caption" color={themeTokens.textSecondary}>Total Bookings</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={4}>
                  <Paper elevation={0} sx={{ p: 1.5, textAlign: 'center', bgcolor: '#FEF7DF', borderRadius: '12px' }}>
                    <Typography variant="h5" fontWeight={900} color="#B45309">
                      {perfDialog.worker.averageRating ? perfDialog.worker.averageRating.toFixed(1) : 'N/A'}
                    </Typography>
                    <Typography variant="caption" color="#92400E">
                      Rating ({perfDialog.worker.totalReviews || 0})
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>

              <Box>
                <Typography fontWeight={800} sx={{ mb: 1 }}>Recent Customer Reviews</Typography>
                {perfDialog.worker.performance?.recentReviews?.length > 0 ? (
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    {perfDialog.worker.performance.recentReviews.map((rev) => (
                      <Box key={rev._id} sx={{ p: 1.5, borderRadius: '12px', bgcolor: themeTokens.surfaceMuted }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.3 }}>
                          <Typography fontWeight={700} fontSize="0.85rem">{rev.customerName}</Typography>
                          <Typography fontWeight={800} fontSize="0.82rem" color="#D97706">★ {rev.rating}</Typography>
                        </Box>
                        <Typography variant="body2" color={themeTokens.textSecondary}>{rev.comment}</Typography>
                      </Box>
                    ))}
                  </Box>
                ) : (
                  <Typography variant="body2" color={themeTokens.textSecondary}>
                    No customer reviews submitted yet.
                  </Typography>
                )}
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setPerfDialog({ open: false, worker: null })}>Close</Button>
          {perfDialog.worker && !perfDialog.worker.verified && (
            <Button
              variant="contained"
              onClick={() => {
                handleVerify(perfDialog.worker._id);
                setPerfDialog({ open: false, worker: null });
              }}
              sx={{ background: themeTokens.primaryGradient, borderRadius: '999px' }}
            >
              Verify Worker
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminDashboard;
