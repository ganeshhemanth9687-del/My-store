import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ActivityIndicator, SafeAreaView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Store, Product } from '../types';
import { StoreService } from '../services/StoreService';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';

export default function StoreDetailsScreen() {
    const route = useRoute<any>();
    const navigation = useNavigation();
    const { storeId } = route.params;
    const [store, setStore] = useState<Store | null>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const { addToCart, decrementItem, items } = useCart();

    useEffect(() => {
        loadData();
    }, [storeId]);

    const loadData = async () => {
        setLoading(true);
        const [storeData, productsData] = await Promise.all([
            StoreService.getStoreById(storeId),
            StoreService.getStoreInventory(storeId)
        ]);
        if (storeData.data) setStore(storeData.data);
        if (productsData.data) setProducts(productsData.data);
        setLoading(false);
    };

    const getQuantity = (productId: string) => {
        return items.find(item => item.id === productId)?.quantity || 0;
    };

    const renderProduct = ({ item }: { item: Product }) => {
        const quantity = getQuantity(item.id);

        return (
            <View style={styles.productCard}>
                <Image source={{ uri: item.image_url }} style={styles.productImage} />
                <View style={styles.productInfo}>
                    <Text style={styles.productName} numberOfLines={1}>{item.name}</Text>
                    <Text style={styles.productDesc} numberOfLines={2}>{item.description}</Text>
                    <View style={styles.priceRow}>
                        <Text style={styles.productPrice}>${item.price.toFixed(2)}</Text>
                    </View>

                    {quantity === 0 ? (
                        <TouchableOpacity style={styles.addButton} onPress={() => addToCart(item)}>
                            <Text style={styles.addButtonText}>Add</Text>
                        </TouchableOpacity>
                    ) : (
                        <View style={styles.counterContainer}>
                            <TouchableOpacity style={styles.counterButton} onPress={() => decrementItem(item.id)}>
                                <Ionicons name="remove" size={16} color="white" />
                            </TouchableOpacity>
                            <Text style={styles.counterText}>{quantity}</Text>
                            <TouchableOpacity style={styles.counterButton} onPress={() => addToCart(item)}>
                                <Ionicons name="add" size={16} color="white" />
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </View>
        );
    };

    if (loading || !store) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#4F46E5" />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#111827" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{store.name}</Text>
                <View style={{ width: 24 }} />
            </View>

            <FlatList
                data={products}
                renderItem={renderProduct}
                keyExtractor={item => item.id}
                numColumns={2}
                columnWrapperStyle={styles.columnWrapper}
                contentContainerStyle={styles.listContent}
                ListHeaderComponent={() => (
                    <View style={styles.storeHeader}>
                        <Image source={{ uri: store.image_url }} style={styles.storeBanner} />
                        <View style={styles.storeDetails}>
                            <Text style={styles.storeAddress}>{store.address}</Text>
                        </View>
                    </View>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F9FAFB' },
    loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16, backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
    backButton: { padding: 4 },
    headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#111827' },
    listContent: { paddingBottom: 20 },
    columnWrapper: { justifyContent: 'space-between', paddingHorizontal: 16 },
    storeHeader: { marginBottom: 20 },
    storeBanner: { width: '100%', height: 200 },
    storeDetails: { padding: 16, backgroundColor: 'white' },
    storeAddress: { fontSize: 16, color: '#6B7280' },
    productCard: { backgroundColor: 'white', borderRadius: 12, overflow: 'hidden', marginBottom: 16, width: '48%', shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
    productImage: { width: '100%', height: 120 },
    productInfo: { padding: 12 },
    productName: { fontSize: 16, fontWeight: '600', color: '#111827', marginBottom: 4 },
    productDesc: { fontSize: 13, color: '#6B7280', marginBottom: 8, height: 36 },
    priceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
    productPrice: { fontSize: 16, fontWeight: 'bold', color: '#4F46E5' },
    addButton: { backgroundColor: '#4F46E5', paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
    addButtonText: { color: 'white', fontSize: 14, fontWeight: '600' },
    counterContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F3F4F6', borderRadius: 8, padding: 4 },
    counterButton: { backgroundColor: '#4F46E5', width: 28, height: 28, borderRadius: 6, alignItems: 'center', justifyContent: 'center' },
    counterText: { fontSize: 16, fontWeight: '600', color: '#111827' },
});
