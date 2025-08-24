import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { Portal, Modal, Button } from 'react-native-paper';

export interface Property {
  id: number;
  title: string;
  address: string;
  price: string;
  type: string;
  status: 'Approved' | 'Pending' | 'Rejected';
  postedBy: string;
  createdAt: string;
}

const mockProperties: Property[] = [
  {
    id: 1,
    title: '123 Oak Street, Anytown',
    address: '123 Oak Street, Anytown',
    price: '$250,000',
    type: 'Apartment',
    status: 'Approved',
    postedBy: 'Sarah Miller',
    createdAt: '2023-09-15',
  },
  {
    id: 2,
    title: '456 Maple Avenue, Anytown',
    address: '456 Maple Avenue, Anytown',
    price: '$375,000',
    type: 'Villa',
    status: 'Pending',
    postedBy: 'David Lee',
    createdAt: '2023-09-14',
  },
  {
    id: 3,
    title: '789 Pine Lane, Anytown',
    address: '789 Pine Lane, Anytown',
    price: '$450,000',
    type: 'Villa',
    status: 'Approved',
    postedBy: 'Emily Chen',
    createdAt: '2023-09-12',
  },
  {
    id: 4,
    title: '101 Elm Road, Anytown',
    address: '101 Elm Road, Anytown',
    price: '$180,000',
    type: 'Apartment',
    status: 'Rejected',
    postedBy: 'Michael Brown',
    createdAt: '2023-09-10',
  },
];

interface PropertyDetailsModalProps {
  visible: boolean;
  property: Property | null;
  onClose: () => void;
  onStatusChange: (status: Property['status']) => void;
}

const PropertyDetailsModal: React.FC<PropertyDetailsModalProps> = ({ visible, property, onClose, onStatusChange }) => (
  <Portal>
    <Modal visible={visible} onDismiss={onClose} contentContainerStyle={{ margin: 32, backgroundColor: 'white', borderRadius: 12, padding: 24, minWidth: 400, maxWidth: 600, alignSelf: 'center' }}>
      {property && (
        <View>
          <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 18 }}>Property Details</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 18 }}>
            <View style={{ flex: 1, minWidth: 180 }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Title</Text>
              <Text style={{ marginBottom: 12 }}>{property.title}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Type</Text>
              <Text style={{ marginBottom: 12 }}>{property.type}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Posted By</Text>
              <Text style={{ marginBottom: 12 }}>{property.postedBy}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Address</Text>
              <Text style={{ marginBottom: 12 }}>{property.address}</Text>
            </View>
            <View style={{ flex: 1, minWidth: 180 }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Price</Text>
              <Text style={{ marginBottom: 12 }}>{property.price}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Status</Text>
              <Text style={{ marginBottom: 12 }}>{property.status}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Created At</Text>
              <Text style={{ marginBottom: 12 }}>{property.createdAt}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
            <Button mode="contained" style={{ backgroundColor: '#6b7280', marginRight: 8 }} onPress={() => onStatusChange('Approved')}>
              Approve
            </Button>
            <Button mode="contained" style={{ backgroundColor: '#dc2626', marginRight: 8 }} onPress={() => onStatusChange('Rejected')}>
              Reject
            </Button>
            <Button mode="outlined" onPress={() => onStatusChange('Pending')}>
              Set Pending
            </Button>
          </View>
        </View>
      )}
    </Modal>
  </Portal>
);

const Properties: React.FC = () => {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [properties, setProperties] = useState<Property[]>(mockProperties);

  const handleView = (property: Property) => {
    setSelectedProperty(property);
    setModalVisible(true);
  };

  const handleStatusChange = (status: Property['status']) => {
    if (selectedProperty) {
      setProperties((prev) =>
        prev.map((p) =>
          p.id === selectedProperty.id ? { ...p, status } : p
        )
      );
      setSelectedProperty({ ...selectedProperty, status });
    }
  };

  return (
    <ScrollView className="p-8 bg-slate-50 min-h-screen">
      <Text className="text-3xl font-bold text-slate-900 mb-1">Properties</Text>
      <Text className="text-base text-slate-600 mb-8">Manage all property listings, including details, status, and associated users.</Text>
      <View className="bg-white rounded-xl shadow border border-slate-100 p-6">
        <Text className="text-xl font-bold text-slate-900 mb-4">Property Management</Text>
        {/* Table header */}
        <View className="flex-row border-b border-slate-100 pb-2 mb-2">
          <Text className="flex-1 font-semibold text-slate-700">Address</Text>
          <Text className="w-32 font-semibold text-slate-700">Price</Text>
          <Text className="w-28 font-semibold text-slate-700">Type</Text>
          <Text className="w-28 font-semibold text-slate-700">Status</Text>
          <Text className="flex-1 font-semibold text-slate-700">Posted By</Text>
          <Text className="w-28 font-semibold text-slate-700">Actions</Text>
        </View>
        {/* Table rows */}
        {properties.map((property) => (
          <View key={property.id} className="flex-row items-center border-b border-slate-50 py-3 last:border-b-0">
            <View className="flex-1">
              <Text className="font-semibold text-slate-800">{property.title}</Text>
              <Text className="text-slate-500 text-xs">{property.createdAt}</Text>
            </View>
            <Text className="w-32 font-semibold text-slate-900">{property.price}</Text>
            <Text className="w-28"><Text className="px-2 py-1 rounded-full bg-slate-100 text-slate-700 text-xs">{property.type}</Text></Text>
            <Text className="w-28">
              <Text className={`px-2 py-1 rounded-full text-xs ${property.status === 'Approved' ? 'bg-green-100 text-green-700' : property.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{property.status}</Text>
            </Text>
            <Text className="flex-1 text-slate-700">{property.postedBy}</Text>
            <View className="w-28">
              <TouchableOpacity onPress={() => handleView(property)} className="flex-row items-center px-3 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100">
                <Text className="text-slate-800 text-sm">👁️ View</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
      <PropertyDetailsModal
        visible={modalVisible}
        property={selectedProperty}
        onClose={() => setModalVisible(false)}
        onStatusChange={handleStatusChange}
      />
    </ScrollView>
  );
};

export default Properties; 