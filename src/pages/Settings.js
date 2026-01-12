import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings as SettingsIcon, 
  Droplets, 
  Bell, 
  Thermometer,
  Clock,
  Wifi,
  Save,
  RotateCcw,
  Smartphone,
  MessageSquare
} from 'lucide-react';

const Settings = () => {
  // TODO: Load initial settings from API
  // useEffect(() => {
  //   fetchSettings();
  // }, []);

  // const fetchSettings = async () => {
  //   try {
  //     const response = await fetch('/api/settings');
  //     const data = await response.json();
  //     setSettings(data);
  //   } catch (error) {
  //     console.error('Error fetching settings:', error);
  //   }
  // };

  const [settings, setSettings] = useState({
    moistureThreshold: 60,
    autoWatering: true,
    temperatureAlert: 30,
    humidityAlert: 80,
    wateringSchedule: 'auto',
    notifications: {
      email: true,
      push: true,
      sms: false
    },
    alertTypes: {
      lowMoisture: true,
      highTemperature: true,
      systemStatus: true,
      wateringComplete: false
    }
  });

  const [hasChanges, setHasChanges] = useState(false);

  const updateSetting = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
    setHasChanges(true);
  };

  const updateNestedSetting = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
    setHasChanges(true);
  };

  const saveSettings = async () => {
    try {
      // TODO: Replace with actual API call to save settings
      // const response = await fetch('/api/settings', {
      //   method: 'PUT',
      //   headers: {
      //     'Content-Type': 'application/json',
      //   },
      //   body: JSON.stringify(settings),
      // });
      // 
      // if (response.ok) {
      //   setHasChanges(false);
      //   // Show success toast notification
      // }

      // Temporary simulation - remove when API is ready
      setTimeout(() => {
        setHasChanges(false);
        console.log('Settings saved:', settings);
      }, 1000);
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  const resetSettings = () => {
    setSettings({
      moistureThreshold: 60,
      autoWatering: true,
      temperatureAlert: 30,
      humidityAlert: 80,
      wateringSchedule: 'auto',
      notifications: {
        email: true,
        push: true,
        sms: false
      },
      alertTypes: {
        lowMoisture: true,
        highTemperature: true,
        systemStatus: true,
        wateringComplete: false
      }
    });
    setHasChanges(false);
  };

  const ToggleSwitch = ({ enabled, onChange, label, description }) => (
    <div className="flex items-center justify-between p-4 bg-sage-50 rounded-xl">
      <div>
        <p className="font-medium text-sage-800">{label}</p>
        {description && <p className="text-sm text-sage-600">{description}</p>}
      </div>
      <button
        onClick={() => onChange(!enabled)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          enabled ? 'bg-primary-500' : 'bg-sage-300'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            enabled ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );

  const SliderInput = ({ label, value, onChange, min, max, unit, icon: Icon }) => (
    <div className="p-4 bg-sage-50 rounded-xl">
      <div className="flex items-center space-x-2 mb-3">
        <Icon className="w-5 h-5 text-primary-600" />
        <span className="font-medium text-sage-800">{label}</span>
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-sage-600">{min}{unit}</span>
          <span className="text-lg font-bold text-primary-600">{value}{unit}</span>
          <span className="text-sm text-sage-600">{max}{unit}</span>
        </div>
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-2 bg-sage-200 rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, #22c55e 0%, #22c55e ${((value - min) / (max - min)) * 100}%, #e5e7eb ${((value - min) / (max - min)) * 100}%, #e5e7eb 100%)`
          }}
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-sage-800">Settings</h1>
          <p className="text-sage-600 mt-1">Configure your plant monitoring system</p>
        </div>
        
        {hasChanges && (
          <div className="flex items-center space-x-3">
            <button
              onClick={resetSettings}
              className="btn-secondary flex items-center space-x-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
            <button
              onClick={saveSettings}
              className="btn-primary flex items-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Watering Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="card p-6"
        >
          <h3 className="text-lg font-semibold text-sage-800 mb-4 flex items-center space-x-2">
            <Droplets className="w-5 h-5 text-primary-600" />
            <span>Watering Settings</span>
          </h3>

          <div className="space-y-4">
            <SliderInput
              label="Moisture Threshold"
              value={settings.moistureThreshold}
              onChange={(value) => updateSetting('moistureThreshold', value)}
              min={30}
              max={90}
              unit="%"
              icon={Droplets}
            />

            <ToggleSwitch
              enabled={settings.autoWatering}
              onChange={(value) => updateSetting('autoWatering', value)}
              label="Auto-Watering"
              description="Automatically water when moisture drops below threshold"
            />

            <div className="p-4 bg-sage-50 rounded-xl">
              <label className="block font-medium text-sage-800 mb-2">Watering Schedule</label>
              <select
                value={settings.wateringSchedule}
                onChange={(e) => updateSetting('wateringSchedule', e.target.value)}
                className="w-full p-3 border border-sage-200 rounded-lg bg-white focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="auto">Automatic (Based on moisture)</option>
                <option value="daily">Daily at 6:00 AM</option>
                <option value="every2days">Every 2 days</option>
                <option value="weekly">Weekly</option>
                <option value="manual">Manual only</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Alert Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card p-6"
        >
          <h3 className="text-lg font-semibold text-sage-800 mb-4 flex items-center space-x-2">
            <Bell className="w-5 h-5 text-primary-600" />
            <span>Alert Thresholds</span>
          </h3>

          <div className="space-y-4">
            <SliderInput
              label="Temperature Alert"
              value={settings.temperatureAlert}
              onChange={(value) => updateSetting('temperatureAlert', value)}
              min={20}
              max={40}
              unit="°C"
              icon={Thermometer}
            />

            <SliderInput
              label="Humidity Alert"
              value={settings.humidityAlert}
              onChange={(value) => updateSetting('humidityAlert', value)}
              min={40}
              max={95}
              unit="%"
              icon={Droplets}
            />
          </div>
        </motion.div>

        {/* Notification Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="card p-6"
        >
          <h3 className="text-lg font-semibold text-sage-800 mb-4 flex items-center space-x-2">
            <Smartphone className="w-5 h-5 text-primary-600" />
            <span>Notification Preferences</span>
          </h3>

          <div className="space-y-4">
            <ToggleSwitch
              enabled={settings.notifications.email}
              onChange={(value) => updateNestedSetting('notifications', 'email', value)}
              label="Email Notifications"
              description="Receive alerts via email"
            />

            <ToggleSwitch
              enabled={settings.notifications.push}
              onChange={(value) => updateNestedSetting('notifications', 'push', value)}
              label="Push Notifications"
              description="Browser and mobile push notifications"
            />

            <ToggleSwitch
              enabled={settings.notifications.sms}
              onChange={(value) => updateNestedSetting('notifications', 'sms', value)}
              label="SMS Notifications"
              description="Text message alerts for critical issues"
            />
          </div>
        </motion.div>

        {/* Alert Types */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="card p-6"
        >
          <h3 className="text-lg font-semibold text-sage-800 mb-4 flex items-center space-x-2">
            <MessageSquare className="w-5 h-5 text-primary-600" />
            <span>Alert Types</span>
          </h3>

          <div className="space-y-4">
            <ToggleSwitch
              enabled={settings.alertTypes.lowMoisture}
              onChange={(value) => updateNestedSetting('alertTypes', 'lowMoisture', value)}
              label="Low Moisture Alerts"
              description="Alert when soil moisture is low"
            />

            <ToggleSwitch
              enabled={settings.alertTypes.highTemperature}
              onChange={(value) => updateNestedSetting('alertTypes', 'highTemperature', value)}
              label="High Temperature Alerts"
              description="Alert when temperature exceeds threshold"
            />

            <ToggleSwitch
              enabled={settings.alertTypes.systemStatus}
              onChange={(value) => updateNestedSetting('alertTypes', 'systemStatus', value)}
              label="System Status Alerts"
              description="Connectivity and hardware issues"
            />

            <ToggleSwitch
              enabled={settings.alertTypes.wateringComplete}
              onChange={(value) => updateNestedSetting('alertTypes', 'wateringComplete', value)}
              label="Watering Complete"
              description="Confirmation when watering cycle finishes"
            />
          </div>
        </motion.div>
      </div>

      {/* System Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="card p-6"
      >
        <h3 className="text-lg font-semibold text-sage-800 mb-4 flex items-center space-x-2">
          <SettingsIcon className="w-5 h-5 text-primary-600" />
          <span>System Information</span>
        </h3>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Firmware Version', value: '--', icon: Wifi },
            { label: 'Device ID', value: '--', icon: SettingsIcon },
            { label: 'Last Sync', value: '--', icon: Clock },
            { label: 'Uptime', value: '--', icon: Clock }
          ].map((info, index) => {
            const Icon = info.icon;
            return (
              <div key={info.label} className="p-4 bg-sage-50 rounded-xl text-center">
                <Icon className="w-6 h-6 text-primary-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-sage-800">{info.label}</p>
                <p className="text-xs text-sage-600 mt-1">{info.value}</p>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

export default Settings;