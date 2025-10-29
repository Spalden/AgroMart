import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ActivityIndicator, View } from 'react-native';
import { AuthProvider, useAuth } from '../app/src/context/AuthContext';

import LoginScreen from '../app/src/screens/auth/LoginScreen';
import RegisterScreen from '../app/src/screens/auth/RegiterScreen';
import ProductListScreen from '../app/src/screens/auth/ProductListScreen';
import ProductDetailsScreen from '../app/src/screens/Buyer/productDetailsScreen';
import CartScreen from '../app/src/screens/Buyer/CartScreen';
import OrdersScreen from '../app/src/screens/shared/OrdersScreen';
import FarmerProductsScreen from '../app/src/screens/farmer/FarmerProductsScreen';
import AddProductScreen from '../app/src/screens/farmer/AddProductsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Buyer tabs
function BuyerTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Products" component={ProductListScreen} />
      <Tab.Screen name="Cart" component={CartScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
    </Tab.Navigator>
  );
}

// Farmer tabs
function FarmerTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="My Products" component={FarmerProductsScreen} />
      <Tab.Screen name="Add Product" component={AddProductScreen} />
      <Tab.Screen name="Orders" component={OrdersScreen} />
    </Tab.Navigator>
  );
}

// Root navigation flow
function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <Stack.Navigator>
      {!user ? (
        <>
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Register"
            component={RegisterScreen}
            options={{ headerShown: false }}
          />
        </>
      ) : user.role === 'FARMER' ? (
        <>
          <Stack.Screen
            name="Farmer"
            component={FarmerTabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
        </>
      ) : (
        <>
          <Stack.Screen
            name="Buyer"
            component={BuyerTabs}
            options={{ headerShown: false }}
          />
          <Stack.Screen name="ProductDetails" component={ProductDetailsScreen} />
        </>
      )}
    </Stack.Navigator>
  );
}

// App entry point
export default function App() {
  return (
    <AuthProvider>
      {/* <NavigationContainer> */}
        <RootNavigator />
      {/* </NavigationContainer> */}
    </AuthProvider>
  );
}
