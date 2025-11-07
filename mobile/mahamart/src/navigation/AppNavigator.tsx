import React from 'react';
import { NavigationContainer, DefaultTheme, Theme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors } from '../theme';
import { useAppState } from '../store/AppState';
import LoginScreen from '../screens/auth/LoginScreen';
import OtpScreen from '../screens/auth/OtpScreen';
import SignupScreen from '../screens/auth/SignupScreen';
import HomeScreen from '../screens/HomeScreen';
import CartScreen from '../screens/cart/CartScreen';
import OrdersScreen from '../screens/orders/OrdersScreen';
import AddressScreen from '../screens/address/AddressScreen';
import ProductsScreen from '../screens/ProductsScreen';
import ProductDetailsScreen from '../screens/ProductDetailsScreen';
import CategoryScreen from '../screens/CategoryScreen';
import PaymentMethodScreen from '../screens/payment/PaymentMethodScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';

const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();

const navTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.backgroundCream,
    primary: colors.leafGreen,
    card: '#fff',
    text: '#222',
    border: '#eee',
    notification: colors.goldenWheat
  }
};

function MainTabs() {
  return (
    <Tabs.Navigator screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: colors.leafGreen
    }}>
      <Tabs.Screen name="Home" component={HomeScreen} options={{
        tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="home-outline" color={color} size={size} />
      }} />
      <Tabs.Screen name="Cart" component={CartScreen} options={{
        tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="cart-outline" color={color} size={size} />
      }} />
      <Tabs.Screen name="Orders" component={OrdersScreen} options={{
        tabBarIcon: ({ color, size }) => <MaterialCommunityIcons name="history" color={color} size={size} />
      }} />
    </Tabs.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator>
        <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
        <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} options={{ title: 'Product' }} />
        <Stack.Screen name="Category" component={CategoryScreen} options={{ title: 'Category' }} />
        <Stack.Screen name="Payment" component={PaymentMethodScreen} options={{ title: 'Payment' }} />
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Signup" component={SignupScreen} options={{ title: 'Sign Up' }} />
        <Stack.Screen name="OTP" component={OtpScreen} options={{ title: 'Verify OTP' }} />
        <Stack.Screen name="Address" component={AddressScreen} options={{ title: 'Address' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
