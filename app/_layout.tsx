import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
          name="login"
          options={{
            title: 'Iniciar sesión',
          }}
        />

        <Stack.Screen
          name="register"
          options={{
            title: 'Registro',
          }}
        />

        <Stack.Screen
          name="map"
          options={{
            headerShown: false,
          }}
        />
      </Stack>

      <StatusBar style="auto" />
    </>
  );
}