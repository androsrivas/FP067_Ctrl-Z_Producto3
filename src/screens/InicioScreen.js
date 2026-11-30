import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { players } from '../data/players';
import { colors } from '../theme';

export default function InicioScreen({ navigation }) {
  return (
    <View style={styles.screen}>
      <View style={styles.titleZone}>
        <Text style={styles.kicker}>Primer equipo / Plantilla</Text>
        <Text style={styles.title}>Nuestra plantilla</Text>
        <Text style={styles.subtitle}>
          Elige un jugador para abrir su ficha o su jugada.
        </Text>
      </View>

      <FlatList
        data={players}
        keyExtractor={(item) => item.firebaseId}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.dorsal}>#{item.dorsal}</Text>
            <Text style={styles.name}>
              {item.nombre} {item.apellidos}
            </Text>
            <Text style={styles.meta}>{item.posicion}</Text>

            <View style={styles.actions}>
              <Pressable
                style={styles.zone}
                onPress={() =>
                  navigation.navigate('Detalle', { firebaseId: item.firebaseId })
                }
                accessibilityRole="button"
                accessibilityLabel={`Ver detalle de ${item.nombre} ${item.apellidos}`}
              >
                <Text style={styles.zoneLabel}>Ver detalle</Text>
              </Pressable>

              <Pressable
                style={[styles.zone, styles.zoneAccent]}
                onPress={() =>
                  navigation.navigate('Multimedia', { firebaseId: item.firebaseId })
                }
                accessibilityRole="button"
                accessibilityLabel={`Ver jugada de ${item.nombre} ${item.apellidos}`}
              >
                <Text style={styles.zoneLabelAccent}>Ver jugada</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  titleZone: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
  },
  kicker: {
    color: colors.textSecondary,
    fontSize: 13,
    marginBottom: 4,
  },
  title: {
    color: colors.primary,
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 15,
    marginTop: 6,
  },
  list: {
    padding: 20,
    gap: 12,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    padding: 16,
  },
  dorsal: {
    color: colors.accent,
    fontWeight: '700',
    marginBottom: 4,
  },
  name: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  meta: {
    color: colors.textSecondary,
    marginTop: 2,
    marginBottom: 14,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  zone: {
    flexGrow: 1,
    flexBasis: 0,
    minHeight: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  zoneAccent: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  zoneLabel: {
    color: colors.primary,
    fontWeight: '600',
  },
  zoneLabelAccent: {
    color: colors.onPrimary,
    fontWeight: '700',
  },
});
