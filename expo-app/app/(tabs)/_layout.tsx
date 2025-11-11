import { Tabs } from "expo-router";
import React from "react";

import { Icon } from "@/components/ui/icon";
import { useClientOnlyValue } from "@/components/useClientOnlyValue";
import { GraduationCapIcon, School2Icon } from "lucide-react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "text-info-400 dark:text-primary-950",
        // Disable the static render of the header on web
        // to prevent a hydration error in React Navigation v6.
        headerShown: useClientOnlyValue(false, true),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Escolas",
          tabBarIcon: ({ color }) => (
            <Icon className={color} as={School2Icon} />
          ),
        }}
      />
      <Tabs.Screen
        name="class"
        options={{
          title: "Turmas",
          tabBarIcon: ({ color }) => (
            <Icon className={color} as={GraduationCapIcon} />
          ),
        }}
      />
    </Tabs>
  );
}
