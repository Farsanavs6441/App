import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
  interpolate,
  Extrapolate,
} from 'react-native-reanimated';
import { Colors, Typography, BorderRadius, Spacing } from '../constants/theme';
import { Outfit } from '../types';

interface OutfitCardProps {
  outfit: Outfit;
  index: number;
  scrollX: Animated.SharedValue<number>;
  onPress?: () => void;
}

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.8;
const CARD_HEIGHT = 450;
const SPACING = Spacing.md;

export const OutfitCard: React.FC<OutfitCardProps> = ({
  outfit,
  index,
  scrollX,
  onPress,
}) => {
  const scale = useSharedValue(1);

  const inputRange = [
    (index - 1) * (CARD_WIDTH + SPACING),
    index * (CARD_WIDTH + SPACING),
    (index + 1) * (CARD_WIDTH + SPACING),
  ];

  const animatedStyle = useAnimatedStyle(() => {
    const scaleValue = interpolate(
      scrollX.value,
      inputRange,
      [0.85, 1, 0.85],
      Extrapolate.CLAMP
    );

    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.6, 1, 0.6],
      Extrapolate.CLAMP
    );

    const translateY = interpolate(
      scrollX.value,
      inputRange,
      [20, 0, 20],
      Extrapolate.CLAMP
    );

    return {
      transform: [
        { scale: scaleValue * scale.value },
        { translateY },
      ],
      opacity,
    };
  });

  const handlePressIn = () => {
    scale.value = withSpring(0.95, {
      damping: 15,
      stiffness: 150,
    });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, {
      damping: 15,
      stiffness: 150,
    });
  };

  return (
    <Animated.View style={[styles.container, animatedStyle]}>
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
      >
        <View style={styles.card}>
          <View style={styles.imagesContainer}>
            <View style={styles.outfitDisplay}>
              <View style={styles.topSection}>
                <Image source={{ uri: outfit.top.image }} style={styles.topImage} />
              </View>
              <View style={styles.bottomSection}>
                <Image source={{ uri: outfit.bottom.image }} style={styles.bottomImage} />
              </View>
              <View style={styles.footwearSection}>
                <Image source={{ uri: outfit.footwear.image }} style={styles.footwearImage} />
              </View>
            </View>
            <View style={styles.itemsGrid}>
              <View style={styles.gridItem}>
                <Image source={{ uri: outfit.top.image }} style={styles.gridImage} />
                <Text style={styles.gridLabel}>TOP</Text>
              </View>
              <View style={styles.gridItem}>
                <Image source={{ uri: outfit.bottom.image }} style={styles.gridImage} />
                <Text style={styles.gridLabel}>BOTTOM</Text>
              </View>
              <View style={styles.gridItem}>
                <Image source={{ uri: outfit.footwear.image }} style={styles.gridImage} />
                <Text style={styles.gridLabel}>SHOES</Text>
              </View>
              {outfit.outerwear && (
                <View style={styles.gridItem}>
                  <Image source={{ uri: outfit.outerwear.image }} style={styles.gridImage} />
                  <Text style={styles.gridLabel}>OUTER</Text>
                </View>
              )}
            </View>
          </View>

          <View style={styles.content}>
            <Text style={styles.title} numberOfLines={1}>
              {outfit.title}
            </Text>
            <View style={styles.tagsContainer}>
              {outfit.tags.map((tag, idx) => (
                <View key={idx} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
            <View style={styles.footer}>
              <Text style={styles.likes}>❤️ {outfit.likes}</Text>
              <TouchableOpacity style={styles.saveButton}>
                <Text style={styles.saveButtonText}>Save Outfit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    marginHorizontal: SPACING / 2,
    marginBottom: Spacing.lg,
  },
  card: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 8,
    overflow: 'hidden',
  },
  imagesContainer: {
    flex: 1,
    padding: Spacing.md,
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  outfitDisplay: {
    flex: 1.5,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.medium,
    overflow: 'hidden',
    position: 'relative',
  },
  topSection: {
    position: 'absolute',
    top: '5%',
    left: '25%',
    width: '50%',
    height: '30%',
    zIndex: 2,
  },
  bottomSection: {
    position: 'absolute',
    top: '30%',
    left: '20%',
    width: '60%',
    height: '35%',
    zIndex: 1,
  },
  footwearSection: {
    position: 'absolute',
    bottom: '10%',
    left: '30%',
    width: '40%',
    height: '20%',
    zIndex: 3,
  },
  topImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  bottomImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  footwearImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  itemsGrid: {
    flex: 1,
    justifyContent: 'space-between',
  },
  gridItem: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.small,
    padding: Spacing.xs,
    marginBottom: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  gridImage: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: BorderRadius.small,
    backgroundColor: Colors.surface,
    resizeMode: 'cover',
  },
  gridLabel: {
    ...Typography.tiny,
    color: Colors.text.secondary,
    textAlign: 'center',
    marginTop: Spacing.xs,
    fontWeight: '600',
  },
  content: {
    padding: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  title: {
    ...Typography.subtitle,
    fontWeight: '700',
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: Spacing.sm,
  },
  tag: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.round,
    marginRight: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  tagText: {
    ...Typography.caption,
    color: Colors.text.secondary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  likes: {
    ...Typography.body,
    color: Colors.text.secondary,
  },
  saveButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
  },
  saveButtonText: {
    ...Typography.caption,
    color: Colors.text.inverse,
    fontWeight: '600',
  },
});