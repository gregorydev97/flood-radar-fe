import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MapScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Flood Radar
        </Text>

        <Text style={styles.subtitle}>
          Reportes de inundaciones
        </Text>
      </View>

      <View style={styles.mapContainer}>
        <Text style={styles.mapPlaceholder}>
          Aquí irá el mapa
        </Text>
      </View>

      <View style={styles.footer}>
        <Text style={styles.guestText}>
          Continuando como invitado
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  header: {
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F172A',
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },

  mapContainer: {
    flex: 1,
    marginHorizontal: 20,
    borderRadius: 16,
    backgroundColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  mapPlaceholder: {
    fontSize: 16,
    color: '#475569',
  },

  footer: {
    padding: 20,
  },

  guestText: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 14,
  },
});