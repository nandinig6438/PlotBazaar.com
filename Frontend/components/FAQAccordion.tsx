// components/FAQAccordion.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  LayoutAnimation,
  Platform,
  UIManager,
  ScrollView,
} from 'react-native';

// if (Platform.OS === 'android' || Platform.OS === 'ios') {
//   UIManager.setLayoutAnimationEnabledExperimental &&
//     UIManager.setLayoutAnimationEnabledExperimental(true);
// }

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}


type FAQItem = {
  question: string;
  answer: string;
};

const faqs: FAQItem[] = [
  {
    question: 'What type of property I can post on plotbazaar.com for selling/renting?',
    answer:
      'You can post various types of properties including residential (flats, independent houses, villas, plots) and commercial (office spaces, shops, warehouses, industrial land) properties for selling or renting.',
  },
  {
    question: 'Is posting property for selling/renting on plotbazaar.com FREE?',
    answer:
      'Yes, posting your property on plotbazaar.com is completely free. You can advertise your property without any charges and get unlimited enquiries from potential buyers and tenants.',
  },
  {
    question: 'Can I sell/rent out my property on my own without paying brokerage?',
    answer:
      'Absolutely! plotbazaar.com allows property owners to directly connect with buyers and tenants, eliminating the need for brokers and saving on brokerage fees.',
  },
  {
    question: 'How can I rent/sell my property faster?',
    answer:
      'To sell or rent your property faster, ensure you provide complete property details, upload high-quality photos and videos, set competitive pricing, and respond promptly to enquiries from interested buyers/tenants.',
  },
  {
    question: 'Will I get genuine buyers & tenants even with free property listings?',
    answer:
      'Yes, plotbazaar.com has a large database of verified buyers and tenants actively looking for properties. Our platform ensures you get genuine enquiries even with free listings.',
  },
  {
    question: 'How do I post a property on plotbazaar.com for renting/selling?',
    answer:
      "Simply click on 'Start now' button, fill in your property details, upload photos/videos, set your price and contact information. Your property will be live within minutes.",
  },
  {
    question: 'How to post your property SMARTLY?',
    answer:
      'Post smartly by providing accurate property details, using high-quality images, writing compelling property descriptions, setting competitive prices, and regularly updating your listing to maintain visibility.',
  },
];

export const FAQAccordion = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleItem = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <ScrollView className='bg-white mt-3 p-4 rounded-lg shadow mx-3 my-2'
      contentContainerStyle={{ padding: 20, paddingTop: 70}}
    >

      {/* // <ScrollView style={{ backgroundColor: '#f9fafb', padding: 20,paddingTop: 70, paddingBottom:70 }}> */}
      <View style={{ marginBottom: 24 }}>
        <Text style={{ fontSize: 16, color: '#6b7280', textAlign: 'center', marginBottom: 8 }}>
          KNOW MORE ABOUT POSTING ON plotbazaar
        </Text>
        <Text style={{ fontSize: 24, fontWeight: 'bold', textAlign: 'center', color: '#111827' }}>
          Frequently Asked Questions
        </Text>
      </View>

      {faqs.map((faq, index) => (
        <View
          key={index}
          style={{
            backgroundColor: '#fff',
            borderRadius: 8,
            marginBottom: 12,
            overflow: 'hidden',
            borderColor: '#e5e7eb',
            borderWidth: 1,
          }}
        >
          <TouchableOpacity
            onPress={() => toggleItem(index)}
            style={{
              padding: 16,
              backgroundColor: '#fff',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: 'bold', color: '#111827' }}>
              {faq.question}
            </Text>

            <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#111827' }}>
              {activeIndex === index ? '-' : '+'}
            </Text>
          </TouchableOpacity>

          {activeIndex === index && (
            <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>
              <Text style={{ color: '#4b5563', fontSize: 14, lineHeight: 20 }}>
                {faq.answer}
              </Text>
            </View>
          )}
        </View>
      ))}

    </ScrollView>
  );
};
