import React from 'react';
import { View, ScrollView } from 'react-native';
import Sidebar from './AdminSidebar';
import TopBar from './AdminTopBar';

interface AdminLayoutProps {
  children: React.ReactNode;
  setActiveSection: (section: string) => void;
  activeSection: string;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children, setActiveSection, activeSection }) => {
  return (
    <View className="flex-1 flex-row min-h-screen bg-slate-50">
      {/* Sidebar */}
      <Sidebar setActiveSection={setActiveSection} activeSection={activeSection} />

      {/* Main Content */}
      <View className="flex-1 min-h-screen flex-col">
        <TopBar />
        <ScrollView contentContainerStyle={{ padding: 32 }} className="bg-slate-50 min-h-screen">
          {children}
        </ScrollView>
      </View>
    </View>
  );
};

export default AdminLayout;
