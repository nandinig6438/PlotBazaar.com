import React from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { Badge } from 'react-native-paper'; // or another badge lib
import { Heart, MapPin, Bed, Bath, Square } from 'lucide-react-native';

const SCREEN_WIDTH = Dimensions.get('window').width;

interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  image: string;
  numberOfBedrooms?: number;
    bathrooms?: number;
    furnishing?: string;
    availableFor?: string;
    floorNumber?: number;
  area: string;
  type: 'Sale' | 'Rent';
  featured: boolean;
}
let columnCount = 1;
if (SCREEN_WIDTH >= 1024) {
  columnCount = 4; // Large screen
} else if (SCREEN_WIDTH >= 768) {
  columnCount = 2; // Medium screen
} else {
  columnCount = 1; // Small screen
}

const properties: Property[] = [
  {
    id: 1,
    title: 'Luxury 3BHK Apartment',
    location: 'Bandra West, Mumbai',
    price: '₹2.5 Crore',
    image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=400&h=300&fit=crop',
    numberOfBedrooms: 3,
    bathrooms: 2,
    area: '1450 sq ft',
    type: 'Sale',
    featured: true,
  },
  {
    id: 2,
    title: 'Modern 2BHK Flat',
    location: 'Koramangala, Bangalore',
    price: '₹35,000/month',
    image: 'https://images.unsplash.com/photo-1524230572899-a752b3835840?w=400&h=300&fit=crop',
    numberOfBedrooms: 2,
    bathrooms: 2,
    area: '1200 sq ft',
    type: 'Rent',
    featured: false,
  },
  {
    id: 3,
    title: 'Spacious Villa',
    location: 'Gachibowli, Hyderabad',
    price: '₹1.8 Crore',
    image: 'https://images.unsplash.com/photo-1615729947596-a598e5de0ab3?w=400&h=300&fit=crop',
    numberOfBedrooms: 4,
    bathrooms: 3,
    area: '2200 sq ft',
    type: 'Sale',
    featured: true,
  },
  {
    id: 4,
    title: 'Commercial Office Space',
    location: 'Cyber City, Gurgaon',
    price: '₹85,000/month',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=300&fit=crop',
    numberOfBedrooms: 0,
    bathrooms: 2,
    area: '3000 sq ft',
    type: 'Rent',
    featured: false,
  },
];

const FeaturedProperties = () => {
  return (
    // <ScrollView className="bg-white pt-6 pb-12">
    <ScrollView className="bg-white" contentContainerStyle={{ paddingVertical: 24 }}>
      <View className="px-4">
        <Text className="text-3xl font-bold text-gray-900 text-center mb-4">
          Featured Properties
        </Text>
        <Text className="text-xl text-gray-600 text-center mb-6">
          Handpicked properties from our premium collection
        </Text>

        <View className="flex flex-row flex-wrap justify-around ">
          {properties.map((prop) => (
            <View
              key={prop.id}
              className="bg-white rounded-lg shadow mb-4 w-full "
              style={{ width: SCREEN_WIDTH / columnCount - 16 }}
            >
              <View className="relative">
                <Image
                  source={{ uri: prop.image }}
                  className="w-full h-32 rounded-t-lg"
                  resizeMode="cover"
                />
                <View className="absolute top-2 left-2 flex-row space-x-2">
                  <Badge
                    style={{
                      backgroundColor: prop.type === 'Sale' ? '#dc2626' : '#16a34a',
                      color: '#fff',
                    }}
                  >
                    {`For ${prop.type}`}
                  </Badge>
                  {prop.featured && (
                    <Badge style={{ backgroundColor: '#f59e0b', color: '#fff' }}>
                      Featured
                    </Badge>
                  )}
                </View>
                <TouchableOpacity className="absolute top-2 right-2 bg-white rounded-full p-1 opacity-80">
                  <Heart size={16} color="#6b7280" />
                </TouchableOpacity>
              </View>

              <View className="p-4">
                <Text className="text-lg font-semibold text-gray-900 mb-2">
                  {prop.title}
                </Text>
                <View className="flex-row items-center mb-3">
                  <MapPin size={14} color="#6b7280" />
                  <Text className="text-sm text-gray-600 ml-1">
                    {prop.location}
                  </Text>
                </View>

                <View className="flex-row justify-between mb-4">
                  {/* {prop.numberOfBedrooms > 0 && ( */}
                    <View className="flex-row items-center">
                      <Bed size={14} color="#6b7280" />
                      <Text className="text-sm text-gray-600 ml-1">
                        {prop.numberOfBedrooms}
                      </Text>
                    </View>
                  {/* )} */}
                  <View className="flex-row items-center">
                    <Bath size={14} color="#6b7280" />
                    <Text className="text-sm text-gray-600 ml-1">
                      {prop.bathrooms}
                    </Text>
                  </View>
                  <View className="flex-row items-center">
                    <Square size={14} color="#6b7280" />
                    <Text className="text-sm text-gray-600 ml-1">
                      {prop.area}
                    </Text>
                  </View>
                </View>

                <View className="flex-row justify-between items-center">
                  <Text className="text-xl font-bold text-slate-800">
                    {prop.price}
                  </Text>
                  <TouchableOpacity className="bg-slate-800 px-3 py-2 rounded">
                    <Text className="text-white">View Details</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          ))}
        </View>

        <View className="items-center mt-6">
          <TouchableOpacity className="border border-slate-800 px-6 py-3 rounded">
            <Text className="text-slate-800 font-semibold">
              View All Properties
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default FeaturedProperties;
