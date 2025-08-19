import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    const loadProfile = async () => {
      const stored = await AsyncStorage.getItem('profile');
      if (stored) setProfile(JSON.parse(stored));
    };
    loadProfile();
  }, []);

  const saveProfile = async (data) => {
    setProfile(data);
    await AsyncStorage.setItem('profile', JSON.stringify(data));
  };

  const logout = async () => {
    await AsyncStorage.removeItem('profile');
    setProfile({});
  };

  return (
    <AppContext.Provider value={{ profile, saveProfile, logout }}>
      {children}
    </AppContext.Provider>
  );
};