import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Portal, Modal, Button } from 'react-native-paper';

export interface Interest {
  id: number;
  property: string;
  location: string;
  interestedUser: string;
  email: string;
  phone: string;
  type: 'Villa' | 'Apartment' | 'Commercial' | 'Plot';
  status: 'New' | 'Contacted' | 'Converted';
  timestamp: string;
}

const mockInterests: Interest[] = [
  {
    id: 1,
    property: 'Luxury Villa in Downtown',
    location: 'Downtown',
    interestedUser: 'Sophia Clark',
    email: 'sophia.clark@email.com',
    phone: '+1 234-567-8901',
    type: 'Villa',
    status: 'New',
    timestamp: '2023-09-15 10:30 AM',
  },
  {
    id: 2,
    property: 'Modern Apartment Complex',
    location: 'City Center',
    interestedUser: 'Ethan Bennett',
    email: 'ethan.bennett@email.com',
    phone: '+1 234-567-8902',
    type: 'Apartment',
    status: 'Contacted',
    timestamp: '2023-09-14 2:15 PM',
  },
  {
    id: 3,
    property: 'Commercial Space Plaza',
    location: 'Business District',
    interestedUser: 'Olivia Carter',
    email: 'olivia.carter@email.com',
    phone: '+1 234-567-8903',
    type: 'Commercial',
    status: 'New',
    timestamp: '2023-09-12 9:45 AM',
  },
  {
    id: 4,
    property: 'Residential Plot',
    location: 'Suburbs',
    interestedUser: 'Liam Davis',
    email: 'liam.davis@email.com',
    phone: '+1 234-567-8904',
    type: 'Plot',
    status: 'Converted',
    timestamp: '2023-09-10 4:20 PM',
  },
];

interface InterestDetailsModalProps {
  visible: boolean;
  interest: Interest | null;
  onClose: () => void;
}

const InterestDetailsModal: React.FC<InterestDetailsModalProps> = ({ visible, interest, onClose }) => (
  <Portal>
    <Modal visible={visible} onDismiss={onClose} contentContainerStyle={{ margin: 32, backgroundColor: 'white', borderRadius: 12, padding: 24, minWidth: 400, maxWidth: 600, alignSelf: 'center' }}>
      {interest && (
        <View>
          <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 18 }}>Interest Details</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 18 }}>
            <View style={{ flex: 1, minWidth: 180 }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Property</Text>
              <Text style={{ marginBottom: 12 }}>{interest.property}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Interested User</Text>
              <Text style={{ marginBottom: 12 }}>{interest.interestedUser}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Phone</Text>
              <Text style={{ marginBottom: 12 }}>{interest.phone}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Status</Text>
              <Text style={{ marginBottom: 12 }}>{interest.status}</Text>
            </View>
            <View style={{ flex: 1, minWidth: 180 }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Location</Text>
              <Text style={{ marginBottom: 12 }}>{interest.location}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Email</Text>
              <Text style={{ marginBottom: 12 }}>{interest.email}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Property Type</Text>
              <Text style={{ marginBottom: 12 }}>{interest.type}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Timestamp</Text>
              <Text style={{ marginBottom: 12 }}>{interest.timestamp}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
            <Button mode="contained" icon="account" style={{ backgroundColor: '#1e293b', marginRight: 8 }} onPress={() => {}}>
              View Profile
            </Button>
            <Button mode="outlined" onPress={() => {}} style={{ marginRight: 8 }}>
              Send Email
            </Button>
            <Button mode="outlined" onPress={() => {}} style={{ marginRight: 8 }}>
              Mark as Contacted
            </Button>
            <Button mode="outlined" onPress={() => {}}>
              Mark as Converted
            </Button>
          </View>
        </View>
      )}
    </Modal>
  </Portal>
);

const InterestTracking: React.FC = () => {
  const [selectedInterest, setSelectedInterest] = useState<Interest | null>(null);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [interests] = useState<Interest[]>(mockInterests);

  const handleViewDetails = (interest: Interest) => {
    setSelectedInterest(interest);
    setModalVisible(true);
  };

  return (
    <ScrollView className="p-8 bg-slate-50 min-h-screen">
      <Text className="text-3xl font-bold text-slate-900 mb-1">Interest Tracking</Text>
      <Text className="text-base text-slate-600 mb-8">Track and manage user interest in properties</Text>
      <View className="bg-white rounded-xl shadow border border-slate-100 p-6">
        <Text className="text-xl font-bold text-slate-900 mb-4">Lead Management</Text>
        {/* Table header */}
        <View className="flex-row border-b border-slate-100 pb-2 mb-2">
          <Text className="flex-1 font-semibold text-slate-700">Property</Text>
          <Text className="flex-1 font-semibold text-slate-700">Interested User</Text>
          <Text className="w-28 font-semibold text-slate-700">Type</Text>
          <Text className="w-28 font-semibold text-slate-700">Status</Text>
          <Text className="w-48 font-semibold text-slate-700">Timestamp</Text>
          <Text className="w-32 font-semibold text-slate-700">Actions</Text>
        </View>
        {/* Table rows */}
        {interests.map((interest) => (
          <View key={interest.id} className="flex-row items-center border-b border-slate-50 py-3 last:border-b-0">
            <View className="flex-1">
              <Text className="font-semibold text-slate-800">{interest.property}</Text>
              <Text className="text-slate-500 text-xs">{interest.location}</Text>
            </View>
            <View className="flex-1">
              <Text className="font-semibold text-slate-800">{interest.interestedUser}</Text>
              <Text className="text-slate-500 text-xs">{interest.email}</Text>
            </View>
            <Text className="w-28">
              <Text className={`px-2 py-1 rounded-full text-xs ${interest.type === 'Villa' ? 'bg-green-100 text-green-700' : interest.type === 'Apartment' ? 'bg-purple-100 text-purple-700' : interest.type === 'Commercial' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>{interest.type}</Text>
            </Text>
            <Text className="w-28">
              <Text className={`px-2 py-1 rounded-full text-xs ${interest.status === 'New' ? 'bg-blue-100 text-blue-700' : interest.status === 'Contacted' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{interest.status}</Text>
            </Text>
            <Text className="w-48 text-slate-700">{interest.timestamp}</Text>
            <View className="w-32">
              <TouchableOpacity onPress={() => handleViewDetails(interest)} className="flex-row items-center px-3 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100">
                <Text className="text-slate-800 text-sm">🤍 View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
      <InterestDetailsModal
        visible={modalVisible}
        interest={selectedInterest}
        onClose={() => setModalVisible(false)}
      />
    </ScrollView>
  );
};

export default InterestTracking; 