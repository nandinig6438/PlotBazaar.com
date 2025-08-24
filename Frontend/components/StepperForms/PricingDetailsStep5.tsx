import React, { useState } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity } from 'react-native';
// import Checkbox from '@react-native-community/checkbox';
import { Checkbox } from 'react-native-paper';
interface PricingDetailsData {
  expectedPrice: string;
  pricePerSqFt: string;
  priceInWords: string;
  allInclusivePrice: boolean;
  taxGovtCharges: boolean;
  priceNegotiable: boolean;
  loanApproved: boolean;
  agreeCommu: boolean
  // siteVisitAvailable: boolean;        
  // phoneCallsAllowed: boolean;          
  // whatsappMessagesAllowed: boolean;
  agreeTD: boolean;
  description: string;
}

interface PricingDetailsStepProps {
  data: PricingDetailsData;
  onUpdate: (data: Partial<PricingDetailsData>) => void;
}

const PricingDetailsStep5: React.FC<PricingDetailsStepProps> = ({ data, onUpdate }) => {
  return (
    <ScrollView className="p-4 space-y-6">
      {/* Heading */}
      <View>
        <Text className="text-2xl font-semibold text-gray-800 mb-1">Pricing & Final Details</Text>
        <Text className="text-gray-600">Set your price and add final touches to your listing</Text>
      </View>

      {/* Price Details Card */}
      <View className="bg-white p-4 rounded-lg border border-gray-200">
        <Text className="text-lg font-medium text-gray-800 mb-4">Price Details</Text>

        {/* Inputs */}
        <View className="space-y-4">
          <View>
            <Text className="text-sm font-medium text-gray-700 mb-1">₹ Expected Price</Text>
            <TextInput
              className="border border-gray-300 rounded px-3 py-2"
              placeholder="Enter price"
              value={data.expectedPrice}
              keyboardType="numeric"
              onChangeText={(text) => onUpdate({ expectedPrice: text })}
            />
          </View>

          <View>
            <Text className="text-sm font-medium text-gray-700 mb-1">₹ Price per sq ft.</Text>
            <TextInput
              className="border border-gray-300 rounded px-3 py-2"
              placeholder="Price per sq ft"
              value={data.pricePerSqFt}
              keyboardType="numeric"
              onChangeText={(text) => onUpdate({ pricePerSqFt: text })}
            />
          </View>

          <View>
            <Text className="text-sm font-medium text-gray-700 mb-1">₹ Price in words</Text>
            <TextInput
              className="border border-gray-300 rounded px-3 py-2"
              placeholder="Enter price in words"
              value={data.priceInWords}
              onChangeText={(text) => onUpdate({ priceInWords: text })}
            />
          </View>
        </View>

        {/* Loan Approved */}
        <View className="bg-white p-4 rounded-lg shadow space-y-2">
          <Text className="text-sm text-gray-700">Loan Approved?</Text>
          <View className="flex-row space-x-4">
            {['Yes', 'No'].map((label) => (
              <TouchableOpacity
                key={label}
                className={`px-4 py-2 rounded ${data.loanApproved === (label === 'Yes') ? 'bg-blue-500' : 'border border-gray-300'
                  }`}
                onPress={() => onUpdate({ loanApproved: label === 'Yes' })}
              >
                <Text
                  className={`text-sm ${data.loanApproved === (label === 'Yes') ? 'text-white' : 'text-gray-700'
                    }`}
                >
                  {label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Checkboxes */}
        <View className="space-y-3 mt-6">
          <View className="flex-row items-center space-x-2">
            <Checkbox
              status={data.allInclusivePrice ? 'checked' : 'unchecked'}
              onPress={() =>
                onUpdate({ allInclusivePrice: !data.allInclusivePrice })
              }
            />
            <Text className="text-sm text-gray-700">All inclusive price</Text>
          </View>

          <View className="flex-row items-center space-x-2">
            <Checkbox
              status={data.taxGovtCharges ? 'checked' : 'unchecked'}
              onPress={() =>
                onUpdate({ taxGovtCharges: !data.taxGovtCharges })
              }
            />
            <Text className="text-sm text-gray-700">Tax and Govt. charges excluded</Text>
          </View>

          <View className="flex-row items-center space-x-2">
            <Checkbox
              status={data.priceNegotiable ? 'checked' : 'unchecked'}
              onPress={() =>
                onUpdate({ priceNegotiable: !data.priceNegotiable })
              }
            />
            <Text className="text-sm text-gray-700">Price Negotiable</Text>
          </View>
        </View>

        <TouchableOpacity className="mt-4">
          <Text className="text-blue-600 text-sm">Add more pricing details</Text>
        </TouchableOpacity>
      </View>

      {/* Description */}
      <View className="bg-white p-4 rounded-lg border border-gray-200">
        <Text className="text-lg font-medium text-gray-800 mb-2">What makes your property unique</Text>
        <Text className="text-sm text-gray-600 mb-3">
          Adding description will increase your listing visibility
        </Text>

        <TextInput
          className="border border-gray-300 rounded px-3 py-2 min-h-[120px] text-sm text-gray-800"
          multiline
          maxLength={500}
          placeholder="Share special details about your property like spacious rooms, well-maintained facilities..."
          value={data.description}
          onChangeText={(text) => onUpdate({ description: text })}
        />

        <View className="flex-row justify-between mt-1">
          <Text className="text-sm text-gray-500">Minimum 50 characters required</Text>
          <Text className="text-sm text-gray-500">{data.description.length}/500</Text>
        </View>
      </View>

      {/* Contact Preferences
      <View className="bg-white p-4 rounded-lg border border-gray-200">
        <Text className="text-lg font-medium text-gray-800 mb-4">Contact Preferences</Text>

        {[
          { label: 'Available for site visit', sub: 'Allow buyers to schedule property visits' },
          { label: 'Phone calls allowed', sub: 'Buyers can call you directly' },
          { label: 'WhatsApp messages', sub: 'Receive inquiries via WhatsApp' },
        ].map((item, idx) => (
          <View key={idx} className="flex-row flex-noWrap justify-between items-center p-4 border rounded-lg mb-2">
            <View>
              <Text className="font-medium text-gray-800">{item.label}</Text>
              <Text className="text-sm text-gray-600">{item.sub}</Text>
            </View>
              <Checkbox status={checked ? 'checked' : 'unchecked'}
               onPress={() => setChecked(!checked)} />
          </View>
        ))}
      </View> */}

      {/* Terms and Conditions */}
      <View className="bg-white p-4 rounded-lg border border-gray-200">
        <View className="space-y-4">
          <View className="flex-row space-x-2 items-start">
            <Checkbox
              status={data.agreeTD ? 'checked' : 'unchecked'}
              onPress={() =>
                onUpdate({ agreeTD: !data.agreeTD })
              }
            />
            <Text className="text-sm text-gray-700 flex-1 leading-relaxed">
              I agree to the{' '}
              <Text className="text-blue-600 underline">Terms & Conditions</Text>
              {' '}and confirm that all information provided is accurate.
            </Text>
          </View>

          <View className="flex-row space-x-2 items-start">
            <Checkbox
              status={data.agreeCommu ? 'checked' : 'unchecked'}
              onPress={() =>
                onUpdate({ agreeCommu: !data.agreeCommu })
              }
            />
            <Text className="text-sm text-gray-700 flex-1 leading-relaxed">
              I agree to receive marketing communications and property recommendations.
            </Text>
          </View>

        </View>
      </View>

      {/* Property Score */}
      <View className="bg-green-50 p-4 border border-green-200 rounded-lg flex-row items-center">
        <View className="w-16 h-16 rounded-full border-4 border-green-500 flex items-center justify-center">
          <Text className="text-green-600 font-bold text-xl">95%</Text>
        </View>
        <View className="ml-4">
          <Text className="font-semibold text-green-800">Excellent Property Score!</Text>
          <Text className="text-sm text-green-700">
            Your listing is almost complete and will have maximum visibility
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default PricingDetailsStep5;
