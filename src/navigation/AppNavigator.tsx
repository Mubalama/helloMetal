import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import HomePage from '../pages/homePage';
import ImagePage from '../pages/imagePage';



// create a stack navigator for the app
const Stack = createStackNavigator();

export default function AppNavigator() {
  return (
    // We define the screens for the stack navigator
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen 
        name="Home" 
        component={HomePage} 
        options={{ headerLeft: () => null }}
      />
      <Stack.Screen name="Image" component={ImagePage} />
    </Stack.Navigator>
  );
}