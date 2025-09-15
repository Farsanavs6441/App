import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';
import { ItemCard } from '../components/ItemCard';
import { Colors, Typography, Spacing } from '../constants/theme';
import { Item } from '../types';
import { useBookmarks } from '../contexts/BookmarkContext';

export const BookmarkedItemsScreen: React.FC = () => {
  const { bookmarkedItems } = useBookmarks();

  const handleItemPress = (item: Item) => {
    console.log('Bookmarked item pressed:', item.name);
  };

  const renderItem = ({ item, index }: { item: Item; index: number }) => (
    <ItemCard
      item={item}
      viewMode="list"
      index={index}
      onPress={() => handleItemPress(item)}
      type="item"
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Bookmarked Items</Text>
        <Text style={styles.subtitle}>Your saved fashion items</Text>
      </View>

      {bookmarkedItems.length > 0 ? (
        <FlatList
          data={bookmarkedItems}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No bookmarked items yet</Text>
          <Text style={styles.emptySubtext}>Start bookmarking items you love!</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  title: {
    ...Typography.title,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.text.secondary,
  },
  listContent: {
    paddingBottom: Spacing.xxl,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
  },
  emptyText: {
    ...Typography.subtitle,
    color: Colors.text.primary,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  emptySubtext: {
    ...Typography.body,
    color: Colors.text.secondary,
    textAlign: 'center',
  },
});