import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Divider,
  IconButton,
  Chip,
  Button,
  Card,
  CardContent,
  Tooltip,
  CircularProgress,
  Tabs,
  Tab,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemButton,
  Avatar,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Link,
  AppBar,
  Toolbar,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Calculate as CalculateIcon,
  RequestQuote as RequestQuoteIcon,
  Check as CheckIcon,
  Close as CloseIcon,
  LocationOn as LocationIcon,
  Business as BusinessIcon,
  CalendarToday as CalendarIcon,
  Timeline as TimelineIcon,
  AttachMoney as MoneyIcon,
  History as HistoryIcon,
  AddCircle as AddCircleIcon,
  Compare as CompareIcon,
  Edit as EditIcon,
  Description as DescriptionIcon,
  Send as SendIcon,
  Comment as CommentIcon,
  Add as AddIcon,
  Download as DownloadIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  MoreVert as MoreVertIcon,
  CompareArrows as CompareArrowsIcon,
  Warning as WarningIcon,
  Refresh as RefreshIcon,
  OpenInNew as OpenInNewIcon,
  Folder as FolderIcon,
  AutoAwesome as AutoAwesomeIcon,
  Delete as DeleteIcon,
  Analytics as AnalyticsIcon,
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Settings as SettingsIcon,
  Help as HelpIcon,
  Psychology as PsychologyIcon,
} from '@mui/icons-material';
import { getProject } from '../api/projects';
import ComparableEfforts from '../components/ComparableEfforts';
import { styled, alpha } from '@mui/material/styles';

// Add styled components from Dashboard/ProjectList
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

// Mock activity data
const mockActivityData = [
  {
    id: 7,
    type: 'comment',
    user: 'Emily Chen',
    action: 'Added comment',
    date: '2024-01-20T16:45:00',
    icon: CommentIcon,
    comment: 'Updated cost estimates to reflect recent material price changes. Please review the adjustments in the DCWB.',
  },
  {
    id: 6,
    type: 'comment',
    user: 'Robert Davis',
    action: 'Added comment',
    date: '2024-01-20T14:30:00',
    icon: CommentIcon,
    comment: 'Site costs seem higher than usual. Can we review the grading estimates?',
  },
  {
    id: 5,
    type: 'edit',
    user: 'James Anderson',
    action: 'Modified cost estimates',
    date: '2024-01-19T15:10:00',
    icon: EditIcon,
  },
  {
    id: 4,
    type: 'document',
    user: 'Sarah Wilson',
    action: 'Uploaded DCWB document',
    date: '2024-01-18T13:20:00',
    icon: DescriptionIcon,
  },
  {
    id: 3,
    type: 'edit',
    user: 'Robert Davis',
    action: 'Updated project details',
    date: '2024-01-17T11:45:00',
    icon: EditIcon,
  },
  {
    id: 2,
    type: 'comps',
    user: 'Mary Johnson',
    action: 'Added comparable projects',
    date: '2024-01-16T09:15:00',
    icon: CompareIcon,
  },
  {
    id: 1,
    type: 'added',
    user: 'John Smith',
    action: 'Added to CFA BuildCost',
    date: '2024-01-15T14:30:00',
    icon: AddCircleIcon,
  },
];

// Mock comparable data - replace with actual API call
const mockComparableData = {
  lastUpdated: "2023-01-15T10:30:00",
  updatedBy: "Mary Johnson",
  averages: {
    "archEngineer": 156000,
    "buildingChangeOrders": 68021,
    "buildingCost": 2680000,
    "civilEngineer": 118000,
    "dcCostsFlagPoleSiteSignageDMB": 89000,
    "developmentProjectManagement": 172000,
    "driveThruCanopies": 178000,
    "geotechSiteSoils": 42000,
    "landscaping": 116000,
    "furnitureAndMillwork": 345000,
    "miscChangeOrders": 32000,
    "miscCosts": 22000,
    "permitExpediting": 32000,
    "permitFees": 78000,
    "playground": 138000,
    "pspManagement": 24000,
    "siteChangeOrders": 42000,
    "siteCosts": 628000,
    "equipment": 398000,
    "totalProjectCosts": 4680021
  },
  comparables: [
    {
      "locationNumber": "00001",
      "milesFromDeal": 0.6,
      "openDate": "2023-01-01",
      "actualCosts": {
        "archEngineer": 154000,
        "buildingChangeOrders": 66000,
        "buildingCost": 2650000,
        "civilEngineer": 116000,
        "dcCostsFlagPoleSiteSignageDMB": 87000,
        "developmentProjectManagement": 170000,
        "driveThruCanopies": 176000,
        "geotechSiteSoils": 41000,
        "landscaping": 114000,
        "furnitureAndMillwork": 342000,
        "miscChangeOrders": 31000,
        "miscCosts": 21000,
        "permitExpediting": 31000,
        "permitFees": 76000,
        "playground": 136000,
        "pspManagement": 23000,
        "siteChangeOrders": 41000,
        "siteCosts": 620000,
        "equipment": 395000,
        "totalProjectCosts": 4590000
      }
    },
    {
      "locationNumber": "00002",
      "milesFromDeal": 0.6,
      "openDate": "2023-09-01",
      "actualCosts": {
        "archEngineer": 158000,
        "buildingChangeOrders": 70000,
        "buildingCost": 2710000,
        "civilEngineer": 120000,
        "dcCostsFlagPoleSiteSignageDMB": 91000,
        "developmentProjectManagement": 174000,
        "driveThruCanopies": 180000,
        "geotechSiteSoils": 43000,
        "landscaping": 118000,
        "furnitureAndMillwork": 348000,
        "miscChangeOrders": 33000,
        "miscCosts": 23000,
        "permitExpediting": 33000,
        "permitFees": 80000,
        "playground": 140000,
        "pspManagement": 25000,
        "siteChangeOrders": 43000,
        "siteCosts": 636000,
        "equipment": 401000,
        "totalProjectCosts": 4770000
      }
    },
    {
      "locationNumber": "00003",
      "milesFromDeal": 0.6,
      "openDate": "2023-09-01",
      "actualCosts": {
        "archEngineer": 156000,
        "buildingChangeOrders": 68000,
        "buildingCost": 2680000,
        "civilEngineer": 118000,
        "dcCostsFlagPoleSiteSignageDMB": 89000,
        "developmentProjectManagement": 172000,
        "driveThruCanopies": 178000,
        "geotechSiteSoils": 42000,
        "landscaping": 116000,
        "furnitureAndMillwork": 345000,
        "miscChangeOrders": 32000,
        "miscCosts": 22000,
        "permitExpediting": 32000,
        "permitFees": 78000,
        "playground": 138000,
        "pspManagement": 24000,
        "siteChangeOrders": 42000,
        "siteCosts": 628000,
        "equipment": 398000,
        "totalProjectCosts": 4680000
      }
    }
  ]
};

// Mock DCWB data
const mockDCWBData = {
  lastUpdated: "2024-01-15",
  updatedBy: "Robert Davis",
  version: "1.2",
  status: "In Progress",
  categories: [
    {
      name: "Major Costs",
      total: 4351000,
      items: [
        { name: "Building Cost", amount: 2950000 },
        { name: "Site Costs", amount: 685000 },
        { name: "Equipment", amount: 425000 },
        { name: "Furniture & Millwork", amount: 391000 }
      ]
    },
    {
      name: "Engineering",
      total: 342009,
      items: [
        { name: "Arch. Engineer", amount: 168000 },
        { name: "Civil Engineer", amount: 129009 },
        { name: "Geotech/Soils", amount: 45000 }
      ]
    },
    {
      name: "Change Orders",
      total: 165000,
      items: [
        { name: "Building COs", amount: 82000 },
        { name: "Site COs", amount: 48000 },
        { name: "Misc. COs", amount: 35000 }
      ]
    },
    {
      name: "Other Costs",
      total: 964000,
      items: [
        { name: "Development PM", amount: 189000 },
        { name: "PSP Management", amount: 28000 },
        { name: "Permit Fees", amount: 92000 },
        { name: "Permit Expediting", amount: 38000 },
        { name: "DT Canopies", amount: 192000 },
        { name: "Landscaping", amount: 132000 },
        { name: "Playground", amount: 152000 },
        { name: "DC Costs/Flagpole/Signage", amount: 98000 },
        { name: "Misc. Costs", amount: 43000 }
      ]
    }
  ],
  totalProjectCost: 5122009
};

// Replace the mockProcesses data
const mockProcesses = [
  {
    created: '06/11/2025',
    id: 'DAR7HX4FD',  // Deal Approval Request
    request: 'Deal Approval: REC Review - Alpharetta FSU',
    requester: 'Michael Thompson',
    status: 'Awaiting Review'
  },
  {
    created: '06/10/2025',
    id: 'DAMT7C9UX',  // Deal Approval Management
    request: 'Deal Approval: RAM Review - Alpharetta FSU',
    requester: 'Sarah Johnson',
    status: 'Approved'
  },
  {
    created: '06/10/2025',
    id: 'IRR2MBYZM',  // IRR Review
    request: 'IRR Regional Override - Alpharetta FSU',
    requester: 'David Wilson',
    status: 'Approved'
  },
  {
    created: '06/09/2025',
    id: 'DAREYBU95',  // Deal Approval Request
    request: 'Deal Approval: RED Review - Alpharetta FSU',
    requester: 'Jennifer Martinez',
    status: 'Approved'
  },
  {
    created: '06/08/2025',
    id: 'SAP95QCDS',  // Site Approval Package
    request: 'Site Approval Package - Alpharetta FSU',
    requester: 'Robert Anderson',
    status: 'Approved'
  },
  {
    created: '06/07/2025',
    id: 'LOI5AXQ1H',  // Letter of Intent
    request: 'LOI Approval - Alpharetta FSU',
    requester: 'Emily Parker',
    status: 'Approved'
  }
];

// Update the cost comparison data structure
const costComparisonData = [
  {
    category: 'Building',
    avg: 2680000,
    dcw: 2950000,
    pcr: 2850000,
  },
  {
    category: 'Site',
    avg: 628000,
    dcw: 685000,
    pcr: 665000,
  },
  {
    category: 'Misc',
    avg: 1372021,
    dcw: 1487009,
    pcr: 1450000,
  }
];

// Update the getStatusChipColor function
const getStatusChipColor = (status) => {
  const statusColors = {
    'Awaiting Review': 'info',
    'Approved': 'success',
    'Rejected': 'error',
    'In Progress': 'warning',
    'On Hold': 'default'
  };
  return statusColors[status] || 'default';
};

// Tab Panel component
const TabPanel = ({ children, value, index }) => (
  <div role="tabpanel" hidden={value !== index}>
    {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
  </div>
);

// Add this mock project data near the top with other mock data
const mockProject = {
  id: 'L99-2024-156',
  name: 'Alpharetta FSU',
  status: 'Under Contract',
  dealType: 'AS+D',
  address: '12345 North Point Pkwy, Alpharetta, GA 30009',
  size: '4,800 sq ft',
  targetIRR: '15.2%',
  startDate: '2024-01-15',
  projectedOpen: '2025-08-01',
  hasDCWB: true,
  hasPCR: false,
  // Additional details
  latitude: 34.052235,
  longitude: -84.243683,
  primaryProjectType: 'Freestanding Restaurant',
  locationType: 'Outparcel',
  prototype: 'Series 8.0',
  prototypeEdition: 'Standard Edition',
  dma: 'Atlanta-Sandy Springs-Roswell, GA',
  developerWorkLevel: 'Full Development',
  openDate: '2025-08-01',
  // Timeline info
  timeline: {
    milestones: [
      { date: '2024-01-15', event: 'Project Start' },
      { date: '2024-03-01', event: 'Site Selection' },
      { date: '2024-06-15', event: 'Due Diligence Complete' },
      { date: '2024-09-01', event: 'Construction Start' },
      { date: '2025-08-01', event: 'Projected Opening' }
    ]
  }
};

// Add CostLineItem component at the top of the file
const CostLineItem = ({ label, value, compareToValue }) => {
  const percentDiff = compareToValue ? ((value - compareToValue) / compareToValue * 100).toFixed(2) : null;
  const isPositive = percentDiff > 0;

  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 1 }}>
      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
        {label}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Typography variant="body2" sx={{ fontSize: '0.875rem', fontWeight: 500 }}>
          {new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          }).format(value)}
        </Typography>
        {percentDiff !== null && (
          <Typography 
            variant="caption" 
            sx={{ 
              color: isPositive ? 'error.main' : 'success.main',
              minWidth: '60px',
              textAlign: 'right',
              fontSize: '0.75rem'
            }}
          >
            {isPositive ? '+' : ''}{percentDiff}%
          </Typography>
        )}
      </Box>
    </Box>
  );
};

// Utility functions for file handling
const getFileType = (fileName) => {
  const extension = fileName.split('.').pop().toLowerCase();
  const typeMapping = {
    'pdf': 'pdf',
    'doc': 'doc',
    'docx': 'doc',
    'xls': 'xls',
    'xlsx': 'xls',
    'ppt': 'ppt',
    'pptx': 'ppt',
    'jpg': 'img',
    'jpeg': 'img',
    'png': 'img',
    'gif': 'img',
    'txt': 'txt',
    'csv': 'csv'
  };
  return typeMapping[extension] || 'file';
};

const getFileTypeColor = (fileType) => {
  const colorMapping = {
    'pdf': '#DC3545',
    'doc': '#0B5394',
    'xls': '#0F9D58',
    'ppt': '#FF6D01',
    'img': '#9C27B0',
    'txt': '#5F6368',
    'csv': '#0F9D58',
    'file': '#5F6368'
  };
  return colorMapping[fileType] || '#5F6368';
};

const getFileTypeIcon = (fileType) => {
  const iconMapping = {
    'pdf': 'PDF',
    'doc': 'DOC',
    'xls': 'XLS',
    'ppt': 'PPT',
    'img': 'IMG',
    'txt': 'TXT',
    'csv': 'CSV',
    'file': 'FILE'
  };
  return iconMapping[fileType] || 'FILE';
};

// Add after other mock data
const projectTypes = [
  "Freestanding Restaurant",
  "In-Line Restaurant",
  "Mall Restaurant",
  "Drive-Thru Only"
];

