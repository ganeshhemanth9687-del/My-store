import * as Location from 'expo-location';

export const LocationService = {
    async getCurrentLocation() {
        try {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                console.log('Permission to access location was denied');
                return { latitude: 37.78825, longitude: -122.4324 }; // Default SF
            }

            const location = await Location.getCurrentPositionAsync({});
            return {
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
            };
        } catch (error) {
            console.warn('Error getting location', error);
            return { latitude: 37.78825, longitude: -122.4324 };
        }
    }
};
