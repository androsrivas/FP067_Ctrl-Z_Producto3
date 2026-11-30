import { View, Text, Button } from 'react-native';

export default function ListadoScreen({ navigation }) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <Text>Pantalla de listado</Text>

      <Button
        title="Ir a detalle"
        onPress={() => navigation.navigate('Detalle')}
      />
    </View>
  );
}