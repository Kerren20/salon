// App.js
import * as React from 'react';
import { useState, useEffect } from 'react';
import { auth } from './services/firebaseConfig';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AppNavigator from './navigation/AppNavigator';
import AuthStack from './navigation/AuthStack';
import Welcome from './screens/Welcome';

const Stack = createStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    // Set up an auth state listener
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
    });
    
    // Clean up the listener when component unmounts
    return unsubscribe;
  }, []);
  
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {user ? (
          <Stack.Screen name="AppNavigator" component={AppNavigator} />
        ) : (
          <Stack.Screen name="AuthStack" component={AuthStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );}