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

const PayConfirmScreen = () => {
  const router = useRouter();

  const handlePay = () => {
  console.log("Pay button clicked");
  router.push("/pay/otp");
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
        <Text style={styles.title}>Confirm Payment</Text>
        <Text style={styles.subtitle}>Review and confirm before paying</Text>
      </View>

      {/* Transaction Details */}
      <ScrollView style={styles.detailsContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>Amount</Text>
          <Text style={styles.detailValue}>$25.00 USD</Text>
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>Merchant</Text>
          <Text style={styles.detailValue}>Starbucks Coffee</Text>
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>Payment Method</Text>
          <Text style={styles.detailValue}>NexGenPay Wallet</Text>
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>Fee</Text>
          <Text style={styles.detailValue}>$0.00</Text>
        </View>

        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>Total</Text>
          <Text style={[styles.detailValue, styles.totalAmount]}>$250.00</Text>
        </View>

        <View style={styles.warningBox}>
          <Ionicons name="alert-circle-outline" size={20} color="#81ff6b" />
          <Text style={styles.warningText}>
            Instant merchant settlement
          </Text>
        </View>
        <View style={styles.warningBox}>
          <Ionicons name="alert-circle-outline" size={20} color="#81ff6b" />
          <Text style={styles.warningText}>
           Future phases reduce card network dependency
          </Text>
        </View>
      </ScrollView>

      {/* Pay Button */}
      <TouchableOpacity
        style={styles.payButton}
        onPress={handlePay}
      >
        <LinearGradient
          colors={['#4CAF50', '#45a049']}
          style={styles.buttonGradient}
        >
          <Text style={styles.buttonText}>Pay Now</Text>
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
  warningBox: {
    flexDirection: 'row',
    backgroundColor: 'rgba(96, 175, 67, 0.1)',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(71, 225, 112, 0.3)',
    marginTop: 15,
  },
  warningText: {
    flex: 1,
    color: '#81ff6b',
    fontSize: 14,
    marginLeft: 10,
    lineHeight: 20,
  },
  payButton: {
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

export default PayConfirmScreen;