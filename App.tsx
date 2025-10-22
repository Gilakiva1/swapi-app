import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PersonScreen from './src/screens/Person';
import VehiclesScreen from './src/screens/Vehicles';

export type RootStackParamList = {
  Person: undefined;
  Vehicles: { vehiclesUrls: string[] };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const App = () => {
  
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Person">
        <Stack.Screen
          name="Person"
          component={PersonScreen}
          options={{ title: 'Luke Skywalker' }}
        />
        <Stack.Screen
          name="Vehicles"
          component={VehiclesScreen}
          options={{ title: 'Vehicles' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
