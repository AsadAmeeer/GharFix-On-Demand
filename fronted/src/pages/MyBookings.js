import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import { useThemeMode } from '../context/ThemeContext';
import Footer from '../components/Footer';
import {
  Container,
  Typography,
  Box,
  Paper,
  Grid,
  Chip,
  Button,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Rating,
  TextField,
} from '@mui/material';
import API from '../services/api';

const MyBookings = () => {
  const { isDark } = useThemeMode();
  const location = useLocation();
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(location.state?.message || '');
  const [reviewDialog, setReviewDialog] = useState({ open: false, booking: null });
  const [reviewData, setReviewData] = useState({ rating: 5, comment: '' });

  const fetchBookings = useCallback(async () => {
    try {
      let apiBookings = [];
      try {
        let response;
        if (user?.role === 'customer') {
          response = await API.get('/bookings/my-bookings');
        } else if (user?.role === 'worker') {
          response = await API.get('/workers/my-bookings');
        }
        if (Array.isArray(response?.data)) {
          apiBookings = response.data;
        }
      } catch (apiErr) {
        // API offline or error
      }

      // Check for user-specific locally confirmed bookings
      let localBookings = [];
      try {
        const localKey = `gharfix_bookings_${user?.id || user?.email || 'guest'}`;
        localBookings = JSON.parse(localStorage.getItem(localKey) || '[]');
      } catch (err) {}

      // Combine unique bookings
      const combined = [...localBookings];
      const seenIds = new Set(localBookings.map((b) => b._id?.toString()));
      for (const b of apiBookings) {
        if (!seenIds.has(b._id?.toString())) {
          combined.push(b);
          seenIds.add(b._id?.toString());
        }
      }

      setBookings(combined);
    } catch (error) {
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, [user?.id, user?.email, user?.role]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const handleCancelBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await API.put(`/bookings/${bookingId}/cancel`);
        setMessage('Booking cancelled successfully');
        fetchBookings();
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to cancel booking');
      }
    }
  };

  const handleUpdateStatus = async (bookingId, status) => {
    try {
      await API.put(`/workers/booking/${bookingId}`, { status });
      fetchBookings();
    } catch (error) {
      alert('Failed to update status');
    }
  };

  const handleSubmitReview = async () => {
    try {
      await API.post('/reviews', {
        bookingId: reviewDialog.booking._id,
        rating: reviewData.rating,
        comment: reviewData.comment,
      });
      setReviewDialog({ open: false, booking: null });
      setMessage('Review submitted successfully!');
      fetchBookings();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to submit review');
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'warning',
      confirmed: 'info',
      'in-progress': 'primary',
      completed: 'success',
      cancelled: 'error',
    };
    return colors[status] || 'default';
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', bgcolor: isDark ? '#0A140E' : '#f7fcf8' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1, py: { xs: 5, md: 7 } }}>
        <Container>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
        My Bookings
      </Typography>
      
      {message && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setMessage('')}>
          {message}
        </Alert>
      )}

      {bookings.length === 0 ? (
        <Paper
          sx={{
            p: 6,
            textAlign: 'center',
            borderRadius: 4,
            bgcolor: isDark ? '#112017' : '#ffffff',
            border: isDark ? '1.5px solid rgba(74, 222, 128, 0.18)' : '1.5px solid #dcfce7',
            boxShadow: isDark ? '0 8px 30px rgba(0, 0, 0, 0.36)' : '0 8px 30px rgba(15, 81, 40, 0.05)',
          }}
        >
          <Typography variant="h5" fontWeight={800} color={isDark ? '#4ADE80' : '#0f5128'} gutterBottom>
            {user?.role === 'worker' ? 'No Job Requests Yet' : 'No Bookings Yet'}
          </Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 520, mx: 'auto', mb: 3 }}>
            {user?.role === 'worker'
              ? 'When customers in your city book your services, incoming job orders will be displayed securely here.'
              : 'You have not placed any service orders yet. Browse verified professionals to book your first service!'}
          </Typography>
          {user?.role !== 'worker' && (
            <Button
              variant="contained"
              component={Link}
              to="/workers"
              sx={{
                bgcolor: '#16a34a',
                color: '#ffffff',
                fontWeight: 700,
                borderRadius: '24px',
                px: 4,
                py: 1.2,
                textTransform: 'none',
                '&:hover': { bgcolor: '#15803d' },
              }}
            >
              Find a Professional Now
            </Button>
          )}
        </Paper>
      ) : (
        bookings.map((booking) => (
          <Paper
            key={booking._id}
            elevation={0}
            sx={{
              p: 3,
              mb: 2.5,
              borderRadius: '22px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 4px 18px rgba(0, 0, 0, 0.04)',
              transition: 'all 0.25s ease',
              '&:hover': {
                borderColor: '#16a34a',
                boxShadow: '0 8px 25px rgba(22, 163, 74, 0.1)',
              },
            }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12} md={3}>
                <Typography variant="subtitle2" color="text.secondary">Service Provider</Typography>
                <Typography variant="body1">
                  {user?.role === 'customer' ? booking.workerId?.name : booking.customerId?.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {booking.workerProfileId?.profession}
                </Typography>
              </Grid>
              
              <Grid item xs={12} md={3}>
                <Typography variant="subtitle2" color="text.secondary">Service Date</Typography>
                <Typography>{new Date(booking.serviceDate).toLocaleDateString()}</Typography>
                <Typography variant="body2">{booking.serviceTime}</Typography>
              </Grid>
              
              <Grid item xs={12} md={2}>
                <Typography variant="subtitle2" color="text.secondary">Amount</Typography>
                <Typography variant="h6" color="primary">Rs. {booking.totalAmount}</Typography>
              </Grid>
              
              <Grid item xs={12} md={2}>
                <Typography variant="subtitle2" color="text.secondary">Status</Typography>
                <Chip label={booking.status} color={getStatusColor(booking.status)} size="small" />
              </Grid>
              
              <Grid item xs={12} md={2}>
                {user?.role === 'customer' && booking.status === 'pending' && (
                  <Button size="small" color="error" onClick={() => handleCancelBooking(booking._id)}>
                    Cancel
                  </Button>
                )}
                {user?.role === 'customer' && booking.status === 'completed' && (
                  <Button size="small" onClick={() => setReviewDialog({ open: true, booking })}>
                    Write Review
                  </Button>
                )}
                {user?.role === 'worker' && booking.status === 'pending' && (
                  <Button size="small" onClick={() => handleUpdateStatus(booking._id, 'confirmed')}>
                    Accept
                  </Button>
                )}
                {user?.role === 'worker' && booking.status === 'confirmed' && (
                  <Button size="small" onClick={() => handleUpdateStatus(booking._id, 'in-progress')}>
                    Start Job
                  </Button>
                )}
                {user?.role === 'worker' && booking.status === 'in-progress' && (
                  <Button size="small" color="success" onClick={() => handleUpdateStatus(booking._id, 'completed')}>
                    Complete
                  </Button>
                )}
              </Grid>
            </Grid>
          </Paper>
        ))
      )}

      {/* Review Dialog */}
      <Dialog open={reviewDialog.open} onClose={() => setReviewDialog({ open: false, booking: null })}>
        <DialogTitle>Write a Review</DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <Rating
              value={reviewData.rating}
              onChange={(e, v) => setReviewData({ ...reviewData, rating: v })}
              size="large"
            />
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Your Review"
              sx={{ mt: 2 }}
              value={reviewData.comment}
              onChange={(e) => setReviewData({ ...reviewData, comment: e.target.value })}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setReviewDialog({ open: false, booking: null })}>Cancel</Button>
          <Button onClick={handleSubmitReview} variant="contained">Submit Review</Button>
        </DialogActions>
      </Dialog>
      </Container>
      </Box>
      <Footer />
    </Box>
  );
};

export default MyBookings;