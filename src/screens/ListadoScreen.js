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
    nombre: 'Álvaro Martínez',
    posicion: 'Base',
    edad: 24,
    altura: '1,88 m',
    dorsal: '07',
    nacionalidad: 'Española',
    puntos: 14.8,
    asistencias: 6.2,
    rebotes: 3.4
  },
  {
    id: '2',
    nombre: 'Diego Navarro',
    posicion: 'Escolta',
    edad: 26,
    altura: '1,94 m',
    dorsal: '11',
    nacionalidad: 'Española',
    puntos: 12.3,
    asistencias: 3.1,
    rebotes: 2.8
  },
  {
    id: '3',
    nombre: 'Lucas Herrera',
    posicion: 'Alero',
    edad: 23,
    altura: '2,01 m',
    dorsal: '15',
    nacionalidad: 'Española',
    puntos: 10.5,
    asistencias: 2.4,
    rebotes: 5.1
  },
  {
    id: '4',
    nombre: 'Mateo Ruiz',
    posicion: 'Ala-pívot',
    edad: 27,
    altura: '2,06 m',
    dorsal: '21',
    nacionalidad: 'Española',
    puntos: 16.1,
    asistencias: 1.8,
    rebotes: 8.4
  },
  {
    id: '5',
    nombre: 'Pablo Torres',
    posicion: 'Pívot',
    edad: 25,
    altura: '2,12 m',
    dorsal: '25',
    nacionalidad: 'Española',
    puntos: 11,
    asistencias: 1.2,
    rebotes: 9.7
  },
  {
    id: '6',
    nombre: 'hugo Castillo',
    posicion: 'Base',
    edad: 21,
    altura: '1,84 m',
    dorsal: '3',
    nacionalidad: 'Española',
    puntos: 8.6,
    asistencias: 4.9,
    rebotes: 2.1
  },
  {
  id: '7',
  nombre: 'Marc Vidal',
  posicion: 'Escolta',
  edad: 27,
  altura: '1,96 m',
  dorsal: '9',
  nacionalidad: 'Española',
  puntos: 13.7,
  asistencias: 2.6,
  rebotes: 3.2
  },
  {
  id: '8',
  nombre: 'Thomas Dubois',
  posicion: 'Alero',
  edad: 29,
  altura: '2,03 m',
  dorsal: '18',
  nacionalidad: 'Francesa',
  puntos: 11.9,
  asistencias: 2.9,
  rebotes: 5.6
  },
  {
  id: '9',
  nombre: 'Andrés Molina',
  posicion: 'Ala-pívot',
  edad: 25,
  altura: '2,05 m',
  dorsal: '22',
  nacionalidad: 'Argentina',
  puntos: 9.4,
  asistencias: 1.5,
  rebotes: 7.2
  },
  {
  id: '10',
  nombre: 'Nikola Petrovic',
  posicion: 'Pívot',
  edad: 30,
  altura: '2,15 m',
  dorsal: '41',
  nacionalidad: 'Serbia',
  puntos: 12.8,
  asistencias: 2,
  rebotes: 10.3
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