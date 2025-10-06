import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  IconButton,
  Button,
  Menu,
  MenuItem,
  Divider,
  AppBar,
  Toolbar,
  Avatar,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import {
  BarChart as BarChartIcon,
  PieChart as PieChartIcon,
  Timeline as TimelineIcon,
  TrendingUp as TrendingUpIcon,
  LocationOn as LocationIcon,
  Business as BusinessIcon,
  Dashboard as DashboardIcon,
  Description as DescriptionIcon,
  Settings as SettingsIcon,
  Help as HelpIcon,
  Menu as MenuIcon,
  Download as DownloadIcon,
  Share as ShareIcon,
  Print as PrintIcon,
  FilterList as FilterListIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
} from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';

// Styled components from other pages
const StyledDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    backgroundColor: '#1A1A1A',
    color: 'white',
    width: 280,
    boxSizing: 'border-box',
    '& .MuiListItemButton-root': {
      padding: theme.spacing(2),
      '&:hover': {
        backgroundColor: alpha('#ffffff', 0.1),
      },
      '&.Mui-selected': {
        backgroundColor: alpha('#ffffff', 0.15),
        '&:hover': {
          backgroundColor: alpha('#ffffff', 0.2),
        },
        '& .MuiListItemIcon-root': {
          color: theme.palette.primary.main,
        },
      },
    },
    '& .MuiListItemIcon-root': {
      color: 'white',
      minWidth: 40,
    },
    '& .MuiDivider-root': {
      borderColor: alpha('#ffffff', 0.1),
    },
  },
}));

const UserAvatar = styled(Avatar)(({ theme }) => ({
  backgroundColor: theme.palette.primary.main,
  cursor: 'pointer',
  transition: 'transform 0.2s',
  '&:hover': {
    transform: 'scale(1.1)',
  },
}));

// Mock data for reports
const mockReportData = {
  costAnalysis: {
    averageCost: 4850000,
    costByRegion: [
      { region: 'Southeast', average: 4920000, count: 45 },
      { region: 'Northeast', average: 5150000, count: 32 },
      { region: 'Midwest', average: 4680000, count: 38 },
      { region: 'Southwest', average: 4750000, count: 28 },
      { region: 'West', average: 5320000, count: 13 }
    ],
    costBreakdown: [
      { category: 'Building', percentage: 55 },
      { category: 'Site Work', percentage: 15 },
      { category: 'Equipment', percentage: 12 },
      { category: 'Soft Costs', percentage: 10 },
      { category: 'Contingency', percentage: 8 }
    ]
  },
  projectStatus: {
    total: 156,
    active: 42,
    completed: 106,
    atRisk: 8,
    byPhase: [
      { phase: 'Site Selection', count: 15 },
      { phase: 'Due Diligence', count: 12 },
      { phase: 'Design', count: 8 },
      { phase: 'Permitting', count: 10 },
      { phase: 'Construction', count: 25 },
      { phase: 'Close Out', count: 86 }
    ]
  },
  timeline: {
    averageDuration: 14,
    byRegion: [
      { region: 'Southeast', duration: 13.5 },
      { region: 'Northeast', duration: 15.2 },
      { region: 'Midwest', duration: 13.8 },
      { region: 'Southwest', duration: 14.1 },
      { region: 'West', duration: 15.8 }
    ]
  }
};

