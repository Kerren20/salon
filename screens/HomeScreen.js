// HomeScreen.js
import React from 'react';
import { createStackNavigator } from '@react-navigation/stack'

import HomeList from './HomeList';
import StylistsDetail from './StylistsDetail';

const Stack = createStackNavigator();

export default function HomeScreen() {
  return (
    <Stack.Navigator
      initialRouteName="HomeList"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen
        name="HomeList"
        component={HomeList}
      />
      <Stack.Screen
        name="StylistsDetail"
        component={StylistsDetail}
        options={{
          headerShown: true,
          title: 'Stylist Details',
          headerBackTitle: 'Back',
        }}
      />
    </Stack.Navigator>
  );
}
<Stack.Screen
  name="StylistsDetail"
  component={StylistsDetail}
  options={{
    headerShown: true,
    title: 'Stylist Details',
    headerBackTitle: 'Back',
  }}
/>
