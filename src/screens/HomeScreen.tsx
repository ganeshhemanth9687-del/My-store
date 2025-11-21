import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, TextInput, ActivityIndicator, SafeAreaView } from 'react-native';
import { Store } from '../types';
import { StoreService } from '../services/StoreService';
import { LocationService } from '../services/LocationService';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
    const [stores, setStores] = useState<Store[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const navigation = useNavigation<any>();

    useEffect(() => {
        loadStores();
    }, []);

    const loadStores = async () => {
        setLoading(true);
        const location = await LocationService.getCurrentLocation();
        const { data } = await StoreService.getNearbyStores(location.latitude, location.longitude);
        if (data) setStores(data);
        setLoading(false);
    };

    const filteredStores = stores.filter(store =>
        store.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const renderStore = ({ item }: { item: Store }) => (
        <TouchableOpacity
            style={styles.storeCard}
            onPress={() => navigation.navigate('StoreNavigator', { storeId: item.id })}
        >
            <Image source={{ uri: item.image_url }} style={styles.storeImage} />
            <View style={styles.storeInfo}>
                <View style={styles.storeHeader}>
                    <Text style={styles.storeName}>{item.name}</Text>
                    <View style={styles.ratingContainer}>
                        <Ionicons name="star" size={14} color="#FBBF24" />
                        <Text style={styles.ratingText}>4.8</Text>
                    </View>
                </View>
                <Text style={styles.storeAddress}>{item.address}</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color="#6B7280" style={styles.searchIcon} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search stores..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
            </View>

            {loading ? (
                <ActivityIndicator size="large" color="#4F46E5" style={{ marginTop: 20 }} />
            ) : (
                <FlatList
                    data={filteredStores}
                    renderItem={renderStore}
                    keyExtractor={item => item.id}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                />
            )}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F9FAFB' },
    searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', margin: 16, borderRadius: 12, paddingHorizontal: 12, height: 48, borderWidth: 1, borderColor: '#E5E7EB' },
    searchIcon: { marginRight: 8 },
    searchInput: { flex: 1, fontSize: 16, color: '#111827' },
    listContent: { paddingHorizontal: 16, paddingBottom: 20 },
    storeCard: { backgroundColor: 'white', borderRadius: 16, marginBottom: 20, overflow: 'hidden', shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 2 },
    storeImage: { width: '100%', height: 180 },
    storeInfo: { padding: 16 },
    storeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
    storeName: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
    storeAddress: { fontSize: 14, color: '#6B7280' },
    ratingContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FEF3C7', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12 },
    ratingText: { fontSize: 12, fontWeight: 'bold', color: '#D97706', marginLeft: 4 },
});
