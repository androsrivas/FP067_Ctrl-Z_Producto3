import { NavigationContainer, StackActions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import HeaderIconButton from './src/components/HeaderIconButton';
import DetalleScreen from './src/screens/DetalleScreen';
import InicioScreen from './src/screens/InicioScreen';
import MultimediaScreen from './src/screens/MultimediaScreen';
import { colors } from './src/theme';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Inicio"
          screenOptions={({ navigation, route }) => ({
            title: route.name,
            headerStyle: { backgroundColor: colors.primary },
            headerTintColor: colors.onPrimary,
            headerTitleStyle: { fontWeight: '700' },
            headerTitleAlign: 'center',
            headerShadowVisible: false,
            contentStyle: { backgroundColor: colors.background },
            headerBackVisible: false,
            headerLeft:
              route.name === 'Inicio'
                ? () => null
                : ({ tintColor }) => (
                    <HeaderIconButton
                      icon="chevron-back"
                      label="Volver atrás"
                      color={tintColor}
                      onPress={() => navigation.goBack()}
                    />
                  ),
            headerRight: ({ tintColor }) =>
              route.name === 'Inicio' ? null : (
                <HeaderIconButton
                  icon="home"
                  label="Ir al inicio"
                  color={tintColor}
                  onPress={() => navigation.dispatch(StackActions.popTo('Inicio'))}
                />
              ),
          })}
        >
          <Stack.Screen name="Inicio" options={{ title: 'EQUIPO BASKET' }} component={InicioScreen} />
          <Stack.Screen name="Detalle" options={{ title: 'Detalle' }} component={DetalleScreen} />
          <Stack.Screen
            name="Multimedia"
            options={{ title: 'Multimedia' }}
            component={MultimediaScreen}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
