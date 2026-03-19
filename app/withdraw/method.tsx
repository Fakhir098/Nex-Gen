import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

const WithdrawMethodScreen = () => {
  const router = useRouter();

  const handleMethodSelect = (method: string) => {
    router.push('/withdraw/confirm');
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

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Select Method</Text>
        <Text style={styles.subtitle}>Choose how to receive your money</Text>
      </View>

      {/* Methods */}
      <ScrollView style={styles.methodsContainer} showsVerticalScrollIndicator={false}>
        <TouchableOpacity 
          style={styles.methodCard}
          onPress={() => handleMethodSelect('bank')}
        >
          <View style={styles.methodIcon}>
            <Ionicons name="business-outline" size={24} color="#4CAF50" />
          </View>
          <View style={styles.methodInfo}>
            <Text style={styles.methodTitle}>Bank Transfer</Text>
            <Text style={styles.methodSubtitle}>Transfer to your bank account</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#888" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.methodCard}
          onPress={() => handleMethodSelect('atm')}
        >
          <View style={styles.methodIcon}>
            <Ionicons name="cash-outline" size={24} color="#4CAF50" />
          </View>
          <View style={styles.methodInfo}>
            <Text style={styles.methodTitle}>ATM Withdrawal</Text>
            <Text style={styles.methodSubtitle}>Get cash at any ATM</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#888" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.methodCard}
          onPress={() => handleMethodSelect('cash')}
        >
          <View style={styles.methodIcon}>
            <Ionicons name="wallet-outline" size={24} color="#4CAF50" />
          </View>
          <View style={styles.methodInfo}>
            <Text style={styles.methodTitle}>Cash Pickup</Text>
            <Text style={styles.methodSubtitle}>Pick up cash at partner locations</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#888" />
        </TouchableOpacity>
      </ScrollView>

      {/* Note */}
      <View style={styles.noteContainer}>
        <Text style={styles.noteText}>
          Processing times and fees may vary depending on the withdrawal method selected.
        </Text>
      </View>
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
  methodsContainer: {
    flex: 1,
    marginBottom: 20,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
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
  },
  noteContainer: {
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.2)',
  },
  noteText: {
    color: '#888',
    fontSize: 14,
    lineHeight: 20,
  },
});

export default WithdrawMethodScreen;