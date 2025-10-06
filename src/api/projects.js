import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

// Mock data for development
const mockProjects = [
  {
    id: "L9920005656",
    name: "Epperson Ranch FSU - 05656",
    location: { city: "Wesley Chapel", state: "FL" },
    address: "4542 Ballantrae Blvd, Wesley Chapel, FL 33543",
    type: "New Restaurant",
    dealType: "AS+D",
    status: "Negotiating LOI",
    scope: "New FSU Construction",
    size: "5,000 sqft",
    projectedConstruction: "2024-06-01",
    projectedOpen: "2025-03",
    targetIRR: "25.2%",
    hasDCWB: false,
    hasPCR: false,
    pdl: 'Ashley Carter',
    preConLead: 'Michael Brown'
  },
  {
    id: "L9920005321",
    name: "South Dacula FSU- 05321",
    location: { city: "Dacula", state: "GA" },
    address: "2815 Braselton Hwy, Dacula, GA 30019",
    type: "New Restaurant",
    dealType: "Certified Pad with Utilities",
    status: "Under Contract",
    scope: "New FSU Construction",
    size: "4,800 sqft",
    projectedConstruction: "2024-07-15",
    projectedOpen: "2025-05",
    targetIRR: "23.8%",
    hasDCWB: true,
    hasPCR: true,
    pdl: 'Jessica Morgan',
    preConLead: 'Brian Lee'
  },
  {
    id: "L9920005562",
    name: "Centerville Hwy FSU - 05562",
    location: { city: "Snellville", state: "GA" },
    address: "3220 Centerville Hwy, Snellville, GA 30039",
    type: "New Restaurant",
    dealType: "RG+U",
    status: "Negotiating Contract",
    scope: "New FSU Construction",
    size: "4,800 sqft",
    projectedConstruction: "2024-05-01",
    projectedOpen: "2025-02",
    targetIRR: "24.5%",
    hasDCWB: true,
    hasPCR: false,
    pdl: 'Carlos Ramirez',
    preConLead: 'Samantha Green'
  },
  {
    id: "L9920005348",
    name: "Lutz DTO - 05348",
    location: { city: "Lutz", state: "FL" },
    address: "24836 State Road 54, Lutz, FL 33559",
    type: "New Restaurant",
    dealType: "CI",
    status: "Pending Approval",
    scope: "New DTO Construction",
    size: "3,000 sqft",
    projectedConstruction: "2024-08-01",
    projectedOpen: "2025-06",
    targetIRR: "26.1%",
    hasDCWB: false,
    hasPCR: true,
    pdl: 'Emily Chen',
    preConLead: 'David Kim'
  },
  {
    id: "L9920005663",
    name: "Braves Avenue FSU - 05663",
    location: { city: "Atlanta", state: "GA" },
    address: "755 Battery Ave SE, Atlanta, GA 30339",
    type: "New Restaurant",
    dealType: "CP+U",
    status: "Close Commence",
    scope: "New FSU Construction",
    size: "5,000 sqft",
    projectedConstruction: "2024-09-15",
    projectedOpen: "2025-07",
    targetIRR: "22.9%",
    hasDCWB: true,
    hasPCR: true,
    pdl: 'Marcus Allen',
    preConLead: 'Olivia Scott'
  },
  {
    id: "L9920005123",
    name: "McDonough DTO - 05123",
    location: { city: "McDonough", state: "GA" },
    address: "530 Industrial Blvd, McDonough, GA 30253",
    type: "New Restaurant",
    dealType: "As Is",
    status: "Under Contract",
    scope: "New DTO Construction",
    size: "3,000 sqft",
    projectedConstruction: "2024-06-15",
    projectedOpen: "2025-04",
    targetIRR: "24.7%",
    hasDCWB: true,
    hasPCR: false,
    pdl: 'Rachel Adams',
    preConLead: 'Steven White'
  },
  {
    id: 'L99-2024-156',
    name: 'Alpharetta FSU',
    location: { city: 'Alpharetta', state: 'GA' },
    address: '12345 North Point Pkwy, Alpharetta, GA 30009',
    type: 'New Restaurant',
    dealType: 'AS+D',
    status: 'Under Contract',
    scope: 'New FSU Construction',
    size: '4,800 sq ft',
    projectedConstruction: '2024-01-15',
    projectedOpen: '2025-08',
    targetIRR: '15.2%',
    hasDCWB: true,
    hasPCR: false,
    pdl: 'Jessica Morgan',
    preConLead: 'Brian Lee'
  }
];

// Mock data for development
const mockDCWBData = {
  lastUpdated: "2024-02-15T14:30:00",
  updatedBy: "Ethan Kimbrough",
  version: "1.0",
  status: "In Progress",
  categories: [
    {
      name: "Major Costs",
      total: 1323000,
      items: [
        { name: "Building Cost", amount: 870000 },
        { name: "Site Costs", amount: 145000 },
        { name: "Equipment", amount: 220000 },
        { name: "Furniture & Millwork", amount: 88000 }
      ]
    },
    {
      name: "Engineering",
      total: 104500,
      items: [
        { name: "Arch. Engineer", amount: 52000 },
        { name: "Civil Engineer", amount: 40000 },
        { name: "Geotech/Soils", amount: 12500 }
      ]
    },
    {
      name: "Change Orders",
      total: 27500,
      items: [
        { name: "Building COs", amount: 10000 },
        { name: "Site COs", amount: 10500 },
        { name: "Misc. COs", amount: 7000 }
      ]
    },
    {
      name: "Other Costs",
      total: 189600,
      items: [
        { name: "Development PM", amount: 61000 },
        { name: "PSP Management", amount: 5000 },
        { name: "Permit Fees", amount: 9500 },
        { name: "Permit Expediting", amount: 6800 },
        { name: "DT Canopies", amount: 14000 },
        { name: "Landscaping", amount: 21000 },
        { name: "Playground", amount: 36000 },
        { name: "DC Costs/Flagpole/Signage", amount: 26000 },
        { name: "Misc. Costs", amount: 4300 }
      ]
    }
  ],
  totalProjectCost: 1644600
};

// Simulated delay for mock API calls
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Get all projects
export const getProjects = async () => {
  try {
    // Always use mock data for now
    await delay(500); // Reduced delay for better UX
    return { data: mockProjects };
  } catch (error) {
    throw new Error('Failed to fetch projects: ' + error.message);
  }
};

// Import a project by ID
export const importProject = async (projectId) => {
  try {
    // Always use mock response
    await delay(500);
    return {
      data: {
        success: true,
        message: `Project ${projectId} imported successfully`,
      }
    };
  } catch (error) {
    throw new Error('Failed to import project: ' + error.message);
  }
};

// Get available states for filtering
export const getStates = () => {
  const states = [...new Set(mockProjects.map(project => project.location.state))];
  return states.sort();
};

// Get project types for filtering
export const getProjectTypes = () => {
  const types = [...new Set(mockProjects.map(project => project.type))];
  return types.sort();
};

// Get deal types for filtering
export const getDealTypes = () => {
  const types = [...new Set(mockProjects.map(project => project.dealType))];
  return types.sort();
};

// Get a single project by ID
export const getProject = async (projectId) => {
  try {
    await delay(300);
    const project = mockProjects.find(p => p.id === projectId);
    if (!project) {
      throw new Error('Project not found');
    }
    return { data: project };
  } catch (error) {
    throw new Error('Failed to fetch project: ' + error.message);
  }
}; 