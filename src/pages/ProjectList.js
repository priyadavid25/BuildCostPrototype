import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Box,
  Pagination,
  Avatar,
  Menu,
  Tooltip,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemButton,
  Divider,
  InputAdornment,
  Grid,
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  Sort as SortIcon,
  AccountCircle as AccountCircleIcon,
  Calculate as CalculateIcon,
  RequestQuote as RequestQuoteIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Description as DescriptionIcon,
  Business as BusinessIcon,
  Settings as SettingsIcon,
  Help as HelpIcon,
  SearchOutlined,
  LocationOn as LocationIcon,
  CalendarToday as CalendarIcon,
  Store as StoreIcon,
  Assignment as AssignmentIcon,
  TrendingUp as TrendingUpIcon,
  Warning as WarningIcon,
} from '@mui/icons-material';
import { getProjects, importProject, getStates, getProjectTypes, getDealTypes } from '../api/projects';
import { styled } from '@mui/material/styles';
import { alpha } from '@mui/material/styles';

// Add styled component for clickable row
const StyledTableRow = styled(TableRow)(({ theme }) => ({
  cursor: 'pointer',
  '&:hover': {
    backgroundColor: theme.palette.action.hover,
  },
  // Keep the existing styles for alternating rows if any
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

// Add styled components at the top
const StyledMenu = styled(Menu)(({ theme }) => ({
  '& .MuiPaper-root': {
    borderRadius: 8,
    marginTop: theme.spacing(1),
    minWidth: 180,
    boxShadow: 'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
    '& .MuiMenu-list': {
      padding: '4px 0',
    },
    '& .MuiMenuItem-root': {
      padding: theme.spacing(1.5, 2),
      '& .MuiSvgIcon-root': {
        fontSize: 20,
        marginRight: theme.spacing(2),
      },
      '&:active': {
        backgroundColor: alpha(
          theme.palette.primary.main,
          theme.palette.action.selectedOpacity,
        ),
      },
      '&:hover': {
        backgroundColor: alpha(
          theme.palette.primary.main,
          theme.palette.action.hoverOpacity,
        ),
      },
    },
  },
}));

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

const ActionButton = styled(Button)(({ theme }) => ({
  borderRadius: 20,
  textTransform: 'none',
  padding: theme.spacing(1, 3),
  fontWeight: 600,
  boxShadow: 'none',
  '&:hover': {
    boxShadow: 'none',
    backgroundColor: alpha(theme.palette.primary.main, 0.9),
  },
}));

const ProjectList = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    location: '',
    type: '',
    dealType: '',
  });
  const [sort, setSort] = useState({ field: null, direction: 'asc' });
  const [page, setPage] = useState(1);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [importProjectId, setImportProjectId] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState('/projects');

  // Available filter options
  const statuses = [
    'Negotiating LOI',
    'Pending Approval',
    'Negotiating Contract',
    'Under Contract',
    'Close Commence'
  ];
  const states = getStates();
  const types = getProjectTypes();
  const dealTypes = getDealTypes();

  // Add user info (this could come from your auth context/API)
  const userInfo = {
    name: 'Ethan Kimbrough',
    email: 'ethan.kimbrough@chick-fil-a.com',
    initials: 'EK'
  };

  // Update menu items with more details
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

  // Fetch projects on component mount
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await getProjects();
      setProjects(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch projects. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Filter and sort projects
  const filteredProjects = projects
    .filter(project => {
      const matchesSearch = 
        project.id.toLowerCase().includes(filters.search.toLowerCase()) ||
        project.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        project.location.city.toLowerCase().includes(filters.search.toLowerCase()) ||
        project.location.state.toLowerCase().includes(filters.search.toLowerCase());
      
      const matchesStatus = !filters.status || project.status === filters.status;
      const matchesLocation = !filters.location || project.location.state === filters.location;
      const matchesType = !filters.type || project.type === filters.type;
      const matchesDealType = !filters.dealType || project.dealType === filters.dealType;

      return matchesSearch && matchesStatus && matchesLocation && matchesType && matchesDealType;
    })
    .sort((a, b) => {
      if (!sort.field) return 0;
      const aVal = sort.field.includes('location') 
        ? a.location[sort.field.split('.')[1]]
        : a[sort.field];
      const bVal = sort.field.includes('location')
        ? b.location[sort.field.split('.')[1]]
        : b[sort.field];
      return sort.direction === 'asc'
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    });

  // Pagination
  const projectsPerPage = 10;
  const totalPages = Math.ceil(filteredProjects.length / projectsPerPage);
  const paginatedProjects = filteredProjects.slice(
    (page - 1) * projectsPerPage,
    page * projectsPerPage
  );

  // Mock function to search for projects (replace with actual API call)
  const searchProjects = async (query) => {
    setSearching(true);
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock results - replace with actual API call
    const results = [
      {
        id: '03-00123',
        name: 'Alpharetta FSU',
        storeNumber: '03123',
        address: '12345 North Point Pkwy, Alpharetta, GA 30009',
        coordinates: { latitude: 34.052235, longitude: -84.243683 },
        primaryProjectType: 'Freestanding Restaurant',
        locationType: 'Outparcel',
        prototype: 'Series 8.0',
        prototypeEdition: 'Standard Edition',
        dma: 'Atlanta-Sandy Springs-Roswell, GA',
        developerWorkLevel: 'Full Development',
        openDate: '2025-08-01',
        status: 'Negotiating LOI',
        developmentConsultant: 'Sarah Martinez',
        preconstructionConsultant: 'Michael Thompson',
        principalPreconstructionLead: 'Jennifer Wilson',
        principalDevelopmentLead: 'David Anderson'
      },
      {
        id: '03-00124',
        name: 'Cumming FSU',
        storeNumber: '03124',
        address: '580 Atlanta Rd, Cumming, GA 30040',
        coordinates: { latitude: 34.207305, longitude: -84.140197 },
        primaryProjectType: 'Freestanding Restaurant',
        locationType: 'Outparcel',
        prototype: 'Series 8.0',
        prototypeEdition: 'Standard Edition',
        dma: 'Atlanta-Sandy Springs-Roswell, GA',
        developerWorkLevel: 'Full Development',
        openDate: '2025-09-15',
        status: 'Under Contract',
        developmentConsultant: 'Emily Rodriguez',
        preconstructionConsultant: 'James Parker',
        principalPreconstructionLead: 'Lisa Chen',
        principalDevelopmentLead: 'Robert Johnson'
      },
    ].filter(p => 
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.storeNumber.includes(query) ||
      p.id.includes(query)
    );
    
    setSearchResults(results);
    setSearching(false);
  };

  // Handle import project
  const handleImport = async () => {
    try {
      await importProject(importProjectId);
      setImportDialogOpen(false);
      setImportProjectId('');
      fetchProjects();
    } catch (err) {
      setError('Failed to import project. Please try again.');
    }
  };

  // Handle user menu
  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    // Implement logout logic here
    handleMenuClose();
  };

  // Helper function to render DCWB and PCR status icons
  const renderStatusIcons = (project) => {
    const { hasDCWB, hasPCR } = project;
    
    return (
      <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
        <Tooltip title="Deal Cost Workbook">
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <CalculateIcon 
              sx={{ 
                color: hasDCWB ? 'success.main' : 'error.main',
                fontSize: 20
              }} 
            />
            {hasDCWB ? (
              <CheckIcon sx={{ color: 'success.main', fontSize: 14 }} />
            ) : (
              <CloseIcon sx={{ color: 'error.main', fontSize: 14 }} />
            )}
          </Box>
        </Tooltip>
        <Tooltip title="Project Cost Report">
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <RequestQuoteIcon 
              sx={{ 
                color: hasPCR ? 'success.main' : 'error.main',
                fontSize: 20
              }} 
            />
            {hasPCR ? (
              <CheckIcon sx={{ color: 'success.main', fontSize: 14 }} />
            ) : (
              <CloseIcon sx={{ color: 'error.main', fontSize: 14 }} />
            )}
          </Box>
        </Tooltip>
      </Box>
    );
  };

  // Update the import dialog content
  const renderImportDialog = () => (
    <Dialog 
      open={importDialogOpen} 
      onClose={() => {
        setImportDialogOpen(false);
        setSearchQuery('');
        setSearchResults([]);
        setSelectedProject(null);
      }}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        Import Project
        <Typography variant="subtitle2" color="text.secondary" sx={{ mt: 1 }}>
          Search for a project by name or store number
        </Typography>
      </DialogTitle>
      <DialogContent>
        {!selectedProject ? (
          // Search View
          <>
            <Box sx={{ mb: 3 }}>
              <TextField
                fullWidth
                placeholder="Search by project name or store number..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (e.target.value.length >= 3) {
                    searchProjects(e.target.value);
                  } else {
                    setSearchResults([]);
                  }
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchOutlined color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>

            {searching ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <CircularProgress />
              </Box>
            ) : searchResults.length > 0 ? (
              <List sx={{ bgcolor: 'background.paper' }}>
                {searchResults.map((project) => (
                  <ListItemButton
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    sx={{
                      borderRadius: 1,
                      mb: 1,
                      border: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <ListItemIcon>
                      <StoreIcon />
                    </ListItemIcon>
                    <ListItemText
                      primary={project.name}
                      secondary={
                        <Typography variant="body2" color="text.secondary">
                          Store #{project.storeNumber} • {project.address}
                        </Typography>
                      }
                    />
                  </ListItemButton>
                ))}
              </List>
            ) : searchQuery.length >= 3 ? (
              <Box sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
                No results found
              </Box>
            ) : null}
          </>
        ) : (
          // Project Details View
          <Box sx={{ py: 2 }}>
            <Typography variant="h6" gutterBottom>
              {selectedProject.name}
            </Typography>
            
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
                  <LocationIcon fontSize="small" />
                  <Typography variant="body2">
                    {selectedProject.address}
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12}>
                <Paper sx={{ p: 2 }}>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Store Number
                      </Typography>
                      <Typography variant="body1">
                        {selectedProject.storeNumber}
                      </Typography>
                    </Grid>
                    
                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Project Type
                      </Typography>
                      <Typography variant="body1">
                        {selectedProject.primaryProjectType}
                      </Typography>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Location Type
                      </Typography>
                      <Typography variant="body1">
                        {selectedProject.locationType}
                      </Typography>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Prototype
                      </Typography>
                      <Typography variant="body1">
                        {selectedProject.prototype}
                      </Typography>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        DMA
                      </Typography>
                      <Typography variant="body1">
                        {selectedProject.dma}
                      </Typography>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Developer Work Level
                      </Typography>
                      <Typography variant="body1">
                        {selectedProject.developerWorkLevel}
                      </Typography>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Deal Status
                      </Typography>
                      <Typography variant="body1">
                        {selectedProject.status}
                      </Typography>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Coordinates
                      </Typography>
                      <Typography variant="body1">
                        {selectedProject.coordinates.latitude}, {selectedProject.coordinates.longitude}
                      </Typography>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <Typography variant="subtitle2" color="text.secondary">
                        Open Date
                      </Typography>
                      <Typography variant="body1">
                        {selectedProject.openDate}
                      </Typography>
                    </Grid>
                  </Grid>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 3 }}>
        {selectedProject ? (
          <>
            <Button 
              onClick={() => setSelectedProject(null)}
              color="inherit"
            >
              Back to Search
            </Button>
            <Button
              variant="contained"
              onClick={() => {
                handleImport();
                setSelectedProject(null);
              }}
              startIcon={<AddIcon />}
            >
              Add to BuildCost
            </Button>
          </>
        ) : (
          <Button onClick={() => setImportDialogOpen(false)} color="inherit">
            Cancel
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );

  const handleMenuItemClick = (path) => {
    setSelectedMenuItem(path);
    navigate(path);
    setMenuOpen(false);
  };

  const renderDrawer = () => (
    <StyledDrawer
      anchor="left"
      open={menuOpen}
      onClose={toggleMenu}
    >
      <Box sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          <Box 
            sx={{ 
              width: 40, 
              height: 40, 
              bgcolor: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: 1
            }}
          >
            <Typography 
              sx={{ 
                color: '#1A1A1A',
                fontWeight: 600,
                fontSize: '14px',
                lineHeight: 1
              }}
            >
              CFA
            </Typography>
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 600, color: 'white' }}>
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

  // Update the AppBar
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
          BuildCost
        </Typography>

        <Tooltip title={userInfo.name}>
          <UserAvatar
            onClick={(e) => handleMenuOpen(e)}
            sx={{ bgcolor: '#004F71' }}
          >
            {userInfo.initials}
          </UserAvatar>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {renderDrawer()}
      <Box sx={{ flexGrow: 1 }}>
        {renderAppBar()}
        <Box sx={{ p: 3 }}>
          {/* Header Section */}
          <Box sx={{ mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Box>
                <Typography variant="h4" component="h1" gutterBottom>
                  Projects
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  View and manage all CFA development projects
                </Typography>
              </Box>
              <ActionButton
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => setImportDialogOpen(true)}
                sx={{
                  backgroundColor: '#E31837',
                  '&:hover': {
                    backgroundColor: '#AA0024',
                  },
                }}
              >
                New Project
              </ActionButton>
            </Box>

            {/* Project Stats Bar */}
            <Box 
              sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: 4,
                mb: 4,
                pb: 3,
                borderBottom: 1,
                borderColor: 'divider'
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AssignmentIcon sx={{ color: 'primary.main' }} />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, lineHeight: 1 }}>
                    {filteredProjects.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Projects
                  </Typography>
                </Box>
              </Box>

              <Divider orientation="vertical" flexItem />

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <TrendingUpIcon sx={{ color: '#00A5DB' }} />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, lineHeight: 1 }}>
                    {filteredProjects.filter(p => p.status === 'Under Contract').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Under Contract
                  </Typography>
                </Box>
              </Box>

              <Divider orientation="vertical" flexItem />

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <WarningIcon sx={{ color: '#FFC72C' }} />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, lineHeight: 1 }}>
                    {filteredProjects.filter(p => p.status === 'Negotiating LOI').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Negotiating LOI
                  </Typography>
                </Box>
              </Box>

              <Divider orientation="vertical" flexItem />

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CheckIcon sx={{ color: '#4CAF50' }} />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 600, lineHeight: 1 }}>
                    {filteredProjects.filter(p => p.status === 'Close Commence').length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Close Commence
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Search and Filters */}
            <Paper sx={{ p: 2, borderRadius: 2 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                  <TextField
                    fullWidth
                    placeholder="Search projects..."
                    value={filters.search}
                    onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon color="action" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={8}>
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Select
                      value={filters.status}
                      onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                      displayEmpty
                      fullWidth
                      size="small"
                    >
                      <MenuItem value="">All Statuses</MenuItem>
                      {statuses.map(status => (
                        <MenuItem key={status} value={status}>{status}</MenuItem>
                      ))}
                    </Select>
                    <Select
                      value={filters.location}
                      onChange={(e) => setFilters({ ...filters, location: e.target.value })}
                      displayEmpty
                      fullWidth
                      size="small"
                    >
                      <MenuItem value="">All States</MenuItem>
                      {states.map(state => (
                        <MenuItem key={state} value={state}>{state}</MenuItem>
                      ))}
                    </Select>
                    <Select
                      value={filters.type}
                      onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                      displayEmpty
                      fullWidth
                      size="small"
                    >
                      <MenuItem value="">All Types</MenuItem>
                      {types.map(type => (
                        <MenuItem key={type} value={type}>{type}</MenuItem>
                      ))}
                    </Select>
                    <Select
                      value={filters.dealType}
                      onChange={(e) => setFilters({ ...filters, dealType: e.target.value })}
                      displayEmpty
                      fullWidth
                      size="small"
                    >
                      <MenuItem value="">All Deal Types</MenuItem>
                      {dealTypes.map(type => (
                        <MenuItem key={type} value={type}>{type}</MenuItem>
                      ))}
                    </Select>
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Box>

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {/* Projects Table */}
          <TableContainer component={Paper} sx={{ mb: 3 }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Project Number</TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
                      onClick={() => setSort({
                        field: 'name',
                        direction: sort.field === 'name' && sort.direction === 'asc' ? 'desc' : 'asc'
                      })}
                    >
                      Name
                      {sort.field === 'name' && <SortIcon sx={{ ml: 1, fontSize: 18 }} />}
                    </Box>
                  </TableCell>
                  <TableCell>Address</TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
                      onClick={() => setSort({
                        field: 'status',
                        direction: sort.field === 'status' && sort.direction === 'asc' ? 'desc' : 'asc'
                      })}
                    >
                      Deal Status
                      {sort.field === 'status' && <SortIcon sx={{ ml: 1, fontSize: 18 }} />}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
                      onClick={() => setSort({
                        field: 'projectedConstruction',
                        direction: sort.field === 'projectedConstruction' && sort.direction === 'asc' ? 'desc' : 'asc'
                      })}
                    >
                      Projected Construction
                      {sort.field === 'projectedConstruction' && <SortIcon sx={{ ml: 1, fontSize: 18 }} />}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
                      onClick={() => setSort({
                        field: 'projectedOpen',
                        direction: sort.field === 'projectedOpen' && sort.direction === 'asc' ? 'desc' : 'asc'
                      })}
                    >
                      Projected Open
                      {sort.field === 'projectedOpen' && <SortIcon sx={{ ml: 1, fontSize: 18 }} />}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
                      onClick={() => setSort({
                        field: 'targetIRR',
                        direction: sort.field === 'targetIRR' && sort.direction === 'asc' ? 'desc' : 'asc'
                      })}
                    >
                      Target IRR
                      {sort.field === 'targetIRR' && <SortIcon sx={{ ml: 1, fontSize: 18 }} />}
                    </Box>
                  </TableCell>
                  <TableCell>DCWB/PCR</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={9} align="center">
                      <CircularProgress />
                    </TableCell>
                  </TableRow>
                ) : paginatedProjects.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={9} align="center">
                      No projects found
                    </TableCell>
                  </TableRow>
                ) : (
                  paginatedProjects.map((project) => (
                    <StyledTableRow 
                      key={project.id}
                      onClick={() => navigate(`/projects/${project.id}`)}
                      sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                    >
                      <TableCell>{project.id}</TableCell>
                      <TableCell>{project.name}</TableCell>
                      <TableCell>{project.address}</TableCell>
                      <TableCell>{project.status}</TableCell>
                      <TableCell>{project.projectedConstruction}</TableCell>
                      <TableCell>{project.projectedOpen}</TableCell>
                      <TableCell>{project.targetIRR}</TableCell>
                      <TableCell>{renderStatusIcons(project)}</TableCell>
                    </StyledTableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

          {/* Pagination */}
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={(e, value) => setPage(value)}
              color="primary"
            />
          </Box>

          {/* Replace the old Dialog with the new one */}
          {renderImportDialog()}
        </Box>
      </Box>
    </Box>
  );
};

export default ProjectList; 