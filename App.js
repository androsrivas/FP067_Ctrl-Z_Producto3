import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import ListadoScreen from './src/screens/ListadoScreen';
import DetalleScreen from './src/screens/DetalleScreen';
import MultimediaScreen from './src/screens/MultimediaScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Listado"
          component={ListadoScreen}
        />

        <Stack.Screen
          name="Detalle"
          component={DetalleScreen}
        />

        <Stack.Screen
          name="Multimedia"
          component={MultimediaScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}