// API base URL - update this with your actual API endpoint
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Import comprehensive places data
import { allPlacesData } from './placesData.js';

// Use the imported data
const mockPlacesData = allPlacesData;
/**
 * Search places by city and category
 * @param {string} city - City name to search
 * @param {string} category - Category type (temple, beach, park, hotel, nature)
 * @returns {Promise} API response with places data
 */
export const searchPlaces = async (city, category) => {
  try {
    // For development: Use mock data if API is not available
    // Remove this block when you have a real API
    const useMockData = true; // Set to false when API is ready
    
    if (useMockData) {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const cityLower = city.toLowerCase().trim();
      const results = [];
      
      // Search in mock data - flexible matching
      Object.keys(mockPlacesData).forEach((mockCity) => {
        // Match if search query contains city name or city name contains query
        if (mockCity.includes(cityLower) || cityLower.includes(mockCity)) {
          const categoryData = mockPlacesData[mockCity][category];
          if (categoryData && categoryData.length > 0) {
            results.push(...categoryData);
          }
        }
      });
      
      return {
        success: true,
        data: results,
        message: results.length > 0 ? 'Places found' : 'No places found',
      };
    }
    
    // Real API call (use this when your backend is ready)
    const response = await fetch(
      `${API_BASE_URL}/places/search?city=${encodeURIComponent(city)}&category=${encodeURIComponent(category)}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching places:', error);
    throw error;
  }
};

/**
 * Get all available cities
 * @returns {Promise} List of cities
 */
export const getCities = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/cities`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching cities:', error);
    throw error;
  }
};

/**
 * Get place details by ID
 * @param {string} placeId - Place ID
 * @returns {Promise} Place details
 */
export const getPlaceDetails = async (placeId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/places/${placeId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching place details:', error);
    throw error;
  }
};
