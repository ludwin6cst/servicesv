import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import OptionsScreens from './screens/OptionsScreens';
import ProviderWizardStep1 from './screens/ProviderWizardStep1';
import ProviderWizardStep2 from './screens/ProviderWizardStep2';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ProviderScreen from './screens/ProviderScreen';
import ProviderWizardStep3 from './screens/ProviderWizardStep3';
import ProviderDashboard from './screens/ProviderDashboard';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName='HomeScreen'>
        <Stack.Screen name='HomeScreen' component={HomeScreen} options={{ headerShown: false }} />
        <Stack.Screen name='LoginScreen' component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name='RegisterScreen' component={RegisterScreen} options={{ headerShown: false }} />
        <Stack.Screen name='OptionsScreens' component={OptionsScreens} options={{ headerShown: false }} />
        <Stack.Screen name='ProviderWizardStep1' component={ProviderWizardStep1} options={{ headerShown: false }} />
        <Stack.Screen name='ProviderWizardStep2' component={ProviderWizardStep2} options={{ headerShown: false }} />
        <Stack.Screen name='ProviderWizardStep3' component={ProviderWizardStep3} options={{ headerShown: false }} />
        <Stack.Screen name='ProviderScreen' component={ProviderScreen} options={{ headerShown: false }} />
        <Stack.Screen name='ProviderDashboard' component={ProviderDashboard} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
