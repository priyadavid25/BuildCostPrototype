import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#DD0031', // primary red
      light: '#E33359',
      dark: '#B5002A',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#004F71', // secondary blue
      light: '#3EB1C8', // teal
      dark: '#003A54',
      contrastText: '#FFFFFF',
    },
    error: {
      main: '#E35205', // orange from tertiary
      light: '#FA9370', // peach
      dark: '#CC4A05',
      contrastText: '#FFFFFF',
    },
    warning: {
      main: '#FFB549', // yellow
      light: '#F5E1A4', // light yellow
      dark: '#E6A341',
      contrastText: '#1E272F',
    },
    success: {
      main: '#249E6B', // green
      light: '#3EB1C8', // teal
      dark: '#00635B', // dark green
      contrastText: '#FFFFFF',
    },
    info: {
      main: '#3EB1C8', // teal
      light: '#5FBFD2',
      dark: '#2D8494',
      contrastText: '#FFFFFF',
    },
    grey: {
      50: '#ECEDEE',  // gray-1
      100: '#CCCFD0', // gray-2
      200: '#A7ACAF', // gray-3
      300: '#93989B', // gray-4
      400: '#80878C', // gray-5
      500: '#5B6770', // gray-6
      600: '#37424A', // gray-7
      700: '#1E272F', // gray-8
      800: '#1A2228',
      900: '#151B20',
    },
    background: {
      default: '#ECEDEE', // gray-1
      paper: '#FFFFFF',
    },
    text: {
      primary: '#1E272F', // gray-8
      secondary: '#5B6770', // gray-6
      disabled: '#A7ACAF', // gray-3
    },
    divider: '#CCCFD0', // gray-2
    action: {
      active: '#5B6770',
      hover: 'rgba(221, 0, 49, 0.04)', // primary red with opacity
      selected: 'rgba(221, 0, 49, 0.08)', // primary red with opacity
      disabled: '#CCCFD0',
      disabledBackground: '#ECEDEE',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2rem',
      fontWeight: 600,
      color: '#1E272F', // gray-8
    },
    h2: {
      fontSize: '1.5rem',
      fontWeight: 500,
      color: '#1E272F', // gray-8
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 16px',
        },
        containedPrimary: {
          backgroundColor: '#DD0031',
          '&:hover': {
            backgroundColor: '#B5002A',
          },
        },
        containedSecondary: {
          backgroundColor: '#004F71',
          '&:hover': {
            backgroundColor: '#003A54',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 8,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.05)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(to right, #DD0031, #3EB1C8)',
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-head': {
            backgroundColor: '#004F71',
            color: '#FFFFFF',
          },
        },
      },
    },
  },
});

export default theme; 