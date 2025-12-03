import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { CustomButton } from '../components/CustomButton';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Login: undefined;
  Consent: undefined;
  Tracking: undefined;
};

type ConsentScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Consent'
>;

interface ConsentScreenProps {
  navigation: ConsentScreenNavigationProp;
}

export const ConsentScreen: React.FC<ConsentScreenProps> = ({ navigation }) => {
  const handleAccept = () => {
    navigation.navigate('Tracking');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <View style={styles.iconContainer}>
            <Text style={styles.icon}>📍</Text>
          </View>
          <Text style={styles.title}>Permiso de Ubicación</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>
            ¿Por qué necesitamos tu ubicación?
          </Text>

          <View style={styles.reasonContainer}>
            <View style={styles.reasonItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.reasonText}>
                <Text style={styles.reasonBold}>Seguimiento de rutas:</Text>{' '}
                Capturamos tu ubicación para registrar de manera precisa las
                rutas que recorres durante tu trayecto.
              </Text>
            </View>

            <View style={styles.reasonItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.reasonText}>
                <Text style={styles.reasonBold}>Seguridad:</Text> Tu ubicación
                nos permite brindarte asistencia en caso de emergencia y
                verificar el cumplimiento de las rutas establecidas.
              </Text>
            </View>

            <View style={styles.reasonItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.reasonText}>
                <Text style={styles.reasonBold}>Monitoreo continuo:</Text> La
                captura de coordenadas se realizará de forma continua mientras
                tengas una ruta activa para garantizar precisión y eficiencia.
              </Text>
            </View>

            <View style={styles.reasonItem}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.reasonText}>
                <Text style={styles.reasonBold}>Privacidad:</Text> Tus datos de
                ubicación son tratados de manera confidencial y solo se utilizan
                para los fines descritos anteriormente.
              </Text>
            </View>
          </View>

          <View style={styles.noticeContainer}>
            <Text style={styles.noticeText}>
              Al aceptar, autorizas el acceso a tu ubicación GPS de forma
              continua durante el uso de la aplicación.
            </Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <CustomButton title="Aceptar y Continuar" onPress={handleAccept} />
      </View>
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
    paddingBottom: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
    marginTop: 20,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8E0F0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6B5B95',
    textAlign: 'center',
  },
  content: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#6B5B95',
    marginBottom: 20,
  },
  reasonContainer: {
    marginBottom: 24,
  },
  reasonItem: {
    flexDirection: 'row',
    marginBottom: 20,
    paddingRight: 8,
  },
  bullet: {
    fontSize: 20,
    color: '#B4A7D6',
    marginRight: 12,
    marginTop: 2,
  },
  reasonText: {
    flex: 1,
    fontSize: 15,
    lineHeight: 22,
    color: '#5A5A5A',
  },
  reasonBold: {
    fontWeight: '600',
    color: '#6B5B95',
  },
  noticeContainer: {
    backgroundColor: '#F0EDF5',
    borderLeftWidth: 4,
    borderLeftColor: '#B4A7D6',
    padding: 16,
    borderRadius: 8,
    marginTop: 8,
  },
  noticeText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#6B5B95',
    fontStyle: 'italic',
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: '#FAF9FC',
    borderTopWidth: 1,
    borderTopColor: '#E8E0F0',
  },
});
