import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Colors, Typography, Spacing, BorderRadius } from '../constants/theme';
import { Ionicons } from '@expo/vector-icons';

export const HomeScreen: React.FC = () => {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Good morning! 👋</Text>
        <Text style={styles.subtitle}>Discover your style today</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Collections</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalScroll}
        >
          <View style={styles.featureCard}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300&h=200&fit=crop' }}
              style={styles.featureImage}
            />
            <Text style={styles.featureTitle}>Summer Essentials</Text>
          </View>
          <View style={styles.featureCard}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=300&h=200&fit=crop' }}
              style={styles.featureImage}
            />
            <Text style={styles.featureTitle}>Work Wear</Text>
          </View>
          <View style={styles.featureCard}>
            <Image 
              source={{ uri: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=300&h=200&fit=crop' }}
              style={styles.featureImage}
            />
            <Text style={styles.featureTitle}>Casual Style</Text>
          </View>
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionCard}>
            <Ionicons name="shirt-outline" size={24} color={Colors.primary} />
            <Text style={styles.actionText}>Browse Items</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <Ionicons name="albums-outline" size={24} color={Colors.primary} />
            <Text style={styles.actionText}>Collections</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <Ionicons name="person-outline" size={24} color={Colors.primary} />
            <Text style={styles.actionText}>Outfits</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today's Inspiration</Text>
        <View style={styles.inspirationCard}>
          <Text style={styles.inspirationText}>
            "Fashion is about dressing according to what's fashionable. Style is more about being yourself."
          </Text>
          <Text style={styles.inspirationAuthor}>- Oscar de la Renta</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  greeting: {
    ...Typography.title,
    color: Colors.text.primary,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.text.secondary,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.subtitle,
    fontWeight: '700',
    color: Colors.text.primary,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.md,
  },
  horizontalScroll: {
    paddingHorizontal: Spacing.md,
    gap: Spacing.md,
  },
  featureCard: {
    width: 200,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.medium,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  featureImage: {
    width: '100%',
    height: 120,
  },
  featureTitle: {
    ...Typography.body,
    fontWeight: '600',
    color: Colors.text.primary,
    padding: Spacing.sm,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    gap: Spacing.sm,
  },
  actionCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.medium,
    padding: Spacing.md,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  actionText: {
    ...Typography.caption,
    color: Colors.text.primary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  inspirationCard: {
    marginHorizontal: Spacing.md,
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.medium,
    padding: Spacing.md,
  },
  inspirationText: {
    ...Typography.body,
    color: Colors.text.inverse,
    fontStyle: 'italic',
    marginBottom: Spacing.sm,
    lineHeight: 24,
  },
  inspirationAuthor: {
    ...Typography.caption,
    color: Colors.text.inverse,
    textAlign: 'right',
  },
});