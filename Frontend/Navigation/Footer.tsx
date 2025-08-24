import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Linking, Platform } from 'react-native';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react-native';
// import { NativeWindStyleSheet } from 'nativewind';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../components/navigationTypes';

// Optional: enable atomic mode output
// NativeWindStyleSheet.setOutput({ default: 'native' });

const Footer = () => {
  const [email, setEmail] = useState('');
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  // const navigation = useNavigation();
  const openLink = (url: string) => {
    Linking.openURL(url).catch(console.error);
  };

  return (
    <View className="bg-slate-800 text-white px-4 py-12">
      <View className="flex flex-col md:flex-row md:justify-between space-y-8 md:space-y-0">
        {/* Company Info */}
        <View className="flex-1">
          <Text className="text-xl font-bold text-white mb-4">PlotBazaar.com</Text>
          <Text className="text-gray-300 mb-4">
            Your trusted partner in finding the perfect property. We connect buyers, sellers, tenants, and dealers across India.
          </Text>
          <View className="flex flex-row space-x-4">
            <TouchableOpacity onPress={() => openLink('https://facebook.com')}>
              <Facebook size={20} color="#D1D5DB" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => openLink('https://twitter.com')}>
              <Twitter size={20} color="#D1D5DB" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => openLink('https://instagram.com')}>
              <Instagram size={20} color="#D1D5DB" />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => openLink('https://linkedin.com')}>
              <Linkedin size={20} color="#D1D5DB" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Links */}
        <View className="flex-1">
          <Text className="text-lg font-semibold text-white mb-4">Quick Links</Text>
          {['About Us','Properties','Services','Blog','Contact'].map((link) => (
            <TouchableOpacity key={link} onPress={() => openLink('#')}>
              <Text className="text-gray-300 mb-2">{link}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Services */}
        <View className="flex-1">
          <Text className="text-lg font-semibold text-white mb-4">Services</Text>
          {['Buy Property','Rent Property','Sell Property','Property Valuation','Legal Assistance'].map((link) => (
            <TouchableOpacity key={link}  onPress={() => navigation.navigate('admin')}>
              <Text className="text-gray-300 mb-2">{link}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Contact & Newsletter */}
        <View className="flex-1">
          <Text className="text-lg font-semibold text-white mb-4">Get In Touch</Text>
          <View className="space-y-3 mb-4">
            <View className="flex flex-row items-center space-x-2">
              <Phone size={16} color="#60A5FA" />
              <Text className="text-gray-300">+91 9876543210</Text>
            </View>
            <View className="flex flex-row items-center space-x-2">
              <Mail size={16} color="#60A5FA" />
              <Text className="text-gray-300">info@plotbazaar.com</Text>
            </View>
            <View className="flex flex-row items-center space-x-2">
              <MapPin size={16} color="#60A5FA" />
              <Text className="text-gray-300">Mumbai, India</Text>
            </View>
          </View>

          <Text className="text-white font-semibold mb-2">Newsletter</Text>
          <View className="flex flex-row space-x-2">
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              placeholderTextColor="#9CA3AF"
              keyboardType="email-address"
              autoCapitalize="none"
              className="flex-1 bg-slate-700 border border-slate-600 text-white px-3 py-2 rounded"
            />
            <TouchableOpacity className="bg-blue-600 px-4 py-2 rounded">
              <Text className="text-white font-semibold">Subscribe</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Bottom Bar */}
      <View className="border-t border-slate-700 mt-8 pt-8">
        <Text className="text-gray-300 text-center">
          © 2024 PlotBazaar.com. All rights reserved. {'  '}
          <Text className="underline" onPress={() => openLink('#')}>Privacy Policy</Text> | {' '}
          <Text className="underline" onPress={() => openLink('#')}>Terms of Service</Text>
        </Text>
      </View>
    </View>
  );
};

export default Footer;
