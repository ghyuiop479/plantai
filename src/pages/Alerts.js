import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, 
  Filter,
  Clock
} from 'lucide-react';

const Alerts = () => {
  const [filter, setFilter] = useState('all');

  // TODO: Replace with actual API integration
  // const [alerts, setAlerts] = useState([]);
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   fetchAlerts();
  // }, []);

  // const fetchAlerts = async () => {
  //   try {
  //     const response = await fetch('/api/alerts');
  //     const data = await response.json();
  //     setAlerts(data);
  //     setLoading(false);
  //   } catch (error) {
  //     console.error('Error fetching alerts:', error);
  //     setLoading(false);
  //   }
  // };

  const alerts = [
    // Alerts will be populated from API
  ];

  const getAlertStyle = (type, resolved) => {
    if (resolved) {
      return 'bg-sage-50 border-sage-200';
    }
    
    switch (type) {
      case 'critical':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'info':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-sage-50 border-sage-200';
    }
  };

  const getIconStyle = (type, resolved) => {
    if (resolved) {
      return 'text-sage-600 bg-sage-100';
    }
    
    switch (type) {
      case 'critical':
        return 'text-red-600 bg-red-100';
      case 'warning':
        return 'text-yellow-600 bg-yellow-100';
      case 'info':
        return 'text-blue-600 bg-blue-100';
      default:
        return 'text-sage-600 bg-sage-100';
    }
  };

  const getSeverityBadge = (severity, resolved) => {
    if (resolved) {
      return 'bg-sage-100 text-sage-700';
    }
    
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'low':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-sage-100 text-sage-700';
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    if (filter === 'all') return true;
    if (filter === 'active') return !alert.resolved;
    if (filter === 'resolved') return alert.resolved;
    return alert.type === filter;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-sage-800">Alerts & Notifications</h1>
          <p className="text-sage-600 mt-1">
            Monitor system alerts and plant health notifications
          </p>
        </div>
        
        <div className="flex items-center space-x-2 card px-4 py-2">
          <Bell className="w-4 h-4 text-primary-500" />
          <span className="text-sm font-medium text-sage-700">Active Alerts:</span>
          <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs font-bold rounded-full">
            0
          </span>
        </div>
      </div>

      {/* Alert Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Alerts', count: 0, color: 'sage' },
          { label: 'Active', count: 0, color: 'red' },
          { label: 'Resolved', count: 0, color: 'primary' },
          { label: 'Critical', count: 0, color: 'yellow' }
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="card p-4 text-center"
          >
            <p className="text-2xl font-bold text-sage-800">{stat.count}</p>
            <p className="text-sm text-sage-600">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="card p-4"
      >
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-sage-600" />
            <span className="text-sm font-medium text-sage-700">Filter:</span>
          </div>
          
          <div className="flex space-x-2">
            {[
              { key: 'all', label: 'All' },
              { key: 'active', label: 'Active' },
              { key: 'resolved', label: 'Resolved' },
              { key: 'critical', label: 'Critical' },
              { key: 'warning', label: 'Warning' },
              { key: 'info', label: 'Info' }
            ].map((filterOption) => (
              <button
                key={filterOption.key}
                onClick={() => setFilter(filterOption.key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  filter === filterOption.key
                    ? 'bg-primary-500 text-white'
                    : 'bg-sage-100 text-sage-700 hover:bg-sage-200'
                }`}
              >
                {filterOption.label}
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Alerts List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="space-y-4"
      >
        {filteredAlerts.map((alert, index) => {
          const Icon = alert.icon;
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`border rounded-2xl p-6 transition-all duration-200 hover:shadow-md ${getAlertStyle(alert.type, alert.resolved)}`}
            >
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${getIconStyle(alert.type, alert.resolved)}`}>
                  <Icon className="w-6 h-6" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className={`font-semibold ${alert.resolved ? 'text-sage-700' : 'text-sage-800'}`}>
                      {alert.title}
                    </h3>
                    <div className="flex items-center space-x-2 ml-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getSeverityBadge(alert.severity, alert.resolved)}`}>
                        {alert.severity.toUpperCase()}
                      </span>
                      {alert.resolved && (
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary-100 text-primary-700">
                          RESOLVED
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <p className={`text-sm mb-3 ${alert.resolved ? 'text-sage-600' : 'text-sage-700'}`}>
                    {alert.message}
                  </p>
                  
                  <div className="flex items-center space-x-2 text-xs text-sage-500">
                    <Clock className="w-3 h-3" />
                    <span>{alert.timestamp}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {filteredAlerts.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card p-12 text-center"
        >
          <div className="w-16 h-16 bg-sage-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Bell className="w-8 h-8 text-sage-400" />
          </div>
          <h3 className="text-lg font-semibold text-sage-800 mb-2">No alerts available</h3>
          <p className="text-sage-600">System is running smoothly. Alerts will appear here when needed.</p>
        </motion.div>
      )}
    </div>
  );
};

export default Alerts;