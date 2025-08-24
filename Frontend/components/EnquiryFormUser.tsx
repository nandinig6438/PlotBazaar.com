import React, { useState } from 'react';
import { View, Text, TextInput, Image, TouchableOpacity, Pressable, Platform } from 'react-native';
import { RadioButton, Checkbox } from 'react-native-paper';
import { Property } from '../types/property';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useWindowDimensions } from 'react-native';


interface Props {
  property: Property;
}

const EnquiryForm: React.FC<Props> = ({ property }) => {
  const [userType, setUserType] = useState<'Individual' | 'Dealer'>('Individual');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('I am interested in this Property.');
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState('');
  const [verified, setVerified] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const { width } = useWindowDimensions();
  const isLaptop = width >= 600;

  console.log('Property from route:', JSON.stringify(property, null, 2));
  console.log('Received Property in EnquiryForm:\n' + JSON.stringify(property, null, 2));
  console.log('Property ID:', property?.propertyId);
  console.log('Owner Name:', property?.ownerName);
  console.log('City:', property?.city);
  console.log('Property of selected data:', property);
  const sendOtp = async () => {
    try {
      await axios.post('http://192.168.1.42:3000/api/send-otp-enquiry', { email });
      setOtpSent(true);

      setError('');
    } catch {
      setError('Failed to send OTP');
    }
  };

  const verifyOtp = async () => {
    console.log("verifying otp");
    try {
      const res = await axios.post('http://192.168.1.42:3000/api/verify-otp-enquiry', { email, otp });

      console.log(res)
      if (res.data.success) {
        setVerified(true);
        setError('');
      }
    } catch {
      setError('Verification failed');
    }
  };

  const handleSubmit = async () => {
    if (isSent) return;
    if (!verified) {
      return alert('Please verify OTP first.');
    }
    console.log('Submitting enquiry...');
    try {
      const token = await AsyncStorage.getItem('authToken');
      console.log('Token:', token);
      // if (!verified) return alert('Please verify OTP first.');
      if (!agree) return alert('Please agree to the terms first.');

      const enquiryData = {
        userType,
        name,
        email,
        phone,
        message,
        propertyId: property.propertyId,
      };
      console.log('Enquiry Data:', enquiryData);
      const res = await axios.post('http://192.168.1.42:3000/api/create-enquiry',
        enquiryData, // body
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log('Enquiry sent:', enquiryData),
        await axios.post('http://192.168.1.42:3000/api/send-enquiry-email', enquiryData);

      console.log("this is response", res)
      if (res.data.success) {
        setIsSent(true);
        alert('Enquiry sent successfully!');
      }
    } catch (error) {
      alert('Failed to send enquiry. Please try again later.');
    }
  }
  return (
    <View className={`flex ${isLaptop ? 'flex-row' : 'flex-col'} justify-between gap-6 p-4 mb-2`}>

      {/* Left Section - Owner Info */}
      {/* <View className="self-start rounded-lg bg-gray-100 mb-2 p-4 items-center"> */}
      <View
        className={`bg-gray-100 rounded-lg p-4 self-start ${isLaptop ? 'flex-1 h-100' : 'w-full'
          } items-center`}
      >

        <Text className="text-lg font-semibold mb-2">Owner Details</Text>
        {property.passportPhoto ?.trim()?(
          <Image
            source={{ uri: property.passportPhoto }}
            className="w-50 h-50 mb-2"
            resizeMode="cover"
          />
        ) : (
          <View style={{ width: 150, height: 150 }} className="bg-gray-300 justify-center items-center rounded-lg mb-2">
            <Text className="text-gray-600">No Image Available</Text>
          </View>
        )}
      
        <Text className="text-lg font-semibold">{property.ownerName}</Text>
        <Text className="text-gray-500">Owner</Text>
      </View>

      {/* Right Section - Enquiry Form */}
      <View className="flex-1 min-h-screen rounded-lg bg-gray-100 mb-2 p-4">
        <Text className="text-base font-semibold mb-3">Send enquiry to Owner</Text>

        {/* Radio Buttons */}
        <View className="flex-row items-center space-x-4 mb-4">
          <RadioButton
            value="Individual"
            status={userType === 'Individual' ? 'checked' : 'unchecked'}
            onPress={() => setUserType('Individual')}
          />
          <Text>Individual</Text>

          <RadioButton
            value="Dealer"
            status={userType === 'Dealer' ? 'checked' : 'unchecked'}
            onPress={() => setUserType('Dealer')}
          />
          <Text>Dealer</Text>
        </View>

        <TextInput
          className="border border-gray-300 rounded-md px-3 py-2 mb-3"
          placeholder="Your Name"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          className="border border-gray-300 rounded-md px-3 py-2 mb-3"
          placeholder="Your Phone Number"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />

        <TextInput
          className="border border-gray-300 rounded-md px-3 py-2 mb-3"
          placeholder="Your Email"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        {otpSent && (
          <>
            <TextInput
              className="border border-gray-300 rounded-md px-3 py-2 mb-2"
              placeholder="Enter OTP"
              keyboardType="numeric"
              value={otp}
              onChangeText={setOtp}
            />
            <TouchableOpacity onPress={sendOtp}>
              <Text className="text-blue-600 mb-3">Resend OTP</Text>
            </TouchableOpacity>
          </>
        )}
        {error ? <Text className="text-red-500 mb-2">{error}</Text> : null}

        {!otpSent ? (
          <TouchableOpacity className="bg-teal-500 rounded-md py-2 mb-3" onPress={sendOtp}>
            <Text className="text-white text-center font-semibold">Send OTP</Text>
          </TouchableOpacity>
        ) : (
          <>
            {!verified ? (
              <>
                <Pressable onPress={verifyOtp} className="bg-green-500 p-2 rounded mt-2 mb-2">
                  <Text className="text-white text-center">Verify OTP</Text>
                </Pressable>
              </>
            ) : (
              <View className="bg-green-400 p-2 rounded mb-2">
                <Text className="text-white text-center font-semibold">OTP Verified</Text>
              </View>
            )}
          </>
        )}


        <TextInput
          multiline
          numberOfLines={4}
          maxLength={400}
          style={{ height: 150 }}
          className="border border-gray-300 rounded-md px-3 py-2 mb-3 text-left"
          value={message}
          onChangeText={setMessage}
        />

        <View className="flex-row items-center mb-4">
          <Checkbox
            status={agree ? 'checked' : 'unchecked'}
            onPress={() => setAgree(!agree)}
          />
          <Text>
            I agree to the{' '}
            <Text className="text-blue-600 underline">Terms & Conditions</Text> and{' '}
            <Text className="text-blue-600 underline">Privacy Policy</Text>
          </Text>
        </View>

        <TouchableOpacity
          className={`rounded-md py-3 ${isSent ? 'bg-gray-400' : 'bg-blue-600'}`}
          onPress={handleSubmit}
          disabled={isSent} // disables press
        >
          <Text className="text-white text-center font-semibold">
            {isSent ? 'Enquiry sended' : 'Send Email & SMS'}
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
};

export default EnquiryForm;
