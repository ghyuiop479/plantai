# API Integration Guide

This document outlines the API endpoints needed to integrate the PlantAI frontend with your backend system.

## Required API Endpoints

### 1. Dashboard Data
**GET** `/api/dashboard`

Response:
```json
{
  "moistureData": [
    { "time": "00:00", "moisture": 65 },
    { "time": "04:00", "moisture": 62 }
  ],
  "stats": [
    {
      "title": "Soil Moisture",
      "value": "68%",
      "status": "optimal",
      "change": "+2%"
    }
  ],
  "systemStatus": [
    {
      "component": "Water Pump",
      "status": "active",
      "icon": "droplets"
    }
  ],
  "recentActivity": [
    {
      "time": "2 hours ago",
      "action": "Auto-watering completed",
      "status": "success"
    }
  ]
}
```

### 2. Plant Health Analysis
**POST** `/api/plant-health/analyze`

Request: FormData with image file

Response:
```json
{
  "healthStatus": "Healthy",
  "confidence": 94,
  "disease": null,
  "suggestions": [
    "Continue current watering schedule",
    "Ensure adequate sunlight (6-8 hours daily)"
  ],
  "details": {
    "leafColor": "Vibrant Green",
    "leafTexture": "Smooth",
    "growthPattern": "Normal",
    "pestSigns": "None detected"
  }
}
```

**GET** `/api/plant-health/history`

Response:
```json
[
  {
    "id": 1,
    "date": "2024-01-12T10:30:00Z",
    "status": "Healthy",
    "confidence": 94,
    "imageUrl": "/uploads/analysis-1.jpg"
  }
]
```

### 3. Alerts Management
**GET** `/api/alerts`

Response:
```json
[
  {
    "id": 1,
    "type": "warning",
    "title": "Low Water Reservoir",
    "message": "Water level is below 20%",
    "timestamp": "2024-01-12T10:30:00Z",
    "severity": "medium",
    "resolved": false
  }
]
```

### 4. Settings Management
**GET** `/api/settings`

Response:
```json
{
  "moistureThreshold": 60,
  "autoWatering": true,
  "temperatureAlert": 30,
  "humidityAlert": 80,
  "wateringSchedule": "auto",
  "notifications": {
    "email": true,
    "push": true,
    "sms": false
  }
}
```

**PUT** `/api/settings`

Request: Same structure as GET response

### 5. System Information
**GET** `/api/system/info`

Response:
```json
{
  "firmwareVersion": "2.1.3",
  "deviceId": "PLT-001-2024",
  "lastSync": "2024-01-12T10:30:00Z",
  "uptime": "15 days"
}
```

## Frontend Integration Points

### Files to Update:

1. **src/pages/Dashboard.js**
   - Uncomment useEffect and API calls
   - Replace mock data with state variables

2. **src/pages/PlantHealth.js**
   - Update analyzeImage function with actual API call
   - Add analysis history fetching

3. **src/pages/Alerts.js**
   - Add alerts fetching from API
   - Implement real-time updates

4. **src/pages/Settings.js**
   - Add settings loading and saving
   - Implement system info fetching

### Environment Variables

Create `.env` file:
```
REACT_APP_API_BASE_URL=http://localhost:8000/api
```

### Example API Service

Create `src/services/api.js`:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

export const apiService = {
  async get(endpoint) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`);
    return response.json();
  },
  
  async post(endpoint, data) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }
};
```

## Real-time Updates

Consider implementing WebSocket connections for:
- Live sensor data updates
- Real-time alerts
- System status changes

Example WebSocket integration:
```javascript
useEffect(() => {
  const ws = new WebSocket('ws://localhost:8000/ws');
  
  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    // Update state based on real-time data
  };
  
  return () => ws.close();
}, []);
```

## Error Handling

Implement proper error handling for all API calls:
```javascript
try {
  const data = await apiService.get('/dashboard');
  setDashboardData(data);
} catch (error) {
  console.error('Failed to fetch dashboard data:', error);
  // Show error toast to user
}
```