import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Image,
  Platform
} from 'react-native';
import * as ImagePicker from 'expo-image-picker'; // or react-native-image-picker
import * as DocumentPicker from 'expo-document-picker'; // optional fallback for web

interface BasicDetailsData {
  purpose: 'sell' | 'rent/lease';
  propertyType: 'residential' | 'commercial' | 'agriculture' | 'industrial';
  category: string;
  ownerName?: string;
  contactNumber?: string;
  alternateNumber?: string;
  email?: string;
  passportPhoto?: string;
  
}

interface BasicDetailsStepProps {
  data: BasicDetailsData;
  onUpdate: (data: Partial<BasicDetailsData>) => void;
  onImagePicked: (uri: string) => void;
  // onContinue: () => void; // Add this for stepper navigation
}

const BasicDetailsStep1: React.FC<BasicDetailsStepProps> = ({ data, onUpdate}) => {

  const getCategories = () => {
    switch (data.propertyType) {
      case 'residential':
        return ['Plots', 'Flats', 'Independent House', 'Villas'];
      case 'commercial':
        return ['Shops', 'Offices', 'Showrooms'];
      case 'agriculture':
        return ['Farmhouses', 'Agriculture Land'];
      case 'industrial':
        return ['Warehouses', 'Industrial Land'];
      default:
        return [];
    }
  };
 const onImagePicked = (uri: string) => {
    onUpdate({ passportPhoto: uri });
  };

  const pickImage = async () => {
    if (Platform.OS === 'web') {
      // Trigger file input manually
      const input = document.createElement('input');
      input.type = 'file';
      input.accept = 'image/*';
      input.onchange = (e: any) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = () => {
            onImagePicked(reader.result as string);
          };
          reader.readAsDataURL(file);
        }
      };
      input.click();
    } else {
      // For Android/iOS
      const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (!permission.granted) {
        alert('Permission is required to access photos');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        quality: 0.5,
        base64: false,
      });

      if (!result.canceled) {
        onImagePicked(result.assets[0].uri);
      }
    }
  };

  const categories = getCategories();

  return (
    <ScrollView className="px-4 py-6 space-y-6">
      {/* Header */}
      <View>
        <Text className="text-center text-2xl font-bold text-slate-800 mb-4">
          Welcome! Fill out basic details
        </Text>
      </View>

      {/* Purpose Selection */}
      <View>
        <Text className="text-lg font-semibold text-gray-700 mb-2">I'm looking to</Text>
        <View className="flex-row space-x-4">
          {['sell', 'rent/lease'].map((val) => (
            <TouchableOpacity
              key={val}
              className={`px-6 py-2 rounded-full ${
                data.purpose === val ? 'bg-blue-600' : 'border border-gray-300 bg-white'
              }`}
              onPress={() => onUpdate({ purpose: val as 'sell' | 'rent/lease' })}
            >
              <Text className={`text-sm ${data.purpose === val ? 'text-white' : 'text-gray-700'}`}>
                {val === 'sell' ? 'Sell' : 'Rent / Lease'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Property Type */}
      <View>
        <Text className="text-lg font-semibold text-gray-700 mb-2">
          What kind of property do you have?
        </Text>
        <View className="flex-row flex-wrap gap-2">
          {['residential', 'commercial', 'agriculture', 'industrial'].map((type) => (
            <TouchableOpacity
              key={type}
              className={`flex-1 border rounded-lg p-4 items-center ${
                data.propertyType === type ? 'border-blue-500 bg-blue-100' : 'border-gray-300'
              }`}
              onPress={() =>
                onUpdate({ propertyType: type as BasicDetailsData['propertyType'], category: '' })
              }
            >
              <Text className="text-sm font-medium capitalize">{type}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Category Buttons */}
      {data.propertyType && (
        <View>
          <Text className="text-lg font-semibold text-gray-700 mb-2">Property Category</Text>
          <View className="flex-row flex-wrap">
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                className={`px-4 py-2 m-1 rounded-full ${
                  data.category === cat ? 'bg-blue-600' : 'border border-gray-300 bg-white'
                }`}
                onPress={() => onUpdate({ category: cat })}
              >
                <Text className={`text-sm ${data.category === cat ? 'text-white' : 'text-gray-700'}`}>
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Owner Details Section */}
      <View className="mt-4">
        <Text className="text-xl font-bold text-slate-800 mb-2">Owner Details</Text>

        <TextInput
          placeholder="Owner Name"
          className="border border-gray-300 rounded-md p-2 mb-3"
          value={data.ownerName}
          onChangeText={(text) => onUpdate({ ownerName: text })}
        />
        <TextInput
          placeholder="Contact Number"
          keyboardType="phone-pad"
          className="border border-gray-300 rounded-md p-2 mb-3"
          value={data.contactNumber}
          onChangeText={(text) => onUpdate({ contactNumber: text })}
        />
        <TextInput
          placeholder="Alternate Number"
          keyboardType="phone-pad"
          className="border border-gray-300 rounded-md p-2 mb-3"
          value={data.alternateNumber}
          onChangeText={(text) => onUpdate({ alternateNumber: text })}
        />
        <TextInput
          placeholder="Email ID"
          keyboardType="email-address"
          className="border border-gray-300 rounded-md p-2 mb-3"
          value={data.email}
          onChangeText={(text) => onUpdate({ email: text })}
        />

        {/* Passport Photo Upload */}
        <TouchableOpacity
          className="border border-dashed border-gray-400 rounded-md p-4 items-center justify-center mb-4"
          onPress={() => pickImage()}

        >
         {data.passportPhoto ? (
        <Image source={{ uri: data.passportPhoto }} className="w-20 h-20 rounded-full" />
      ) : (
        <Text className="text-gray-500">Upload Passport Size Photo</Text>
      )}
        </TouchableOpacity>
      </View>

      {/* Property Score */}
      <View className="bg-gray-100 p-4 rounded-lg mt-4 flex-row items-center space-x-4">
        <View className="w-16 h-16 rounded-full border-4 border-gray-300 items-center justify-center">
          <Text className="text-center text-lg font-bold text-gray-700">0%</Text>
        </View>
        <View>
          <Text className="font-semibold text-gray-800">Property Score</Text>
          <Text className="text-sm text-gray-600">
            Better your property score, greater your visibility
          </Text>
        </View>
      </View>

      {/* Continue Button */}
      {/* <View className="mt-6">
        <TouchableOpacity
          className="bg-blue-600 py-3 rounded-full items-center"
          onPress={onContinue}
        >
          <Text className="text-white font-semibold text-lg">Continue</Text>
        </TouchableOpacity>
      </View> */}
    </ScrollView>
  );
};

export default BasicDetailsStep1;
