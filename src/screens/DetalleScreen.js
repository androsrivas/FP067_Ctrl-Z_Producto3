import { Pressable, StyleSheet, Text, View } from 'react-native';

import { getPlayer } from '../data/players';
import { colors } from '../theme';

export default function DetalleScreen({ navigation, route }) {
  const player = getPlayer(route.params?.firebaseId);

  if (!player) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>
          No se ha encontrado el jugador. Vuelve al listado para elegir uno.
        </Text>
      </View>
    );
  }

  const datos = [
    { label: 'Dorsal', value: String(player.dorsal) },
    { label: 'Posición', value: player.posicion },
    { label: 'Edad', value: `${player.edad} años` },
    { label: 'Altura', value: `${player.altura} m` },
  ];

  return (
    <View style={styles.screen}>
      <Text style={styles.kicker}>Ficha del jugador</Text>
      <Text style={styles.name}>
        {player.nombre} {player.apellidos}
      </Text>
      <Text style={styles.position}>{player.posicion} · Primer equipo</Text>

      <View style={styles.grid}>
        {datos.map((dato) => (
          <View key={dato.label} style={styles.cell}>
            <Text style={styles.cellLabel}>{dato.label}</Text>
            <Text style={styles.cellValue}>{dato.value}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.bio}>{player.biografia}</Text>

      <Pressable
        style={styles.zone}
        onPress={() =>
          navigation.navigate('Multimedia', { firebaseId: player.firebaseId })
        }
        accessibilityRole="button"
        accessibilityLabel={`Ver jugada de ${player.nombre} ${player.apellidos}`}
      >
        <Text style={styles.zoneLabel}>Ver jugada destacada</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  empty: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  emptyText: {
    color: colors.textSecondary,
    textAlign: 'center',
    fontSize: 16,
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
  position: {
    color: colors.textSecondary,
    fontSize: 16,
    marginTop: 4,
    marginBottom: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  cell: {
    width: '47%',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: 14,
  },
  cellLabel: {
    color: colors.textSecondary,
    fontSize: 13,
  },
  cellValue: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    marginTop: 4,
  },
  bio: {
    color: colors.text,
    fontSize: 16,
    lineHeight: 22,
    marginTop: 20,
  },
  zone: {
    marginTop: 24,
    minHeight: 48,
    borderRadius: 12,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  zoneLabel: {
    color: colors.onPrimary,
    fontWeight: '700',
    fontSize: 16,
  },
});
