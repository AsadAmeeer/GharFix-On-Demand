import { createTheme } from '@mui/material/styles';

export const getGharFixTheme = (mode = 'light') => {
  const isDark = mode === 'dark';

  return createTheme({
    palette: {
      mode,
      primary: {
        main: isDark ? '#22C55E' : '#087C3D',
        light: isDark ? '#4ADE80' : '#0B8A43',
        dark: isDark ? '#16A34A' : '#075B32',
        contrastText: isDark ? '#072210' : '#ffffff',
      },
      secondary: {
        main: '#8BD64A',
        light: '#A5E26E',
        dark: '#39A844',
        contrastText: '#075B32',
      },
      background: {
        default: isDark ? '#0A140E' : '#F4FBF5',
        paper: isDark ? '#112017' : '#FFFFFF',
      },
      text: {
        primary: isDark ? '#ECFDF3' : '#17243A',
        secondary: isDark ? '#9FC0AA' : '#4E5D52',
      },
      divider: isDark ? 'rgba(74, 222, 128, 0.14)' : 'rgba(11, 138, 67, 0.12)',
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h1: {
        fontWeight: 800,
        fontSize: '3.5rem',
        lineHeight: 1.2,
      },
      h2: {
        fontWeight: 700,
        fontSize: '2.5rem',
        lineHeight: 1.3,
      },
      h3: {
        fontWeight: 700,
        fontSize: '2rem',
        lineHeight: 1.3,
      },
      h4: {
        fontWeight: 600,
        fontSize: '1.75rem',
      },
      h5: {
        fontWeight: 600,
        fontSize: '1.5rem',
      },
      h6: {
        fontWeight: 600,
        fontSize: '1.25rem',
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
      },
    },
    shape: {
      borderRadius: 12,
    },
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            padding: '8px 20px',
            transition: 'all 0.3s ease',
            '&:hover': {
              transform: 'translateY(-2px)',
            },
          },
          contained: {
            boxShadow: isDark
              ? '0 4px 14px rgba(0, 0, 0, 0.35)'
              : '0 4px 14px rgba(0, 0, 0, 0.1)',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            backgroundColor: isDark ? '#112017' : '#FFFFFF',
            border: isDark ? '1px solid rgba(74, 222, 128, 0.14)' : 'none',
            transition: 'all 0.3s ease',
            boxShadow: isDark
              ? '0 10px 28px rgba(0, 0, 0, 0.35)'
              : '0 8px 24px rgba(15, 45, 28, 0.06)',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: isDark
                ? '0 20px 40px rgba(0, 0, 0, 0.48)'
                : '0 20px 40px rgba(8, 124, 61, 0.12)',
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? '#112017' : '#FFFFFF',
            backgroundImage: 'none',
            boxShadow: isDark
              ? '0 6px 24px rgba(0, 0, 0, 0.32)'
              : '0 4px 20px rgba(15, 45, 28, 0.04)',
          },
          rounded: {
            borderRadius: 16,
          },
        },
      },
      MuiMenu: {
        styleOverrides: {
          paper: {
            backgroundColor: isDark ? '#112017' : '#FFFFFF',
            borderRadius: 16,
            border: isDark
              ? '1px solid rgba(74, 222, 128, 0.2)'
              : '1px solid rgba(11, 138, 67, 0.16)',
            boxShadow: isDark
              ? '0 14px 34px rgba(0, 0, 0, 0.5)'
              : '0 14px 34px rgba(15, 45, 28, 0.12)',
            marginTop: 6,
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            borderRadius: 10,
            margin: '2px 6px',
            padding: '8px 14px',
            color: isDark ? '#ECFDF3' : '#17243A',
            fontWeight: 500,
            '&:hover': {
              backgroundColor: isDark ? '#193223' : '#F3FBF4',
              color: isDark ? '#4ADE80' : '#087C3D',
            },
            '&.Mui-selected': {
              backgroundColor: isDark ? '#1E3F2B' : '#E7F7EA',
              color: isDark ? '#4ADE80' : '#087C3D',
              fontWeight: 700,
              '&:hover': {
                backgroundColor: isDark ? '#244B34' : '#D8F1DE',
              },
            },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            backgroundColor: isDark ? '#0D1912' : undefined,
            '& fieldset': {
              borderColor: isDark ? 'rgba(74, 222, 128, 0.22)' : undefined,
            },
            '&:hover fieldset': {
              borderColor: isDark ? '#4ADE80' : undefined,
            },
          },
        },
      },
      MuiContainer: {
        styleOverrides: {
          root: {
            animation: 'fadeInUp 0.6s ease-out forwards',
          },
        },
      },
    },
  });
};

export const theme = getGharFixTheme('light');
