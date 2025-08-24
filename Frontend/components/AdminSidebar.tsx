import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import {
  LayoutDashboard,
  Users,
  Building,
  MessageSquare,
  CreditCard,
  Heart,
  Settings,
  LogOut
} from 'lucide-react-native';

const navigationItems = [
  { name: 'Dashboard', section: 'dashboard', icon: LayoutDashboard },
  { name: 'Users', section: 'users', icon: Users },
  { name: 'Properties', section: 'properties', icon: Building },
  { name: 'Inquiries', section: 'inquiries', icon: MessageSquare },
  { name: 'Subscriptions', section: 'subscriptions', icon: CreditCard },
  { name: 'Interest Tracking', section: 'interestTracking', icon: Heart },
  { name: 'Settings', section: 'settings', icon: Settings },
];

interface AdminSidebarProps {
  setActiveSection: (section: string) => void;
  activeSection: string;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ setActiveSection, activeSection }) => {
  const handleLogout = () => {
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('admin_token');
    }
    // You may want to trigger a logout callback or redirect here
  };

  return (
    <View className="w-72 bg-white border-r border-slate-200 h-full min-h-screen flex">
      <View className="p-6 pb-2 flex-row items-center space-x-3">
        <View className="w-10 h-10 bg-blue-100 rounded-lg items-center justify-center flex">
          <Building color="#2563eb" size={24} />
        </View>
        <View>
          <Text className="text-2xl font-extrabold text-slate-800">PlotBazaar</Text>
          <Text className="text-xs text-slate-500 font-medium">Admin</Text>
        </View>
      </View>

      <ScrollView className="mt-6 px-2 flex-1">
        {navigationItems.map((item) => {
          const isActive = activeSection === item.section;
          return (
            <TouchableOpacity
              key={item.name}
              onPress={() => setActiveSection(item.section)}
              className={`flex-row items-center px-4 py-2 rounded-lg mb-1 transition-all ${
                isActive
                  ? 'bg-blue-50 border-l-4 border-blue-600'
                  : 'hover:bg-slate-100'
              }`}
              style={{ minHeight: 44 }}
            >
              <item.icon
                size={22}
                color={isActive ? '#2563eb' : '#64748b'}
                className="mr-4"
              />
              <Text className={`text-base font-medium ${isActive ? 'text-blue-700' : 'text-slate-700'}`}>
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View className="px-6 pb-6 mt-auto">
        <TouchableOpacity
          onPress={handleLogout}
          className="flex-row items-center px-3 py-2 rounded-lg hover:bg-red-50"
        >
          <LogOut size={20} color="#dc2626" className="mr-3" />
          <Text className="text-red-600 font-semibold">Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default AdminSidebar;
