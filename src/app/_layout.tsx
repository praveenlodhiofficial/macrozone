import { ToastProvider } from "react-native-toast-notifications";

import { Stack } from "expo-router";

import { colors } from "@/styles/global";

export default function RootLayout() {
  return (
    <ToastProvider
      placement="top"
      duration={2500}
      animationType="slide-in"
      successColor={colors.header}
      dangerColor={colors.alert}
      warningColor="#f5a623"
      normalColor={colors.surface}
      textStyle={{
        color: colors.text,
        fontSize: 14,
        fontWeight: "500",
        borderRadius: 10,
        padding: 5,
      }}
      offset={50}
      style={{ width: "90%" }}
    >
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </ToastProvider>
  );
}
