import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Animated, { 
  FadeIn, 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring,
  withTiming 
} from 'react-native-reanimated';
import { CollectionCard } from '../components/CollectionCard';
import { Colors, Typography, Spacing, BorderRadius, Animation, Accessibility } from '../constants/theme';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

interface Collection {
  id: string;
  images: string[];
  category: string;
  title: string;
}

const mockCollections: Collection[] = [
  // ADD NEW COLLECTION
  // {
  //   id: 'add-new',
  //   title: 'Create New Collection',
  //   category: 'add',
  //   images: [],
  // },
  // WORK CATEGORY - 7 collections
  {
    id: '1',
    title: 'Business Professional',
    category: 'work',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400', // dress pants
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400', // blazer
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400', // dress shoes
    ],
  },
  {
    id: '2',
    title: 'Executive Boardroom',
    category: 'work',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400', // formal pants
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400', // blazer
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', // briefcase
    ],
  },
  {
    id: '3',
    title: 'Corporate Meetings',
    category: 'work',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400', // trousers
      'https://images.unsplash.com/photo-1485518882345-15568b007407?w=400', // dress shirt
      'https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=400', // leather shoes
    ],
  },
  {
    id: '4',
    title: 'Office Casual',
    category: 'work',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400', // chinos
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', // polo shirt
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400', // loafers
    ],
  },
  {
    id: '5',
    title: 'Business Travel',
    category: 'work',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400', // dress pants
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400', // button-up
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', // laptop bag
    ],
  },
  {
    id: '6',
    title: 'Client Presentations',
    category: 'work',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400', // suit pants
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400', // tie shirt
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400', // dress shoes
    ],
  },
  {
    id: '7',
    title: 'Conference Ready',
    category: 'work',
    images: [
      'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400', // formal trousers
      'https://images.unsplash.com/photo-1485518882345-15568b007407?w=400', // professional top
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', // portfolio bag
    ],
  },

  // CASUAL CATEGORY - 7 collections  
  {
    id: '8',
    title: 'Weekend Casual',
    category: 'casual',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', // jeans
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', // t-shirt
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400', // sneakers
    ],
  },
  {
    id: '9',
    title: 'Street Style',
    category: 'casual',
    images: [
      'https://images.unsplash.com/photo-1506629905607-d9c96586c34d?w=400', // cargo pants
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400', // hoodie
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', // backpack
    ],
  },
  {
    id: '10',
    title: 'Everyday Comfort',
    category: 'casual',
    images: [
      'https://images.unsplash.com/photo-1506629905607-d9c96586c34d?w=400', // sweatpants
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', // casual shirt
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400', // comfortable shoes
    ],
  },
  {
    id: '11',
    title: 'Campus Cool',
    category: 'casual',
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', // denim
      'https://images.unsplash.com/photo-1485518882345-15568b007407?w=400', // crop top
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', // canvas bag
    ],
  },
  {
    id: '12',
    title: 'Coffee Shop Vibes',
    category: 'casual',
    images: [
      'https://images.unsplash.com/photo-1506629905607-d9c96586c34d?w=400', // leggings
      'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400', // cardigan
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', // tote bag
    ],
  },
  {
    id: '13',
    title: 'Athleisure',
    category: 'casual',
    images: [
      'https://images.unsplash.com/photo-1506629905607-d9c96586c34d?w=400', // yoga pants
      'https://images.unsplash.com/photo-1485518882345-15568b007407?w=400', // sports bra
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', // gym bag
    ],
  },
  {
    id: '14',
    title: 'Brunch Ready',
    category: 'casual',
    images: [
      'https://images.unsplash.com/photo-1506629905607-d9c96586c34d?w=400', // shorts
      'https://images.unsplash.com/photo-1485518882345-15568b007407?w=400', // blouse
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', // crossbody bag
    ],
  },

  // FORMAL CATEGORY - 6 collections
  {
    id: '15',
    title: 'Evening Gala',
    category: 'formal',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400', // formal pants
      'https://images.unsplash.com/photo-1485518882345-15568b007407?w=400', // silk top
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', // clutch
    ],
  },
  {
    id: '16',
    title: 'Black Tie Events',
    category: 'formal',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=46', // tuxedo pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=47', // formal shirt
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=48', // patent shoes
    ],
  },
  {
    id: '17',
    title: 'Cocktail Elegance',
    category: 'formal',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=49', // dress pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=50', // elegant blouse
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=51', // evening bag
    ],
  },
  {
    id: '18',
    title: 'Opera Night',
    category: 'formal',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=52', // velvet pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=53', // opera top
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=54', // opera gloves
    ],
  },
  {
    id: '19',
    title: 'Awards Ceremony',
    category: 'formal',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=55', // formal trousers
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=56', // statement top
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=57', // designer heels
    ],
  },
  {
    id: '20',
    title: 'Wedding Guest',
    category: 'formal',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=58', // elegant pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=59', // formal top
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=60', // wedding clutch
    ],
  },

  // PARTY CATEGORY - 6 collections
  {
    id: '21',
    title: 'Party Night',
    category: 'party',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=61', // party pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=62', // sparkly top
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=63', // party heels
    ],
  },
  {
    id: '22',
    title: 'Nightclub Vibes',
    category: 'party',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=64', // club pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=65', // bodysuit
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=66', // mini bag
    ],
  },
  {
    id: '23',
    title: 'Weekend Parties',
    category: 'party',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=67', // fun pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=68', // party top
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=69', // statement shoes
    ],
  },
  {
    id: '24',
    title: 'Birthday Bash',
    category: 'party',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=70', // celebration pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=71', // birthday top
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=72', // party bag
    ],
  },
  {
    id: '25',
    title: 'Club Hopping',
    category: 'party',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=73', // edgy pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=74', // club top
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=75', // platform shoes
    ],
  },
  {
    id: '26',
    title: 'Festival Ready',
    category: 'party',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=76', // festival pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=77', // festival crop
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=78', // festival bag
    ],
  },

  // LEISURE CATEGORY - 6 collections
  {
    id: '27',
    title: 'Leisure Activities',
    category: 'leisure',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=79', // leisure pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=80', // comfy top
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=81', // leisure shoes
    ],
  },
  {
    id: '28',
    title: 'Outdoor Adventures',
    category: 'leisure',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=82', // hiking pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=83', // outdoor top
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=84', // hiking boots
    ],
  },
  {
    id: '29',
    title: 'Vacation Getaway',
    category: 'leisure',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=85', // vacation pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=86', // vacation top
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=87', // vacation bag
    ],
  },
  {
    id: '30',
    title: 'Beach Day',
    category: 'leisure',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=88', // beach pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=89', // beach top
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=90', // beach bag
    ],
  },
  {
    id: '31',
    title: 'Picnic Perfect',
    category: 'leisure',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=91', // picnic pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=92', // picnic top
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=93', // picnic basket
    ],
  },
  {
    id: '32',
    title: 'Garden Party',
    category: 'leisure',
    images: [
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=94', // garden pants
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=95', // garden blouse
      'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&random=96', // sun hat
    ],
  },
];

