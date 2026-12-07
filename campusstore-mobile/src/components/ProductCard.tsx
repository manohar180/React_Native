import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';

import type { Product } from '../data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

const photos: Record<string, ImageSourcePropType> = {
  'spiral-notebook': require('../../assets/images/products/spiral-notebook.jpg'),
  'writing-pen': require('../../assets/images/products/writing-pen.jpg'),
  'latte': require('../../assets/images/products/latte.jpg'),
  'cold-brew': require('../../assets/images/products/cold-brew.jpg'),
  'headphones': require('../../assets/images/products/headphones.jpg'),
  'earbuds': require('../../assets/images/products/earbuds.jpg'),
  'campus-bottle': require('../../assets/images/products/campus-bottle.jpg'),
  'sports-bottle': require('../../assets/images/products/sports-bottle.jpg'),
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image accessible={false} source={photos[product.image]} style={styles.photo} />
      <View style={styles.details}>
        <Text numberOfLines={2} style={styles.name}>{product.name}</Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <View style={styles.actions}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            onPress={() => onAdd(product)}
            style={({ pressed }) => [styles.button, pressed && styles.pressed]}
          >
            <Text style={styles.buttonText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderColor: '#CAD6CA',
    borderWidth: 1,
    borderRadius: 8,
  },
  photo: { width: '100%', height: 'auto', aspectRatio: 1.35 },
  details: { flex: 1, gap: 4, padding: 10 },
  name: { color: '#20342A', fontSize: 17, fontWeight: '600' },
  quantity: { color: '#48574E', fontSize: 14 },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 6,
    marginTop: 'auto',
    paddingTop: 6,
  },
  price: { color: '#20342A', fontSize: 16, fontWeight: '600' },
  button: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: 6,
    backgroundColor: '#24553B',
  },
  pressed: { opacity: 0.75 },
  buttonText: { color: '#FFFFFF', fontWeight: '700' },
});
