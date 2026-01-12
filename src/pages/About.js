import React from 'react';
import { motion } from 'framer-motion';
import { 
  Droplets, 
  Wifi, 
  Smartphone, 
  Cloud, 
  Shield, 
  Brain, 
  Activity, 
  ArrowRight,
  CheckCircle,
  Star,
  Quote,
  Code,
  Database
} from 'lucide-react';

const About = () => {
  const howItWorksSteps = [
    {
      step: 1,
      title: 'Sensor Data Collection',
      description: 'Advanced IoT sensors continuously monitor soil moisture, temperature, humidity, and light levels in real-time.',
      icon: Activity,
      details: [
        'Capacitive soil moisture sensors for accurate readings',
        'DHT22 temperature and humidity sensors',
        'Light intensity sensors for optimal growth conditions',
        'pH sensors for soil acidity monitoring'
      ]
    },
    {
      step: 2,
      title: 'AI-Powered Analysis',
      description: 'Machine learning algorithms process sensor data and camera images to assess plant health and predict needs.',
      icon: Brain,
      details: [
        'Computer vision for disease detection',
        'Predictive analytics for watering schedules',
        'Pattern recognition for growth optimization',
        'Anomaly detection for early problem identification'
      ]
    },
    {
      step: 3,
      title: 'Automated Response',
      description: 'Smart irrigation system automatically waters plants based on AI recommendations and environmental conditions.',
      icon: Droplets,
      details: [
        'Precision water delivery system',
        'Weather-aware watering schedules',
        'Customizable moisture thresholds',
        'Emergency override capabilities'
      ]
    },
    {
      step: 4,
      title: 'Real-Time Monitoring',
      description: 'Cloud-based dashboard provides instant access to plant data, alerts, and system status from anywhere.',
      icon: Cloud,
      details: [
        'Live data streaming and visualization',
        'Mobile and web dashboard access',
        'Instant alert notifications',
        'Historical data analysis and trends'
      ]
    }
  ];

  const futureDevelopments = [
    {
      title: 'Advanced AI Models',
      description: 'Enhanced machine learning algorithms for more accurate disease detection and growth prediction.',
      icon: Brain,
      timeline: 'Q2 2024',
      features: [
        'Deep learning plant disease classification',
        'Growth stage prediction models',
        'Yield optimization algorithms',
        'Multi-plant ecosystem analysis'
      ]
    },
    {
      title: 'IoT Ecosystem Expansion',
      description: 'Integration with additional smart home devices and environmental control systems.',
      icon: Wifi,
      timeline: 'Q3 2024',
      features: [
        'Smart greenhouse integration',
        'Weather station connectivity',
        'Automated lighting systems',
        'Climate control synchronization'
      ]
    },
    {
      title: 'Mobile Application',
      description: 'Native mobile apps for iOS and Android with advanced features and offline capabilities.',
      icon: Smartphone,
      timeline: 'Q4 2024',
      features: [
        'Push notifications and alerts',
        'Offline data synchronization',
        'Camera-based plant scanning',
        'Social sharing and community features'
      ]
    },
    {
      title: 'Blockchain Integration',
      description: 'Secure, decentralized data storage and plant care certification system.',
      icon: Shield,
      timeline: 'Q1 2025',
      features: [
        'Immutable plant care records',
        'Organic certification tracking',
        'Supply chain transparency',
        'Decentralized data ownership'
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <h1 className="text-3xl lg:text-4xl font-bold text-sage-800 mb-4">
          About PlantAI
        </h1>
        <p className="text-lg text-sage-600 max-w-3xl mx-auto leading-relaxed">
          PlantAI is a revolutionary smart plant monitoring system that combines IoT sensors, 
          artificial intelligence, and automated irrigation to create the perfect growing 
          environment for your plants. Our mission is to make plant care accessible, 
          efficient, and successful for everyone.
        </p>
      </motion.div>

      {/* How It Works Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="card p-8"
      >
        <div className="text-center mb-12">
          <h2 className="text-2xl lg:text-3xl font-bold text-sage-800 mb-4">
            How PlantAI Works
          </h2>
          <p className="text-sage-600 max-w-2xl mx-auto">
            Our intelligent system operates through four key stages, creating a seamless 
            plant care experience powered by cutting-edge technology.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          {howItWorksSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.step}
                variants={itemVariants}
                className="flex flex-col lg:flex-row items-start space-y-4 lg:space-y-0 lg:space-x-8 p-6 bg-sage-50 rounded-2xl"
              >
                <div className="flex items-center space-x-4 lg:flex-col lg:space-x-0 lg:space-y-4 lg:text-center flex-shrink-0">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold text-sm lg:mt-2">
                    {step.step}
                  </div>
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-sage-800 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sage-600 mb-4 leading-relaxed">
                    {step.description}
                  </p>
                  <div className="grid md:grid-cols-2 gap-2">
                    {step.details.map((detail, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0" />
                        <span className="text-sm text-sage-700">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.section>

      {/* Future Development */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="card p-8"
      >
        <div className="text-center mb-12">
          <h2 className="text-2xl lg:text-3xl font-bold text-sage-800 mb-4">
            Future Development Roadmap
          </h2>
          <p className="text-sage-600 max-w-2xl mx-auto">
            Our vision extends beyond current capabilities. Here's what's coming next 
            to revolutionize plant care technology.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-8"
        >
          {futureDevelopments.map((development, index) => {
            const Icon = development.icon;
            return (
              <motion.div
                key={development.title}
                variants={itemVariants}
                className="p-6 border border-sage-200 rounded-2xl hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-sage-800">{development.title}</h3>
                      <span className="text-xs font-medium text-primary-600 bg-primary-100 px-2 py-1 rounded-full">
                        {development.timeline}
                      </span>
                    </div>
                    <p className="text-sage-600 text-sm mb-4">{development.description}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  {development.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <ArrowRight className="w-3 h-3 text-primary-500 flex-shrink-0" />
                      <span className="text-sm text-sage-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.section>

      {/* Developer Testimonial */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="card p-8"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-sage-800 mb-4">
            Developer Insight
          </h2>
          <p className="text-sage-600">
            Hear from our lead developer about the technical excellence behind PlantAI.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative p-8 lg:p-12 bg-gradient-to-br from-primary-50 to-sage-50 rounded-2xl">
            {/* Quote Icon */}
            <div className="absolute top-6 right-6 w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
              <Quote className="w-6 h-6 text-primary-600" />
            </div>

            {/* Rating */}
            <div className="flex items-center justify-center space-x-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>

            {/* Testimonial Content */}
            <blockquote className="text-lg text-sage-700 mb-8 leading-relaxed italic text-center">
              "Building PlantAI has been an incredible journey combining my passion for both frontend 
              and backend development. The seamless integration between React's responsive UI and our 
              robust Node.js backend creates an exceptional user experience. The real-time data flow 
              from IoT sensors through our API to the dashboard showcases the power of modern full-stack 
              development. This system represents the perfect harmony between elegant design and 
              sophisticated engineering."
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-center space-x-6">
              <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">AK</span>
              </div>
              <div className="text-center lg:text-left">
                <h4 className="font-bold text-xl text-sage-800 mb-1">
                  Ashwin Karthik
                </h4>
                <p className="text-sage-600 mb-1">
                  Lead Full Stack Developer
                </p>
                <div className="flex items-center justify-center lg:justify-start space-x-4 text-sm">
                  <div className="flex items-center space-x-1">
                    <Code className="w-4 h-4 text-primary-600" />
                    <span className="text-primary-600 font-medium">Frontend Expert</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Database className="w-4 h-4 text-primary-600" />
                    <span className="text-primary-600 font-medium">Backend Specialist</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default About;