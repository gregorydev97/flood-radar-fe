import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function FloodMap() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Mapa disponible en Android y iPhone
      </Text>

      <Text style={styles.description}>
        La versión interactiva para Web se agregará
        después de completar el mapa móvil.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    backgroundColor: '#E2E8F0',
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'center',
  },

  description: {
    marginTop: 10,
    maxWidth: 400,
    fontSize: 14,
    lineHeight: 20,
    color: '#64748B',
    textAlign: 'center',
  },
});