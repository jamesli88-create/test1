// Google Places API service for location search
// Note: You'll need to add your Google Places API key to use this service

export interface LocationSearchResult {
  id: string;
  name: string;
  description: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  address: string;
  type: 'restaurant' | 'hotel' | 'attraction' | 'cafe' | 'bar' | 'shopping' | 'other';
  rating?: number;
  distance?: string;
}

// Real global location search using OpenStreetMap's Nominatim API
export const searchLocations = async (query: string): Promise<LocationSearchResult[]> => {
  if (!query.trim() || query.length < 2) {
    return [];
  }

  try {
    // Use OpenStreetMap's Nominatim API for global search
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=10&addressdetails=1&extratags=1`,
      {
        headers: {
          'Accept': 'application/json',
          'User-Agent': 'VoyaTravelApp/1.0'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    return data.map((place: any, index: number) => {
      // Determine place type based on tags and class
      let placeType: 'restaurant' | 'hotel' | 'attraction' | 'cafe' | 'bar' | 'shopping' | 'other' = 'other';
      
      if (place.class === 'amenity') {
        if (place.type === 'restaurant' || place.type === 'cafe' || place.type === 'bar') {
          placeType = place.type as any;
        } else if (place.type === 'hotel' || place.type === 'hostel') {
          placeType = 'hotel';
        } else if (place.type === 'shop' || place.type === 'mall') {
          placeType = 'shopping';
        }
      } else if (place.class === 'tourism' || place.class === 'historic' || place.class === 'leisure') {
        placeType = 'attraction';
      }

      // Create a meaningful description
      let description = '';
      if (place.address) {
        const addressParts = [];
        if (place.address.city) addressParts.push(place.address.city);
        if (place.address.state) addressParts.push(place.address.state);
        if (place.address.country) addressParts.push(place.address.country);
        description = addressParts.join(', ');
      }

      // Create a formatted address
      let address = place.display_name || '';
      if (address.length > 100) {
        address = address.substring(0, 100) + '...';
      }

      return {
        id: place.place_id?.toString() || `place_${index}`,
        name: place.name || place.display_name?.split(',')[0] || 'Unknown Location',
        description: description || place.class + ' ' + place.type,
        coordinates: {
          latitude: parseFloat(place.lat),
          longitude: parseFloat(place.lon),
        },
        address: address,
        type: placeType,
        rating: undefined, // Nominatim doesn't provide ratings
        distance: undefined, // Distance would need to be calculated based on user location
      };
    });
  } catch (error) {
    console.error('Location search error:', error);
    
    // Fallback to a few global landmarks if API fails
    const fallbackLocations: LocationSearchResult[] = [
      {
        id: 'fallback_1',
        name: 'Eiffel Tower',
        description: 'Iconic iron lattice tower on the Champ de Mars in Paris',
        coordinates: { latitude: 48.8584, longitude: 2.2945 },
        address: 'Champ de Mars, 5 Avenue Anatole France, 75007 Paris, France',
        type: 'attraction',
      },
      {
        id: 'fallback_2',
        name: 'Taj Mahal',
        description: 'White marble mausoleum in Agra, India',
        coordinates: { latitude: 27.1751, longitude: 78.0421 },
        address: 'Dharmapuri, Forest Colony, Tajganj, Agra, Uttar Pradesh, India',
        type: 'attraction',
      },
      {
        id: 'fallback_3',
        name: 'Great Wall of China',
        description: 'Ancient fortification in northern China',
        coordinates: { latitude: 40.4319, longitude: 116.5704 },
        address: 'Huairou District, Beijing, China',
        type: 'attraction',
      },
      {
        id: 'fallback_4',
        name: 'Machu Picchu',
        description: 'Ancient Incan citadel in the Andes Mountains',
        coordinates: { latitude: -13.1631, longitude: -72.5450 },
        address: 'Machu Picchu, Peru',
        type: 'attraction',
      },
      {
        id: 'fallback_5',
        name: 'Santorini',
        description: 'Greek island in the Aegean Sea',
        coordinates: { latitude: 36.3932, longitude: 25.4615 },
        address: 'Santorini, Greece',
        type: 'attraction',
      }
    ];

    // Filter fallback locations based on query
    return fallbackLocations.filter(location =>
      location.name.toLowerCase().includes(query.toLowerCase()) ||
      location.description.toLowerCase().includes(query.toLowerCase()) ||
      location.address.toLowerCase().includes(query.toLowerCase())
    );
  }
};

/*
// Alternative: Google Places API (requires API key)
export const searchLocations = async (query: string): Promise<LocationSearchResult[]> => {
  const GOOGLE_PLACES_API_KEY = 'YOUR_GOOGLE_PLACES_API_KEY';
  
  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(query)}&key=${GOOGLE_PLACES_API_KEY}`
    );
    
    const data = await response.json();
    
    return data.results.map((place: any) => ({
      id: place.place_id,
      name: place.name,
      description: place.formatted_address,
      coordinates: {
        latitude: place.geometry.location.lat,
        longitude: place.geometry.location.lng,
      },
      address: place.formatted_address,
      type: place.types?.[0] || 'other',
      rating: place.rating,
      distance: undefined,
    }));
  } catch (error) {
    console.error('Google Places API error:', error);
    return [];
  }
};

// Alternative: Apple Maps API (requires Apple Developer account)
export const searchLocations = async (query: string): Promise<LocationSearchResult[]> => {
  const APPLE_MAPS_API_KEY = 'YOUR_APPLE_MAPS_API_KEY';
  
  try {
    const response = await fetch(
      `https://maps-api.apple.com/v1/search?q=${encodeURIComponent(query)}&region=US&lang=en`,
      {
        headers: {
          'Authorization': `Bearer ${APPLE_MAPS_API_KEY}`,
          'Content-Type': 'application/json',
        }
      }
    );
    
    const data = await response.json();
    
    return data.results.map((place: any) => ({
      id: place.id,
      name: place.name,
      description: place.category || '',
      coordinates: {
        latitude: place.geometry.location.lat,
        longitude: place.geometry.location.lng,
      },
      address: place.formatted_address,
      type: place.types?.[0] || 'other',
      rating: place.rating,
      distance: place.distance,
    }));
  } catch (error) {
    console.error('Apple Maps API error:', error);
    return [];
  }
};
*/ 