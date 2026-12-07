import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { products, type Product } from '../../data/products';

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
      {category ? (
        <FlatList
          contentInsetAdjustmentBehavior="always"
          contentContainerStyle={styles.content}
          data={categoryProducts}
          renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
          keyExtractor={item => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          ListHeaderComponent={
            <View style={styles.header}>
              <Text accessibilityRole="header" style={styles.title}>{category.name}</Text>
              <Text style={styles.body}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'}
              </Text>
              <Text style={styles.identifier}>Category ID: {category.id}</Text>
            </View>
          }
          ListEmptyComponent={
            <Text style={styles.body}>
              No products are listed here yet. Visit another category on Home.
            </Text>
          }
        />
      ) : (
        <ScrollView contentInsetAdjustmentBehavior="always" contentContainerStyle={styles.content}>
          <Text accessibilityRole="header" style={styles.title}>Category not found</Text>
          <Text style={styles.body}>Return to Home to choose an available category.</Text>
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FAF9F5' },
  content: { padding: 16, gap: 12 },
  header: { gap: 4, paddingBottom: 4 },
  row: { justifyContent: 'space-between' },
  title: { fontSize: 26, fontWeight: '700', color: '#183D2D' },
  body: { fontSize: 16, lineHeight: 24, color: '#48574E' },
  identifier: { fontSize: 14, color: '#345642' },
});
