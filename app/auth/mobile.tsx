import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Image
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
const logo = require('../../assets/images/logo.png');

const EnterPhoneScreen = () => {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isValid, setIsValid] = useState(false);

  const handleNext = () => {
    if (phoneNumber.trim().length > 0) {
      router.push('/auth/otp');
    }
  };

  const handlePhoneChange = (text: string) => {
    setPhoneNumber(text);
    // Simple validation: check if phone number has at least 10 digits
    const digitsOnly = text.replace(/\D/g, '');
    setIsValid(digitsOnly.length >= 10);
  };


  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Logo */}
      <View style={styles.logoContainer}>
        <Image
          source={logo}
          style={styles.logo}
          resizeMode="contain"
        />
        <Text style={styles.appName}>NexGenPay eWallet</Text>
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Enter Your Mobile Number</Text>
        <Text style={styles.subtitle}>Get instant access. No bank account needed.</Text>
      </View>

      {/* Phone Input */}
      <View style={styles.phoneInputContainer}>
        <View style={styles.phoneInput}>
          <View style={styles.countryCode}>
            <Text style={styles.flag}>🇺🇸</Text>
            <Text style={styles.codeText}>+1</Text>
            <Text style={styles.dropdown}>▼</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="(123) 456-7890"
            placeholderTextColor="#666"
            value={phoneNumber}
            keyboardType="phone-pad"
            onChangeText={handlePhoneChange}
          />
          <TouchableOpacity style={styles.checkButton}>
            <Text style={styles.checkIcon}>✓</Text>
          </TouchableOpacity>
            
        </View>
        <Text style={styles.checkIcon}>Your mobile number is your secure access point</Text>
      </View>

      {/* Validation Message */}
      {phoneNumber.length > 0 && (
        <Text style={[
          styles.validationText,
          isValid ? styles.validText : styles.invalidText
        ]}>
          {/* {isValid ? '✓ Valid phone number' : 'Please enter a valid phone number'} */}
        </Text>
      )}

      {/* Next Button */}
      <TouchableOpacity
        style={[
          styles.nextButton,
          phoneNumber.trim().length === 0 && styles.disabledButton
        ]}
        onPress={handleNext}
        disabled={phoneNumber.trim().length === 0}
      >
        <LinearGradient
          colors={phoneNumber.trim().length === 0 ? ['#666', '#555'] : ['#4CAF50', '#45a049']}
          style={styles.buttonGradient}
        >
          <Text style={styles.buttonText}>Next</Text>
        </LinearGradient>
      </TouchableOpacity>

      <Text style={styles.secureText}>Secure. SMS-Only Access</Text>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 15,
  },
  // logoContainer: {
  //   alignItems: 'center',
  //   marginTop: 50,
  //   marginBottom: 20,
  // },
  logo: {
    width: 280,
    height: 120,
  },
  logoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appName: {
    color: '#fff',
    fontSize: 16,
    marginTop: 5,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
  },
  subtitle: {
    color: '#888',
    fontSize: 13,
  },
  phoneInputContainer: {
    marginBottom: 20,
  },
  phoneInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
  },
  countryCode: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  flag: {
    fontSize: 20,
    marginRight: 5,
  },
  codeText: {
    color: '#fff',
    fontSize: 16,
    marginRight: 5,
  },
  dropdown: {
    color: '#888',
    fontSize: 12,
  },
  input: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
  },
  checkButton: {
    width: 30,
    height: 30,
    borderRadius: 6,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkIcon: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '300',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    marginTop: 10,
  },
  nextButton: {
    width: '100%',
    height: 55,
    borderRadius: 30,
    overflow: 'hidden',
    marginBottom: 10,
  },
  buttonGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secureText: {
    color: '#888',
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 30,
  },
  validationText: {
    fontSize: 14,
    marginBottom: 15,
    textAlign: 'center',
  },
  validText: {
    color: '#4CAF50',
  },
  invalidText: {
    color: '#ff6b6b',
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default EnterPhoneScreen;