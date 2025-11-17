import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index"                        options={{ title: 'Home' }} />
      <Stack.Screen name="login"                        options={{ title: 'Login' }} />
      <Stack.Screen name="register"                     options={{ title: 'Register' }} />
      <Stack.Screen name="welcome"                      options={{ title: 'Welcome' }} />
      <Stack.Screen name="create_wallet"                options={{ title: 'Create_Wallet' }} />
      <Stack.Screen name="wallet_detail"                options={{ title: 'Wallet_Detail' }} />
      <Stack.Screen name="wallets"                      options={{ title: 'Wallets' }} />
      <Stack.Screen name="distribution_table"           options={{ title: 'Distribution Table' }} />
    </Stack>
  );
}
