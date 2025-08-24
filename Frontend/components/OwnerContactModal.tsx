import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Alert, TouchableOpacity } from 'react-native';
import Modal from 'react-native-modal';
import { Dimensions } from 'react-native';
import { Property } from '../types/property';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage'
import { RadioButton, Checkbox } from 'react-native-paper';

interface OwnerContactModalProps {
    visible: boolean;
    onClose: () => void;
    property: Property;
}

const OwnerContactModal: React.FC<OwnerContactModalProps> = ({ visible, onClose, property }) => {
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
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const screenWidth = Dimensions.get('window').width;
    const isMobile = screenWidth < 768;

    const formatDate = (isoString: string) => {
        const date = new Date(isoString);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };

    const sendOtp = async () => {
        if (!email) {
            setError('Please enter your email');
            return;
        }
        try {
            setError('');
            await axios.post('http://192.168.1.42:3000/api/send-otp-enquiry', { email });
            setOtpSent(true);
        } catch (err) {
            setError('Failed to send OTP. Please try again.');
            console.error('OTP send error:', err);
        }
    };

    const verifyOtp = async () => {
        if (!otp || otp.length !== 4) {
            setError('Please enter a valid 4-digit OTP');
            return;
        }
        try {
            setError('');
            const res = await axios.post('http://192.168.1.42:3000/api/verify-otp-enquiry', { email, otp });
            if (res.data.success) {
                setVerified(true);
            } else {
                setError(res.data.message || 'Invalid OTP');
            }
        } catch (err) {
            setError('Verification failed. Please try again.');
            console.error('OTP verification error:', err);
        }
    };

    const handleSubmitEnquiry = async () => {
        if (!verified) {
            Alert.alert('Please verify your email first');
            return;
        }
        if (!agree) {
            Alert.alert('Please agree to the terms and conditions');
            return;
        }
        if (!name || !phone) {
            Alert.alert('Please fill in all required fields');
            return;
        }
        const token = await AsyncStorage.getItem('authToken');
        console.log('Token:', token);
        setIsSubmitting(true);
        try {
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

            setSubmitSuccess(true);
            setTimeout(() => {
                onClose();
                resetForm();
            }, 2000);
        } catch (error) {
            setError('Failed to submit enquiry. Please try again.');
            console.error('Enquiry submission error:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setUserType('Individual');
        setName('');
        setEmail('');
        setPhone('');
        setMessage('I am interested in this Property.');
        setOtpSent(false);
        setOtp('');
        setAgree(false);
        setError('');
        setVerified(false);
        setSubmitSuccess(false);
    };

    const maskEmail = (email: string | undefined) => {
        if (!email) return '*****@*****.com';
        const [user, domain] = email.split('@');
        return `${user?.slice(0, 2)}***@${domain?.slice(0, 2)}****.com`;
    };

    const maskPhone = (phone: string | undefined) => {
        if (!phone) return '+91 **********';
        return `+91 ${phone.slice(0, 2)}***${phone.slice(-2)}`;
    };

    return (
        <Modal isVisible={visible} onBackdropPress={onClose}>
            <View className="bg-white p-5 rounded-lg"
                style={{
                    width: isMobile ? screenWidth * 0.95 : screenWidth * 0.6,
                    alignSelf: 'center',
                    maxHeight: '80%'
                }}>
                <ScrollView>
                    <Text className="text-lg font-bold text-gray-900 mb-2">Send Enquiry to Property Owner</Text>

                    <View style={{ flexDirection: isMobile ? 'column' : 'row' }}
                        className="items-start justify-between">
                        <View className="mb-4 flex-column">
                            <Text className="text-sm text-gray-600"><Text className="font-semibold">Posted By Owner:</Text></Text>
                            <Text className="text-sm text-gray-800">{property.ownerName}</Text>
                            <Text className="text-sm text-black mb-1">{maskPhone(property.contactNumber)} | {maskEmail(property.email)}</Text>
                        </View>
                        <View className='mb-4' flex-column>
                            <Text className="text-sm text-gray-600 mb-1"><Text className="font-semibold">Posted on: {formatDate(property.createdAt)}</Text></Text>
                            <Text className="text-sm text-gray-800 mb-1">&#8377; {property.expectedPrice} |</Text>
                            <Text className="text-sm text-black mb-1">{property.pricePerSqFt} SQ FT | {property.plotNumber} {property.subLocality} {property.city}</Text>
                        </View>
                    </View>

                    {/* User Type Selection */}
                    <View className="flex-row items-center space-x-4 mb-4">
                        <View className="flex-row items-center">
                            <RadioButton
                                value="Individual"
                                status={userType === 'Individual' ? 'checked' : 'unchecked'}
                                onPress={() => setUserType('Individual')}
                            />
                            <Text>Individual</Text>
                        </View>
                        <View className="flex-row items-center">
                            <RadioButton
                                value="Dealer"
                                status={userType === 'Dealer' ? 'checked' : 'unchecked'}
                                onPress={() => setUserType('Dealer')}
                            />
                            <Text>Dealer</Text>
                        </View>
                    </View>

                    {/* Basic Information */}
                    <TextInput
                        placeholder="Your Name*"
                        value={name}
                        onChangeText={setName}
                        className="border rounded px-3 py-2 my-2"
                    />

                    <TextInput
                        placeholder="Phone Number*"
                        value={phone}
                        onChangeText={setPhone}
                        className="border rounded px-3 py-2 my-2"
                        keyboardType="phone-pad"
                    />

                    <TextInput
                        placeholder="Email*"
                        value={email}
                        onChangeText={setEmail}
                        className="border rounded px-3 py-2 my-2"
                        keyboardType="email-address"
                        autoCapitalize="none"
                    />

                    {/* OTP Verification Section */}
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

                    {error ? <Text className="text-red-500 mb-2">{error}</Text> : null}

                    {/* Message */}
                    <TextInput
                        placeholder="Your Message"
                        value={message}
                        onChangeText={setMessage}
                        className="border rounded px-3 py-2 my-2 h-24"
                        multiline
                        numberOfLines={4}
                    />

                    {/* Terms Checkbox */}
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

                    {/* Submit Button */}
                    {submitSuccess ? (
                        <View className="bg-green-100 p-3 rounded mt-2">
                            <Text className="text-green-700 text-center">Enquiry sent successfully!</Text>
                        </View>
                    ) : (
                        <Pressable
                            onPress={handleSubmitEnquiry}
                            className={`p-3 rounded mt-2 ${verified && agree && name && phone ? 'bg-blue-500' : 'bg-gray-300'}`}
                            disabled={isSubmitting || !verified || !agree || !name || !phone}
                        >
                            <Text className={`text-center ${verified && agree && name && phone ? 'text-white' : 'text-gray-500'}`}>
                                {isSubmitting ? 'Sending...' : 'Send Enquiry'}
                            </Text>
                        </Pressable>
                    )}
                </ScrollView>
            </View>
        </Modal>
    );
};

export default OwnerContactModal;