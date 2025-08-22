export const formatPopulation = (population) => {
    return new Intl.NumberFormat().format(population);
  };
  
  export const getLanguages = (languages) => {
    if (!languages) return 'N/A';
    return Object.values(languages).join(', ');
  };
  
  export const getBorders = (borders) => {
    if (!borders || borders.length === 0) return 'None';
    return borders.join(', ');
  };
  
  export const getTimezones = (timezones) => {
    if (!timezones) return 'N/A';
    return timezones.join(', ');
  };
  
  export const getGoogleMapsLink = (country) => {
    if (country.maps?.googleMaps) {
      return country.maps.googleMaps;
    }
    return `https://www.google.com/maps/search/${encodeURIComponent(country.name.common)}`;
  };