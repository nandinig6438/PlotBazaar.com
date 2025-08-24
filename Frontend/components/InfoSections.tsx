import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Home, Key, Building, Users, Search, FileText, Shield, Phone } from 'lucide-react-native';

interface Section {
    id: string;
    title: string;
    icon: React.ReactNode;
    description: string;
    features: string[];
    bgColor: string;
}

const InfoSections = () => {
    const sections: Section[] = [
        {
            id: 'buyers',
            title: 'For Buyers',
            icon: <Home size={32} color="#2563EB" />, // blue-600
            description: 'Find your perfect home with our extensive property listings',
            features: [
                'Verified Property Listings',
                'Virtual Tours Available',
                'Price Comparison Tools',
                'Neighborhood Insights',
                'EMI Calculator',
                'Legal Assistance'
            ],
            bgColor: 'bg-blue-50'
        },
        {
            id: 'tenants',
            title: 'For Tenants',
            icon: <Key size={32} color="#16A34A" />, // green-600
            description: 'Discover rental properties that match your lifestyle and budget',
            features: [
                'Rental Property Search',
                'Flexible Lease Terms',
                'Verified Landlords',
                'Online Rent Payment',
                'Maintenance Support',
                'Move-in Ready Homes'
            ],
            bgColor: 'bg-green-50'
        },
        {
            id: 'owners',
            title: 'For Owners',
            icon: <Building size={32} color="#7C3AED" />, // purple-600
            description: 'List your property and connect with genuine buyers and tenants',
            features: [
                'Free Property Listing',
                'Professional Photography',
                'Market Price Analysis',
                'Tenant Verification',
                'Legal Documentation',
                'Marketing Support'
            ],
            bgColor: 'bg-purple-50'
        },
        {
            id: 'dealers',
            title: 'For Dealers / Builders',
            icon: <Users size={32} color="#EA580C" />, // orange-600
            description: 'Showcase your projects and connect with potential investors',
            features: [
                'Project Listings',
                'Lead Generation',
                'Marketing Tools',
                'Analytics Dashboard',
                'Customer Management',
                'Sales Support'
            ],
            bgColor: 'bg-orange-50'
        }
    ];

    return (
        <ScrollView className="bg-gray-50" contentContainerStyle={{paddingVertical: 40}}>
            <View className="px-4 py-6">
                <Text className="text-2xl font-bold text-center text-gray-900 mb-4">
                    Your Property Journey Starts Here
                </Text>
                <Text className="text-base text-gray-600 text-center mb-6">
                    Whether you're buying, selling, renting, or building, we have the right solution for you
                </Text>
                <View className="flex-row flex-wrap justify-center">
                    {sections.map((section) => (
                        <View
                            key={section.id}
                            className={`md:w-1/2 p-2 ${section.bgColor}`}
                        >
                            <View className="rounded-lg shadow p-4">
                                <View className="items-center mb-3">{section.icon}</View>
                                <Text className="text-xl font-semibold text-center text-gray-900">
                                    {section.title}
                                </Text>
                                <Text className="text-gray-600 text-center mt-1 mb-4">
                                    {section.description}
                                </Text>

                                {section.features.map((feature, index) => (
                                    <View key={index} className="flex-row items-center mb-2">
                                        <View className="w-2 h-2 bg-blue-600 rounded-full mr-2" />
                                        <Text className="text-gray-700 text-sm">{feature}</Text>
                                    </View>
                                ))}

                                <TouchableOpacity className="bg-slate-800 py-2 rounded mt-4">
                                    <Text className="text-white text-center font-semibold">Get Started</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                </View>


                <View className="bg-white rounded-lg shadow p-4 mt-6">
                    <Text className="text-xl font-bold text-center text-gray-900 mb-4">
                        How It Works
                    </Text>
                    <View className="flex-row flex-wrap justify-between">
                        {[{
                            icon: <Search size={32} color="#2563EB" />, label: 'Search', text: 'Browse through thousands of verified properties'
                        }, {
                            icon: <FileText size={32} color="#16A34A" />, label: 'Compare', text: 'Compare prices, features, and locations'
                        }, {
                            icon: <Shield size={32} color="#7C3AED" />, label: 'Verify', text: 'Get properties verified by our experts'
                        }, {
                            icon: <Phone size={32} color="#EA580C" />, label: 'Connect', text: 'Connect directly with owners and agents'
                        }].map((step, index) => (
                            <View key={index} className="w-full sm:w-1/2 md:w-1/4 lg:w-1/4 p-2 items-center">
                                <View className="bg-gray-100 p-3 rounded-full mb-2">{step.icon}</View>
                                <Text className="font-semibold text-gray-900 mb-1">{step.label}</Text>
                                <Text className="text-gray-600 text-sm text-center">{step.text}</Text>
                            </View>
                        ))}
                    </View>
                </View>
            </View>
        </ScrollView>
    );
};

export default InfoSections;
