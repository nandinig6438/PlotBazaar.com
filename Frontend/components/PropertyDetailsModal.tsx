import React from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modal';
import { Video } from 'expo-av';
import { Property } from '../types/property';
import { Home, MapPin, DollarSign, Edit, X, Calendar } from 'lucide-react-native';
// import { styled } from 'nativewind';

interface PropertyDetailsModalProps {
  property: Property;
  isVisible: boolean;
  onClose: () => void;
  onEdit: () => void;
}

// const StyledImage = styled(Image);

const PropertyDetailsModal: React.FC<PropertyDetailsModalProps> = ({ property, isVisible, onClose, onEdit }) => {
  const amenities = Array.isArray(property.amenities) ? property.amenities : [];
  const facilities = Array.isArray(property.facilities) ? property.facilities : [];
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Modal isVisible={isVisible} onBackdropPress={onClose} animationIn="slideInUp" animationOut="slideOutDown" style={{ margin: 0 }}>
      <View className="bg-white rounded-2xl p-4 max-h-[90%]">
        <ScrollView showsVerticalScrollIndicator={false}>

          {/* Title + Status + Edit */}
          <View className="flex-row justify-between items-center mb-4">
            <Text className="text-xl font-bold flex-1">{property.title}</Text>
            <View className="flex-row items-center space-x-2">
              {/* <View className={`px-2 py-1 rounded-full ${
                property.status === 'active' ? 'bg-green-500' :
                property.status === 'sold' ? 'bg-red-500' :
                'bg-gray-500'
              }`}>
                <Text className="text-white text-xs capitalize">{property.status}</Text>
              </View> */}
              <TouchableOpacity onPress={onEdit} className="flex-row items-center border border-gray-300 px-2 py-1 rounded-md">
                <Edit size={16} className="mr-1 text-gray-600" />
                <Text>Edit</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Images */}
          <View className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
            {property.photos.map((photo, index) => (
              <Image
                key={index}
                source={{ uri: photo.uri }}
                className="rounded-lg mb-2"
                style={{ width: 150, height: 150 }}
                resizeMode="cover"
              />
            ))}
            {property.videos.map((video, index) => (
             <Video
                    key={index}
                    source={{ uri: video.uri }}
                    style={{ width: 300, height: 200 }}
                    useNativeControls
                  />
            ))}
          </View>

          {/* Property Details */}
          <View className="bg-gray-50 p-4 rounded-lg mb-4">
            <Text className="text-lg font-semibold mb-3">Property Details</Text>
            <View className="space-y-2">
              <View className="flex-row items-center">
                <Home size={16} className="mr-2 text-gray-500" />
                <Text className="capitalize">{property.propertyType} Property</Text>
              </View>
              <View className="flex-row items-center">
                <MapPin size={16} className="mr-2 text-gray-500" />
                <Text>{property.locality}</Text>
              </View>
              <View className="flex-row items-center">
                <DollarSign size={16} className="mr-2 text-gray-500" />
                <Text className="text-blue-600 font-bold">{(property.expectedPrice)}</Text>
              </View>
            </View>
          </View>

          {/* Specifications */}
          <View className="bg-gray-50 p-4 rounded-lg mb-4">
            <Text className="text-lg font-semibold mb-3">Specifications</Text>
            <View className="space-y-2">
              <View className="flex-row justify-between">
                <Text className="text-gray-600">Plot Area:</Text>
                <Text>{property.plotArea} sq ft</Text>
              </View>
              {property.floors && (
                <View className="flex-row justify-between">
                  <Text className="text-gray-600">floors:</Text>
                  <Text>{property.floors}</Text>
                </View>
              )}
              {property.openSides && (
                <View className="flex-row justify-between">
                  <Text className="text-gray-600">Open Sides:</Text>
                  <Text>{property.openSides}</Text>
                </View>
              )}
              <View className="flex-row justify-between">
                <Text className="text-gray-600">Price per sq ft:</Text>
                <Text>₹{property.pricePerSqFt}</Text>
              </View>
            </View>
          </View>

          {/* Description */}
          <View className="bg-gray-50 p-4 rounded-lg mb-4">
            <Text className="text-lg font-semibold mb-3">Description</Text>
            <Text className="text-gray-700">{property.description}</Text>
          </View>

          {/* Amenities */}
          {amenities.length > 0 && (
            <View className="bg-gray-50 p-4 rounded-lg mb-4">
              <Text className="text-lg font-semibold mb-3">Amenities</Text>
              <View className="flex-row flex-wrap gap-2">
                {property.amenities.map((amenity, index) => (
                  <View key={index} className="flex-row items-center space-x-1 bg-blue-100 px-2 py-1 rounded-full">
                    <View className="w-2 h-2 bg-blue-600 rounded-full" />
                    <Text className="text-sm">{amenity}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

           {/* Facilities */}
          {facilities.length > 0 && (
            <View className="bg-gray-50 p-4 rounded-lg mb-4">
              <Text className="text-lg font-semibold mb-3">Nearby Facilities</Text>
              <View className="flex-row flex-wrap gap-2">
                {property.facilities.map((facility, index) => (
                  <View key={index} className="flex-row items-center space-x-1 bg-blue-100 px-2 py-1 rounded-full">
                    <View className="w-2 h-2 bg-blue-600 rounded-full" />
                    <Text className="text-sm">{facility}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Timeline */}
          {/* <View className="bg-gray-50 p-4 rounded-lg mb-4">
            <Text className="text-lg font-semibold mb-3">Timeline</Text>
            <View className="space-y-3">
              <View className="flex-row items-center space-x-2">
                <Calendar size={16} className="text-gray-500" />
                <View>
                  <Text className="text-gray-600 text-sm">Listed on</Text>
                  <Text>{formatDate(property.createdAt)}</Text>
                </View>
              </View>
              <View className="flex-row items-center space-x-2">
                <Calendar size={16} className="text-gray-500" />
                <View>
                  <Text className="text-gray-600 text-sm">Last updated</Text>
                  <Text>{formatDate(property.updatedAt)}</Text>
                </View>
              </View>
            </View>
          </View> */}

          {/* Buttons */}
          <View className="flex-row justify-end space-x-4 mt-4">
            <TouchableOpacity onPress={onClose} className="flex-row items-center border border-gray-300 px-4 py-2 rounded-lg">
              <X size={16} className="mr-1 text-gray-600" />
              <Text>Close</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={onEdit} className="flex-row items-center bg-blue-600 px-4 py-2 rounded-lg">
              <Edit size={16} className="mr-1 text-white" />
              <Text className="text-white">Edit Property</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </View>
    </Modal>
  );
};

export default PropertyDetailsModal;
