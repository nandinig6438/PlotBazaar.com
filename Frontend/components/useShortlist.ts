import { useState, useEffect, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

interface UseShortlistReturn {
  shortlistedIds: string[];
  isLoading: boolean;
  error: string | null;
  addToShortlist: (propertyId: string) => Promise<void>;
  removeFromShortlist: (propertyId: string) => Promise<void>;
  refreshShortlist: () => Promise<void>;
}

const useShortlist = (): UseShortlistReturn => {
  const [shortlistedIds, setShortlistedIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_BASE_URL = 'http://192.168.1.42:3000/api';

  const getAuthToken = async () => {
    try {
      return await AsyncStorage.getItem('authToken');
    } catch (err) {
      console.error('Error getting auth token:', err);
      return null;
    }
  };

  const fetchShortlistedIds = useCallback(async () => {
    console.log('useShortlist: Starting to fetch IDs...');
    setIsLoading(true);
    setError(null);
    
    try {
      const token = await getAuthToken();
      if (!token) {
        console.log('useShortlist: No auth token found.');
        setError('Authentication required');
        setIsLoading(false);
        return;
      }

      const response = await axios.get(`${API_BASE_URL}/get-shortlisted-property-ids`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log('useShortlist: API response received:', response.data);

      if (response.data.success) {
        const newIds = response.data.propertyIds.map((id: number) => id.toString());
        console.log('useShortlist: Setting new shortlisted IDs:', newIds);
        setShortlistedIds(newIds);
      } else {
        console.log('useShortlist: API call was not successful.', response.data);
      }
    } catch (err: any)      {
      console.error('useShortlist: Error fetching shortlisted IDs:', err);
      setError(err.response?.data?.error || 'Failed to fetch shortlisted properties');
    } finally {
      console.log('useShortlist: Fetch finished.');
      setIsLoading(false);
    }
  }, []);

  const addToShortlist = useCallback(async (propertyId: string) => {
    try {
      const token = await getAuthToken();
      if (!token) {
        setError('Authentication required');
        return;
      }
      console.log('Adding to shortlist, propertyId:', propertyId);
      const response = await axios.post(
        `${API_BASE_URL}/add-to-shortlist`,
        { propertyId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setShortlistedIds(prev => [...prev, propertyId]);
        setError(null);
      }
    } catch (err: any) {
      console.error('Error adding to shortlist:', err);
      setError(err.response?.data?.error || 'Failed to add to shortlist');
    }
  }, []);

  const removeFromShortlist = useCallback(async (propertyId: string) => {
    try {
      const token = await getAuthToken();
      if (!token) {
        setError('Authentication required');
        return;
      }
       console.log('Attempting to remove from shortlist, propertyId:', propertyId);
      const response = await axios.delete(
        `${API_BASE_URL}/remove-from-shortlist`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          data: { propertyId },
        }
      );
       console.log('Remove from shortlist API response:', response.data);
      if (response.data.success) {
        setShortlistedIds(prev => prev.filter(id => id !== propertyId));
        setError(null);
       } else {
         console.log('Remove from shortlist API did not return success:', response.data);
        }
    } catch (err: any) {
      console.error('Error removing from shortlist:', err);
      setError(err.response?.data?.error || 'Failed to remove from shortlist');
    }
  }, []);

  const refreshShortlist = useCallback(async () => {
    await fetchShortlistedIds();
  }, [fetchShortlistedIds]);

  useEffect(() => {
    fetchShortlistedIds();
  }, [fetchShortlistedIds]);

  return {
    shortlistedIds,
    isLoading,
    error,
    addToShortlist,
    removeFromShortlist,
    refreshShortlist,
  };
};

export default useShortlist; 