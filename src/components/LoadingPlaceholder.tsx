import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { Colors, Spacing, BorderRadius } from '../constants/theme';

interface LoadingPlaceholderProps {
  type: 'item-grid' | 'item-list' | 'outfit-card';
  count?: number;
}

const { width } = Dimensions.get('window');
const GRID_ITEM_WIDTH = (width - Spacing.md * 3) / 2;

export const LoadingPlaceholder: React.FC<LoadingPlaceholderProps> = ({
  type,
  count = 4,
}) => {
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(1, { duration: 1500 }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      shimmer.value,
      [0, 0.5, 1],
      [0.3, 0.6, 0.3]
    );
    return { opacity };
  });

  const renderItemGridPlaceholder = () => (
    <Animated.View style={[styles.gridItem, animatedStyle]}>
      <View style={styles.gridImage} />
      <View style={styles.gridContent}>
        <View style={styles.titleBar} />
        <View style={styles.subtitleBar} />
        <View style={styles.priceBar} />
      </View>
    </Animated.View>
  );

  const renderItemListPlaceholder = () => (
    <Animated.View style={[styles.listItem, animatedStyle]}>
      <View style={styles.listImage} />
      <View style={styles.listContent}>
        <View style={styles.titleBar} />
        <View style={styles.subtitleBar} />
        <View style={styles.priceBar} />
      </View>
    </Animated.View>
  );

  const renderOutfitCardPlaceholder = () => (
    <Animated.View style={[styles.outfitCard, animatedStyle]}>
      <View style={styles.outfitImages}>
        <View style={styles.outfitMainImage} />
        <View style={styles.outfitMainImage} />
      </View>
      <View style={styles.outfitSecondaryImages}>
        <View style={styles.outfitSecondaryImage} />
        <View style={styles.outfitSecondaryImage} />
      </View>
      <View style={styles.outfitContent}>
        <View style={styles.titleBar} />
        <View style={styles.tagsRow} />
      </View>
    </Animated.View>
  );

  const renderPlaceholders = () => {
    const placeholders = [];
    for (let i = 0; i < count; i++) {
      switch (type) {
        case 'item-grid':
          placeholders.push(
            <View key={i}>{renderItemGridPlaceholder()}</View>
          );
          break;
        case 'item-list':
          placeholders.push(
            <View key={i}>{renderItemListPlaceholder()}</View>
          );
          break;
        case 'outfit-card':
          placeholders.push(
            <View key={i}>{renderOutfitCardPlaceholder()}</View>
          );
          break;
      }
    }
    return placeholders;
  };

  return (
    <View style={type === 'item-grid' ? styles.gridContainer : styles.container}>
      {renderPlaceholders()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.md,
    justifyContent: 'space-between',
  },
  gridItem: {
    width: GRID_ITEM_WIDTH,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.medium,
    marginBottom: Spacing.md,
  },
  gridImage: {
    width: '100%',
    height: GRID_ITEM_WIDTH * 1.2,
    backgroundColor: Colors.border,
    borderTopLeftRadius: BorderRadius.medium,
    borderTopRightRadius: BorderRadius.medium,
  },
  gridContent: {
    padding: Spacing.sm,
  },
  listItem: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.medium,
    marginBottom: Spacing.md,
    padding: Spacing.sm,
  },
  listImage: {
    width: 80,
    height: 80,
    backgroundColor: Colors.border,
    borderRadius: BorderRadius.medium,
  },
  listContent: {
    flex: 1,
    marginLeft: Spacing.md,
    justifyContent: 'center',
  },
  outfitCard: {
    width: width * 0.8,
    height: 450,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.md,
  },
  outfitImages: {
    flexDirection: 'row',
    padding: Spacing.md,
    flex: 2,
  },
  outfitMainImage: {
    flex: 1,
    backgroundColor: Colors.border,
    borderRadius: BorderRadius.medium,
    marginHorizontal: Spacing.xs / 2,
  },
  outfitSecondaryImages: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    flex: 1,
  },
  outfitSecondaryImage: {
    flex: 1,
    backgroundColor: Colors.border,
    borderRadius: BorderRadius.medium,
    marginHorizontal: Spacing.xs / 2,
  },
  outfitContent: {
    padding: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  titleBar: {
    height: 16,
    backgroundColor: Colors.border,
    borderRadius: BorderRadius.small,
    marginBottom: Spacing.sm,
    width: '70%',
  },
  subtitleBar: {
    height: 12,
    backgroundColor: Colors.border,
    borderRadius: BorderRadius.small,
    marginBottom: Spacing.sm,
    width: '50%',
  },
  priceBar: {
    height: 14,
    backgroundColor: Colors.border,
    borderRadius: BorderRadius.small,
    width: '30%',
  },
  tagsRow: {
    flexDirection: 'row',
    height: 24,
    backgroundColor: Colors.border,
    borderRadius: BorderRadius.small,
    width: '80%',
  },
});