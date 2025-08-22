import React, { useState, useEffect } from 'react';
import { Globe } from 'lucide-react';

// Components
import Navbar from './components/layout/Navbar';
import SearchBar from './components/search/SearchBar';
import CountryCard from './components/country/CountryCard';
import CountryModal from './components/country/CountryModal';
import LoadingState from './components/common/LoadingState';
import ErrorState from './components/common/ErrorState';

// Hooks & Services
import { useTheme } from './hooks/useTheme';
import { fetchAllCountries, filterCountries } from './services/countryService';

const App = () => {
  const { isDark, toggleTheme } = useTheme();
  const [countries, setCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch countries on component mount
  const loadCountries = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchAllCountries();
      setCountries(data);
      setFilteredCountries(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCountries();
  }, []);

  // Filter countries when search term changes
  useEffect(() => {
    const filtered = filterCountries(countries, searchTerm);
    setFilteredCountries(filtered);
  }, [searchTerm, countries]);

  // Handle country card click
  const handleCountryClick = (country) => {
    setSelectedCountry(country);
    setIsModalOpen(true);
  };

  // Handle modal close
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedCountry(null), 300);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      
      <main>
        <SearchBar 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm}
          resultsCount={filteredCountries.length}
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          {loading && <LoadingState />}
          
          {error && (
            <ErrorState error={error} onRetry={loadCountries} />
          )}
          
          {!loading && !error && (
            <>
              {filteredCountries.length === 0 ? (
                <div className="text-center py-16 animate-fade-in">
                  <Globe className="h-20 w-20 text-gray-400 dark:text-gray-500 mx-auto mb-6" />
                  <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                    No countries found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto">
                    We couldn't find any countries matching your search. Try adjusting your search terms or browse all countries.
                  </p>
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm('')}
                      className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                    >
                      Show All Countries
                    </button>
                  )}
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <p className="text-gray-600 dark:text-gray-400 text-center">
                      Showing {filteredCountries.length} of {countries.length} countries
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6 lg:gap-8">
                    {filteredCountries.map((country, index) => (
                      <div
                        key={country.cca3}
                        style={{ animationDelay: `${index * 50}ms` }}
                      >
                        <CountryCard
                          country={country}
                          onClick={handleCountryClick}
                        />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </main>
      
      <CountryModal
        country={selectedCountry}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  );
};

export default App;