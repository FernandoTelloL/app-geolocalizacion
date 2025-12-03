import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  Platform,
  PermissionsAndroid,
  ScrollView,
} from 'react-native';
import Geolocation from 'react-native-geolocation-service';

interface LocationData {
  latitude: number;
  longitude: number;
  altitude: number | null;
  accuracy: number;
  speed: number | null;
  timestamp: number;
}

export const TrackingScreen: React.FC = () => {
  const [location, setLocation] = useState<LocationData | null>(null);
  const [isTracking, setIsTracking] = useState(false);
  const [watchId, setWatchId] = useState<number | null>(null);
  const [locationHistory, setLocationHistory] = useState<LocationData[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  const requestLocationPermission = async (): Promise<boolean> => {
    if (Platform.OS === 'ios') {
      const auth = await Geolocation.requestAuthorization('whenInUse');
      return auth === 'granted';
    }

    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Permiso de Ubicación',
          message:
            'Esta aplicación necesita acceso a tu ubicación para rastrear tu ruta.',
          buttonNeutral: 'Preguntar luego',
          buttonNegative: 'Cancelar',
          buttonPositive: 'Aceptar',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }

    return false;
  };

  const startTracking = async () => {
    const hasPermission = await requestLocationPermission();

    if (!hasPermission) {
      Alert.alert(
        'Permiso denegado',
        'No se puede acceder a la ubicación sin los permisos necesarios.',
      );
      return;
    }

    setIsTracking(true);
    setLocationHistory([]);

    const id = Geolocation.watchPosition(
      position => {
        const newLocation: LocationData = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          altitude: position.coords.altitude,
          accuracy: position.coords.accuracy,
          speed: position.coords.speed,
          timestamp: position.timestamp,
        };

        setLocation(newLocation);
        setLocationHistory(prev => {
          const updated = [...prev, newLocation];
          console.log('📍 Ubicación capturada:', newLocation);
          console.log('📊 Total de ubicaciones:', updated.length);
          console.log('🗺️ Historial completo:', updated);
          return updated;
        });
      },
      error => {
        console.error('Error obteniendo ubicación:', error);
        Alert.alert(
          'Error',
          'No se pudo obtener la ubicación. Verifica que el GPS esté activado.',
        );
      },
      {
        enableHighAccuracy: true,
        distanceFilter: 0,
        interval: 5000,
        fastestInterval: 2000,
        showLocationDialog: true,
      },
    );

    setWatchId(id);
  };

  useEffect(() => {
    const initializeTracking = async () => {
      if (!isInitialized) {
        setIsInitialized(true);
        await startTracking();
      }
    };

    initializeTracking();

    return () => {
      if (watchId !== null) {
        Geolocation.clearWatch(watchId);
      }
    };
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('es-ES');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.statusContainer}>
            <View
              style={[
                styles.statusIndicator,
                isTracking && styles.statusIndicatorActive,
              ]}
            />
            <Text style={styles.statusText}>
              {isTracking ? 'Rastreando ubicación' : 'Rastreo detenido'}
            </Text>
          </View>
        </View>

        {location && (
          <View style={styles.locationCard}>
            <Text style={styles.cardTitle}>Ubicación Actual</Text>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Latitud:</Text>
              <Text style={styles.infoValue}>
                {location.latitude.toFixed(6)}°
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Longitud:</Text>
              <Text style={styles.infoValue}>
                {location.longitude.toFixed(6)}°
              </Text>
            </View>

            {location.altitude !== null && (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Altitud:</Text>
                <Text style={styles.infoValue}>
                  {location.altitude.toFixed(2)} m
                </Text>
              </View>
            )}

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Precisión:</Text>
              <Text style={styles.infoValue}>
                ±{location.accuracy.toFixed(2)} m
              </Text>
            </View>

            {location.speed !== null && (
              <View style={styles.infoRow}>
                <Text style={styles.infoLabel}>Velocidad:</Text>
                <Text style={styles.infoValue}>
                  {(location.speed * 3.6).toFixed(2)} km/h
                </Text>
              </View>
            )}

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Hora:</Text>
              <Text style={styles.infoValue}>
                {formatTimestamp(location.timestamp)}
              </Text>
            </View>
          </View>
        )}

        <View style={styles.statsCard}>
          <Text style={styles.cardTitle}>Estadísticas</Text>

          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Puntos registrados:</Text>
            <Text style={styles.statValue}>{locationHistory.length}</Text>
          </View>

          {locationHistory.length > 0 && (
            <View style={styles.statItem}>
              <Text style={styles.statLabel}>Tiempo transcurrido:</Text>
              <Text style={styles.statValue}>
                {Math.floor(
                  (Date.now() - locationHistory[0].timestamp) / 1000 / 60,
                )}{' '}
                min
              </Text>
            </View>
          )}
        </View>

        {locationHistory.length > 0 && (
          <View style={styles.historyCard}>
            <View style={styles.historyHeader}>
              <Text style={styles.cardTitle}>
                Historial de Ubicaciones (últimas 10)
              </Text>
              <View style={styles.liveIndicator}>
                <View style={styles.liveDot} />
                <Text style={styles.liveText}>En vivo</Text>
              </View>
            </View>
            {locationHistory
              .slice(-10)
              .reverse()
              .map((loc, index) => (
                <View
                  key={`${loc.timestamp}-${index}`}
                  style={styles.historyItem}
                >
                  <Text style={styles.historyIndex}>
                    #{locationHistory.length - index}
                  </Text>
                  <View style={styles.historyDetails}>
                    <Text style={styles.historyText}>
                      Lat: {loc.latitude.toFixed(6)}°
                    </Text>
                    <Text style={styles.historyText}>
                      Lng: {loc.longitude.toFixed(6)}°
                    </Text>
                    <Text style={styles.historyTime}>
                      {formatTimestamp(loc.timestamp)}
                    </Text>
                  </View>
                </View>
              ))}
          </View>
        )}

        {!location && !isTracking && (
          <View style={styles.instructionCard}>
            <Text style={styles.instructionIcon}>⏳</Text>
            <Text style={styles.instructionText}>
              Solicitando permisos de ubicación...
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF9FC',
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 24,
  },
  header: {
    marginBottom: 24,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#D4C5E8',
    marginRight: 12,
  },
  statusIndicatorActive: {
    backgroundColor: '#7FD47F',
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#6B5B95',
  },
  locationCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#6B5B95',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F3F7',
  },
  infoLabel: {
    fontSize: 15,
    color: '#9B8DB5',
    fontWeight: '500',
  },
  infoValue: {
    fontSize: 15,
    color: '#4A4A4A',
    fontWeight: '600',
  },
  statsCard: {
    backgroundColor: '#E8E0F0',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
  },
  statItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  statLabel: {
    fontSize: 15,
    color: '#6B5B95',
    fontWeight: '500',
  },
  statValue: {
    fontSize: 15,
    color: '#6B5B95',
    fontWeight: '700',
  },
  instructionCard: {
    backgroundColor: '#F0EDF5',
    padding: 32,
    borderRadius: 12,
    alignItems: 'center',
  },
  instructionIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  instructionText: {
    fontSize: 15,
    color: '#6B5B95',
    textAlign: 'center',
    lineHeight: 22,
  },
  historyCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  historyItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F3F7',
  },
  historyIndex: {
    fontSize: 14,
    fontWeight: '700',
    color: '#B4A7D6',
    width: 50,
  },
  historyDetails: {
    flex: 1,
  },
  historyText: {
    fontSize: 13,
    color: '#4A4A4A',
    marginBottom: 2,
  },
  historyTime: {
    fontSize: 11,
    color: '#9B8DB5',
    marginTop: 4,
  },
  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  liveDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
    marginRight: 6,
  },
  liveText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
  },
});
