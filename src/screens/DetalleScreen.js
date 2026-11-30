import { View, Text, StyleSheet } from 'react-native';

export default function DetalleScreen({ route }) {
  const { jugador } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.avatar} />

        <Text style={styles.dorsal}>
          DORSAL {jugador.dorsal}
        </Text>

        <Text style={styles.nombre}>
          {jugador.nombre}
        </Text>

        <Text style={styles.posicion}>
          {jugador.posicion}
        </Text>

        <View style={styles.separador} />

        <View style={styles.grid}>
          <View>
            <Text style={styles.label}>Edad</Text>
            <Text style={styles.valor}>
              {jugador.edad} años
            </Text>
          </View>

          <View>
            <Text style={styles.label}>Altura</Text>
            <Text style={styles.valor}>
              {jugador.altura}
            </Text>
          </View>

          <View>
            <Text style={styles.label}>Nacionalidad</Text>
            <Text style={styles.valor}>
              {jugador.nacionalidad}
            </Text>
          </View>
        </View>

        <View style={styles.separador} />

        <Text style={styles.tituloBloque}>
          Promedios por partido
        </Text>

        <View style={styles.estadisticas}>
          <View style={styles.stat}>
            <Text style={styles.numero}>
              {jugador.puntos}
            </Text>
            <Text style={styles.label}>Puntos</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.numero}>
              {jugador.asistencias}
            </Text>
            <Text style={styles.label}>Asistencias</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.numero}>
              {jugador.rebotes}
            </Text>
            <Text style={styles.label}>Rebotes</Text>
          </View>
        </View>

        <View style={styles.separador} />

        <Text style={styles.bio}>
          Jugador destacado del primer equipo.
          Especialista en dirección de juego y toma de decisiones.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 15,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 20,
  },

  avatar: {
    width: 90,
    height: 90,
    backgroundColor: '#E2E8F0',
    borderRadius: 8,
    alignSelf: 'center',
    marginBottom: 15,
  },

  dorsal: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 12,
  },

  nombre: {
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#0F172A',
  },

  posicion: {
    textAlign: 'center',
    color: '#F97316',
    marginBottom: 10,
  },

  separador: {
    height: 1,
    backgroundColor: '#E2E8F0',
    marginVertical: 15,
  },

  grid: {
    gap: 10,
  },

  label: {
    color: '#64748B',
    fontSize: 12,
  },

  valor: {
    color: '#1E293B',
    fontWeight: 'bold',
    fontSize: 16,
  },

  tituloBloque: {
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 10,
  },

  estadisticas: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },

  stat: {
    alignItems: 'center',
  },

  numero: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
  },

  bio: {
    color: '#64748B',
    lineHeight: 22,
  },
});