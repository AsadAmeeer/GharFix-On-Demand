import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#087C3D',
      light: '#0B8A43',
      dark: '#075B32',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#8BD64A',
      light: '#A5E26E',
      dark: '#39A844',
      contrastText: '#075B32',
    },
    background: {
      default: '#F4FBF5',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#17243A',
      secondary: '#4E5D52',
    },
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
          boxShadow: '0 4px 14px rgba(0, 0, 0, 0.1)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          backgroundColor: '#FFFFFF',
          transition: 'all 0.3s ease',
          boxShadow: '0 8px 24px rgba(15, 45, 28, 0.06)',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 20px 40px rgba(8, 124, 61, 0.12)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          boxShadow: '0 4px 20px rgba(15, 45, 28, 0.04)',
        },
        rounded: {
          borderRadius: 16,
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          backgroundColor: '#FFFFFF',
          borderRadius: 16,
          border: '1px solid rgba(11, 138, 67, 0.16)',
          boxShadow: '0 14px 34px rgba(15, 45, 28, 0.12)',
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
          color: '#17243A',
          fontWeight: 500,
          '&:hover': {
            backgroundColor: '#F3FBF4',
            color: '#087C3D',
          },
          '&.Mui-selected': {
            backgroundColor: '#E7F7EA',
            color: '#087C3D',
            fontWeight: 700,
            '&:hover': {
              backgroundColor: '#D8F1DE',
            },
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