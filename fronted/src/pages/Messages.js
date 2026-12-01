import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  Avatar,
  TextField,
  IconButton,
  List,
  ListItemButton,
  ListItemAvatar,
  ListItemText,
  Badge,
  Chip,
  CircularProgress,
  InputAdornment,
  Button,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Send,
  ChatBubbleOutline,
  ArrowBack,
  Search,
  CheckCircle,
} from '@mui/icons-material';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useThemeMode } from '../context/ThemeContext';

const formatTime = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
};

const formatDateDivider = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const Messages = () => {
  const { user } = useAuth();
  const { isDark } = useThemeMode();
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const queryParams = new URLSearchParams(location.search);
  const initialUserId = queryParams.get('userId') || '';
  const initialBookingId = queryParams.get('bookingId') || '';

  const [conversations, setConversations] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(initialUserId);
  const [partner, setPartner] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [search, setSearch] = useState('');
  const [loadingConvos, setLoadingConvos] = useState(true);
  const [loadingThread, setLoadingThread] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const messagesContainerRef = useRef(null);
  const myId = String(user?.id || user?._id || '');

  useEffect(() => {
    if (initialUserId && initialUserId !== selectedUserId) {
      setSelectedUserId(initialUserId);
    }
  }, [initialUserId, selectedUserId]);

  const fetchConversations = useCallback(async (silent = false) => {
    if (!silent) setLoadingConvos(true);
    try {
      const res = await API.get('/messages/conversations');
      if (Array.isArray(res.data)) {
        setConversations(res.data);
      }
    } catch (err) {
      if (!silent) {
        setError(err?.response?.data?.message || 'Could not load conversations.');
      }
    } finally {
      if (!silent) setLoadingConvos(false);
    }
  }, []);

  const fetchThread = useCallback(async (targetId, silent = false) => {
    if (!targetId) return;
    if (!silent) setLoadingThread(true);
    try {
      const res = await API.get(`/messages/${targetId}`);
      if (res.data?.partner) {
        setPartner(res.data.partner);
      }
      if (Array.isArray(res.data?.messages)) {
        setMessages(res.data.messages);
      }
      setError('');
    } catch (err) {
      if (!silent) {
        setError(err?.response?.data?.message || 'Could not load chat messages.');
      }
    } finally {
      if (!silent) setLoadingThread(false);
    }
  }, []);

  useEffect(() => {
    fetchConversations(false);
  }, [fetchConversations]);

  useEffect(() => {
    if (selectedUserId) {
      fetchThread(selectedUserId, false);
    }
  }, [selectedUserId, fetchThread]);

  // Poll every 4 seconds for new messages & conversation updates
  useEffect(() => {
    const interval = setInterval(() => {
      fetchConversations(true);
      if (selectedUserId) {
        fetchThread(selectedUserId, true);
      }
    }, 4000);
    return () => clearInterval(interval);
  }, [selectedUserId, fetchConversations, fetchThread]);

  useEffect(() => {
    const el = messagesContainerRef.current;
    if (el) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages.length]);

  const handleSelectConversation = (partnerId) => {
    setSelectedUserId(partnerId);
    navigate(`/messages?userId=${partnerId}`, { replace: true });
  };

  const handleSend = async (e) => {
    e.preventDefault();
    const clean = text.trim();
    if (!clean || !selectedUserId || sending) return;
    setSending(true);
    try {
      const res = await API.post('/messages', {
        receiverId: selectedUserId,
        text: clean,
        bookingId: initialBookingId || undefined,
      });
      setMessages((prev) => [...prev, res.data]);
      setText('');
      fetchConversations(true);
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to send message.');
    } finally {
      setSending(false);
    }
  };

  const filteredConversations = conversations.filter((c) =>
    (c.user?.name || '').toLowerCase().includes(search.toLowerCase())
  );

  // Merge selected partner into sidebar preview if it's a brand-new conversation
  const sidebarList = React.useMemo(() => {
    if (
      partner &&
      selectedUserId &&
      !conversations.some((c) => String(c.user?._id) === String(selectedUserId))
    ) {
      return [
        {
          user: partner,
          lastMessage: 'Start a conversation',
          lastMessageAt: null,
          unreadCount: 0,
        },
        ...filteredConversations,
      ];
    }
    return filteredConversations;
  }, [partner, selectedUserId, conversations, filteredConversations]);

  const showList = !isMobile || !selectedUserId;
  const showChat = !isMobile || Boolean(selectedUserId);

  const bgPage = isDark ? '#0A140E' : '#F4FAF6';
  const cardBg = isDark ? '#112017' : '#FFFFFF';
  const borderCol = isDark ? 'rgba(74, 222, 128, 0.16)' : 'rgba(8, 124, 61, 0.14)';
  const textPrimary = isDark ? '#ECFDF3' : '#172321';
  const textSecondary = isDark ? '#9FC0AA' : '#5B6E68';

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: bgPage }}>
      <Navbar />

      <Container maxWidth="lg" sx={{ flexGrow: 1, py: { xs: 2.5, md: 4 } }}>
        <Box sx={{ mb: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 44,
                height: 44,
                borderRadius: '14px',
                bgcolor: isDark ? 'rgba(34, 197, 94, 0.18)' : '#DCFCE7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#087C3D',
              }}
            >
              <ChatBubbleOutline />
            </Box>
            <Box>
              <Typography variant="h5" fontWeight={900} color={textPrimary}>
                Messages
              </Typography>
              <Typography variant="body2" color={textSecondary}>
                Chat directly with {user?.role === 'worker' ? 'customers' : 'service professionals'}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Paper
          elevation={0}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '320px 1fr' },
            height: { xs: '72vh', md: '70vh' },
            minHeight: 460,
            borderRadius: '22px',
            overflow: 'hidden',
            bgcolor: cardBg,
            border: `1px solid ${borderCol}`,
            boxShadow: '0 10px 30px rgba(8, 124, 61, 0.08)',
          }}
        >
          {/* Left: Conversations List */}
          {showList && (
            <Box
              sx={{
                borderRight: { md: `1px solid ${borderCol}` },
                display: 'flex',
                flexDirection: 'column',
                height: '100%',
                overflow: 'hidden',
              }}
            >
              <Box sx={{ p: 2, borderBottom: `1px solid ${borderCol}` }}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="Search conversations..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search sx={{ fontSize: 18, color: textSecondary }} />
                      </InputAdornment>
                    ),
                    sx: {
                      borderRadius: '12px',
                      bgcolor: isDark ? '#0D1912' : '#F4FAF6',
                      color: textPrimary,
                    },
                  }}
                />
              </Box>

              <Box sx={{ flexGrow: 1, overflowY: 'auto' }}>
                {loadingConvos ? (
                  <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                    <CircularProgress size={28} sx={{ color: '#087C3D' }} />
                  </Box>
                ) : sidebarList.length === 0 ? (
                  <Box sx={{ p: 3, textAlign: 'center', mt: 4 }}>
                    <ChatBubbleOutline sx={{ fontSize: 42, color: textSecondary, opacity: 0.5, mb: 1 }} />
                    <Typography fontWeight={700} color={textPrimary} sx={{ mb: 0.5 }}>
                      No conversations yet
                    </Typography>
                    <Typography variant="body2" color={textSecondary} sx={{ mb: 2 }}>
                      Open any booking or worker profile and click Chat to start messaging.
                    </Typography>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => navigate('/my-bookings')}
                      sx={{ borderRadius: '999px', borderColor: '#087C3D', color: '#087C3D', textTransform: 'none', fontWeight: 700 }}
                    >
                      Go to Bookings
                    </Button>
                  </Box>
                ) : (
                  <List disablePadding>
                    {sidebarList.map((convo) => {
                      const p = convo.user;
                      const pid = String(p._id);
                      const isActive = pid === String(selectedUserId);
                      return (
                        <ListItemButton
                          key={pid}
                          selected={isActive}
                          onClick={() => handleSelectConversation(pid)}
                          sx={{
                            px: 2,
                            py: 1.5,
                            borderBottom: `1px solid ${borderCol}`,
                            bgcolor: isActive
                              ? isDark
                                ? 'rgba(34, 197, 94, 0.14)'
                                : '#ECFDF3'
                              : 'transparent',
                            '&:hover': {
                              bgcolor: isDark ? 'rgba(34, 197, 94, 0.08)' : '#F4FAF6',
                            },
                          }}
                        >
                          <ListItemAvatar>
                            <Badge
                              color="success"
                              badgeContent={convo.unreadCount || 0}
                              invisible={!convo.unreadCount}
                            >
                              <Avatar
                                src={p.profileImage || undefined}
                                sx={{ bgcolor: '#087C3D', fontWeight: 700 }}
                              >
                                {(p.name || 'U').charAt(0).toUpperCase()}
                              </Avatar>
                            </Badge>
                          </ListItemAvatar>
                          <ListItemText
                            primary={
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
                                <Typography fontWeight={700} fontSize="0.92rem" color={textPrimary} noWrap>
                                  {p.name}
                                </Typography>
                                <Typography variant="caption" color={textSecondary} sx={{ flexShrink: 0 }}>
                                  {formatTime(convo.lastMessageAt)}
                                </Typography>
                              </Box>
                            }
                            secondary={
                              <Typography variant="body2" color={textSecondary} noWrap sx={{ fontSize: '0.8rem' }}>
                                {convo.lastMessage}
                              </Typography>
                            }
                          />
                        </ListItemButton>
                      );
                    })}
                  </List>
                )}
              </Box>
            </Box>
          )}

          {/* Right: Active Chat Thread */}
          {showChat && (
            <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
              {!selectedUserId ? (
                <Box
                  sx={{
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 4,
                    textAlign: 'center',
                  }}
                >
                  <ChatBubbleOutline sx={{ fontSize: 54, color: '#087C3D', opacity: 0.4, mb: 1.5 }} />
                  <Typography variant="h6" fontWeight={800} color={textPrimary}>
                    Select a conversation
                  </Typography>
                  <Typography variant="body2" color={textSecondary} sx={{ maxWidth: 340, mt: 0.5 }}>
                    Choose a chat from the left or start a new one from My Bookings or a Worker Profile.
                  </Typography>
                </Box>
              ) : (
                <>
                  {/* Chat Header */}
                  <Box
                    sx={{
                      px: 2.5,
                      py: 1.6,
                      borderBottom: `1px solid ${borderCol}`,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.5,
                      bgcolor: isDark ? '#0E1B13' : '#FAFDFB',
                    }}
                  >
                    {isMobile && (
                      <IconButton
                        size="small"
                        onClick={() => {
                          setSelectedUserId('');
                          navigate('/messages', { replace: true });
                        }}
                      >
                        <ArrowBack />
                      </IconButton>
                    )}
                    <Avatar
                      src={partner?.profileImage || undefined}
                      sx={{ width: 42, height: 42, bgcolor: '#087C3D', fontWeight: 700 }}
                    >
                      {(partner?.name || 'U').charAt(0).toUpperCase()}
                    </Avatar>
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography fontWeight={800} color={textPrimary} noWrap>
                          {partner?.name || 'Loading...'}
                        </Typography>
                        {partner?.role && (
                          <Chip
                            size="small"
                            icon={<CheckCircle sx={{ fontSize: 13 }} />}
                            label={partner.role === 'worker' ? 'Worker' : 'Customer'}
                            sx={{
                              height: 22,
                              fontSize: '0.72rem',
                              fontWeight: 700,
                              bgcolor: isDark ? 'rgba(34, 197, 94, 0.16)' : '#DCFCE7',
                              color: '#087C3D',
                            }}
                          />
                        )}
                      </Box>
                      <Typography variant="caption" color={textSecondary}>
                        {partner?.email || ''}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Messages Area */}
                  <Box
                    ref={messagesContainerRef}
                    sx={{
                      flexGrow: 1,
                      overflowY: 'auto',
                      p: 2.5,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 1.2,
                      bgcolor: isDark ? '#0B160F' : '#F8FCF9',
                    }}
                  >
                    {error && (
                      <Typography variant="body2" color="error" sx={{ textAlign: 'center', mb: 1 }}>
                        {error}
                      </Typography>
                    )}
                    {loadingThread ? (
                      <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
                        <CircularProgress size={28} sx={{ color: '#087C3D' }} />
                      </Box>
                    ) : messages.length === 0 ? (
                      <Box sx={{ textAlign: 'center', my: 'auto', py: 4 }}>
                        <Typography fontWeight={700} color={textPrimary} sx={{ mb: 0.5 }}>
                          Say hello to {partner?.name || 'your partner'}!
                        </Typography>
                        <Typography variant="body2" color={textSecondary}>
                          Send a message below to discuss job details, timing, or location.
                        </Typography>
                      </Box>
                    ) : (
                      messages.map((msg, idx) => {
                        const isMine = String(msg.senderId) === myId;
                        const prevDate = idx > 0 ? formatDateDivider(messages[idx - 1].createdAt) : '';
                        const currDate = formatDateDivider(msg.createdAt);
                        return (
                          <React.Fragment key={msg._id || idx}>
                            {currDate && currDate !== prevDate && (
                              <Typography
                                variant="caption"
                                sx={{
                                  alignSelf: 'center',
                                  px: 1.5,
                                  py: 0.3,
                                  my: 0.5,
                                  borderRadius: '999px',
                                  bgcolor: isDark ? 'rgba(255,255,255,0.06)' : '#E7F5EC',
                                  color: textSecondary,
                                  fontWeight: 600,
                                }}
                              >
                                {currDate}
                              </Typography>
                            )}
                            <Box
                              sx={{
                                alignSelf: isMine ? 'flex-end' : 'flex-start',
                                maxWidth: { xs: '82%', sm: '68%' },
                              }}
                            >
                              <Box
                                sx={{
                                  px: 2,
                                  py: 1.1,
                                  borderRadius: isMine ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                                  bgcolor: isMine
                                    ? '#087C3D'
                                    : isDark
                                    ? '#16291D'
                                    : '#FFFFFF',
                                  color: isMine ? '#FFFFFF' : textPrimary,
                                  border: isMine ? 'none' : `1px solid ${borderCol}`,
                                  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                                }}
                              >
                                <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                                  {msg.text}
                                </Typography>
                              </Box>
                              <Typography
                                variant="caption"
                                sx={{
                                  display: 'block',
                                  mt: 0.3,
                                  px: 0.5,
                                  fontSize: '0.68rem',
                                  color: textSecondary,
                                  textAlign: isMine ? 'right' : 'left',
                                }}
                              >
                                {formatTime(msg.createdAt)}
                              </Typography>
                            </Box>
                          </React.Fragment>
                        );
                      })
                    )}
                  </Box>

                  {/* Input Bar */}
                  <Box
                    component="form"
                    onSubmit={handleSend}
                    sx={{
                      p: 1.8,
                      borderTop: `1px solid ${borderCol}`,
                      bgcolor: cardBg,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.2,
                    }}
                  >
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Type your message..."
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      InputProps={{
                        sx: {
                          borderRadius: '999px',
                          bgcolor: isDark ? '#0D1912' : '#F4FAF6',
                          color: textPrimary,
                          px: 1,
                        },
                      }}
                    />
                    <IconButton
                      type="submit"
                      disabled={!text.trim() || sending}
                      sx={{
                        bgcolor: '#087C3D',
                        color: '#FFFFFF',
                        width: 42,
                        height: 42,
                        '&:hover': { bgcolor: '#064E2B' },
                        '&.Mui-disabled': { bgcolor: isDark ? '#1A2E22' : '#D1E7D8', color: '#FFFFFF' },
                      }}
                    >
                      <Send fontSize="small" />
                    </IconButton>
                  </Box>
                </>
              )}
            </Box>
          )}
        </Paper>
      </Container>

      <Footer />
    </Box>
  );
};

export default Messages;
