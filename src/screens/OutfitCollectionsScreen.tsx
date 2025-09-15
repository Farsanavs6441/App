import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
} from 'react-native';
import { CollectionCard } from '../components/CollectionCard';
import { Colors, Spacing } from '../constants/theme';

interface OutfitCollection {
  id: string;
  images: string[];
  category: string;
  title: string;
  description: string;
}

// Generate outfit collections by grouping items from same categories
const generateOutfitCollections = (): OutfitCollection[] => {
  const categories = ['work', 'casual', 'formal', 'party', 'leisure'];
  
  return categories.map((category, index) => {
    // Create outfit collections with predefined clothing images
    
    // Create outfit collection with 3 items (bottom, top, footwear)
    const outfitImages = {
      work: [
        'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400', // dress pants
        'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400', // blazer
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400', // dress shoes
      ],
      casual: [
        'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', // jeans
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', // t-shirt
        'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400', // sneakers
      ],
      formal: [
        'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400', // formal pants
        'https://images.unsplash.com/photo-1485518882345-15568b007407?w=400', // elegant top
        'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400', // heels
      ],
      party: [
       'https://shopforaurelia.com/cdn/shop/files/23FEA60321-605120_1.jpg?v=1722025241&width=1100',// party pants
        'https://images.unsplash.com/photo-1485518882345-15568b007407?w=400', // party top
        'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400', // party shoes
      ],
      leisure: [
       'https://www.vstar.in/media/catalog/product/p/l/pl06_black-3_2.jpg?width=2500&auto=webp&quality=90',
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', // casual top
        'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400', // casual shoes
      ]
    };
    
    const images = outfitImages[category as keyof typeof outfitImages] || [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', 
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400'
    ];

    const titles = {
      work: 'Business Professional Outfits',
      casual: 'Weekend Casual Looks',
      formal: 'Evening Formal Wear',
      party: 'Party Night Outfits',
      leisure: 'Leisure Activity Wear'
    };

    return {
      id: `outfit-collection-${index + 1}`,
      title: titles[category as keyof typeof titles],
      category,
      images,
      description: `Curated ${category} outfits with matching pieces`,
    };
  });
};


export const OutfitCollectionsScreen: React.FC = () => {
  const [outfitCollections] = useState<OutfitCollection[]>(generateOutfitCollections());

  const renderOutfitCollection = ({ item, index }: { item: OutfitCollection; index: number }) => (
    <CollectionCard
      collection={item}
      index={index}
      onPress={() => console.log('Outfit collection pressed:', item.title)}
      onBookmarkChange={(saved) => console.log(`Outfit collection ${item.id} bookmark:`, saved)}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={outfitCollections}
        renderItem={renderOutfitCollection}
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
        // Accessibility
        accessible={true}
        accessibilityRole="list"
        accessibilityLabel="Outfit collections list"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  listContent: {
    paddingBottom: Spacing.xxl,
  },
});