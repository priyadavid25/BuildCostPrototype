# Build Cost Prototype

A React-based project management application for tracking construction project costs and comparable efforts.

## Features

### 📊 Project Dashboard
- Project list with search and filtering capabilities
- Project import functionality with key member assignments
- Quick overview of active projects

### 🏗️ Project Details
- **Overview Tab**: Editable project information and additional details
- **Comparable Efforts Tab**: Interactive cost analysis with recommended costs sidebar
  - Major Costs, Engineering, Change Orders, and Other Costs sections
  - Dynamic parameter filtering and restaurant comparisons
  - Version history tracking
  - Cost bucket analysis with calculation tooltips
- **Estimates Tab**: Deal Cost Workbook (DCWB) and PCR management
  - Zero-state handling for both DCWB and PCR
  - Modal-based creation workflows
- **Documents Tab**: File upload with automatic type detection
- **Timeline & Activity**: Project tracking with comment filtering

### 💡 Key Capabilities
- Editable project fields with save/cancel functionality
- Document upload with file type auto-detection
- Comparable restaurant data analysis
- Cost recommendations with detailed calculation logic
- Activity history with comment-only filtering
- Responsive Material-UI design

## Technology Stack

- **Frontend**: React 18 with functional components and hooks
- **UI Framework**: Material-UI (MUI) v5
- **State Management**: React useState and useEffect
- **Styling**: Material-UI sx prop and custom theming
- **File Handling**: Native browser File API
- **Data**: Mock data for development and prototyping

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/priyadavid25/BuildCostPrototype.git
cd BuildCostPrototype
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/          # Reusable React components
├── pages/              # Main application pages
│   ├── Dashboard.js    # Main dashboard
│   ├── ProjectList.js  # Project listing and import
│   ├── ProjectDetails.js # Detailed project view
│   ├── Reports.js      # Reporting functionality
│   ├── Settings.js     # Application settings
│   └── Help.js         # Help documentation
├── api/                # API layer and mock data
└── App.js              # Main application component
```

## Key Features Implementation

### Comparable Efforts
- Interactive sidebar with cost categories
- Dynamic parameter filtering based on selections
- Restaurant comparison tables with cost bucket analysis
- Calculation tooltips for recommended amounts

### Document Management
- Drag-and-drop file upload
- Automatic file type detection from extensions
- Document table with uploader and date tracking

### Project Editing
- In-place editing for project information
- Save/Cancel functionality with state management
- Form validation and error handling

## Development Notes

- Uses Material-UI for consistent design system
- Mock data provides realistic development environment
- Responsive design adapts to different screen sizes
- ESLint warnings present but don't affect functionality

## Contributing

This is a prototype project. For any questions or suggestions, please contact the development team.

## License

This project is proprietary and confidential.
