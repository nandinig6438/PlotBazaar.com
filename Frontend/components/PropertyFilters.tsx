import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Switch, FlatList } from 'react-native';
import { ChevronDown, ChevronUp } from 'lucide-react-native';

const PropertyFilters: React.FC = () => {
  const [budgetRange, setBudgetRange] = useState([0, 100000]);
  const [seenToggle, setSeenToggle] = useState(false);
  const [photoToggle, setPhotoToggle] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    budget: true,
    bedrooms: true,
    propertyType: true,
    amenities: false,
    localities: false,
    availability: false,
    furnishing: false,
  });

  const toggleSection = (key: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const localities = [
    { name: 'Dwarka', count: '4.6 K' },
    { name: 'Golf Course Ext Road', count: '4.2 K' },
    { name: 'Noida Extension', count: '4.3 K' },
    { name: 'Greater Noida West', count: '4.3 K' },
    { name: 'Sector 65 Gurgaon', count: '4.2 K' },
  ];

  const amenities = ['Parking', 'Park', 'Power Backup', 'Vaastu Compliant', 'Lift'];

  const sectionHeader = (label: string, key: keyof typeof expandedSections) => (
    <TouchableOpacity
      onPress={() => toggleSection(key)}
      className="flex-row justify-between items-center px-4 py-3 border-b bg-white"
    >
      <Text className="font-medium text-base">{label}</Text>
      {expandedSections[key] ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
    </TouchableOpacity>
  );

  const renderOptions = (options: string[]) => (
    <View className="flex-wrap flex-row px-4 pb-4 bg-white">
      {options.map((opt) => (
        <TouchableOpacity
          key={opt}
          className="border border-gray-300 rounded px-2 py-1 m-1"
        >
          <Text className="text-xs">+ {opt}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View className="bg-white rounded shadow p-0 w-full">
      {/* Hide Already Seen Toggle */}
      <View className="flex-row justify-between items-center px-4 py-3 border-b">
        <Text className="text-sm font-medium">Hide already seen</Text>
        <Switch
          value={seenToggle}
          onValueChange={setSeenToggle}
          trackColor={{ false: '#ccc', true: '#3b82f6' }}
        />
      </View>

      {/* Budget */}
      {sectionHeader('Budget', 'budget')}
      {expandedSections.budget && (
        <View className="px-4 pb-4 bg-white">
          <Text className="text-sm text-gray-500">Custom slider can go here</Text>
          <View className="flex-row justify-between mt-2">
            <Text className="text-xs">Min: ₹0</Text>
            <Text className="text-xs">Max: ₹200000</Text>
          </View>
        </View>
      )}

      {/* Bedrooms */}
      {sectionHeader('No. of Bedrooms', 'bedrooms')}
      {expandedSections.bedrooms && renderOptions(['1 RK/1 BHK', '2 BHK', '3 BHK', '4 BHK', '5 BHK'])}

      {/* Property Type */}
      {sectionHeader('Type of property', 'propertyType')}
      {expandedSections.propertyType &&
        renderOptions([
          'Residential Apartment',
          'Independent/Builder Floor',
          'Independent House/Villa',
          '1 RK/ Studio Apartment',
          'Farm House',
        ])}

      {/* Localities */}
      {sectionHeader('Localities', 'localities')}
      {expandedSections.localities && (
        <View className="px-4 pb-4 bg-white">
          {localities.map((loc) => (
            <View key={loc.name} className="flex-row justify-between items-center py-1">
              <Text className="text-sm">{loc.name}</Text>
              <Text className="text-xs text-gray-500">{loc.count}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Available For */}
      {sectionHeader('Available for', 'availability')}
      {expandedSections.availability &&
        renderOptions(['Family', 'Single Women', 'Single Men', 'Tenants with Company Lease'])}

      {/* Amenities */}
      {sectionHeader('Amenities', 'amenities')}
      {expandedSections.amenities && renderOptions(amenities)}

      {/* Furnishing */}
      {sectionHeader('Furnishing status', 'furnishing')}
      {expandedSections.furnishing &&
        renderOptions(['Semifurnished', 'Furnished', 'Unfurnished'])}

      {/* Properties with photos Toggle */}
      <View className="flex-row justify-between items-center px-4 py-3 border-t">
        <Text className="text-sm font-medium">Properties with photos</Text>
        <Switch
          value={photoToggle}
          onValueChange={setPhotoToggle}
          trackColor={{ false: '#ccc', true: '#3b82f6' }}
        />
      </View>
    </View>
  );
};

export default PropertyFilters;
