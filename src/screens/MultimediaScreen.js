import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { getPlayer } from '../data/players';
import { colors } from '../theme';

export default function MultimediaScreen({ route }) {
  const player = getPlayer(route.params?.firebaseId);
  const nombre = player ? `${player.nombre} ${player.apellidos}` : 'Jugador';

  return (
    <View style={styles.screen}>
      <Text style={styles.kicker}>Jugada destacada</Text>
      <Text style={styles.name}>{nombre}</Text>
      {player ? <Text style={styles.meta}>{player.posicion}</Text> : null}

      <View style={styles.frame}>
        <Ionicons name="play-circle" size={64} color={colors.onPrimary} />
        <Text style={styles.frameText}>Reproductor de {nombre}</Text>
      </View>

      <Text style={styles.note}>
        Jugada destacada de {nombre}. Desde el menú puedes volver atrás o
        regresar al inicio.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  kicker: {
    color: colors.textSecondary,
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  name: {
    color: colors.primary,
    fontSize: 28,
    fontWeight: '700',
    marginTop: 6,
  },
  meta: {
    color: colors.textSecondary,
    fontSize: 16,
    marginTop: 4,
  },
  frame: {
    marginTop: 24,
    aspectRatio: 16 / 9,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    padding: 16,
  },
  frameText: {
    color: colors.onPrimary,
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  note: {
    color: colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 20,
  },
});
