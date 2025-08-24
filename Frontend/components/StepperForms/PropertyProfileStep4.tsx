import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { SelectList } from 'react-native-dropdown-select-list';

interface PropertyProfileData {
  plotArea: string;
  builtArea: string;
  length: string;
  breadth: string;
  facing: string;
  floors: string;
  openSides: string;
  floorNumber?: number;
  numberOfBedrooms?: number;
  bathrooms?: number;
  furnishing?: string;
  availableFor?: string;
  clearTitle: boolean;
  registryAvailable: boolean;
  taxReceiptsAvailable: boolean;
  anyDispute: boolean;
  boundaryWall: boolean;
  construction: boolean;
  possession: string;
  ownership: string;
  age: string;
}

interface PropertyProfileStepProps {
  data: PropertyProfileData;
  onUpdate: (data: Partial<PropertyProfileData>) => void;
}

const PropertyProfileStep4: React.FC<PropertyProfileStepProps> = ({ data, onUpdate }) => {

  const [customBedrooms, setCustomBedrooms] = useState("");
  const [customBathrooms, setCustomBathrooms] = useState("");
  const [customAvailability, setCustomAvailability] = useState("");
  const [customFloorNumber, setCustomFloorNumber] = useState("");
  return (
    <ScrollView className="space-y-6 px-4 py-6">
      <Text className="text-2xl font-semibold text-gray-800 mb-4">Tell us about your property</Text>

      {/* Plot & Built Area */}
      <View className="bg-white p-4 rounded-lg shadow space-y-4">
        <Text className="text-lg font-medium text-gray-800">Add Area Details</Text>

        {['plotArea', 'builtArea'].map((key) => (
          <View key={key} className="space-y-1">
            <Text className="text-sm text-gray-700">{key === 'plotArea' ? 'Plot Area (Sq ft)' : 'Built Area (Sq ft)'}</Text>
            <TextInput
              className="border border-gray-300 rounded px-3 py-2"
              placeholder="Enter area"
              value={data[key as 'plotArea' | 'builtArea']}
              onChangeText={(val) => onUpdate({ [key]: val })}
              keyboardType="numeric"
            />
          </View>
        ))}
      </View>

      {/* Length & Breadth */}
      <View className="bg-white p-4 rounded-lg shadow space-y-4">
        <Text className="text-lg font-medium text-gray-800">Property Dimensions (Optional)</Text>
        <View className="space-y-2">
          <Text className="text-sm text-gray-700">Length of plot (in Ft.)</Text>
          <TextInput
            className="border border-gray-300 rounded px-3 py-2"
            placeholder="Enter length"
            value={data.length}
            onChangeText={(val) => onUpdate({ length: val })}
            keyboardType="numeric"
          />
        </View>
        <View className="space-y-2">
          <Text className="text-sm text-gray-700">Breadth of plot (in Ft.)</Text>
          <TextInput
            className="border border-gray-300 rounded px-3 py-2"
            placeholder="Enter breadth"
            value={data.breadth}
            onChangeText={(val) => onUpdate({ breadth: val })}
            keyboardType="numeric"
          />
        </View>
      </View>

      {/*no of bedrooms */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">No. of Bedrooms</Text>
        <View className="flex-row flex-wrap gap-2">
          {[
            { label: '1 RK/1 BHK', value: 1 },
            { label: '2 BHK', value: 2 },
            { label: '3 BHK', value: 3 },
            { label: '4 BHK', value: 4 },
            { label: '5 BHK', value: 5 },
            { label: 'Other', value: 'other' }
          ].map((option) => (
            <TouchableOpacity
              key={option.label}
              className={`px-4 py-2 rounded ${data.numberOfBedrooms === option.value ? 'bg-blue-500' : 'border border-gray-300'}`}
              onPress={() => {
                if (option.value === 'other') {
                  onUpdate({ numberOfBedrooms: undefined });
                } else {
                  onUpdate({ numberOfBedrooms: option.value as number });
                  setCustomBedrooms('');
                }
              }}
            >
              <Text className={`text-sm ${data.numberOfBedrooms === option.value ? 'text-white' : 'text-gray-700'}`}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {/* Show input if 'Other' is selected */}
        {data.numberOfBedrooms === undefined && (
          <TextInput
            className="border border-gray-300 rounded px-3 py-2 mt-2"
            placeholder="Enter number of bedrooms"
            value={customBedrooms}
            onChangeText={(val) => {
               const num = parseInt(val) || 0;
                if (!isNaN(num)) {
                onUpdate({ numberOfBedrooms: num });
              setCustomBedrooms(val);
            }}}
            keyboardType="numeric"
          />
        )}
      </View>

      {/* no of bathrooms */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">No. of Bathrooms</Text>
        <View className="flex-row flex-wrap gap-2">
          {[
            { label: '1 ', value: 1 },
            { label: '2 ', value: 2 },
            { label: '3 ', value: 3 },
            { label: '4 ', value: 4 },
            { label: '5 ', value: 5 },
            { label: 'Other', value: 'other' }
          ].map((option) => (
            <TouchableOpacity
              key={option.label}
              className={`px-4 py-2 rounded ${data.bathrooms === option.value ? 'bg-blue-500' : 'border border-gray-300'}`}
              onPress={() => {
                if (option.value === 'other') {
                  onUpdate({ bathrooms: undefined });
                } else {
                  onUpdate({ bathrooms: option.value as number });
                  setCustomBathrooms('');
                }
              }}
            >
              <Text className={`text-sm ${data.bathrooms === option.value ? 'text-white' : 'text-gray-700'}`}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {/* Show input if 'Other' is selected */}
        {data.bathrooms === undefined && (
          <TextInput
            className="border border-gray-300 rounded px-3 py-2 mt-2"
            placeholder="Enter number of Bathrooms"
            value={customBathrooms}
            onChangeText={(val) => {
              const num = parseInt(val) || 0;
              onUpdate({ bathrooms: num });
              setCustomBathrooms(val);
            }}
            keyboardType="numeric"
          />
        )}
      </View>

      {/* Available for */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">Available for</Text>
        <View className="flex-row flex-wrap gap-2">
          {[
            { label: 'Single Women ', value: 1 },
            { label: 'Family ', value: 2 },
            { label: 'Single Men ', value: 3 },
            { label: 'Living ', value: 4 },
            { label: 'Tenants with Company Lease ', value: 5 },
            { label: 'Other', value: 'other' }
          ].map((option) => (
            <TouchableOpacity
              key={option.label}
              className={`px-4 py-2 rounded ${data.availableFor === option.value ? 'bg-blue-500' : 'border border-gray-300'}`}
              onPress={() => {
                if (option.value === 'other') {
                  onUpdate({ availableFor: undefined });
                } else {
                  onUpdate({ availableFor: option.value as string });
                  setCustomAvailability('');
                }
              }}
            >
              <Text className={`text-sm ${data.availableFor === option.value ? 'text-white' : 'text-gray-700'}`}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {/* Show input if 'Other' is selected */}
        {data.availableFor === undefined && (
          <TextInput
            className="border border-gray-300 rounded px-3 py-2 mt-2"
            placeholder="Available for"
            value={customAvailability}
            onChangeText={(val) => {
              setCustomAvailability(val);
              // const num = parseInt(val, 10);
              // if (!isNaN(num)) {
              //   onUpdate({ availableFor: num });
              // }
            }}
          // keyboardType="numeric"
          />
        )}
      </View>

      {/* floor number */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">Floor Number</Text>
        <View className="flex-row flex-wrap gap-2">
          {[
            { label: '1 ', value: 1 },
            { label: '2 ', value: 2 },
            { label: '3 ', value: 3 },
            { label: '4 ', value: 4 },
            { label: '5 ', value: 5 },
            { label: 'Other', value: 'other' }
          ].map((option) => (
            <TouchableOpacity
              key={option.label}
              className={`px-4 py-2 rounded ${data.floorNumber === option.value ? 'bg-blue-500' : 'border border-gray-300'}`}
              onPress={() => {
                if (option.value === 'other') {
                  onUpdate({ floorNumber: undefined });
                } else {
                  onUpdate({ floorNumber: option.value as number });
                  setCustomFloorNumber('');
                }
              }}
            >
              <Text className={`text-sm ${data.floorNumber === option.value ? 'text-white' : 'text-gray-700'}`}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {/* Show input if 'Other' is selected */}
        {data.floorNumber === undefined && (
          <TextInput
            className="border border-gray-300 rounded px-3 py-2 mt-2"
            placeholder="Enter number of Floor"
            value={customFloorNumber}
            onChangeText={(val) => {
              const num = parseInt(val) || 0;
              onUpdate({ floorNumber: num });
              setCustomFloorNumber(val);
            }}
            keyboardType="numeric"
          />
        )}
      </View>


      {/* Floors Allowed */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">Floors Allowed For Construction</Text>
        <TextInput
          className="border border-gray-300 rounded px-3 py-2"
          placeholder="No. of floors"
          value={data.floors}
          onChangeText={(val) => onUpdate({ floors: val })}
          keyboardType="numeric"
        />
      </View>

      {/* Facing of property */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">Facing?</Text>
        <View className="flex-row flex-wrap gap-2">
          {['East', 'West', 'North', 'South'].map((val) => (
            <TouchableOpacity
              key={val}
              className={`px-4 py-2 rounded ${data.facing === val ? 'bg-blue-500' : 'border border-gray-300'}`}
              onPress={() => onUpdate({ facing: val })}
            >
              <Text className={`text-sm ${data.facing === val ? 'text-white' : 'text-gray-700'}`}>{val}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Boundary Wall */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">Is there a boundary wall?</Text>
        <View className="flex-row space-x-4">
          {['Yes', 'No'].map((label) => (
            <TouchableOpacity
              key={label}
              className={`px-4 py-2 rounded ${data.boundaryWall === (label === 'Yes') ? 'bg-blue-500' : 'border border-gray-300'}`}
              onPress={() => onUpdate({ boundaryWall: label === 'Yes' })}
            >
              <Text className={`text-sm ${data.boundaryWall === (label === 'Yes') ? 'text-white' : 'text-gray-700'}`}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Open Sides */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">No. of open sides</Text>
        <View className="flex-row flex-wrap gap-2">
          {['1', '2', '3', '4+'].map((val) => (
            <TouchableOpacity
              key={val}
              className={`px-4 py-2 rounded ${data.openSides === val ? 'bg-blue-500' : 'border border-gray-300'}`}
              onPress={() => onUpdate({ openSides: val })}
            >
              <Text className={`text-sm ${data.openSides === val ? 'text-white' : 'text-gray-700'}`}>{val}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Clear title */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">Clear Title?</Text>
        <View className="flex-row space-x-4">
          {['Yes', 'No'].map((label) => (
            <TouchableOpacity
              key={label}
              className={`px-4 py-2 rounded ${data.clearTitle === (label === 'Yes') ? 'bg-blue-500' : 'border border-gray-300'
                }`}
              onPress={() => onUpdate({ clearTitle: label === 'Yes' })}
            >
              <Text
                className={`text-sm ${data.clearTitle === (label === 'Yes') ? 'text-white' : 'text-gray-700'
                  }`}
              >
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Registry Available */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">Registry Available?</Text>
        <View className="flex-row space-x-4">
          {['Yes', 'No'].map((label) => (
            <TouchableOpacity
              key={label}
              className={`px-4 py-2 rounded ${data.registryAvailable === (label === 'Yes') ? 'bg-blue-500' : 'border border-gray-300'
                }`}
              onPress={() => onUpdate({ registryAvailable: label === 'Yes' })}
            >
              <Text
                className={`text-sm ${data.registryAvailable === (label === 'Yes') ? 'text-white' : 'text-gray-700'
                  }`}
              >
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Tax Receipts Available */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">Tax Receipts Available?</Text>
        <View className="flex-row space-x-4">
          {['Yes', 'No'].map((label) => (
            <TouchableOpacity
              key={label}
              className={`px-4 py-2 rounded ${data.taxReceiptsAvailable === (label === 'Yes') ? 'bg-blue-500' : 'border border-gray-300'
                }`}
              onPress={() => onUpdate({ taxReceiptsAvailable: label === 'Yes' })}
            >
              <Text
                className={`text-sm ${data.taxReceiptsAvailable === (label === 'Yes') ? 'text-white' : 'text-gray-700'
                  }`}
              >
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      {/* Any Dispute */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">Any Legal Dispute?</Text>
        <View className="flex-row space-x-4">
          {['Yes', 'No'].map((label) => (
            <TouchableOpacity
              key={label}
              className={`px-4 py-2 rounded ${data.anyDispute === (label === 'Yes') ? 'bg-blue-500' : 'border border-gray-300'
                }`}
              onPress={() => onUpdate({ anyDispute: label === 'Yes' })}
            >
              <Text
                className={`text-sm ${data.anyDispute === (label === 'Yes') ? 'text-white' : 'text-gray-700'
                  }`}
              >
                {label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Construction */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">Any construction done?</Text>
        <View className="flex-row space-x-4">
          {['Yes', 'No'].map((label) => (
            <TouchableOpacity
              key={label}
              className={`px-4 py-2 rounded ${data.construction === (label === 'Yes') ? 'bg-blue-500' : 'border border-gray-300'}`}
              onPress={() => onUpdate({ construction: label === 'Yes' })}
            >
              <Text className={`text-sm ${data.construction === (label === 'Yes') ? 'text-white' : 'text-gray-700'}`}>{label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Possession */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">Possession By</Text>
        <SelectList
          data={[
            { key: 'immediate', value: 'Immediate' },
            { key: 'within-3-months', value: 'Within 3 months' },
            { key: 'within-6-months', value: 'Within 6 months' },
            { key: 'within-1-year', value: 'Within 1 year' },
            { key: 'under construction', value: 'under construction' },
          ]}
          setSelected={(key: string) => onUpdate({ possession: key })}
          save="key"
          defaultOption={{ key: data.possession, value: data.possession }}
          boxStyles={{ backgroundColor: 'white' }}
        />
      </View>

      {/* Ownership */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">Ownership</Text>
        <View className="flex-row flex-wrap gap-2">
          {['Freehold', 'Leasehold', 'Co-operative society'].map((type) => (
            <TouchableOpacity
              key={type}
              className={`px-4 py-2 rounded ${data.ownership === type ? 'bg-blue-500' : 'border border-gray-300'}`}
              onPress={() => onUpdate({ ownership: type })}
            >
              <Text className={`text-sm ${data.ownership === type ? 'text-white' : 'text-gray-700'}`}>{type}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Age of Property */}
      <View className="bg-white p-4 rounded-lg shadow space-y-2">
        <Text className="text-sm text-gray-700">Age of Property(in years)</Text>
        <TextInput
          className="border border-gray-300 rounded px-3 py-2"
          placeholder="Age of Property"
          value={data.age}
          onChangeText={(val) => onUpdate({ age: val })}
        />
      </View>

      {/* Property Score */}
      <View className="bg-gray-50 border border-gray-200 p-4 rounded-lg flex-row items-center space-x-4">
        <View className="w-16 h-16 rounded-full border-4 border-green-400 items-center justify-center flex">
          <Text className="text-xl font-bold text-green-600">54%</Text>
        </View>
        <View>
          <Text className="font-semibold text-gray-800">Property Score</Text>
          <Text className="text-sm text-gray-600">Better your property score, greater your visibility</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default PropertyProfileStep4;
