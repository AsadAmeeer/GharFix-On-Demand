import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Snackbar,
  Paper,
  Box,
  Avatar,
  Typography,
  Button,
  IconButton,
} from '@mui/material';
import { Close, ChatBubbleOutline } from '@mui/icons-material';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useThemeMode } from '../context/ThemeContext';

const playNotificationTone = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1174, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.26);
  } catch {
    // Ignore autoplay restrictions
  }
};

const MessageNotifier = () => {
  const { user } = useAuth();
  const { isDark } = useThemeMode();
  const location = useLocation();
  const navigate = useNavigate();

  const [toast, setToast] = useState(null);
  const seenMsgIdsRef = useRef(new Set());
  const locationRef = useRef(location);

  useEffect(() => {
    locationRef.current = location;
  }, [location]);

  useEffect(() => {
    seenMsgIdsRef.current = new Set();
    setToast(null);
  }, [user?.id, user?._id]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!user || !token || token.startsWith('mock-')) return undefined;

    let cancelled = false;

    const checkNewMessages = async () => {
      try {
        const res = await API.get('/messages/conversations');
        if (cancelled || !Array.isArray(res.data)) return;

        const currentLoc = locationRef.current;
        const isOnMessagesPage = currentLoc.pathname.startsWith('/messages');
        const activePartnerId = isOnMessagesPage
          ? new URLSearchParams(currentLoc.search).get('userId') || ''
          : '';

        for (const convo of res.data) {
          const partnerId = String(convo.user?._id || '');
          const msgKey = String(convo.lastMessageId || `${partnerId}:${convo.lastMessageAt}`);

          if (!convo.unreadCount || convo.unreadCount <= 0) {
            seenMsgIdsRef.current.add(msgKey);
            continue;
          }

          const isThisChatOpen = isOnMessagesPage && activePartnerId === partnerId;
          if (isThisChatOpen) {
            seenMsgIdsRef.current.add(msgKey);
            continue;
          }

          if (!seenMsgIdsRef.current.has(msgKey)) {
            seenMsgIdsRef.current.add(msgKey);
            setToast({
              partnerId,
              name: convo.user?.name || 'New Message',
              avatar: convo.user?.profileImage || '',
              text: convo.lastMessage || 'Sent you a message',
              unreadCount: convo.unreadCount,
            });
            playNotificationTone();

            if (
              typeof window !== 'undefined' &&
              'Notification' in window &&
              window.Notification.permission === 'granted'
            ) {
              try {
                new window.Notification(`New message from ${convo.user?.name || 'GharFix'}`, {
                  body: convo.lastMessage || 'You have a new message',
                });
              } catch {
                // Ignore browser notification errors
              }
            }
            break;
          }
        }
      } catch {
        // Silent background poll
      }
    };

    checkNewMessages();
    const timer = setInterval(checkNewMessages, 4000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [user]);

  const handleOpenChat = () => {
    if (!toast?.partnerId) return;
    const targetId = toast.partnerId;
    setToast(null);
    navigate(`/messages?userId=${targetId}`);
  };

  return (
    <Snackbar
      open={Boolean(toast)}
      autoHideDuration={7000}
      onClose={() => setToast(null)}
      anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      sx={{ mt: { xs: 7, md: 8 }, zIndex: 1450 }}
    >
      <Paper
        elevation={6}
        onClick={handleOpenChat}
        sx={{
          cursor: 'pointer',
          p: 1.6,
          pr: 1.2,
          minWidth: { xs: 290, sm: 340 },
          maxWidth: 380,
          borderRadius: '16px',
          bgcolor: isDark ? '#112017' : '#FFFFFF',
          border: '1.5px solid #087C3D',
          boxShadow: '0 14px 32px rgba(8, 124, 61, 0.22)',
          display: 'flex',
          alignItems: 'center',
          gap: 1.4,
        }}
      >
        <Avatar
          src={toast?.avatar || undefined}
          sx={{ width: 42, height: 42, bgcolor: '#087C3D', fontWeight: 800, flexShrink: 0 }}
        >
          {(toast?.name || 'M').charAt(0).toUpperCase()}
        </Avatar>

        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}>
            <ChatBubbleOutline sx={{ fontSize: 14, color: '#087C3D' }} />
            <Typography
              variant="subtitle2"
              fontWeight={800}
              color={isDark ? '#ECFDF3' : '#172321'}
              noWrap
            >
              {toast?.name}
            </Typography>
          </Box>
          <Typography
            variant="body2"
            color={isDark ? '#9FC0AA' : '#5B6E68'}
            noWrap
            sx={{ fontSize: '0.82rem', mb: 0.5 }}
          >
            {toast?.text}
          </Typography>
          <Button
            size="small"
            variant="contained"
            onClick={(e) => {
              e.stopPropagation();
              handleOpenChat();
            }}
            sx={{
              bgcolor: '#087C3D',
              color: '#FFFFFF',
              borderRadius: '999px',
              textTransform: 'none',
              fontWeight: 700,
              fontSize: '0.72rem',
              py: 0.25,
              px: 1.4,
              minHeight: 24,
              '&:hover': { bgcolor: '#064E2B' },
            }}
          >
            Reply
          </Button>
        </Box>

        <IconButton
          size="small"
          onClick={(e) => {
            e.stopPropagation();
            setToast(null);
          }}
          sx={{ alignSelf: 'flex-start', color: isDark ? '#9FC0AA' : '#64748B' }}
        >
          <Close fontSize="small" />
        </IconButton>
      </Paper>
    </Snackbar>
  );
};

export default MessageNotifier;
