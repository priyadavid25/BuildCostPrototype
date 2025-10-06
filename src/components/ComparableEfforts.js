import React from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Divider,
  Tooltip,
  Paper,
} from '@mui/material';
import {
  LocationOn as LocationIcon,
  CalendarToday as CalendarIcon,
  TrendingUp as TrendingUpIcon,
  Analytics as AnalyticsIcon,
} from '@mui/icons-material';

// Helper function to format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Helper function to format cost line items
const CostLineItem = ({ label, value }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5 }}>
    <Typography variant="body2" color="text.secondary">
      {label}
    </Typography>
    <Typography variant="body2" fontWeight="medium">
      {formatCurrency(value)}
    </Typography>
  </Box>
);

const ComparableCard = ({ data, isAverage }) => {
  const costs = isAverage ? data : data.actualCosts;

  const majorCosts = [
    { label: 'Building Cost', value: costs.buildingCost },
    { label: 'Site Costs', value: costs.siteCosts },
    { label: 'Equipment', value: costs.equipment },
    { label: 'Furniture & Millwork', value: costs.furnitureAndMillwork },
  ];

  const engineeringCosts = [
    { label: 'Arch. Engineer', value: costs.archEngineer },
    { label: 'Civil Engineer', value: costs.civilEngineer },
    { label: 'Geotech/Soils', value: costs.geotechSiteSoils },
  ];

  const changeOrders = [
    { label: 'Building COs', value: costs.buildingChangeOrders },
    { label: 'Site COs', value: costs.siteChangeOrders },
    { label: 'Misc. COs', value: costs.miscChangeOrders },
  ];

  const otherCosts = [
    { label: 'Development PM', value: costs.developmentProjectManagement },
    { label: 'PSP Management', value: costs.pspManagement },
    { label: 'Permit Fees', value: costs.permitFees },
    { label: 'Permit Expediting', value: costs.permitExpediting },
    { label: 'DT Canopies', value: costs.driveThruCanopies },
    { label: 'Landscaping', value: costs.landscaping },
    { label: 'Playground', value: costs.playground },
    { label: 'DC Costs/Flagpole/Signage', value: costs.dcCostsFlagPoleSiteSignageDMB },
    { label: 'Misc. Costs', value: costs.miscCosts },
  ];

  return (
    <Card 
      sx={{ 
        height: '100%',
        ...(isAverage && {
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
        })
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
          {isAverage && <AnalyticsIcon sx={{ color: '#DD0031' }} />}
          <Typography variant="h6" gutterBottom sx={{ color: isAverage ? '#DD0031' : 'text.primary' }}>
            {isAverage ? 'Recommended Costs' : `Location ${data.locationNumber}`}
          </Typography>
        </Box>
        
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
            <LocationIcon fontSize="small" color="action" />
            <Typography variant="body2" color={isAverage ? '#DD0031' : 'text.primary'}>
              {isAverage ? 'All Locations' : `${data.milesFromDeal} miles away`}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CalendarIcon fontSize="small" color="action" />
            <Typography variant="body2" color={isAverage ? '#DD0031' : 'text.primary'}>
              {isAverage ? 'Last 12 Months' : `Opened ${new Date(data.openDate).toLocaleDateString()}`}
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle2" color={isAverage ? '#DD0031' : 'primary'} gutterBottom>
          Major Costs
        </Typography>
        {majorCosts.map((cost) => (
          <CostLineItem key={cost.label} {...cost} />
        ))}

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle2" color={isAverage ? '#DD0031' : 'primary'} gutterBottom>
          Engineering
        </Typography>
        {engineeringCosts.map((cost) => (
          <CostLineItem key={cost.label} {...cost} />
        ))}

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle2" color={isAverage ? '#DD0031' : 'primary'} gutterBottom>
          Change Orders
        </Typography>
        {changeOrders.map((cost) => (
          <CostLineItem key={cost.label} {...cost} />
        ))}

        <Divider sx={{ my: 2 }} />

        <Typography variant="subtitle2" color={isAverage ? '#DD0031' : 'primary'} gutterBottom>
          Other Costs
        </Typography>
        {otherCosts.map((cost) => (
          <CostLineItem key={cost.label} {...cost} />
        ))}

        <Divider sx={{ my: 2 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="subtitle1" fontWeight="bold">
            Total Project Costs
          </Typography>
          <Typography 
            variant="subtitle1" 
            fontWeight="bold" 
            color={isAverage ? '#DD0031' : 'primary'}
          >
            {formatCurrency(costs.totalProjectCosts)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

const ComparableEfforts = ({ data }) => {
  if (!data) return null;

  return (
    <Box sx={{ mt: 2 }}>
      <Grid container spacing={3}>
        {/* Average Card */}
        <Grid item xs={12} lg={3}>
          <ComparableCard data={data.averages} isAverage={true} />
        </Grid>
        {/* Comparable Cards */}
        {data.comparables.map((comparable, index) => (
          <Grid item xs={12} lg={3} key={index}>
            <ComparableCard data={comparable} isAverage={false} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default ComparableEfforts; 