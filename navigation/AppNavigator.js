import React, { useContext } from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import OnBoardingScreen from '../screens/OnBoardingScreen';
import { AppContext } from '../context/Appcontext';
import Header from '../components/Header';

const Stack = createStackNavigator();

export default function AppNavigator() {
  const { profile } = useContext(AppContext);
  const isNewUser = !profile?.name;

  return (
    <Stack.Navigator>
      {isNewUser ? (
        <Stack.Screen
          name="OnBoarding"
          component={OnBoardingScreen}
          options={{ headerShown: false }}
        />
      ) : (
        <>
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={({ navigation }) => ({
              header: () => (
                <Header
                  onProfilePress={() => navigation.navigate('Profile')}
                />
              ),
            })}
          />
          <Stack.Screen name="Profile" component={ProfileScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}
