import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Home() {
  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView automaticallyAdjustKeyboardInsets keyboardDismissMode="on-drag">
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text accessibilityRole="header" style={styles.name}>CampusStore</Text>
            <Text style={styles.location}>North Campus</Text>
          </View>
          <Text style={styles.tagline}>From first lecture to last lab.</Text>
          <TextInput
            accessibilityLabel="Search campus essentials"
            placeholder="Search pens, snacks and more"
            placeholderTextColor="#58655D"
            returnKeyType="done"
            style={styles.search}
          />
        </View>
        <View style={styles.section}>
          <Text accessibilityRole="header" style={styles.heading}>Shop by Category</Text>
          <Text style={styles.intro}>
            Find a fresh notebook for class, a snack for the library break, or a few essentials for your hostel room.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FAF9F5',
  },
  header: {
    backgroundColor: '#E4EDE4',
    borderBottomWidth: 1,
    borderBottomColor: '#C3D2C4',
    paddingHorizontal: 20,
    paddingVertical: 28,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 8,
  },
  name: {
    color: '#183D2D',
    fontSize: 28,
    fontWeight: '700',
  },
  location: {
    color: '#345642',
    fontSize: 14,
    fontWeight: '600',
  },
  tagline: {
    color: '#345642',
    fontSize: 16,
    marginTop: 8,
  },
  search: {
    backgroundColor: '#FFFFFF',
    borderColor: '#94AA98',
    borderWidth: 1,
    borderRadius: 8,
    color: '#20342A',
    fontSize: 16,
    marginTop: 24,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  section: {
    paddingHorizontal: 20,
    paddingVertical: 28,
  },
  heading: {
    color: '#20342A',
    fontSize: 22,
    fontWeight: '700',
  },
  intro: {
    color: '#48574E',
    fontSize: 16,
    lineHeight: 24,
    marginTop: 8,
    maxWidth: 520,
  },
});
