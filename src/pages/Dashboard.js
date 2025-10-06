import React, { useState } from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  IconButton,
  Tooltip,
  Divider,
  Paper,
  Button,
  Menu,
  MenuItem,
  AppBar,
  Toolbar,
  Avatar,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  TextField,
  Fab,
  CircularProgress,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Assignment as AssignmentIcon,
  Menu as MenuIcon,
  FilterList as FilterListIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  LocationOn as LocationIcon,
  AttachMoney as MoneyIcon,
  Timeline as TimelineIcon,
  Analytics as AnalyticsIcon,
  Dashboard as DashboardIcon,
  Description as DescriptionIcon,
  Business as BusinessIcon,
  Settings as SettingsIcon,
  Help as HelpIcon,
  Psychology as PsychologyIcon,
  PsychologyAlt as PsychologyAltIcon,
  Send as SendIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

// Styled components from ProjectList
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

const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  transition: 'transform 0.2s',
  '&:hover': {
    transform: 'translateY(-4px)',
  },
}));

const StatNumber = styled(Typography)(({ theme }) => ({
  fontSize: '2rem',
  fontWeight: 600,
  marginBottom: theme.spacing(0.5),
}));

// New styled components for chat
const ChatDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    width: 400,
    maxWidth: '100%',
    borderTopLeftRadius: theme.spacing(2),
    borderBottomLeftRadius: theme.spacing(2),
    padding: theme.spacing(2),
  },
}));

const ChatMessage = styled(Box)(({ theme, isUser }) => ({
  display: 'flex',
  justifyContent: isUser ? 'flex-end' : 'flex-start',
  marginBottom: theme.spacing(2),
  '& .message-content': {
    maxWidth: '80%',
    padding: theme.spacing(1.5, 2),
    borderRadius: theme.spacing(2),
    backgroundColor: isUser ? theme.palette.primary.main : theme.palette.grey[100],
    color: isUser ? theme.palette.primary.contrastText : theme.palette.text.primary,
  },
}));

