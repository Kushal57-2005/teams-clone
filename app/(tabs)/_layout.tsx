import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useChat } from "@/context/ChatContext";

export default function TabsLayout() {
  const { totalUnreadChatsCount, totalUnreadTeamsCount } = useChat();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#2B8CFF",
        tabBarInactiveTintColor: "#8E8896",
        tabBarStyle: {
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
          backgroundColor: "#FFFFFF",
          borderTopWidth: 1,
          borderTopColor: "#EFECEF",
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Chat",
          tabBarBadge: totalUnreadChatsCount > 0 ? totalUnreadChatsCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: "#2B8CFF",
            fontSize: 10,
            fontWeight: "700",
          },
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="chatbubbles-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="teams"
        options={{
          title: "Teams",
          tabBarBadge: totalUnreadTeamsCount > 0 ? totalUnreadTeamsCount : undefined,
          tabBarBadgeStyle: {
            backgroundColor: "#2B8CFF",
            fontSize: 10,
            fontWeight: "700",
          },
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people-outline" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="meet"
        options={{
          title: "Meet",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "videocam" : "videocam-outline"}
              size={size}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="calls"
        options={{
          title: "Calls",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="call-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
