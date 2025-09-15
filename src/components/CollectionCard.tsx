import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  withSpring,
  useSharedValue,
  withTiming,
  interpolate,
  SlideInUp,
  FadeIn,
} from "react-native-reanimated";
import { Ionicons } from "@expo/vector-icons";
import { Animation, Accessibility } from "../constants/theme";

interface Collection {
  id: string;
  images: string[];
  category: string;
  title: string;
}

interface CollectionCardProps {
  collection: Collection;
  index: number;
  onPress?: () => void;
  onBookmarkChange?: (saved: boolean) => void;
}

const { width, height } = Dimensions.get("window");
const CARD_WIDTH = width - 32;
const CARD_HEIGHT = height * 0.4; // 40% of screen height for better responsiveness
const IS_SMALL_SCREEN = width < 375;

export const CollectionCard: React.FC<CollectionCardProps> = ({
  collection,
  index,
  onPress,
  onBookmarkChange,
}) => {
  const [saved, setSaved] = useState(false);
  const scale = useSharedValue(1);
  const opacity = useSharedValue(0);
  const translateY = useSharedValue(50);

  // Enhanced entrance animation
  React.useEffect(() => {
    const delay = index * 100;
    opacity.value = withTiming(1, { duration: Animation.timing.medium + delay });
    translateY.value = withTiming(0, { 
      duration: Animation.timing.medium + delay,
    });
  }, [index]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateY: translateY.value }
    ],
    opacity: opacity.value,
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, Animation.spring);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, Animation.spring);
  };

  const toggleBookmark = () => {
    const newState = !saved;
    setSaved(newState);
    onBookmarkChange?.(newState);
  };

  return (
    <Animated.View
      style={[styles.container, animatedStyle]}
    >
      <TouchableOpacity
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={`Collection: ${collection.title}`}
        accessibilityHint="Tap to view collection details"
        hitSlop={Accessibility.hitSlop}
      >
        <View style={[styles.card, collection.category === 'add' && styles.addNewCard]}>
          {collection.category === 'add' ? (
            /* Add New Collection Design */
            <View style={styles.addNewContent}>
              <View style={styles.addNewIconContainer}>
                <Ionicons name="add-circle-outline" size={60} color="#FF9500" />
              </View>
              <Text style={styles.addNewTitle}>Create New Collection</Text>
              <Text style={styles.addNewSubtext}>Tap to add your own collection</Text>
            </View>
          ) : (
            /* Regular Collection Grid Layout */
            <View style={styles.grid}>
              {/* Left - Tall Image */}
              <View style={styles.leftSection}>
                {collection.images?.[0] && (
                  <Image
                    source={{ uri: collection.images[0] }}
                    style={styles.leftImage}
                    resizeMode="contain"
                  />
                )}
              </View>

              {/* Right - Two stacked images */}
              <View style={styles.rightSection}>
                {collection.images?.slice(1, 3).map((img, idx) => (
                  <Image
                    key={idx}
                    source={{ uri: img }}
                    style={styles.rightImage}
                    resizeMode="contain"
                  />
                ))}
              </View>
            </View>
          )}

          {/* Floating Bookmark (hidden for Add New collection) */}
          {collection.category !== 'add' && (
            <TouchableOpacity
              style={styles.bookmarkButton}
              onPress={toggleBookmark}
              activeOpacity={0.7}
              accessible={true}
              accessibilityRole="button"
              accessibilityLabel={saved ? "Remove bookmark" : "Add bookmark"}
              accessibilityHint={saved ? "Removes this collection from bookmarks" : "Adds this collection to bookmarks"}
              hitSlop={Accessibility.hitSlop}
            >
              <Ionicons
                name={saved ? "bookmark" : "bookmark-outline"}
                size={20}
                color={saved ? "#636363ff" : "#333"}
              />
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 0,
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  card: {
    width: CARD_WIDTH,
    minHeight: IS_SMALL_SCREEN ? CARD_HEIGHT * 0.8 : CARD_HEIGHT,
    backgroundColor: "#fff",
    borderRadius: IS_SMALL_SCREEN ? 12 : 16,
    padding: IS_SMALL_SCREEN ? 12 : 14,
    borderWidth: 0.5,
    borderColor: "#E0E0E0",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  grid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  leftSection: {
    flex: 1,
    aspectRatio: 0.55, // tall like pants
    borderRadius: 12,
    backgroundColor: "#F8F8F8",
    overflow: "hidden",
  },
  rightSection: {
    flex: 1,
    justifyContent: "space-between",
  },
  leftImage: {
    width: "100%",
    height: "100%",
    borderRadius: 12,
    backgroundColor: "#F8F8F8",
  },
  rightImage: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: 12,
    backgroundColor: "#F8F8F8",
    marginBottom: 10,
  },
  bookmarkButton: {
    position: "absolute",
    bottom: 12,
    right: 12,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 22,
    padding: 12,
    minWidth: Accessibility.minTouchTarget,
    minHeight: Accessibility.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 0.5,
    borderColor: "#E0E0E0",
  },
  addNewCard: {
    borderWidth: 2,
    borderColor: "#FF9500",
    borderStyle: "dashed",
    backgroundColor: "#FFF9F0",
  },
  addNewContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  addNewIconContainer: {
    marginBottom: 16,
  },
  addNewTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#FF9500",
    marginBottom: 8,
    textAlign: "center",
  },
  addNewSubtext: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    paddingHorizontal: 20,
  },
});
