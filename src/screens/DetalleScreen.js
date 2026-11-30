import { View, Text, StyleSheet } from 'react-native';

export default function DetalleScreen({ route }) {
  const { jugador } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        {jugador.nombre}
      </Text>

      <Text style={styles.posicion}>
        {jugador.posicion}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Edad
        </Text>

        <Text style={styles.valor}>
          {jugador.edad} años
        </Text>

        <Text style={styles.label}>
          Altura
        </Text>

        <Text style={styles.valor}>
          {jugador.altura}
        </Text>

        <Text style={styles.label}>
          Nacionalidad
        </Text>

        <Text style={styles.valor}>
          Española
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  posicion: {
    color: '#F97316',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  label: {
    color: '#64748B',
    marginTop: 10,
  },

  valor: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },
});