import { StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Explore() {
  return (
    <SafeAreaView style={styles.screen}>
      <Text accessibilityRole="header" style={styles.heading}>Explore</Text>
      <Text style={styles.body}>
        Visit Home to browse stationery, coffee, headphones and refill bottles for North Campus.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 20, backgroundColor: '#FAF9F5' },
  heading: { fontSize: 28, fontWeight: '700', color: '#183D2D' },
  body: { marginTop: 8, fontSize: 16, lineHeight: 24, color: '#48574E' },
});
