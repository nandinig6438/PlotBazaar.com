import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../components/navigationTypes';
import { RouteProp, useRoute } from '@react-navigation/native';
import Footer from '../Navigation/Footer';
import TopTabs from '../Navigation/TopTabs';
import ChangePasswordModal from './ChangePasswordModal';
import axios from 'axios';

type UserRouteProp = RouteProp<RootStackParamList, 'modify-profile'>;
type UserType = {
    id: string;
    name: string;
    email: string;
    phone: number;
    isRealAgent: boolean;
};

const ModifyUserProfile = () => {
    const route = useRoute<UserRouteProp>();
    const { id } = route.params;
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const [changePasswordModalVisible, setChangePasswordModalVisible] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loginModalVisible, setLoginModalVisible] = useState(false);
    const [user, setUser] = useState<UserType | null>(null);
    const [editName, setEditName] = useState('');
    const [editEmail, setEditEmail] = useState('');
    const [editPhone, setEditPhone] = useState('');

    console.log('User ID from route:', id);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await axios.get(`http://192.168.1.42:3000/api/get-user/${id}`);
                const fetchedUser = res.data.user;
                console.log('Fetched User:', fetchedUser);
                setUser(fetchedUser);
                setEditName(fetchedUser.name || '');
                setEditEmail(fetchedUser.email || '');
                setEditPhone(fetchedUser.phone ? String(fetchedUser.phone) : '');
            } catch (err) {
                console.error('Failed to fetch User details:', err);
            }
        };
        fetchUser();
    }, [id]);

    const handleSave = async () => {
        try {
            const token = await AsyncStorage.getItem('authToken');
            console.log('Token:', token);
            const response = await axios.post(`http://192.168.1.42:3000/api/modify-user`, {
                // id: user?.id,
                name: editName,
                email: editEmail,
                phone: editPhone,
            },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            if (response.status === 200) {
                setUser(response.data.user);
                alert('Profile updated!');
            }
        } catch (error) {
            console.error('Failed to update user profile:', error);
        }
    };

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

    return (
        <>
        <TopTabs />
        <ScrollView>
            <View style={styles.container}>
            <Text style={styles.header}>Manage Profile</Text>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Name</Text>
                <TextInput style={styles.input} value={editName} onChangeText={setEditName} />
            </View>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Email</Text>
                <TextInput style={styles.input} value={editEmail} onChangeText={setEditEmail} />
            </View>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Phone</Text>
                <TextInput style={styles.input} value={editPhone} onChangeText={setEditPhone} keyboardType="phone-pad" />
            </View>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>Save Profile</Text>
            </TouchableOpacity>

            {/* Action Buttons */}
            <View style={styles.actionsContainer}>
                <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('MyListing')}>
                    <Text>View All Listings</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={() => {navigation.navigate('shortlisted-properties') }}>
                    <Text>Shortlisted Listings</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={() => setChangePasswordModalVisible(true)}>
                    <Text>Change Password</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={() => { }}>
                    <Text>View Responses</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('plans')}>
                    <Text>Owner/Dealer Plan</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={() => { }}>
                    <Text>Subscription Status</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={() => { }}>
                    <Text>Customer Service</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Post-a-Property')}>
                    <Text>Post a Property</Text>
                </TouchableOpacity>
            </View>
            <ChangePasswordModal
                visible={changePasswordModalVisible}
                onClose={() => setChangePasswordModalVisible(false)}
                onPasswordChange={handleChangePassword}
            />
            </View>
            <Footer />
        </ScrollView>
        </>
    );
};

const styles = StyleSheet.create({
    container: { padding: 20, backgroundColor: '#f9f9f9', flexGrow: 1 },
    header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
    inputGroup: { marginBottom: 15 },
    label: { fontWeight: '600', marginBottom: 5 },
    input: { backgroundColor: '#fff', borderRadius: 5, padding: 10, borderWidth: 1, borderColor: '#ddd' },
    saveButton: { backgroundColor: '#2563EB', padding: 15, borderRadius: 5, marginBottom: 20 },
    saveButtonText: { color: '#fff', textAlign: 'center', fontWeight: 'bold' },
    actionsContainer: { marginTop: 20 },
    actionButton: { backgroundColor: '#fff', padding: 15, borderRadius: 5, marginBottom: 10, borderWidth: 1, borderColor: '#2563EB' },
});
export default ModifyUserProfile;