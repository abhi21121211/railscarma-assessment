const API_BASE_URL = 'https://restcountries.com/v3.1';

export const fetchAllCountries = async () => {
  try {
    const fields = [
      'name',
      'cca3',
      'capital',
      'region',
      'population',
      'flags',
      'languages',
      'timezones',
      'borders',
      'maps'
    ];
    const url = `${API_BASE_URL}/all?fields=${encodeURIComponent(fields.join(','))}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      let detail = '';
      try {
        const errJson = await response.json();
        detail = errJson?.message || JSON.stringify(errJson);
      } catch (_) {}
      throw new Error(`HTTP error! status: ${response.status} for ${url}${detail ? ` - ${detail}` : ''}`);
    }
    
    const data = await response.json();
    
    return data.sort((a, b) => 
      a.name.common.localeCompare(b.name.common)
    );
  } catch (error) {
    throw new Error('Failed to fetch countries. Please check your internet connection.');
  }
};

export const filterCountries = (countries, searchTerm) => {
  if (!searchTerm) return countries;
  
  const term = searchTerm.toLowerCase();
  
  return countries.filter(country => 
    country.name.common.toLowerCase().includes(term) ||
    country.name.official.toLowerCase().includes(term) ||
    (country.capital && country.capital[0]?.toLowerCase().includes(term)) ||
    country.region.toLowerCase().includes(term) ||
    (country.subregion && country.subregion.toLowerCase().includes(term))
  );
};