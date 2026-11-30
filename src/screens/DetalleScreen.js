import { View, Text, Button } from 'react-native';

export default function DetalleScreen({ navigation }) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <Text>Pantalla de detalle</Text>

      <Button
        title="Ir a multimedia"
        onPress={() => navigation.navigate('Multimedia')}
      />
    </View>
  );
}