interface FilterOption {
  id: string;
  label: string;
  icon?: string;
  iconType?: 'ionicons' | 'material' | 'fontawesome';
  isAdd?: boolean;
}

const filterOptions: FilterOption[] = [
  { id: 'add', label: 'Add New', isAdd: true },
  { id: 'work', label: 'Work', icon: 'briefcase', iconType: 'ionicons' },
  { id: 'leisure', label: 'Leisure', icon: 'game-controller', iconType: 'ionicons' },
  { id: 'formal', label: 'Formal', icon: 'briefcase', iconType: 'ionicons' },
  { id: 'casual', label: 'Casual', icon: 'walk', iconType: 'ionicons' },
  { id: 'party', label: 'Party', icon: 'party-mode', iconType: 'material' },
];

// Animated Filter Chip Component
const AnimatedFilterChip: React.FC<{
  filter: FilterOption;
  isActive: boolean;
  onPress: () => void;
}> = ({ filter, isActive, onPress }) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.95, Animation.spring);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, Animation.spring);
  };

  const handlePress = () => {
    // Brief flash animation on tap
    opacity.value = withTiming(0.7, { duration: 100 }, () => {
      opacity.value = withTiming(1, { duration: 100 });
    });
    onPress();
  };

  return (
    <Animated.View style={animatedStyle}>
      <TouchableOpacity
        style={[
          styles.filterChip,
          filter.isAdd && styles.addFilterChip,
          isActive && !filter.isAdd && styles.activeFilterChip,
        ]}
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={filter.label}
        accessibilityHint={filter.isAdd ? "Add new collection" : `Filter by ${filter.label}`}
        accessibilityState={{ selected: isActive }}
        hitSlop={Accessibility.hitSlop}
      >
        {filter.isAdd ? (
          <>
            <Ionicons name="add-circle-outline" size={18} color="#666" />
            <Text style={[styles.filterText, { color: "#666" }]}>{filter.label}</Text>
          </>
        ) : (
          <>
            {filter.iconType === 'ionicons' && (
              <Ionicons 
                name={filter.icon as any} 
                size={16} 
                color={isActive ? 'black' : '#000'} 
              />
            )}
            {filter.iconType === 'material' && (
              <MaterialIcons 
                name={filter.icon as any} 
                size={16} 
                color={isActive ? 'black' : '#000'} 
              />
            )}
            {filter.iconType === 'fontawesome' && (
              <FontAwesome5 
                name={filter.icon as any} 
                size={14} 
                color={isActive ? 'black' : '#000'} 
              />
            )}
            <Text
              style={[
                styles.filterText,
                isActive && styles.activeFilterText,
              ]}
            >
              {filter.label}
            </Text>
          </>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

export const CollectionsScreen: React.FC = () => {
  const [collections] = useState<Collection[]>(mockCollections);
  const [activeFilter, setActiveFilter] = useState('work');
  
  const filteredCollections = useMemo(() => {
    const regularCollections = collections.filter(collection => collection.category === activeFilter);
    const addNewCollection = collections.find(collection => collection.category === 'add');
    return addNewCollection ? [addNewCollection, ...regularCollections] : regularCollections;
  }, [collections, activeFilter]);

  const handleCollectionPress = (collection: Collection) => {
    if (collection.category === 'add') {
      console.log('Add new collection pressed');
      // Here you would typically open a modal or navigate to a create collection screen
    } else {
      console.log('Collection pressed:', collection.id);
    }
  };

  const renderCollection = ({ item, index }: { item: Collection; index: number }) => (
    <CollectionCard
      collection={item}
      index={index}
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
          <AnimatedFilterChip
            key={filter.id}
            filter={filter}
            isActive={activeFilter === filter.id}
            onPress={() => !filter.isAdd && setActiveFilter(filter.id)}
          />
        ))}
      </ScrollView>
      <View style={{height:10}}/>
      <FlatList
        data={filteredCollections}
        renderItem={renderCollection}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        // Enhanced scrolling performance
        removeClippedSubviews={true}
        maxToRenderPerBatch={5}
        updateCellsBatchingPeriod={100}
        initialNumToRender={3}
        windowSize={10}
        scrollEventThrottle={16}
        decelerationRate="fast"
        // Subtle bounce effect
        bounces={true}
        bouncesZoom={false}
        // Accessibility
        accessible={true}
        accessibilityRole="list"
        accessibilityLabel="Collections list"
      />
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
  filterContainer: {
   // marginBottom: 10,
  },
  filterScrollContent: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  filterChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: 'white',
    borderRadius: BorderRadius.round,
    borderColor: Colors.text.borderColor,
    borderWidth: 0.5,
    marginRight: Spacing.sm,
    marginTop: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
   // minHeight: Accessibility.minTouchTarget,
    flexDirection: 'row',
    gap: 6,
  },
  addFilterChip: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#daa581ff',
    borderStyle: 'dashed',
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
    paddingBottom: Spacing.xxl,
  },
});