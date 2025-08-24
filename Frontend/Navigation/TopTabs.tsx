import React, { useState, useEffect } from 'react';
import { View, Text, Pressable, ScrollView, Modal, useWindowDimensions, TouchableWithoutFeedback, TouchableOpacity, TextInput, Animated, StatusBar } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Dimensions, StyleSheet } from 'react-native';
import axios from 'axios';
import { CircleUserRound, ChevronDown, ChevronRight, ChevronUp, SquareMenu, GoalIcon, RectangleGogglesIcon, GlobeLockIcon } from 'lucide-react-native';
import { Alert } from 'react-native';
// import PostProperty from './PostProperty';
import { Platform } from 'react-native';
// import { ReactNode } from 'react';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../components/navigationTypes'; // adjust as needed
import { SafeAreaView } from 'react-native-safe-area-context';
import ChangePasswordModal from '../components/ChangePasswordModal';


const navItems = ['For Buyers', 'For Tenants', 'For Owners', 'For Dealers / Builders'];

const navMenuItems = [
  {
    title: 'For Buyers',
    children: ['Buy a Home in Dubai', 'Commercial in Dubai', 'Top Areas for Residential', 'Top Areas for Commercial', 'Insights', 'Articles & News']
  },
  {
    title: 'For Tenants',
    children: ['Rent a Home in Dubai', 'PG/Co-living in Dubai', 'Commercial in Dubai', 'Top Areas for Residential', 'Top Areas for Commercial', 'Insights', 'Articles & News']
  },
  {
    title: 'For Owners',
    children: ['Post Property for Free', 'Owner Services', 'Insights', 'Articles & News']
  },
  {
    title: 'For Dealers / Builders',
    children: ['Post Property', 'Dealer Services', 'Builder Services']
  },
  {
    title: 'Articles & News',
    children: ['Real Estate Articles', 'Latest News', 'User Guides', 'View All Insights']
  },
  {
    title: 'About Us',
    children: ['Our Story', 'Careers']
  },
  {
    title: 'Home Loans',
    children: ['Loan Options', 'Eligibility Checker']
  },
  {
    title: 'Get Help',
    children: ['Customer Services & FAQs']
  }
];
// interface HomeScreenProps {
//   navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
// }
const TopTabs = () => {
  const [menuVisible, setMenuVisible] = useState(false);
  const [supportVisible, setSupportVisible] = useState(false);
  const [authVisible, setAuthVisible] = useState(false);
  // const [chevronRotated, setChevronRotated] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const [buyerModalVisible, setBuyerModalVisible] = useState(false);
  const [tenantModalVisible, setTenantModalVisible] = useState(false);
  const [ownerModalVisible, setOwnerModalVisible] = useState(false);
  const [dealerModalVisible, setDealerModalVisible] = useState(false);
  const [loginModalVisible, setLoginModalVisible] = useState(false);
  const [changePasswordModalVisible, setChangePasswordModalVisible] = useState(false);
  const [createAccountModalVisible, setCreateAccountModalVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [isAgent, setIsAgent] = useState<boolean | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');
  const SCREEN_WIDTH = Dimensions.get('window').width;

  // After user login used states 

  type UserType = {
    id: string;
    name: string;
    email: string;
    phone: number;
    isRealAgent: boolean;
  };
  const [user, setUser] = useState<UserType | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  // --- Define these states at top ---
  const [forgotPasswordModalVisible, setForgotPasswordModalVisible] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [passwordResetError, setPasswordResetError] = useState('');

  // const [user, setUser] = useState<{ name: string } | null>(null);
  const { width } = useWindowDimensions();
  const isLargeScreen = width >= 900;
  const router = useRouter();
  type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('userData');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
          console.log("hello use eeffect", storedUser)
          setIsLoggedIn(true);
        }
      } catch (err) {
        console.log("Error loading user:", err);
      }
    };

    loadUser();
  }, []);


  const handleCreate = async () => {
    if (!agreed) {
      setError('This is required for creating an account');
      return;
    }
    setError('');
    try {
      const response = await axios.post("http:// 192.168.1.42:3000/api/create-account", {
        fullName,
        phone,
        isAgent,
        email,
        password
      });

      // If backend returns success: true
      if (response.data.success) {
        console.log("Account created successfully:", response.data);
        Alert.alert("Success", response.data.message || "Account created successfully!");
        setCreateAccountModalVisible(false);
        router.push('/');
      } else {
        // Backend returned a handled error with success: false
        console.error("Failed to create account:", response.data.message);
        setError(response.data.message || "Account creation failed");
        Alert.alert("Error", response.data.message || "Account creation failed");
      }

    } catch (error: unknown) {
      if (
        typeof error === 'object' &&
        error !== null &&
        'response' in error &&
        typeof (error as any).response?.data?.message === 'string'
      ) {
        const backendMessage = (error as any).response.data.message;
        setError(backendMessage);
        Alert.alert("Error", backendMessage);
      } else {
        setError("An unexpected error occurred. Please try again.");
        Alert.alert("Error", "An unexpected error occurred. Please try again.");
      }
    }

  };

  const handleLogin = async () => {
    try {
      const response = await axios.post("http://192.168.1.42:3000/api/login", {
        email,
        password
      });

      if (response.data.success) {
        alert('Login success!');
        const userData = response.data.user;
        const token = response.data.token;
        // Save user to local storage
        await AsyncStorage.setItem('userData', JSON.stringify(userData));
        await AsyncStorage.setItem('authToken', token);
        const savedToken = await AsyncStorage.getItem('authToken');
        console.log("Stored token:", savedToken);
        setUser(userData);
        setIsLoggedIn(true);
        setLoginModalVisible(false);
        setAuthVisible(false);
        console.log(userData);

      } else {
        alert(response.data.message);
      }
    } catch (error) {
      alert('Server error!');
      console.error(error);
    }
  }

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('userData');
      await AsyncStorage.removeItem('token');
      setUser(null);
      setIsLoggedIn(false);
    } catch (err) {
      console.log("Logout error:", err);
    }
  };

  const handleForgetPassword = async () => {
    try {
      const response = await axios.post("http://192.168.1.42:3000/api/forgot-password", {
        email,
        newPassword
      });
      if (response.data.success) {
        alert('New Password updated!')
        setLoginModalVisible(true);
        setForgotPasswordModalVisible(false)
        setAuthVisible(false)
      }
      else {
        alert(response.data.message);
      }
    } catch (error) {
      alert('Server Error!');
      console.error(error);
    }
  }

  const handleChangePassword = async (currentPassword: string, newPassword: string) => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      console.log("Token from storage:", token);
      if (!token) throw new Error("Not authenticated");
      console.log("Changing password with currentPassword:", currentPassword, "newPassword:", newPassword);
      const response = await axios.post(
        "http://192.168.1.42:3000/api/change-password",
        { currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await AsyncStorage.removeItem('userData');
      await AsyncStorage.removeItem('token');
      setUser(null);
      setIsLoggedIn(false);
      setLoginModalVisible(true);
      setChangePasswordModalVisible(false);
      if (!response.data.success) {
        throw new Error(response.data.message || "Failed to change password");
      }
      // Success: do nothing, modal will handle alert/close
    } catch (error: any) {
      throw new Error(error.response?.data?.message || error.message || "api Server error");
    }
  };
  const toggleSupport = () => {
    setSupportVisible(prev => !prev);
  }
  const toggleAuth = () => {
    setAuthVisible(prev => !prev);
    // setChevronRotated(prev => !prev);
  };

  const toggleDropdown = (title: string) => {
    setExpandedItems(prev =>
      prev.includes(title) ? prev.filter(item => item !== title) : [...prev, title]
    );
  };


  return (
    <SafeAreaView className='p-0 mb-0'
    // style={styles.safeArea}
    >
      <View className="w-full bg-[#93c5fd] mb-0 mt-0 py-6 px-5 flex-row items-center justify-between relative">

        {/* Left: Logo + Location */}
        <View className="flex-row items-center space-x-2">
          <Text className="text-dark text-xl font-bold">
            PlotBazaar.com
            {/* <Text className="text-white text-xs" style={{ fontSize: 10, top: 6 }}>(All India)</Text> */}
          </Text>
        </View>

        {/* Middle: Navigation Items (conditionally rendered) */}
        {!menuVisible && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ flex: 1 }}
            contentContainerStyle={{ marginLeft: 16, justifyContent: 'center', flexGrow: 1, display: isLargeScreen ? 'flex' : 'none', }}
          >

            {navItems.map((item, index) => (
              <Pressable
                key={index}
                className="mx-2"
                onPress={() => {
                  if (item === 'For Buyers') {
                    setBuyerModalVisible(true);
                  }
                  else if (item === 'For Tenants') {
                    setTenantModalVisible(true);
                  }
                  else if (item === 'For Owners') {
                    setOwnerModalVisible(true);
                  }
                  else if (item === 'For Dealers / Builders') {
                    setDealerModalVisible(true);
                  }
                }
                }
              >
                <Text className="text-dark text-md">{item}</Text>
              </Pressable>
            ))}
          </ScrollView>
        )}

        {/* Right: Icons and Actions */}
        <View className="flex-row items-center space-x-3 ml-2">
          <View className='flex-row items-center space-x-3'>
            <View className='hidden md:flex flex-row items-center space-x-2'>
              <Pressable className="bg-white px-3 py-1 rounded-full flex-row items-center space-x-1"
                onPress={() => navigation.navigate('Post-a-Property')} >
                <Text className="text-blue-600 font-semibold text-sm">Post property</Text>
                <Text className="text-green-600 font-bold text-xs">FREE</Text>
              </Pressable>
            </View>

            <View className=' md:flex flex-row items-center space-x-3'>
              <Pressable onPress={toggleSupport} className="flex-row items-center space-x-2 px-2">
                <Ionicons name="headset-outline" size={28} color="black" />
              </Pressable>

              <Pressable onPress={toggleAuth} className="flex-row items-center">
                <CircleUserRound size={28} color="black" />
                {authVisible ? <ChevronUp size={20} color="black" /> : <ChevronDown size={20} color="black" />}
                {/* <ChevronDown size={14} color="black" style={{ transform: [{ rotate: chevronRotated ? '180deg' : '0deg' }] }} /> */}
              </Pressable>
            </View>


          </View>

          <Pressable onPress={() => setMenuVisible(!menuVisible)}>
            <SquareMenu size={28} color="black" />
          </Pressable>

        </View>



        {/* Auth Box */}
        <Modal
          visible={authVisible}
          transparent
          animationType="fade"
          onRequestClose={() => {
            setAuthVisible(false);
            // setChevronRotated(false);
          }}
        >
          <TouchableWithoutFeedback onPress={() => {
            setAuthVisible(false);
            // setChevronRotated(false);
          }}>
            <View className="flex-1 bg-transparent">
              <TouchableWithoutFeedback>
                <View className="absolute right-10 top-16 bg-white rounded-lg p-4 shadow-md w-56 z-50">
                  {isLoggedIn && user ? (
                    <>
                      <View className="flex-row items-center space-x-2 mb-2">
                        <View className="w-8 h-8 rounded-full bg-green-200 justify-center items-center">
                          <Text className="text-xs font-bold text-green-900">
                            {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                          </Text>
                        </View>
                        {/* User full name */}
                        <Text style={{ color: '#2563EB', fontWeight: 'bold', fontSize: 14 }}>
                          {user.name}
                        </Text>
                      </View>


                      <Text style={{ color: '#000', fontSize: 14, fontWeight: '600', marginBottom: 8 }}>
                        My Activity
                      </Text>

                      {['Recently Searched', 'Recently Viewed', 'Contacted'].map((item, index) => (
                        <Pressable key={index} style={{ paddingVertical: 4 }}>
                          <Text style={{ color: '#000', fontSize: 14 }}>{item}</Text>
                        </Pressable>
                      ))}
                      {/* Shortlisted property */}
                      <Pressable style={{ paddingVertical: 4 }} onPress={() => navigation.navigate('shortlisted-properties')} >
                        <Text style={{ color: '#000', fontSize: 14 }}>Shortlisted</Text>
                      </Pressable>

                      {/* Modify Profile */}
                      <Pressable style={{ paddingVertical: 4 }} onPress={() => navigation.navigate('modify-profile',{ id: user.id })} >
                        <Text style={{ color: '#000', fontSize: 14 }}>Modify Profile</Text>
                      </Pressable>

                      {/* Change Password */}
                      <Pressable style={{ paddingVertical: 4 }} onPress={() => setChangePasswordModalVisible(true)} >
                        <Text style={{ color: '#000', fontSize: 14 }}>Change Password</Text>
                      </Pressable>

                      {/* View my properties */}
                      <Pressable style={{ paddingVertical: 4 }} onPress={() => navigation.navigate('MyListing')} >
                        <Text style={{ color: '#000', fontSize: 14 }}>Manage Listing</Text>
                      </Pressable>

                      <Pressable style={{ paddingVertical: 4 }} onPress={() => navigation.navigate('plans')} >
                        <Text style={{ color: '#000', fontSize: 14 }}>Owner/Dealer Plans</Text>
                      </Pressable>

                      {/* Logout Button */}
                      <Pressable style={{ paddingVertical: 4, marginTop: 10 }} onPress={() => {
                        setUser(null);
                        setAuthVisible(false);
                        // setChevronRotated(false);
                        handleLogout();
                      }}>
                        <Text style={{ color: 'red', fontWeight: 'bold', fontSize: 14 }}>Logout</Text>
                      </Pressable>

                      <ChangePasswordModal
                        visible={changePasswordModalVisible}
                        onClose={() => setChangePasswordModalVisible(false)}
                        onPasswordChange={handleChangePassword}
                      />
                    </>
                  ) : (
                    <>
                      <Pressable style={{ paddingVertical: 4 }} onPress={() => setLoginModalVisible(true)}>
                        <Text style={{ color: '#2563EB', fontWeight: 'bold', fontSize: 14, marginBottom: 12 }}>
                          LOGIN / REGISTER
                        </Text>
                      </Pressable>

                      <Text style={{ color: '#000', fontSize: 14, fontWeight: '600', marginBottom: 8 }}>
                        My Activity
                      </Text>

                      {['Recently Searched', 'Recently Viewed', 'Shortlisted', 'Contacted'].map((item, index) => (
                        <Pressable key={index} style={{ paddingVertical: 4 }}>
                          <Text style={{ color: '#000', fontSize: 14 }}>{item}</Text>
                        </Pressable>
                      ))}
                    </>
                  )}

                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>

        {/* Contact Box */}
        <Modal
          visible={supportVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setSupportVisible(false)} // Android back button support
        >
          <TouchableWithoutFeedback onPress={() => setSupportVisible(false)}>
            <View className="flex-1 justify-center items-center">
              <TouchableWithoutFeedback>
                <View className="bg-white rounded-lg p-4 shadow-md absolute right-16 top-16">
                  <Text className="text-black font-bold text-sm mb-1">CONTACT US</Text>
                  <Text className="text-gray-600 text-xs">Toll Free | 9:30 AM to 6:30 PM (Mon-Sun)</Text>
                  <Text className="text-black font-bold text-lg">1800-41-99099</Text>
                  <Text className="text-gray-600 text-xs mt-2">For International Users</Text>
                  <Text className="text-black font-semibold text-base">+91-120-6637501</Text>

                  <Pressable className="mt-3 px-3 py-2 border border-blue-600 rounded-md">
                    <Text className="text-blue-600 text-center font-semibold">Request a Call Back</Text>
                  </Pressable>

                  <Text className="text-blue-600 text-xs mt-2">
                    To check all the FAQ <Text className="underline">click here</Text>
                  </Text>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>

        {/* Side Modal with Scroll */}
        <Modal visible={menuVisible} transparent animationType="slide"  >
          <View className="flex-1 flex-row">
            <TouchableWithoutFeedback onPress={() => setMenuVisible(false)}>
              <View className="flex-1" />
            </TouchableWithoutFeedback>

            <View
              // className="w-1/4 bg-white h-full shadow-md flex-col"
              style={{
                width: SCREEN_WIDTH < 480 ? SCREEN_WIDTH * 1.0 : SCREEN_WIDTH * 0.25,
                backgroundColor: '#fff',
                height: '100%',
                shadowColor: '#000',
                shadowOpacity: 0.1,
                shadowRadius: 5,
                elevation: 4,
                flexDirection: 'column',
              }}
            >
              {/* Fixed Top Section */}
              <View className="p-4 border-b border-gray-200">
                <View className="justify-between flex-row items-start mb-4">
                  <View className="flex-1">
                    {isLoggedIn && user ? (
                      <>
                        <Pressable onPress={() => setShowUserDropdown(!showUserDropdown)} className="flex-row items-center space-x-2">
                          {/* Initials circle */}
                          <View className="w-8 h-8 rounded-full bg-green-200 justify-center items-center">
                            <Text className="text-xs font-bold text-green-900">
                              {user.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                            </Text>
                          </View>
                          {/* User full name */}
                          <Text className="font-semibold text-black">{user.name}</Text>
                          {/* Dropdown arrow */}
                          {showUserDropdown ? <ChevronUp size={16} color="gray" /> : <ChevronDown size={16} color="gray" />}
                        </Pressable>

                        {/* Dropdown options */}
                        {showUserDropdown && (
                          <View className="mt-4 space-y-2">
                            <Pressable><Text className="text-sm text-gray-700">Your Activity</Text></Pressable>
                            <Pressable><Text className="text-sm text-gray-700">My 99acres</Text></Pressable>
                            <Pressable><Text className="text-sm text-gray-700">Modify Profile</Text></Pressable>
                            <Pressable><Text className="text-sm text-gray-700">Change Password</Text></Pressable>
                            <Pressable onPress={() => {
                              setIsLoggedIn(false);
                              setUser(null);
                              setShowUserDropdown(false);
                            }}>
                              <Text className="text-sm text-red-500" onPress={handleLogout}>Logout</Text>
                            </Pressable>
                          </View>
                        )}
                      </>
                    ) : (
                      <Pressable onPress={() => setLoginModalVisible(true)}>
                        <Text className="text-blue-600 font-semibold">LOGIN / REGISTER</Text>
                      </Pressable>
                    )}
                  </View>

                  {/* Close Button */}
                  <Pressable onPress={() => setMenuVisible(false)}>
                    <Text className="text-xl font-bold text-gray-600">×</Text>
                  </Pressable>
                </View>

                <Pressable className="bg-[#93c5fd] px-3 py-3 items-center justify-center rounded-full flex-row items-center space-x-1"
                  onPress={() => navigation.navigate('Post-a-Property')} >
                  <Text className="text-blue-600 font-semibold text-sm">Post property</Text>
                  <Text className="text-green-600 font-bold text-xs">FREE</Text>
                </Pressable>
              </View>

              {/* Scrollable Middle Section */}
              <ScrollView className="flex-1 p-4">
                <Text className="text-xs mt-2 mb-2 text-gray-500">Explore our Services</Text>
                {navMenuItems.map((item, index) => (
                  <View key={index} className="border-t border-gray-200">
                    <Pressable onPress={() => toggleDropdown(item.title)} className="py-3 flex-row space-x-2 items-center">
                      <Text className="text-base font-medium">{item.title}</Text>
                      {expandedItems.includes(item.title) ? <ChevronUp size={16} color="gray" /> : <ChevronRight size={16} color="gray" />}
                    </Pressable>
                    {expandedItems.includes(item.title) && item.children && (
                      <View className="pl-4 pb-2">
                        {item.children.map((child, i) => (
                          <View className='flex-row items-center space-x-2'>
                            <ChevronRight size={16} color="gray" />
                            <Text key={i} className="text-sm text-blue-600 py-1">{child}</Text>
                          </View>
                        ))}
                      </View>
                    )}
                  </View>
                ))}

                <Pressable className="py-3 border-t border-b border-gray-200">
                  <Text className="text-base text-blue-600">Download App</Text>
                </Pressable>
              </ScrollView>

              {/* Fixed Bottom Section */}
              <View className="p-4 border-t border-gray-200">
                <Text className="text-gray-500 text-xs">Toll Free Number: <Text className="text-black">1800 41 99099</Text></Text>
                <Text className="text-gray-500 text-xs">For international numbers <Text className="text-blue-600 underline">click here</Text></Text>
              </View>
            </View>
          </View>

        </Modal>

        <Modal visible={buyerModalVisible} transparent animationType="fade">
          <TouchableWithoutFeedback onPress={() => setBuyerModalVisible(false)}>
            <View className="flex-1 bg-black bg-opacity-40 justify-center items-center">
              <TouchableWithoutFeedback>
                <View className="w-11/12 md:w-4/5 bg-white rounded-lg p-6 shadow-lg">
                  <View className="flex-row">
                    {/* Left Section */}
                    <View className="flex-1 pr-4 border-r border-gray-200">
                      <Text className="font-bold text-gray-800 mb-3">BUY A HOME</Text>
                      {[
                        'Land/Plot',
                        'Commercial',
                        'Popular Areas',
                        'Insights',
                        'Articles & News'
                      ].map((item, index) => (
                        <Text key={index} className="text-sm text-gray-700 py-1">{item}</Text>
                      ))}

                      <Text className="text-xs text-gray-500 mt-4">Contact us toll free on</Text>
                      <Text className="text-black font-bold text-sm">1800 41 99099</Text>
                      <Text className="text-xs text-gray-400">(9AM–11PM IST)</Text>
                    </View>

                    {/* Middle Section */}
                    <View className="flex-1 px-4">
                      <Text className="font-semibold text-gray-800 mb-2">PROPERTIES IN DUBAI</Text>
                      {['Flats', 'Independent House', 'Plots in Dubai', 'Studio Apartments/1 RK Flats'].map((item, index) => (
                        <Text key={index} className="text-sm text-blue-600 py-0.5">{item}</Text>
                      ))}

                      <Text className="font-semibold text-gray-800 mt-4 mb-2">POPULAR SEARCHES</Text>
                      {['Property in Dubai', 'New Projects in Dubai'].map((item, index) => (
                        <Text key={index} className="text-sm text-blue-600 py-0.5">{item}</Text>
                      ))}
                    </View>

                    {/* Right Section */}
                    <View className="w-48 bg-blue-50 p-3 rounded-lg">
                      <Text className="text-blue-800 font-semibold text-sm">INTRODUCING</Text>
                      <Text className="text-lg font-bold text-blue-900">Insights</Text>

                      {[
                        'Understand localities',
                        'Read Resident Reviews',
                        'Check Price Trends',
                        'Tools, Utilities & more'
                      ].map((point, index) => (
                        <View key={index} className="flex-row items-center py-1">
                          <Ionicons name="checkmark-circle-outline" size={16} color="#3B82F6" />
                          <Text className="ml-1 text-sm text-gray-800">{point}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>

        <Modal visible={tenantModalVisible} transparent animationType="fade">
          <TouchableWithoutFeedback onPress={() => setTenantModalVisible(false)}>
            <View className="flex-1 bg-black bg-opacity-40 justify-center items-center">
              <TouchableWithoutFeedback>
                <View className="w-11/12 md:w-4/5 bg-white rounded-lg p-6 shadow-lg">
                  <View className="flex-row">
                    {/* Left Section */}
                    <View className="flex-1 pr-4 border-r border-gray-200">
                      <Text className="font-bold text-gray-800 mb-3">RENT A HOME</Text>
                      {[
                        'PG/Co-living',
                        'Commercial',
                        'Popular Areas',
                        'Insights',
                        'Articles & News'
                      ].map((item, index) => (
                        <Text key={index} className="text-sm text-gray-700 py-1">{item}</Text>
                      ))}

                      <Text className="text-xs text-gray-500 mt-4">Contact us toll free on</Text>
                      <Text className="text-black font-bold text-sm">1800 41 99099</Text>
                      <Text className="text-xs text-gray-400">(9AM–11PM IST)</Text>
                      <Text className="text-xs text-gray-500 mt-2">Email us at services@99acres.com or call us at 1800 41 99099 (IND Toll-free)</Text>
                    </View>

                    {/* Middle Section */}
                    <View className="flex-1 px-4">
                      <Text className="font-semibold text-gray-800 mb-2">PROPERTIES IN DUBAI</Text>
                      {['Flats', 'Independent House'].map((item, index) => (
                        <Text key={index} className="text-sm text-blue-600 py-0.5">{item}</Text>
                      ))}

                      <Text className="font-semibold text-gray-800 mt-4 mb-2">POPULAR SEARCHES</Text>
                      {['Property for rent in Dubai'].map((item, index) => (
                        <Text key={index} className="text-sm text-blue-600 py-0.5">{item}</Text>
                      ))}
                    </View>

                    {/* Right Section */}
                    <View className="w-48 bg-blue-50 p-3 rounded-lg">
                      <Text className="text-blue-800 font-semibold text-sm">INTRODUCING</Text>
                      <Text className="text-lg font-bold text-blue-900">Insights</Text>

                      {[
                        'Understand localities',
                        'Read Resident Reviews',
                        'Check Price Trends',
                        'Tools, Utilities & more'
                      ].map((point, index) => (
                        <View key={index} className="flex-row items-center py-1">
                          <Ionicons name="checkmark-circle-outline" size={16} color="#3B82F6" />
                          <Text className="ml-1 text-sm text-gray-800">{point}</Text>
                        </View>
                      ))}
                    </View>
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>

        <Modal visible={ownerModalVisible} transparent animationType="fade">
          <TouchableWithoutFeedback onPress={() => setOwnerModalVisible(false)}>
            <View className="flex-1 bg-black bg-opacity-40 justify-center items-center">
              <TouchableWithoutFeedback>
                <View className="w-11/12 md:w-4/5 bg-white rounded-lg p-6 shadow-lg">
                  <View className="flex-row">
                    {/* Left Section */}
                    <View className="flex-1 pr-4 border-r border-gray-200">
                      <Text className="font-bold text-gray-800 mb-3">OWNER OFFERINGS</Text>
                      <Text className="text-blue-600 font-semibold mb-2">INSIGHTS NEW</Text>
                      <Text className="text-sm text-gray-700 py-1">ARTICLES & NEWS</Text>

                      <Text className="text-xs text-gray-500 mt-4">Contact us toll free on</Text>
                      <Text className="text-black font-bold text-sm">1800 41 99099 (8AM-11PM IST)</Text>
                      <Text className="text-xs text-gray-400">Email us at services@99acres.com or call us at 1800 41 99099 (IND Toll-Free)</Text>
                    </View>

                    {/* Middle Section */}
                    <View className="flex-1 px-4">
                      <Text className="font-semibold text-gray-800 mb-2">OWNER OFFERINGS</Text>
                      {[
                        'Post Property for Free',
                        'Owner Services',
                        'My99acres',
                        'View Responses'
                      ].map((item, index) => (
                        <Text key={index} className="text-sm text-blue-600 py-0.5">{item}</Text>
                      ))}
                    </View>

                    {/* Right Section */}
                    <View className="w-48 bg-blue-50 p-3 rounded-lg">
                      <Image
                        source={{ uri: 'https://th.bing.com/th/id/OIP.Gi-kATm3uy62Pxu8w3cvfwHaE8?r=0&rs=1&pid=ImgDetMain&cb=idpwebp2&o=7&rm=3' }} // Replace with actual image URL
                        className="w-full h-32 mb-2 rounded-lg"
                      />
                      <Text className="text-blue-800 font-semibold text-sm">PROJECTS</Text>
                    </View>
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>

        <Modal visible={dealerModalVisible} transparent animationType="fade">
          <TouchableWithoutFeedback onPress={() => setDealerModalVisible(false)}>
            <View className="flex-1 bg-black bg-opacity-40 justify-center items-center">
              <TouchableWithoutFeedback>
                <View className="w-11/12 md:w-4/5 bg-white rounded-lg p-6 shadow-lg">
                  <View className="flex-row">
                    {/* Left Section */}
                    <View className="flex-1 pr-4 border-r border-gray-200">
                      <Text className="font-bold text-gray-800 mb-3">DEALER OFFERINGS</Text>
                      {[
                        'Research and Advice'
                      ].map((item, index) => (
                        <Text key={index} className="text-sm text-gray-700 py-1">{item}</Text>
                      ))}

                      <Text className="text-xs text-gray-500 mt-4">Are you a builder? click here</Text>
                    </View>

                    {/* Middle Section */}
                    <View className="flex-1 px-4">
                      <Text className="font-semibold text-gray-800 mb-2">PROPERTY SERVICES</Text>
                      {[
                        'Post Property',
                        'Dealer Services',
                        'My99acres',
                        'View Responses'
                      ].map((item, index) => (
                        <Text key={index} className="text-sm text-gray-700 py-0.5">{item}</Text>
                      ))}

                      <Text className="text-xs text-gray-500 mt-4">Email us at services@99acres.com or call us at 1800 41 99099 (IND Toll-free)</Text>
                    </View>

                    {/* Right Section */}
                    <View className="w-48">
                      {/* Placeholder for the image */}
                      <Image
                        source={{ uri: 'https://th.bing.com/th/id/OIP.Gi-kATm3uy62Pxu8w3cvfwHaE8?r=0&rs=1&pid=ImgDetMain&cb=idpwebp2&o=7&rm=3' }} // Replace with actual image URL or local asset
                        className="w-full h-40 rounded-lg"
                        resizeMode="cover"
                      />
                    </View>
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>

        {/* Login Modal */}
        <Modal visible={loginModalVisible} transparent animationType="fade">
          <TouchableWithoutFeedback onPress={() => setLoginModalVisible(false)}>
            <View className="flex-1 bg-black bg-opacity-40 justify-center items-center">
              <TouchableWithoutFeedback>
                <View className="w-[85%] md:w-[40%] bg-white rounded-lg p-6 shadow-lg">
                  <View className="flex-col items-center">
                    {/* Header */}
                    <View className="flex-row justify-between w-full mb-4">
                      <Text className="font-bold text-lg text-gray-800">Login / Register</Text>
                      <TouchableOpacity onPress={() => setLoginModalVisible(false)}>
                        <Text className="text-blue-600 text-xl font-bold">×</Text>
                      </TouchableOpacity>
                    </View>

                    {/* Google Login */}
                    <TouchableOpacity
                      className="w-full bg-red-500 rounded-md p-3 mb-4 flex-row justify-center items-center space-x-2"
                      onPress={() => {
                        console.log("Google login clicked");
                      }}
                    >
                      <Text className="text-white font-semibold">Continue with Google</Text>
                      <Image source={require('../assets/google-icon.png')} style={{ width: 20, height: 20 }} />
                    </TouchableOpacity>

                    <Text className="text-gray-500 mb-2">Or</Text>
                    <Text className="text-gray-600 mb-4">Please enter your Email and Password</Text>


                    {/* Email Field */}
                    <TextInput
                      className="border border-gray-300 rounded-md p-3 mb-2 w-full"
                      placeholder="Enter your Email"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      value={email}
                      onChangeText={(text) => setEmail(text)}
                    />
                    {emailError ? (
                      <Text className="text-red-500 text-sm mb-2">{emailError}</Text>
                    ) : null}

                    {/* Password Field */}
                    <TextInput
                      className="border border-gray-300 rounded-md p-3 mb-2 w-full"
                      placeholder="Enter your Password"
                      secureTextEntry
                      value={password}
                      onChangeText={(text) => setPassword(text)}
                    />


                    {/* Login Button */}
                    <TouchableOpacity
                      className="w-full bg-blue-500 rounded-md p-3"
                      onPress={() => {
                        if (!email.trim()) {
                          setEmailError("Email is required");
                        } else if (!/\S+@\S+\.\S+/.test(email)) {
                          setEmailError("Enter a valid email address");
                        } else {
                          setEmailError("");
                          console.log("Login with:", email, password);
                          setLoginModalVisible(false);
                          handleLogin()
                        }
                      }}
                    >
                      <Text className="text-white text-center font-semibold">Login</Text>
                    </TouchableOpacity>

                    {/* Forgot Password */}
                    {/* Forgot Password */}
                    <View className="w-full items-end mb-3">
                      <TouchableOpacity
                        onPress={() => {
                          setLoginModalVisible(false);
                          setForgotPasswordModalVisible(true);
                        }}
                      >
                        <Text className="text-blue-500 text-sm underline">Forgot Password?</Text>
                      </TouchableOpacity>
                    </View>


                    {/* Register Button */}
                    <TouchableOpacity
                      className="w-full border border-blue-500 rounded-md p-3 mb-2"
                      onPress={() => {
                        setLoginModalVisible(false);
                        setCreateAccountModalVisible(true); // Must define this state outside
                        // Optional: keep or remove as needed
                      }}
                    >
                      <Text className="text-blue-600 text-center font-semibold">Create a New Account</Text>
                    </TouchableOpacity>



                    {/* Footer Note */}
                    <Text className="text-xs text-gray-500 text-center mt-2">
                      By continuing, you agree to our Terms and Conditions
                    </Text>
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>

        {/* Create Account Modal */}
        <Modal visible={createAccountModalVisible} transparent animationType="fade">
          <TouchableWithoutFeedback onPress={() => setCreateAccountModalVisible(false)}>
            <View className="flex-1 bg-black bg-opacity-40 justify-center items-center">
              <TouchableWithoutFeedback>
                <View className="w-[85%] md:w-[40%] bg-white rounded-lg p-6 shadow-lg">
                  <View className="flex-col items-center">

                    {/* Header */}
                    <View className="flex-row justify-between w-full mb-4">
                      <Text className="font-bold text-lg text-gray-800">Create Account</Text>
                      <TouchableOpacity onPress={() => setCreateAccountModalVisible(false)}>
                        <Text className="text-blue-600 text-xl font-bold">×</Text>
                      </TouchableOpacity>
                    </View>

                    {/* Full Name */}
                    <TextInput
                      className="border border-gray-300 rounded-md p-3 mb-3 w-full"
                      placeholder="Full Name"
                      value={fullName}
                      onChangeText={setFullName}
                    />

                    {/* Locked Email */}

                    <TextInput className="border border-gray-300 rounded-md p-3 mb-3 w-full"
                      placeholder='Enter Email'
                      value={email}
                      onChangeText={setEmail}></TextInput>



                    {/* Phone Number */}
                    <TextInput
                      className="border border-gray-300 rounded-md p-3 mb-3 w-full"
                      placeholder="Phone Number"
                      keyboardType="phone-pad"
                      value={phone}
                      onChangeText={setPhone}
                    />

                    <TextInput
                      className="border border-gray-300 rounded-md p-3 mb-3 w-full"
                      placeholder="create a Password"
                      keyboardType='default'
                      value={password}
                      onChangeText={setPassword}
                    />

                    <TextInput
                      className="border border-gray-300 rounded-md p-3 mb-3 w-full"
                      placeholder="Confirm Password"
                      keyboardType="default"
                      value={confirmPassword}
                      onChangeText={setConfirmPassword}
                    />
                    {passwordResetError ? (
                      <Text className="text-red-500 text-sm mb-2">{passwordResetError}</Text>
                    ) : null}

                    {/* Agent Option */}
                    <Text className="text-sm font-semibold text-gray-700 mb-2 w-full">
                      Are you a Real Estate Agent?
                    </Text>
                    <View className="flex-row space-x-4 mb-4 w-full">
                      <TouchableOpacity
                        onPress={() => setIsAgent(true)}
                        className={`flex-1 items-center py-2 border rounded-md ${isAgent === true ? 'border-blue-600' : 'border-gray-300'
                          }`}
                      >
                        <Text className="text-sm font-semibold">Yes</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => setIsAgent(false)}
                        className={`flex-1 items-center py-2 border rounded-md ${isAgent === false ? 'border-blue-600' : 'border-gray-300'
                          }`}
                      >
                        <Text className="text-sm font-semibold">No</Text>
                      </TouchableOpacity>
                    </View>

                    {/* Checkbox */}
                    <View className="flex-row items-start w-full mb-2">
                      <TouchableOpacity onPress={() => setAgreed(!agreed)} className="mt-1 mr-2">
                        <View className="w-4 h-4 border border-gray-400 rounded-[3px] bg-white items-center justify-center">
                          {agreed && <View className="w-2 h-2 bg-blue-600" />}
                        </View>
                      </TouchableOpacity>
                      <Text className="text-sm text-gray-700 flex-1">
                        I agree to the{' '}
                        <Text className="text-blue-600 underline">Terms & Conditions</Text> and{' '}
                        <Text className="text-blue-600 underline">Privacy Policy</Text>
                      </Text>
                    </View>

                    {/* Error */}
                    {error !== '' && (
                      <Text className="text-red-500 text-xs mb-2 w-full text-left">
                        ❗ {error}
                      </Text>
                    )}

                    {/* Create Button */}
                    <TouchableOpacity
                      className="w-full bg-blue-500 rounded-md p-3 mt-2"
                      onPress={() => {
                        if (password !== confirmPassword) {
                          setPasswordResetError("Passwords do not match");
                        }
                        else {
                          setPasswordResetError('');
                          handleCreate();
                        }
                      }}
                    >
                      <Text className="text-white text-center font-semibold text-base">Create Account</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>

        <Modal visible={forgotPasswordModalVisible} transparent animationType="fade">
          <TouchableWithoutFeedback onPress={() => setForgotPasswordModalVisible(false)}>
            <View className="flex-1 bg-black bg-opacity-40 justify-center items-center">
              <TouchableWithoutFeedback>
                <View className="w-[85%] md:w-[40%] bg-white rounded-lg p-6 shadow-lg">
                  <View className="flex-col items-center">
                    {/* Header */}
                    <View className="flex-row justify-between w-full mb-4">
                      <Text className="font-bold text-lg text-gray-800">Reset Password</Text>
                      <TouchableOpacity onPress={() => setForgotPasswordModalVisible(false)}>
                        <Text className="text-blue-600 text-xl font-bold">×</Text>
                      </TouchableOpacity>
                    </View>

                    {/* Email Field */}
                    <TextInput
                      className="border border-gray-300 rounded-md p-3 mb-2 w-full"
                      placeholder="Enter your registered Email"
                      keyboardType="email-address"
                      autoCapitalize="none"
                      value={email}
                      onChangeText={(text) => setEmail(text)}
                    />

                    {/* New Password */}
                    <TextInput
                      className="border border-gray-300 rounded-md p-3 mb-2 w-full"
                      placeholder="Enter New Password"
                      secureTextEntry
                      value={newPassword}
                      onChangeText={(text) => setNewPassword(text)}
                    />

                    {/* Confirm Password */}
                    <TextInput
                      className="border border-gray-300 rounded-md p-3 mb-2 w-full"
                      placeholder="Confirm New Password"
                      secureTextEntry
                      value={confirmPassword}
                      onChangeText={(text) => setConfirmPassword(text)}
                    />

                    {passwordResetError ? (
                      <Text className="text-red-500 text-sm mb-2">{passwordResetError}</Text>
                    ) : null}

                    {/* Submit Reset */}
                    <TouchableOpacity
                      className="w-full bg-blue-500 rounded-md p-3 mb-2"
                      onPress={() => {
                        if (!email || !newPassword || !confirmPassword) {
                          setPasswordResetError("All fields are required");
                        } else if (newPassword !== confirmPassword) {
                          setPasswordResetError("Passwords do not match");
                        } else {
                          setPasswordResetError('');
                          console.log("Resetting password for:", email);
                          // Call backend API here
                          Alert.alert("Password reset successfully!");
                          setForgotPasswordModalVisible(false);
                          setLoginModalVisible(true);
                          handleForgetPassword()
                        }
                      }}
                    >
                      <Text className="text-white text-center font-semibold">Continue</Text>
                    </TouchableOpacity>

                    {/* Back to Login */}
                    <TouchableOpacity
                      onPress={() => {
                        setForgotPasswordModalVisible(false);
                        setLoginModalVisible(true);
                      }}
                    >
                      <Text className="text-blue-500 text-sm underline">← Back to Login</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>

      </View>
    </SafeAreaView>
  );
};

export default TopTabs;
const styles = StyleSheet.create({
  safeArea: {
    marginBottom: 0
    // marginBottom: Platform.OS ==='android'? StatusBar.currentHeight:0,
    // paddingTop: Platform.OS ==='android'? StatusBar.currentHeight:0,
  }
})