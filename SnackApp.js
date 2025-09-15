import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView, TouchableOpacity, Text, FlatList, ScrollView, Image, Dimensions } from 'react-native';
import { useState, createContext, useContext } from 'react';
import { Ionicons } from '@expo/vector-icons';

// Theme constants
const Colors = {
  primary: '#FFB366',
  background: '#FFFFFF',
  text: {
    primary: '#000000',
    secondary: '#666666',
    borderColor: '#daa581ff'
  },
  border: '#E0E0E0',
};

const Spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };
const Typography = {
  title: { fontSize: 24, fontWeight: '700', lineHeight: 30 },
  body: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
  caption: { fontSize: 12, fontWeight: '400', lineHeight: 16 },
};

// Bookmark Context
const BookmarkContext = createContext();

const useBookmarks = () => {
  const context = useContext(BookmarkContext);
  if (!context) throw new Error('useBookmarks must be used within a BookmarkProvider');
  return context;
};

const BookmarkProvider = ({ children }) => {
  const [bookmarkedItems, setBookmarkedItems] = useState([]);

  const isBookmarked = (itemId) => {
    return bookmarkedItems.some(item => item.id === itemId);
  };

  const toggleBookmark = (item) => {
    setBookmarkedItems(prevItems => {
      const isAlreadyBookmarked = prevItems.some(bookmarkedItem => bookmarkedItem.id === item.id);
      if (isAlreadyBookmarked) {
        return prevItems.filter(bookmarkedItem => bookmarkedItem.id !== item.id);
      } else {
        return [...prevItems, item];
      }
    });
  };

  return (
    <BookmarkContext.Provider value={{ bookmarkedItems, isBookmarked, toggleBookmark }}>
      {children}
    </BookmarkContext.Provider>
  );
};

// Mock collections data
const mockCollections = [
  {
    id: '1',
    title: 'Business Professional',
    category: 'work',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
    ],
  },
  {
    id: '2',
    title: 'Executive Boardroom',
    category: 'work',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400',
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    ],
  },
  {
    id: '8',
    title: 'Weekend Casual',
    category: 'casual',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400',
    ],
  },
  {
    id: '15',
    title: 'Evening Gala',
    category: 'formal',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400',
      'https://images.unsplash.com/photo-1485518882345-15568b007407?w=400',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    ],
  },
];

// Collection Card Component
const CollectionCard = ({ collection, onPress, onBookmarkChange }) => {
  const [saved, setSaved] = useState(false);
  const { width } = Dimensions.get('window');
  const CARD_WIDTH = width - 32;

  const toggleBookmark = () => {
    const newState = !saved;
    setSaved(newState);
    onBookmarkChange?.(newState);
  };

  return (
    <View style={[styles.cardContainer, { width: CARD_WIDTH }]}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.9}>
        <View style={styles.card}>
          <View style={styles.grid}>
            <View style={styles.leftSection}>
              {collection.images?.[0] && (
                <Image
                  source={{ uri: collection.images[0] }}
                  style={styles.leftImage}
                  resizeMode="cover"
                />
              )}
            </View>
            <View style={styles.rightSection}>
              {collection.images?.slice(1, 3).map((img, idx) => (
                <Image
                  key={idx}
                  source={{ uri: img }}
                  style={styles.rightImage}
                  resizeMode="cover"
                />
              ))}
            </View>
          </View>
          <TouchableOpacity
            style={styles.bookmarkButton}
            onPress={toggleBookmark}
            activeOpacity={0.7}
          >
            <Ionicons
              name={saved ? "bookmark" : "bookmark-outline"}
              size={20}
              color={saved ? "#636363ff" : "#333"}
            />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </View>
  );
};

// Filter options
const filterOptions = [
  { id: 'work', label: 'Work', icon: 'briefcase' },
  { id: 'leisure', label: 'Leisure', icon: 'game-controller' },
  { id: 'formal', label: 'Formal', icon: 'briefcase' },
  { id: 'casual', label: 'Casual', icon: 'walk' },
  { id: 'party', label: 'Party', icon: 'musical-notes' },
];

