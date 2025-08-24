import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../components/navigationTypes'; 

export const Benefits = () => {
  type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
    const navigation = useNavigation<NavigationProp>();
  return (
    // <ScrollView className="bg-white py-10">
    <ScrollView
      className="bg-white mt-3 p-4 rounded-lg shadow mx-3 my-2"
      contentContainerStyle={{ paddingVertical: 40}}
    >
      <View className="px-4">
        <View className="max-w-screen-lg mx-auto">
          <View className="mb-8">
            <Text className="text-gray-500 font-medium mb-4">ADDITIONAL BENEFITS</Text>
            <Text className="text-3xl font-bold text-gray-900 mb-8">
              Everything plotbazaar does to sell or rent out your property faster...
            </Text>
          </View>

          <View className="space-y-6 mb-12">
            <Text className="text-gray-700 text-base leading-relaxed">
              Post free property ads on plotbazaar.com, India's No. 1 property portal, to find genuine buyers and tenants. If you are the owner of a house, flat, apartment, villa, or any other residential property, you can conveniently list your property for rent or sale on our online platform.
            </Text>

            <Text className="text-gray-700 text-base leading-relaxed">
              Also, find ideal tenants and buyers quickly to lease or sell your land, office space, shop, showroom, or any other commercial real estate. Whether you are a property owner, builder or broker, you can rent or sell property online on plotbazaar.com with ease.
            </Text>

            <Text className="text-gray-700 text-base leading-relaxed">
              plotbazaar.com is one of the most trustworthy portals buyers and tenants online for flats, independent houses, offices, shops, showrooms, warehouses, land and factories. What makes plotbazaar.com unique is our high-quality website traffic and reach to millions of households across India and abroad, who are looking to buy or rent residential or commercial properties across India.
            </Text>
          </View>

          <TouchableOpacity className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md items-center" onPress={() => navigation.navigate('Stepper-Form')}>
            <Text className="text-white text-base font-medium">Begin to Post your Property</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};
