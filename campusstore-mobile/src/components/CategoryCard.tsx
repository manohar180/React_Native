import { Image, Pressable, StyleSheet, Text } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import type { Category } from '../data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

// Metro needs a literal path for each bundled photo.
const photos: Record<string, ImageSourcePropType> = {
  notebooks: require('../../assets/images/categories/notebooks.jpg'),
  coffee: require('../../assets/images/categories/coffee.jpg'),
  headphones: require('../../assets/images/categories/headphones.jpg'),
  bottles: require('../../assets/images/categories/bottles.jpg'),
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={category.name}
      onPress={() => onPress(category)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <Image accessible={false} source={photos[category.image]} style={styles.photo} />
      <Text style={styles.name}>{category.name}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderColor: '#CAD6CA',
    borderWidth: 1,
    borderRadius: 8,
    overflow: 'hidden',
  },
  pressed: { opacity: 0.75 },
  photo: { width: '100%', height: 'auto', aspectRatio: 1.6 },
  name: {
    color: '#20342A',
    fontWeight: '600',
    fontSize: 16,
    padding: 12,
  },
});
