import React from 'react';
import 'react-native-reanimated';
//  import './global.css';
import tailwindConfig from '../tailwind.config';
import { View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../Screens/HomeScreen';
import ModifyUserProfile from './ModifyUserProfile';
import ShortlistedProperty from '../Navigation/ShortlistedProperty';
import StepperForm from './StepperForm';
import PostProperty from '../Navigation/PostProperty';
import ListingPropertyPg from '../Navigation/ListingPropertyPg';
import ParticularPropertyDetail from '../Navigation/ParticularPropertyDetail';
import MyListingPg from '../Navigation/MyListingPg';
import OwnerDealerPlans from '../Navigation/OwnerDealerPlans';
import AdminLogin from '../Navigation/AdminLogin';
import AdminPanel from './AdminPanel';
// import Dashboard from '../Navigation/Dashboard'

export type RootStackParamList = {
  'Home': undefined;
  'modify-profile': {id: string};
  'shortlisted-properties': undefined;
  'Post-a-Property': undefined;
  'Stepper-Form': undefined;
  'Listing-Pg': undefined;
  'MyListing': undefined;
  'admin-login': undefined;
  'ParticularPropertyDetail': { id: string };
  'admin': undefined;
  // 'dashboard': undefined;
  'Users': undefined;
  'plans': undefined;
};
// export interface Property {
//   id: string;
//   propertyId: string;
//   title: string;
//   purpose: 'sell' | 'rent/lease';
//   propertyType: 'residential' | 'commercial' | 'agriculture' | 'industrial';
//   category: string;
//   ownerName?: string;
//   contactNumber?: string;
//   alternateNumber?: string;
//   email?: string;
//   passportPhoto?: string;
//   city: string;
//   locality: string;
//   subLocality: string;
//   apartmentSociety: string;
//   plotNumber: string;
//   pinCode: string;
//   plotArea: string;
//   builtArea: string;
//   length: string;
//   breadth: string;
//   facing: string;
//   floors: string;
//   clearTitle: boolean;
//   registryAvailable: boolean;
//   taxReceiptsAvailable: boolean;
//   anyDispute: boolean;
//   openSides: string;
//   boundaryWall: boolean;
//   construction: boolean;
//   possession: string;
//   ownership: string;
//   age: string;
//   photos: { name: string; uri: string; size?: number }[];
//   videos: { name: string; uri: string; size?: number }[];
//   documents: { name: string; uri: string; size?: number }[];
//   amenities: string[];
//   facilities: string[];
//   expectedPrice: string;
//   pricePerSqFt: string;
//   priceInWords: string;
//   allInclusivePrice: boolean;
//   taxGovtCharges: boolean;
//   priceNegotiable: boolean;
//   loanApproved: boolean;
//   agreeTD: boolean;
//   agreeCommu: boolean;
//   description: string;
//   // bedrooms?: number;
//   // bathrooms?: number;
//   // status: 'active' | 'sold' | 'inactive';
//   createdAt: string;
//   updatedAt: string;
// }
const linking = {
  prefixes: ['http://localhost:8081'], 
  config: {
    screens: {
      'Home': '',
      'modify-profile': 'modify-profile',
      'shortlisted-properties': 'shortlisted-properties',
      'Post-a-Property': 'post',
      'Stepper-form': 'stepper',
      'Listing-Pg': 'listing',
      'Mylisting': 'mylisting',
      'ParticularPropertyDetail': 'property', 
      'admin-login': 'admin-login',
      'admin': 'admin-dashboard',
      'plans': 'owner-dealer-plans',
      // 'dashboard': 'dashboard',
    },
  },
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const NavigationTypes = () => {
  return (
    <NavigationContainer linking={linking}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="modify-profile" component={ModifyUserProfile} />
        <Stack.Screen name="shortlisted-properties" component={ShortlistedProperty} />
        <Stack.Screen name="Post-a-Property" component={PostProperty} />
        <Stack.Screen name="Stepper-Form" component={StepperForm} />
        <Stack.Screen name='Listing-Pg' component={ListingPropertyPg}/>
        <Stack.Screen name='MyListing' component={MyListingPg}/>
        <Stack.Screen name='plans' component={OwnerDealerPlans} />
        <Stack.Screen name="ParticularPropertyDetail" component={ParticularPropertyDetail} />
        <Stack.Screen name="admin-login" component={AdminLogin} />
        <Stack.Screen name="admin" component={AdminPanel} />
        {/* <Stack.Screen name="dashboard" component={Dashboard} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default NavigationTypes;
