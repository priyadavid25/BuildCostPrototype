import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Switch,
  Divider,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  IconButton,
  Alert,
  Tabs,
  Tab,
  Tooltip,
} from '@mui/material';
import {
  Notifications as NotificationsIcon,
  Language as LanguageIcon,
  Security as SecurityIcon,
  Business as BusinessIcon,
  AccountCircle as AccountCircleIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Delete as DeleteIcon,
  Add as AddIcon,
  Email as EmailIcon,
  DataUsage as DataUsageIcon,
  Palette as PaletteIcon,
} from '@mui/icons-material';

const Settings = () => {
  const [currentTab, setCurrentTab] = useState(0);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [language, setLanguage] = useState('en');
  const [currency, setCurrency] = useState('USD');
  const [dateFormat, setDateFormat] = useState('MM/DD/YYYY');
  const [theme, setTheme] = useState('dark');
  const [savedMessage, setSavedMessage] = useState('');

  // Mock user profile data
  const [userProfile, setUserProfile] = useState({
    name: 'Ethan Kimbrough',
    email: 'ethan.kimbrough@chick-fil-a.com',
    role: 'Administrator',
    department: 'Development',
    phone: '(404) 555-0123'
  });

  // Mock integration settings
  const [integrations] = useState([
    { name: 'Salesforce', connected: true, lastSync: '2024-03-15 09:30 AM' },
    { name: 'SharePoint', connected: true, lastSync: '2024-03-15 10:15 AM' },
    { name: 'Power BI', connected: false, lastSync: 'Never' }
  ]);

  const handleSave = () => {
    setSavedMessage('Settings saved successfully');
    setTimeout(() => setSavedMessage(''), 3000);
  };

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  const renderGeneralSettings = () => (
    <Box>
      <Typography variant="h6" gutterBottom>
        General Settings
      </Typography>
      <Paper sx={{ p: 3, mb: 3 }}>
        <List>
          <ListItem>
            <ListItemIcon>
              <LanguageIcon />
            </ListItemIcon>
            <ListItemText 
              primary="Language" 
              secondary="Select your preferred language"
            />
            <FormControl size="small" sx={{ width: 200 }}>
              <Select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <MenuItem value="en">English</MenuItem>
                <MenuItem value="es">Español</MenuItem>
                <MenuItem value="fr">Français</MenuItem>
              </Select>
            </FormControl>
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemIcon>
              <DataUsageIcon />
            </ListItemIcon>
            <ListItemText 
              primary="Currency" 
              secondary="Select your preferred currency"
            />
            <FormControl size="small" sx={{ width: 200 }}>
              <Select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <MenuItem value="USD">USD ($)</MenuItem>
                <MenuItem value="EUR">EUR (€)</MenuItem>
                <MenuItem value="GBP">GBP (£)</MenuItem>
              </Select>
            </FormControl>
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemIcon>
              <PaletteIcon />
            </ListItemIcon>
            <ListItemText 
              primary="Theme" 
              secondary="Choose application theme"
            />
            <FormControl size="small" sx={{ width: 200 }}>
              <Select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
              >
                <MenuItem value="light">Light</MenuItem>
                <MenuItem value="dark">Dark</MenuItem>
                <MenuItem value="system">System Default</MenuItem>
              </Select>
            </FormControl>
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemIcon>
              <NotificationsIcon />
            </ListItemIcon>
            <ListItemText 
              primary="Push Notifications" 
              secondary="Enable push notifications"
            />
            <Switch
              checked={notificationsEnabled}
              onChange={(e) => setNotificationsEnabled(e.target.checked)}
            />
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemIcon>
              <EmailIcon />
            </ListItemIcon>
            <ListItemText 
              primary="Email Notifications" 
              secondary="Enable email notifications"
            />
            <Switch
              checked={emailNotifications}
              onChange={(e) => setEmailNotifications(e.target.checked)}
            />
          </ListItem>
        </List>
      </Paper>
    </Box>
  );

  const renderProfileSettings = () => (
    <Box>
      <Typography variant="h6" gutterBottom>
        Profile Settings
      </Typography>
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Box
            sx={{
              width: 100,
              height: 100,
              bgcolor: '#E31837',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mr: 3,
            }}
          >
            <Typography variant="h3" sx={{ color: 'white' }}>
              {userProfile.name.split(' ').map(n => n[0]).join('')}
            </Typography>
          </Box>
          <Box>
            <Typography variant="h5">{userProfile.name}</Typography>
            <Typography color="text.secondary">{userProfile.role}</Typography>
          </Box>
        </Box>
        <List>
          <ListItem>
            <ListItemIcon>
              <AccountCircleIcon />
            </ListItemIcon>
            <ListItemText 
              primary="Full Name" 
              secondary={userProfile.name}
            />
            <IconButton>
              <EditIcon />
            </IconButton>
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemIcon>
              <EmailIcon />
            </ListItemIcon>
            <ListItemText 
              primary="Email" 
              secondary={userProfile.email}
            />
            <IconButton>
              <EditIcon />
            </IconButton>
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemIcon>
              <BusinessIcon />
            </ListItemIcon>
            <ListItemText 
              primary="Department" 
              secondary={userProfile.department}
            />
            <IconButton>
              <EditIcon />
            </IconButton>
          </ListItem>
        </List>
      </Paper>

      <Typography variant="h6" gutterBottom>
        Security
      </Typography>
      <Paper sx={{ p: 3 }}>
        <List>
          <ListItem>
            <ListItemIcon>
              <SecurityIcon />
            </ListItemIcon>
            <ListItemText 
              primary="Change Password" 
              secondary="Last changed 30 days ago"
            />
            <Button variant="outlined" startIcon={<EditIcon />}>
              Change
            </Button>
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemIcon>
              <SecurityIcon />
            </ListItemIcon>
            <ListItemText 
              primary="Two-Factor Authentication" 
              secondary="Enhance your account security"
            />
            <Switch checked={true} />
          </ListItem>
        </List>
      </Paper>
    </Box>
  );

  const renderIntegrationSettings = () => (
    <Box>
      <Typography variant="h6" gutterBottom>
        System Integrations
      </Typography>
      <Paper sx={{ p: 3 }}>
        <List>
          {integrations.map((integration) => (
            <React.Fragment key={integration.name}>
              <ListItem>
                <ListItemIcon>
                  <img 
                    src={`/images/${integration.name.toLowerCase()}-icon.png`}
                    alt={integration.name}
                    style={{ width: 24, height: 24 }}
                  />
                </ListItemIcon>
                <ListItemText 
                  primary={integration.name}
                  secondary={`Last synced: ${integration.lastSync}`}
                />
                <Switch checked={integration.connected} />
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
      </Paper>

      <Typography variant="h6" sx={{ mt: 4 }} gutterBottom>
        API Settings
      </Typography>
      <Paper sx={{ p: 3 }}>
        <List>
          <ListItem>
            <ListItemText 
              primary="API Key"
              secondary="Use this key to access the BuildCost API"
            />
            <Button variant="outlined" startIcon={<AddIcon />}>
              Generate New Key
            </Button>
          </ListItem>
          <Divider />
          <ListItem>
            <ListItemText 
              primary="Webhook URL"
              secondary="Endpoint for receiving BuildCost notifications"
            />
            <TextField 
              size="small"
              value="https://api.your-system.com/buildcost-webhook"
              sx={{ width: 300 }}
            />
          </ListItem>
        </List>
      </Paper>
    </Box>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>
      
      {savedMessage && (
        <Alert severity="success" sx={{ mb: 3 }}>
          {savedMessage}
        </Alert>
      )}

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={currentTab} onChange={handleTabChange}>
          <Tab 
            icon={<DataUsageIcon />} 
            iconPosition="start" 
            label="General" 
          />
          <Tab 
            icon={<AccountCircleIcon />} 
            iconPosition="start" 
            label="Profile" 
          />
          <Tab 
            icon={<BusinessIcon />} 
            iconPosition="start" 
            label="Integrations" 
          />
        </Tabs>
      </Box>

      {currentTab === 0 && renderGeneralSettings()}
      {currentTab === 1 && renderProfileSettings()}
      {currentTab === 2 && renderIntegrationSettings()}

      <Box sx={{ mt: 4, display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          startIcon={<SaveIcon />}
          onClick={handleSave}
          sx={{
            bgcolor: '#E31837',
            '&:hover': {
              bgcolor: '#AA0024',
            },
          }}
        >
          Save Changes
        </Button>
      </Box>
    </Box>
  );
};

export default Settings; 