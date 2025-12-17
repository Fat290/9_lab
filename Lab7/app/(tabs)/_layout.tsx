import { Tabs } from "expo-router";
import React from "react";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarStyle: { display: "none" },
        headerStyle: {
          backgroundColor: "#0b1224",
        },
        headerShadowVisible: false,
        headerTintColor: "#7dd3fc",
        headerTitleStyle: {
          fontSize: 18,
          fontWeight: "800",
          letterSpacing: 0.3,
          color: "#e2e8f0",
        },
        headerTitleAlign: "center",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Destiny",
        }}
      />
    </Tabs>
  );
}
