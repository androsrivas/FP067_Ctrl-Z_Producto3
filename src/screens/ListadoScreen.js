import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const jugadores = [
  {
    id: '1',
    nombre: 'Álvaro Martín',
    posicion: 'Base',
    edad: 24,
    altura: '1,88 m',
  },
  {
    id: '2',
    nombre: 'Diego Navarro',
    posicion: 'Escolta',
    edad: 26,
    altura: '1,94 m',
  },
  {
    id: '3',
    nombre: 'Lucas Herrera',
    posicion: 'Alero',
    edad: 23,
    altura: '2,01 m',
  },
  {
    id: '4',
    nombre: 'Mateo Ruiz',
    posicion: 'Ala-pívot',
    edad: 27,
    altura: '2,06 m',
  },
  {
    id: '5',
    nombre: 'Pablo Torres',
    posicion: 'Pívot',
    edad: 25,
    altura: '2,12 m',
  },
];

export default function ListadoScreen({ navigation }) {
  const renderJugador = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.imagenPlaceholder} />

      <Text style={styles.nombre}>
        {item.nombre}
      </Text>

      <Text style={styles.posicion}>
        {item.posicion}
      </Text>

      <Text style={styles.info}>
        {item.edad} años · {item.altura}
      </Text>

      <TouchableOpacity
        style={styles.boton}
        onPress={() =>
          navigation.navigate('Detalle', {
            jugador: item,
          })
        }
      >
        <Text style={styles.textoBoton}>
          Ver detalle →
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Nuestra plantilla
      </Text>

      <FlatList
        data={jugadores}
        keyExtractor={(item) => item.id}
        renderItem={renderJugador}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 15,
  },

  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 20,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },

  imagenPlaceholder: {
    height: 120,
    backgroundColor: '#E2E8F0',
    borderRadius: 8,
    marginBottom: 10,
  },

  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  posicion: {
    color: '#F97316',
    marginTop: 5,
  },

  info: {
    color: '#64748B',
    marginTop: 5,
    marginBottom: 10,
  },

  boton: {
    backgroundColor: '#F97316',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },

  textoBoton: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});