import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { Check, Home, Building2, Menu } from 'lucide-react-native';
import { useWindowDimensions } from 'react-native';

type ListingType = 'sell' | 'rent' | 'pg';

export const PostPropertyFormPg = () => {
    const [listingType, setListingType] = useState<ListingType>('sell');
    const [propertyType, setPropertyType] = useState<'residential' | 'commercial'>('residential');
    const [subType, setSubType] = useState<string>('');
    const [phoneNumber, setPhoneNumber] = useState<string>('');
    const { width } = useWindowDimensions();
    const isLargeScreen = width >= 768; // you can adjust breakpoint

    const handleListingTypeChange = (val: string) => {
        if (val === "sell" || val === "rent" || val === "pg") {
            setListingType(val);
        }
    };
    const handlePropertyTypeChange = (val: string) => {
        if (val === "residential" || val === "commercial") {
            setPropertyType(val);
        }
    };
    const residentialOptions = [
        'Flat/Apartment',
        'Independent House/Villa',
        'Independent/Builder Floor',
        'Plot/Land',
    ];

    const commercialOptions = [
        'Office Space',
        'Shop/Showroom',
        'Warehouse',
        'Industrial Land',
    ];

    const renderRadioOption = (label: string, value: string, selectedValue: string, onChange: (val: string) => void) => (
        <TouchableOpacity
            style={styles.radioOption}
            onPress={() => onChange(value)}
        >
            <View style={[styles.radioCircle, selectedValue === value && styles.radioCircleSelected]} />
            <Text style={styles.radioLabel}>{label}</Text>
        </TouchableOpacity>
    );

    return (
        <ScrollView  style={{ backgroundColor: '#93c5fd'}}>
            <View style={[styles.contentWrapper, { flexDirection: isLargeScreen ? 'row' : 'column'}]}>
                <View style={[
                    styles.leftContent,
                    { width: isLargeScreen ? '50%' : '100%' }
                ]}>
                    <Text style={styles.mainHeading}>Sell or Rent your Property <Text style={styles.highlight}>Online Faster</Text> with plotbazaar.com</Text>

                    <View style={styles.bulletPoints}>
                        {["Advertise for FREE", "Get unlimited enquiries", "Get shortlisted buyers and tenants", "Assistance in co-ordinating site visits"].map(point => (
                            <View key={point} style={styles.bulletRow}>
                                <Check size={16} color="green" />
                                <Text style={styles.bulletText}>{point}</Text>
                            </View>
                        ))}
                    </View>
                </View>

                <View style={[
                    styles.formCard,
                    { width: isLargeScreen ? '50%' : '100%' }
                ]}>
                    <Text style={styles.formTitle}>Start posting your property, it's free</Text>

                    <Text style={styles.sectionLabel}>Add Basic Details</Text>
                    <Text style={styles.description}>You're looking to ...</Text>

                    <View style={styles.radioGroup}>
                        {renderRadioOption('Sell', 'sell', listingType, handleListingTypeChange)}
                        {renderRadioOption('Rent / Lease', 'rent', listingType, handleListingTypeChange)}
                        {renderRadioOption('PG', 'pg', listingType, handleListingTypeChange)}
                    </View>

                    <Text style={styles.description}>And it's a ...</Text>
                    <View style={styles.radioGroup}>
                        {renderRadioOption('Residential', 'residential', propertyType, handlePropertyTypeChange)}
                        {renderRadioOption('Commercial', 'commercial', propertyType, handlePropertyTypeChange)}
                    </View>

                    <View style={styles.buttonGrid}>
                        {(propertyType === 'residential' ? residentialOptions : commercialOptions).map(option => (
                            <TouchableOpacity
                                key={option}
                                style={[styles.optionButton, subType === option && styles.optionButtonActive]}
                                onPress={() => setSubType(option)}
                            >
                                <Text style={[styles.optionText, subType === option && styles.optionTextActive]}>{option}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <Text style={styles.sectionLabel}>Your contact details for the buyer to reach you</Text>
                    <TextInput
                        keyboardType="phone-pad"
                        placeholder="Phone Number"
                        placeholderTextColor="#999"
                        value={phoneNumber}
                        onChangeText={setPhoneNumber}
                        style={styles.input}
                    />

                    <Text style={styles.loginNote}>
                        Are you a registered user? <Text style={styles.loginLink}>Login</Text>
                    </Text>

                    <TouchableOpacity style={styles.submitButton}>
                        <Text style={styles.submitButtonText}>Start now</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    //   container: {
    //     backgroundColor: '#2563eb'
    //     width: '100%',
    //   },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 16,
        alignItems: 'center',
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    headerTitle: {
        color: 'black',
        fontSize: 20,
        fontWeight: 'bold',
        marginLeft: 8,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    loginText: {
        color: 'black',
        marginRight: 16,
    },
    contentWrapper: {
        padding: 16,
    },
    leftContent: {
        marginBottom: 24,
    },
    mainHeading: {
        color: 'black',
        fontSize: 28,
        fontWeight: 'bold',
        lineHeight: 36,
    },
    highlight: {
        color: '#1e2835',
        fontFamily: 'sans-serif',
        fontSize: 30,
        fontWeight: 900,
        // '#bfdbfe',
    },
    bulletPoints: {
        marginTop: 16,
    },
    bulletRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    bulletText: {
        color: 'black',
        fontSize: 16,
        marginLeft: 8,
    },
    formCard: {
        backgroundColor: 'white',
        padding: 16,
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    formTitle: {
        textAlign: 'center',
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    sectionLabel: {
        fontSize: 14,
        color: '#374151',
        marginTop: 12,
        marginBottom: 4,
        fontWeight: '500',
    },
    description: {
        fontSize: 14,
        color: '#6b7280',
        marginBottom: 8,
    },
    radioGroup: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
        marginBottom: 12,
    },
    radioOption: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    radioCircle: {
        width: 16,
        height: 16,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#6b7280',
        marginRight: 6,
    },
    radioCircleSelected: {
        backgroundColor: '#2563eb',
        borderColor: '#2563eb',
    },
    radioLabel: {
        fontSize: 14,
        color: '#374151',
    },
    buttonGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 16,
    },
    optionButton: {
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 6,
        borderWidth: 1,
        borderColor: '#d1d5db',
        backgroundColor: 'white',
    },
    optionButtonActive: {
        backgroundColor: '#2563eb',
        borderColor: '#2563eb',
    },
    optionText: {
        fontSize: 12,
        color: '#374151',
    },
    optionTextActive: {
        color: 'white',
    },
    input: {
        borderWidth: 1,
        borderColor: '#d1d5db',
        borderRadius: 6,
        paddingVertical: 10,
        paddingHorizontal: 12,
        fontSize: 14,
        color: '#111827',
        marginBottom: 16,
    },
    loginNote: {
        textAlign: 'center',
        fontSize: 14,
        color: '#6b7280',
        marginBottom: 12,
    },
    loginLink: {
        color: '#2563eb',
        textDecorationLine: 'underline',
    },
    submitButton: {
        backgroundColor: '#2563eb',
        paddingVertical: 12,
        borderRadius: 6,
    },
    submitButtonText: {
        color: 'white',
        fontSize: 16,
        textAlign: 'center',
        fontWeight: '600',
    },
});