// Collections Screen
const CollectionsScreen = () => {
  const [collections] = useState(mockCollections);
  const [activeFilter, setActiveFilter] = useState('work');

  const filteredCollections = collections.filter(collection => collection.category === activeFilter);

  const handleCollectionPress = (collection) => {
    console.log('Collection pressed:', collection.id);
  };

  const renderCollection = ({ item }) => (
    <CollectionCard
      collection={item}
      onPress={() => handleCollectionPress(item)}
      onBookmarkChange={(saved) => console.log(`Collection ${item.id} bookmark:`, saved)}
    />
  );

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterScrollContent}
      >
        {filterOptions.map((filter) => (
          <TouchableOpacity
            key={filter.id}
            style={[
              styles.filterChip,
              activeFilter === filter.id && styles.activeFilterChip,
            ]}
            onPress={() => setActiveFilter(filter.id)}
          >
            <Ionicons
              name={filter.icon}
              size={16}
              color={activeFilter === filter.id ? 'black' : '#000'}
            />
            <Text
              style={[
                styles.filterText,
                activeFilter === filter.id && styles.activeFilterText,
              ]}
            >
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <FlatList
        data={filteredCollections}
        renderItem={renderCollection}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

// Simple placeholder screens
const SimpleScreen = ({ title }) => (
  <View style={[styles.container, styles.centered]}>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.subtitle}>Coming soon...</Text>
  </View>
);

// Main App
export default function App() {
  const [currentScreen, setCurrentScreen] = useState('collections');

  return (
    <BookmarkProvider>
      <SafeAreaView style={styles.container}>
        <View style={{ height: 10 }} />

        {/* Top Tab Bar */}
        <View style={styles.topTabBar}>
          <TouchableOpacity
            style={[styles.topTab, currentScreen === 'collections' && styles.activeTopTab]}
            onPress={() => setCurrentScreen('collections')}
          >
            <Text style={[styles.topTabText, currentScreen === 'collections' && styles.activeTopTabText]}>
              Collections
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.topTab, currentScreen === 'outfits' && styles.activeTopTab]}
            onPress={() => setCurrentScreen('outfits')}
          >
            <Text style={[styles.topTabText, currentScreen === 'outfits' && styles.activeTopTabText]}>
              Outfits
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.topTab, currentScreen === 'items' && styles.activeTopTab]}
            onPress={() => setCurrentScreen('items')}
          >
            <Text style={[styles.topTabText, currentScreen === 'items' && styles.activeTopTabText]}>
              Items
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {currentScreen === 'home' ? (
            <SimpleScreen title="Home" />
          ) : currentScreen === 'collections' ? (
            <CollectionsScreen />
          ) : currentScreen === 'items' ? (
            <SimpleScreen title="Items" />
          ) : currentScreen === 'bookmarks' ? (
            <SimpleScreen title="Bookmarks" />
          ) : (
            <SimpleScreen title="Outfits" />
          )}
        </View>

        {/* Bottom Tab Bar */}
        <View style={styles.bottomTabBar}>
          <TouchableOpacity
            style={styles.bottomTab}
            onPress={() => setCurrentScreen('home')}
          >
            <Ionicons
              name={currentScreen === 'home' ? 'home' : 'home-outline'}
              size={24}
              color={currentScreen === 'home' ? Colors.primary : Colors.text.secondary}
            />
            <Text style={[styles.bottomTabText, currentScreen === 'home' && styles.activeBottomTabText]}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.bottomTab}
            onPress={() => setCurrentScreen('collections')}
          >
            <Ionicons
              name={currentScreen === 'collections' ? 'albums' : 'albums-outline'}
              size={24}
              color={currentScreen === 'collections' ? Colors.primary : Colors.text.secondary}
            />
            <Text style={[styles.bottomTabText, currentScreen === 'collections' && styles.activeBottomTabText]}>Browse</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.bottomTab}
            onPress={() => setCurrentScreen('bookmarks')}
          >
            <Ionicons
              name={currentScreen === 'bookmarks' ? 'bookmark' : 'bookmark-outline'}
              size={24}
              color={currentScreen === 'bookmarks' ? Colors.primary : Colors.text.secondary}
            />
            <Text style={[styles.bottomTabText, currentScreen === 'bookmarks' && styles.activeBottomTabText]}>Saved</Text>
          </TouchableOpacity>
        </View>

        <StatusBar style="auto" />
      </SafeAreaView>
    </BookmarkProvider>
  );
}

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  topTabBar: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderWidth: 0.5,
    borderColor: '#FFB366',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 5,
    width: '95%',
    alignSelf: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  topTab: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginHorizontal: 2,
  },
  activeTopTab: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 3,
    borderWidth: 0.3,
    borderColor: '#FFB366'
  },
  topTabText: {
    ...Typography.body,
    color: Colors.text.secondary,
    fontWeight: '500',
  },
  activeTopTabText: {
    color: Colors.primary,
    fontWeight: '700',
  },
  content: {
    flex: 1,
  },
  title: {
    ...Typography.title,
    color: Colors.text.primary,
    marginBottom: Spacing.sm,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.text.secondary,
  },
  filterContainer: {},
  filterScrollContent: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: 'white',
    borderRadius: 25,
    borderColor: Colors.text.borderColor,
    borderWidth: 0.5,
    marginRight: Spacing.sm,
    marginTop: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  activeFilterChip: {
    backgroundColor: '#FFB366',
    borderColor: '#FF9500',
    borderWidth: 0.5,
  },
  filterText: {
    ...Typography.body,
    color: '#000',
  },
  activeFilterText: {
    color: 'black',
    fontWeight: '600',
  },
  listContent: {
    paddingBottom: Spacing.xl,
  },
  cardContainer: {
    marginHorizontal: 0,
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 14,
    borderWidth: 0.5,
    borderColor: "#E0E0E0",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    minHeight: 200,
  },
  grid: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  leftSection: {
    flex: 1,
    aspectRatio: 0.55,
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
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 0.5,
    borderColor: "#E0E0E0",
  },
  bottomTabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.background,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  bottomTab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xs,
  },
  bottomTabText: {
    ...Typography.caption,
    color: Colors.text.secondary,
    marginTop: 4,
    fontSize: 12,
  },
  activeBottomTabText: {
    color: Colors.primary,
    fontWeight: '600',
  },
});