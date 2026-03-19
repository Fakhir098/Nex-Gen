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

const SendConfirmScreen = () => {
  const router = useRouter();

  const handleSend = () => {
    router.push('/send/otp');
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
        <Text style={styles.title}>Send Money</Text>
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Confirm Transaction</Text>
        <Text style={styles.subtitle}>Review and confirm before sending</Text>
      </View>

      {/* Transaction Details */}
      <ScrollView style={styles.detailsContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>Amount</Text>
          <Text style={styles.detailValue}>$50.00 USD</Text>
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>Recipient</Text>
          <Text style={styles.detailValue}>Mom</Text>
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>Phone Number</Text>
          <Text style={styles.detailValue}>+1 (555) 123-4567</Text>
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>Fee</Text>
          <Text style={styles.detailValue}>$0.00</Text>
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>Total</Text>
          <Text style={[styles.detailValue, styles.totalAmount]}>$50.00</Text>
        </View>
        <View style={styles.noteBox}>
          <Ionicons name="alert-circle-outline" size={20} color="#c9c4c4" />
          <Text style={styles.noteText}>
            Processed instantly via bank rails
          </Text>
        </View>
        <View style={styles.warningBox}>
          <Ionicons name="alert-circle-outline" size={20} color="#ff6b6b" />
          <Text style={styles.warningText}>
            Once sent, this transaction cannot be reversed. Please double-check the recipient details.
          </Text>
        </View>
      </ScrollView>

      {/* Send Button */}
      <TouchableOpacity
        style={styles.sendButton}
        onPress={handleSend}
      >
        <LinearGradient
          colors={['#4CAF50', '#45a049']}
          style={styles.buttonGradient}
        >
          <Text style={styles.buttonText}>Send Money</Text>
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
  detailsContainer: {
    flex: 1,
    marginBottom: 20,
  },
  detailCard: {
    backgroundColor: '#2a2a2a',
    padding: 20,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.2)',
  },
  detailLabel: {
    color: '#888',
    fontSize: 14,
    marginBottom: 8,
  },
  detailValue: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  totalAmount: {
    color: '#4CAF50',
    fontSize: 24,
  },
  noteBox: {
    flexDirection: 'row',
    backgroundColor: 'rgba(245, 244, 244, 0.1)',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(222, 220, 220, 0.3)',
    marginTop: 15,
  },
  warningBox: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 107, 107, 0.1)',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.3)',
    marginTop: 15,
  },
  warningText: {
    flex: 1,
    color: '#ff6b6b',
    fontSize: 14,
    marginLeft: 10,
    lineHeight: 20,
  },
  noteText: {
    flex: 1,
    color: '#c9c4c4',
    fontSize: 14,
    marginLeft: 10,
    lineHeight: 20,
  },
  sendButton: {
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
});

export default SendConfirmScreen;