import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '../../components/ProductCard';
import { products, type Product } from '../../data/products';
import { categories } from '../../data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find(item => item.id === id);

  const categoryProducts = products.filter(product => product.categoryId === id);

  function handleAdd(product: Product) {
    Alert.alert(product.name, 'Cart coming soon.');
  }

  return (
    <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.screen}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      <ScrollView contentInsetAdjustmentBehavior="always" contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>
          {category?.name ?? 'Category not found'}
        </Text>
        {category ? (
          <>
            <Text style={styles.identifier}>Category ID: {category.id}</Text>
            {categoryProducts.map(product => (
              <ProductCard key={product.id} product={product} onAdd={handleAdd} />
            ))}
          </>
        ) : (
          <Text style={styles.body}>Return to Home to choose an available category.</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FAF9F5' },
  content: { padding: 20, gap: 10 },
  title: { fontSize: 26, fontWeight: '700', color: '#183D2D' },
  body: { fontSize: 16, lineHeight: 24, color: '#48574E' },
  identifier: { fontSize: 14, color: '#345642' },
});
