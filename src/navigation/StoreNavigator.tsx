import React, { useEffect } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useRoute, useNavigation } from '@react-navigation/native';
import StoreDetailsScreen from '../screens/StoreDetailsScreen';
import CartScreen from '../screens/CartScreen';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';

const Tab = createBottomTabNavigator();

export default function StoreNavigator() {
    const route = useRoute<any>();
    const navigation = useNavigation();
    const { storeId } = route.params;
    const { setActiveStore } = useCart();

    useEffect(() => {
        if (storeId) {
            setActiveStore(storeId);
        }
    }, [storeId]);

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: any;
                    if (route.name === 'Inventory') {
                        iconName = focused ? 'grid' : 'grid-outline';
                    } else if (route.name === 'StoreCart') {
                        iconName = focused ? 'cart' : 'cart-outline';
                    }
                    return <Ionicons name={iconName} size={size} color={color} />;
                },
                tabBarActiveTintColor: '#4F46E5',
                tabBarInactiveTintColor: 'gray',
            })}
        >
            <Tab.Screen
                name="Inventory"
                component={StoreDetailsScreen}
                initialParams={{ storeId }}
            />
            <Tab.Screen
                name="StoreCart"
                component={CartScreen}
                options={{ title: 'Cart' }}
            />
        </Tab.Navigator>
    );
}
