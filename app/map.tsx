import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import FloodMap from '../components/map/FloodMap';

export default function MapScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.title}>
          Flood Radar
        </Text>

        <Text style={styles.subtitle}>
          Consulta reportes de inundaciones cerca de ti
        </Text>
      </View>

      <View style={styles.mapContainer}>
        <FloodMap />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Mueve el mapa para explorar otras zonas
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
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0F172A',
  },

  subtitle: {
    marginTop: 4,
    fontSize: 14,
    lineHeight: 20,
    color: '#64748B',
  },

  mapContainer: {
    flex: 1,
    marginHorizontal: 16,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#E2E8F0',
  },

  footer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },

  footerText: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
  },
});