const locationTypes = [
  "Outparcel",
  "End Cap",
  "Mall Food Court",
  "Standalone",
  "Strip Center"
];

const prototypes = [
  "Series 8.0",
  "Series 7.0",
  "Series 6.0",
  "Custom"
];

const prototypeEditions = [
  "Standard Edition",
  "Premium Edition",
  "Custom Edition"
];

const dmaList = [
  "Atlanta-Sandy Springs-Roswell, GA",
  "New York-Newark-Jersey City, NY-NJ-PA",
  "Los Angeles-Long Beach-Anaheim, CA",
  "Chicago-Naperville-Elgin, IL-IN-WI",
  "Dallas-Fort Worth-Arlington, TX"
];

const developerWorkLevels = [
  "Full Development",
  "Partial Development",
  "Site Work Only",
  "Building Only"
];

const modalStyles = {
  disabledField: {
    '& .MuiOutlinedInput-root': {
      borderRadius: '8px',
      backgroundColor: 'rgba(0, 0, 0, 0.04)',
      '& fieldset': {
        borderColor: 'transparent',
      },
      '&.Mui-disabled': {
        backgroundColor: 'rgba(0, 0, 0, 0.04)',
        '& fieldset': {
          borderColor: 'transparent',
        },
      },
    },
    '& .MuiInputBase-input.Mui-disabled': {
      color: 'rgba(0, 0, 0, 0.6)',
      WebkitTextFillColor: 'rgba(0, 0, 0, 0.6)',
      '-webkit-text-fill-color': 'rgba(0, 0, 0, 0.6)',
    },
  },
  label: {
    color: 'text.secondary',
    mb: 1,
    fontSize: '0.875rem',
  },
};

