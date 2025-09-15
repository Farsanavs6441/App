import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from 'react-native-reanimated';
import { Colors, Typography, BorderRadius, Spacing, Accessibility } from '../constants/theme';
import { Item, ViewMode, Outfit } from '../types';
import { Ionicons } from '@expo/vector-icons';
import { useBookmarks } from '../contexts/BookmarkContext';

interface ItemCardProps {
  item: Item | Outfit;
  viewMode: ViewMode;
  index: number;
  onPress?: () => void;
  type?: 'item' | 'outfit';
}

const { width } = Dimensions.get('window');
const GRID_ITEM_WIDTH = (width - Spacing.md * 3) / 2;

export const ItemCard: React.FC<ItemCardProps> = ({
  item,
  viewMode,
  index,
  onPress,
  type = 'item',
}) => {
  const scale = useSharedValue(1);
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const isOutfit = type === 'outfit' || 'title' in item;
  const singleItem = !isOutfit ? (item as Item) : null;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, { damping: 15, stiffness: 150 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, { damping: 15, stiffness: 150 });
  };

  const outfit = isOutfit ? (item as Outfit) : null;
  
  const handleBookmarkPress = () => {
    if (singleItem) {
      toggleBookmark(singleItem);
    }
  };

  if (viewMode === 'list') {return (
  <Animated.View
    entering={FadeInDown.delay(index * 50).springify()}
    style={[styles.gridContainer, animatedStyle]}
  >
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={0.9}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={singleItem ? `${singleItem.name}, ${singleItem.category}` : "Fashion item"}
      accessibilityHint="Tap to view item details"
      hitSlop={Accessibility.hitSlop}
    >
      {/* Card Image Container */}
      <View style={styles.imageContainer}>
        {isOutfit ? (
          <View style={styles.gridOutfitDisplay}>
            <Image source={{ uri: outfit!.top.image }} style={styles.gridOutfitTop} />
            <Image source={{ uri: outfit!.bottom.image }} style={styles.gridOutfitBottom} />
            <Image source={{ uri: outfit!.footwear.image }} style={styles.gridOutfitFootwear} />
          </View>
        ) : (
          <Image source={{ uri: singleItem!.image }} style={styles.gridImage} />
        )}

        {/* Bookmark */}
        <TouchableOpacity
          style={styles.bookmarkButton}
          onPress={handleBookmarkPress}
          activeOpacity={0.7}
          accessible={true}
          accessibilityRole="button"
          accessibilityLabel={singleItem && isBookmarked(singleItem.id) ? "Remove from bookmarks" : "Add to bookmarks"}
          accessibilityHint={singleItem && isBookmarked(singleItem.id) ? "Removes this item from your bookmarks" : "Adds this item to your bookmarks"}
          hitSlop={Accessibility.hitSlop}
        >
          <Ionicons
            name={singleItem && isBookmarked(singleItem.id) ? "bookmark" : "bookmark-outline"}
            size={20}
            color={singleItem && isBookmarked(singleItem.id) ? "#4A4A4A" : "#666"}
          />
        </TouchableOpacity>

        {/* Category chip (bottom-left) */}
        {!isOutfit && (
          <View style={styles.bottomLeftOverlay}>
            <View style={styles.typeIconContainer}>
              <Ionicons
                name={
                  singleItem!.category === "Tops"
                    ? "shirt-outline"
                    : singleItem!.category === "Bottoms"
                    ? "walk-outline"
                    : singleItem!.category === "Footwear"
                    ? "footsteps-outline"
                    : singleItem!.category === "Outerwear"
                    ? "layers-outline"
                    : singleItem!.style?.[0] === "Leisure"
                    ? "ribbon-outline"
                    : "help-outline"
                }
                size={16}
                color={
                  singleItem!.category === "Tops"
                    ? "#FF6B6B"
                    : singleItem!.category === "Bottoms"
                    ? "#4ECDC4"
                    : singleItem!.category === "Footwear"
                    ? "#45B7D1"
                    : singleItem!.category === "Outerwear"
                    ? "#96CEB4"
                    : singleItem!.style?.[0] === "Leisure"
                    ? "#F39C12"
                    : "#9B59B6"
                }
              />
            </View>
            <View style={styles.categoryContainer}>
              <Text style={styles.categoryText} numberOfLines={1}>
                {singleItem!.style?.[0] || "Fashion"}
              </Text>
            </View>
          </View>
        )}
      </View>
    </TouchableOpacity>

    {/* Product name BELOW the card */}
    {!isOutfit && (
      <Text style={styles.itemNameBelowCard} numberOfLines={2}>
        {singleItem!.name}
      </Text>
    )}
  </Animated.View>
);

    
  }

  return (
    <Animated.View
      entering={FadeInDown.delay(index * 50).springify()}
      style={[styles.gridContainer, animatedStyle]}
    >
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={singleItem ? `${singleItem.name}, ${singleItem.category}` : "Fashion item"}
        accessibilityHint="Tap to view item details"
        hitSlop={Accessibility.hitSlop}
      >
        <View style={styles.imageContainer}>
          {isOutfit ? (
            <View style={styles.gridOutfitDisplay}>
              <Image source={{ uri: outfit!.top.image }} style={styles.gridOutfitTop} />
              <Image source={{ uri: outfit!.bottom.image }} style={styles.gridOutfitBottom} />
              <Image source={{ uri: outfit!.footwear.image }} style={styles.gridOutfitFootwear} />
            </View>
          ) : (
            <Image source={{ uri: singleItem!.image }} style={styles.gridImage} />
          )}

          {/* Bookmark top-right */}
          <TouchableOpacity
            style={styles.bookmarkButton}
            onPress={handleBookmarkPress}
            activeOpacity={0.7}
            accessible={true}
            accessibilityRole="button"
            accessibilityLabel={singleItem && isBookmarked(singleItem.id) ? "Remove from bookmarks" : "Add to bookmarks"}
            accessibilityHint={singleItem && isBookmarked(singleItem.id) ? "Removes this item from your bookmarks" : "Adds this item to your bookmarks"}
            hitSlop={Accessibility.hitSlop}
          >
            <Ionicons
              name={singleItem && isBookmarked(singleItem.id) ? 'bookmark' : 'bookmark-outline'}
              size={20}
              color={singleItem && isBookmarked(singleItem.id) ? '#4A4A4A' : '#666'}
            />
          </TouchableOpacity>

          {/* Bottom-left chip */}
          {!isOutfit && (
            <View style={styles.bottomLeftOverlay}>
              <View style={styles.typeIconContainer}>
                <Ionicons
                  name={
                    singleItem!.category === 'Tops'
                      ? 'shirt-outline'
                      : singleItem!.category === 'Bottoms'
                      ? 'walk-outline'
                      : singleItem!.category === 'Footwear'
                      ? 'footsteps-outline'
                      : singleItem!.category === 'Outerwear'
                      ? 'layers-outline'
                      : singleItem!.style?.[0] === 'Leisure'
                      ? 'ribbon-outline'
                      : 'help-outline'
                  }
                  size={20}
                  color={
                    singleItem!.category === 'Tops'
                      ? '#FF6B6B'
                      : singleItem!.category === 'Bottoms'
                      ? '#4ECDC4'
                      : singleItem!.category === 'Footwear'
                      ? '#45B7D1'
                      : singleItem!.category === 'Outerwear'
                      ? '#96CEB4'
                      : singleItem!.style?.[0] === 'Leisure'
                      ? '#F39C12'
                      : '#9B59B6'
                  }
                />
              </View>
              <View style={styles.categoryContainer}>
                <Text style={styles.categoryText} numberOfLines={1}>
                  {singleItem!.style && singleItem!.style.length > 0
                    ? singleItem!.style[0]
                    : 'Fashion'}
                </Text>
              </View>
            </View>
          )}
        </View>

        {/* Item name below card */}
        {!isOutfit && (
          <Text style={styles.itemNameBelowCard} numberOfLines={2}>
            {singleItem!.name}
          </Text>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
 gridContainer: {
  width: GRID_ITEM_WIDTH,
  marginBottom: Spacing.lg, // extra space for name text
},
imageContainer: {
  position: "relative",
  backgroundColor: Colors.background,
  borderRadius: BorderRadius.medium,
  overflow: "hidden",
  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowRadius: 6,
  elevation: 3,
},
gridImage: {
  width: "100%",
  height: GRID_ITEM_WIDTH * 1.2,
  resizeMode: "contain",
  backgroundColor: Colors.surface,
},
itemNameBelowCard: {
  fontSize: 14,
  fontWeight: "600",
  color: "#333",
  marginTop: 6,
  textAlign: "left",
},

  listContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.medium,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    padding: Spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
 
  listImage: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.medium,
    backgroundColor: Colors.surface,
  },
  gridOutfitDisplay: {
    width: '100%',
    height: GRID_ITEM_WIDTH * 1.2,
    borderTopLeftRadius: BorderRadius.medium,
    borderTopRightRadius: BorderRadius.medium,
    backgroundColor: Colors.surface,
    position: 'relative',
  },
  gridOutfitTop: {
    position: 'absolute',
    top: '5%',
    left: '25%',
    width: '50%',
    height: '30%',
    resizeMode: 'contain',
    zIndex: 2,
  },
  gridOutfitBottom: {
    position: 'absolute',
    top: '30%',
    left: '20%',
    width: '60%',
    height: '35%',
    resizeMode: 'contain',
    zIndex: 1,
  },
  gridOutfitFootwear: {
    position: 'absolute',
    bottom: '10%',
    left: '30%',
    width: '40%',
    height: '20%',
    resizeMode: 'contain',
    zIndex: 3,
  },
  listOutfitDisplay: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.medium,
    backgroundColor: Colors.surface,
    position: 'relative',
  },
  listOutfitTop: {
    position: 'absolute',
    top: '5%',
    left: '25%',
    width: '50%',
    height: '30%',
    resizeMode: 'contain',
    zIndex: 2,
  },
  listOutfitBottom: {
    position: 'absolute',
    top: '30%',
    left: '20%',
    width: '60%',
    height: '35%',
    resizeMode: 'contain',
    zIndex: 1,
  },
  listOutfitFootwear: {
    position: 'absolute',
    bottom: '10%',
    left: '30%',
    width: '40%',
    height: '20%',
    resizeMode: 'contain',
    zIndex: 3,
  },
  listContent: {
    flex: 1,
    marginLeft: Spacing.md,
    justifyContent: 'center',
  },
  listName: {
    ...Typography.subtitle,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  bookmarkButton: {
    position: 'absolute',
    top: Spacing.sm,
    right: Spacing.sm,
    backgroundColor: 'rgba(255,255,255,0.95)',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minWidth: Accessibility.minTouchTarget,
    minHeight: Accessibility.minTouchTarget,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  bottomLeftOverlay: {
    position: 'absolute',
    bottom: Spacing.sm,
    left: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  typeIconContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 6,
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 28,
    minHeight: 28,
    marginRight: 6,
    borderWidth: 1,
    borderColor: 'rgba(74, 144, 226, 0.2)',
  },
  categoryContainer: {
    backgroundColor: 'rgba(240, 240, 240, 0.95)',
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 3,
    minHeight: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#888',
    textAlign: 'center',
  },
  itemNameBelowCard: {
    fontSize: 12,
    fontWeight: '400',
    color: '#888',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 4,
    lineHeight: 16,
  },
});

