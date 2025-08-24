import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal, Linking,
} from 'react-native';
import { Video } from 'expo-av';
// ...existing code...
import { Plus, Edit, Eye, MapPin, Home ,ArrowLeft} from 'lucide-react-native';
// import PropertyForm from './PropertyForm';
import PropertyDetailsModal from '../components/PropertyDetailsModal';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../components/navigationTypes';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Property } from '../types/property';

// import { twMerge } from 'tailwind-merge';


const MyListingPg = () => {
  // const [properties, setProperties] = useState<Property[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const [properties, setProperties] = useState<Property[]>([]);
  //  type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
  const fetchProperties = async () => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      if (!token) {
        console.warn('No token found');
        return;
      }

      const response = await axios.get('http://192.168.1.42:3000/api/get-property-user', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.status === 200) {
        setProperties(response.data); // ← this updates the listing cards
      } else {
        console.warn('Unexpected response:', response.status);
      }

    } catch (error) {
      console.error('Failed to fetch properties:', error);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleAddProperty = () => {
    setEditingProperty(null);
    setShowForm(true);
  };

  const handleEditProperty = (property: Property) => {
    setEditingProperty(property);
    setShowForm(true);
  };

  const handleViewProperty = (property: Property) => {
    setSelectedProperty(property);
  };

  const handleSaveProperty = (propertyData: Omit<Property, 'propertyId' | 'createdAt' | 'updatedAt'>) => {
    if (editingProperty) {
      setProperties(props =>
        props.map(p =>
          p.propertyId === editingProperty.propertyId
            ? {
              ...propertyData,
              propertyId: p.propertyId,
              createdAt: p.createdAt,
              updatedAt: new Date().toISOString().split('T')[0],
            }
            : p
        )
      );
    } else {
      const newProperty: Property = {
        ...propertyData,
        propertyId: Date.now().toString(),
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0],
      };
      setProperties(props => [...props, newProperty]);
    }
    setShowForm(false);
    setEditingProperty(null);
  };

  const formatPrice = (price: number) => {
    return `₹${price.toLocaleString('en-IN')}`;
  };

  if (showForm) {
    return (<Text>hello</Text>
      // <StepperForm
      //   property={editingProperty}
      //   onSave={handleSaveProperty}
      //   onCancel={() => {
      //     setShowForm(false);
      //     setEditingProperty(null);
      //   }}
      // />
    );
  }

  return (
    <SafeAreaView className='flex-1'>
      <View style={{ backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, paddingHorizontal: 10, paddingVertical: 10, flexDirection: 'row', alignItems: 'center' }}>
                 <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 16 }}>
                   <ArrowLeft color="black" size={20} />
                 </TouchableOpacity>
                 <View>
                   <Text className="text-2xl font-bold text-gray-900 mb-1">My Properties</Text>
                   <Text className="text-gray-600 mb-3">Manage your property listings</Text>
                 </View>
      </View>
       <ScrollView className="bg-gray-100 px-4 pt-6">
      <View className="flex flex-col mb-6">
        <TouchableOpacity  onPress={() => navigation.navigate('Post-a-Property')}
          className="bg-blue-600 p-3 rounded flex-row items-center justify-center"
        >
          <Plus size={16} color="white" className="mr-2" />
          <Text className="text-white font-medium">Add Property for Free</Text>
        </TouchableOpacity>
      </View>

      {properties.length === 0 ? (
        <View className="items-center py-10">
          <Home size={64} color="#A0AEC0" className="mb-4" />
          <Text className="text-xl font-semibold text-gray-800 mb-2">No properties yet</Text>
          <Text className="text-gray-600 mb-4">Start by adding your first property listing</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Post-a-Property')}
            className="bg-blue-600 p-3 rounded"
          >
            <Text className="text-white font-medium">Add Your First Property</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View className="space-y-6">
          {properties.map((property, idx) => (
            <View key={property.id || property.propertyId || idx} className="bg-white rounded-lg shadow p-4">
              {/* <Image
                source={{ uri: property.photos?.[0]?.uri || 'https://via.placeholder.com/300' }}
                className="w-full h-48 rounded"
                resizeMode="cover"
              /> */}
              <Text className="text-xl font-semibold text-gray-900 mb-2">
                {property.category}
              </Text>
              <Text className="text-lg font-semibold text-gray-900 mb-2">
                Owner's Photo</Text>
              {property.passportPhoto && (
                <Image
                  source={{ uri: property.passportPhoto }}
                  style={{ width: 150, height: 150, borderRadius: 8 }}
                />
              )}
              <Text className="text-lg font-semibold text-gray-900 mb-2">
                Property Photos and Videos :
              </Text>
              <View className="flex-row items-center justify-start mb-2">
                {property.photos.map((photo, index) => (
                  <Image
                    key={index}
                    source={{ uri: photo.uri }}
                    style={{ width: 150, height: 150 ,marginRight: 20}}
                  />
                ))}

                {property.videos.map((video, index) => (
                  <Video
                    key={index}
                    source={{ uri: video.uri }}
                    style={{ width: 300, height: 150 }}
                    useNativeControls
                  />
                ))}
              </View>
              <View>
                <Text className="text-lg font-semibold text-gray-900 mb-2">
                  Property Documents :
                </Text>
                {property.documents?.map((doc, index) => (
                  <TouchableOpacity
                    key={index}
                    onPress={() => Linking.openURL(doc.uri)}
                  >
                    <Text style={{ color: 'blue', textDecorationLine: 'underline' }}>
                      {doc.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              <View className="mt-3 space-y-1">
                <Text className="text-lg font-bold text-gray-900">
                  {property.category} • {property.propertyType ? property.propertyType.toUpperCase() : ''}
                </Text>

                <View className="flex-row items-center">
                  <MapPin size={14} color="#718096" className="mr-1" />
                  <Text className="text-sm text-gray-600">
                    {property.locality}, {property.city}
                  </Text>
                </View>

                <Text className="text-blue-600 font-bold text-lg mt-1">
                  ₹{Number(property.expectedPrice).toLocaleString('en-IN')} • ₹{Number(property.pricePerSqFt).toLocaleString('en-IN')}/sqft
                </Text>
                
                <Text className="text-sm text-gray-600">
                  Bedrooms: {property.numberOfBedrooms} & Bathrooms: {property.bathrooms} 
                </Text>

                <Text className="text-sm text-gray-600">
                  Available For: {property.availableFor}
                </Text>

                <Text className="text-sm text-gray-600">
                  Furnishing: {property.furnishing}
                </Text>

                <Text className="text-sm text-gray-600">
                  Area: {property.plotArea} sqft {property.builtArea ? `(Built: ${property.builtArea})` : ''}
                </Text>

                <Text className="text-sm text-gray-600">
                  Facing: {property.facing} • Floors: {property.floors} • Open Sides: {property.openSides}
                </Text>

                <Text className="text-sm text-gray-600">
                  Ownership: {property.ownership} • Age: {property.age}
                </Text>

                <Text className="text-sm text-gray-600">
                  Dispute: {property.anyDispute ? 'Yes' : 'No'} • Boundary Wall: {property.boundaryWall ? 'Yes' : 'No'}
                </Text>

                <Text className="text-sm text-gray-600" numberOfLines={2}>
                  {property.description}
                </Text>
              </View>

              <View className="flex-row justify-between mt-4">
                <TouchableOpacity
                  className="border border-gray-300 px-4 py-2 rounded"
                  onPress={() => handleViewProperty(property)}
                >
                  <Eye size={16} color="#4A5568" className="mr-1" />
                  <Text className="text-gray-700">View</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  className="border border-gray-300 px-4 py-2 rounded"
                  onPress={() => handleEditProperty(property)}
                >
                  <Edit size={16} color="#4A5568" className="mr-1" />
                  <Text className="text-gray-700">Edit</Text>
                </TouchableOpacity>
              </View>
            </View>


          ))}
        </View>
      )}

      {/* Modal View */}
      {selectedProperty && (
        <PropertyDetailsModal
          property={selectedProperty}
          isVisible={true}
          onClose={() => setSelectedProperty(null)}
          onEdit={() => {
            handleEditProperty(selectedProperty);
            setSelectedProperty(null);
          }}
        />
      )}

    </ScrollView>
    </SafeAreaView>
   
  );
};

export default MyListingPg;
