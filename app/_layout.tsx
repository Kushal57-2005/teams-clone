import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ChatProvider } from "@/context/ChatContext";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ChatProvider>
        <StatusBar style="dark" backgroundColor="#FFFFFF" />
        <Stack
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="chat/[id]" />
          <Stack.Screen
            name="call"
            options={{
              presentation: "fullScreenModal",
              animation: "fade",
            }}
          />
          <Stack.Screen
            name="personal-call"
            options={{
              presentation: "fullScreenModal",
              animation: "fade",
            }}
          />
        </Stack>
      </ChatProvider>
    </SafeAreaProvider>
  );
}
