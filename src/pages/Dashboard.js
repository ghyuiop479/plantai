import React from 'react';
import { motion } from 'framer-motion';
import { 
  Droplets, 
  Thermometer, 
  Activity, 
  Clock,
  Power,
  TrendingUp
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  // TODO: Replace with actual API calls
  // const [moistureData, setMoistureData] = useState([]);
  // const [stats, setStats] = useState([]);
  // const [systemStatus, setSystemStatus] = useState([]);
  // const [recentActivity, setRecentActivity] = useState([]);

  // useEffect(() => {
  //   fetchDashboardData();
  // }, []);

  // const fetchDashboardData = async () => {
  //   try {
  //     const response = await fetch('/api/dashboard');
  //     const data = await response.json();
  //     setMoistureData(data.moistureData);
  //     setStats(data.stats);
  //     setSystemStatus(data.systemStatus);
  //     setRecentActivity(data.recentActivity);
  //   } catch (error) {
  //     console.error('Error fetching dashboard data:', error);
  //   }
  // };

  // Data will be fetched from API
  const moistureData = [];

  const stats = [
    {
      title: 'Soil Moisture',
      value: '--',
      icon: Droplets,
      color: 'primary',
      status: 'loading',
      change: '--'
    },
    {
      title: 'Temperature',
      value: '--',
      icon: Thermometer,
      color: 'earth',
      status: 'loading',
      change: '--'
    },
    {
      title: 'Humidity',
      value: '--',
      icon: Activity,
      color: 'sage',
      status: 'loading',
      change: '--'
    },
    {
      title: 'Last Watered',
      value: '--',
      icon: Clock,
      color: 'primary',
      status: 'loading',
      change: '--'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'optimal': return 'text-primary-600 bg-primary-100';
      case 'good': return 'text-earth-600 bg-earth-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'critical': return 'text-red-600 bg-red-100';
      default: return 'text-sage-600 bg-sage-100';
    }
  };

  const getIconColor = (color) => {
    switch (color) {
      case 'primary': return 'text-primary-600 bg-primary-100';
      case 'earth': return 'text-earth-600 bg-earth-100';
      case 'sage': return 'text-sage-600 bg-sage-100';
      default: return 'text-primary-600 bg-primary-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-sage-800">Dashboard</h1>
          <p className="text-sage-600 mt-1">Monitor your plant's health and system status</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 card px-4 py-2">
            <Power className="w-4 h-4 text-primary-500" />
            <span className="text-sm font-medium text-sage-700">Pump Status</span>
            <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full">
              AUTO
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card p-6 hover:scale-105 transition-transform duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getIconColor(stat.color)}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(stat.status)}`}>
                  {stat.status}
                </span>
              </div>
              
              <div className="space-y-1">
                <p className="text-sm font-medium text-sage-600">{stat.title}</p>
                <p className="text-2xl font-bold text-sage-800">{stat.value}</p>
                <div className="flex items-center space-x-1">
                  <TrendingUp className="w-3 h-3 text-primary-500" />
                  <span className="text-xs text-sage-500">{stat.change} from yesterday</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts and Status */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Moisture Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="lg:col-span-2 card p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-sage-800">Soil Moisture Levels</h3>
            <div className="flex items-center space-x-2 text-sm text-sage-600">
              <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
              <span>Last 24 hours</span>
            </div>
          </div>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={moistureData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="time" 
                  stroke="#6b7280"
                  fontSize={12}
                />
                <YAxis 
                  stroke="#6b7280"
                  fontSize={12}
                  domain={[40, 80]}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
                  }}
                />
                {moistureData.length > 0 && (
                  <Line 
                    type="monotone" 
                    dataKey="moisture" 
                    stroke="#22c55e" 
                    strokeWidth={3}
                    dot={{ fill: '#22c55e', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: '#22c55e', strokeWidth: 2 }}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
            {moistureData.length === 0 && (
              <div className="flex items-center justify-center h-full">
                <p className="text-sage-500">No data available</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* System Status */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="card p-6"
        >
          <h3 className="text-lg font-semibold text-sage-800 mb-6">System Status</h3>
          
          <div className="space-y-4">
            {/* System status will be populated from API */}
            <div className="text-center py-8">
              <p className="text-sage-500">Loading system status...</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl text-white">
            <div className="flex items-center space-x-2 mb-2">
              <Droplets className="w-5 h-5" />
              <span className="font-medium">Next Watering</span>
            </div>
            <p className="text-sm opacity-90">Loading schedule...</p>
            <p className="text-xs opacity-75 mt-1">Calculating based on soil conditions</p>
          </div>
        </motion.div>
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="card p-6"
      >
        <h3 className="text-lg font-semibold text-sage-800 mb-4">Recent Activity</h3>
        
        <div className="space-y-3">
          {/* Recent activity will be populated from API */}
          <div className="text-center py-8">
            <p className="text-sage-500">No recent activity</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;