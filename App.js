// App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './Components/Screens/HomeScreen';
import OrderDetailScreen from './Components/Screens/OrderDetailsScreen';
import OrderHistoryScreen from './Components/Screens/OrderHistoryScreen';
import SplashScreen from './Components/Screens/SplashScreen';
import NameEntryScreen from './Components/Screens/NameEntryScreen';
import SingleOrderDetailScreen from './Components/Screens/SingleOrderDetailScreen';
import CompletedOrdersScreen from './Components/Screens/CompletedOrdersScreen';


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SplashScreen" 
        screenOptions={{ headerShown: false }} 
      >
        <Stack.Screen name="SplashScreen" component={SplashScreen} />
        <Stack.Screen name="NameEntryScreen" component={NameEntryScreen} />
        <Stack.Screen name="KOT" component={HomeScreen} />
        <Stack.Screen name="OrderDetail" component={OrderDetailScreen} />
        <Stack.Screen name="OrderHistoryScreen" component={OrderHistoryScreen} />
         <Stack.Screen name="SingleOrderDetailScreen" component={SingleOrderDetailScreen} />
                  <Stack.Screen name="CompletedOrdersScreen" component={CompletedOrdersScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
