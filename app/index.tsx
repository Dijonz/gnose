import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Home screen</Text>
      <Link href="/about" style={styles.button}>
        Go to About screen
      </Link>
      <Link href="/login" style={styles.button}>
        Go to Login screen
      </Link>
      <Link href="/register" style={styles.button}>
        Go to Register screen
      </Link> 
      <Link href="/wallets" style={styles.button}>
        Go to Wallets screen
      </Link>
      <Link href="/wallet_detail" style={styles.button}>
        Go to Wallet Detail screen
      </Link>
      <Link href="/create_wallet" style={styles.button}>
        Go to Create Wallet screen
      </Link>
      <Link href="/distribution_table" style={styles.button}>
        Go to Distribution Table screen
      </Link>
      <Link href="/welcome" style={styles.button}>
        Go to Welcome screen
      </Link>
      <Link href="/about" style={styles.button}>
        Go to About screen
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#fff',
  },
  button: {
    fontSize: 20,
    textDecorationLine: 'underline',
    color: '#fff',
  },
});
