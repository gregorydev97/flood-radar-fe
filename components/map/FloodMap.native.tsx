import { useEffect, useState } from 'react';

import { Platform, StyleSheet } from 'react-native';

import MapView, {
  Marker,
  PROVIDER_GOOGLE,
  type Region,
} from 'react-native-maps';

import { getReports } from '@/src/services/reports-service';
import type { Report } from '@/src/types/report';

const INITIAL_REGION: Region = {
  latitude: 18.4861,
  longitude: -69.9312,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

export default function FloodMap() {
  const [report, setReport] =
    useState<Report | null>(null);

  useEffect(() => {
    async function loadFirstReport() {
      try {
        const reports = await getReports();

        console.log(
          'Reportes recibidos:',
          reports,
        );

        if (reports.length > 0) {
          setReport(reports[0]);
        }
      } catch (error) {
        console.error(
          'Error cargando reportes:',
          error,
        );
      }
    }

    void loadFirstReport();
  }, []);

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
      showsCompass
      toolbarEnabled={false}
    >
      {report && (
        <Marker
          coordinate={{
            latitude: report.latitude,
            longitude: report.longitude,
          }}
          title={`Severidad ${report.severity}`}
          description={
            report.comment ?? 'Sin comentario'
          }
        />
      )}
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
});