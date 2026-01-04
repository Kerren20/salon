// AppNavigator.js
import React from 'react';
import { Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import Ionicons from '@expo/vector-icons/Ionicons';

// Import your screen components
import HomeScreen from '../screens/HomeScreen';
import BookingScreen from '../screens/BookingScreen';
import StylistProfile from '../screens/StylistProfile';
import AdminDashboard from '../screens/AdminDashboard';
import Message from '../screens/Message';
import Logout from '../screens/Logout';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    
    <Tab.Navigator
        initialRouteName="Home"            // 1. Set Home as the initial screen
        tabBarOptions={{
             // 3. Set the backgroundcolor to gray
            activeTintColor: 'purple',
            inactiveTintColor: 'gray',

        }}
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor:'#EFEBFA'
          },
          headerShown: false,
        }}
      >
     <Tab.Screen
  name="Home"
  component={HomeScreen}
  options={{
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="home" color='purple' size={size} />
    ),
    headerShown: false,
  }}
/>
        <Tab.Screen
          name="Booking"
          component={BookingScreen}
          options={{ title: 'Book Appointment' ,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar" color='purple' size={size} />
          ),
          headerShown: false,
          }}
        />
        <Tab.Screen
          name="Message"
          component={Message}
          options={{ title: 'Message' ,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="chatbubbles" color='purple' size={size} />
          ),
          headerShown: false,
          }}
        />
        <Tab.Screen
          name="AdminDashboard"
          component={AdminDashboard}
          options={{ title: 'Admin Dashboard',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="settings" color='purple' size={size} />
            )
           }}
        />
        <Tab.Screen
          name="Logout"
          component={Logout}
          options={{ title: 'Profile' ,
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="person-circle-sharp" size={24} color="purple" />
            )
          }}
        />
        
      </Tab.Navigator>

      
  );
}
