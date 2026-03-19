import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const PayMerchantScreen = () => {
  const router = useRouter();
  const [merchantName, setMerchantName] = useState('');
  const [qrCode] = useState(false);

  const handleContinue = () => {
    router.push('/pay/confirm');
  };

  const handleKeyPress = (key: string) => {
    if (key === 'backspace') {
      setMerchantName(merchantName.slice(0, -1));
    } else {
      setMerchantName(merchantName + key);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Pay Merchant</Text>
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Merchant Details</Text>
        <Text style={styles.subtitle}>Enter merchant information or scan QR</Text>
      </View>

      {/* Payment Method Selection */}
      <View style={styles.methodContainer}>
        <Text style={styles.methodLabel}>Payment Method</Text>
        
        <View style={styles.methodOptions}>
          <TouchableOpacity style={styles.methodCard}>
            <View style={styles.methodIcon}>
              <Ionicons name="qr-code-outline" size={24} color="#4CAF50" />
            </View>
            <View style={styles.methodInfo}>
              <Text style={styles.methodTitle}>Scan QR Code</Text>
              <Text style={styles.methodSubtitle}>Scan merchant's QR code</Text>
            </View>
            <TouchableOpacity style={styles.scanButton}>
              <Text style={styles.scanButtonText}>Scan</Text>
            </TouchableOpacity>
          </TouchableOpacity>

          <TouchableOpacity style={styles.methodCard}>
            <View style={styles.methodIcon}>
              <Ionicons name="business-outline" size={24} color="#4CAF50" />
            </View>
            <View style={styles.methodInfo}>
              <Text style={styles.methodTitle}>Merchant Name</Text>
              <TextInput
                style={styles.merchantInput}
                placeholder="Enter merchant name"
                placeholderTextColor="#666"
                value={merchantName}
                onChangeText={setMerchantName}
              />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Continue Button */}
      <TouchableOpacity
        style={[styles.continueButton, !merchantName && styles.continueButtonDisabled]}
        onPress={handleContinue}
        disabled={!merchantName}
      >
        <LinearGradient
          colors={!merchantName ? ['#444', '#333'] : ['#4CAF50', '#45a049']}
          style={styles.buttonGradient}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </LinearGradient>
      </TouchableOpacity>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 30,
  },
  backButton: {
    width: 40,
    height: 40,
    marginRight: 10,
  },
  backIcon: {
    color: '#4CAF50',
    fontSize: 32,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    flex: 1,
    textAlign: 'center',
    marginRight: 50,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  subtitle: {
    color: '#888',
    fontSize: 14,
  },
  methodContainer: {
    marginBottom: 30,
  },
  methodLabel: {
    color: '#888',
    fontSize: 14,
    marginBottom: 15,
  },
  methodOptions: {
    gap: 15,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.2)',
  },
  methodIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(76, 175, 80, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  methodInfo: {
    flex: 1,
  },
  methodTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  methodSubtitle: {
    color: '#888',
    fontSize: 14,
    marginBottom: 10,
  },
  merchantInput: {
    color: '#fff',
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#4CAF50',
    paddingBottom: 5,
  },
  scanButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  scanButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  continueButton: {
    width: '100%',
    height: 55,
    borderRadius: 30,
    overflow: 'hidden',
    marginBottom: 20,
  },
  continueButtonDisabled: {
    opacity: 0.5,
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
});

export default PayMerchantScreen;