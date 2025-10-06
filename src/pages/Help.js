import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Card,
  CardContent,
  Grid,
  Link,
  InputAdornment,
  Chip,
  Divider,
} from '@mui/material';
import {
  Search as SearchIcon,
  ExpandMore as ExpandMoreIcon,
  Book as BookIcon,
  LiveHelp as LiveHelpIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  VideoLibrary as VideoLibraryIcon,
  Description as DescriptionIcon,
  Update as UpdateIcon,
  School as SchoolIcon,
  Chat as ChatIcon,
} from '@mui/icons-material';

const Help = () => {
  const [searchQuery, setSearchQuery] = useState('');

  // Mock FAQs data
  const faqs = [
    {
      question: 'How do I create a new project?',
      answer: 'To create a new project, click the "New Project" button in the Projects page. Fill in the required project details including project name, location, and type. You can also import existing projects from other systems.',
    },
    {
      question: 'How do I generate a cost report?',
      answer: 'Navigate to the project details page and click on "Generate Report" in the Reports section. Select your desired report type and parameters, then click "Generate". The report will be available for download in PDF format.',
    },
    {
      question: 'What integrations are available?',
      answer: 'BuildCost currently integrates with Salesforce, SharePoint, and Power BI. You can manage these integrations in the Settings page under the Integrations tab.',
    },
    {
      question: 'How do I update project costs?',
      answer: 'In the project details page, locate the "Costs" section. Click "Edit" to modify individual cost items. Changes are automatically saved and will update all related calculations and reports.',
    },
    {
      question: 'Can I export data to Excel?',
      answer: 'Yes, most data tables in BuildCost can be exported to Excel. Look for the "Export" button near any data table. You can choose between Excel, CSV, and PDF formats.',
    },
  ];

  // Mock quick links
  const quickLinks = [
    {
      title: 'User Guide',
      icon: <BookIcon />,
      link: '/docs/user-guide',
      description: 'Complete documentation for BuildCost',
    },
    {
      title: 'Video Tutorials',
      icon: <VideoLibraryIcon />,
      link: '/tutorials',
      description: 'Step-by-step video guides',
    },
    {
      title: 'Training Portal',
      icon: <SchoolIcon />,
      link: '/training',
      description: 'Interactive learning resources',
    },
    {
      title: 'Release Notes',
      icon: <UpdateIcon />,
      link: '/updates',
      description: 'Latest features and updates',
    },
  ];

  // Mock recent updates
  const recentUpdates = [
    {
      version: '2.4.0',
      date: 'March 15, 2024',
      highlights: [
        'Added AI-powered cost predictions',
        'Improved project comparison tools',
        'New dashboard widgets',
      ],
    },
    {
      version: '2.3.2',
      date: 'March 1, 2024',
      highlights: [
        'Performance improvements',
        'Bug fixes in report generation',
        'Enhanced search functionality',
      ],
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Help & Support
      </Typography>

      {/* Search Bar */}
      <Paper sx={{ p: 2, mb: 4 }}>
        <TextField
          fullWidth
          placeholder="Search help articles, tutorials, and FAQs..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon color="action" />
              </InputAdornment>
            ),
          }}
        />
      </Paper>

      {/* Quick Links */}
      <Typography variant="h6" gutterBottom>
        Quick Links
      </Typography>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {quickLinks.map((link) => (
          <Grid item xs={12} sm={6} md={3} key={link.title}>
            <Card 
              sx={{ 
                height: '100%',
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 3,
                },
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                  <Box sx={{ color: '#E31837', mr: 1 }}>
                    {link.icon}
                  </Box>
                  <Typography variant="h6" component="div">
                    {link.title}
                  </Typography>
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {link.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* FAQs */}
      <Typography variant="h6" gutterBottom>
        Frequently Asked Questions
      </Typography>
      <Paper sx={{ mb: 4 }}>
        {faqs.map((faq, index) => (
          <Accordion key={index}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography>
                <LiveHelpIcon 
                  sx={{ 
                    mr: 1, 
                    verticalAlign: 'middle',
                    color: '#E31837',
                  }} 
                />
                {faq.question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography color="text.secondary">
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Paper>

      {/* Recent Updates */}
      <Typography variant="h6" gutterBottom>
        Recent Updates
      </Typography>
      <Paper sx={{ p: 2, mb: 4 }}>
        {recentUpdates.map((update, index) => (
          <Box key={index} sx={{ mb: index < recentUpdates.length - 1 ? 2 : 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <UpdateIcon sx={{ color: '#E31837', mr: 1 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                Version {update.version}
              </Typography>
              <Chip 
                label={update.date} 
                size="small" 
                sx={{ ml: 1 }}
              />
            </Box>
            <List dense>
              {update.highlights.map((highlight, i) => (
                <ListItem key={i}>
                  <ListItemText 
                    primary={highlight}
                    sx={{ color: 'text.secondary' }}
                  />
                </ListItem>
              ))}
            </List>
            {index < recentUpdates.length - 1 && <Divider sx={{ mt: 2 }} />}
          </Box>
        ))}
      </Paper>

      {/* Contact Support */}
      <Typography variant="h6" gutterBottom>
        Need More Help?
      </Typography>
      <Paper sx={{ p: 3, mb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: 'center' }}>
              <EmailIcon sx={{ fontSize: 40, color: '#E31837', mb: 1 }} />
              <Typography variant="h6" gutterBottom>
                Email Support
              </Typography>
              <Typography color="text.secondary" gutterBottom>
                Get help from our support team
              </Typography>
              <Button 
                variant="outlined" 
                startIcon={<EmailIcon />}
                href="mailto:buildcost.support@chick-fil-a.com"
              >
                Send Email
              </Button>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: 'center' }}>
              <ChatIcon sx={{ fontSize: 40, color: '#E31837', mb: 1 }} />
              <Typography variant="h6" gutterBottom>
                Live Chat
              </Typography>
              <Typography color="text.secondary" gutterBottom>
                Chat with a support agent
              </Typography>
              <Button 
                variant="outlined" 
                startIcon={<ChatIcon />}
              >
                Start Chat
              </Button>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <Box sx={{ textAlign: 'center' }}>
              <PhoneIcon sx={{ fontSize: 40, color: '#E31837', mb: 1 }} />
              <Typography variant="h6" gutterBottom>
                Phone Support
              </Typography>
              <Typography color="text.secondary" gutterBottom>
                Call us for immediate help
              </Typography>
              <Button 
                variant="outlined" 
                startIcon={<PhoneIcon />}
                href="tel:+14045550123"
              >
                (404) 555-0123
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* RD Technology Solutions Link */}
      <Paper 
        sx={{ 
          p: 3, 
          background: 'linear-gradient(90deg, #E31837 0%, #994878 100%)',
          color: 'white',
        }}
      >
        <Grid container alignItems="center" spacing={3}>
          <Grid item xs={12} md={8}>
            <Typography variant="h5" gutterBottom sx={{ color: 'white' }}>
              RD Technology Solutions Portal
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.9)', mb: 2 }}>
              Submit technology briefs, explore our technology portfolio, and share insights about BuildCost and other RD technology solutions.
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.9)' }}>
              Access documentation, submit feature requests, and collaborate with the RD Technology team.
            </Typography>
          </Grid>
          <Grid item xs={12} md={4} sx={{ textAlign: 'center' }}>
            <Button
              variant="contained"
              size="large"
              href="/RDTS_Products.html"
              sx={{
                bgcolor: 'white',
                color: '#E31837',
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.9)',
                },
                px: 4,
                py: 1.5,
              }}
            >
              Visit RD Technology Solutions
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default Help; 