import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator, TouchableOpacity, Alert } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import axios from 'axios';
import PropertyCard from '../components/PropertyCard';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useShortlist from '../components/useShortlist';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../components/navigationTypes';
import Footer from './Footer';
import { ImageOff, ImportIcon } from 'lucide-react-native';

const ShortlistedProperty = () => {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
       const { 
        shortlistedIds, 
        isLoading: shortlistLoading, 
        error: shortlistError,
        addToShortlist, 
        removeFromShortlist ,
        refreshShortlist,
    } = useShortlist();

    
     const handleRemoveShortlist = async (propertyId: string | number) => {
        const propertyIdStr = String(propertyId).trim();
        console.log('handleRemoveShortlist called with propertyId:', propertyId, 'type:', typeof propertyId);
        console.log('propertyIdStr:', propertyIdStr, 'type:', typeof propertyIdStr);
        console.log('Current shortlistedIds:', shortlistedIds);
        shortlistedIds.forEach((id, idx) => console.log(`shortlistedIds[${idx}]:`, id, 'type:', typeof id));
        const normalizedShortlistedIds = shortlistedIds.map(id => String(id).trim());
        const isShortlisted = normalizedShortlistedIds.includes(propertyIdStr);
        console.log('normalizedShortlistedIds:', normalizedShortlistedIds);
        console.log('isShortlisted:', isShortlisted);
        if (isShortlisted) {
            console.log('Calling removeFromShortlist...');
            await removeFromShortlist(propertyIdStr);
            console.log('removeFromShortlist finished');
            await refreshShortlist();
            await fetchShortlistedProperties(); 
        } 
        // else {
        //     await addToShortlist(propertyIdStr);
        // }
    };
    const API_BASE_URL = 'http://192.168.1.42:3000/api';

    const fetchShortlistedProperties = async () => {
        setLoading(true);
        setError(null);
        
        try {
            const token = await AsyncStorage.getItem('authToken');
            if (!token) {
                setError('Authentication required');
                setLoading(false);
                return;
            }

            const response = await axios.get(`${API_BASE_URL}/get-shortlisted-properties`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });

            if (response.data.success) {
                setProperties(response.data.properties);
            } else {
                setError('Failed to fetch shortlisted properties');
            }
        } catch (err: any) {
            console.error('Error fetching shortlisted properties:', err);
            setError(err.response?.data?.error || 'Failed to fetch shortlisted properties');
            setProperties([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchShortlistedProperties();
    }, []);

    const handleRefresh = () => {
        fetchShortlistedProperties();
    };

    if (loading) {
        return (
            <SafeAreaView className="flex-1 justify-center items-center">
                <ActivityIndicator size="large" color="#2563eb" />
                <Text className="mt-2 text-gray-600">Loading shortlisted properties...</Text>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1">
            <ScrollView className="flex-1">
                <View className='mx-4'>
                    <View>
                        <TouchableOpacity 
                            onPress={() => {
                                if (navigation.canGoBack()) {
                                    navigation.goBack();
                                } else {
                                    navigation.navigate('Home');
                                }
                            }}
                            style={{marginRight: 16, margin: 16}} 
                            className='flex-row items-center'
                        >
                            <ArrowLeft color="black" size={24} />
                            <Text style={{ fontSize: 20, marginLeft: 10 }}>Back</Text>
                        </TouchableOpacity>
                    </View>
                     
                    <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 10 }}>
                        Shortlisted Properties
                    </Text>

                    {error && (
                        <View className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                            <Text className="text-red-800 text-center">{error}</Text>
                            <TouchableOpacity 
                                onPress={handleRefresh}
                                className="mt-2 bg-red-600 py-2 px-4 rounded-lg"
                            >
                                <Text className="text-white text-center font-medium">Retry</Text>
                            </TouchableOpacity>
                        </View>
                    )}

                    {properties.length === 0 && !error ? (
                        <View className="flex-1 justify-center items-center py-20">
                            <ImageOff size={64} color="#9CA3AF" />
                            <Text className="text-gray-500 text-lg mt-4 text-center">
                                No properties shortlisted yet
                            </Text>
                            <Text className="text-gray-400 text-sm mt-2 text-center">
                                Start exploring properties and add them to your shortlist
                            </Text>
                            <TouchableOpacity 
                                onPress={() => navigation.navigate('Home')}
                                className="mt-4 bg-blue-600 py-3 px-6 rounded-lg"
                            >
                                <Text className="text-white font-medium">Browse Properties</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <PropertyCard properties={properties} onRemoveShortlist={handleRemoveShortlist} shortlistedIds={shortlistedIds} />
                    )}
                </View>
                <Footer />
            </ScrollView>
        </SafeAreaView>
    );
};

export default ShortlistedProperty;