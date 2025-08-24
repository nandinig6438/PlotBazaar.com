import React from 'react';
import { View, Text, TextInput } from 'react-native';

interface LocationDetailsData {
  city: string;
  locality: string;
  subLocality: string;
  apartmentSociety: string;
  plotNumber: string;
  pinCode: string;
}

interface LocationDetailsStepProps {
  data: LocationDetailsData;
  onUpdate: (data: Partial<LocationDetailsData>) => void;
}

const LocationDetailsStep2: React.FC<LocationDetailsStepProps> = ({ data, onUpdate }) => {
  return (
    <View className="space-y-6 p-4">
      {/* Heading */}
      <View className="mb-6">
        <Text className="text-2xl font-semibold text-gray-800 mb-1">
          Where is your property located?
        </Text>
        <Text className="text-gray-600">
          An accurate location helps you connect with the right buyers
        </Text>
      </View>

      {/* Grid Fields */}
      <View className="flex flex-col space-y-4">
        {/* City */}
        <View>
          <Text className="text-sm font-medium text-gray-700 mb-1">City</Text>
          <TextInput
            className="border border-gray-300 rounded px-3 py-2 focus:border-blue-500"
            placeholder="Enter City"
            value={data.city}
            onChangeText={(text) => onUpdate({ city: text })}
          />
        </View>

        {/* Locality */}
        <View>
          <Text className="text-sm font-medium text-gray-700 mb-1">Locality</Text>
          <TextInput
            className="border border-gray-300 rounded px-3 py-2 focus:border-blue-500"
            placeholder="Enter locality"
            value={data.locality}
            onChangeText={(text) => onUpdate({ locality: text })}
          />
        </View>

        {/* Sub Locality */}
        <View>
          <Text className="text-sm font-medium text-gray-700 mb-1">
            Sub Locality <Text className="text-red-500">*</Text>
          </Text>
          <TextInput
            className="border border-gray-300 rounded px-3 py-2 focus:border-blue-500"
            placeholder="Enter sub locality"
            value={data.subLocality}
            onChangeText={(text) => onUpdate({ subLocality: text })}
          />
        </View>

        {/* Apartment / Society */}
        <View>
          <Text className="text-sm font-medium text-gray-700 mb-1">Apartment / Society (Optional)</Text>
          <TextInput
            className="border border-gray-300 rounded px-3 py-2 focus:border-blue-500"
            placeholder="Enter apartment name"
            value={data.apartmentSociety}
            onChangeText={(text) => onUpdate({ apartmentSociety: text })}
          />
        </View>

        {/* Plot Number */}
        <View>
          <Text className="text-sm font-medium text-gray-700 mb-1">Plot No. (Optional)</Text>
          <TextInput
            className="border border-gray-300 rounded px-3 py-2 focus:border-blue-500 max-w-md"
            placeholder="Enter plot no."
            value={data.plotNumber}
            onChangeText={(text) => onUpdate({ plotNumber: text })}
          />
        </View>


        {/* Pincode */}
        <View>
          <Text className="text-sm font-medium text-gray-700 mb-1">Pincode</Text>
          <TextInput
            className="border border-gray-300 rounded px-3 py-2 pb-3 focus:border-blue-500 max-w-md"
            placeholder="Enter pincode"
            keyboardType="numeric"
            maxLength={6}
            value={data.pinCode}
            onChangeText={(text) => onUpdate({ pinCode: text })}
          />
        </View>
      </View>


      {/* Property Score */}
      <View className="bg-gray-100 border border-gray-300 rounded-lg p-4 flex-row items-center space-x-4">
        <View className="w-16 h-16 rounded-full border-4 border-green-400 items-center justify-center flex">
          <Text className="text-green-600 font-bold text-lg">34%</Text>
        </View>
        <View className="flex-1">
          <Text className="font-semibold text-gray-800">Property Score</Text>
          <Text className="text-sm text-gray-600">Better your property score, greater your visibility</Text>
        </View>
      </View>

      {/* Location Tips */}
      <View className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <Text className="font-medium text-blue-800 mb-2">Why we need location details?</Text>
        <View className="space-y-1">
          <Text className="text-sm text-blue-700">• Location helps buyers find your property easily</Text>
          <Text className="text-sm text-blue-700">• Buyers can search properties by specific areas</Text>
          <Text className="text-sm text-blue-700">• We ensure complete privacy - exact address is never shown</Text>
        </View>
      </View>
    </View>
  );
};

export default LocationDetailsStep2;
