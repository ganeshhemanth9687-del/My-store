import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function OnboardingScreen() {
    const { updateProfile } = useAuth();
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [phone, setPhone] = useState('');

    const handleSubmit = () => {
        if (!name || !address || !phone) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }
        updateProfile({ name, address, phone });
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Welcome!</Text>
                <Text style={styles.subtitle}>Please complete your profile to continue.</Text>

                <View style={styles.form}>
                    <Text style={styles.label}>Full Name</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="John Doe"
                        value={name}
                        onChangeText={setName}
                    />

                    <Text style={styles.label}>Delivery Address</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="123 Main St, City"
                        value={address}
                        onChangeText={setAddress}
                        multiline
                    />

                    <Text style={styles.label}>Phone Number</Text>
                    <TextInput
                        style={styles.input}
                        placeholder="+1 234 567 8900"
                        value={phone}
                        onChangeText={setPhone}
                        keyboardType="phone-pad"
                    />

                    <TouchableOpacity style={styles.button} onPress={handleSubmit}>
                        <Text style={styles.buttonText}>Save & Continue</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.button, styles.skipButton]} onPress={() => updateProfile({ name: 'Test User', address: '123 Test St', phone: '000-000-0000' })}>
                        <Text style={[styles.buttonText, styles.skipButtonText]}>Skip for Testing</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: 'white' },
    content: { flex: 1, padding: 24, justifyContent: 'center' },
    title: { fontSize: 32, fontWeight: 'bold', color: '#111827', marginBottom: 8 },
    subtitle: { fontSize: 16, color: '#6B7280', marginBottom: 32 },
    form: { gap: 16 },
    label: { fontSize: 14, fontWeight: '600', color: '#374151', marginBottom: 4 },
    input: { borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 8, padding: 12, fontSize: 16, color: '#111827', marginBottom: 16 },
    button: { backgroundColor: '#4F46E5', padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 16 },
    buttonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
    skipButton: { backgroundColor: 'transparent', borderWidth: 1, borderColor: '#E5E7EB', marginTop: 12 },
    skipButtonText: { color: '#6B7280' },
});