// Add this component before the main ProjectDetails component
const RefreshComparablesModal = ({ 
  open, 
  onClose, 
  project,
  onRefresh 
}) => {
  const [formData, setFormData] = useState({
    rangeMiles: 50,
    primaryProjectType: project?.primaryProjectType || '',
    locationType: project?.locationType || '',
    prototype: project?.prototype || '',
    prototypeEdition: project?.prototypeEdition || '',
    dma: project?.dma || '',
    developerWorkLevel: project?.developerWorkLevel || '',
    openDateRange: 12, // Default to 12 months
  });

  const handleChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.value
    });
  };

  const handleSubmit = () => {
    onRefresh({
      projectName: project?.name,
      siteId: project?.id,
      latitude: project?.latitude,
      longitude: project?.longitude,
      ...formData
    });
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="md"
      fullWidth
    >
      <DialogTitle>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <RefreshIcon color="primary" />
          <Typography variant="h6">Refresh Comparable Projects</Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        {/* Parameter Impact Warning */}
        <Paper 
          sx={{ 
            p: 3, 
            mb: 3, 
            bgcolor: '#FFF3CD', 
            border: '1px solid #FFEAA7',
            borderLeft: '4px solid #FFB549'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
            <WarningIcon sx={{ color: '#E67E22', mt: 0.25 }} />
            <Box>
              <Typography variant="subtitle2" sx={{ color: '#D68910', fontWeight: 600, mb: 1 }}>
                Parameter Changes Impact
              </Typography>
              <Typography variant="body2" sx={{ color: '#8D6E63', lineHeight: 1.5 }}>
                Changing search parameters will update the recommended costs based on new comparable data. 
                This may affect cost estimates and budget calculations.
              </Typography>
            </Box>
          </Box>
        </Paper>
        <Grid container spacing={3} sx={{ mt: 1 }}>
          {/* Read-only Project Info */}
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Project Information
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Project Name"
                  value={project?.name || ''}
                  disabled
                  size="small"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Site ID"
                  value={project?.id || ''}
                  disabled
                  size="small"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Latitude"
                  value={project?.latitude || ''}
                  disabled
                  size="small"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Longitude"
                  value={project?.longitude || ''}
                  disabled
                  size="small"
                />
              </Grid>
            </Grid>
          </Grid>

          <Grid item xs={12}>
            <Divider />
          </Grid>

          {/* Configurable Search Parameters */}
          <Grid item xs={12}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Search Parameters
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Range (Miles)"
                  type="number"
                  value={formData.rangeMiles}
                  onChange={handleChange('rangeMiles')}
                  size="small"
                  InputProps={{
                    inputProps: { min: 0 }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Open Date Range (Months)"
                  type="number"
                  value={formData.openDateRange}
                  onChange={handleChange('openDateRange')}
                  size="small"
                  InputProps={{
                    inputProps: { min: 1 }
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Primary Project Type</InputLabel>
                  <Select
                    value={formData.primaryProjectType}
                    onChange={handleChange('primaryProjectType')}
                    label="Primary Project Type"
                  >
                    {projectTypes.map((type) => (
                      <MenuItem key={type} value={type}>{type}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Location Type</InputLabel>
                  <Select
                    value={formData.locationType}
                    onChange={handleChange('locationType')}
                    label="Location Type"
                  >
                    {locationTypes.map((type) => (
                      <MenuItem key={type} value={type}>{type}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Prototype</InputLabel>
                  <Select
                    value={formData.prototype}
                    onChange={handleChange('prototype')}
                    label="Prototype"
                  >
                    {prototypes.map((type) => (
                      <MenuItem key={type} value={type}>{type}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Prototype Edition</InputLabel>
                  <Select
                    value={formData.prototypeEdition}
                    onChange={handleChange('prototypeEdition')}
                    label="Prototype Edition"
                  >
                    {prototypeEditions.map((type) => (
                      <MenuItem key={type} value={type}>{type}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>DMA</InputLabel>
                  <Select
                    value={formData.dma}
                    onChange={handleChange('dma')}
                    label="DMA"
                  >
                    {dmaList.map((type) => (
                      <MenuItem key={type} value={type}>{type}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth size="small">
                  <InputLabel>Developer Work Level</InputLabel>
                  <Select
                    value={formData.developerWorkLevel}
                    onChange={handleChange('developerWorkLevel')}
                    label="Developer Work Level"
                  >
                    {developerWorkLevels.map((type) => (
                      <MenuItem key={type} value={type}>{type}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions sx={{ p: 3 }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button 
          variant="contained" 
          onClick={handleSubmit}
          startIcon={<RefreshIcon />}
        >
          Get Comparables
        </Button>
      </DialogActions>
    </Dialog>
  );
};

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [activityDrawerOpen, setActivityDrawerOpen] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [activities, setActivities] = useState(mockActivityData);
  const [isEditingDCWB, setIsEditingDCWB] = useState(false);
  const [editedDCWB, setEditedDCWB] = useState(null);
  const [dcwbMenuAnchor, setDcwbMenuAnchor] = useState(null);
  const [importDialogOpen, setImportDialogOpen] = useState(false);
  const [refreshDialogOpen, setRefreshDialogOpen] = useState(false);
  const [newCaseAnchorEl, setNewCaseAnchorEl] = useState(null);
  const [comparisonDialogOpen, setComparisonDialogOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedMenuItem, setSelectedMenuItem] = useState('/projects');
  const [userMenuAnchor, setUserMenuAnchor] = useState(null);
  const [aiMessages, setAiMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: 'Hello! I can help you analyze this project\'s costs and comparables. What would you like to know?',
      timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    }
  ]);
  const [newAiMessage, setNewAiMessage] = useState('');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const messagesEndRef = useRef(null);
  // Add state for inflation rates near the top of ProjectDetails
  const [inflationRateComps, setInflationRateComps] = useState(4.59);
  const [inflationRateDCWB, setInflationRateDCWB] = useState(4.59);
  // Add state for Create Budget modal
  const [createBudgetOpen, setCreateBudgetOpen] = useState(false);
  const [selectedCostCategory, setSelectedCostCategory] = useState(null);
  const [versionMenuAnchor, setVersionMenuAnchor] = useState(null);
  const [hasDCWB, setHasDCWB] = useState(false);
  const [createDCWBModalOpen, setCreateDCWBModalOpen] = useState(false);
  const [isEditingProject, setIsEditingProject] = useState(false);
  const [editedProject, setEditedProject] = useState(null);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadedDocuments, setUploadedDocuments] = useState([]);
  const [showCommentsOnly, setShowCommentsOnly] = useState(false);

  // User info (same as Dashboard/ProjectList)
  const userInfo = {
    name: 'Ethan Kimbrough',
    email: 'ethan.kimbrough@chick-fil-a.com',
    initials: 'EK'
  };

  // Menu items (same as Dashboard/ProjectList)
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

  // Render AppBar (same as Dashboard/ProjectList)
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

  // Render Drawer (same as Dashboard/ProjectList)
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

  // Case types definition
  const caseTypes = [
    {
      id: 'rec-review',
      title: 'Deal Approval: REC Review',
      icon: CalculateIcon,
      prefix: 'DAR'
    },
    {
      id: 'ram-review',
      title: 'Deal Approval: RAM Review',
      icon: CalculateIcon,
      prefix: 'DAM'
    },
    {
      id: 'irr-override',
      title: 'IRR Regional Override',
      icon: MoneyIcon,
      prefix: 'IRR'
    },
    {
      id: 'red-review',
      title: 'Deal Approval: RED Review',
      icon: CalculateIcon,
      prefix: 'DAR'
    },
    {
      id: 'site-approval',
      title: 'Site Approval Package',
      icon: LocationIcon,
      prefix: 'SAP'
    },
    {
      id: 'loi-approval',
      title: 'LOI Approval',
      icon: DescriptionIcon,
      prefix: 'LOI'
    }
  ];

  // Handlers for new case menu
  const handleNewCaseClick = (event) => {
    setNewCaseAnchorEl(event.currentTarget);
  };

  const handleNewCaseClose = () => {
    setNewCaseAnchorEl(null);
  };

  const handleCaseTypeSelect = (caseType) => {
    // Here you would handle creating a new case
    console.log('Creating new case:', caseType);
    handleNewCaseClose();
  };

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
          setProject(mockProject);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError('Failed to fetch project details');
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const toggleActivityDrawer = () => {
    setActivityDrawerOpen(!activityDrawerOpen);
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newActivity = {
      id: activities.length + 1,
      type: 'comment',
      user: 'Current User', // This would come from auth context in real app
      action: 'Added comment',
      date: new Date().toISOString(),
      icon: CommentIcon,
      comment: newComment.trim(),
    };

    setActivities([newActivity, ...activities]);
    setNewComment('');
  };

  const formatActivityDate = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: '2-digit',
      day: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date);
  };

  const renderActivityList = () => (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <HistoryIcon color="primary" />
          <Typography variant="h6">Activity History</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.75rem' }}>
              Comments Only
            </Typography>
            <Box
              onClick={() => setShowCommentsOnly(!showCommentsOnly)}
              sx={{
                width: 40,
                height: 20,
                bgcolor: showCommentsOnly ? 'primary.main' : 'grey.300',
                borderRadius: 10,
                position: 'relative',
                cursor: 'pointer',
                transition: 'all 0.3s',
                '&:hover': {
                  bgcolor: showCommentsOnly ? 'primary.dark' : 'grey.400'
                }
              }}
            >
              <Box
                sx={{
                  width: 16,
                  height: 16,
                  bgcolor: 'white',
                  borderRadius: '50%',
                  position: 'absolute',
                  top: 2,
                  left: showCommentsOnly ? 22 : 2,
                  transition: 'all 0.3s',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                }}
              />
            </Box>
          </Box>
        </Box>
        <form onSubmit={handleAddComment}>
          <TextField
            fullWidth
            size="small"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton 
                    edge="end" 
                    type="submit"
                    disabled={!newComment.trim()}
                    sx={{ color: newComment.trim() ? 'primary.main' : 'text.disabled' }}
                  >
                    <SendIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />
        </form>
        <Divider />
      </Box>
      
      <List sx={{ flexGrow: 1, overflow: 'auto', px: 2 }}>
        {activities
          .filter(activity => !showCommentsOnly || activity.type === 'comment')
          .map((activity) => (
          <React.Fragment key={activity.id}>
            <ListItem sx={{ py: 2, px: 0 }}>
              <ListItemIcon>
                <Avatar sx={{ 
                  bgcolor: activity.type === 'comment' ? 'info.main' : 'primary.main',
                  width: 32, 
                  height: 32 
                }}>
                  <activity.icon sx={{ fontSize: 20 }} />
                </Avatar>
              </ListItemIcon>
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="body1">
                      {activity.action}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      by {activity.user}
                    </Typography>
                    {activity.comment && (
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          mt: 1,
                          p: 1.5,
                          bgcolor: 'grey.50',
                          borderRadius: 1,
                          borderLeft: '4px solid',
                          borderColor: 'info.main'
                        }}
                      >
                        {activity.comment}
                      </Typography>
                    )}
                  </Box>
                }
                secondary={formatActivityDate(activity.date)}
              />
            </ListItem>
            <Divider />
          </React.Fragment>
        ))}
      </List>
    </Box>
  );

  const handleStartEdit = () => {
    setEditedDCWB(JSON.parse(JSON.stringify(mockDCWBData)));
    setIsEditingDCWB(true);
  };

  const handleSaveEdit = () => {
    // In a real app, this would make an API call
    // mockDCWBData = editedDCWB;
    setIsEditingDCWB(false);
    setEditedDCWB(null);
  };

  const handleUpdateValue = (categoryIndex, itemIndex, newValue) => {
    const updated = { ...editedDCWB };
    updated.categories[categoryIndex].items[itemIndex].amount = newValue;
    
    // Recalculate category total
    updated.categories[categoryIndex].total = updated.categories[categoryIndex].items.reduce(
      (sum, item) => sum + item.amount, 
      0
    );

    // Recalculate total project cost
    updated.totalProjectCost = updated.categories.reduce(
      (sum, category) => sum + category.total,
      0
    );

    setEditedDCWB(updated);
  };

  const handleImportValue = (categoryIndex, itemIndex) => {
    if (!mockComparableData.averages) return;

    // Map DCWB fields to comparable data fields
    const fieldMapping = {
      'Building Cost': 'buildingCost',
      'Site Costs': 'siteCosts',
      'Equipment': 'equipment',
      'Furniture & Millwork': 'furnitureAndMillwork',
      'Arch. Engineer': 'archEngineer',
      'Civil Engineer': 'civilEngineer',
      'Geotech/Soils': 'geotechSiteSoils',
      'Building COs': 'buildingChangeOrders',
      'Site COs': 'siteChangeOrders',
      'Misc. COs': 'miscChangeOrders',
      'Development PM': 'developmentProjectManagement',
      'PSP Management': 'pspManagement',
      'Permit Fees': 'permitFees',
      'Permit Expediting': 'permitExpediting',
      'DT Canopies': 'driveThruCanopies',
      'Landscaping': 'landscaping',
      'Playground': 'playground',
      'DC Costs/Flagpole/Signage': 'dcCostsFlagPoleSiteSignageDMB',
      'Misc. Costs': 'miscCosts'
    };

    const itemName = editedDCWB.categories[categoryIndex].items[itemIndex].name;
    const comparableField = fieldMapping[itemName];
    
    if (comparableField && mockComparableData.averages[comparableField]) {
      handleUpdateValue(categoryIndex, itemIndex, mockComparableData.averages[comparableField]);
    }
  };

  const renderComparisonChart = () => {
    const maxValue = Math.max(...costComparisonData.flatMap(item => [item.avg, item.dcw, item.pcr]));
    const barHeight = 28; // Slightly increased height
    const gap = 40; // Increased gap
    const barGap = 2; // Slightly increased gap between bars

    return (
      <Box sx={{ width: '100%', position: 'relative' }}>
        {/* Y-axis labels */}
        <Box sx={{ 
          position: 'absolute', 
          left: 0, 
          top: 0, 
          bottom: 0, 
          width: 90, 
          pr: 2,
          borderRight: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          flexDirection: 'column',
          pt: 1
        }}>
          {costComparisonData.map((item) => (
            <Box 
              key={item.category}
              sx={{ 
                height: (barHeight * 3 + gap),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                pt: 1
              }}
            >
              <Typography 
                variant="body2" 
                sx={{ 
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  lineHeight: 1.2,
                  textAlign: 'right'
                }}
              >
                {item.category}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Chart area */}
        <Box sx={{ pl: 12, pr: 8 }}>
          {/* X-axis grid lines */}
          <Box sx={{ position: 'relative', height: costComparisonData.length * (barHeight * 3 + gap) }}>
            {[0, 0.25, 0.5, 0.75, 1].map((tick) => (
              <Box
                key={tick}
                sx={{
                  position: 'absolute',
                  left: `${tick * 100}%`,
                  top: 0,
                  bottom: 0,
                  borderLeft: '1px dashed rgba(255,255,255,0.1)',
                  zIndex: 0
                }}
              >
                <Typography 
                  variant="caption" 
                  sx={{ 
                    color: 'rgba(255,255,255,0.7)',
                    position: 'absolute',
                    bottom: -25,
                    transform: 'translateX(-50%)',
                    whiteSpace: 'nowrap',
                    fontSize: '0.75rem'
                  }}
                >
                  ${(maxValue * tick).toLocaleString()}
                </Typography>
              </Box>
            ))}

            {/* Bars */}
            {costComparisonData.map((item, index) => (
              <Box
                key={item.category}
                sx={{
                  position: 'absolute',
                  top: index * (barHeight * 3 + gap),
                  left: 0,
                  right: 0,
                  height: barHeight * 3,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: barGap,
                  pt: 1
                }}
              >
                {[
                  { value: item.avg, color: '#E31837' }, // CFA Red
                  { value: item.dcw, color: '#00A5DB' }, // CFA Blue
                  { value: item.pcr, color: '#FFC72C' }  // CFA Yellow
                ].map((bar, i) => (
                  <Box key={i} sx={{ height: barHeight, display: 'flex', alignItems: 'center' }}>
                    <Box
                      sx={{
                        height: '100%',
                        width: `${(bar.value / maxValue) * 100}%`,
                        bgcolor: bar.color,
                        borderRadius: '4px',
                        position: 'relative',
                        transition: 'width 0.3s ease',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                      }}
                    >
                      <Typography 
                        variant="caption" 
                        sx={{ 
                          position: 'absolute',
                          right: -65,
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: 'rgba(255,255,255,0.9)',
                          fontSize: '0.8rem',
                          fontWeight: 500,
                          width: 60,
                          textAlign: 'right'
                        }}
                      >
                        ${bar.value.toLocaleString()}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            ))}
          </Box>

          {/* Legend */}
          <Box 
            sx={{ 
              display: 'flex', 
              justifyContent: 'center', 
              gap: 4, 
              mt: 4,
              pb: 1,
              borderTop: '1px solid rgba(255,255,255,0.1)',
              pt: 3
            }}
          >
            {[
              { color: '#E31837', label: 'Recommended Costs' },
              { color: '#00A5DB', label: 'DCW Costs' },
              { color: '#FFC72C', label: 'PCR Costs' }
            ].map((item, index) => (
              <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box 
                  sx={{ 
                    width: 16, 
                    height: 16, 
                    bgcolor: item.color, 
                    borderRadius: '4px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
                  }} 
                />
                <Typography 
                  sx={{ 
                    color: 'white', 
                    fontSize: '0.875rem',
                    fontWeight: 500
                  }}
                >
                  {item.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    );
  };

  const renderEstimates = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h5">Cost Estimates</Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              startIcon={<CompareIcon />}
              onClick={() => setComparisonDialogOpen(true)}
            >
              Cost Estimate Analysis
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={() => setCreateBudgetOpen(true)}
              sx={{ fontWeight: 600 }}
            >
              Create Budget
            </Button>
          </Box>
        </Box>
      </Grid>

      {/* DCWB Card */}
      <Grid item xs={12} md={6}>
        {hasDCWB ? (
          <Card sx={{ 
            height: '100%',
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '4px',
              backgroundColor: 'primary.main',
            },
          }}>
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalculateIcon color="primary" />
                  <Typography variant="h6">Deal Cost Workbook</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Tooltip title="Download DCWB">
                    <IconButton>
                      <DownloadIcon />
                    </IconButton>
                  </Tooltip>
                  {isEditingDCWB ? (
                    <Tooltip title="Save Changes">
                      <IconButton onClick={handleSaveEdit} color="primary">
                        <SaveIcon />
                      </IconButton>
                    </Tooltip>
                  ) : (
                    <Tooltip title="Edit DCWB">
                      <IconButton onClick={handleStartEdit}>
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                  )}
                </Box>
              </Box>

              {/* Parameters Section */}
              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Parameters:
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  <Chip 
                    label="FSU Type" 
                    size="small" 
                    variant="outlined"
                    sx={{ 
                      borderColor: 'primary.main',
                      color: 'primary.main'
                    }}
                  />
                  <Chip 
                    label="Square Footage 4000-4500" 
                    size="small" 
                    variant="outlined"
                    sx={{ 
                      borderColor: 'primary.main',
                      color: 'primary.main'
                    }}
                  />
                  <Chip 
                    label="Market: Georgia" 
                    size="small" 
                    variant="outlined"
                    sx={{ 
                      borderColor: 'primary.main',
                      color: 'primary.main'
                    }}
                  />
                  <Chip 
                    label="Year: 2024" 
                    size="small" 
                    variant="outlined"
                    sx={{ 
                      borderColor: 'primary.main',
                      color: 'primary.main'
                    }}
                  />
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Last Updated
                  </Typography>
                  <Typography variant="body1">
                    {new Date(mockDCWBData.lastUpdated).toLocaleDateString()}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    By
                  </Typography>
                  <Typography variant="body1">
                    {mockDCWBData.updatedBy}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Version
                  </Typography>
                  <Typography variant="body1">
                    {mockDCWBData.version}
                  </Typography>
                </Box>
                {isEditingDCWB ? (
                  <Select
                    size="small"
                    value={editedDCWB.status}
                    onChange={(e) => setEditedDCWB({ ...editedDCWB, status: e.target.value })}
                    sx={{
                      minWidth: 110,
                      fontSize: '0.95rem',
                      '& .MuiSelect-select': { py: 0.5, fontSize: '0.95rem' }
                    }}
                  >
                    <MenuItem value="Draft" sx={{ fontSize: '0.95rem' }}>Draft</MenuItem>
                    <MenuItem value="In Progress" sx={{ fontSize: '0.95rem' }}>In Progress</MenuItem>
                    <MenuItem value="Under Review" sx={{ fontSize: '0.95rem' }}>Under Review</MenuItem>
                    <MenuItem value="Approved" sx={{ fontSize: '0.95rem' }}>Approved</MenuItem>
                  </Select>
                ) : (
                  <Chip 
                    label={mockDCWBData.status} 
                    size="small"
                    color={mockDCWBData.status === "In Progress" ? "warning" : "success"}
                  />
                )}
              </Box>

              <Divider />

              <Box sx={{ mt: 3 }}>
                {(isEditingDCWB ? editedDCWB : mockDCWBData).categories.map((category, categoryIndex) => (
                  <React.Fragment key={category.name}>
                    <Box sx={{ mb: 3 }}>
                      <Typography 
                        variant="subtitle2" 
                        color="primary" 
                        sx={{ 
                          mb: 2,
                          fontSize: '0.875rem',
                          fontWeight: 600,
                          textTransform: 'uppercase'
                        }}
                      >
                        {category.name}
                      </Typography>
                      
                      <TableContainer component={Paper} sx={{ boxShadow: 'none', border: '1px solid', borderColor: 'divider' }}>
                        <Table size="small">
                          <TableHead>
                            <TableRow sx={{ bgcolor: 'grey.50' }}>
                              <TableCell sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Cost Category</TableCell>
                              <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Recommended</TableCell>
                              <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>DCWB Amount</TableCell>
                              <TableCell align="right" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Variance</TableCell>
                              {isEditingDCWB && (
                                <TableCell align="center" sx={{ fontWeight: 600, fontSize: '0.875rem' }}>Actions</TableCell>
                              )}
                            </TableRow>
                          </TableHead>
                          <TableBody>
                      {category.items.map((item, itemIndex) => {
                        // Map DCWB fields to comparable data fields
                        const fieldMapping = {
                          'Building Cost': 'buildingCost',
                          'Site Costs': 'siteCosts',
                          'Equipment': 'equipment',
                          'Furniture & Millwork': 'furnitureAndMillwork',
                          'Arch. Engineer': 'archEngineer',
                          'Civil Engineer': 'civilEngineer',
                          'Geotech/Soils': 'geotechSiteSoils',
                          'Building COs': 'buildingChangeOrders',
                          'Site COs': 'siteChangeOrders',
                          'Misc. COs': 'miscChangeOrders',
                          'Development PM': 'developmentProjectManagement',
                          'PSP Management': 'pspManagement',
                          'Permit Fees': 'permitFees',
                          'Permit Expediting': 'permitExpediting',
                          'DT Canopies': 'driveThruCanopies',
                          'Landscaping': 'landscaping',
                          'Playground': 'playground',
                          'DC Costs/Flagpole/Signage': 'dcCostsFlagPoleSiteSignageDMB',
                          'Misc. Costs': 'miscCosts'
                        };

                        const avgField = fieldMapping[item.name];
                        const avgValue = avgField ? mockComparableData.averages[avgField] : null;
                              const percentDiff = avgValue ? ((item.amount - avgValue) / avgValue * 100).toFixed(2) : null;
                              const isPositive = percentDiff > 0;
                              const diffAmount = avgValue ? item.amount - avgValue : null;

                              return (
                                <TableRow key={item.name} sx={{ '&:hover': { bgcolor: 'grey.50' } }}>
                                  <TableCell sx={{ fontSize: '0.875rem' }}>{item.name}</TableCell>
                                  <TableCell align="right" sx={{ fontSize: '0.875rem', color: 'primary.main', fontWeight: 600 }}>
                                    {avgValue ? new Intl.NumberFormat('en-US', {
                                      style: 'currency',
                                      currency: 'USD',
                                      minimumFractionDigits: 0,
                                      maximumFractionDigits: 0,
                                    }).format(avgValue) : 'N/A'}
                                  </TableCell>
                                  <TableCell align="right" sx={{ fontSize: '0.875rem', color: 'secondary.main', fontWeight: 600 }}>
                                    {isEditingDCWB ? (
                                      <TextField
                                        size="small"
                                        value={item.amount}
                                        onChange={(e) => {
                                          const newValue = parseInt(e.target.value.replace(/[^0-9]/g, ''), 10) || 0;
                                          handleUpdateValue(categoryIndex, itemIndex, newValue);
                                        }}
                                        InputProps={{
                                          startAdornment: <InputAdornment position="start">$</InputAdornment>,
                                          sx: { width: '140px' }
                                        }}
                                      />
                                    ) : (
                                      new Intl.NumberFormat('en-US', {
                                        style: 'currency',
                                        currency: 'USD',
                                        minimumFractionDigits: 0,
                                        maximumFractionDigits: 0,
                                      }).format(item.amount)
                                    )}
                                  </TableCell>
                                  <TableCell align="right" sx={{ fontSize: '0.875rem' }}>
                                    {percentDiff !== null && (
                                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                        <Typography 
                                          variant="body2" 
                            sx={{ 
                                            color: isPositive ? 'error.main' : 'success.main',
                                            fontWeight: 600,
                                            fontSize: '0.875rem'
                                          }}
                                        >
                                          {isPositive ? '+' : ''}{percentDiff}%
                            </Typography>
                                        <Typography 
                                          variant="caption" 
                                          sx={{ 
                                            color: 'text.secondary',
                                            fontSize: '0.75rem'
                                          }}
                                        >
                                          {isPositive ? '+' : ''}{new Intl.NumberFormat('en-US', {
                                            style: 'currency',
                                            currency: 'USD',
                                            minimumFractionDigits: 0,
                                            maximumFractionDigits: 0,
                                          }).format(diffAmount)}
                                        </Typography>
                                      </Box>
                                    )}
                                  </TableCell>
                              {isEditingDCWB && (
                                    <TableCell align="center">
                                      <Tooltip title="Import from Recommended">
                                  <IconButton 
                                    size="small"
                                    onClick={() => handleImportValue(categoryIndex, itemIndex)}
                                  >
                                    <CompareArrowsIcon fontSize="small" />
                                  </IconButton>
                                </Tooltip>
                                    </TableCell>
                                  )}
                                </TableRow>
                        );
                      })}
                      
                            {/* Category Total Row */}
                            <TableRow sx={{ bgcolor: 'grey.50', '&:hover': { bgcolor: 'grey.100' } }}>
                              <TableCell sx={{ fontSize: '0.875rem', fontWeight: 700 }}>
                                {category.name} Total
                              </TableCell>
                              <TableCell align="right" sx={{ fontSize: '0.875rem', color: 'primary.main', fontWeight: 700 }}>
                                {(() => {
                                  const totalRecommended = category.items.reduce((sum, item) => {
                                    const fieldMapping = {
                                      'Building Cost': 'buildingCost',
                                      'Site Costs': 'siteCosts',
                                      'Equipment': 'equipment',
                                      'Furniture & Millwork': 'furnitureAndMillwork',
                                      'Arch. Engineer': 'archEngineer',
                                      'Civil Engineer': 'civilEngineer',
                                      'Geotech/Soils': 'geotechSiteSoils',
                                      'Building COs': 'buildingChangeOrders',
                                      'Site COs': 'siteChangeOrders',
                                      'Misc. COs': 'miscChangeOrders',
                                      'Development PM': 'developmentProjectManagement',
                                      'PSP Management': 'pspManagement',
                                      'Permit Fees': 'permitFees',
                                      'Permit Expediting': 'permitExpediting',
                                      'DT Canopies': 'driveThruCanopies',
                                      'Landscaping': 'landscaping',
                                      'Playground': 'playground',
                                      'DC Costs/Flagpole/Signage': 'dcCostsFlagPoleSiteSignageDMB',
                                      'Misc. Costs': 'miscCosts'
                                    };
                                    const avgField = fieldMapping[item.name];
                                    const avgValue = avgField ? mockComparableData.averages[avgField] : 0;
                                    return sum + avgValue;
                                  }, 0);
                                  return new Intl.NumberFormat('en-US', {
                                    style: 'currency',
                                    currency: 'USD',
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 0,
                                  }).format(totalRecommended);
                                })()}
                              </TableCell>
                              <TableCell align="right" sx={{ fontSize: '0.875rem', color: 'secondary.main', fontWeight: 700 }}>
                                {new Intl.NumberFormat('en-US', {
                                  style: 'currency',
                                  currency: 'USD',
                                  minimumFractionDigits: 0,
                                  maximumFractionDigits: 0,
                                }).format(category.total)}
                              </TableCell>
                              <TableCell align="right" sx={{ fontSize: '0.875rem' }}>
                                {(() => {
                                  const totalRecommended = category.items.reduce((sum, item) => {
                                    const fieldMapping = {
                                      'Building Cost': 'buildingCost',
                                      'Site Costs': 'siteCosts',
                                      'Equipment': 'equipment',
                                      'Furniture & Millwork': 'furnitureAndMillwork',
                                      'Arch. Engineer': 'archEngineer',
                                      'Civil Engineer': 'civilEngineer',
                                      'Geotech/Soils': 'geotechSiteSoils',
                                      'Building COs': 'buildingChangeOrders',
                                      'Site COs': 'siteChangeOrders',
                                      'Misc. COs': 'miscChangeOrders',
                                      'Development PM': 'developmentProjectManagement',
                                      'PSP Management': 'pspManagement',
                                      'Permit Fees': 'permitFees',
                                      'Permit Expediting': 'permitExpediting',
                                      'DT Canopies': 'driveThruCanopies',
                                      'Landscaping': 'landscaping',
                                      'Playground': 'playground',
                                      'DC Costs/Flagpole/Signage': 'dcCostsFlagPoleSiteSignageDMB',
                                      'Misc. Costs': 'miscCosts'
                                    };
                                    const avgField = fieldMapping[item.name];
                                    const avgValue = avgField ? mockComparableData.averages[avgField] : 0;
                                    return sum + avgValue;
                                  }, 0);
                                  const percentDiff = ((category.total - totalRecommended) / totalRecommended * 100).toFixed(2);
                                  const isPositive = percentDiff > 0;
                                  const diffAmount = category.total - totalRecommended;
                                  
                                  return (
                                    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                                      <Typography 
                                        variant="body2" 
                        sx={{ 
                                          color: isPositive ? 'error.main' : 'success.main',
                                          fontWeight: 700,
                                          fontSize: '0.875rem'
                                        }}
                                      >
                                        {isPositive ? '+' : ''}{percentDiff}%
                        </Typography>
                                      <Typography 
                                        variant="caption" 
                                        sx={{ 
                                          color: 'text.secondary',
                                          fontSize: '0.75rem'
                                        }}
                                      >
                                        {isPositive ? '+' : ''}{new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: 'USD',
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0,
                                        }).format(diffAmount)}
                        </Typography>
                      </Box>
                                  );
                                })()}
                              </TableCell>
                              {isEditingDCWB && <TableCell />}
                            </TableRow>
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </Box>
                    {categoryIndex < mockDCWBData.categories.length - 1 && <Divider sx={{ mb: 3 }} />}
                  </React.Fragment>
                ))}

                <Divider sx={{ my: 3 }} />

                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                    Total Project Cost
                  </Typography>
                  <Typography variant="h6" color="primary" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: 'USD',
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    }).format(isEditingDCWB ? editedDCWB.totalProjectCost : mockDCWBData.totalProjectCost)}
                  </Typography>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', mt: 2, gap: 2 }}>
                  <Typography variant="body2" color="text.secondary">
                    Inflation Rate:
                  </Typography>
                  <TextField
                    size="small"
                    value={inflationRateDCWB}
                    onChange={e => {
                      let val = parseFloat(e.target.value.replace(/[^\d.]/g, ''));
                      if (isNaN(val)) val = 0;
                      setInflationRateDCWB(val);
                    }}
                    InputProps={{
                      endAdornment: <InputAdornment position="end">%</InputAdornment>,
                      sx: { width: 80 }
                    }}
                    sx={{ width: 100 }}
                  />
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                  <Typography variant="subtitle2" fontWeight="bold" color="primary">
                    Total (with Inflation)
                  </Typography>
                  <Typography variant="subtitle2" fontWeight="bold" color="primary">
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: 'USD',
                      minimumFractionDigits: 0,
                      maximumFractionDigits: 0,
                    }).format((isEditingDCWB ? editedDCWB.totalProjectCost : mockDCWBData.totalProjectCost) * (1 + inflationRateDCWB / 100))}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        ) : (
          <Card sx={{ 
            height: '100%', 
            display: 'flex', 
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            p: 3,
            bgcolor: 'grey.50'
          }}>
            <CalculateIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No DCWB Available
            </Typography>
            <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 3 }}>
              Add a Deal Cost Workbook to track project costs
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setCreateDCWBModalOpen(true)}
            >
              Add DCWB
            </Button>
          </Card>
        )}
      </Grid>

      {/* PCR Card */}
      <Grid item xs={12} md={6}>
        {(
          <Card sx={{ 
            height: '100%', 
            display: 'flex', 
            flexDirection: 'column',
            alignItems: 'center',
            p: 3,
            bgcolor: 'grey.50'
          }}>
            <RequestQuoteIcon sx={{ 
              fontSize: 48, 
              color: 'grey.500',
              mb: 2 
            }} />
            <Typography variant="h6" color="text.secondary" gutterBottom>
              No PCR Available
            </Typography>
            <Typography 
              variant="body2" 
              color="text.secondary" 
              align="center" 
              sx={{ mb: 3 }}
            >
              Add a Preliminary Cost Report to assess more precise costs against the originally approved workbook
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => {/* Handle PCR creation */}}
              sx={{
                bgcolor: '#DD0031',
                '&:hover': {
                  bgcolor: '#AA0024'
                }
              }}
            >
              Add PCR
            </Button>
          </Card>
        )}
      </Grid>

      {/* Create DCWB Confirmation Modal */}
      <Dialog
        open={createDCWBModalOpen}
        onClose={() => setCreateDCWBModalOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CalculateIcon color="primary" />
            <Typography variant="h6">Create Deal Cost Workbook</Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Paper 
            sx={{ 
              p: 3, 
              mb: 3, 
              bgcolor: '#F8F9FA', 
              border: '1px solid #ECEDEE',
              borderLeft: '4px solid #3EB1C8'
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
              <AnalyticsIcon sx={{ color: '#3EB1C8', mt: 0.25 }} />
              <Box>
                <Typography variant="subtitle2" sx={{ color: '#3EB1C8', fontWeight: 600, mb: 1 }}>
                  Latest Comparable Data Available
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.primary', mb: 2 }}>
                  Your DCWB will be created based on the most recent comparable data:
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Version:</Typography>
                    <Typography variant="body2" fontWeight="medium">Current (v1.2.1)</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Last Updated:</Typography>
                    <Typography variant="body2" fontWeight="medium">January 15, 2023 at 10:30 AM</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                    <Typography variant="body2" color="text.secondary">Updated By:</Typography>
                    <Typography variant="body2" fontWeight="medium">Mary Johnson</Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Paper>
          
          <Typography variant="body1" sx={{ mb: 3 }}>
            Do you want to create a Deal Cost Workbook based on this comparable data version?
          </Typography>
          
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
            This will create a new DCWB with cost estimates derived from the comparable data above. 
            You'll be able to edit and customize the values after creation.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 2 }}>
          <Button onClick={() => setCreateDCWBModalOpen(false)} color="inherit">
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={() => {
              setHasDCWB(true);
              setCreateDCWBModalOpen(false);
            }}
            startIcon={<CalculateIcon />}
            sx={{
              bgcolor: '#3EB1C8',
              '&:hover': {
                bgcolor: '#2D8494'
              }
            }}
          >
            Create DCWB
          </Button>
        </DialogActions>
      </Dialog>

      {/* Comparison Dialog */}
      <Dialog
        open={comparisonDialogOpen}
        onClose={() => setComparisonDialogOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            bgcolor: '#1A1A1A',
            backgroundImage: 'none',
            maxHeight: '80vh'
          }
        }}
      >
        <DialogTitle 
          sx={{ 
            color: 'white', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            p: 3,
            pb: 2
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <CompareIcon sx={{ color: 'white' }} />
            <Typography variant="h6">Cost Estimate Analysis</Typography>
          </Box>
          <IconButton 
            onClick={() => setComparisonDialogOpen(false)}
            sx={{ 
              color: 'white',
              '&:hover': {
                bgcolor: 'rgba(255,255,255,0.1)'
              }
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ p: 4 }}>
          {renderComparisonChart()}
        </DialogContent>
      </Dialog>
    </Grid>
  );

  const isCompsExpired = (lastUpdated) => {
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    return new Date(lastUpdated) < oneYearAgo;
  };

  const formatLastUpdated = (dateString) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  const renderDocuments = () => (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h6">Project Documents</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setUploadDialogOpen(true)}
        >
          Upload Document
        </Button>
      </Box>
      
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Document Name</TableCell>
              <TableCell>Type</TableCell>
              <TableCell>Uploaded By</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {/* SharePoint Due Diligence Folder */}
            <TableRow sx={{ '&:hover': { bgcolor: 'grey.50' } }}>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: '#0078D4',
                      borderRadius: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Typography sx={{ color: 'white', fontWeight: 'bold', fontSize: '0.75rem' }}>
                      SP
                    </Typography>
                  </Box>
                  <Box>
                    <Button
                      variant="text"
                      startIcon={<FolderIcon />}
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        window.open('https://chickfila.sharepoint.com/sites/BuildCost/Shared%20Documents/Projects/Alpharetta-FSU/Due-Diligence', '_blank');
                      }}
                      sx={{
                        color: '#0078D4',
                        fontWeight: 500,
                        textTransform: 'none',
                        p: 0,
                        '&:hover': {
                          bgcolor: 'transparent',
                          textDecoration: 'underline'
                        }
                      }}
                    >
                      Due Diligence Folder
                    </Button>
                    <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', mt: 0.5 }}>
                      SharePoint Document Library
                    </Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell>
                <Chip 
                  label="SharePoint" 
                  size="small" 
                  sx={{ 
                    bgcolor: '#0078D4', 
                    color: 'white',
                    fontWeight: 500
                  }} 
                />
              </TableCell>
              <TableCell>System</TableCell>
              <TableCell>Always Available</TableCell>
              <TableCell>
                <IconButton 
                  size="small"
                  onClick={() => window.open('https://chickfila.sharepoint.com/sites/BuildCost/Shared%20Documents/Projects/Alpharetta-FSU/Due-Diligence', '_blank')}
                  sx={{ color: '#0078D4' }}
                >
                  <OpenInNewIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
            
            {/* Preconstruction Link */}
            <TableRow sx={{ '&:hover': { bgcolor: 'grey.50' } }}>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: '#249E6B',
                      borderRadius: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Typography sx={{ color: 'white', fontWeight: 'bold', fontSize: '0.75rem' }}>
                      PC
                    </Typography>
                  </Box>
                  <Box>
                    <Button
                      variant="text"
                      startIcon={<OpenInNewIcon />}
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        window.open('https://preconstruction.chickfila.com/projects/alpharetta-fsu', '_blank');
                      }}
                      sx={{
                        color: '#249E6B',
                        fontWeight: 500,
                        textTransform: 'none',
                        p: 0,
                        '&:hover': {
                          bgcolor: 'transparent',
                          textDecoration: 'underline'
                        }
                      }}
                    >
                      Preconstruction
                    </Button>
                    <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', mt: 0.5 }}>
                      Preconstruction Portal Access
                    </Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell>
                <Chip 
                  label="External Link" 
                  size="small" 
                  sx={{ 
                    bgcolor: '#249E6B', 
                    color: 'white',
                    fontWeight: 500
                  }} 
                />
              </TableCell>
              <TableCell>System</TableCell>
              <TableCell>Always Available</TableCell>
              <TableCell>
                <IconButton 
                  size="small"
                  onClick={() => window.open('https://preconstruction.chickfila.com/projects/alpharetta-fsu', '_blank')}
                  sx={{ color: '#249E6B' }}
                >
                  <OpenInNewIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
            
            {/* Development Link */}
            <TableRow sx={{ '&:hover': { bgcolor: 'grey.50' } }}>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: '#E35205',
                      borderRadius: 1,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Typography sx={{ color: 'white', fontWeight: 'bold', fontSize: '0.75rem' }}>
                      D
                    </Typography>
                  </Box>
                  <Box>
                    <Button
                      variant="text"
                      startIcon={<OpenInNewIcon />}
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        window.open('https://development.chickfila.com/projects/alpharetta-fsu', '_blank');
                      }}
                      sx={{
                        color: '#E35205',
                        fontWeight: 500,
                        textTransform: 'none',
                        p: 0,
                        '&:hover': {
                          bgcolor: 'transparent',
                          textDecoration: 'underline'
                        }
                      }}
                    >
                      Development
                    </Button>
                    <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', mt: 0.5 }}>
                      Development Portal Access
                    </Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell>
                <Chip 
                  label="External Link" 
                  size="small" 
                  sx={{ 
                    bgcolor: '#E35205', 
                    color: 'white',
                    fontWeight: 500
                  }} 
                />
              </TableCell>
              <TableCell>System</TableCell>
              <TableCell>Always Available</TableCell>
              <TableCell>
                <IconButton 
                  size="small"
                  onClick={() => window.open('https://development.chickfila.com/projects/alpharetta-fsu', '_blank')}
                  sx={{ color: '#E35205' }}
                >
                  <OpenInNewIcon fontSize="small" />
                </IconButton>
              </TableCell>
            </TableRow>
            
            {/* Uploaded Documents */}
            {uploadedDocuments.map((doc, index) => (
              <TableRow key={index} sx={{ '&:hover': { bgcolor: 'grey.50' } }}>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        bgcolor: getFileTypeColor(doc.type),
                        borderRadius: 1,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <Typography sx={{ color: 'white', fontWeight: 'bold', fontSize: '0.75rem' }}>
                        {getFileTypeIcon(doc.type)}
                      </Typography>
                    </Box>
                    <Typography variant="body2" fontWeight="medium">
                      {doc.name}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip 
                    label={doc.type.toUpperCase()} 
                    size="small" 
                    sx={{ 
                      bgcolor: getFileTypeColor(doc.type), 
                      color: 'white',
                      fontWeight: 500
                    }} 
                  />
                </TableCell>
                <TableCell>{userInfo.name}</TableCell>
                <TableCell>{new Date().toLocaleDateString()}</TableCell>
                <TableCell>
                  <IconButton 
                    size="small"
                    onClick={() => {
                      // Download logic here
                      console.log('Downloading:', doc.name);
                    }}
                    sx={{ color: 'primary.main' }}
                  >
                    <DownloadIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
            
            {/* Empty State for additional documents */}
            {uploadedDocuments.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} align="center">
                <Box sx={{ py: 3 }}>
                  <DescriptionIcon sx={{ fontSize: 48, color: 'text.secondary', mb: 2 }} />
                  <Typography color="text.secondary">
                      No additional documents uploaded yet
                  </Typography>
                </Box>
              </TableCell>
            </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      
      {/* File Upload Dialog */}
      <Dialog
        open={uploadDialogOpen}
        onClose={() => {
          setUploadDialogOpen(false);
          setSelectedFile(null);
        }}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AddIcon color="primary" />
            <Typography variant="h6">Upload Document</Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <input
              type="file"
              onChange={(e) => setSelectedFile(e.target.files[0])}
              style={{ display: 'none' }}
              id="file-upload-input"
            />
            <label htmlFor="file-upload-input">
              <Button
                variant="outlined"
                component="span"
                startIcon={<AddIcon />}
                fullWidth
                sx={{
                  p: 3,
                  borderStyle: 'dashed',
                  borderWidth: 2,
                  '&:hover': {
                    borderStyle: 'dashed'
                  }
                }}
              >
                {selectedFile ? selectedFile.name : 'Choose File to Upload'}
              </Button>
            </label>
            
            {selectedFile && (
              <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                <Typography variant="subtitle2" gutterBottom>File Details:</Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Name:</strong> {selectedFile.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Type:</strong> {getFileType(selectedFile.name).toUpperCase()}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Size:</strong> {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </Typography>
              </Box>
            )}
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3, gap: 2 }}>
          <Button 
            onClick={() => {
              setUploadDialogOpen(false);
              setSelectedFile(null);
            }} 
            color="inherit"
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            disabled={!selectedFile}
            onClick={() => {
              // Add document to the list
              const newDoc = {
                name: selectedFile.name,
                type: getFileType(selectedFile.name),
                size: selectedFile.size,
                uploadedAt: new Date()
              };
              setUploadedDocuments([...uploadedDocuments, newDoc]);
              setUploadDialogOpen(false);
              setSelectedFile(null);
            }}
            sx={{
              bgcolor: '#DD0031',
              '&:hover': {
                bgcolor: '#AA0024'
              }
            }}
          >
            Upload
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );

  const renderTimeline = () => (
    <Box>
      <Typography variant="h6" gutterBottom>Project Timeline</Typography>
      <Box sx={{ py: 2 }}>
        {project?.timeline.milestones.map((milestone, index) => (
          <Box
            key={index}
            sx={{
              display: 'flex',
              mb: 3,
              position: 'relative',
              '&:before': {
                content: '""',
                position: 'absolute',
                left: '7px',
                top: '24px',
                bottom: '-24px',
                width: '2px',
                bgcolor: index === project.timeline.milestones.length - 1 ? 'transparent' : 'divider',
              }
            }}
          >
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: '50%',
                bgcolor: 'primary.main',
                mr: 2,
              }}
            />
            <Box>
              <Typography variant="subtitle2" color="text.secondary">
                {milestone.date}
              </Typography>
              <Typography variant="body1">
                {milestone.event}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [aiMessages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newAiMessage.trim()) return;

    const userMessage = {
      id: aiMessages.length + 1,
      type: 'user',
      content: newAiMessage.trim(),
      timestamp: new Date().toISOString(),
    };

    setAiMessages(prev => [...prev, userMessage]);
    setNewAiMessage('');
    setIsAiTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: aiMessages.length + 2,
        type: 'ai',
        content: 'This is a simulated AI response. In the real implementation, this would be connected to your AI backend.',
        timestamp: new Date().toISOString(),
      };
      setAiMessages(prev => [...prev, aiResponse]);
      setIsAiTyping(false);
    }, 1500);
  };

  const renderAIChat = () => (
    <Box sx={{ height: 'calc(100vh - 300px)', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <PsychologyIcon color="primary" />
          <Typography variant="h6">AI Project Insights</Typography>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Ask questions about project costs, comparables, or get recommendations
        </Typography>
      </Box>

      <Box sx={{ 
        flexGrow: 1, 
        overflow: 'auto', 
        p: 2,
        display: 'flex',
        flexDirection: 'column',
        gap: 2,
      }}>
        {aiMessages.map((message) => (
          <Box
            key={message.id}
            sx={{
              display: 'flex',
              flexDirection: message.type === 'user' ? 'row-reverse' : 'row',
              gap: 1,
              maxWidth: '80%',
              alignSelf: message.type === 'user' ? 'flex-end' : 'flex-start',
            }}
          >
            {message.type === 'ai' && (
              <Avatar sx={{ bgcolor: 'primary.main' }}>
                <PsychologyIcon />
              </Avatar>
            )}
            <Paper
              sx={{
                p: 2,
                bgcolor: message.type === 'user' ? 'primary.main' : 'grey.100',
                color: message.type === 'user' ? 'white' : 'text.primary',
                borderRadius: 2,
              }}
            >
              <Typography variant="body1">{message.content}</Typography>
              <Typography 
                variant="caption" 
                sx={{ 
                  display: 'block', 
                  mt: 1,
                  color: message.type === 'user' ? 'rgba(255,255,255,0.7)' : 'text.secondary'
                }}
              >
                {new Date(message.timestamp).toLocaleTimeString()}
              </Typography>
            </Paper>
            {message.type === 'user' && (
              <Avatar sx={{ bgcolor: 'grey.300' }}>
                {userInfo.initials}
              </Avatar>
            )}
          </Box>
        ))}
        {isAiTyping && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar sx={{ bgcolor: 'primary.main' }}>
              <PsychologyIcon />
            </Avatar>
            <Paper sx={{ p: 2, bgcolor: 'grey.100', borderRadius: 2 }}>
              <Typography>Typing...</Typography>
            </Paper>
          </Box>
        )}
        <div ref={messagesEndRef} />
      </Box>

      <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
        <form onSubmit={handleSendMessage}>
          <TextField
            fullWidth
            placeholder="Ask about project costs, comparables, or get recommendations..."
            value={newAiMessage}
            onChange={(e) => setNewAiMessage(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton 
                    type="submit"
                    disabled={!newAiMessage.trim() || isAiTyping}
                    color="primary"
                  >
                    <SendIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        </form>
      </Box>
    </Box>
  );

  const handleRefreshComparables = (data) => {
    console.log('Refreshing comparables with:', data);
    // Here you would make the API call to refresh comparables
    // For now, we'll just log the data
  };

  // Mock PCR data for modal (replace with real data as needed)
  const mockPCRData = {
    version: '1.0',
    lastUpdated: '2024-01-18',
    updatedBy: 'Sarah Wilson',
    total: 4950000,
    summary: [
      { label: 'Building Cost', value: 2850000 },
      { label: 'Site Costs', value: 665000 },
      { label: 'Equipment', value: 420000 },
      { label: 'Furniture & Millwork', value: 370000 },
      { label: 'Other', value: 1045000 }
    ]
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Typography color="error">{error}</Typography>
        <Button 
          variant="contained" 
          onClick={() => navigate('/projects')}
          startIcon={<ArrowBackIcon />}
          sx={{ mt: 2 }}
        >
          Back to Projects
        </Button>
      </Box>
    );
  }

  const renderStatusIcon = (type, hasItem, title) => (
    <Tooltip title={title}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        {type === 'dcwb' ? (
          <CalculateIcon sx={{ color: hasItem ? 'success.main' : 'error.main' }} />
        ) : (
          <RequestQuoteIcon sx={{ color: hasItem ? 'success.main' : 'error.main' }} />
        )}
        {hasItem ? (
          <CheckIcon sx={{ color: 'success.main', fontSize: 14 }} />
        ) : (
          <CloseIcon sx={{ color: 'error.main', fontSize: 14 }} />
        )}
      </Box>
    </Tooltip>
  );

  const renderOverview = () => (
    <Grid container spacing={3}>
      {/* Main Info Card */}
      <Grid item xs={12} md={8}>
        <Card>
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Typography variant="h6">Project Information</Typography>
                  <Chip 
                    label={isEditingProject ? editedProject?.status : project?.status} 
                    color={project?.status === 'Close Commence' ? 'success' : 'primary'} 
                  />
                  <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
                    {isEditingProject ? (
                      <>
                        <Button
                          variant="outlined"
                          onClick={() => {
                            setIsEditingProject(false);
                            setEditedProject(null);
                          }}
                        >
                          Cancel
                        </Button>
                        <Button
                          variant="contained"
                          onClick={() => {
                            // Save logic here - in real app would call API
                            console.log('Saving project changes:', editedProject);
                            setIsEditingProject(false);
                            // In real app: setProject(editedProject);
                            setEditedProject(null);
                          }}
                          sx={{
                            bgcolor: '#DD0031',
                            '&:hover': {
                              bgcolor: '#AA0024'
                            }
                          }}
                        >
                          Save Changes
                        </Button>
                      </>
                    ) : (
                      <Button
                        variant="outlined"
                        startIcon={<EditIcon />}
                        onClick={() => {
                          setEditedProject({...mockProject});
                          setIsEditingProject(true);
                        }}
                      >
                        Edit
                      </Button>
                    )}
                  </Box>
                </Box>
                <Divider />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Project Number
                </Typography>
                <Typography variant="body1">{project?.id}</Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle2" color="text.secondary">
                  Deal Type
                </Typography>
                {isEditingProject ? (
                  <TextField
                    fullWidth
                    size="small"
                    value={editedProject?.dealType || ''}
                    onChange={(e) => setEditedProject({...editedProject, dealType: e.target.value})}
                  />
                ) : (
                <Typography variant="body1">{project?.dealType}</Typography>
                )}
              </Grid>

              <Grid item xs={12}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <LocationIcon color="action" />
                  {isEditingProject ? (
                    <TextField
                      fullWidth
                      size="small"
                      value={editedProject?.address || ''}
                      onChange={(e) => setEditedProject({...editedProject, address: e.target.value})}
                    />
                  ) : (
                  <Typography variant="body1">
                    {project?.address}
                  </Typography>
                  )}
                </Box>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <BusinessIcon color="action" />
                  {isEditingProject ? (
                    <TextField
                      fullWidth
                      size="small"
                      value={editedProject?.size || ''}
                      onChange={(e) => setEditedProject({...editedProject, size: e.target.value})}
                    />
                  ) : (
                  <Typography variant="body1">
                    {project?.size}
                  </Typography>
                  )}
                </Box>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <MoneyIcon color="action" />
                  {isEditingProject ? (
                    <TextField
                      fullWidth
                      size="small"
                      label="Target IRR"
                      value={editedProject?.targetIRR || ''}
                      onChange={(e) => setEditedProject({...editedProject, targetIRR: e.target.value})}
                    />
                  ) : (
                  <Typography variant="body1">
                    Target IRR: {project?.targetIRR}
                  </Typography>
                  )}
                </Box>
              </Grid>

              <Grid item xs={12}>
                <Divider sx={{ my: 2 }} />
                <Typography variant="h6" sx={{ mb: 2 }}>Additional Details</Typography>
                
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Coordinates
                    </Typography>
                    {isEditingProject ? (
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <TextField
                          size="small"
                          label="Latitude"
                          value={editedProject?.latitude || ''}
                          onChange={(e) => setEditedProject({...editedProject, latitude: e.target.value})}
                          sx={{ flex: 1 }}
                        />
                        <TextField
                          size="small"
                          label="Longitude" 
                          value={editedProject?.longitude || ''}
                          onChange={(e) => setEditedProject({...editedProject, longitude: e.target.value})}
                          sx={{ flex: 1 }}
                        />
                      </Box>
                    ) : (
                    <Typography variant="body1">
                      {project?.latitude}, {project?.longitude}
                    </Typography>
                    )}
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Primary Project Type
                    </Typography>
                    {isEditingProject ? (
                      <FormControl fullWidth size="small">
                        <Select
                          value={editedProject?.primaryProjectType || ''}
                          onChange={(e) => setEditedProject({...editedProject, primaryProjectType: e.target.value})}
                        >
                          <MenuItem value="New Restaurant">New Restaurant</MenuItem>
                          <MenuItem value="Freestanding Restaurant">Freestanding Restaurant</MenuItem>
                          <MenuItem value="Renovation">Renovation</MenuItem>
                        </Select>
                      </FormControl>
                    ) : (
                    <Typography variant="body1">
                      {project?.primaryProjectType}
                    </Typography>
                    )}
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Location Type
                    </Typography>
                    {isEditingProject ? (
                      <FormControl fullWidth size="small">
                        <Select
                          value={editedProject?.locationType || ''}
                          onChange={(e) => setEditedProject({...editedProject, locationType: e.target.value})}
                        >
                          <MenuItem value="Outparcel">Outparcel</MenuItem>
                          <MenuItem value="Inline">Inline</MenuItem>
                          <MenuItem value="End Cap">End Cap</MenuItem>
                          <MenuItem value="Pad Site">Pad Site</MenuItem>
                        </Select>
                      </FormControl>
                    ) : (
                    <Typography variant="body1">
                      {project?.locationType}
                    </Typography>
                    )}
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Prototype
                    </Typography>
                    {isEditingProject ? (
                      <FormControl fullWidth size="small">
                        <Select
                          value={editedProject?.prototype || ''}
                          onChange={(e) => setEditedProject({...editedProject, prototype: e.target.value})}
                        >
                          <MenuItem value="Series 8.0">Series 8.0</MenuItem>
                          <MenuItem value="Series 7.0">Series 7.0</MenuItem>
                          <MenuItem value="P14">P14</MenuItem>
                          <MenuItem value="Custom">Custom</MenuItem>
                        </Select>
                      </FormControl>
                    ) : (
                    <Typography variant="body1">
                      {project?.prototype}
                    </Typography>
                    )}
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Prototype Edition
                    </Typography>
                    {isEditingProject ? (
                      <FormControl fullWidth size="small">
                        <Select
                          value={editedProject?.prototypeEdition || ''}
                          onChange={(e) => setEditedProject({...editedProject, prototypeEdition: e.target.value})}
                        >
                          <MenuItem value="Standard Edition">Standard Edition</MenuItem>
                          <MenuItem value="LSR BASE">LSR BASE</MenuItem>
                          <MenuItem value="Premium">Premium</MenuItem>
                        </Select>
                      </FormControl>
                    ) : (
                    <Typography variant="body1">
                      {project?.prototypeEdition}
                    </Typography>
                    )}
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      DMA
                    </Typography>
                    {isEditingProject ? (
                      <FormControl fullWidth size="small">
                        <Select
                          value={editedProject?.dma || ''}
                          onChange={(e) => setEditedProject({...editedProject, dma: e.target.value})}
                        >
                          <MenuItem value="Atlanta-Sandy Springs-Roswell, GA">Atlanta-Sandy Springs-Roswell, GA</MenuItem>
                          <MenuItem value="Tampa-St.Petersburg (Sarasota), FL">Tampa-St.Petersburg (Sarasota), FL</MenuItem>
                          <MenuItem value="Miami-Fort Lauderdale, FL">Miami-Fort Lauderdale, FL</MenuItem>
                          <MenuItem value="Orlando-Daytona Beach, FL">Orlando-Daytona Beach, FL</MenuItem>
                        </Select>
                      </FormControl>
                    ) : (
                    <Typography variant="body1">
                      {project?.dma}
                    </Typography>
                    )}
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Developer Work Level
                    </Typography>
                    {isEditingProject ? (
                      <FormControl fullWidth size="small">
                        <Select
                          value={editedProject?.developerWorkLevel || ''}
                          onChange={(e) => setEditedProject({...editedProject, developerWorkLevel: e.target.value})}
                        >
                          <MenuItem value="Full Development">Full Development</MenuItem>
                          <MenuItem value="Rough Graded with Utilities">Rough Graded with Utilities</MenuItem>
                          <MenuItem value="Pad Ready">Pad Ready</MenuItem>
                          <MenuItem value="Shell Complete">Shell Complete</MenuItem>
                        </Select>
                      </FormControl>
                    ) : (
                    <Typography variant="body1">
                      {project?.developerWorkLevel}
                    </Typography>
                    )}
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle2" color="text.secondary">
                      Open Date
                    </Typography>
                    {isEditingProject ? (
                      <TextField
                        fullWidth
                        size="small"
                        type="date"
                        value={editedProject?.openDate || ''}
                        onChange={(e) => setEditedProject({...editedProject, openDate: e.target.value})}
                        InputLabelProps={{
                          shrink: true,
                        }}
                      />
                    ) : (
                    <Typography variant="body1">
                      {project?.openDate}
                    </Typography>
                    )}
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* Timeline Card */}
      <Grid item xs={12} md={4}>
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Timeline
            </Typography>
            <Divider sx={{ mb: 2 }} />
            
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box>
                <Typography variant="subtitle2" color="text.secondary">
                  Start Date
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarIcon color="action" fontSize="small" />
                  <Typography>{project?.startDate}</Typography>
                </Box>
              </Box>

              <Box>
                <Typography variant="subtitle2" color="text.secondary">
                  Projected Opening
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TimelineIcon color="action" fontSize="small" />
                  <Typography>{project?.projectedOpen}</Typography>
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>

        {/* Status Card */}
        <Card sx={{ mt: 2 }}>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Workbooks & Reports
            </Typography>
            <Divider sx={{ mb: 2 }} />
            
            <Box sx={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center' }}>
              {renderStatusIcon('dcwb', project?.hasDCWB, 'Deal Cost Workbook')}
              {renderStatusIcon('pcr', project?.hasPCR, 'Project Cost Report')}
            </Box>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const renderProcesses = () => (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
        <Button
          variant="contained"
          onClick={handleNewCaseClick}
          startIcon={<AddIcon />}
          sx={{
            backgroundColor: '#DD0031',
            '&:hover': {
              backgroundColor: '#AA0024',
            },
            borderRadius: '20px',
            px: 3,
          }}
        >
          Open New Case
        </Button>
      </Box>

      <Menu
        anchorEl={newCaseAnchorEl}
        open={Boolean(newCaseAnchorEl)}
        onClose={handleNewCaseClose}
        PaperProps={{
          sx: {
            mt: 1,
            width: '300px',
            '& .MuiList-root': {
              py: 1,
            },
          },
        }}
      >
        {caseTypes.map((caseType) => (
          <MenuItem
            key={caseType.id}
            onClick={() => handleCaseTypeSelect(caseType)}
            sx={{
              py: 2,
              px: 3,
              '&:hover': {
                backgroundColor: 'rgba(0, 0, 0, 0.04)',
              },
            }}
          >
            <ListItemIcon>
              <caseType.icon sx={{ color: 'text.secondary' }} />
            </ListItemIcon>
            <ListItemText primary={caseType.title} />
          </MenuItem>
        ))}
      </Menu>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Created</TableCell>
              <TableCell>ID</TableCell>
              <TableCell>Request</TableCell>
              <TableCell>Requester</TableCell>
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mockProcesses.map((process, index) => (
              <TableRow key={`${process.id}-${index}`}>
                <TableCell>{process.created}</TableCell>
                <TableCell>
                  <Link
                    href="#"
                    sx={{
                      color: 'primary.main',
                      textDecoration: 'none',
                      '&:hover': { textDecoration: 'underline' }
                    }}
                  >
                    {process.id}
                  </Link>
                </TableCell>
                <TableCell sx={{ color: 'primary.main' }}>
                  {process.request}
                </TableCell>
                <TableCell>{process.requester}</TableCell>
                <TableCell>
                  <Chip
                    label={process.status}
                    color={getStatusChipColor(process.status)}
                    size="small"
                    sx={{ 
                      backgroundColor: 'rgba(0, 150, 200, 0.1)',
                      color: 'rgb(0, 150, 200)',
                      borderColor: 'rgb(0, 150, 200)',
                      '&.MuiChip-root': {
                        borderRadius: '4px',
                      }
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );

  // Add mock actual costs data near other mock data
  const mockActualCostsData = {
    lastUpdated: "2024-01-20",
    updatedBy: "Emily Chen",
    version: "1.0",
    categories: [
      {
        name: "Major Costs",
        total: 4400000,
        items: [
          { name: "Building Cost", amount: 2980000 },
          { name: "Site Costs", amount: 690000 },
          { name: "Equipment", amount: 430000 },
          { name: "Furniture & Millwork", amount: 395000 }
        ]
      },
      {
        name: "Engineering",
        total: 350000,
        items: [
          { name: "Arch. Engineer", amount: 170000 },
          { name: "Civil Engineer", amount: 130000 },
          { name: "Geotech/Soils", amount: 50000 }
        ]
      },
      {
        name: "Change Orders",
        total: 170000,
        items: [
          { name: "Building COs", amount: 85000 },
          { name: "Site COs", amount: 50000 },
          { name: "Misc. COs", amount: 35000 }
        ]
      },
      {
        name: "Other Costs",
        total: 970000,
        items: [
          { name: "Development PM", amount: 190000 },
          { name: "PSP Management", amount: 29000 },
          { name: "Permit Fees", amount: 93000 },
          { name: "Permit Expediting", amount: 39000 },
          { name: "DT Canopies", amount: 193000 },
          { name: "Landscaping", amount: 133000 },
          { name: "Playground", amount: 153000 },
          { name: "DC Costs/Flagpole/Signage", amount: 99000 },
          { name: "Misc. Costs", amount: 44000 }
        ]
      }
    ],
    totalProjectCost: 5290000
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {renderDrawer()}
      <Box sx={{ flexGrow: 1 }}>
        {renderAppBar()}
        <Box sx={{ p: 3 }}>
          {/* Header */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <IconButton onClick={() => navigate('/projects')} sx={{ mr: 2 }}>
                <ArrowBackIcon />
              </IconButton>
              <Typography variant="h4" component="h1">
                {project?.name}
              </Typography>
            </Box>
            <Tooltip title="View Activity">
              <IconButton onClick={toggleActivityDrawer} color="primary">
                <HistoryIcon />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Activity Drawer */}
          <Drawer
            anchor="right"
            open={activityDrawerOpen}
            onClose={toggleActivityDrawer}
            PaperProps={{
              sx: {
                width: 350,
                bgcolor: 'background.default',
              },
            }}
          >
            {renderActivityList()}
          </Drawer>

          {/* Tabs */}
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={tabValue} onChange={handleTabChange}>
              <Tab label="Overview" />
              <Tab label="Comparable Efforts" />
              <Tab label="Estimates" />
              <Tab label="Actual Costs" />
              <Tab label="Documents" />
              <Tab 
                icon={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    Processes
                    <Tooltip title="Powered by CFA Tempo">
                      <AutoAwesomeIcon sx={{ fontSize: 16, color: 'primary.main' }} />
                    </Tooltip>
                  </Box>
                } 
                iconPosition="end"
              />
              <Tab label="Timeline" />
              <Tab 
                icon={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    AI Insights
                    <PsychologyIcon sx={{ fontSize: 16, color: 'primary.main' }} />
                  </Box>
                }
                iconPosition="end"
              />
            </Tabs>
          </Box>

          {/* Tab Panels */}
          <TabPanel value={tabValue} index={0}>
            {renderOverview()}
          </TabPanel>
          <TabPanel value={tabValue} index={1}>
            <Box>
              <Box 
                sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  mb: 3,
                  p: 2,
                  bgcolor: isCompsExpired(mockComparableData.lastUpdated) ? 'warning.lighter' : 'background.paper',
                  borderRadius: 1,
                  border: 1,
                  borderColor: isCompsExpired(mockComparableData.lastUpdated) ? 'warning.main' : 'divider',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  {isCompsExpired(mockComparableData.lastUpdated) && (
                    <WarningIcon color="warning" />
                  )}
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Comparable Data Last Updated
                    </Typography>
                    <Typography variant="body1">
                      {formatLastUpdated(mockComparableData.lastUpdated)} by {mockComparableData.updatedBy}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="outlined"
                  startIcon={<RefreshIcon />}
                  onClick={() => setRefreshDialogOpen(true)}
                  color={isCompsExpired(mockComparableData.lastUpdated) ? "warning" : "primary"}
                >
                  Refresh Comparables
                </Button>
                  <Button
                    variant="outlined"
                    startIcon={<HistoryIcon />}
                    onClick={(e) => setVersionMenuAnchor(e.currentTarget)}
                    color="error"
                    sx={{
                      borderColor: '#DD0031',
                      color: '#DD0031',
                      '&:hover': {
                        borderColor: '#AA0024',
                        bgcolor: 'rgba(221, 0, 49, 0.04)'
                      }
                    }}
                  >
                    Version
                </Button>
              </Box>
              </Box>
              {/* Interactive Comparable Layout with Sidebar */}
              <Grid container spacing={4} sx={{ mt: 2 }}>
                {/* Recommended Costs Sidebar */}
                <Grid item xs={12} lg={4}>
                  <Card 
                    sx={{ 
                      height: 'fit-content',
                      background: 'linear-gradient(to bottom right, #DD0031 -50%, #ffffff 15%)',
                      position: 'relative',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '4px',
                        backgroundColor: '#DD0031',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                        <AnalyticsIcon sx={{ color: '#DD0031' }} />
                        <Typography variant="h6" sx={{ color: '#DD0031', fontWeight: 600 }}>
                          Recommended Costs
                        </Typography>
                      </Box>
                      
                      <Box sx={{ mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                          <LocationIcon fontSize="small" color="action" />
                          <Typography variant="body2" color="#DD0031">
                            All Locations
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <CalendarIcon fontSize="small" color="action" />
                          <Typography variant="body2" color="#DD0031">
                            Last 12 Months
                          </Typography>
                        </Box>
                      </Box>

                      {/* Parameters Section */}
                      <Box sx={{ mb: 3 }}>
                        <Typography variant="body2" color="text.secondary" gutterBottom sx={{ fontSize: '0.875rem' }}>
                          Parameters:
                        </Typography>
                        <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
                          <Chip 
                            label="50 Mile Range" 
                            size="small" 
                            variant="outlined"
                            sx={{ 
                              borderColor: '#DD0031',
                              color: '#DD0031',
                              fontSize: '0.75rem',
                              height: '24px'
                            }}
                          />
                          <Chip 
                            label="New Restaurant" 
                            size="small" 
                            variant="outlined"
                            sx={{ 
                              borderColor: '#DD0031',
                              color: '#DD0031',
                              fontSize: '0.75rem',
                              height: '24px'
                            }}
                          />
                          <Chip 
                            label="CFA - Free Standing Restaurant" 
                            size="small" 
                            variant="outlined"
                            sx={{ 
                              borderColor: '#DD0031',
                              color: '#DD0031',
                              fontSize: '0.75rem',
                              height: '24px'
                            }}
                          />
                          <Chip 
                            label="P14" 
                            size="small" 
                            variant="outlined"
                            sx={{ 
                              borderColor: '#DD0031',
                              color: '#DD0031',
                              fontSize: '0.75rem',
                              height: '24px'
                            }}
                          />
                          <Chip 
                            label="LSR BASE" 
                            size="small" 
                            variant="outlined"
                            sx={{ 
                              borderColor: '#DD0031',
                              color: '#DD0031',
                              fontSize: '0.75rem',
                              height: '24px'
                            }}
                          />
                          <Chip 
                            label="Rough Graded with Utilities" 
                            size="small" 
                            variant="outlined"
                            sx={{ 
                              borderColor: '#DD0031',
                              color: '#DD0031',
                              fontSize: '0.75rem',
                              height: '24px'
                            }}
                          />
                          <Chip 
                            label="Tampa-St.Petersburg (Sarasota), FL" 
                            size="small" 
                            variant="outlined"
                            sx={{ 
                              borderColor: '#DD0031',
                              color: '#DD0031',
                              fontSize: '0.75rem',
                              height: '24px'
                            }}
                          />
                        </Box>
                      </Box>

                      <Divider sx={{ my: 2 }} />

                      <Typography variant="subtitle2" color="#DD0031" gutterBottom>
                        Major Costs
                      </Typography>
                      
                      {/* Interactive cost categories */}
                      {[
                        { key: 'building', label: 'Building Cost', value: mockComparableData.averages.buildingCost },
                        { key: 'site', label: 'Site Costs', value: mockComparableData.averages.siteCosts },
                        { key: 'equipment', label: 'Equipment', value: mockComparableData.averages.equipment },
                        { key: 'furniture', label: 'Furniture & Millwork', value: mockComparableData.averages.furnitureAndMillwork },
                      ].map((cost) => (
                        <Box 
                          key={cost.key}
                          onClick={() => setSelectedCostCategory(cost.key)}
                          sx={{ 
                            display: 'flex', 
                            justifyContent: 'space-between', 
                            py: 1,
                            px: 1,
                            borderRadius: 1,
                            cursor: 'pointer',
                            transition: 'all 0.2s',
                            bgcolor: selectedCostCategory === cost.key ? 'rgba(221, 0, 49, 0.08)' : 'transparent',
                            fontWeight: selectedCostCategory === cost.key ? 600 : 400,
                            '&:hover': {
                              bgcolor: 'rgba(221, 0, 49, 0.04)'
                            }
                          }}
                        >
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              color: selectedCostCategory === cost.key ? '#DD0031' : 'text.secondary',
                              fontSize: '0.875rem'
                            }}
                          >
                            {cost.label}
                          </Typography>
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              fontWeight: 500,
                              fontSize: '0.875rem'
                            }}
                          >
                            {new Intl.NumberFormat('en-US', {
                              style: 'currency',
                              currency: 'USD',
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 0,
                            }).format(cost.value)}
                          </Typography>
                        </Box>
                      ))}

                      <Divider sx={{ my: 2 }} />

                      <Typography variant="subtitle2" color="#DD0031" gutterBottom>
                        Engineering
                      </Typography>
                      {[
                        { label: 'Arch. Engineer', value: mockComparableData.averages.archEngineer },
                        { label: 'Civil Engineer', value: mockComparableData.averages.civilEngineer },
                        { label: 'Geotech/Soils', value: mockComparableData.averages.geotechSiteSoils },
                      ].map((cost) => (
                        <Box key={cost.label} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5 }}>
                          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
                            {cost.label}
                          </Typography>
                          <Typography variant="body2" fontWeight="medium" sx={{ fontSize: '0.875rem' }}>
                            {new Intl.NumberFormat('en-US', {
                              style: 'currency',
                              currency: 'USD',
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 0,
                            }).format(cost.value)}
                          </Typography>
                        </Box>
                      ))}

                      <Divider sx={{ my: 2 }} />

                      <Typography variant="subtitle2" color="#DD0031" gutterBottom>
                        Change Orders
                      </Typography>
                      {[
                        { label: 'Building COs', value: mockComparableData.averages.buildingChangeOrders },
                        { label: 'Site COs', value: mockComparableData.averages.siteChangeOrders },
                        { label: 'Misc. COs', value: mockComparableData.averages.miscChangeOrders },
                      ].map((cost) => (
                        <Box key={cost.label} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5 }}>
                          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
                            {cost.label}
                          </Typography>
                          <Typography variant="body2" fontWeight="medium" sx={{ fontSize: '0.875rem' }}>
                            {new Intl.NumberFormat('en-US', {
                              style: 'currency',
                              currency: 'USD',
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 0,
                            }).format(cost.value)}
                          </Typography>
                        </Box>
                      ))}

                      <Divider sx={{ my: 2 }} />

                      <Typography variant="subtitle2" color="#DD0031" gutterBottom>
                        Other Costs
                      </Typography>
                      {[
                        { label: 'Development PM', value: mockComparableData.averages.developmentProjectManagement },
                        { label: 'PSP Management', value: mockComparableData.averages.pspManagement },
                        { label: 'Permit Fees', value: mockComparableData.averages.permitFees },
                        { label: 'Permit Expediting', value: mockComparableData.averages.permitExpediting },
                        { label: 'DT Canopies', value: mockComparableData.averages.driveThruCanopies },
                        { label: 'Landscaping', value: mockComparableData.averages.landscaping },
                        { label: 'Playground', value: mockComparableData.averages.playground },
                        { label: 'DC Costs/Flagpole/Signage', value: mockComparableData.averages.dcCostsFlagPoleSiteSignageDMB },
                        { label: 'Misc. Costs', value: mockComparableData.averages.miscCosts },
                      ].map((cost) => (
                        <Box key={cost.label} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5 }}>
                          <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.875rem' }}>
                            {cost.label}
                          </Typography>
                          <Typography variant="body2" fontWeight="medium" sx={{ fontSize: '0.875rem' }}>
                            {new Intl.NumberFormat('en-US', {
                              style: 'currency',
                              currency: 'USD',
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 0,
                            }).format(cost.value)}
                          </Typography>
                        </Box>
                      ))}

                      <Divider sx={{ my: 2 }} />

                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Typography variant="subtitle1" fontWeight="bold">
                          Total Project Costs
                        </Typography>
                        <Typography variant="subtitle1" fontWeight="bold" color="#DD0031">
                          {new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: 'USD',
                            minimumFractionDigits: 0,
                            maximumFractionDigits: 0,
                          }).format(mockComparableData.averages.totalProjectCosts)}
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>

                {/* Main Content Area with Interactive Restaurant Table */}
                <Grid item xs={12} lg={8}>
                  <Card>
                    <CardContent sx={{ p: 3 }}>
                      {selectedCostCategory ? (
                        <>
                          <Typography variant="h5" color="primary" gutterBottom>
                            {selectedCostCategory === 'building' && 'Building Cost'}
                            {selectedCostCategory === 'site' && 'Site Costs'}
                            {selectedCostCategory === 'equipment' && 'Equipment'}
                            {selectedCostCategory === 'furniture' && 'Furniture & Millwork'}
                          </Typography>
                          
                          <Box sx={{ mb: 3 }}>
                            <Typography variant="body2" color="text.secondary" gutterBottom>
                              Parameters:
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                              {(() => {
                                // Parameter configuration based on cost bucket matrix
                                const parameterConfig = {
                                  building: [
                                    "50 Mile Range",
                                    "Open Date Range", 
                                    "New Restaurant",
                                    "CFA - Free Standing Restaurant",
                                    "P14",
                                    "LSR BASE",
                                    "Rough Graded with Utilities",
                                    "Tampa-St.Petersburg (Sarasota), FL"
                                  ],
                                  site: [
                                    "50 Mile Range",
                                    "Open Date Range",
                                    "New Restaurant", 
                                    "Rough Graded with Utilities",
                                    "Tampa-St.Petersburg (Sarasota), FL"
                                  ],
                                  equipment: [
                                    "50 Mile Range",
                                    "Open Date Range",
                                    "New Restaurant",
                                    "P14",
                                    "LSR BASE", 
                                    "Rough Graded with Utilities",
                                    "Tampa-St.Petersburg (Sarasota), FL"
                                  ],
                                  furniture: [
                                    "50 Mile Range",
                                    "Open Date Range",
                                    "New Restaurant",
                                    "P14",
                                    "LSR BASE",
                                    "Tampa-St.Petersburg (Sarasota), FL"
                                  ]
                                };

                                const currentParameters = parameterConfig[selectedCostCategory] || [];

                                return currentParameters.map((param) => (
                                  <Chip 
                                    key={param}
                                    label={param} 
                                    size="small" 
                                    variant="outlined" 
                                    sx={{ fontSize: '0.75rem' }}
                                  />
                                ));
                              })()}
                            </Box>
                          </Box>

                          <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="body2" color="text.secondary">
                              Cost Bucket:
                            </Typography>
                            <Typography variant="body1" fontWeight="medium">
                              {selectedCostCategory === 'building' && 'Building Cost'}
                              {selectedCostCategory === 'site' && 'Site Costs'}
                              {selectedCostCategory === 'equipment' && 'Equipment'}
                              {selectedCostCategory === 'furniture' && 'Furniture & Millwork'}
                            </Typography>
                          </Box>

                          <Typography variant="h6" gutterBottom>
                            Comparable Restaurants
                          </Typography>
                          
                          <TableContainer component={Paper} sx={{ boxShadow: 2 }}>
                            <Table size="small">
                              <TableHead>
                                <TableRow sx={{ bgcolor: '#004F71' }}>
                              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Restaurant #</TableCell>
                              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Restaurant Name</TableCell>
                              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Type</TableCell>
                              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Project #</TableCell>
                              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Open Date</TableCell>
                              <TableCell sx={{ color: 'white', fontWeight: 600 }}>DCWB Amount</TableCell>
                              <TableCell sx={{ color: 'white', fontWeight: 600 }}>PCR Amount</TableCell>
                              <TableCell sx={{ color: 'white', fontWeight: 600 }}>Actual Amount</TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {(() => {
                                  // Restaurant data for different cost categories
                                  const restaurantData = {
                                    building: [
                                      { id: "04933", name: "Finneytown (OH) FSU", type: "FSU", project: "L1020004933", date: "1/1/24", dcwb: 2280000, pcr: 2380000, actual: 2789000 },
                                      { id: "05124", name: "Westerville (OH) FSU", type: "FSU", project: "L1020005124", date: "2/15/24", dcwb: 2150000, pcr: 2290000, actual: 2645000 },
                                      { id: "05287", name: "Dublin (OH) FSU", type: "FSU", project: "L1020005287", date: "3/8/24", dcwb: 2420000, pcr: 2515000, actual: 2892000 },
                                      { id: "05398", name: "Mason (OH) FSU", type: "FSU", project: "L1020005398", date: "4/22/24", dcwb: 2185000, pcr: 2320000, actual: 2698000 },
                                      { id: "05452", name: "Gahanna (OH) FSU", type: "FSU", project: "L1020005452", date: "5/10/24", dcwb: 2312000, pcr: 2445000, actual: 2824000 },
                                      { id: "05563", name: "Grove City (OH) FSU", type: "FSU", project: "L1020005563", date: "6/18/24", dcwb: 2375000, pcr: 2495000, actual: 2728000 },
                                      { id: "05674", name: "Hilliard (OH) FSU", type: "FSU", project: "L1020005674", date: "7/25/24", dcwb: 2198000, pcr: 2312000, actual: 2645000 },
                                      { id: "05789", name: "Powell (OH) FSU", type: "FSU", project: "L1020005789", date: "8/14/24", dcwb: 2425000, pcr: 2545000, actual: 2878000 },
                                      { id: "05891", name: "Upper Arlington (OH) FSU", type: "FSU", project: "L1020005891", date: "9/20/24", dcwb: 2342000, pcr: 2458000, actual: 2785000 },
                                      { id: "05967", name: "Pickerington (OH) FSU", type: "FSU", project: "L1020005967", date: "10/12/24", dcwb: 2340000, pcr: 2445000, actual: 2823000 }
                                    ],
                                    site: [
                                      { id: "04933", name: "Finneytown (OH) FSU", type: "FSU", project: "L1020004933", date: "1/1/24", dcwb: 595000, pcr: 620000, actual: 698000 },
                                      { id: "05124", name: "Westerville (OH) FSU", type: "FSU", project: "L1020005124", date: "2/15/24", dcwb: 612000, pcr: 645000, actual: 724000 },
                                      { id: "05287", name: "Dublin (OH) FSU", type: "FSU", project: "L1020005287", date: "3/8/24", dcwb: 575000, pcr: 605000, actual: 689000 },
                                      { id: "05398", name: "Mason (OH) FSU", type: "FSU", project: "L1020005398", date: "4/22/24", dcwb: 628000, pcr: 665000, actual: 745000 },
                                      { id: "05452", name: "Gahanna (OH) FSU", type: "FSU", project: "L1020005452", date: "5/10/24", dcwb: 648000, pcr: 680000, actual: 756000 },
                                    ],
                                    equipment: [
                                      { id: "04933", name: "Finneytown (OH) FSU", type: "FSU", project: "L1020004933", date: "1/1/24", dcwb: 385000, pcr: 405000, actual: 445000 },
                                      { id: "05124", name: "Westerville (OH) FSU", type: "FSU", project: "L1020005124", date: "2/15/24", dcwb: 398000, pcr: 418000, actual: 465000 },
                                      { id: "05287", name: "Dublin (OH) FSU", type: "FSU", project: "L1020005287", date: "3/8/24", dcwb: 375000, pcr: 395000, actual: 428000 },
                                      { id: "05398", name: "Mason (OH) FSU", type: "FSU", project: "L1020005398", date: "4/22/24", dcwb: 412000, pcr: 435000, actual: 485000 },
                                      { id: "05452", name: "Gahanna (OH) FSU", type: "FSU", project: "L1020005452", date: "5/10/24", dcwb: 390000, pcr: 410000, actual: 452000 },
                                    ],
                                    furniture: [
                                      { id: "04933", name: "Finneytown (OH) FSU", type: "FSU", project: "L1020004933", date: "1/1/24", dcwb: 335000, pcr: 355000, actual: 385000 },
                                      { id: "05124", name: "Westerville (OH) FSU", type: "FSU", project: "L1020005124", date: "2/15/24", dcwb: 345000, pcr: 365000, actual: 398000 },
                                      { id: "05287", name: "Dublin (OH) FSU", type: "FSU", project: "L1020005287", date: "3/8/24", dcwb: 325000, pcr: 345000, actual: 378000 },
                                      { id: "05398", name: "Mason (OH) FSU", type: "FSU", project: "L1020005398", date: "4/22/24", dcwb: 358000, pcr: 380000, actual: 415000 },
                                      { id: "05452", name: "Gahanna (OH) FSU", type: "FSU", project: "L1020005452", date: "5/10/24", dcwb: 342000, pcr: 362000, actual: 392000 },
                                    ]
                                  };

                                  const currentData = restaurantData[selectedCostCategory];

                                  return currentData.map((restaurant) => (
                                    <TableRow key={restaurant.id} sx={{ '&:hover': { bgcolor: 'grey.50' } }}>
                                      <TableCell sx={{ fontSize: '0.875rem' }}>{restaurant.id}</TableCell>
                                      <TableCell sx={{ fontSize: '0.875rem' }}>{restaurant.name}</TableCell>
                                      <TableCell sx={{ fontSize: '0.875rem' }}>{restaurant.type}</TableCell>
                                      <TableCell sx={{ fontSize: '0.875rem' }}>{restaurant.project}</TableCell>
                                      <TableCell sx={{ fontSize: '0.875rem' }}>{restaurant.date}</TableCell>
                                      <TableCell sx={{ fontSize: '0.875rem', fontWeight: 500 }}>
                                        {new Intl.NumberFormat('en-US', {
                                          style: 'currency',
                                          currency: 'USD',
                                          minimumFractionDigits: 0,
                                          maximumFractionDigits: 0,
                                        }).format(restaurant.dcwb)}
                                      </TableCell>
                                      <TableCell sx={{ fontSize: '0.875rem', fontWeight: 500 }}>
                                        {new Intl.NumberFormat('en-US', {
                                          style: 'currency',
                                          currency: 'USD',
                                          minimumFractionDigits: 0,
                                          maximumFractionDigits: 0,
                                        }).format(restaurant.pcr)}
                                      </TableCell>
                                      <TableCell sx={{ fontSize: '0.875rem', fontWeight: 500 }}>
                                        {new Intl.NumberFormat('en-US', {
                                          style: 'currency',
                                          currency: 'USD',
                                          minimumFractionDigits: 0,
                                          maximumFractionDigits: 0,
                                        }).format(restaurant.actual)}
                                      </TableCell>
                                    </TableRow>
                                  ));
                                })()}
                              </TableBody>
                            </Table>
                          </TableContainer>

                          <Box sx={{ 
                            border: '2px solid', 
                            borderColor: 'divider', 
                            borderRadius: 2, 
                            p: 2, 
                            mt: 3,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                          }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Typography variant="h6" fontWeight="medium">
                                Recommended Amount: {new Intl.NumberFormat('en-US', {
                                  style: 'currency',
                                  currency: 'USD',
                                  minimumFractionDigits: 0,
                                  maximumFractionDigits: 0,
                                }).format(
                                  selectedCostCategory === 'building' ? mockComparableData.averages.buildingCost :
                                  selectedCostCategory === 'site' ? mockComparableData.averages.siteCosts :
                                  selectedCostCategory === 'equipment' ? mockComparableData.averages.equipment :
                                  mockComparableData.averages.furnitureAndMillwork
                                )}
                              </Typography>
                              <Tooltip 
                                title={(() => {
                                  const tooltipText = {
                                    building: "Based on the higher of the Prototype actuals and the Regional (DMA) actuals, plus 1%.",
                                    site: "Calculated as the average of the Developer Work Level and the Regional (DMA) actuals.",
                                    equipment: "Calculated as the average of Prototype, Developer Work Level, and Regional (DMA) actuals, with a minimum of $950,000.",
                                    furniture: "Based on the average of the Prototype and Regional (DMA) actuals."
                                  };
                                  return tooltipText[selectedCostCategory] || "Calculation logic information";
                                })()}
                                arrow
                                placement="top"
                              >
                                <Box 
                                  sx={{ 
                                    width: 20,
                                    height: 20,
                                    borderRadius: '50%',
                                    bgcolor: '#5B6770',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'help',
                                    '&:hover': {
                                      bgcolor: '#37424A'
                                    }
                                  }}
                                >
                                  <Typography sx={{ color: 'white', fontSize: '0.75rem', fontWeight: 'bold' }}>
                                    i
                                  </Typography>
                                </Box>
                              </Tooltip>
                            </Box>
                          </Box>
                        </>
                      ) : (
                        /* Zero State */
                        <Box 
                          sx={{ 
                            display: 'flex', 
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            minHeight: '400px',
                            textAlign: 'center',
                            p: 4
                          }}
                        >
                          <Box
                            sx={{
                              width: 80,
                              height: 80,
                              bgcolor: '#F5F5F5',
                              borderRadius: '50%',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              mb: 3
                            }}
                          >
                            <CompareIcon sx={{ fontSize: 40, color: '#5B6770' }} />
                          </Box>
                          
                          <Typography variant="h5" gutterBottom sx={{ fontWeight: 500, mb: 2 }}>
                            Cost Bucket Analysis
                          </Typography>
                          
                          <Typography variant="body1" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6, maxWidth: 480 }}>
                            Select a cost category from the <strong>Recommended Costs</strong> panel to view:
                          </Typography>
                          
                          <Box sx={{ textAlign: 'left', mb: 3 }}>
                            <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                              <Box sx={{ width: 6, height: 6, bgcolor: 'primary.main', borderRadius: '50%' }} />
                              Detailed comparable restaurant data
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                              <Box sx={{ width: 6, height: 6, bgcolor: 'primary.main', borderRadius: '50%' }} />
                              Cost-specific search parameters
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                              <Box sx={{ width: 6, height: 6, bgcolor: 'primary.main', borderRadius: '50%' }} />
                              Recommended amounts and analysis
                            </Typography>
                          </Box>
                          
                          <Typography variant="body2" color="primary.main" sx={{ fontWeight: 500 }}>
                            Click Building Cost, Site Costs, Equipment, or Furniture & Millwork to get started
                          </Typography>
                        </Box>
                      )}
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
              <RefreshComparablesModal
                open={refreshDialogOpen}
                onClose={() => setRefreshDialogOpen(false)}
                project={project}
                onRefresh={handleRefreshComparables}
              />
              
              {/* Version History Menu */}
              <Menu
                anchorEl={versionMenuAnchor}
                open={Boolean(versionMenuAnchor)}
                onClose={() => setVersionMenuAnchor(null)}
                PaperProps={{
                  sx: { 
                    minWidth: 320,
                    mt: 1,
                    border: '1px solid #ECEDEE'
                  }
                }}
              >
                <Box sx={{ p: 2, borderBottom: '1px solid #ECEDEE' }}>
                  <Typography variant="subtitle2" fontWeight="bold">
                    Version History
                  </Typography>
                </Box>
                
                {/* Current Version */}
                <MenuItem sx={{ py: 2, px: 3, bgcolor: '#F8F9FA' }}>
                  <Box sx={{ width: '100%' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                      <Typography variant="subtitle2" fontWeight="bold">
                        Current
                      </Typography>
                      <Chip label="Active" size="small" color="success" />
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      Updated January 15, 2023 at 10:30 AM
                    </Typography>
                  </Box>
                </MenuItem>
                
                {/* Previous Versions */}
                {[
                  { version: 'v1.2.1', date: 'Updated 3 days ago by Sarah Johnson' },
                  { version: 'v1.2.0', date: 'Updated 1 week ago by Mike Chen' },
                  { version: 'v1.1.9', date: 'Updated 2 weeks ago by David Lee' }
                ].map((versionItem, index) => (
                  <MenuItem key={versionItem.version} sx={{ py: 2, px: 3 }}>
                    <Box sx={{ width: '100%' }}>
                      <Typography variant="subtitle2" fontWeight="medium" gutterBottom>
                        {versionItem.version}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {versionItem.date}
                      </Typography>
                    </Box>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
          </TabPanel>
          <TabPanel value={tabValue} index={2}>
            {renderEstimates()}
          </TabPanel>
          <TabPanel value={tabValue} index={3}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card sx={{ height: '100%', position: 'relative', '&::before': { content: '""', position: 'absolute', top: 0, left: 0, right: 0, height: '4px', backgroundColor: '#47D7AC' } }}>
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <AnalyticsIcon sx={{ color: '#47D7AC' }} />
                        <Typography variant="h6" sx={{ color: '#47D7AC' }}>
                          Actual Costs
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Last Updated
                        </Typography>
                        <Typography variant="body1">
                          {new Date(mockActualCostsData.lastUpdated).toLocaleDateString()}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          By
                        </Typography>
                        <Typography variant="body1">
                          {mockActualCostsData.updatedBy}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Version
                        </Typography>
                        <Typography variant="body1">
                          {mockActualCostsData.version}
                        </Typography>
                      </Box>
                    </Box>
                    <Divider />
                    <Box sx={{ mt: 3 }}>
                      {mockActualCostsData.categories.map((category) => (
                        <React.Fragment key={category.name}>
                          <Box sx={{ mb: 3 }}>
                            <Typography variant="subtitle2" color="#47D7AC" sx={{ mb: 2, fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase' }}>
                              {category.name}
                            </Typography>
                            {category.items.map((item) => (
                              <CostLineItem key={item.name} label={item.name} value={item.amount} />
                            ))}
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2, pt: 2, borderTop: '1px dashed', borderColor: 'divider' }}>
                              <Typography variant="subtitle2" sx={{ fontSize: '0.875rem', fontWeight: 600 }}>
                                {category.name} Total
                              </Typography>
                              <Typography variant="subtitle2" color="#47D7AC" sx={{ fontSize: '0.875rem', fontWeight: 600 }}>
                                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(category.total)}
                              </Typography>
                            </Box>
                          </Box>
                          <Divider sx={{ mb: 3 }} />
                        </React.Fragment>
                      ))}
                      <Divider sx={{ my: 3 }} />
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="h6" sx={{ fontSize: '1rem', fontWeight: 600 }}>
                          Total Project Cost
                        </Typography>
                        <Typography variant="h6" color="#47D7AC" sx={{ fontSize: '1rem', fontWeight: 700 }}>
                          {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(mockActualCostsData.totalProjectCost)}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </TabPanel>
          <TabPanel value={tabValue} index={4}>
            {renderDocuments()}
          </TabPanel>
          <TabPanel value={tabValue} index={5}>
            {renderProcesses()}
          </TabPanel>
          <TabPanel value={tabValue} index={6}>
            {renderTimeline()}
          </TabPanel>
          <TabPanel value={tabValue} index={7}>
            {renderAIChat()}
          </TabPanel>
        </Box>
      </Box>
      {/* Add Create Budget modal at the bottom of the component JSX */}
      <Dialog open={createBudgetOpen} onClose={() => setCreateBudgetOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AnalyticsIcon color="primary" />
            <Typography variant="h6">Create Budget</Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          {project?.status !== 'Approved' ? (
            <Box sx={{ p: 2 }}>
              <Typography color="warning.main" variant="body1" sx={{ mb: 2 }}>
                You can only create a budget after the project is approved.
              </Typography>
            </Box>
          ) : !project?.hasPCR ? (
            <Box sx={{ p: 2 }}>
              <Typography color="error.main" variant="body1" sx={{ mb: 2 }}>
                No PCR available. Please add a PCR before creating a budget.
              </Typography>
            </Box>
          ) : (
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="subtitle1" sx={{ mb: 1 }}>
                  Latest PCR Estimate
                </Typography>
                <Box sx={{ display: 'flex', gap: 3, mb: 2 }}>
                  <Box>
                    <Typography variant="body2" color="text.secondary">Version</Typography>
                    <Typography variant="body1">{mockPCRData.version}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary">Last Updated</Typography>
                    <Typography variant="body1">{new Date(mockPCRData.lastUpdated).toLocaleDateString()}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="body2" color="text.secondary">By</Typography>
                    <Typography variant="body1">{mockPCRData.updatedBy}</Typography>
                  </Box>
                </Box>
                <Divider sx={{ mb: 2 }} />
                {mockPCRData.summary.map((item) => (
                  <Box key={item.label} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5 }}>
                    <Typography variant="body2">{item.label}</Typography>
                    <Typography variant="body2" fontWeight={500}>
                      {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(item.value)}
                    </Typography>
                  </Box>
                ))}
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="subtitle1" fontWeight="bold">Total</Typography>
                  <Typography variant="subtitle1" fontWeight="bold" color="primary">
                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(mockPCRData.total)}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateBudgetOpen(false)}>Cancel</Button>
          {project?.status === 'Approved' && project?.hasPCR && (
            <Button variant="contained" color="primary" onClick={() => { alert('Budget created!'); setCreateBudgetOpen(false); }}>
              Create Budget
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ProjectDetails; 