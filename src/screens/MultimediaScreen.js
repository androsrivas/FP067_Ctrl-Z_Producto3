
import { View, Text, StyleSheet, Pressable, ScrollView } from 'react-native';
import { VideoView, useVideoPlayer } from 'expo-video';
import { useEvent } from 'expo';

export default function MultimediaScreen({ route }) {
  const { jugador } = route.params;

  const player = useVideoPlayer(jugador.videoUrl, (player) => {
    player.loop = false;
  });

  const { isPlaying } = useEvent(player, 'playingChange', {
    isPlaying: player.playing,
  });

  const alternarReproduccion = () => {
    if (isPlaying) {
      player.pause();
    } else {
      player.play();
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contenido}
    >
      <Text style={styles.titulo}>En la cancha</Text>

      <VideoView
        style={styles.videoContainer}
        player={player}
        allowsFullscreen
        allowsPictureInPicture
        nativeControls={false}
      />

      <View style={styles.controles}>
        <Pressable
          style={styles.boton}
          onPress={() => player.seekBy(-10)}
          accessibilityLabel="Retroceder 10 segundos"
        >
          <Text style={styles.icono}>↶</Text>
          <Text style={styles.etiqueta}>10 s</Text>
        </Pressable>

        <Pressable
          style={styles.boton}
          onPress={alternarReproduccion}
          accessibilityLabel={isPlaying ? 'Pausar' : 'Reproducir'}
        >
          <Text style={styles.icono}>
            {isPlaying ? 'Ⅱ' : '▶'}
          </Text>
        </Pressable>

        <Pressable
          style={styles.boton}
          onPress={() => player.seekBy(10)}
          accessibilityLabel="Avanzar 10 segundos"
        >
          <Text style={styles.icono}>↷</Text>
          <Text style={styles.etiqueta}>10 s</Text>
        </Pressable>

        <Pressable
          style={styles.boton}
          onPress={() => player.replay()}
          accessibilityLabel="Reiniciar vídeo"
        >
          <Text style={styles.icono}>↻</Text>
        </Pressable>
      </View>

      <Text style={styles.nombre}>{jugador.nombre}</Text>

      <Text style={styles.descripcion}>
        {jugador.biografia}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  contenido: {
    padding: 20,
    paddingBottom: 40,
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
    backgroundColor: '#0F172A',
  },
  controles: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 28,
  },
  boton: {
    backgroundColor: '#F97316',
    width: 64,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icono: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: 'bold',
  },
  etiqueta: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },
  nombre: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 10,
  },
  descripcion: {
    color: '#64748B',
    fontSize: 15,
    lineHeight: 22,
  },
});
