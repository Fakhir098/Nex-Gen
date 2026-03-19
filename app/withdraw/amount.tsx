import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const WithdrawAmountScreen = () => {
  const router = useRouter();
  const [amount, setAmount] = useState('100.00');
  const [currency, setCurrency] = useState('USD');

  const handleContinue = () => {
    router.push('/withdraw/method');
  };

  const handleKeyPress = (key: string) => {
    if (key === 'backspace') {
      setAmount(amount.slice(0, -1));
    } else {
      setAmount(amount + key);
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
        <Text style={styles.title}>Withdraw Money</Text>
      </View>

      {/* Amount Input */}
      <View style={styles.amountSection}>
        <Text style={styles.label}>Enter Amount</Text>
        <View style={styles.amountContainer}>
          <Text style={styles.dollarSign}>$</Text>
          <TextInput
            style={styles.amountInput}
            value={amount}
            keyboardType="numeric"
            onChangeText={setAmount}
          />
          <TouchableOpacity style={styles.currencyButton}>
            <Text style={styles.currencyText}>{currency}</Text>
            <Text style={styles.dropdownIcon}>▼</Text>
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.noteBox}>
                  <Ionicons name="alert-circle-outline" size={20} color="#c9c4c4" />
                  <Text style={styles.noteText}>
                    No card required
                  </Text>
                </View>
      {/* Continue Button */}
      <TouchableOpacity
        style={styles.continueButton}
        onPress={handleContinue}
      >
        <LinearGradient
          colors={['#4CAF50', '#45a049']}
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
  amountSection: {
    marginBottom: 30,
  },
  label: {
    color: '#888',
    fontSize: 14,
    marginBottom: 10,
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dollarSign: {
    color: '#4CAF50',
    fontSize: 48,
    fontWeight: 'bold',
    marginRight: 5,
  },
  amountInput: {
    color: '#4CAF50',
    fontSize: 48,
    fontWeight: 'bold',
    minWidth: 150,
  },
  currencyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF50',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginLeft: 15,
  },
  currencyText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginRight: 5,
  },
  dropdownIcon: {
    color: '#fff',
    fontSize: 10,
  },
  continueButton: {
    width: '100%',
    height: 55,
    borderRadius: 30,
    overflow: 'hidden',
    marginBottom: 20,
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
  noteBox: {
    flexDirection: 'row',
    backgroundColor: 'rgba(245, 244, 244, 0.1)',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(222, 220, 220, 0.3)',
    marginBottom: 15,
  },
  noteText: {
    flex: 1,
    color: '#c9c4c4',
    fontSize: 14,
    marginLeft: 10,
    lineHeight: 20,
  },
});

export default WithdrawAmountScreen;