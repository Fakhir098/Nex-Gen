import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Image
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
const logo = require('../../assets/images/logo.png');

export default function WalletScreen() {
  const router = useRouter();

  const recentActivities = [
    { id: 1, icon: 'arrow-up', title: 'Transfer to Mom', amount: '$50.00', type: 'credit' },
    { id: 2, icon: 'cash-outline', title: 'ATM Withdrawal', amount: '-$100.00', type: 'debit' },
    { id: 3, icon: 'cafe-outline', title: 'Paid Coffee', amount: '-$4.50', type: 'debit' },
  ];

  const renderActivityIcon = (icon: string) => {
    switch (icon) {
      case 'arrow-up':
        return (
          <View style={styles.activityIconBox}>
            <Ionicons name="arrow-up" size={20} color="#4CAF50" />
          </View>
        );
      case 'cash-outline':
        return (
          <View style={styles.activityIconBox}>
            <Ionicons name="cash-outline" size={20} color="#4CAF50" />
          </View>
        );
      case 'cafe-outline':
        return (
          <View style={styles.activityIconBox}>
            <Ionicons name="cafe-outline" size={20} color="#4CAF50" />
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <LinearGradient
      colors={['#1a1a1a', '#1a1a1a', '#1a1a1a']}
      style={styles.container}
    >
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

      <View style={styles.content}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          {/* <View style={styles.logoWrapper}>
            <Text style={styles.logoN}>N</Text>
            <View style={styles.logoXWrapper}>
              <Text style={styles.logoX}>X</Text>
              <View style={styles.logoLines}>
                <View style={styles.logoLine} />
                <View style={styles.logoLine} />
                <View style={styles.logoLine} />
              </View>
            </View>
          </View> */}
          <View style={styles.logoContainer}>
            <Image
              source={logo}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.appName}>NexGenPay eWallet</Text>
        </View>

        {/* Balance */}
        <View style={styles.balanceContainer}>
          <Text style={styles.balance}>$250.00</Text>
          <Text style={styles.currency}>USD</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/send/amount')}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['rgba(76, 175, 80, 0.3)', 'rgba(76, 175, 80, 0.15)']}
              style={styles.actionButtonGradient}
            >
              <View style={styles.actionIconContainer}>
                <Ionicons name="arrow-up" size={24} color="#4CAF50" />
              </View>
              <Text style={styles.actionText}>Send</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/withdraw/amount')}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['rgba(76, 175, 80, 0.3)', 'rgba(76, 175, 80, 0.15)']}
              style={styles.actionButtonGradient}
            >
              <View style={styles.actionIconContainer}>
                <Ionicons name="cash-outline" size={24} color="#4CAF50" />
              </View>
              <Text style={styles.actionText}>Withdraw</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => router.push('/pay/amount')}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['rgba(76, 175, 80, 0.3)', 'rgba(76, 175, 80, 0.15)']}
              style={styles.actionButtonGradient}
            >
              <View style={styles.actionIconContainer}>
                <Ionicons name="card-outline" size={24} color="#4CAF50" />
              </View>
              <Text style={styles.actionText}>Pay</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Access Verified */}
        <View style={styles.verifiedContainer}>
          <LinearGradient
            colors={['rgba(76, 175, 80, 0.2)', 'rgba(76, 175, 80, 0.05)']}
            style={styles.verifiedGradient}
          >
            <View style={styles.shieldIconContainer}>
              <Ionicons name="shield-checkmark" size={28} color="#4CAF50" />
            </View>
            <View style={styles.verifiedTextContainer}>
              <Text style={styles.verifiedTitle}>Bank-Owned Wallet</Text>
              <Text style={styles.verifiedSubtitle}>Instant Settlement Enabled</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Recent Activity */}
        <View style={styles.recentActivityContainer}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>

          {recentActivities.map((activity) => (
            <TouchableOpacity
              key={activity.id}
              style={styles.activityItem}
              activeOpacity={0.7}
            >
              <LinearGradient
                colors={['rgba(40, 40, 40, 0.8)', 'rgba(30, 30, 30, 0.6)']}
                style={styles.activityItemGradient}
              >
                {renderActivityIcon(activity.icon)}
                <Text style={styles.activityTitle}>{activity.title}</Text>
                <Text style={[
                  styles.activityAmount,
                  activity.type === 'debit' && styles.debitAmount
                ]}>
                  {activity.amount}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  content: {
    paddingBottom: 20,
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
    height: 140,
    marginTop: -30,
  },
  logoWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoN: {
    fontSize: 42,
    fontWeight: '900',
    color: '#4CAF50',
    letterSpacing: -2,
  },
  logoXWrapper: {
    position: 'relative',
  },
  logoX: {
    fontSize: 42,
    fontWeight: '900',
    color: '#4CAF50',
    letterSpacing: -2,
  },
  logoLines: {
    position: 'absolute',
    left: -10,
    top: 9,
  },
  logoLine: {
    width: 16,
    height: 2.5,
    backgroundColor: '#4CAF50',
    marginBottom: 2.5,
    borderRadius: 2,
  },
  appName: {
    color: '#b0b0b0',
    fontSize: 10,
    marginTop: -24,
    letterSpacing: 0.5,
  },
  balanceContainer: {
    alignItems: 'center',
    marginVertical: 6,
  },
  balance: {
    fontSize: 28,
    fontWeight: '700',
    color: '#4CAF50',
    letterSpacing: -1,
  },
  currency: {
    color: '#808080',
    fontSize: 16,
    marginTop: 3,
    letterSpacing: 1,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  actionButton: {
    width: 95,
  },
  actionButtonGradient: {
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(76, 175, 80, 0.4)',
  },
  actionText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  actionIconContainer: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  verifiedContainer: {
    marginHorizontal: 30,
    marginBottom: 10,
    borderRadius: 14,
    overflow: 'hidden',
  },
  verifiedGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.3)',
    borderRadius: 14,
  },
  shieldIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 24,
    backgroundColor: 'rgba(76, 175, 80, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  verifiedTextContainer: {
    flex: 1,
  },
  verifiedTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  verifiedSubtitle: {
    color: '#909090',
    fontSize: 10,
    letterSpacing: 0.1,
  },
  recentActivityContainer: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    color: '#909090',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 12,
    marginBottom: 16,
    letterSpacing: 0.3,
  },
  activityItem: {
    marginBottom: 12,
    borderRadius: 14,
    overflow: 'hidden',
  },
  activityItemGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(76, 175, 80, 0.15)',
    borderRadius: 14,
  },
  activityIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: 'rgba(76, 175, 80, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityTitle: {
    flex: 1,
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  activityAmount: {
    color: '#4CAF50',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  debitAmount: {
    color: '#ff6b6b',
  },
});