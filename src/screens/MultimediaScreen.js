import { View, Text, StyleSheet } from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';

export default function MultimediaScreen({ route }) {

  const { jugador } = route.params;
  const player = useVideoPlayer(
  jugador.videoUrl,
  player => {
    player.loop = false;
  }
);

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>
        En la cancha
      </Text>

      <VideoView
      style={styles.videoContainer}
      player={player}
      allowsFullscreen
      allowsPictureInPicture
      />

      <Text style={styles.nombre}>
        {jugador.nombre}
      </Text>

      <Text style={styles.descripcion}>
        {jugador.biografia}
      </Text>

      <Text style={styles.videoUrl}>
        {jugador.videoUrl}
      </Text>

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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 20,
  },

  videoContainer: {
  width: '100%',
  height: 220,
  borderRadius: 10,
  marginBottom: 20,
},

  play: {
    fontSize: 50,
    color: '#F97316',
  },

  nombre: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 10,
  },

  descripcion: {
    color: '#64748B',
    marginBottom: 20,
  },

  videoUrl: {
    fontSize: 12,
    color: '#94A3B8',
  }

});