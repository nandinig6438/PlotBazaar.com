import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Heart, Phone, Eye, Image as ImageIcon, CheckCircle } from 'lucide-react-native';
import ContactModal from './OwnerContactModal'; // Assuming this is the correct path to your contact modal component
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from './navigationTypes';
import { useEffect } from 'react';
import { useState } from 'react';
import useShortlist from './useShortlist';
import { Property } from '../types/property';

export interface PropertyCardProps {
    properties: Property[];
    onCardPress?: (property: Property) => void; 
    onRemoveShortlist?: (propertyId: string) => void;
    shortlistedIds?: string[];
    addToShortlist?: (propertyId: string) => Promise<void>;
    removeFromShortlist?: (propertyId: string) => Promise<void>;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ properties, onRemoveShortlist, shortlistedIds, addToShortlist: propAddToShortlist, removeFromShortlist: propRemoveFromShortlist }) => {
    console.log('PropertyCard re-rendered. Shortlisted IDs:', shortlistedIds);
    const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
    const [showModal, setShowModal] = useState(false);
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    
    // Use the new shortlist hook, but only for fallback
    const { 
        isLoading: shortlistLoading, 
        error: shortlistError,
        addToShortlist: hookAddToShortlist, 
        removeFromShortlist: hookRemoveFromShortlist ,
        refreshShortlist: hookRefreshShortlist,
    } = useShortlist();

    const handleShortlist = async (propertyId: string) => {
        const add = propAddToShortlist || hookAddToShortlist;
        const remove = propRemoveFromShortlist || hookRemoveFromShortlist;
        if (shortlistedIds && shortlistedIds.includes(String(propertyId))) {
            await remove(String(propertyId));
        } else {
            await add(String(propertyId));
        }
        if (propAddToShortlist) {
            // If the parent provided the functions, it's responsible for refreshing
        } else {
            // Otherwise, we refresh here
            await hookRefreshShortlist();
        }
    };

    const isPropertyShortlisted = (propertyId: string | number) => {
        return shortlistedIds ? shortlistedIds.includes(String(propertyId)) : false;
    };
     const maskPhone = (phone: string | undefined) => {
        if (!phone) return '+91 **********';
        return `+91 ${phone.slice(0, 2)}***${phone.slice(-2)}`;
    };

    return (
        <View className="bg-white rounded-lg shadow-sm mb-4 overflow-hidden">
            {properties.map((property, idx) => (
                <View key={property.propertyId || idx} className="flex-column lg:flex-row bg-white rounded-lg shadow-lg mb-6 overflow-hidden">
                    {/* Image */}
                    <View className="h-64 bg-gray-200 relative justify-center items-center md:w-40">
                        {property.photos[0] ? (
                            <Image
                                key={idx}
                                source={{ uri: property.photos[0].uri }}
                                style={{ width: 150, height: 150 }}
                            />
                        ) : (
                            <Text className="text-gray-500 text-xs text-center">No Image</Text>
                        )}

                        {/* Verified tag */}
                        {property.clearTitle && (
                            <Text className="absolute top-2 left-2 bg-green-600 text-white text-xs px-2 py-1 rounded">VERIFIED</Text>
                        )}

                        {/* Heart icon */}
                        <TouchableOpacity 
                            className="absolute top-2 right-2 bg-white/80 p-1 rounded-full" 
                            onPress={() => {
                                if (onRemoveShortlist) {
                                    onRemoveShortlist(property.propertyId); // Only remove on shortlist page
                                } else {
                                    handleShortlist(property.propertyId); // Normal add/remove logic elsewhere
                                }
                            }}
                            disabled={shortlistLoading}
                        >
                            <Heart 
                                size={25} 
                                color={onRemoveShortlist || isPropertyShortlisted(property.propertyId) ? "red" : "black"} 
                            />
                        </TouchableOpacity>
                    </View>

                    {/* Details */}
                    <View className="flex-1 p-3">
                        {/* Purpose + Type + Category */}
                        <Text className="text-sm font-semibold text-gray-800 mb-1">
                            {(property.purpose || '').toUpperCase()} • {property.propertyType} - {property.category}
                        </Text>

                        {/* Location */}
                        <Text className="text-xs text-gray-500 mb-1">
                            {property.subLocality}, {property.locality}, {property.city}
                        </Text>

                        {/* Plot Area & Facing & Possession */}
                        <Text className="text-xs text-gray-700 mb-1">
                            Area: {property.plotArea} sqft • Facing: {property.facing} • Possession: {property.possession}
                        </Text>

                        {/* Price */}
                        <Text className="text-lg font-bold text-blue-700">
                            ₹ {property.expectedPrice}
                        </Text>
                        {property.priceNegotiable && (
                            <Text className="text-xs text-green-600 font-medium">Negotiable</Text>
                        )}
                        <View className='flex-row'>
                        <Text className='mr-2 text-xs text-gray-700'>Bedrooms: {property.numberOfBedrooms},</Text>
                        <Text className='mr-2 text-xs text-gray-700'>Bathroms: {property.bathrooms},</Text>
                        <Text className='mr-2 text-xs text-gray-700'>Available For: {property.availableFor}</Text>
                        </View>

                        {/* Tags */}
                        <View className="flex-row space-x-2 mt-2">
                            {property.loanApproved && (
                                <View className="flex-row items-center bg-green-100 px-2 py-1 rounded">
                                    <CheckCircle size={12} color="green" />
                                    <Text className="ml-1 text-xs text-green-800">Loan Approved: {property.loanApproved}</Text>
                                </View>
                            )}
                            {property.boundaryWall && (
                                <View className="bg-gray-100 px-2 py-1 rounded">
                                    <Text className="text-xs text-gray-700">Boundary Wall: {property.boundaryWall}</Text>
                                </View>
                            )}
                        </View>

                        {/* Footer Actions */}
                        <View className="flex-row justify-between items-center mt-3">
                            <View>
                                <Text className="text-xs text-gray-400">Owner: {property.ownerName || 'N/A'}</Text>
                                <Text className="text-xs text-gray-600">📞 {maskPhone(property.contactNumber) || 'Hidden'}</Text>
                            </View>

                            <View className="flex-row space-x-2">
                                <TouchableOpacity className="flex-row items-center border border-blue-600 px-2 py-1 rounded"
                                onPress={() => navigation.navigate('ParticularPropertyDetail', { id: property.propertyId })}

                                >
                                    <Eye size={14} color="#2563eb" />
                                    <Text className="text-blue-600 text-xs ml-1">View</Text>
                                </TouchableOpacity>
                                <TouchableOpacity className="flex-row items-center bg-blue-600 px-2 py-1 rounded"
                                onPress={() => {
                                        setSelectedProperty(property);
                                        setShowModal(true);
                                    }}
                                >
                                    <Phone size={14} color="white" />
                                    <Text className="text-white text-xs ml-1">Contact</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>
            ))
            }
            {selectedProperty && (
                <ContactModal
                    visible={showModal}
                    onClose={() => {
                        setShowModal(false);
                        setSelectedProperty(null);
                    }}
                    property={selectedProperty}
                />
            )}

        </View >
    );
};

export default PropertyCard;
