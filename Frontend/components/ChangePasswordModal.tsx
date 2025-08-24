import React, { useState } from 'react';
import { Modal, View, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, Alert } from 'react-native';

interface ChangePasswordModalProps {
    visible: boolean;
    onClose: () => void;
    // Optionally, you can add a prop for handling the password change logic
    onPasswordChange?: (current: string, newPass: string) => Promise<void>;
}

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({ visible, onClose, onPasswordChange }) => {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordChangeError, setPasswordChangeError] = useState('');


    return (
        <Modal visible={visible} transparent animationType="fade">
            <TouchableWithoutFeedback onPress={onClose}>
                <View className="flex-1 bg-black bg-opacity-40 justify-center items-center">
                    <TouchableWithoutFeedback>
                        <View className="w-[85%] md:w-[40%] bg-white rounded-lg p-6 shadow-lg">
                            <View className="flex-col items-center">
                                {/* Header */}
                                <View className="flex-row justify-between w-full mb-4">
                                    <Text className="font-bold text-lg text-gray-800">Change Password</Text>
                                    <TouchableOpacity onPress={onClose}>
                                        <Text className="text-blue-600 text-xl font-bold">×</Text>
                                    </TouchableOpacity>
                                </View>
                                {/* Current Password */}
                                <TextInput
                                    className="border border-gray-300 rounded-md p-3 mb-2 w-full"
                                    placeholder="Current Password"
                                    secureTextEntry
                                    value={currentPassword}
                                    onChangeText={setCurrentPassword}
                                />
                                {/* New Password */}
                                <TextInput
                                    className="border border-gray-300 rounded-md p-3 mb-2 w-full"
                                    placeholder="New Password"
                                    secureTextEntry
                                    value={newPassword}
                                    onChangeText={setNewPassword}
                                />
                                {/* Confirm Password */}
                                <TextInput
                                    className="border border-gray-300 rounded-md p-3 mb-2 w-full"
                                    placeholder="Confirm New Password"
                                    secureTextEntry
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                />
                                {passwordChangeError ? (
                                    <Text className="text-red-500 text-sm mb-2">{passwordChangeError}</Text>
                                ) : null}
                                {/* Change Password Button */}
                                <TouchableOpacity
                                    className="w-full bg-blue-500 rounded-md p-3 mb-2"
                                    onPress={async () => {
                                        if (!currentPassword || !newPassword || !confirmPassword) {
                                            setPasswordChangeError("All fields are required");
                                        } else if (newPassword !== confirmPassword) {
                                            setPasswordChangeError("Passwords do not match");
                                        } else {
                                            setPasswordChangeError('');
                                            try {
                                                if (onPasswordChange) {
                                                    await onPasswordChange(currentPassword, newPassword);
                                                    Alert.alert("Password changed successfully!");
                                                    setCurrentPassword('');
                                                    setNewPassword('');
                                                    setConfirmPassword('');
                                                    onClose();
                                                }
                                            } catch (err: any) {
                                                setPasswordChangeError(err.message || "Failed to change password. Try again.");
                                            }
                                        }
                                    }}>
                                    <Text className="text-white text-center font-semibold">Change Password</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback >
        </Modal >
    );
};

export default ChangePasswordModal;