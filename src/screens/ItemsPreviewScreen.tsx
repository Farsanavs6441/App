import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { FilterChip } from '../components/FilterChip';
import { ItemCard } from '../components/ItemCard';
import { FilterDropdown } from '../components/FilterDropdown';
import { Colors, Typography, Spacing } from '../constants/theme';
import { Item, Filter, ViewMode } from '../types';
import { mockFilters, mockItems } from '../data/mockData';
import { Ionicons } from '@expo/vector-icons';

export const ItemsPreviewScreen: React.FC = () => {
  const [items] = useState<Item[]>(mockItems);
  const [filters, setFilters] = useState<Filter[]>(mockFilters);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [loading] = useState(false);
  
  // Dropdown filter states
  const [selectedType, setSelectedType] = useState<string>('');
  const [selectedStyle, setSelectedStyle] = useState<string>('');
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');

  // Filter options
  const typeOptions = [
    { id: 'tops', label: 'Tops', value: 'Tops' },
    { id: 'bottoms', label: 'Bottoms', value: 'Bottoms' },
    { id: 'footwear', label: 'Footwear', value: 'Footwear' },
    { id: 'outerwear', label: 'Outerwear', value: 'Outerwear' },
  ];

  const styleOptions = [
    { id: 'casual', label: 'Casual', value: 'Casual' },
    { id: 'classic', label: 'Classic', value: 'Classic' },
    { id: 'modern', label: 'Modern', value: 'Modern' },
    { id: 'sport', label: 'Sport', value: 'Sport' },
    { id: 'smart-casual', label: 'Smart Casual', value: 'Smart Casual' },
    { id: 'formal', label: 'Formal', value: 'Formal' },
  ];

  const moodOptions = [
    { id: 'relaxed', label: 'Relaxed', value: 'Relaxed' },
    { id: 'confident', label: 'Confident', value: 'Confident' },
    { id: 'playful', label: 'Playful', value: 'Playful' },
    { id: 'elegant', label: 'Elegant', value: 'Elegant' },
    { id: 'edgy', label: 'Edgy', value: 'Edgy' },
  ];

  const colorOptions = [
    { id: 'white', label: 'White', value: '#FFFFFF' },
    { id: 'black', label: 'Black', value: '#000000' },
    { id: 'blue', label: 'Blue', value: '#4169E1' },
    { id: 'red', label: 'Red', value: '#DC143C' },
    { id: 'brown', label: 'Brown', value: '#8B4513' },
    { id: 'green', label: 'Green', value: '#228B22' },
    { id: 'gray', label: 'Gray', value: '#2F4F4F' },
  ];

  const activeFilters = useMemo(() => filters.filter(f => f.active), [filters]);

  const filteredItems = useMemo(() => {
    let filtered = [...items];

    // Filter by Type
    if (selectedType) {
      filtered = filtered.filter(item => item.category === selectedType);
    }

    // Filter by Style
    if (selectedStyle) {
      filtered = filtered.filter(item => 
        item.style && item.style.includes(selectedStyle)
      );
    }

    // Filter by Mood (for demo, we'll use style as mood proxy)
    if (selectedMood) {
      // You can customize this logic based on your mood mapping
      filtered = filtered.filter(item => 
        item.style && item.style.some(s => s.toLowerCase().includes(selectedMood.toLowerCase()))
      );
    }

    // Filter by Color
    if (selectedColor) {
      filtered = filtered.filter(item => item.color === selectedColor);
    }

    // Also apply any legacy filters if they exist
    if (activeFilters.length > 0) {
      filtered = filtered.filter(item => {
        return activeFilters.every(filter => {
          switch (filter.type) {
            case 'category':
              return item.category === filter.value;
            case 'color':
              return item.color === filter.value;
            case 'style':
              return item.style.includes(filter.value);
            case 'price':
              const [min, max] = filter.value.split('-').map(Number);
              return item.price >= min && item.price <= max;
            default:
              return true;
          }
        });
      });
    }

    return filtered;
  }, [items, activeFilters, selectedType, selectedStyle, selectedMood, selectedColor]);

  const toggleFilter = useCallback((filterId: string) => {
    setFilters(prev =>
      prev.map(filter =>
        filter.id === filterId ? { ...filter, active: !filter.active } : filter
      )
    );
  }, []);

  const clearFilters = useCallback(() => {
    setFilters(prev => prev.map(filter => ({ ...filter, active: false })));
  }, []);

  const handleItemPress = (item: Item) => {
    console.log('Item pressed:', item.name);
  };

  const renderItem = useCallback(
    ({ item, index }: { item: Item; index: number }) => (
      <ItemCard
        item={item}
        viewMode={viewMode}
        index={index}
        type="item"
        onPress={() => handleItemPress(item)}
      />
    ),
    [viewMode, handleItemPress]
  );

  const renderHeader = () => (
    <Animated.View entering={FadeIn}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterContainer}
        contentContainerStyle={styles.filterScrollContent}
      >
        <FilterDropdown
          title="Type"
          options={typeOptions}
          selectedValue={selectedType}
          onSelect={setSelectedType}
          placeholder="Type"
        />
        <FilterDropdown
          title="Style"
          options={styleOptions}
          selectedValue={selectedStyle}
          onSelect={setSelectedStyle}
          placeholder="Style"
        />
        <FilterDropdown
          title="Mood"
          options={moodOptions}
          selectedValue={selectedMood}
          onSelect={setSelectedMood}
          placeholder="Mood"
        />
        <FilterDropdown
          title="Color"
          options={colorOptions}
          selectedValue={selectedColor}
          onSelect={setSelectedColor}
          placeholder="Color"
        />
        {(selectedType || selectedStyle || selectedMood || selectedColor) && (
          <TouchableOpacity
            style={styles.clearAllButton}
            onPress={() => {
              setSelectedType('');
              setSelectedStyle('');
              setSelectedMood('');
              setSelectedColor('');
            }}
          >
            <Text style={styles.clearAllText}>Clear All</Text>
            <Ionicons name="close-circle-outline" size={18} color="#FF6B00" />
          </TouchableOpacity>
        )}
      </ScrollView>

      {activeFilters.length > 0 && (
        <View style={styles.activeFiltersContainer}>
          <Text style={styles.activeFiltersLabel}>Active Filters:</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {activeFilters.map(filter => (
              <TouchableOpacity
                key={filter.id}
                style={styles.activeFilterPill}
                onPress={() => toggleFilter(filter.id)}
              >
                <Text style={styles.activeFilterText}>{filter.label}</Text>
                <Text style={styles.removeFilterText}>×</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity style={styles.clearButton} onPress={clearFilters}>
              <Text style={styles.clearButtonText}>Clear All</Text>
            </TouchableOpacity>
          </ScrollView>
        </View>
      )}

      <Text style={styles.resultCount}>
        {filteredItems.length} {filteredItems.length === 1 ? 'item' : 'items'} found
      </Text>
    </Animated.View>
  );

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>No items found</Text>
      <Text style={styles.emptySubtext}>Try adjusting your filters</Text>
      <TouchableOpacity style={styles.clearButton} onPress={clearFilters}>
        <Text style={styles.clearButtonText}>Clear Filters</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading items...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredItems}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        numColumns={viewMode === 'grid' ? 2 : 1}
        key={viewMode}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={renderEmpty}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={viewMode === 'grid' ? styles.columnWrapper : undefined}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={50}
        initialNumToRender={8}
        windowSize={10}
        getItemLayout={viewMode === 'grid' ? undefined : (_, index) => ({
          length: 120, // Approximate height of list items
          offset: 120 * index,
          index,
        })}
        scrollEventThrottle={16}
        decelerationRate="fast"
        accessible={true}
        accessibilityRole="list"
        accessibilityLabel={`${filteredItems.length} items found`}
      />

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  filterContainer: {
   // marginBottom: Spacing.sm,
  },
  filterScrollContent: {
    paddingHorizontal: Spacing.md,
   // gap: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: 'white',
    borderRadius: 25,
    borderColor: Colors.border,
    borderWidth: 0.5,
    marginRight: Spacing.sm,
    marginTop: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 36,
  },
  allFilterChip: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#666',
    borderStyle: 'dashed',
  },
  activeFilterChip: {
    backgroundColor: '#daa581ff',
    borderColor: Colors.border,
    borderWidth: 0.5,
  },
  filterText: {
    fontSize: 14,
    color: '#000',
  },
  allFilterText: {
    color: '#666',
  },
  activeFilterText: {
    color: Colors.text.inverse,
    fontWeight: '600',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  title: {
    ...Typography.title,
    color: Colors.text.primary,
  },
  viewModeContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 8,
    padding: 2,
  },
  viewModeButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: 6,
  },
  activeViewMode: {
    backgroundColor: Colors.primary,
  },
  viewModeText: {
    ...Typography.caption,
    color: Colors.text.primary,
  },
  activeFiltersContainer: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
  },
  activeFiltersLabel: {
    ...Typography.caption,
    color: Colors.text.secondary,
    marginRight: Spacing.sm,
  },
  activeFilterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 12,
    marginRight: Spacing.xs,
  },
  activeFilterPillText: {
    ...Typography.caption,
    color: Colors.text.inverse,
    marginRight: Spacing.xs,
  },
  removeFilterText: {
    ...Typography.body,
    color: Colors.text.inverse,
    fontWeight: '700',
  },
  clearButton: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  clearButtonText: {
    ...Typography.caption,
    color: Colors.text.secondary,
  },
  resultCount: {
    ...Typography.caption,
    color: Colors.text.secondary,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  listContent: {
    paddingBottom: Spacing.xl,
  },
  columnWrapper: {
    paddingHorizontal: Spacing.md,
    justifyContent: 'space-between',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.xxl * 2,
  },
  emptyText: {
    ...Typography.subtitle,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  emptySubtext: {
    ...Typography.body,
    color: Colors.text.secondary,
    marginBottom: Spacing.lg,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    ...Typography.body,
    color: Colors.text.secondary,
    marginTop: Spacing.md,
  },
  clearAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
    borderRadius: 25,
    borderColor: '#FF6B00',
    borderWidth: 1,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginRight: Spacing.sm,
    minHeight: 36,
    gap: 6,
  },
  clearAllText: {
    fontSize: 14,
    color: '#FF6B00',
    fontWeight: '600',
  },
});