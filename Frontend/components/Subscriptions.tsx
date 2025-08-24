import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { Portal, Modal, Button } from 'react-native-paper';

export interface Subscription {
  id: number;
  user: string;
  email: string;
  plan: 'Free' | 'Paid';
  status: 'Active' | 'Pending' | 'Expired';
  payment: 'Paid' | 'Pending' | 'Failed';
  amount: string;
  startDate: string;
  endDate: string;
}

const mockSubscriptions: Subscription[] = [
  {
    id: 1,
    user: 'Sophia Clark',
    email: 'sophia.clark@email.com',
    plan: 'Paid',
    status: 'Active',
    payment: 'Paid',
    amount: '₹99/month',
    startDate: '2023-09-01',
    endDate: '2023-12-01',
  },
  {
    id: 2,
    user: 'Ethan Bennett',
    email: 'ethan.bennett@email.com',
    plan: 'Free',
    status: 'Active',
    payment: 'Paid',
    amount: '₹0/month',
    startDate: '2023-09-01',
    endDate: '2023-12-01',
  },
  {
    id: 3,
    user: 'Olivia Carter',
    email: 'olivia.carter@email.com',
    plan: 'Paid',
    status: 'Pending',
    payment: 'Pending',
    amount: '₹99/month',
    startDate: '2023-09-01',
    endDate: '2023-12-01',
  },
  {
    id: 4,
    user: 'Liam Davis',
    email: 'liam.davis@email.com',
    plan: 'Free',
    status: 'Expired',
    payment: 'Failed',
    amount: '₹0/month',
    startDate: '2023-09-01',
    endDate: '2023-12-01',
  },
];

interface SubscriptionDetailsModalProps {
  visible: boolean;
  subscription: Subscription | null;
  onClose: () => void;
}

const SubscriptionDetailsModal: React.FC<SubscriptionDetailsModalProps> = ({ visible, subscription, onClose }) => (
  <Portal>
    <Modal visible={visible} onDismiss={onClose} contentContainerStyle={{ margin: 32, backgroundColor: 'white', borderRadius: 12, padding: 24, minWidth: 400, maxWidth: 600, alignSelf: 'center' }}>
      {subscription && (
        <View>
          <Text style={{ fontSize: 22, fontWeight: 'bold', marginBottom: 18 }}>Subscription Details</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 18 }}>
            <View style={{ flex: 1, minWidth: 180 }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>User</Text>
              <Text style={{ marginBottom: 12 }}>{subscription.user}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Plan</Text>
              <Text style={{ marginBottom: 12 }}>{subscription.plan}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Start Date</Text>
              <Text style={{ marginBottom: 12 }}>{subscription.startDate}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Amount</Text>
              <Text style={{ marginBottom: 12 }}>{subscription.amount}</Text>
            </View>
            <View style={{ flex: 1, minWidth: 180 }}>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Email</Text>
              <Text style={{ marginBottom: 12 }}>{subscription.email}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Status</Text>
              <Text style={{ marginBottom: 12 }}>{subscription.status}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>End Date</Text>
              <Text style={{ marginBottom: 12 }}>{subscription.endDate}</Text>
              <Text style={{ fontWeight: 'bold', marginBottom: 6 }}>Payment Status</Text>
              <Text style={{ marginBottom: 12 }}>{subscription.payment}</Text>
            </View>
          </View>
          <View style={{ flexDirection: 'row', gap: 12, marginTop: 12 }}>
            <Button mode="contained" style={{ backgroundColor: '#6b7280', marginRight: 8 }} onPress={() => {}}>
              Approve
            </Button>
            <Button mode="contained" style={{ backgroundColor: '#dc2626', marginRight: 8 }} onPress={() => {}}>
              Cancel
            </Button>
            <Button mode="outlined" onPress={() => {}} style={{ marginRight: 8 }}>
              Extend
            </Button>
            <Button mode="outlined" onPress={() => {}}>
              Send Invoice
            </Button>
          </View>
        </View>
      )}
    </Modal>
  </Portal>
);

const Subscriptions: React.FC = () => {
  const [selectedSubscription, setSelectedSubscription] = useState<Subscription | null>(null);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [subscriptions] = useState<Subscription[]>(mockSubscriptions);

  const handleManage = (subscription: Subscription) => {
    setSelectedSubscription(subscription);
    setModalVisible(true);
  };

  return (
    <ScrollView className="p-8 bg-slate-50 min-h-screen">
      <Text className="text-3xl font-bold text-slate-900 mb-1">Subscriptions</Text>
      <Text className="text-base text-slate-600 mb-8">Manage user subscriptions and billing</Text>
      <View className="bg-white rounded-xl shadow border border-slate-100 p-6">
        <Text className="text-xl font-bold text-slate-900 mb-4">Subscription Management</Text>
        {/* Table header */}
        <View className="flex-row border-b border-slate-100 pb-2 mb-2">
          <Text className="flex-1 font-semibold text-slate-700">User</Text>
          <Text className="w-28 font-semibold text-slate-700">Plan</Text>
          <Text className="w-28 font-semibold text-slate-700">Status</Text>
          <Text className="w-28 font-semibold text-slate-700">Payment</Text>
          <Text className="w-32 font-semibold text-slate-700">Amount</Text>
          <Text className="w-32 font-semibold text-slate-700">Actions</Text>
        </View>
        {/* Table rows */}
        {subscriptions.map((sub) => (
          <View key={sub.id} className="flex-row items-center border-b border-slate-50 py-3 last:border-b-0">
            <View className="flex-1">
              <Text className="font-semibold text-slate-800">{sub.user}</Text>
              <Text className="text-slate-500 text-xs">{sub.email}</Text>
            </View>
            <Text className="w-28">
              <Text className={`px-2 py-1 rounded-full text-xs ${sub.plan === 'Paid' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>{sub.plan}</Text>
            </Text>
            <Text className="w-28">
              <Text className={`px-2 py-1 rounded-full text-xs ${sub.status === 'Active' ? 'bg-green-100 text-green-700' : sub.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{sub.status}</Text>
            </Text>
            <Text className="w-28">
              <Text className={`px-2 py-1 rounded-full text-xs ${sub.payment === 'Paid' ? 'bg-green-100 text-green-700' : sub.payment === 'Pending' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{sub.payment}</Text>
            </Text>
            <Text className="w-32 font-semibold text-slate-900">{sub.amount}</Text>
            <View className="w-32">
              <TouchableOpacity onPress={() => handleManage(sub)} className="flex-row items-center px-3 py-1 rounded border border-slate-200 bg-slate-50 hover:bg-slate-100">
                <Text className="text-slate-800 text-sm">💳 Manage</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </View>
      <SubscriptionDetailsModal
        visible={modalVisible}
        subscription={selectedSubscription}
        onClose={() => setModalVisible(false)}
      />
    </ScrollView>
  );
};

export default Subscriptions; 