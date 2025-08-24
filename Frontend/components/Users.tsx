import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Portal, Modal, Button } from 'react-native-paper';

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  subscription: string;
  status: string;
  joinDate: string;
}

const mockUsers: User[] = [
  {
    id: 1,
    name: 'Sophia Clark',
    email: 'sophia.clark@email.com',
    phone: '+1 234-567-8901',
    role: 'Buyer',
    subscription: 'Premium',
    status: 'Active',
    joinDate: '2023-09-15',
  },
  {
    id: 2,
    name: 'Ethan Bennett',
    email: 'ethan.bennett@email.com',
    phone: '+1 234-567-8902',
    role: 'Seller',
    subscription: 'Basic',
    status: 'Active',
    joinDate: '2023-09-14',
  },
  {
    id: 3,
    name: 'Olivia Carter',
    email: 'olivia.carter@email.com',
    phone: '+1 234-567-8903',
    role: 'Both',
    subscription: 'Premium',
    status: 'Active',
    joinDate: '2023-09-13',
  },
  {
    id: 4,
    name: 'Liam Davis',
    email: 'liam.davis@email.com',
    phone: '+1 234-567-8904',
    role: 'Buyer',
    subscription: 'Basic',
    status: 'Blocked',
    joinDate: '2023-09-12',
  },
];

interface UserDetailsModalProps {
  visible: boolean;
  user: User | null;
  onClose: () => void;
}

const UserDetailsModal: React.FC<UserDetailsModalProps> = ({ visible, user, onClose }) => (
  <Portal>
    <Modal visible={visible} onDismiss={onClose} contentContainerStyle={{ margin: 32, backgroundColor: 'white', borderRadius: 12, padding: 24, minWidth: 350, maxWidth: 500, alignSelf: 'center' }}>
      {user && (
        <View>
          <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 18 }}>User Details</Text>
          <Text style={{ marginBottom: 6 }}><Text style={{ fontWeight: 'bold' }}>Name</Text> {'\u00A0'} {user.name}</Text>
          <Text style={{ marginBottom: 6 }}><Text style={{ fontWeight: 'bold' }}>Email</Text> {'\u00A0'} {user.email}</Text>
          <Text style={{ marginBottom: 6 }}><Text style={{ fontWeight: 'bold' }}>Phone</Text> {'\u00A0'} {user.phone}</Text>
          <Text style={{ marginBottom: 6 }}><Text style={{ fontWeight: 'bold' }}>Role</Text> {'\u00A0'} {user.role}</Text>
          <Text style={{ marginBottom: 6 }}><Text style={{ fontWeight: 'bold' }}>Subscription</Text> {'\u00A0'} {user.subscription}</Text>
          <Text style={{ marginBottom: 6 }}><Text style={{ fontWeight: 'bold' }}>Status</Text> {'\u00A0'} {user.status}</Text>
          <Text style={{ marginBottom: 18 }}><Text style={{ fontWeight: 'bold' }}>Join Date</Text> {'\u00A0'} {user.joinDate}</Text>
          <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
            <Button mode="contained" buttonColor="#dc2626" textColor="#fff" style={{ marginRight: 8 }} onPress={() => {}}>
              Block User
            </Button>
            <Button mode="outlined" onPress={() => {}}>
              Send Message
            </Button>
          </View>
        </View>
      )}
    </Modal>
  </Portal>
);

const Users: React.FC = () => {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [modalVisible, setModalVisible] = useState<boolean>(false);

  const handleViewDetails = (user: User) => {
    setSelectedUser(user);
    setModalVisible(true);
  };

  return (
    <ScrollView className="p-8 bg-slate-50 min-h-screen">
      <Text className="text-3xl font-bold text-slate-900 mb-1">Users</Text>
      <Text className="text-base text-slate-600 mb-8">Manage user accounts and permissions</Text>
      <View className="bg-white rounded-xl shadow border border-slate-100 p-6 mb-8" style={{ marginBottom: 32 }}>
        <Text className="text-xl font-bold text-slate-900 mb-4">User Management</Text>
        {/* Table header */}
        <View className="flex-row border-b border-slate-100 pb-2 mb-2">
          <Text className="flex-1 font-semibold text-slate-700">User</Text>
          <Text className="flex-1 font-semibold text-slate-700">Email</Text>
          <Text className="w-24 font-semibold text-slate-700">Role</Text>
          <Text className="w-28 font-semibold text-slate-700">Subscription</Text>
          <Text className="w-24 font-semibold text-slate-700">Status</Text>
          <Text className="w-32 font-semibold text-slate-700">Actions</Text>
        </View>
        {/* Table rows */}
        {mockUsers.map((user, idx) => (
          <View key={user.id} className={`flex-row items-center py-3 ${idx !== mockUsers.length - 1 ? 'border-b border-slate-50' : ''}`}>
            <View className="flex-1">
              <Text className="font-semibold text-slate-800">{user.name}</Text>
              <Text className="text-slate-500 text-xs">{user.phone}</Text>
            </View>
            <Text className="flex-1 text-slate-700">{user.email}</Text>
            <Text className="w-24"><Text className="px-2 py-1 rounded-full bg-slate-100 text-slate-700 text-xs">{user.role}</Text></Text>
            <Text className="w-28"><Text className={`px-2 py-1 rounded-full text-xs ${user.subscription === 'Premium' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>{user.subscription}</Text></Text>
            <Text className="w-24"><Text className={`px-2 py-1 rounded-full text-xs ${user.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>{user.status}</Text></Text>
            <View className="w-32">
              <TouchableOpacity onPress={() => handleViewDetails(user)} className="flex-row items-center px-3 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100">
                <Text className="text-slate-800 text-sm">👁️ View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
      <UserDetailsModal visible={modalVisible} user={selectedUser} onClose={() => setModalVisible(false)} />
    </ScrollView>
  );
};

export default Users;
