import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, useWindowDimensions } from 'react-native';
import { Shield, Crown, Check, X, ArrowLeft } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import TopTabs from '../Navigation/TopTabs';
import Footer from '../Navigation/Footer';
import { SafeAreaView } from 'react-native-safe-area-context';

interface Plan {
  id: string;
  name: string;
  price: number;
  period: string;
  popular?: boolean;
  features: {
    text: string;
    included: boolean;
  }[];
}

const OwnerDealerPlans = () => {
  const navigation = useNavigation();
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 768;

  const plans: Plan[] = [
    {
      id: 'free',
      name: 'Free Plan',
      price: 0,
      period: 'Forever',
      features: [
        { text: 'Post up to 5 properties', included: true },
        { text: 'Upload up to 3 images per property', included: true },
        { text: 'Basic property listing', included: true },
        { text: 'Enquiries through platform only', included: true },
        { text: 'Community support', included: true },
        { text: 'Video uploads', included: false },
        { text: 'Direct contact details', included: false },
        { text: 'Priority listing', included: false },
        { text: '24/7 dedicated support', included: false },
        { text: 'Unlimited property posting', included: false },
      ]
    },
    {
      id: 'premium',
      name: 'Premium Plan',
      price: 2000,
      period: 'per year',
      popular: true,
      features: [
        { text: 'Unlimited property posting', included: true },
        { text: 'Upload unlimited images per property', included: true },
        { text: 'Video uploads supported', included: true },
        { text: 'Direct enquiries to owner', included: true },
        { text: 'Display direct contact details', included: true },
        { text: 'Priority listing placement', included: true },
        { text: '24/7 dedicated support', included: true },
        { text: 'Advanced analytics', included: true },
        { text: 'Featured property badges', included: true },
        { text: 'Multiple contact methods', included: true },
      ]
    }
  ];

  const handlePayment = () => {
    if (selectedPlan?.id === 'premium') {
      Alert.alert('Redirecting to payment gateway...');
    } else {
      Alert.alert('Free plan activated!');
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* Header */}
      <View style={{ backgroundColor: '#fff', shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, paddingHorizontal: 16, paddingVertical: 16, flexDirection: 'row', alignItems: 'center' }}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 16 }}>
          <ArrowLeft color="black" size={20} />
        </TouchableOpacity>
        <View>
          <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#000' }}>Owner/Dealer Plans</Text>
          <Text style={{ fontSize: 12, color: '#4b5563' }}>Choose the perfect plan for your property business</Text>
        </View>
      </View>
      <ScrollView>
        <View style={{ flex: 1, backgroundColor: '#f3f4f6' }}
        // contentContainerStyle={{ padding: 16 }}
        >
          {/* Plans */}
          {/* <ScrollView contentContainerStyle={{ padding: 16 }}> */}
            <View style={{ marginBottom: 32 }}>
              <Text style={{ textAlign: 'center', fontSize: 16, fontWeight: 'bold', color: '#000', marginBottom: 8 }}>Simple, Transparent Pricing</Text>
              <Text style={{ textAlign: 'center', color: '#6b7280' }}>Start free and upgrade when you're ready to grow your business</Text>
            </View>

            <View
              style={{
                flexDirection: isLargeScreen ? 'row' : 'column',
                gap: 24,
                justifyContent: 'center',
                alignItems: isLargeScreen ? 'flex-start' : 'stretch',
                marginBottom: 32,
              }}
            >
              {plans.map((plan) => (
                <TouchableOpacity
                  key={plan.id}
                  onPress={() => setSelectedPlan(plan)}
                  style={{
                    flex: 1,
                    maxWidth: isLargeScreen ? 350 : '100%',
                    backgroundColor: '#fff',
                    borderRadius: 8,
                    padding: 16,
                    marginBottom: isLargeScreen ? 0 : 24,
                    borderWidth: selectedPlan?.id === plan.id ? 2 : 1,
                    borderColor: selectedPlan?.id === plan.id ? '#3b82f6' : plan.popular ? '#bfdbfe' : '#e5e7eb',
                    shadowColor: '#000',
                    shadowOpacity: 0.05,
                    shadowRadius: 4,
                  }}
                >
                  {plan.popular && (
                    <View style={{ position: 'absolute', top: 0, right: '0%', backgroundColor: '#2563eb', paddingHorizontal: 8, paddingVertical: 4, borderBottomLeftRadius: 4, borderBottomRightRadius: 4 }}>
                      <Text style={{ fontSize: 10, color: '#fff', flexDirection: 'row', alignItems: 'center' }}>
                        <Crown size={12} color="white" /> Most Popular
                      </Text>
                    </View>
                  )}

                  <View style={{ alignItems: 'center', marginBottom: 16 }}>
                    <Text style={{ fontSize: 18, fontWeight: '600', color: '#000', flexDirection: 'row', alignItems: 'center' }}>
                      {plan.id === 'premium'} {plan.name}
                    </Text>
                    <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#000', marginTop: 8 }}>
                      ₹{plan.price.toLocaleString()} <Text style={{ fontSize: 12, fontWeight: 'normal', color: '#6b7280' }}>/{plan.period}</Text>
                    </Text>
                  </View>

                  <View style={{ gap: 8 }}>
                    {plan.features.map((feature, index) => (
                      <View key={index} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
                        {feature.included ? (
                          <Check size={18} color="green" style={{ marginRight: 8 }} />
                        ) : (
                          <X size={18} color="gray" style={{ marginRight: 8 }} />
                        )}
                        <Text style={{ color: feature.included ? '#374151' : '#9ca3af' }}>{feature.text}</Text>
                      </View>
                    ))}
                  </View>

                  <TouchableOpacity
                    onPress={() => setSelectedPlan(plan)}
                    style={{ marginTop: 24, backgroundColor: plan.id === 'premium' ? '#2563eb' : '#4b5563', paddingVertical: 10, borderRadius: 4 }}
                  >
                    <Text style={{ textAlign: 'center', color: '#fff', fontWeight: '600' }}>
                      {selectedPlan?.id === plan.id ? 'Selected' : 'Choose Plan'}
                    </Text>
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </View>
          {/* </ScrollView> */}

          {/* Footer */}
          {selectedPlan && (
            <View style={{ backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#e5e7eb', padding: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View>
                <Text style={{ fontSize: 14, fontWeight: '600', color: '#000' }}>Selected Plan:</Text>
                <Text style={{ fontSize: 12, color: '#6b7280' }}>
                  {selectedPlan.name} - ₹{selectedPlan.price.toLocaleString()}/{selectedPlan.period}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TouchableOpacity
                  onPress={() => setSelectedPlan(null)}
                  style={{ paddingVertical: 8, paddingHorizontal: 12, borderWidth: 1, borderColor: '#d1d5db', borderRadius: 4 }}
                >
                  <Text style={{ color: '#374151' }}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handlePayment}
                  style={{ paddingVertical: 8, paddingHorizontal: 12, backgroundColor: '#2563eb', borderRadius: 4 }}
                >
                  <Text style={{ color: '#fff', fontWeight: '600' }}>
                    {selectedPlan.price === 0 ? 'Activate Free Plan' : 'Proceed to Payment'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
        <Footer />
      </ScrollView>
    </SafeAreaView>
  );
};

export default OwnerDealerPlans;