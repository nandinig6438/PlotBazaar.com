import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { Portal, Modal, Button } from 'react-native-paper';

export interface Enquiry {
  id: number;
  user: string;
  email: string;
  type: 'Buying' | 'Selling';
  property: string;
  message: string;
  status: 'New' | 'In Progress' | 'Completed';
  date: string;
}

const mockEnquiries: Enquiry[] = [
  {
    id: 1,
    user: 'Sophia Clark',
    email: 'sophia.clark@email.com',
    type: 'Buying',
    property: 'Cozy Apartment in Downtown',
    message: 'Interested in viewing the property.',
    status: 'New',
    date: '2023-09-15',
  },
  {
    id: 2,
    user: 'Ethan Bennett',
    email: 'ethan.bennett@email.com',
    type: 'Selling',
    property: 'Luxury Villa with Ocean View',
    message: 'Seeking valuation for my property.',
    status: 'In Progress',
    date: '2023-09-14',
  },
  {
    id: 3,
    user: 'Olivia Carter',
    email: 'olivia.carter@email.com',
    type: 'Buying',
    property: 'Spacious Family Home in Suburbs',
    message: 'Looking for more details on the listing.',
    status: 'New',
    date: '2023-09-12',
  },
  {
    id: 4,
    user: 'Liam Davis',
    email: 'liam.davis@email.com',
    type: 'Selling',
    property: 'Commercial Space in City Center',
    message: 'Interested in selling my commercial property.',
    status: 'Completed',
    date: '2023-09-10',
  },
  {
    id: 5,
    user: 'Sophia Clark',
    email: 'sophia.clark@email.com',
    type: 'Buying',
    property: 'Modern Condo with City Views',
    message: 'Requesting a virtual tour of the condo.',
    status: 'New',
    date: '2023-09-09',
  },
];

interface EnquiryDetailsModalProps {
  visible: boolean;
  enquiry: Enquiry | null;
  onClose: () => void;
}

const EnquiryDetailsModal: React.FC<EnquiryDetailsModalProps> = ({ visible, enquiry, onClose }) => (
  <Portal>
    <Modal visible={visible} onDismiss={onClose} contentContainerStyle={{ margin: 32, backgroundColor: 'white', borderRadius: 12, padding: 24, minWidth: 400, maxWidth: 600, alignSelf: 'center' }}>
      {enquiry && (
        <View>
          <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 18 }}>Inquiry Details</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 18 }}>
            <View style={{ flex: 1, minWidth: 180 }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>User</Text>
              <Text style={{ marginBottom: 12 }}>{enquiry.user}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Type</Text>
              <Text style={{ marginBottom: 12 }}>{enquiry.type}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Property</Text>
              <Text style={{ marginBottom: 12 }}>{enquiry.property}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Message</Text>
              <Text style={{ marginBottom: 12, backgroundColor: '#f1f5f9', padding: 8, borderRadius: 6 }}>{enquiry.message}</Text>
            </View>
            <View style={{ flex: 1, minWidth: 180 }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Email</Text>
              <Text style={{ marginBottom: 12 }}>{enquiry.email}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Date</Text>
              <Text style={{ marginBottom: 12 }}>{enquiry.date}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
            <Button mode="contained" icon="send" style={{ backgroundColor: '#1e293b', marginRight: 8 }} onPress={() => {}}>
              Send Response
            </Button>
            <Button mode="outlined" onPress={() => {}} style={{ marginRight: 8 }}>
              Forward to Owner
            </Button>
            <Button mode="outlined" onPress={() => {}}>
              Mark as Handled
            </Button>
          </View>
        </View>
      )}
    </Modal>
  </Portal>
);

const Enquiries: React.FC = () => {
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [enquiries] = useState<Enquiry[]>(mockEnquiries);

  const handleRespond = (enquiry: Enquiry) => {
    setSelectedEnquiry(enquiry);
    setModalVisible(true);
  };

  return (
    <ScrollView className="p-8 bg-slate-50 min-h-screen">
      <Text className="text-3xl font-bold text-slate-900 mb-1">Inquiries</Text>
      <Text className="text-base text-slate-600 mb-8">Manage and respond to user inquiries</Text>
      <View className="bg-white rounded-xl shadow border border-slate-100 p-6">
        <Text className="text-xl font-bold text-slate-900 mb-4">Inquiry Management</Text>
        {/* Table header */}
        <View className="flex-row border-b border-slate-100 pb-2 mb-2">
          <Text className="flex-1 font-semibold text-slate-700">User</Text>
          <Text className="w-28 font-semibold text-slate-700">Inquiry Type</Text>
          <Text className="flex-1 font-semibold text-slate-700">Property</Text>
          <Text className="flex-1 font-semibold text-slate-700">Message</Text>
          <Text className="w-28 font-semibold text-slate-700">Status</Text>
          <Text className="w-28 font-semibold text-slate-700">Actions</Text>
        </View>
        {/* Table rows */}
        {enquiries.map((enquiry) => (
          <View key={enquiry.id} className="flex-row items-center border-b border-slate-50 py-3 last:border-b-0">
            <View className="flex-1">
              <Text className="font-semibold text-slate-800">{enquiry.user}</Text>
              <Text className="text-slate-500 text-xs">{enquiry.email}</Text>
            </View>
            <Text className="w-28">
              <Text className={`px-2 py-1 rounded-full text-xs ${enquiry.type === 'Buying' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}>{enquiry.type}</Text>
            </Text>
            <Text className="flex-1 text-slate-700">{enquiry.property}</Text>
            <Text className="flex-1 text-slate-700">{enquiry.message}</Text>
            <Text className="w-28">
              <Text className={`px-2 py-1 rounded-full text-xs ${enquiry.status === 'New' ? 'bg-blue-100 text-blue-700' : enquiry.status === 'In Progress' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{enquiry.status}</Text>
            </Text>
            <View className="w-28">
              <TouchableOpacity onPress={() => handleRespond(enquiry)} className="flex-row items-center px-3 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100">
                <Text className="text-slate-800 text-sm">📝 Respond</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
      <EnquiryDetailsModal
        visible={modalVisible}
        enquiry={selectedEnquiry}
        onClose={() => setModalVisible(false)}
      />
    </ScrollView>
  );
};

export default Enquiries; 