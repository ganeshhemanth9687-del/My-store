import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Image } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
    const { session, signOut, userProfile } = useAuth();
    const user = session?.user;

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.profileCard}>
                    <View style={styles.avatarContainer}>
                        <Ionicons name="person-circle-outline" size={80} color="#4F46E5" />
                    </View>
                    <Text style={styles.name}>{userProfile?.name || 'User'}</Text>
                    <Text style={styles.email}>{user?.email}</Text>

                    <View style={styles.infoContainer}>
                        <View style={styles.infoRow}>
                            <Ionicons name="location-outline" size={20} color="#6B7280" />
                            <Text style={styles.infoText}>{userProfile?.address || 'No address set'}</Text>
                        </View>
                        <View style={styles.infoRow}>
                            <Ionicons name="call-outline" size={20} color="#6B7280" />
                            <Text style={styles.infoText}>{userProfile?.phone || 'No phone set'}</Text>
                        </View>
                    </View>
                </View>

                <TouchableOpacity style={styles.signOutButton} onPress={signOut}>
                    <Ionicons name="log-out-outline" size={24} color="#EF4444" />
                    <Text style={styles.signOutText}>Sign Out</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F9FAFB' },
    content: { padding: 20, flex: 1 },
    profileCard: { backgroundColor: 'white', padding: 24, borderRadius: 16, alignItems: 'center', marginBottom: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
    avatarContainer: { marginBottom: 16 },
    name: { fontSize: 24, fontWeight: 'bold', color: '#111827', marginBottom: 4 },
    email: { fontSize: 16, color: '#6B7280', marginBottom: 24 },
    infoContainer: { width: '100%', gap: 12 },
    infoRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#F3F4F6' },
    infoText: { fontSize: 16, color: '#374151', flex: 1 },
    signOutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#FEF2F2', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#FEE2E2' },
    signOutText: { color: '#EF4444', fontSize: 16, fontWeight: '600', marginLeft: 8 },
});
