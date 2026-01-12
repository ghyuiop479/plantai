# PlantAI Deployment Guide - Render (Frontend + Backend)

## 🚀 **Deploying to Render with Roboflow Integration**

### 📋 **Prerequisites**

1. **Roboflow Model**: Your model training should be complete
2. **Render Account**: Sign up at [render.com](https://render.com)
3. **GitHub Repository**: Code should be pushed to GitHub
4. **Environment Variables**: Roboflow API keys and other secrets

### 🏗️ **Project Structure for Render Deployment**

```
plant-ai-system/
├── frontend/                 # React frontend (current src/)
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── build/               # Production build
├── backend/                 # Node.js backend
│   ├── server.js
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   └── package.json
├── package.json             # Root package.json
├── render.yaml             # Render configuration
└── README.md
```

### 📦 **Step 1: Create Root Package.json**

Create a root `package.json` for managing both frontend and backend:

```json
{
  "name": "plant-ai-system",
  "version": "1.0.0",
  "description": "AI-Powered Plant Monitoring System",
  "scripts": {
    "dev": "concurrently \"npm run server\" \"npm run client\"",
    "server": "cd backend && npm run dev",
    "client": "cd frontend && npm start",
    "build": "cd frontend && npm run build",
    "start": "cd backend && npm start",
    "install-deps": "npm install && cd frontend && npm install && cd ../backend && npm install"
  },
  "dependencies": {
    "concurrently": "^7.6.0"
  }
}
```

### 🔧 **Step 2: Backend Setup for Roboflow**

Create `backend/package.json`:

```json
{
  "name": "plant-ai-backend",
  "version": "1.0.0",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1",
    "multer": "^1.4.5-lts.1",
    "axios": "^1.5.0",
    "mongoose": "^7.5.0",
    "socket.io": "^4.7.2",
    "helmet": "^7.0.0",
    "express-rate-limit": "^6.10.0"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

### 🤖 **Step 3: Roboflow Integration Code**

Create `backend/services/roboflowService.js`:

```javascript
const axios = require('axios');

class RoboflowService {
  constructor() {
    this.apiKey = process.env.ROBOFLOW_API_KEY;
    this.modelEndpoint = process.env.ROBOFLOW_MODEL_ENDPOINT;
    this.projectId = process.env.ROBOFLOW_PROJECT_ID;
    this.modelVersion = process.env.ROBOFLOW_MODEL_VERSION;
  }

  async analyzeImage(imageBuffer) {
    try {
      const base64Image = imageBuffer.toString('base64');
      
      const response = await axios({
        method: 'POST',
        url: `https://detect.roboflow.com/${this.projectId}/${this.modelVersion}`,
        params: {
          api_key: this.apiKey,
          confidence: 0.5,
          overlap: 0.5
        },
        data: base64Image,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      });

      return this.processRoboflowResponse(response.data);
    } catch (error) {
      console.error('Roboflow API Error:', error);
      throw new Error('Failed to analyze image with AI model');
    }
  }

  processRoboflowResponse(data) {
    // Process Roboflow response and return structured data
    const predictions = data.predictions || [];
    
    if (predictions.length === 0) {
      return {
        healthStatus: 'Healthy',
        confidence: 85,
        disease: null,
        suggestions: ['Plant appears healthy', 'Continue current care routine']
      };
    }

    // Process disease detection results
    const topPrediction = predictions[0];
    return {
      healthStatus: topPrediction.class === 'healthy' ? 'Healthy' : 'Disease Detected',
      confidence: Math.round(topPrediction.confidence * 100),
      disease: topPrediction.class !== 'healthy' ? topPrediction.class : null,
      suggestions: this.generateSuggestions(topPrediction.class)
    };
  }

  generateSuggestions(diseaseClass) {
    const suggestions = {
      'healthy': ['Continue current care routine', 'Monitor regularly'],
      'leaf_spot': ['Remove affected leaves', 'Improve air circulation', 'Apply fungicide'],
      'powdery_mildew': ['Increase air circulation', 'Reduce humidity', 'Apply appropriate treatment'],
      'rust': ['Remove infected leaves', 'Avoid overhead watering', 'Apply copper fungicide']
    };

    return suggestions[diseaseClass] || ['Consult plant care specialist', 'Monitor closely'];
  }
}

module.exports = RoboflowService;
```

### 🌐 **Step 4: Express Server Setup**

Create `backend/server.js`:

```javascript
const express = require('express');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const RoboflowService = require('./services/roboflowService');

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Roboflow service
const roboflowService = new RoboflowService();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Multer for file uploads
const upload = multer({
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Serve static files from React build
app.use(express.static(path.join(__dirname, '../frontend/build')));

// API Routes
app.post('/api/plant-health/analyze', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    const analysis = await roboflowService.analyzeImage(req.file.buffer);
    res.json(analysis);
  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Failed to analyze image' });
  }
});

// Mock API endpoints for other features
app.get('/api/dashboard', (req, res) => {
  res.json({
    moistureData: [],
    stats: [],
    systemStatus: [],
    recentActivity: []
  });
});

app.get('/api/alerts', (req, res) => {
  res.json([]);
});

app.get('/api/settings', (req, res) => {
  res.json({
    moistureThreshold: 60,
    autoWatering: true,
    temperatureAlert: 30
  });
});

// Catch all handler: send back React's index.html file
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### 🔐 **Step 5: Environment Variables**

Create `backend/.env.example`:

```env
# Roboflow Configuration
ROBOFLOW_API_KEY=your_roboflow_api_key_here
ROBOFLOW_PROJECT_ID=your_project_id
ROBOFLOW_MODEL_VERSION=1
ROBOFLOW_MODEL_ENDPOINT=your_model_endpoint

# Server Configuration
PORT=5000
NODE_ENV=production

# Database (if using)
MONGODB_URI=your_mongodb_connection_string

# Other API Keys
JWT_SECRET=your_jwt_secret_here
```

### 📋 **Step 6: Render Configuration**

Create `render.yaml`:

```yaml
services:
  - type: web
    name: plant-ai-system
    env: node
    plan: free
    buildCommand: npm run install-deps && npm run build
    startCommand: npm start
    envVars:
      - key: NODE_ENV
        value: production
      - key: ROBOFLOW_API_KEY
        sync: false
      - key: ROBOFLOW_PROJECT_ID
        sync: false
      - key: ROBOFLOW_MODEL_VERSION
        sync: false
```

### 🚀 **Step 7: Deployment Steps**

1. **Prepare Repository Structure**:
   ```bash
   mkdir frontend backend
   mv src public package.json frontend/
   # Create backend files as shown above
   ```

2. **Update Frontend Package.json**:
   ```json
   {
     "name": "plant-ai-frontend",
     "homepage": ".",
     "proxy": "http://localhost:5000"
   }
   ```

3. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Prepare for Render deployment"
   git push origin main
   ```

4. **Deploy on Render**:
   - Connect your GitHub repository
   - Set environment variables in Render dashboard
   - Deploy!

### 🔧 **Step 8: Frontend API Integration**

Update your frontend API calls to use relative URLs:

```javascript
// src/services/api.js
const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? '' 
  : 'http://localhost:5000';

export const analyzeImage = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  
  const response = await fetch(`${API_BASE_URL}/api/plant-health/analyze`, {
    method: 'POST',
    body: formData
  });
  
  return response.json();
};
```

### 📊 **Step 9: Roboflow Model Integration**

Once your model training is complete:

1. **Get Model Details** from Roboflow dashboard
2. **Update Environment Variables** with your model endpoint
3. **Test API Integration** with sample images
4. **Deploy Updated Code** to Render

### 🎯 **Benefits of This Setup**

- **Single Deployment**: Frontend and backend in one Render service
- **Cost Effective**: Free tier friendly
- **Roboflow Ready**: Easy integration with your trained model
- **Production Ready**: Includes security, rate limiting, error handling
- **Scalable**: Easy to upgrade Render plan as needed

### 📝 **Next Steps**

1. Restructure your current code into frontend/backend folders
2. Set up the backend with Roboflow integration
3. Configure environment variables
4. Test locally before deploying
5. Deploy to Render once your model training is complete

Would you like me to help you with any specific part of this deployment setup?