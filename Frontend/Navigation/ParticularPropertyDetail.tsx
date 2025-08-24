import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Linking, useWindowDimensions } from 'react-native';
import { Image } from 'react-native';
import { Property } from './ListingPropertyPg';
import ContactModal from '../components/OwnerContactModal';
import { router } from 'expo-router';
import { CheckCircle, Heart, Share2, Play, Info, User, Phone, Mail } from 'lucide-react-native';
import { RouteProp, useRoute, useFocusEffect } from '@react-navigation/native';
import { RootStackParamList } from '../components/navigationTypes';
import EnquiryForm from '../components/EnquiryFormUser';
import Footer from './Footer';
import axios from 'axios';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useShortlist from '../components/useShortlist';
import { SafeAreaView } from 'react-native-safe-area-context';

type PropertyRouteProp = RouteProp<RootStackParamList, 'ParticularPropertyDetail'>;

const ParticularPropertyDetail = () => {
    const [activeTab, setActiveTab] = useState<'overview' | 'owner' | 'locality' | 'recommendations'>('overview');
    const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
    const [showModal, setShowModal] = useState(false);
    const { width } = useWindowDimensions();
    const isSmallScreen = width < 640; // Tailwind's 'sm' breakpoint
    const isMediumScreen = width >= 640 && width < 1024; // 'md'
    const isLargeScreen = width >= 1024; // 'lg'
    const route = useRoute<PropertyRouteProp>();
    const { id } = route.params;
    const propertyId = selectedProperty?.propertyId;

    // Use the shortlist hook
    const {
        shortlistedIds,
        isLoading: shortlistLoading,
        error: shortlistError,
        addToShortlist,
        removeFromShortlist,
        refreshShortlist
    } = useShortlist();

    useFocusEffect(
        React.useCallback(() => {
            console.log('ParticularPropertyDetail focused, refreshing shortlist...');
            refreshShortlist();
        }, [refreshShortlist])
    );

    const formatDate = (isoString: string) => {
        const date = new Date(isoString);
        return `${date.getDate()}-${date.getMonth() + 1}-${date.getFullYear()}`;
    };
    console.log('Route params:', route.params);

    useEffect(() => {
        const fetchPropertyById = async () => {
            try {
                const res = await axios.get(`http://192.168.1.42:3000/api/get-property/${id}`);
                console.log('Fetched Property by id:', res.data);
                const propertyId = res.data;
                console.log("res.data.property", res.data.property)
                setSelectedProperty(res.data.property);
            } catch (err) {
                console.error('Failed to fetch property:', err);
            }
        };
        fetchPropertyById();
    }, [id]);

    const handleShortlistToggle = async () => {
        if (!selectedProperty?.propertyId) return;

        const propertyIdStr = String(selectedProperty.propertyId);
        if (shortlistedIds.includes(propertyIdStr)) {
            await removeFromShortlist(propertyIdStr);
        } else {
            await addToShortlist(propertyIdStr);
        }
    };

    const isPropertyShortlisted = () => {
        return selectedProperty?.propertyId ? shortlistedIds.includes(String(selectedProperty.propertyId)) : false;
    };

    const formatPrice = (price: string) => {
        return new Intl.NumberFormat('en-IN').format(parseInt(price));
    };

    return (
        // <ScrollView className="bg-gray-50">
        // <SafeAreaView>
        //     {/* Header */}
        //     <View className="bg-white p-4 border-b">
        //         <Text className="text-sm text-gray-600">
        //             Home › Property for {selectedProperty?.purpose || null} in {selectedProperty?.city} › Builder Floor for {selectedProperty?.purpose} in {selectedProperty?.subLocality}
        //         </Text>
        //     </View>

        //     {/* Status */}
        //     <View className="bg-blue-50 p-3 border-b flex-row justify-between">
        //         <Text className="text-sm text-gray-600">
        //             Updated {formatDate(selectedProperty?.updatedAt ?? "")} by owner | Ready to move
        //         </Text>
        //         <View className="flex-row space-x-3">
        //             <TouchableOpacity 
        //                 onPress={handleShortlistToggle}
        //                 disabled={shortlistLoading}
        //             >
        //                 <Heart 
        //                     size={25} 
        //                     color={isPropertyShortlisted() ? "red" : "pink"} 
        //                 />
        //             </TouchableOpacity>
        //             <TouchableOpacity>
        //                 <Share2 size={20} color="gray" />
        //             </TouchableOpacity>
        //         </View>
        //     </View>

        //     {/* Overview Section */}
        //     <View className="p-4">
        //         <View className="bg-white rounded-lg p-4 mb-4">
        //             <View className="flex-row justify-between mb-4">
        //                 <View>
        //                     <View className="flex-row items-center mb-2">
        //                         <CheckCircle size={14} color="green" />
        //                         <Text className="text-green-800 text-sm ml-1">Verified</Text>
        //                     </View>
        //                     <Text className="text-2xl font-bold text-gray-900">₹{formatPrice(selectedProperty?.expectedPrice ?? "")}</Text>
        //                     <Text className="text-gray-600">Per Month</Text>
        //                 </View>
        //                 <TouchableOpacity
        //                     className="flex-row items-center mr-2"
        //                     onPress={handleShortlistToggle}
        //                     disabled={shortlistLoading}
        //                 >
        //                     <Heart 
        //                         size={25} 
        //                         color={isPropertyShortlisted() ? "red" : "pink"} 
        //                     />
        //                     <Text style={{ 
        //                         color: isPropertyShortlisted() ? "red" : "pink", 
        //                         marginLeft: 4, 
        //                         fontWeight: 'bold' 
        //                     }}>
        //                         {isPropertyShortlisted() ? "Shortlisted" : "Shortlist"}
        //                     </Text>
        //                 </TouchableOpacity>
        //                 <TouchableOpacity 
        //                     className="bg-blue-600 px-4 py-2 rounded" 
        //                     onPress={() => {
        //                         setSelectedProperty(selectedProperty);
        //                         setShowModal(true);
        //                     }}
        //                 >
        //                     <Text className="text-white font-semibold">Contact Owner FREE</Text>
        //                 </TouchableOpacity>
        //             </View>

        //             <Text className="text-lg font-semibold mb-1">
        //                 {selectedProperty?.category} {selectedProperty?.propertyType} - {selectedProperty?.plotArea} sqft
        //             </Text>
        //             <Text className="text-gray-600">
        //                 {selectedProperty?.subLocality}, {selectedProperty?.city}, {selectedProperty?.pinCode}
        //             </Text>
        //         </View>

        //         <View className="flex-row items-start mb-5">
        //             {/* Image on the left - takes 1/3 of width */}
        //             <View className="w-1/3 mr-4 h-64">
        //                 <View className="bg-white rounded-lg overflow-hidden mb-4 relative w-full h-full">
        //                     {selectedProperty?.photos?.[0]?.uri ? (
        //                         <Image
        //                             source={{ uri: selectedProperty?.photos[0].uri }}
        //                             className="rounded-corner mb-2"
        //                             style={{ width: 200, height: 200 }}
        //                             resizeMode="cover"
        //                         />
        //                     ) : (
        //                         <View
        //                             className="bg-gray-300 justify-center items-center rounded-corner mb-2"
        //                             style={{ width: 200, height: 200 }} // Match your image size here
        //                         >
        //                             <Text className="text-gray-600">No Image Available</Text>
        //                         </View>

        //                     )}
        //                     <TouchableOpacity className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow">
        //                         <Play size={16} color="black" />
        //                     </TouchableOpacity>
        //                 </View>
        //             </View>


        //             {/* Details on the right - takes 2/3 of width */}
        //             <View className="flex-1">
        //                 {/* Configuration */}
        //                 <View className="mb-4 pb-4 border-b border-gray-200">
        //                     <Text className="text-base font-semibold mb-1">Configuration</Text>
        //                     <Text className="text-gray-700">
        //                         {selectedProperty?.openSides} Open Sides, {selectedProperty?.floors} Floors, {selectedProperty?.facing} Facing
        //                     </Text>
        //                 </View>

        //                 {/* Rent */}
        //                 <View className="mb-4 pb-4 border-b border-gray-200">
        //                     <Text className="text-base font-semibold mb-1">Rent</Text>
        //                     <Text className="text-gray-700">
        //                         ₹{selectedProperty?.expectedPrice} <Text className="text-blue-500 underline">View Rent Details</Text>
        //                     </Text>
        //                 </View>

        //                 {/* Area */}
        //                 <View className="mb-4 pb-4 border-b border-gray-200">
        //                     <Text className="text-base font-semibold mb-1">Area</Text>
        //                     <Text className="text-gray-700">Plot area {selectedProperty?.plotArea} sq.ft.</Text>
        //                     <Text className="text-gray-700">({selectedProperty?.builtArea} sq.m.)</Text>
        //                 </View>

        //                 {/* Furnishing */}
        //                 <View className="mb-4 pb-4 border-b border-gray-200">
        //                     <Text className="text-base font-semibold mb-1">Boundary</Text>
        //                     <Text className="text-gray-700">
        //                         {selectedProperty?.boundaryWall} <Text className="text-blue-500 underline">Boundary Walls</Text>
        //                     </Text>
        //                 </View>

        //                 {/* Available From */}
        //                 <View className="mb-4 pb-4 border-b border-gray-200">
        //                     <Text className="text-base font-semibold mb-1">Available From</Text>
        //                     <Text className="text-gray-700">{formatDate(selectedProperty?.possession ?? "")}</Text>
        //                 </View>

        //                 {/* Address */}
        //                 <View className="mb-4 pb-4 border-b border-gray-200">
        //                     <Text className="text-base font-semibold mb-1">Address</Text>
        //                     <Text className="text-gray-700">{selectedProperty?.subLocality}</Text>
        //                 </View>

        //                 {/* Available For */}
        //                 <View className="mb-4 pb-4 border-b border-gray-200">
        //                     <Text className="text-base font-semibold mb-1">Available From</Text>
        //                     <Text className="text-gray-700">{selectedProperty?.possession}</Text>
        //                 </View>

        //                 {/* Posted By and On */}
        //                 <View className="mb-4">
        //                     <Text className="text-base font-semibold mb-1">Posted By and On</Text>
        //                     <Text className="text-gray-700">
        //                         Posted by {selectedProperty?.ownerName} on {formatDate(selectedProperty?.createdAt ?? "")}
        //                     </Text>
        //                 </View>
        //             </View>
        //         </View>

        //         {/* Property Details Section */}
        //         <View className="bg-white rounded-lg p-4 mb-4">
        //             <Text className="text-xl font-bold text-gray-900 mb-4">Property Details</Text>
        //             <View className="flex-row flex-wrap">
        //                 <View className="mb-4">
        //                     <Text className="text-base font-semibold mb-1">Bedrooms</Text>
        //                     <Text className="text-gray-700">
        //                         {selectedProperty?.numberOfBedrooms || 'Na'}
        //                     </Text>
        //                 </View>
        //                 <View className="mb-4">
        //                     <Text className="text-base font-semibold mb-1">Bathrooms</Text>
        //                     <Text className="text-gray-700">
        //                         {selectedProperty?.bathrooms || 'Na'}
        //                     </Text>
        //                 </View>
        //                  <View className="mb-4">
        //                     <Text className="text-base font-semibold mb-1">Furnishing</Text>
        //                     <Text className="text-gray-700">
        //                         {selectedProperty?.furnishing || 'Na'}
        //                     </Text>
        //                 </View>
        //                  <View className="mb-4">
        //                     <Text className="text-base font-semibold mb-1">Available For</Text>
        //                     <Text className="text-gray-700">
        //                         {selectedProperty?.availableFor || 'Na'}
        //                     </Text>
        //                 </View>
        //                  <View className="mb-4">
        //                     <Text className="text-base font-semibold mb-1">Floor Number</Text>
        //                     <Text className="text-gray-700">
        //                         {selectedProperty?.floorNumber || 'Na'}
        //                     </Text>
        //                 </View>
        //             </View>
        //         </View>

        //         {/* Configuration Grid */}
        //         <View className="bg-white rounded-lg p-4 mb-4 space-y-3">
        //             <Text className="text-base font-semibold">Configuration</Text>
        //             <View className="flex-row justify-between">
        //                 <View>
        //                     <Text className="font-medium">Rent</Text>
        //                     <Text className="text-gray-600">₹{formatPrice(selectedProperty?.expectedPrice ?? "")}</Text>
        //                 </View>
        //                 <View>
        //                     <Text className="font-medium">Address</Text>
        //                     <Text className="text-gray-600">{selectedProperty?.subLocality}, {selectedProperty?.city}</Text>
        //                 </View>
        //             </View>
        //         </View>


        //         {selectedProperty && <EnquiryForm property={selectedProperty} />}


        //     </View>
        //     <Footer />
        //     {selectedProperty && (
        //         <ContactModal
        //             visible={showModal}
        //             onClose={() => {
        //                 setShowModal(false);
        //                 setSelectedProperty(null);
        //             }}
        //             property={selectedProperty}
        //         />
        //     )}
        // </SafeAreaView>
        // </ScrollView>
        <ScrollView className="bg-gray-50">
            <SafeAreaView className="flex-1">
                {/* Header - Responsive padding */}
                <View className="bg-white p-4 md:p-6 border-b">
                    <Text className="text-sm md:text-base text-gray-600">
                        Home › Property for {selectedProperty?.purpose || null} in {selectedProperty?.city} › Builder Floor for {selectedProperty?.purpose} in {selectedProperty?.subLocality}
                    </Text>
                </View>

                {/* Status Bar - Stack on small screens */}
                <View className="bg-blue-50 p-3 border-b flex-row justify-between items-center">
                    <Text className="text-sm md:text-base text-gray-600 mb-2 md:mb-0">
                        Updated {formatDate(selectedProperty?.updatedAt ?? "")} by owner | Ready to move
                    </Text>
                    <View className='flex-row space-x-3'>
                        {/* ... (keep icon buttons) */}
                        <TouchableOpacity
                            onPress={handleShortlistToggle}
                            disabled={shortlistLoading}
                        >
                            <Heart
                                size={25}
                                color={isPropertyShortlisted() ? "red" : "pink"}
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Main Content Container */}
                <View className="p-4 md:p-6">
                    {/* Property Summary Card */}
                    <View className="bg-white rounded-lg p-4 md:p-6 mb-4 md:mb-6">
                        <View className={`flex-col ${isMediumScreen ? 'md:flex-row' : ''} justify-between mb-4`}>
                            {/* ... (keep price section) */}
                            <View>
                                <View className="flex-row items-center mb-2">
                                    <CheckCircle size={14} color="green" />
                                    <Text className="text-green-800 text-sm ml-1">Verified</Text>
                                </View>
                                <Text className="text-2xl font-bold text-gray-900">₹{formatPrice(selectedProperty?.expectedPrice ?? "")}</Text>
                                <Text className="text-gray-600">Per Month</Text>
                            </View>

                            {/* Shortlist Button - Adjust margin based on screen size */}
                            <View className={`mt-4 mb-4 ${isMediumScreen ? 'md:mt-0 md:ml-4' : ''} flex-row justify-between`}>
                                {/* ... (keep shortlist button) */}
                                <TouchableOpacity
                                    className="flex-row items-center mr-2 mb-2"
                                    onPress={handleShortlistToggle}
                                    disabled={shortlistLoading}
                                >
                                    <Heart
                                        size={25}
                                        color={isPropertyShortlisted() ? "red" : "pink"}
                                    />
                                    <Text style={{
                                        color: isPropertyShortlisted() ? "red" : "pink",
                                        marginLeft: 4,
                                        fontWeight: 'bold'
                                    }}>
                                        {isPropertyShortlisted() ? "Shortlisted" : "Shortlist"}
                                    </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    className="bg-blue-600 px-4 py-2 rounded"
                                    onPress={() => {
                                        setSelectedProperty(selectedProperty);
                                        setShowModal(true);
                                    }}
                                >
                                    <Text className="text-white font-semibold">Contact Owner FREE</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                        {/* ... (keep property title and location) */}
                        <Text className="text-lg font-semibold mb-1">
                            {selectedProperty?.category} {selectedProperty?.propertyType} - {selectedProperty?.plotArea} sqft
                        </Text>
                        <Text className="text-gray-600">
                            {selectedProperty?.subLocality}, {selectedProperty?.city}, {selectedProperty?.pinCode}
                        </Text>
                    </View>

                    {/* Image + Details Section - Stack on mobile, side-by-side on larger screens */}
                    <View className={`flex-col ${isMediumScreen ? 'md:flex-row md:items-center md:justify-between' : ''}`}>

                        {/* Image Container - Full width on mobile, 1/3 on larger screens */}
                        <View className={`${isMediumScreen ? 'md:w-2/5' : 'w-full'} ${isMediumScreen ? 'md:mr-4' : 'mb-4'} h-64`}>
                            {/* ... (keep image content) */}
                            <View className="bg-white rounded-lg items-center overflow-hidden mb-4 relative w-full h-full">
                                {selectedProperty?.photos?.[0]?.uri ? (
                                    <Image
                                        source={{ uri: selectedProperty?.photos[0].uri }}
                                        className="rounded-corner mb-2"
                                        style={{ width: 200, height: 200 }}
                                        resizeMode="cover"
                                    />
                                ) : (
                                    <View
                                        className="bg-gray-300 justify-center items-center rounded-corner mb-2"
                                        style={{ width: 200, height: 200 }} // Match your image size here
                                    >
                                        <Text className="text-gray-600">No Image Available</Text>
                                    </View>

                                )}
                                <TouchableOpacity className="absolute bottom-3 right-3 bg-white p-2 rounded-full shadow">
                                    <Play size={16} color="black" />
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Property Details Section - 2 Column Grid */}
                        <View className={`${isMediumScreen ? 'md:w-3/5' : 'w-full'} ${isMediumScreen ? 'md:pl-4' : ''}`}>
                            <View className="bg-white rounded-lg p-4 mb-4">
                                <Text className="text-xl font-bold text-gray-900 mb-4">Property Details</Text>
                                <View className="flex-row flex-wrap -mx-2">
                                    <View className="w-1/2 px-2 mb-4">
                                        <Text className="text-base font-semibold mb-1">Bedrooms</Text>
                                        <Text className="text-gray-700">{selectedProperty?.numberOfBedrooms || 'Na'}</Text>
                                    </View>
                                    <View className="w-1/2 px-2 mb-4">
                                        <Text className="text-base font-semibold mb-1">Bathrooms</Text>
                                        <Text className="text-gray-700">{selectedProperty?.bathrooms || 'Na'}</Text>
                                    </View>
                                    <View className="w-1/2 px-2 mb-4">
                                        <Text className="text-base font-semibold mb-1">Furnishing</Text>
                                        <Text className="text-gray-700">{selectedProperty?.furnishing || 'Na'}</Text>
                                    </View>
                                    <View className="w-1/2 px-2 mb-4">
                                        <Text className="text-base font-semibold mb-1">Available For</Text>
                                        <Text className="text-gray-700">{selectedProperty?.availableFor || 'Na'}</Text>
                                    </View>
                                    <View className="w-1/2 px-2 mb-4">
                                        <Text className="text-base font-semibold mb-1">Floor Number</Text>
                                        <Text className="text-gray-700">{selectedProperty?.floorNumber || 'Na'}</Text>
                                    </View>
                                    <View className="w-1/2 px-2 mb-4">
                                        <Text className="text-base font-semibold mb-1">Total Floors</Text>
                                        <Text className="text-gray-700">{selectedProperty?.floors || 'Na'}</Text>
                                    </View>
                                </View>
                            </View>
                        </View>

                    </View>
                    {/* Details Container - Full width on mobile, 2/3 on larger screens */}
                    <View className={`${isMediumScreen ? 'md:w-2/3' : 'w-full'} mt-4 md:mt-0`}>
                        {/* Configuration Section */}
                        <View className="mb-4 pb-4 border-b border-gray-200">
                            <Text className="text-base md:text-lg font-semibold mb-1">Configuration</Text>
                            {/* ... (keep details) */}
                            <Text className="text-gray-700">
                                {selectedProperty?.openSides} Open Sides, {selectedProperty?.facing} Facing
                            </Text>
                        </View>
                        {/* Rent */}
                        <View className="mb-4 pb-4 border-b border-gray-200">
                            <Text className="text-base font-semibold mb-1">Price</Text>
                            <Text className="text-gray-700">
                                ₹{selectedProperty?.expectedPrice}
                                {/* <Text className="text-blue-500 underline">View Rent Details</Text> */}
                            </Text>
                        </View>

                        {/* Area */}
                        <View className="mb-4 pb-4 border-b border-gray-200">
                            <Text className="text-base font-semibold mb-1">Area</Text>
                            <Text className="text-gray-700">Plot area {selectedProperty?.plotArea} sq.ft.</Text>
                            <Text className="text-gray-700">({selectedProperty?.builtArea} sq.m.)</Text>
                        </View>

                        {/* Furnishing */}
                        <View className="mb-4 pb-4 border-b border-gray-200">
                            <Text className="text-base font-semibold mb-1">Boundary</Text>
                            <Text className="text-gray-700">
                                {selectedProperty?.boundaryWall || 'No boundary walls'}
                                {/* <Text className="text-blue-500 underline">Boundary Walls</Text> */}
                            </Text>
                        </View>

                        {/* Available From */}
                        <View className="mb-4 pb-4 border-b border-gray-200">
                            <Text className="text-base font-semibold mb-1">Available For</Text>
                            <Text className="text-gray-700">{selectedProperty?.availableFor || 'As Per Seller'}</Text>
                        </View>

                        {/* Address */}
                        <View className="mb-4 pb-4 border-b border-gray-200">
                            <Text className="text-base font-semibold mb-1">Address</Text>
                            <Text className="text-gray-700">{selectedProperty?.subLocality}{' '}{selectedProperty?.city}</Text>
                        </View>

                        {/* Available For */}
                        <View className="mb-4 pb-4 border-b border-gray-200">
                            <Text className="text-base font-semibold mb-1">Available From</Text>
                            <Text className="text-gray-700">{selectedProperty?.possession}</Text>
                        </View>

                        {/* Posted By and On */}
                        <View className="mb-4">
                            <Text className="text-base font-semibold mb-1">Posted By and On</Text>
                            <Text className="text-gray-700">
                                Posted by {selectedProperty?.ownerName} on {formatDate(selectedProperty?.createdAt ?? "")}
                            </Text>
                        </View>
                    </View>

                    {/* Configuration Grid - Stack on mobile, side-by-side on larger */}
                    <View className="bg-white rounded-lg p-4 md:p-6 mb-4 md:mb-6">
                        <Text className="text-base md:text-lg font-semibold mb-3">Property Features and Facilities</Text>
                        <View className={`flex-col ${isSmallScreen ? '' : 'md:flex-row'} justify-between`}>
                            {/* ... (keep rent and address sections) */}

                            {/* Nearby Facilities Section */}
                            {selectedProperty?.facilities && (
                                <View className="mb-3 md:mb-0">
                                    <Text className="font-medium">Nearby Facilities</Text>
                                    <Text className="text-gray-600">
                                        {selectedProperty.facilities.join(', ')}
                                    </Text>
                                </View>
                            )}

                            {/* Amenities Section */}
                            {selectedProperty?.amenities && (
                                <View>
                                    <Text className="font-medium">Amenities</Text>
                                    <Text className="text-gray-600">
                                        {selectedProperty.amenities.join(', ')}
                                    </Text>
                                </View>
                            )}
                        </View>
                    </View>

                    {/* Enquiry Form - Full width always */}
                    {selectedProperty && <EnquiryForm property={selectedProperty} />}
                </View>

                {/* Footer - Always at bottom */}
                <Footer />

                {/* Modal - Responsive width */}
                {selectedProperty && (
                    <ContactModal
                        visible={showModal}
                        onClose={() => setShowModal(false)}
                        property={selectedProperty}
                    />
                )}
            </SafeAreaView>
        </ScrollView>
    );
};



export default ParticularPropertyDetail;
