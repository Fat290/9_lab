import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarStyle: { display: 'none' },

        // Tùy chỉnh Header
        headerStyle: {
          backgroundColor: '#f5c542',  // màu nền header
          height: 100,                 // tăng chiều cao header
        },
        headerTitleStyle: {
          fontSize: 28,                 // tăng cỡ chữ title
          fontWeight: 'bold',
          color: '#000',
        },
        headerTitleAlign: 'center',     // căn giữa title
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={28} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        // name="explore"
        // options={{
        //   title: 'Explore',
        //   tabBarIcon: ({ color }) => <IconSymbol size={28} name="paperplane.fill" color={color} />,
        // }}
      />
    </Tabs>
  );
}
