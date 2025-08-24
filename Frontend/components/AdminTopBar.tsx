import React, { useState, useRef } from 'react';
import { View, Text, TextInput, TouchableOpacity, Pressable, findNodeHandle } from 'react-native';
import { Bell, Search } from 'lucide-react-native';
import { Portal } from 'react-native-paper';

const TopBar: React.FC = () => {
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [dropdownPos, setDropdownPos] = useState({ top: 60, right: 40 });
  const profileRef = useRef(null);

  const handleProfilePress = () => {
    setDropdownVisible((prev) => !prev);
    // Optionally, calculate position for dropdown
    // For now, use fixed top/right values for simplicity
  };

  const handleOption = (option: string) => {
    setDropdownVisible(false);
    // Implement navigation or actions for each option
    if (option === 'Logout') {
      // Add logout logic here
    }
    // Add navigation for Profile and Settings if needed
  };

  return (
    <View className="bg-white border-b border-slate-200 px-8 py-4 flex-row items-center justify-between relative">
      {/* Search Input */}
      <View className="flex-1 flex-row justify-center">
        <View className="relative w-full max-w-xl">
          <Search size={18} color="#94a3b8" className="absolute left-3 top-3" />
          <TextInput
            placeholder="Search users, properties, inquiries..."
            className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg text-base bg-slate-50 w-full"
            placeholderTextColor="#94a3b8"
          />
        </View>
      </View>

      {/* Notification + Profile */}
      <View className="flex-row items-center space-x-6 ml-8">
        <TouchableOpacity className="relative p-2 rounded-lg">
          <Bell size={22} color="#475569" />
          <View className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full items-center justify-center">
            <Text className="text-xs text-white font-bold">3</Text>
          </View>
        </TouchableOpacity>

        <View className="flex-row items-center space-x-3 relative">
          <Pressable
            ref={profileRef}
            onPress={handleProfilePress}
            className="flex-row items-center space-x-3"
          >
            <View className="w-10 h-10 bg-blue-100 rounded-full items-center justify-center flex">
              <Text className="text-lg font-bold text-blue-700">SA</Text>
            </View>
            <Text className="text-base font-semibold text-slate-800">Sarah Admin</Text>
          </Pressable>
        </View>
      </View>

      {/* Portal Dropdown */}
      <Portal>
        {dropdownVisible && (
          <View
            style={{
              position: 'absolute',
              top: 72, // adjust as needed for your layout
              right: 48, // adjust as needed for your layout
              width: 176,
              backgroundColor: 'white',
              borderRadius: 12,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.12,
              shadowRadius: 12,
              borderWidth: 1,
              borderColor: '#e5e7eb',
              zIndex: 9999,
              elevation: 16,
            }}
          >
            <TouchableOpacity onPress={() => handleOption('Profile')} style={{ paddingVertical: 12, paddingHorizontal: 20 }}>
              <Text style={{ color: '#1e293b', fontSize: 16 }}>Profile</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleOption('Settings')} style={{ paddingVertical: 12, paddingHorizontal: 20 }}>
              <Text style={{ color: '#1e293b', fontSize: 16 }}>Settings</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleOption('Logout')} style={{ paddingVertical: 12, paddingHorizontal: 20 }}>
              <Text style={{ color: '#dc2626', fontSize: 16 }}>Logout</Text>
            </TouchableOpacity>
          </View>
        )}
      </Portal>
    </View>
  );
};

export default TopBar;
