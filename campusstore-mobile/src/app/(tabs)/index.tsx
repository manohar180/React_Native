import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '../../components/CategoryCard';
import { categories, type Category } from '../../data/categories';

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const preview = searchQuery.trim();

  function showCategory(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView automaticallyAdjustKeyboardInsets keyboardDismissMode="on-drag" keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text accessibilityRole="header" style={styles.name}>CampusStore</Text>
            <Text style={styles.location}>North Campus</Text>
          </View>
          <Text style={styles.tagline}>From first lecture to last lab.</Text>
          <View style={styles.searchRow}>
            <TextInput
              accessibilityLabel="Search campus essentials"
              placeholder="Search pens, snacks and more"
              placeholderTextColor="#58655D"
              returnKeyType="done"
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={styles.search}
            />
            {searchQuery.length > 0 && (
              <Pressable accessibilityRole="button" accessibilityLabel="Clear search"
                onPress={() => setSearchQuery('')} style={styles.clearButton}>
                <Text style={styles.clearText}>Clear</Text>
              </Pressable>
            )}
          </View>
          {preview.length > 0 && <Text style={styles.preview}>Searching for: {preview}</Text>}
        </View>
        <View style={styles.section}>
          <Text accessibilityRole="header" style={styles.heading}>Shop by Category</Text>
          <Text style={styles.intro}>
            Find a fresh notebook for class, a snack for the library break, or a few essentials for your hostel room.
          </Text>
          <View style={styles.grid}>
            {categories.map(category => (
              <CategoryCard key={category.id} category={category} onPress={showCategory} />
            ))}
          </View>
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
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
    backgroundColor: '#FFFFFF',
    borderColor: '#94AA98',
    borderWidth: 1,
    borderRadius: 8,
  },
  search: {
    flex: 1,
    minWidth: 0,
    color: '#20342A',
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  clearButton: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 12 },
  clearText: { fontSize: 16, fontWeight: '600', color: '#24553B' },
  preview: { color: '#345642', fontSize: 15, marginTop: 10 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 14,
    marginTop: 20,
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
