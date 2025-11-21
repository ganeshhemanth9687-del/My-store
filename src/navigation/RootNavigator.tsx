import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/LoginScreen';
import MainNavigator from './MainNavigator';
import StoreNavigator from './StoreNavigator';
import OnboardingScreen from '../screens/OnboardingScreen';
import { ActivityIndicator, View } from 'react-native';

const Stack = createNativeStackNavigator();

function AuthenticatedStack() {
    const { userProfile } = useAuth();

    if (!userProfile) {
        return <OnboardingScreen />;
    }

    return (
        <Stack.Navigator>
            <Stack.Screen
                name="MainTabs"
                component={MainNavigator}
                options={{ headerShown: false }}
            />
            <Stack.Screen
                name="StoreNavigator"
                component={StoreNavigator}
                options={{
                    title: 'Store',
                    headerShown: true,
                    headerBackTitle: 'Back'
                }}
            />
        </Stack.Navigator>
    );
}

export default function RootNavigator() {
    const { session, loading } = useAuth();

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#4F46E5" />
            </View>
        );
    }

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {session ? (
                    <Stack.Screen name="App" component={AuthenticatedStack} />
                ) : (
                    <Stack.Screen name="Auth" component={LoginScreen} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}
