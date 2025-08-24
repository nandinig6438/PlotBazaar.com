import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
} from 'react-native';
import { Eye, EyeOff, Mail, Lock, Building } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../components/navigationTypes'; // adjust as needed

const AdminLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [role, setRole] = useState<'admin' | 'super admin'>('admin');
  type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
  const navigation = useNavigation<NavigationProp>();

  const handleSubmit = async () => {
    setError('');
    setIsLoading(true);
    // navigation.navigate('admin'); // adjust route if needed

    try {
      await new Promise(resolve => setTimeout(resolve, 1000)); // simulate login
      if (email && password) {
        // You can use the role value here for backend auth if needed
        navigation.navigate('admin' as never); // adjust route if needed
      } else {
        setError('Email and password are required.');
      }
    } catch {
      setError('Something went wrong.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView className="flex-1 items-center justify-center bg-blue-50 px-4">
      <View className="bg-white p-6 rounded-2xl w-full max-w-md shadow-lg">
        {/* Header */}
        <View className="items-center mb-6">
          <View className="bg-blue-500 rounded-2xl w-16 h-16 justify-center items-center mb-3">
            <Building color="white" size={28} />
          </View>
          <Text className="text-2xl font-bold text-slate-800">PlotBazaar</Text>
          <Text className="text-slate-600 mt-1">Admin Panel Login</Text>
        </View>

        {/* Role Selection */}
        <View className="flex-row space-x-4 mb-4">
          {['admin', 'super admin'].map((val) => (
            <TouchableOpacity
              key={val}
              className={`px-6 py-2 rounded-full ${
                role === val ? 'bg-blue-600' : 'border border-gray-300 bg-white'
              }`}
              onPress={() => setRole(val as 'admin' | 'super admin')}
            >
              <Text className={`text-sm ${role === val ? 'text-white' : 'text-gray-700'}`}>{val}</Text>
            </TouchableOpacity>
          ))}
        </View>
        {/* Email Input */}
        <Text className="text-sm text-slate-700 mb-1">Email Address</Text>
        <View className="relative mb-4">
          <View className="absolute left-3 top-3">
            <Mail color="#94a3b8" size={20} />
          </View>
          <TextInput
            className="border border-slate-300 rounded-lg pl-10 pr-3 py-2 text-base"
            keyboardType="email-address"
            placeholder="admin@plotbazaar.com"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />
        </View>

        {/* Password Input */}
        <Text className="text-sm text-slate-700 mb-1">Password</Text>
        <View className="relative mb-4">
          <View className="absolute left-3 top-3">
            <Lock color="#94a3b8" size={20} />
          </View>
          <TextInput
            className="border border-slate-300 rounded-lg pl-10 pr-10 py-2 text-base"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
            autoCapitalize="none"
          />
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-3"
          >
            {showPassword ? (
              <EyeOff color="#94a3b8" size={20} />
            ) : (
              <Eye color="#94a3b8" size={20} />
            )}
          </TouchableOpacity>
        </View>

        {/* Error Message */}
        {error !== '' && (
          <View className="bg-red-100 p-3 rounded-md mb-3">
            <Text className="text-red-600 text-sm">{error}</Text>
          </View>
        )}

        {/* Submit Button */}
        <TouchableOpacity
          onPress={handleSubmit}
          disabled={isLoading}
          className={`rounded-lg py-3 items-center ${isLoading ? 'bg-blue-300' : 'bg-blue-600'}`}
        >
          {isLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white font-semibold">Sign in</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default AdminLogin;
