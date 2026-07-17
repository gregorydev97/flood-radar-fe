import { Platform, StyleSheet } from 'react-native';

import MapView, {
    PROVIDER_GOOGLE,
    type Region,
} from 'react-native-maps';

const INITIAL_REGION: Region = {
  latitude: 18.7357,
  longitude: -70.1627,
  latitudeDelta: 3.5,
  longitudeDelta: 3.5,
};

export default function FloodMap() {
  return (
    <MapView
      style={styles.map}
      initialRegion={INITIAL_REGION}
      provider={
        Platform.OS === 'android'
          ? PROVIDER_GOOGLE
          : undefined
      }
      mapType="standard"
      showsCompass={true}
      toolbarEnabled={false}
    />
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});