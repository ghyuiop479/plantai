import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import PlantHealth from './pages/PlantHealth';
import Alerts from './pages/Alerts';
import Settings from './pages/Settings';
import About from './pages/About';
import Layout from './components/Layout';

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
          <Route path="/plants" element={<Layout><PlantHealth /></Layout>} />
          <Route path="/alerts" element={<Layout><Alerts /></Layout>} />
          <Route path="/settings" element={<Layout><Settings /></Layout>} />
          <Route path="/about" element={<Layout><About /></Layout>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;