import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, SafeAreaView, TouchableOpacity, Text } from 'react-native';
import { useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BookmarkProvider } from './src/contexts/BookmarkContext';
import { CollectionsScreen } from './src/screens/CollectionsScreen';
import { ItemsPreviewScreen } from './src/screens/ItemsPreviewScreen';
import { OutfitCollectionsScreen } from './src/screens/OutfitCollectionsScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { BookmarkedItemsScreen } from './src/screens/BookmarkedItemsScreen';
import { Colors, Typography, Spacing, Accessibility } from './src/constants/theme';
import { Ionicons } from '@expo/vector-icons';

type Screen = 'home' | 'collections' | 'items' | 'outfits' | 'bookmarks';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('collections');

  return (
    <BookmarkProvider>
      <GestureHandlerRootView style={styles.container}>
        <SafeAreaView style={styles.container}>
        <View style={{ height: 10 }} />

        <View style={styles.topTabBar}>
          <TouchableOpacity
            style={[styles.topTab, currentScreen === 'collections' && styles.activeTopTab]}
            onPress={() => setCurrentScreen('collections')}
            accessible={true}
            accessibilityRole="tab"
            accessibilityLabel="Collections"
            accessibilityState={{ selected: currentScreen === 'collections' }}
            accessibilityHint="Browse collections"
            hitSlop={Accessibility.hitSlop}
          >
            <Text style={[styles.topTabText, currentScreen === 'collections' && styles.activeTopTabText]}>
              Collections
            </Text>
          </TouchableOpacity>
                    <TouchableOpacity
            style={[styles.topTab, currentScreen === 'outfits' && styles.activeTopTab]}
            onPress={() => setCurrentScreen('outfits')}
            accessible={true}
            accessibilityRole="tab"
            accessibilityLabel="Outfits"
            accessibilityState={{ selected: currentScreen === 'outfits' }}
            accessibilityHint="Browse outfit combinations"
            hitSlop={Accessibility.hitSlop}
          >
            <Text style={[styles.topTabText, currentScreen === 'outfits' && styles.activeTopTabText]}>
              Outfits
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.topTab, currentScreen === 'items' && styles.activeTopTab]}
            onPress={() => setCurrentScreen('items')}
            accessible={true}
            accessibilityRole="tab"
            accessibilityLabel="Items"
            accessibilityState={{ selected: currentScreen === 'items' }}
            accessibilityHint="Browse individual items"
            hitSlop={Accessibility.hitSlop}
          >
            <Text style={[styles.topTabText, currentScreen === 'items' && styles.activeTopTabText]}>
              Items
            </Text>
          </TouchableOpacity>

        </View>
        
        <View style={styles.content}>
          {currentScreen === 'home' ? (
            <HomeScreen />
          ) : currentScreen === 'collections' ? (
            <CollectionsScreen />
          ) : currentScreen === 'items' ? (
            <ItemsPreviewScreen />
          ) : currentScreen === 'bookmarks' ? (
            <BookmarkedItemsScreen />
          ) : (
            <OutfitCollectionsScreen />
          )}
        </View>
        
        <View style={styles.bottomTabBar}>
          <TouchableOpacity
            style={styles.bottomTab}
            onPress={() => setCurrentScreen('home')}
            accessible={true}
            accessibilityRole="tab"
            accessibilityLabel="Home"
            accessibilityState={{ selected: currentScreen === 'home' }}
            accessibilityHint="Go to home screen"
            hitSlop={Accessibility.hitSlop}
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
            accessible={true}
            accessibilityRole="tab"
            accessibilityLabel="Browse"
            accessibilityState={{ selected: currentScreen === 'collections' }}
            accessibilityHint="Browse collections"
            hitSlop={Accessibility.hitSlop}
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
            accessible={true}
            accessibilityRole="tab"
            accessibilityLabel="Saved"
            accessibilityState={{ selected: currentScreen === 'bookmarks' }}
            accessibilityHint="View saved items"
            hitSlop={Accessibility.hitSlop}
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
      </GestureHandlerRootView>
    </BookmarkProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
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
    shadowOffset: {
      width: 0,
      height: 2,
    },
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
    minHeight: Accessibility.minTouchTarget,
  },
  activeTopTab: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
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
    minHeight: Accessibility.minTouchTarget,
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