import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { FileText, Camera, DollarSign } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../components/navigationTypes'; 


export const HowItWorks = () => {
  type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home', 'Stepper-Form'>;
    const navigation = useNavigation<NavigationProp>();
  const steps = [
    {
      number: '01',
      title: 'Add details of your property',
      description:
        'Begin by telling us the few basic details about your property like your property type, location, No. of rooms etc',
      icon: FileText,
      color: 'bg-orange-100 text-orange-600',
    },
    {
      number: '02',
      title: 'Upload Photos & Videos',
      description:
        'Upload photos and videos of your property either via your desktop device or from your mobile phone',
      icon: Camera,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      number: '03',
      title: 'Add Pricing & Ownership',
      description:
        "Just update your property's ownership details and your expected price and your property is ready for posting",
      icon: DollarSign,
      color: 'bg-purple-100 text-purple-600',
    },
  ];

  return (
    <ScrollView className="bg-gray-50 mt-3 p-4 rounded-lg shadow mx-3"
      contentContainerStyle={{ paddingVertical: 40}}> 
      <View className="px-6">
        <View className="mb-12 items-center">
          <Text className="text-blue-600 font-medium mb-2">HOW TO POST</Text>
          <Text className="text-3xl font-bold text-gray-900 text-center mb-2">
            Post Your Property in
          </Text>
          <Text className="text-3xl font-bold text-gray-900 text-center">
            3 Simple Steps
          </Text>
        </View>

        <View className="flex flex-col md:flex-row gap-6">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <View
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 flex-1 items-center"
              >
                <View className={`w-16 h-16 rounded-full ${step.color} flex items-center justify-center mb-4`}>
                  <IconComponent size={32} />
                </View>
                <Text className="text-lg font-bold text-gray-900 text-center mb-2">
                  {step.number}. {step.title}
                </Text>
                <Text className="text-gray-600 text-center text-sm">
                  {step.description}
                </Text>
              </View>
            );
          })}
        </View>

        <View className="items-center mt-10">
          <TouchableOpacity className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md" onPress={() => navigation.navigate('Stepper-Form')}>
            <Text className="text-white text-base font-medium">Begin to Post your Property</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};