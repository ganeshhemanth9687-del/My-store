import React, { createContext, useState, useEffect, useContext } from 'react';
import { Session } from '@supabase/supabase-js';
import { supabase } from '../services/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';

type UserProfile = {
    name: string;
    address: string;
    phone: string;
};

type AuthContextType = {
    session: Session | null;
    loading: boolean;
    userProfile: UserProfile | null;
    updateProfile: (profile: UserProfile) => void;
    signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
    session: null,
    loading: true,
    userProfile: null,
    updateProfile: () => { },
    signOut: async () => { }
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

    useEffect(() => {
        // Load session
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
        });

        // Load profile
        loadProfile();

        return () => subscription.unsubscribe();
    }, []);

    const loadProfile = async () => {
        try {
            const savedProfile = await AsyncStorage.getItem('userProfile');
            if (savedProfile) {
                setUserProfile(JSON.parse(savedProfile));
            }
        } catch (e) {
            console.error('Failed to load profile', e);
        } finally {
            setLoading(false);
        }
    };

    const updateProfile = async (profile: UserProfile) => {
        setUserProfile(profile);
        try {
            await AsyncStorage.setItem('userProfile', JSON.stringify(profile));
        } catch (e) {
            console.error('Failed to save profile', e);
        }
    };

    const signOut = async () => {
        await supabase.auth.signOut();
        setUserProfile(null);
        await AsyncStorage.removeItem('userProfile');
    };

    return (
        <AuthContext.Provider value={{ session, loading, userProfile, updateProfile, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
