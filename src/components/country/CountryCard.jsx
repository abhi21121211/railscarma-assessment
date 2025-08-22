import React from 'react';
import { MapPin, Globe, Users } from 'lucide-react';
import { formatPopulation } from '../../utils/formatters';

const CountryCard = ({ country, onClick }) => {
  return (
    <div
      onClick={() => onClick(country)}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden group animate-slide-up"
    >
      <div className="relative overflow-hidden">
        <img
          src={country.flags.svg}
          alt={`Flag of ${country.name.common}`}
          className="w-full h-48 md:h-52 lg:h-56 xl:h-60 object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute top-3 right-3 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm px-2 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-xs font-medium text-gray-800 dark:text-gray-200">
            {country.cca3}
          </span>
        </div>
      </div>
      
      <div className="p-5 lg:p-6">
        <h3 className="text-lg md:text-xl font-bold text-gray-900 dark:text-white mb-4 line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {country.name.common}
        </h3>
        
        <div className="space-y-3">
          <div className="flex items-center text-gray-600 dark:text-gray-300">
            <div className="p-1.5 bg-blue-100 dark:bg-blue-900 rounded-lg mr-3">
              <MapPin className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Capital</p>
              <p className="text-sm font-medium">{country.capital?.[0] || 'N/A'}</p>
            </div>
          </div>
          
          <div className="flex items-center text-gray-600 dark:text-gray-300">
            <div className="p-1.5 bg-green-100 dark:bg-green-900 rounded-lg mr-3">
              <Globe className="h-4 w-4 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Region</p>
              <p className="text-sm font-medium">{country.region}</p>
            </div>
          </div>
          
          <div className="flex items-center text-gray-600 dark:text-gray-300">
            <div className="p-1.5 bg-purple-100 dark:bg-purple-900 rounded-lg mr-3">
              <Users className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide">Population</p>
              <p className="text-sm font-medium">{formatPopulation(country.population)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryCard;