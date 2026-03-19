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
import { useRouter } from 'expo-router';

const ProfileScreen = () => {
  const router = useRouter();

  const handleLogout = () => {
    router.replace('/auth/welcome');
  };

  return (
    <LinearGradient
      colors={['#1a1a1a', '#1a1a1a', '#1a1a1a']}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" />
      
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Profile</Text>
        
        {/* User Info */}
        <View style={styles.userCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>U</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>User Name</Text>
            <Text style={styles.userEmail}>user@example.com</Text>
          </View>
          
        </View>
        <View style={styles.noteBox}>
                  <Ionicons name="alert-circle-outline" size={20} color="#ffffff" />
                  <Text style={styles.noteText}>
                    Security & Bank Controls
                  </Text>
                </View>
        {/* Profile Options */}
        <View style={styles.profileOptions}>
          <TouchableOpacity style={styles.profileItem}>
            <View style={styles.profileIcon}>
              <Ionicons name="person-outline" size={20} color="#4CAF50" />
            </View>
            <Text style={styles.profileText}>Edit Profile</Text>
            <Ionicons name="chevron-forward" size={20} color="#888" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.profileItem}>
            <View style={styles.profileIcon}>
              <Ionicons name="shield-checkmark-outline" size={20} color="#4CAF50" />
            </View>
            <Text style={styles.profileText}>Security</Text>
            <Ionicons name="chevron-forward" size={20} color="#888" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.profileItem}>
            <View style={styles.profileIcon}>
              <Ionicons name="notifications-outline" size={20} color="#4CAF50" />
            </View>
            <Text style={styles.profileText}>Notifications</Text>
            <Ionicons name="chevron-forward" size={20} color="#888" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.profileItem}>
            <View style={styles.profileIcon}>
              <Ionicons name="card-outline" size={20} color="#4CAF50" />
            </View>
            <Text style={styles.profileText}>Payment Methods</Text>
            <Ionicons name="chevron-forward" size={20} color="#888" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.profileItem}>
            <View style={styles.profileIcon}>
              <Ionicons name="settings-outline" size={20} color="#4CAF50" />
            </View>
            <Text style={styles.profileText}>Settings</Text>
            <Ionicons name="chevron-forward" size={20} color="#888" />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.profileItem} onPress={handleLogout}>
            <View style={styles.profileIcon}>
              <Ionicons name="log-out-outline" size={20} color="#ff6b6b" />
            </View>
            <Text style={[styles.profileText, { color: '#ff6b6b' }]}>Logout</Text>
            <Ionicons name="chevron-forward" size={20} color="#888" />
          </TouchableOpacity>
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
    marginBottom: 40,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.2)',
    marginBottom: 30,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(76, 175, 80, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 20,
  },
  avatarText: {
    color: '#4CAF50',
    fontSize: 24,
    fontWeight: 'bold',
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  userEmail: {
    color: '#888',
    fontSize: 14,
  },
  profileOptions: {
    gap: 10,
  },
  profileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.2)',
  },
  profileIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(76, 175, 80, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  profileText: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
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
    color: '#ffffff',
    fontSize: 14,
    marginLeft: 10,
    lineHeight: 20,
  },
});

export default ProfileScreen;