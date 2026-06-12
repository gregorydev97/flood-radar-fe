import { Link } from 'expo-router';
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LandingScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <Text style={styles.logo}>🌊</Text>

          <Text style={styles.title}>
            Flood Radar
          </Text>

          <Text style={styles.subtitle}>
            Consulta y reporta zonas inundadas en tiempo real para ayudar a otros conductores y ciudadanos.
          </Text>
        </View>

        <View style={styles.actions}>
          <Link href="/login" asChild>
            <Text style={styles.primaryButton}>
              Iniciar sesión
            </Text>
          </Link>

          <Link href="/register" asChild>
            <Text style={styles.secondaryButton}>
              Registrarse
            </Text>
          </Link>

          <Link href="/map" asChild>
            <Text style={styles.guestButton}>
              Continuar como invitado
            </Text>
          </Link>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },

  hero: {
    alignItems: 'center',
    marginBottom: 48,
  },

  logo: {
    fontSize: 72,
    marginBottom: 16,
  },

  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 12,
  },

  subtitle: {
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 24,
    color: '#64748B',
  },

  actions: {
    gap: 16,
  },

  primaryButton: {
    backgroundColor: '#0EA5E9',
    color: '#FFFFFF',
    textAlign: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    fontWeight: '700',
    fontSize: 16,
  },

  secondaryButton: {
    backgroundColor: '#FFFFFF',
    color: '#0EA5E9',
    textAlign: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#0EA5E9',
    fontWeight: '700',
    fontSize: 16,
  },

  guestButton: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 15,
    fontWeight: '600',
    marginTop: 8,
  },
});