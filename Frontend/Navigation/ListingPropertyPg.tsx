
import TopTabs from './TopTabs'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useFocusEffect } from '@react-navigation/native';

import React, { useState, useEffect } from 'react';
import {
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList
} from 'react-native';
import axios from 'axios';
import { MapPin, Search, LayoutGrid, List, SlidersHorizontal } from 'lucide-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PropertyCard from '../components/PropertyCard';
import PropertyFilters from '../components/PropertyFilters';
import useShortlist from '../components/useShortlist';

export interface Property {
  id: string;
  propertyId: string;
  title: string;
  purpose: 'sell' | 'rent/lease';
  propertyType: 'residential' | 'commercial' | 'agriculture' | 'industrial';
  category: string;
  ownerName?: string;
  contactNumber?: string;
  alternateNumber?: string;
  email?: string;
  passportPhoto?: string;
  city: string;
  locality: string;
  subLocality: string;
  apartmentSociety: string;
  plotNumber: string;
  pinCode: string;
  plotArea: string;
  builtArea: string;
  length: string;
  breadth: string;
  facing: string;
  floors: string;
  numberOfBedrooms?: number;
    bathrooms?: number;
    furnishing?: string;
    availableFor?: string;
    floorNumber?: number;
  clearTitle: boolean;
  registryAvailable: boolean;
  taxReceiptsAvailable: boolean;
  anyDispute: boolean;
  openSides: string;
  boundaryWall: boolean;
  construction: boolean;
  possession: string;
  ownership: string;
  age: string;
  photos: { name: string; uri: string; size?: number }[];
  videos: { name: string; uri: string; size?: number }[];
  documents: { name: string; uri: string; size?: number }[];
  amenities: string[];
  facilities: string[];
  expectedPrice: string;
  pricePerSqFt: string;
  priceInWords: string;
  allInclusivePrice: boolean;
  taxGovtCharges: boolean;
  priceNegotiable: boolean;
  loanApproved: boolean;
  agreeTD: boolean;
  agreeCommu: boolean;
  description: string;
  // bedrooms?: number;
  // bathrooms?: number;
  // status: 'active' | 'sold' | 'inactive';
  createdAt: string;
  updatedAt: string;
}


const ListingPropertyPg: React.FC = () => {

  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('relevance');
  const [properties, setProperties] = useState<Property[]>([]);
  const fetchAllProperties = async () => {
    try {
      const response = await axios.get('http://192.168.1.42:3000/api/get-all-listed-properties');
      console.log('Fetched properties:', response.data);
      if (response.status === 200) {
        setProperties(response.data); // update listing card state
      } else {
        console.warn('Unexpected response:', response.status);
        alert('Failed to fetch properties. Please try again later.');
      }

    } catch (error) {
      console.error('Failed to fetch all properties:', error);
    }
  };
  useEffect(() => {
    fetchAllProperties();
  }, []);

  const { shortlistedIds, addToShortlist, removeFromShortlist, refreshShortlist } = useShortlist();

  useFocusEffect(
    React.useCallback(() => {
      console.log('ListingPropertyPg focused, refreshing shortlist...');
      refreshShortlist();
    }, [refreshShortlist])
  );

  return (
    <ScrollView className="bg-gray-100 flex-1" contentContainerStyle={{ flexGrow: 1 }}>
      <SafeAreaView>
        <TopTabs />
      </SafeAreaView>

      {/* Search Bar */}
      <View className="bg-white p-4 flex-row items-center space-x-3">
        <MapPin size={20} color="#888" />
        <TextInput
          placeholder="Search locality/project"
          value={searchQuery}
          onChangeText={setSearchQuery}
          className="flex-1 border border-gray-300 rounded px-3 py-1"
        />
        <TouchableOpacity className="p-2 bg-blue-600 rounded">
          <Search color="white" size={20} />
        </TouchableOpacity>
      </View>

      {/* Filter + View Toggle */}
      <View className="flex-row justify-between items-center px-4 py-2 bg-white">
        <View>
          <Text className="text-base font-semibold">10,000 results | Property for Rent/buy in India</Text>
          <View className="flex-row space-x-2 mt-2">
            {['Owner', 'Verified', 'Furnished', 'With Photos', 'With Videos'].map((item, index) => (
              <TouchableOpacity key={index}>
                <Text className="text-blue-600 text-sm">{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View className="flex-row space-x-2 items-center">
          <TouchableOpacity
            onPress={() => setViewMode('grid')}
            className={`p-2 rounded ${viewMode === 'grid' ? 'bg-blue-600' : 'border border-gray-300'}`}
          >
            <LayoutGrid color={viewMode === 'grid' ? 'white' : '#000'} size={20} />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setViewMode('list')}
            className={`p-2 rounded ${viewMode === 'list' ? 'bg-blue-600' : 'border border-gray-300'}`}
          >
            <List color={viewMode === 'list' ? 'white' : '#000'} size={20} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content */}
      <View className="flex-row p-4 ">
        {/* Sidebar Filters */}
        <View className="w-1/4 hidden md:block flex-shrink-0">
          <PropertyFilters />
        </View>

        {/* Property List */}
        <View className="flex-1 pl-4">
          <PropertyCard 
            properties={properties} 
            shortlistedIds={shortlistedIds} 
            addToShortlist={addToShortlist} 
            removeFromShortlist={removeFromShortlist} 
          />
        </View>
      </View>
    </ScrollView>

  )
}
export default ListingPropertyPg;