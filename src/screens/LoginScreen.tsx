import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView, Dimensions, Platform } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

const { width, height } = Dimensions.get('window');
const scale = Math.min(width, height) / 375;

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

const LoginScreen = ({ navigation }: Props) => {
  const handleAgreeAndContinue = () => {
    navigation.replace('Home');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.contentContainer}>
          <View style={styles.logoContainer}>
            <Image
              source={{ uri: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg' }}
              style={styles.logo}
            />
          </View>
          <View style={styles.textContainer}>
            <Text style={styles.welcomeText}>Welcome to</Text>
            <Text style={styles.whatsappText}>WhatsApp</Text>
            <Text style={styles.privacyText}>
              Read our Privacy Policy. Tap "Agree & Continue" to accept the Terms of Service
            </Text>
          </View>
          <TouchableOpacity style={styles.button} onPress={handleAgreeAndContinue}>
            <Text style={styles.buttonText}>Agree & Continue</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.footerText}>From Facebook</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#25D366',
    paddingHorizontal: 24 * scale,
    alignItems: 'center',
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    maxWidth: 500,
    marginTop: -height * 0.1,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30 * scale,
  },
  logo: {
    width: 90 * scale,
    height: 90 * scale,
    resizeMode: 'contain',
    marginBottom: 20 * scale,
  },
  textContainer: {
    alignItems: 'center',
    width: '100%',
    marginBottom: 40 * scale,
    flex: 0,
  },
  welcomeText: {
    fontSize: 22 * scale,
    color: '#fff',
    textAlign: 'center',
    marginBottom: 8 * scale,
    fontWeight: '400',
  },
  whatsappText: {
    fontSize: 32 * scale,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24 * scale,
  },
  privacyText: {
    color: '#fff',
    fontSize: 14 * scale,
    textAlign: 'center',
    paddingHorizontal: 16 * scale,
    marginBottom: 16 * scale,
  },
  button: {
    backgroundColor: '#fff',
    borderRadius: 24 * scale,
    paddingVertical: 12 * scale,
    paddingHorizontal: 32 * scale,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
    minWidth: 200 * scale,
  },
  buttonText: {
    color: '#25D366',
    fontSize: 18 * scale,
    fontWeight: 'bold',
  },
  footerText: {
    color: '#fff',
    fontSize: 12 * scale,
    textAlign: 'center',
    paddingBottom: (Platform.select({ ios: 16, android: 24 }) || 16) * scale,
  },
});

export default LoginScreen;
