import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight,
  Leaf,
  Camera
} from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-50 via-primary-50 to-earth-50">
      {/* Navigation */}
      <nav className="glass border-b border-white/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-sage-800">PlantAI</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link to="/about" className="text-sage-700 hover:text-sage-800 font-medium transition-colors">
                About
              </Link>
              <Link to="/dashboard" className="btn-secondary">
                Dashboard
              </Link>
              <Link to="/plants" className="btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold text-sage-800 leading-tight">
                Smart AI-Powered
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-600">
                  Plant Monitoring
                </span>
                & Auto-Watering System
              </h1>
              
              <p className="text-lg text-sage-600 mt-6 leading-relaxed max-w-3xl mx-auto">
                Revolutionize your gardening with our intelligent IoT system that combines 
                AI-powered plant health analysis, automated watering, and real-time monitoring 
                to keep your plants thriving.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
                <Link to="/dashboard" className="btn-primary flex items-center justify-center space-x-2">
                  <span>View Dashboard</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link to="/plants" className="btn-secondary flex items-center justify-center space-x-2">
                  <Camera className="w-5 h-5" />
                  <span>Upload Plant Image</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;