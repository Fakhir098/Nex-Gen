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

const SendReceiverScreen = () => {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');

  const handleContinue = () => {
    router.push('/send/confirm');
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
        <Text style={styles.title}>Select Receiver</Text>
        <Text style={styles.subtitle}>Choose who to send money to</Text>
      </View>

      {/* Phone Input */}
      <View style={styles.inputSection}>
        <Text style={styles.label}>Recipient Phone Number</Text>
        <View style={styles.phoneInput}>
          <View style={styles.countryCode}>
            <Text style={styles.flag}>🇺🇸</Text>
            <Text style={styles.codeText}>+1</Text>
            <Text style={styles.dropdownIcon}>▼</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="(123) 456-7890"
            placeholderTextColor="#666"
            value={phoneNumber}
            keyboardType="phone-pad"
            onChangeText={setPhoneNumber}
          />
          <TouchableOpacity style={styles.checkButton}>
            <Text style={styles.checkIcon}>✓</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Recent Contacts */}
      <ScrollView style={styles.contactsContainer} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Send to any mobile number</Text>
        
        <TouchableOpacity style={styles.contactItem}>
          <View style={styles.contactAvatar}>
            <Text style={styles.contactInitial}>M</Text>
          </View>
          <View style={styles.contactInfo}>
            <Text style={styles.contactName}>Mom</Text>
            <Text style={styles.contactPhone}>+1 (555) 123-4567</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactItem}>
          <View style={styles.contactAvatar}>
            <Text style={styles.contactInitial}>J</Text>
          </View>
          <View style={styles.contactInfo}>
            <Text style={styles.contactName}>John Doe</Text>
            <Text style={styles.contactPhone}>+1 (555) 987-6543</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.contactItem}>
          <View style={styles.contactAvatar}>
            <Text style={styles.contactInitial}>S</Text>
          </View>
          <View style={styles.contactInfo}>
            <Text style={styles.contactName}>Sarah Smith</Text>
            <Text style={styles.contactPhone}>+1 (555) 456-7890</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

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
  titleContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  subtitle: {
    color: '#888',
    fontSize: 14,
  },
  inputSection: {
    marginBottom: 20,
  },
  label: {
    color: '#888',
    fontSize: 14,
    marginBottom: 10,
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
  dropdownIcon: {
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
    fontSize: 16,
    fontWeight: 'bold',
  },
  contactsContainer: {
    flex: 1,
    marginBottom: 20,
  },
  sectionTitle: {
    color: '#888',
    fontSize: 14,
    marginBottom: 15,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  contactAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(76, 175, 80, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  contactInitial: {
    color: '#4CAF50',
    fontSize: 18,
    fontWeight: 'bold',
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  contactPhone: {
    color: '#888',
    fontSize: 14,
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
});

export default SendReceiverScreen;