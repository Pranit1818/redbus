import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FaMapMarkedAlt, FaRoute } from 'react-icons/fa';

const RoutePlanner = () => {
  const { t } = useTranslation();
  const [routeForm, setRouteForm] = useState({
    source: '',
    destination: ''
  });
  const [showMap, setShowMap] = useState(false);
  const [mapUrl, setMapUrl] = useState('');

  const handlePlanRoute = (e) => {
    e.preventDefault();
    
    // Create Google Maps embed URL
    const encodedSource = encodeURIComponent(routeForm.source);
    const encodedDestination = encodeURIComponent(routeForm.destination);
    
    const url = `https://www.google.com/maps/embed/v1/directions?key=YOUR_GOOGLE_MAPS_API_KEY&origin=${encodedSource}&destination=${encodedDestination}&mode=driving`;
    
    // For demo purposes, using alternative approach without API key
    const alternativeUrl = `https://www.google.com/maps?saddr=${encodedSource}&daddr=${encodedDestination}&output=embed`;
    
    setMapUrl(alternativeUrl);
    setShowMap(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <FaMapMarkedAlt className="text-6xl text-primary-600 dark:text-primary-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
            {t('planYourRoute')}
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Visualize your journey with Google Maps
          </p>
        </div>

        {/* Route Form */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
          <form onSubmit={handlePlanRoute} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 dark:text-gray-200 mb-2 font-semibold">
                  {t('source')} (From)
                </label>
                <input
                  type="text"
                  value={routeForm.source}
                  onChange={(e) => setRouteForm({ ...routeForm, source: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                  placeholder="Enter starting location (e.g., Mumbai)"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 dark:text-gray-200 mb-2 font-semibold">
                  {t('destination')} (To)
                </label>
                <input
                  type="text"
                  value={routeForm.destination}
                  onChange={(e) => setRouteForm({ ...routeForm, destination: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                  placeholder="Enter destination (e.g., Pune)"
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 flex items-center justify-center space-x-2"
            >
              <FaRoute />
              <span>{t('viewRoute')}</span>
            </button>
          </form>
        </div>

        {/* Map Display */}
        {showMap && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              Route: {routeForm.source} → {routeForm.destination}
            </h2>
            
            <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-4">
              <p className="text-gray-600 dark:text-gray-300 mb-2">
                <strong>📍 Starting Point:</strong> {routeForm.source}
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                <strong>🎯 Destination:</strong> {routeForm.destination}
              </p>
            </div>

            {/* Google Maps Iframe */}
            <div className="relative w-full h-[500px] rounded-lg overflow-hidden shadow-md">
              <iframe
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Route Map"
                className="rounded-lg"
              />
            </div>

            {/* Info Box */}
            <div className="mt-6 bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
              <h3 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
                ℹ️ Route Information
              </h3>
              <ul className="text-blue-700 dark:text-blue-300 text-sm space-y-1">
                <li>• Use the map to explore different routes</li>
                <li>• Click and drag to view the entire journey</li>
                <li>• Check traffic conditions and estimated travel time</li>
                <li>• You can zoom in/out for more details</li>
              </ul>
            </div>

            {/* Open in Google Maps Button */}
            <div className="mt-4 flex justify-center">
              <a
                href={`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
                  routeForm.source
                )}&destination=${encodeURIComponent(routeForm.destination)}&travelmode=driving`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 inline-flex items-center space-x-2"
              >
                <FaMapMarkedAlt />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        )}

        {/* Popular Routes */}
        {!showMap && (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
            <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
              🔥 Popular Routes
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              {[
                { from: 'Mumbai', to: 'Pune' },
                { from: 'Delhi', to: 'Agra' },
                { from: 'Bangalore', to: 'Chennai' },
                { from: 'Kolkata', to: 'Darjeeling' },
                { from: 'Jaipur', to: 'Udaipur' },
                { from: 'Ahmedabad', to: 'Vadodara' }
              ].map((route, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setRouteForm({ source: route.from, destination: route.to });
                  }}
                  className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900 border border-gray-200 dark:border-gray-600 transition-colors duration-200"
                >
                  <p className="text-gray-800 dark:text-white font-semibold">
                    {route.from} → {route.to}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RoutePlanner;
