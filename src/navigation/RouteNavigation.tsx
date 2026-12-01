import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Onboarding from '../screens/Onboarding';
import ProfileSetup from '../screens/ProfileSetup';
import BottomTabNavigation from './BottomTabNavigation';

type RootStackParamList = {
  Onboarding: undefined;
  ProfileSetup: undefined;
 BottomTabNavigation: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RouteNavigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        <Stack.Screen name="Onboarding">
          {({ navigation }) => (
            <Onboarding onFinish={() => navigation.navigate('ProfileSetup')} />
          )}
        </Stack.Screen>
        <Stack.Screen name="ProfileSetup"  options={{ title: 'Salut' }}>
          {({ navigation }) => (
            <ProfileSetup
              onSubmit={profile => {
                console.log(profile);
                navigation.replace('BottomTabNavigation');
              }}
            />
          )}
        </Stack.Screen>
        <Stack.Screen
          name="BottomTabNavigation"
          component={BottomTabNavigation}
          options={{ headerShown: false }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}


