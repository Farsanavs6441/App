import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Animated, {
  FadeIn,
  FadeOut,
  SlideInDown,
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from 'react-native-reanimated';
import { Colors, Typography, BorderRadius, Spacing } from '../constants/theme';
import { Item } from '../types';

interface OutfitDetailCardProps {
  visible: boolean;
  outfitTitle: string;
  topwearItems: Item[];
  bottomwearItems: Item[];
  footwearItems: Item[];
  onClose: () => void;
  onItemSelect?: (item: Item, category: string) => void;
}

const { width, height } = Dimensions.get('window');

export const OutfitDetailCard: React.FC<OutfitDetailCardProps> = ({
  visible,
  outfitTitle,
  topwearItems,
  bottomwearItems,
  footwearItems,
  onClose,
  onItemSelect,
}) => {
  if (!visible) return null;

  const ItemCard = ({ item, category }: { item: Item; category: string }) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const handlePress = () => {
      scale.value = withSpring(0.95, { damping: 15, stiffness: 150 });
      setTimeout(() => {
        scale.value = withSpring(1, { damping: 15, stiffness: 150 });
      }, 100);
      onItemSelect?.(item, category);
    };

    return (
      <Animated.View style={[styles.itemCard, animatedStyle]}>
        <TouchableOpacity onPress={handlePress} activeOpacity={0.9}>
          <Image source={{ uri: item.image }} style={styles.itemImage} />
          <View style={styles.itemInfo}>
            <Text style={styles.itemName} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.itemPrice}>${item.price}</Text>
            {!item.inStock && (
              <View style={styles.outOfStock}>
                <Text style={styles.outOfStockText}>Out of Stock</Text>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const CategorySection = ({
    title,
    items,
    category,
  }: {
    title: string;
    items: Item[];
    category: string;
  }) => (
    <View style={styles.categorySection}>
      <View style={styles.categoryHeader}>
        <Text style={styles.categoryTitle}>{title}</Text>
        <Text style={styles.itemCount}>{items.length} options</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.itemsScroll}
      >
        {items.map((item) => (
          <ItemCard key={item.id} item={item} category={category} />
        ))}
      </ScrollView>
    </View>
  );

  return (
    <Animated.View
      entering={FadeIn}
      exiting={FadeOut}
      style={styles.overlay}
    >
      <TouchableOpacity
        style={styles.backdrop}
        onPress={onClose}
        activeOpacity={1}
      />
      <Animated.View
        entering={SlideInDown.springify()}
        style={styles.container}
      >
        <View style={styles.handle} />
        <View style={styles.header}>
          <Text style={styles.title}>{outfitTitle}</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.previewSection}>
            <Text style={styles.previewTitle}>Complete the Look</Text>
            <View style={styles.previewImages}>
              {topwearItems[0] && (
                <View style={styles.previewItem}>
                  <Image
                    source={{ uri: topwearItems[0].image }}
                    style={styles.previewImage}
                  />
                </View>
              )}
              {bottomwearItems[0] && (
                <View style={styles.previewItem}>
                  <Image
                    source={{ uri: bottomwearItems[0].image }}
                    style={styles.previewImage}
                  />
                </View>
              )}
              {footwearItems[0] && (
                <View style={styles.previewItem}>
                  <Image
                    source={{ uri: footwearItems[0].image }}
                    style={styles.previewImage}
                  />
                </View>
              )}
            </View>
          </View>

          <CategorySection
            title="Topwear"
            items={topwearItems}
            category="topwear"
          />
          <CategorySection
            title="Bottomwear"
            items={bottomwearItems}
            category="bottomwear"
          />
          <CategorySection
            title="Footwear"
            items={footwearItems}
            category="footwear"
          />
        </ScrollView>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.background,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    maxHeight: height * 0.85,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: Colors.border,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: Spacing.sm,
    marginBottom: Spacing.xs,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  title: {
    ...Typography.title,
    color: Colors.text.primary,
  },
  closeButton: {
    padding: Spacing.xs,
  },
  closeText: {
    fontSize: 24,
    color: Colors.text.secondary,
  },
  scrollContent: {
    paddingBottom: Spacing.xxl,
  },
  previewSection: {
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
    marginBottom: Spacing.md,
  },
  previewTitle: {
    ...Typography.subtitle,
    color: Colors.text.primary,
    marginBottom: Spacing.md,
  },
  previewImages: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.md,
  },
  previewItem: {
    width: 100,
    height: 120,
    borderRadius: BorderRadius.medium,
    overflow: 'hidden',
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  previewImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  categorySection: {
    marginBottom: Spacing.lg,
  },
  categoryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  categoryTitle: {
    ...Typography.subtitle,
    fontWeight: '700',
    color: Colors.text.primary,
  },
  itemCount: {
    ...Typography.caption,
    color: Colors.text.secondary,
  },
  itemsScroll: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  itemCard: {
    width: 120,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.medium,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
    marginRight: Spacing.md,
  },
  itemImage: {
    width: 120,
    height: 150,
    borderTopLeftRadius: BorderRadius.medium,
    borderTopRightRadius: BorderRadius.medium,
    backgroundColor: Colors.surface,
  },
  itemInfo: {
    padding: Spacing.sm,
  },
  itemName: {
    ...Typography.caption,
    fontWeight: '600',
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  itemPrice: {
    ...Typography.body,
    fontWeight: '700',
    color: Colors.primary,
  },
  outOfStock: {
    position: 'absolute',
    top: Spacing.xs,
    right: Spacing.xs,
    backgroundColor: Colors.error,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: BorderRadius.small,
  },
  outOfStockText: {
    ...Typography.tiny,
    color: Colors.text.inverse,
    fontWeight: '600',
  },
});