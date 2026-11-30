import React from 'react';
import { IconButton, Tooltip } from '@mui/material';
import { LightMode, DarkMode } from '@mui/icons-material';
import { useThemeMode } from '../context/ThemeContext';

const ThemeToggleButton = ({ variant = 'pill' }) => {
  const { isDark, toggleTheme } = useThemeMode();

  return (
    <Tooltip title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
      <IconButton
        onClick={toggleTheme}
        aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        size="small"
        sx={{
          width: variant === 'compact' ? 36 : 38,
          height: variant === 'compact' ? 36 : 38,
          borderRadius: '50%',
          bgcolor: isDark ? 'rgba(34, 197, 94, 0.14)' : '#F0FAF2',
          color: isDark ? '#FACC15' : '#087C3D',
          border: isDark
            ? '1px solid rgba(74, 222, 128, 0.28)'
            : '1px solid rgba(11, 138, 67, 0.18)',
          transition: 'all 0.22s ease',
          '&:hover': {
            bgcolor: isDark ? 'rgba(34, 197, 94, 0.24)' : '#E0F5E5',
            transform: 'rotate(12deg) scale(1.05)',
          },
        }}
      >
        {isDark ? (
          <LightMode sx={{ fontSize: 19 }} />
        ) : (
          <DarkMode sx={{ fontSize: 19 }} />
        )}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggleButton;
