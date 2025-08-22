import React, { useEffect } from 'react';
import { X, MapPin, Globe, Users, Languages, Clock, Map } from 'lucide-react';
import { 
  formatPopulation, 
  getLanguages, 
  getBorders, 
  getTimezones, 
  getGoogleMapsLink 
} from '../../utils/formatters';

const CountryModal = ({ country, isOpen, onClose }) => {
  // Handle ESC key to close modal
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.keyCode === 27) onClose();
    };
    
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen || !country) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>
      
      {/* Modal */}
      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-4xl w-full mx-4 transform transition-all animate-slide-up max-h-[90vh] overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors z-10 group"
            title="Close modal"
          >
            <X className="h-5 w-5 text-gray-600 dark:text-gray-300 group-hover:text-gray-800 dark:group-hover:text-gray-100" />
          </button>
          
          <div className="p-6 md:p-8">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row gap-8 mb-8">
              <div className="lg:w-1/2">
                <img
                  src={country.flags.svg}
                  alt={`Flag of ${country.name.common}`}
                  className="w-full h-48 md:h-64 object-cover rounded-lg shadow-lg"
                />
              </div>
              
              <div className="lg:w-1/2">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  {country.name.common}
                </h2>
                
                {country.name.official !== country.name.common && (
                  <p className="text-gray-600 dark:text-gray-400 mb-4 text-lg italic">
                    {country.name.official}
                  </p>
                )}
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                      <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Capital</p>
                      <p className="text-gray-600 dark:text-gray-300">{country.capital?.[0] || 'N/A'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                      <Globe className="h-5 w-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Region</p>
                      <p className="text-gray-600 dark:text-gray-300">
                        {country.region} {country.subregion && `(${country.subregion})`}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                      <Users className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Population</p>
                      <p className="text-gray-600 dark:text-gray-300">{formatPopulation(country.population)}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                      <Globe className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Area</p>
                      <p className="text-gray-600 dark:text-gray-300">
                        {country.area ? `${formatPopulation(country.area)} km²` : 'N/A'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Details Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-200 dark:border-gray-700 pt-8">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
                  <Languages className="h-5 w-5 text-red-600 dark:text-red-400" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">Languages</p>
                  <p className="text-gray-600 dark:text-gray-300">{getLanguages(country.languages)}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-indigo-100 dark:bg-indigo-900 rounded-lg">
                  <Clock className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">Timezones</p>
                  <p className="text-gray-600 dark:text-gray-300">{getTimezones(country.timezones)}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-orange-100 dark:bg-orange-900 rounded-lg">
                  <Globe className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">Border Countries</p>
                  <p className="text-gray-600 dark:text-gray-300">{getBorders(country.borders)}</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-teal-100 dark:bg-teal-900 rounded-lg">
                  <Map className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white mb-1">View on Map</p>
                  <a
                    href={getGoogleMapsLink(country)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline transition-colors inline-flex items-center gap-1"
                  >
                    Google Maps
                    <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Additional Info */}
            {(country.currencies || country.continents) && (
              <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {country.currencies && (
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Currencies</h4>
                      <div className="space-y-1">
                        {Object.entries(country.currencies).map(([code, currency]) => (
                          <p key={code} className="text-gray-600 dark:text-gray-300">
                            <span className="font-medium">{currency.name}</span> ({code})
                            {currency.symbol && ` - ${currency.symbol}`}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {country.continents && (
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Continents</h4>
                      <p className="text-gray-600 dark:text-gray-300">
                        {country.continents.join(', ')}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryModal;