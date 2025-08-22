/**
 * Format population number with commas
 * @param {number} population - The population number
 * @returns {string} - Formatted population string
 */
export const formatPopulation = (population) => {
    return new Intl.NumberFormat().format(population);
  };
  
  /**
   * Get languages from country object
   * @param {object} languages - Languages object from API
   * @returns {string} - Comma-separated language names
   */
  export const getLanguages = (languages) => {
    if (!languages) return 'N/A';
    return Object.values(languages).join(', ');
  };
  
  /**
   * Get border countries from country object
   * @param {array} borders - Borders array from API
   * @returns {string} - Comma-separated border countries or 'None'
   */
  export const getBorders = (borders) => {
    if (!borders || borders.length === 0) return 'None';
    return borders.join(', ');
  };
  
  /**
   * Get timezones from country object
   * @param {array} timezones - Timezones array from API
   * @returns {string} - Comma-separated timezones
   */
  export const getTimezones = (timezones) => {
    if (!timezones) return 'N/A';
    return timezones.join(', ');
  };
  
  /**
   * Generate Google Maps link for country
   * @param {object} country - Country object from API
   * @returns {string} - Google Maps URL
   */
  export const getGoogleMapsLink = (country) => {
    if (country.maps?.googleMaps) {
      return country.maps.googleMaps;
    }
    return `https://www.google.com/maps/search/${encodeURIComponent(country.name.common)}`;
  };