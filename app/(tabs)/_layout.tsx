import { Tabs } from 'expo-router';
import React from 'react';
import CustomMenubar from '@/components/CustomMenubar';

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomMenubar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* ========== VISIBLE TABS (These 4 will show in the tab bar) ========== */}
      
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarLabel: 'Home',
        }}
      />
      
      <Tabs.Screen
        name="HistoryScreen"
        options={{
          title: 'History',
          tabBarLabel: 'History',
        }}
      />
      
      <Tabs.Screen
        name="support"
        options={{
          title: 'Support',
          tabBarLabel: 'Support',
        }}
      />
      
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarLabel: 'Profile',
        }}
      />

      {/* ========== HIDDEN SCREENS (Won't show in tab bar) ========== */}
      
      {/* <Tabs.Screen
        name="EnterPhoneScreen"
        options={{
          href: null, // Hide from tab bar
        }}
      />
      
      <Tabs.Screen
        name="SendMoneyAmountScreen"
        options={{
          href: null, // Hide from tab bar
        }}
      />
      
      <Tabs.Screen
        name="VerificationScreen"
        options={{
          href: null, // Hide from tab bar
        }}
      />
      
      <Tabs.Screen
        name="WelcomeScreen"
        options={{
          href: null, // Hide from tab bar
        }}
      /> */}
    </Tabs>
  );
}
