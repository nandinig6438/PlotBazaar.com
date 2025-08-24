// StepperForm.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView, Alert,
  Platform,
  StatusBar,
} from 'react-native';
import axios from 'axios';
// import {uploadToCloudinary} from '../../Backend/index';
import { CheckCircle, Circle } from 'lucide-react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from './navigationTypes';
import BasicDetailsStep1 from './StepperForms/BasicDetailsStep1';
import LocationDetailsStep2 from './StepperForms/LocationDetailsStep2';
import MediaAmenitiesStep3 from './StepperForms/MediaAmenitiesStep3';
import PropertyProfileStep4 from './StepperForms/PropertyProfileStep4';
import PricingDetailsStep5 from './StepperForms/PricingDetailsStep5';

interface FormData {
  basicDetails: {
    purpose: 'sell' | 'rent/lease';
    propertyType: 'residential' | 'commercial' | 'agriculture' | 'industrial';
    category: string;
    ownerName?: string;
    contactNumber?: string;
    alternateNumber?: string;
    email?: string;
    passportPhoto?: string;
  };

  locationDetails: {
    city: string;
    locality: string;
    subLocality: string;
    apartmentSociety: string;
    plotNumber: string;
    pinCode: string;
  };

  propertyProfile: {
    plotArea: string;
    builtArea: string;
    length: string;
    breadth: string;
    facing: string;
    floors: string;
      furnishing: string,
      floorNumber: number,
      availableFor: string,
      bathrooms: number,
      numberOfBedrooms: number,
    clearTitle: boolean;
    registryAvailable: boolean;
    taxReceiptsAvailable: boolean;
    anyDispute: boolean;
    openSides: string;
    boundaryWall: boolean;
    construction: boolean;
    possession: string;
    ownership: string;
    age: string;
  };
  mediaAmenities: {
    photos: {
      name: string; uri: string; size?: number; type: string;
      file?: Blob | File;
    }[];
    videos: {
      name: string; uri: string; size?: number; type: string;
      file?: Blob | File;
    }[];
    documents: {
      name: string; uri: string; size?: number; type: string;
      file?: Blob | File;
    }[];
    amenities: string[];
    facilities: string[];
  };
  pricingDetails: {
    expectedPrice: string;
    pricePerSqFt: string;
    priceInWords: string;
    allInclusivePrice: boolean;
    taxGovtCharges: boolean;
    priceNegotiable: boolean;
    loanApproved: boolean;
    agreeTD: boolean;
    agreeCommu: boolean;
    description: string;
  };
}

const steps = [
  { id: 1, title: 'Basic Details', description: 'Property type, purpose and Owner details' },
  { id: 2, title: 'Location Details', description: 'Property location' },
  { id: 3, title: 'Media & Amenities', description: 'Photos and features' },
  { id: 4, title: 'Property Profile', description: 'Area and specifications' },
  { id: 5, title: 'Pricing & Details', description: 'Price and final details' },
];

// Helper for React Native file object
function asNativeFile(obj: any): any {
  return obj;
}

