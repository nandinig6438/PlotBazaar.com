import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Image, Platform } from 'react-native';
import { Button, Portal, Modal } from 'react-native-paper';
import * as ImagePicker from 'expo-image-picker';

const defaultProfile = {
  name: 'nanan admin',
  email: 'sarah.admin@estateflow.com',
  phone: '+1 234-567-8900',
  role: 'Super Admin',
  photo: '',
};

const Settings: React.FC = () => {
  const [tab, setTab] = useState<'profile' | 'security'>('profile');
  const [profile, setProfile] = useState(defaultProfile);
  const [photoModal, setPhotoModal] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });

  // Use expo-image-picker for cross-platform image picking
  const handlePhotoPick = async () => {
    // Ask for permission
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      alert('Permission to access media library is required!');
      return;
    }

    // Open image picker
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true, // enables cropping
      aspect: [1, 1],      // square crop
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setPhotoPreview(result.assets[0].uri);
      setPhotoModal(true);
    }
  };

  const handlePhotoSave = () => {
    setProfile((p) => ({ ...p, photo: photoPreview || '' }));
    setPhotoModal(false);
  };

  return (
    <ScrollView className="p-8 bg-slate-50 min-h-screen mb-8">
      <Text className="text-3xl font-bold text-slate-900 mb-1">Settings</Text>
      <Text className="text-base text-slate-600 mb-8">Manage your admin profile and system preferences</Text>
      <View className="flex flex-row mb-6">
        <TouchableOpacity onPress={() => setTab('profile')} className={`px-6 py-2 rounded-t-lg ${tab === 'profile' ? 'bg-white border-b-2 border-blue-600' : 'bg-slate-100'}`}>
          <Text className={`font-semibold ${tab === 'profile' ? 'text-blue-700' : 'text-slate-600'}`}>Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setTab('security')} className={`px-6 py-2 rounded-t-lg ml-2 ${tab === 'security' ? 'bg-white border-b-2 border-blue-600' : 'bg-slate-100'}`}>
          <Text className={`font-semibold ${tab === 'security' ? 'text-blue-700' : 'text-slate-600'}`}>Security</Text>
        </TouchableOpacity>
      </View>
      {tab === 'profile' && (
        <View className="bg-white rounded-xl shadow border border-slate-100 p-8">
          <Text className="text-2xl font-bold mb-6">Admin Profile</Text>
          <View className="flex-row items-center mb-8">
            <TouchableOpacity onPress={handlePhotoPick} className="w-24 h-24 rounded-full bg-slate-100 items-center justify-center mr-8 overflow-hidden">
              {profile.photo || photoPreview ? (
                <Image source={{ uri: photoPreview || profile.photo }} style={{ width: 96, height: 96, borderRadius: 48 }} />
              ) : (
                <Text className="text-3xl font-bold text-slate-500">SA</Text>
              )}
            </TouchableOpacity>
            <Button mode="contained" onPress={handlePhotoPick} style={{ marginLeft: 8 }}>Change Photo</Button>
          </View>
          <View className="flex-row mb-4">
            <View className="flex-1 mr-4">
              <Text className="mb-1 font-semibold">Full Name</Text>
              <TextInput value={profile.name} onChangeText={(t) => setProfile((p) => ({ ...p, name: t }))} className="border border-slate-200 rounded px-3 py-2 mb-4" />
              <Text className="mb-1 font-semibold">Phone</Text>
              <TextInput value={profile.phone} onChangeText={(t) => setProfile((p) => ({ ...p, phone: t }))} className="border border-slate-200 rounded px-3 py-2" />
            </View>
            <View className="flex-1 ml-4">
              <Text className="mb-1 font-semibold">Email</Text>
              <TextInput value={profile.email} editable={false} className="border border-slate-200 rounded px-3 py-2 mb-4 bg-slate-100" />
              <Text className="mb-1 font-semibold">Role</Text>
              <TextInput value={profile.role} editable={false} className="border border-slate-200 rounded px-3 py-2 bg-slate-100" />
            </View>
          </View>
          <Button mode="contained" style={{ marginTop: 16, backgroundColor: '#1e293b' }} onPress={() => {}}>Save Profile</Button>
        </View>
      )}
      {tab === 'security' && (
        <View className="bg-white rounded-xl shadow border border-slate-100 p-8">
          <Text className="text-2xl font-bold mb-6">Security Settings</Text>
          <Text className="mb-1 font-semibold">Current Password</Text>
          <TextInput value={passwords.current} onChangeText={(t) => setPasswords((p) => ({ ...p, current: t }))} secureTextEntry className="border border-slate-200 rounded px-3 py-2 mb-4" />
          <Text className="mb-1 font-semibold">New Password</Text>
          <TextInput value={passwords.new} onChangeText={(t) => setPasswords((p) => ({ ...p, new: t }))} secureTextEntry className="border border-slate-200 rounded px-3 py-2 mb-4" />
          <Text className="mb-1 font-semibold">Confirm New Password</Text>
          <TextInput value={passwords.confirm} onChangeText={(t) => setPasswords((p) => ({ ...p, confirm: t }))} secureTextEntry className="border border-slate-200 rounded px-3 py-2 mb-4" />
          <Button mode="contained" style={{ marginTop: 16, backgroundColor: '#1e293b' }} onPress={() => {}}>Update Security Settings</Button>
        </View>
      )}
      {/* Photo Cropper Modal Placeholder */}
      <Portal>
        <Modal visible={photoModal} onDismiss={() => setPhotoModal(false)} contentContainerStyle={{ margin: 32, backgroundColor: 'white', borderRadius: 12, padding: 24, minWidth: 350, maxWidth: 400, alignSelf: 'center' }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold', marginBottom: 18 }}>Adjust Profile Photo</Text>
          {photoPreview && (
            <Image source={{ uri: photoPreview }} style={{ width: 200, height: 200, borderRadius: 100, alignSelf: 'center', marginBottom: 16 }} />
          )}
          <Text style={{ textAlign: 'center', color: '#64748b', marginBottom: 16 }}>
            (Image cropping/zooming would be here. Integrate a cropper library for full functionality.)
          </Text>
          <Button mode="contained" onPress={handlePhotoSave} style={{ marginBottom: 8 }}>Save Photo</Button>
          <Button mode="outlined" onPress={() => setPhotoModal(false)}>Cancel</Button>
        </Modal>
      </Portal>
    </ScrollView>
  );
};

export default Settings; 