const Reports = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState('/reports');
  const [userMenuAnchor, setUserMenuAnchor] = useState(null);
  const [timeFilter, setTimeFilter] = useState('year');
  const [regionFilter, setRegionFilter] = useState('all');

  // User info (same as other pages)
  const userInfo = {
    name: 'Ethan Kimbrough',
    email: 'ethan.kimbrough@chick-fil-a.com',
    initials: 'EK'
  };

  // Menu items (same as other pages)
  const menuItems = [
    { 
      text: 'Projects', 
      icon: <BusinessIcon />, 
      path: '/projects',
      description: 'View and manage all CFA projects',
      color: '#E31837' // CFA Red
    },
    { 
      text: 'Dashboard', 
      icon: <DashboardIcon />, 
      path: '/dashboard',
      description: 'Project analytics and insights',
      color: '#00A5DB' // CFA Blue
    },
    { 
      text: 'Reports', 
      icon: <DescriptionIcon />, 
      path: '/reports',
      description: 'Generate and view reports',
      color: '#FFC72C' // CFA Yellow
    },
    { 
      text: 'Settings', 
      icon: <SettingsIcon />, 
      path: '/settings',
      description: 'Configure application settings',
      color: '#47D7AC' // Teal
    },
    { 
      text: 'Help & Support', 
      icon: <HelpIcon />, 
      path: '/help',
      description: 'Get help and documentation',
      color: '#7C64FF' // Purple
    },
  ];

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleMenuItemClick = (path) => {
    setSelectedMenuItem(path);
    setMenuOpen(false);
    navigate(path);
  };

  const handleMenuOpen = (event) => {
    setUserMenuAnchor(event.currentTarget);
  };

  const handleMenuClose = () => {
    setUserMenuAnchor(null);
  };

  const handleLogout = () => {
    // Implement logout logic here
    handleMenuClose();
  };

  // Render AppBar (same as other pages)
  const renderAppBar = () => (
    <AppBar 
      position="sticky" 
      elevation={0}
      sx={{
        background: 'linear-gradient(90deg, #E31837 0%, #994878 100%)',
      }}
    >
      <Toolbar>
        <IconButton
          edge="start"
          color="inherit"
          onClick={toggleMenu}
          sx={{ 
            mr: 2,
            color: 'white',
            '&:hover': {
              backgroundColor: 'rgba(255,255,255,0.1)',
            },
          }}
        >
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" sx={{ flex: 1, color: 'white' }}>
          CFA BuildCost
        </Typography>

        <Tooltip title={userInfo.name}>
          <UserAvatar
            onClick={handleMenuOpen}
            sx={{ bgcolor: '#004F71' }}
          >
            {userInfo.initials}
          </UserAvatar>
        </Tooltip>

        <Menu
          anchorEl={userMenuAnchor}
          open={Boolean(userMenuAnchor)}
          onClose={handleMenuClose}
          onClick={handleMenuClose}
          PaperProps={{
            sx: {
              mt: 1,
              minWidth: 180,
            },
          }}
        >
          <MenuItem onClick={handleLogout}>
            Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );

  // Render Drawer (same as other pages)
  const renderDrawer = () => (
    <StyledDrawer
      anchor="left"
      open={menuOpen}
      onClose={toggleMenu}
    >
      <Box sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <img src="/cfa-logo-white.png" alt="CFA Logo" style={{ height: 40 }} />
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            BuildCost
          </Typography>
        </Box>
        <Divider />
      </Box>

      <List sx={{ px: 2 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.path}
            selected={selectedMenuItem === item.path}
            onClick={() => handleMenuItemClick(item.path)}
            sx={{
              borderRadius: 2,
              mb: 1,
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                left: 0,
                top: 0,
                bottom: 0,
                width: 4,
                backgroundColor: item.color,
                opacity: selectedMenuItem === item.path ? 1 : 0,
                transition: 'opacity 0.2s',
              },
              '&:hover::before': {
                opacity: 0.7,
              },
            }}
          >
            <ListItemIcon sx={{ color: item.color }}>
              {item.icon}
            </ListItemIcon>
            <Box>
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                {item.text}
              </Typography>
              <Typography 
                variant="caption" 
                sx={{ 
                  color: 'rgba(255,255,255,0.7)',
                  display: 'block',
                  fontSize: '0.75rem'
                }}
              >
                {item.description}
              </Typography>
            </Box>
          </ListItemButton>
        ))}
      </List>

      <Box sx={{ mt: 'auto', p: 3 }}>
        <Divider sx={{ mb: 2 }} />
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <UserAvatar>{userInfo.initials}</UserAvatar>
          <Box>
            <Typography variant="body1" sx={{ fontWeight: 500 }}>
              {userInfo.name}
            </Typography>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
              {userInfo.email}
            </Typography>
          </Box>
        </Box>
      </Box>
    </StyledDrawer>
  );

  const renderReportActions = () => (
    <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
      <FormControl size="small" sx={{ minWidth: 200 }}>
        <InputLabel>Time Period</InputLabel>
        <Select
          value={timeFilter}
          onChange={(e) => setTimeFilter(e.target.value)}
          label="Time Period"
        >
          <MenuItem value="week">This Week</MenuItem>
          <MenuItem value="month">This Month</MenuItem>
          <MenuItem value="quarter">This Quarter</MenuItem>
          <MenuItem value="year">This Year</MenuItem>
          <MenuItem value="all">All Time</MenuItem>
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 200 }}>
        <InputLabel>Region</InputLabel>
        <Select
          value={regionFilter}
          onChange={(e) => setRegionFilter(e.target.value)}
          label="Region"
        >
          <MenuItem value="all">All Regions</MenuItem>
          <MenuItem value="southeast">Southeast</MenuItem>
          <MenuItem value="northeast">Northeast</MenuItem>
          <MenuItem value="midwest">Midwest</MenuItem>
          <MenuItem value="southwest">Southwest</MenuItem>
          <MenuItem value="west">West</MenuItem>
        </Select>
      </FormControl>

      <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
        <Button
          variant="outlined"
          startIcon={<ShareIcon />}
          size="small"
        >
          Share
        </Button>
        <Button
          variant="outlined"
          startIcon={<PrintIcon />}
          size="small"
        >
          Print
        </Button>
        <Button
          variant="contained"
          startIcon={<DownloadIcon />}
          size="small"
        >
          Export
        </Button>
      </Box>
    </Box>
  );

  const renderCostAnalysis = () => (
    <Card>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <BarChartIcon color="primary" />
          <Typography variant="h6">Cost Analysis</Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Average Project Cost by Region
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Region</TableCell>
                    <TableCell align="right">Average Cost</TableCell>
                    <TableCell align="right">Projects</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mockReportData.costAnalysis.costByRegion.map((row) => (
                    <TableRow key={row.region}>
                      <TableCell>{row.region}</TableCell>
                      <TableCell align="right">
                        ${(row.average / 1000000).toFixed(2)}M
                      </TableCell>
                      <TableCell align="right">{row.count}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Cost Breakdown
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Category</TableCell>
                    <TableCell align="right">Percentage</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mockReportData.costAnalysis.costBreakdown.map((row) => (
                    <TableRow key={row.category}>
                      <TableCell>{row.category}</TableCell>
                      <TableCell align="right">{row.percentage}%</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  const renderProjectStatus = () => (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <PieChartIcon color="primary" />
          <Typography variant="h6">Project Status Overview</Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Current Status
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
              <Paper sx={{ p: 2, flex: 1, textAlign: 'center' }}>
                <Typography variant="h4" color="primary">
                  {mockReportData.projectStatus.active}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Active Projects
                </Typography>
              </Paper>
              <Paper sx={{ p: 2, flex: 1, textAlign: 'center' }}>
                <Typography variant="h4" color="success.main">
                  {mockReportData.projectStatus.completed}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Completed
                </Typography>
              </Paper>
              <Paper sx={{ p: 2, flex: 1, textAlign: 'center' }}>
                <Typography variant="h4" color="error.main">
                  {mockReportData.projectStatus.atRisk}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  At Risk
                </Typography>
              </Paper>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Projects by Phase
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Phase</TableCell>
                    <TableCell align="right">Count</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mockReportData.projectStatus.byPhase.map((row) => (
                    <TableRow key={row.phase}>
                      <TableCell>{row.phase}</TableCell>
                      <TableCell align="right">{row.count}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  const renderTimeline = () => (
    <Card sx={{ mt: 3 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
          <TimelineIcon color="primary" />
          <Typography variant="h6">Timeline Analysis</Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Average Project Duration by Region (Months)
            </Typography>
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Region</TableCell>
                    <TableCell align="right">Duration</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {mockReportData.timeline.byRegion.map((row) => (
                    <TableRow key={row.region}>
                      <TableCell>{row.region}</TableCell>
                      <TableCell align="right">{row.duration} months</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="h4" color="primary" gutterBottom>
                {mockReportData.timeline.averageDuration}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Average Project Duration (Months)
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {renderDrawer()}
      <Box sx={{ flexGrow: 1 }}>
        {renderAppBar()}
        <Box sx={{ p: 3 }}>
          <Typography variant="h4" gutterBottom>
            Reports
          </Typography>
          {renderReportActions()}
          {renderCostAnalysis()}
          {renderProjectStatus()}
          {renderTimeline()}
        </Box>
      </Box>
    </Box>
  );
};

export default Reports; 