import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ListadoScreen from './src/screens/ListadoScreen';
import DetalleScreen from './src/screens/DetalleScreen';
import MultimediaScreen from './src/screens/MultimediaScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#0F172A',
          },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          headerBackTitleVisible: false,
        }}
      >
        <Stack.Screen
          name="Listado"
          component={ListadoScreen}
          options={{
            title: 'Nuestra plantilla',
          }}
        />

        <Stack.Screen
          name="Detalle"
          component={DetalleScreen}
          options={{
            title: 'Detalle del jugador',
          }}
        />

        <Stack.Screen
          name="Multimedia"
          component={MultimediaScreen}
          options={{
            title: 'En la cancha',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}