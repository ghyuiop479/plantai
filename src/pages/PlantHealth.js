import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Upload, 
  Camera, 
  Image as ImageIcon, 
  CheckCircle, 
  X,
  Leaf,
  Brain,
  TrendingUp
} from 'lucide-react';

const PlantHealth = () => {
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  // TODO: Replace with actual API integration
  // const [analysisHistory, setAnalysisHistory] = useState([]);

  // useEffect(() => {
  //   fetchAnalysisHistory();
  // }, []);

  // const fetchAnalysisHistory = async () => {
  //   try {
  //     const response = await fetch('/api/plant-health/history');
  //     const data = await response.json();
  //     setAnalysisHistory(data);
  //   } catch (error) {
  //     console.error('Error fetching analysis history:', error);
  //   }
  // };

  // Mock analysis function - replace with actual API call
  const analyzeImage = async () => {
    setIsAnalyzing(true);
    try {
      // TODO: Replace with actual API call
      // const formData = new FormData();
      // formData.append('image', uploadedImage);
      // const response = await fetch('/api/plant-health/analyze', {
      //   method: 'POST',
      //   body: formData
      // });
      // const result = await response.json();
      // setAnalysisResult(result);
      
      // Temporary placeholder - remove when API is ready
      setTimeout(() => {
        setAnalysisResult(null); // No mock data
        setIsAnalyzing(false);
      }, 3000);
    } catch (error) {
      console.error('Error analyzing image:', error);
      setIsAnalyzing(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target.result);
        setAnalysisResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const resetUpload = () => {
    setUploadedImage(null);
    setAnalysisResult(null);
    setIsAnalyzing(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-sage-800">Plant Health Analysis</h1>
        <p className="text-sage-600 mt-1">Upload a photo of your plant for AI-powered health assessment</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="card p-6"
        >
          <h3 className="text-lg font-semibold text-sage-800 mb-4 flex items-center space-x-2">
            <Camera className="w-5 h-5" />
            <span>Upload Plant Image</span>
          </h3>

          {!uploadedImage ? (
            <div
              className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
                dragActive 
                  ? 'border-primary-400 bg-primary-50' 
                  : 'border-sage-300 hover:border-primary-400 hover:bg-primary-50/50'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <div className="space-y-4">
                <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto">
                  <Upload className="w-8 h-8 text-primary-600" />
                </div>
                
                <div>
                  <p className="text-lg font-medium text-sage-800 mb-2">
                    Drag & drop your plant image here
                  </p>
                  <p className="text-sm text-sage-600 mb-4">
                    or click to browse files
                  </p>
                  
                  <label className="btn-primary cursor-pointer inline-flex items-center space-x-2">
                    <ImageIcon className="w-4 h-4" />
                    <span>Choose Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileInput}
                      className="hidden"
                    />
                  </label>
                </div>
                
                <p className="text-xs text-sage-500">
                  Supports JPG, PNG, WebP up to 10MB
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative">
                <img
                  src={uploadedImage}
                  alt="Uploaded plant"
                  className="w-full h-64 object-cover rounded-2xl"
                />
                <button
                  onClick={resetUpload}
                  className="absolute top-3 right-3 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              
              {!analysisResult && !isAnalyzing && (
                <button
                  onClick={analyzeImage}
                  className="btn-primary w-full flex items-center justify-center space-x-2"
                >
                  <Brain className="w-5 h-5" />
                  <span>Analyze Plant Health</span>
                </button>
              )}

              {!analysisResult && !isAnalyzing && (
                <div className="mt-4 p-3 bg-blue-50 rounded-xl">
                  <p className="text-sm text-blue-700">
                    <strong>Note:</strong> AI analysis feature requires backend integration. 
                    Upload functionality is ready for API connection.
                  </p>
                </div>
              )}
            </div>
          )}
        </motion.div>

        {/* Analysis Results */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card p-6"
        >
          <h3 className="text-lg font-semibold text-sage-800 mb-4 flex items-center space-x-2">
            <Brain className="w-5 h-5" />
            <span>AI Analysis Results</span>
          </h3>

          {isAnalyzing ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <div className="w-8 h-8 border-3 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
              <p className="text-lg font-medium text-sage-800 mb-2">Analyzing your plant...</p>
              <p className="text-sm text-sage-600">This may take a few moments</p>
            </div>
          ) : analysisResult ? (
            <div className="space-y-6">
              {/* Health Status */}
              <div className="text-center p-6 bg-primary-50 rounded-2xl">
                <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-sage-800 mb-2">
                  Plant Status: {analysisResult.healthStatus}
                </h4>
                <div className="flex items-center justify-center space-x-2">
                  <span className="text-sm text-sage-600">Confidence:</span>
                  <span className="text-lg font-bold text-primary-600">
                    {analysisResult.confidence}%
                  </span>
                </div>
              </div>

              {/* Details */}
              <div>
                <h5 className="font-semibold text-sage-800 mb-3">Analysis Details</h5>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(analysisResult.details).map(([key, value]) => (
                    <div key={key} className="p-3 bg-sage-50 rounded-xl">
                      <p className="text-xs font-medium text-sage-600 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </p>
                      <p className="text-sm font-semibold text-sage-800">{value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Suggestions */}
              <div>
                <h5 className="font-semibold text-sage-800 mb-3">Recommendations</h5>
                <div className="space-y-2">
                  {analysisResult.suggestions.map((suggestion, index) => (
                    <div key={index} className="flex items-start space-x-3 p-3 bg-primary-50 rounded-xl">
                      <TrendingUp className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" />
                      <p className="text-sm text-sage-700">{suggestion}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-sage-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-sage-600" />
              </div>
              <p className="text-lg font-medium text-sage-800 mb-2">Ready for Analysis</p>
              <p className="text-sm text-sage-600">Upload an image to get started</p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Recent Analyses */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="card p-6"
      >
        <h3 className="text-lg font-semibold text-sage-800 mb-4">Recent Health Checks</h3>
        
        <div className="text-center py-8">
          <p className="text-sage-500">No recent analyses available</p>
          <p className="text-xs text-sage-400 mt-1">Upload and analyze plant images to see history</p>
        </div>
      </motion.div>
    </div>
  );
};

export default PlantHealth;