# PlantAI - Smart Plant Monitoring System

A professional, modern React frontend for an AI-Powered Self-Watering and Plant Health Monitoring System.

## Features

### 🌱 Landing Page
- Hero section with animated visuals
- Feature showcase cards
- Call-to-action buttons
- Responsive design with glassmorphism effects

### 📊 Dashboard
- Real-time soil moisture monitoring interface
- Temperature and humidity tracking display
- Water pump status indicators
- Interactive charts ready for data integration
- System status overview
- Recent activity timeline

### 🔍 Plant Health Analysis
- Drag & drop image upload interface
- AI-powered plant disease detection (ready for API)
- Health status display framework
- Treatment recommendations section
- Analysis history interface

### 🚨 Alerts & Notifications
- Categorized alert system
- Severity badges and filtering
- Real-time status updates interface
- Timestamped activity logs

### ⚙️ Settings
- Moisture threshold controls
- Auto-watering configuration
- Temperature/humidity alerts
- Notification preferences
- System information display

## Tech Stack

- **React 18** - Modern React with hooks
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Recharts** - Interactive data visualization
- **Lucide React** - Beautiful icons

## Design System

### Color Palette
- **Primary Green**: `#22c55e` (Plant/nature theme)
- **Earth Tones**: Warm browns and oranges
- **Sage**: Muted greens for backgrounds
- **Glassmorphism**: Semi-transparent cards with backdrop blur

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Gradient backgrounds with hover effects
- **Navigation**: Sidebar with active states
- **Animations**: Smooth transitions and micro-interactions

## Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   └── Layout.js          # Main layout with sidebar
├── pages/
│   ├── LandingPage.js     # Hero and features
│   ├── Dashboard.js       # Main monitoring dashboard
│   ├── PlantHealth.js     # AI analysis interface
│   ├── Alerts.js          # Notifications center
│   ├── About.js           # System overview and developer info
│   └── Settings.js        # Configuration panel
├── App.js                 # Router setup
├── index.js              # React entry point
└── index.css             # Tailwind and custom styles
```

## Key Features

### Responsive Design
- Mobile-first approach
- Collapsible sidebar navigation
- Adaptive grid layouts
- Touch-friendly interactions

### Accessibility
- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- High contrast color ratios

### Performance
- Optimized animations with Framer Motion
- Lazy loading for images
- Efficient re-renders with React hooks
- Production-ready build optimization

## API Integration

The frontend is ready for backend integration. See `API_INTEGRATION.md` for detailed endpoint specifications and integration instructions.

## Customization

### Colors
Modify the color palette in `tailwind.config.js`:

```javascript
colors: {
  primary: { /* Green shades */ },
  earth: { /* Brown/orange shades */ },
  sage: { /* Muted green shades */ }
}
```

### Components
All components use Tailwind utility classes for easy customization. Key component classes are defined in `src/index.css`.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - feel free to use this project for your own plant monitoring systems!