const StepperForm = () => {
  type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;
  const navigation = useNavigation<NavigationProp>();
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [formData, setFormData] = useState<FormData>({
    basicDetails: {
      purpose: 'sell',
      propertyType: 'residential',
      category: '',
      ownerName: '',
      contactNumber: '',
      alternateNumber: '',
      email: '',
      passportPhoto: ''
    },
    locationDetails: {
      city: '',
      locality: '',
      subLocality: '',
      apartmentSociety: '',
      plotNumber: '',
      pinCode: '',
    },
    propertyProfile: {
      plotArea: '',
      builtArea: '',
      length: '',
      breadth: '',
      facing: '',
      floors: '',
      openSides: '',
      furnishing: '',
      availableFor: '',
      floorNumber: 0, 
    bathrooms: 0, 
    numberOfBedrooms: 0, 
      clearTitle: false,
      registryAvailable: true,
      taxReceiptsAvailable: true,
      anyDispute: false,
      boundaryWall: false,
      construction: false,
      possession: '',
      ownership: '',
      age: '',
    },
    mediaAmenities: {
      photos: [],
      videos: [],
      documents: [],
      amenities: [],
      facilities: [],
    },
    pricingDetails: {
      expectedPrice: '',
      pricePerSqFt: '',
      priceInWords: '',
      loanApproved: true,
      allInclusivePrice: false,
      taxGovtCharges: false,
      priceNegotiable: false,
      agreeTD: false,
      agreeCommu: false,
      description: '',
    },

  });
  console.log("formdata", formData);
  const updateFormData = (step: keyof FormData, data: any) => {
    setFormData(prev => ({ ...prev, [step]: { ...prev[step], ...data } }));
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps(prev => [...prev, currentStep]);
      }
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleStepClick = (stepId: number) => {
    if (stepId <= currentStep || completedSteps.includes(stepId)) {
      setCurrentStep(stepId);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <BasicDetailsStep1 data={formData.basicDetails} onUpdate={(data) => updateFormData('basicDetails', data)} onImagePicked={(uri) => updateFormData('basicDetails', { passportPhoto: uri })} />;
      case 2:
        return <LocationDetailsStep2 data={formData.locationDetails} onUpdate={(data) => updateFormData('locationDetails', data)} />;
      case 3:
        return <MediaAmenitiesStep3 data={formData.mediaAmenities} onUpdate={(data) => updateFormData('mediaAmenities', data)} />;
      case 4:
        return <PropertyProfileStep4 data={formData.propertyProfile} onUpdate={(data) => updateFormData('propertyProfile', data)} />;
      case 5:
        return <PricingDetailsStep5 data={formData.pricingDetails} onUpdate={(data) => updateFormData('pricingDetails', data)} />;
      default:
        return null;
    }
  };
  const handleSubmit = async () => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      if (!token) {
        Alert.alert('Authentication Error', 'You must be logged in to submit a property.');
        return;
      }

      // Create FormData object
      const formDataToSend = new FormData();

      // Append all JSON data
      formDataToSend.append('basicDetails', JSON.stringify(formData.basicDetails));
      formDataToSend.append('locationDetails', JSON.stringify(formData.locationDetails));
      formDataToSend.append('propertyProfile', JSON.stringify(formData.propertyProfile));
      formDataToSend.append('pricingDetails', JSON.stringify(formData.pricingDetails));
      formDataToSend.append('mediaAmenities', JSON.stringify({
        amenities: formData.mediaAmenities.amenities,
        facilities: formData.mediaAmenities.facilities
      }));

      // Append photos
      if (Platform.OS === 'web') {
        formData.mediaAmenities.photos.forEach((photo) => {
          if (photo.file) {
            formDataToSend.append('photos', photo.file, photo.name);
          }
        });
        formData.mediaAmenities.videos.forEach((video) => {
          if (video.file) {
            formDataToSend.append('videos', video.file, video.name);
          }
        });
        formData.mediaAmenities.documents.forEach((doc) => {
          if (doc.file) {
            formDataToSend.append('documents', doc.file, doc.name);
          }
        });
      }
      else {
        formData.mediaAmenities.photos.forEach((photo, index) => {
          // @ts-ignore
          formDataToSend.append('photos', {
            uri: photo.uri,
            type: photo.type || 'image/jpeg',
            name: photo.name || `photo_${index}.jpg`
          });
        });
        formData.mediaAmenities.videos.forEach((video, index) => {
          // @ts-ignore
          formDataToSend.append('videos', {
            uri: video.uri,
            type: video.type || 'video/mp4',
            name: video.name || `video_${index}.mp4`
          });
        });
        formData.mediaAmenities.documents.forEach((doc, index) => {
          // @ts-ignore
          formDataToSend.append('documents', {
            uri: doc.uri,
            type: doc.type || 'application/pdf',
            name: doc.name || `document_${index}.pdf`
          });
        });
      }

      // Send the request
      const response = await axios.post('http://192.168.1.42:3000/api/create-property', formDataToSend, {
        headers: {
          'Authorization': `Bearer ${token}`
        },
        timeout: 60000 // 60 seconds timeout for debugging 
      });

      if (response.data.success) {
        alert('Property created successfully!');
        navigation.navigate('Home');
      } else {
        Alert.alert('Failed to create property');
      }
    } catch (error) {
      console.error('Submission error:', error);
      Alert.alert('An error occurred. Please try again.');
    }
  };

  return (
    <>
      {/* <SafeAreaView className="flex-1 bg-gray-100 my-6"> */}
      <ScrollView className="px-4 pt-4">
        <Text className="text-2xl font-bold text-center mb-2">Post Your Property</Text>
        <Text className="text-center text-gray-600 mb-4">Fill out the details to list your property</Text>

        {/* Stepper */}
        <View className="flex-row justify-center flex-wrap mb-6">
          {steps.map(step => (
            <TouchableOpacity
              key={step.id}
              disabled={step.id > currentStep && !completedSteps.includes(step.id)}
              onPress={() => handleStepClick(step.id)}
              className="items-center"
            >
              {completedSteps.includes(step.id) ? (
                <CheckCircle size={24} color="green" />
              ) : (
                <Circle size={24} color={currentStep === step.id ? 'blue' : 'gray'} />
              )}
              <Text className="text-xs text-center mt-1">{step.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Step Content */}
        <View className="bg-white p-4 rounded-lg shadow">
          <Text className="text-lg font-semibold mb-1">Step {currentStep}: {steps[currentStep - 1].title}</Text>
          <Text className="text-sm text-gray-500 mb-4">{steps[currentStep - 1].description}</Text>
          {renderStepContent()}

          {/* Navigation Buttons */}
          <View className="flex-row justify-between mt-6">
            <TouchableOpacity
              className="border border-gray-400 px-4 py-2 rounded"
              onPress={handlePrevious}
              disabled={currentStep === 1}
            >
              <Text className="text-gray-700">Previous</Text>
            </TouchableOpacity>

            {currentStep < steps.length ? (
              <TouchableOpacity
                className="bg-blue-600 px-4 py-2 rounded"
                onPress={handleNext}
              >
                <Text className="text-white">Continue</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                className="bg-green-600 px-4 py-2 rounded"
                onPress={handleSubmit}
              >
                <Text className="text-white">Post & Continue</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </ScrollView>
      {/* </SafeAreaView> */}
    </>
  );
};

export default StepperForm;