const Dashboard = () => {
  const navigate = useNavigate();
  const [timeFilter, setTimeFilter] = useState('This Year');
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState('/dashboard');
  const [userMenuAnchor, setUserMenuAnchor] = useState(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I'm your BuildCost AI assistant. Ask me anything about your project data!", isUser: false }
  ]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // User info (same as ProjectList)
  const userInfo = {
    name: 'Ethan Kimbrough',
    email: 'ethan.kimbrough@chick-fil-a.com',
    initials: 'EK'
  };

  // Menu items (same as ProjectList)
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

  const handleFilterClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleFilterClose = (filter) => {
    if (filter) {
      setTimeFilter(filter);
    }
    setAnchorEl(null);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleMenuItemClick = (path) => {
    setSelectedMenuItem(path);
    navigate(path);
    setMenuOpen(false);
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

  const handleChatToggle = () => {
    setChatOpen(!chatOpen);
  };

  const handleMessageSend = async () => {
    if (!currentMessage.trim()) return;

    const userMessage = { text: currentMessage, isUser: true };
    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage('');
    setIsLoading(true);

    // Simulate AI response - replace with actual API call
    setTimeout(() => {
      const aiResponse = {
        text: "I'm analyzing your data. This is a placeholder response - integrate with your preferred AI service for actual insights.",
        isUser: false
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleMessageSend();
    }
  };

  // Mock data
  const stats = {
    totalProjects: 156,
    activeProjects: 42,
    atRiskProjects: 8,
    completedProjects: 106,
    averageCost: 4850000,
    averageDuration: 14,
  };

  const regionData = [
    { region: 'Southeast', projects: 45, avgCost: 4920000 },
    { region: 'Northeast', projects: 32, avgCost: 5150000 },
    { region: 'Midwest', projects: 38, avgCost: 4680000 },
    { region: 'Southwest', projects: 28, avgCost: 4750000 },
    { region: 'West', projects: 13, avgCost: 5320000 },
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Render AppBar (similar to ProjectList)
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

  // Render Drawer (similar to ProjectList)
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

  // Chat interface component
  const renderChat = () => (
    <ChatDrawer
      anchor="right"
      open={chatOpen}
      onClose={handleChatToggle}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <PsychologyAltIcon color="primary" />
            <Typography variant="h6">BuildCost AI Assistant</Typography>
          </Box>
          <IconButton onClick={handleChatToggle} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
        
        <Divider sx={{ mb: 2 }} />
        
        <Box sx={{ 
          flexGrow: 1, 
          overflowY: 'auto',
          mb: 2,
          px: 1,
        }}>
          {messages.map((message, index) => (
            <ChatMessage key={index} isUser={message.isUser}>
              <Box className="message-content">
                <Typography variant="body1">
                  {message.text}
                </Typography>
              </Box>
            </ChatMessage>
          ))}
          {isLoading && (
            <Box sx={{ display: 'flex', justifyContent: 'flex-start', mb: 2 }}>
              <CircularProgress size={20} />
            </Box>
          )}
        </Box>

        <Box sx={{ display: 'flex', gap: 1 }}>
          <TextField
            fullWidth
            multiline
            maxRows={4}
            placeholder="Ask about your project data..."
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 3,
              },
            }}
          />
          <IconButton 
            color="primary"
            onClick={handleMessageSend}
            disabled={!currentMessage.trim() || isLoading}
          >
            <SendIcon />
          </IconButton>
        </Box>
      </Box>
    </ChatDrawer>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {renderDrawer()}
      <Box sx={{ flexGrow: 1 }}>
        {renderAppBar()}
        <Box sx={{ p: 3 }}>
          {/* Header */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Dashboard
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button
                endIcon={<KeyboardArrowDownIcon />}
                onClick={handleFilterClick}
                variant="outlined"
                size="small"
              >
                {timeFilter}
              </Button>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => handleFilterClose()}
              >
                {['This Week', 'This Month', 'This Quarter', 'This Year', 'All Time'].map((filter) => (
                  <MenuItem
                    key={filter}
                    onClick={() => handleFilterClose(filter)}
                    selected={timeFilter === filter}
                  >
                    {filter}
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          </Box>

          {/* Stats Grid */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <StyledCard>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                      <Typography color="text.secondary" gutterBottom>
                        Total Projects
                      </Typography>
                      <StatNumber>{stats.totalProjects}</StatNumber>
                    </Box>
                    <Box sx={{ 
                      bgcolor: 'primary.light',
                      p: 1,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <AssignmentIcon sx={{ color: 'primary.main' }} />
                    </Box>
                  </Box>
                </CardContent>
              </StyledCard>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <StyledCard>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                      <Typography color="text.secondary" gutterBottom>
                        Active Projects
                      </Typography>
                      <StatNumber>{stats.activeProjects}</StatNumber>
                    </Box>
                    <Box sx={{ 
                      bgcolor: '#E3F7FF',
                      p: 1,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <TrendingUpIcon sx={{ color: '#00A5DB' }} />
                    </Box>
                  </Box>
                </CardContent>
              </StyledCard>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <StyledCard>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                      <Typography color="text.secondary" gutterBottom>
                        At Risk Projects
                      </Typography>
                      <StatNumber>{stats.atRiskProjects}</StatNumber>
                    </Box>
                    <Box sx={{ 
                      bgcolor: '#FFF4E5',
                      p: 1,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <WarningIcon sx={{ color: '#FFC72C' }} />
                    </Box>
                  </Box>
                </CardContent>
              </StyledCard>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <StyledCard>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                      <Typography color="text.secondary" gutterBottom>
                        Completed Projects
                      </Typography>
                      <StatNumber>{stats.completedProjects}</StatNumber>
                    </Box>
                    <Box sx={{ 
                      bgcolor: '#E8F5E9',
                      p: 1,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <CheckCircleIcon sx={{ color: '#4CAF50' }} />
                    </Box>
                  </Box>
                </CardContent>
              </StyledCard>
            </Grid>
          </Grid>

          {/* Additional Insights */}
          <Grid container spacing={3}>
            <Grid item xs={12} md={8}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Regional Overview
                  </Typography>
                  <Divider sx={{ mb: 2 }} />
                  <Grid container spacing={2}>
                    {regionData.map((region) => (
                      <Grid item xs={12} key={region.region}>
                        <Paper 
                          sx={{ 
                            p: 2,
                            '&:hover': {
                              bgcolor: 'action.hover',
                              cursor: 'pointer',
                            },
                          }}
                          onClick={() => navigate('/projects')}
                        >
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                              <LocationIcon color="action" />
                              <Box>
                                <Typography variant="subtitle1">{region.region}</Typography>
                                <Typography variant="body2" color="text.secondary">
                                  {region.projects} Projects
                                </Typography>
                              </Box>
                            </Box>
                            <Typography variant="subtitle1">
                              {formatCurrency(region.avgCost)}
                            </Typography>
                          </Box>
                        </Paper>
                      </Grid>
                    ))}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={4}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Card>
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <MoneyIcon color="primary" />
                        <Typography variant="h6">
                          Average Project Cost
                        </Typography>
                      </Box>
                      <Typography variant="h4" sx={{ mb: 1 }}>
                        {formatCurrency(stats.averageCost)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Based on completed projects in {timeFilter.toLowerCase()}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid item xs={12}>
                  <Card>
                    <CardContent>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <TimelineIcon color="primary" />
                        <Typography variant="h6">
                          Average Duration
                        </Typography>
                      </Box>
                      <Typography variant="h4" sx={{ mb: 1 }}>
                        {stats.averageDuration} months
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        From contract to completion
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
        {/* Chat Toggle Button */}
        <Fab
          color="primary"
          sx={{
            position: 'fixed',
            right: 32,
            bottom: 32,
            bgcolor: '#E31837', // CFA Red
            '&:hover': {
              bgcolor: '#AA0024',
            },
          }}
          onClick={handleChatToggle}
        >
          <PsychologyIcon />
        </Fab>
        {renderChat()}
      </Box>
    </Box>
  );
};

export default Dashboard; 