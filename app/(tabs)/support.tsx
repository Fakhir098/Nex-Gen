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
import { Ionicons } from '@expo/vector-icons';

const SupportScreen = () => {
  return (
    <LinearGradient
      colors={['#1a1a1a', '#1a1a1a', '#1a1a1a']}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />
      
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Support</Text>
        <Text style={styles.subtitle}>We're here to help you</Text>
        
        <View style={styles.supportOptions}>
          <TouchableOpacity style={styles.supportCard}>
            <View style={styles.supportIcon}>
              <Ionicons name="help-circle-outline" size={24} color="#4CAF50" />
            </View>
            <View style={styles.supportInfo}>
              <Text style={styles.supportTitle}>Help Center</Text>
              <Text style={styles.supportSubtitle}>Find answers to common questions</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.supportCard}>
            <View style={styles.supportIcon}>
              <Ionicons name="chatbubble-ellipses-outline" size={24} color="#4CAF50" />
            </View>
            <View style={styles.supportInfo}>
              <Text style={styles.supportTitle}>Live Chat</Text>
              <Text style={styles.supportSubtitle}>Chat with our support team</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.supportCard}>
            <View style={styles.supportIcon}>
              <Ionicons name="call-outline" size={24} color="#4CAF50" />
            </View>
            <View style={styles.supportInfo}>
              <Text style={styles.supportTitle}>Call Us</Text>
              <Text style={styles.supportSubtitle}>+1 (800) 123-4567</Text>
            </View>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.supportCard}>
            <View style={styles.supportIcon}>
              <Ionicons name="mail-outline" size={24} color="#4CAF50" />
            </View>
            <View style={styles.supportInfo}>
              <Text style={styles.supportTitle}>Email Support</Text>
              <Text style={styles.supportSubtitle}>support@nexgenpay.com</Text>
            </View>
          </TouchableOpacity>
        </View>
        
        <View style={styles.hours}>
          <Text style={styles.hoursTitle}>Support Hours</Text>
          <Text style={styles.hoursText}>Monday - Friday: 9:00 AM - 6:00 PM EST</Text>
          <Text style={styles.hoursText}>Saturday: 10:00 AM - 4:00 PM EST</Text>
          <Text style={styles.hoursText}>Sunday: Closed</Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingTop: 80,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4CAF50',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#909090',
    marginBottom: 40,
  },
  supportOptions: {
    gap: 15,
    marginBottom: 40,
  },
  supportCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    flexDirection: 'row',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.2)',
  },
  supportIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(76, 175, 80, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  supportInfo: {
    flex: 1,
  },
  supportTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
  supportSubtitle: {
    color: '#888',
    fontSize: 14,
  },
  hours: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.2)',
  },
  hoursTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
  },
  hoursText: {
    color: '#888',
    fontSize: 14,
    marginBottom: 5,
  },
});

export default SupportScreen;