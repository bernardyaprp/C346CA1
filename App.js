import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './Home';
import Add from './Add';
import Edit from './Edit';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen
              name="Home"
              component={Home}
              options={{ title: 'Income & Expense Manager' }}
          />
          <Stack.Screen
              name="Add"
              component={Add}
              options={{ title: 'Add Transaction' }}
          />
          <Stack.Screen
              name="Edit"
              component={Edit}
              options={{ title: 'Edit Transaction' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
  );
}
