import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withSpring,
  interpolateColor,
} from 'react-native-reanimated';
import { Colors, Typography, BorderRadius, Spacing } from '../constants/theme';

interface FilterChipProps {
  label: string;
  active: boolean;
  onPress: () => void;
  count?: number;
}

const AnimatedTouchableOpacity = Animated.createAnimatedComponent(TouchableOpacity);

export const FilterChip: React.FC<FilterChipProps> = ({ label, active, onPress, count }) => {
  const animatedStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: withSpring(
        interpolateColor(
          active ? 1 : 0,
          [0, 1],
          [Colors.surface, Colors.primary]
        ) as string
      ),
      transform: [
        {
          scale: withSpring(active ? 1.05 : 1, {
            damping: 15,
            stiffness: 150,
          }),
        },
      ],
    };
  });

  return (
    <AnimatedTouchableOpacity
      style={[styles.chip, animatedStyle]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.label, active && styles.activeLabel]}>{label}</Text>
      {count !== undefined && (
        <View style={[styles.countBadge, active && styles.activeCountBadge]}>
          <Text style={[styles.countText, active && styles.activeCountText]}>
            {count}
          </Text>
        </View>
      )}
    </AnimatedTouchableOpacity>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.round,
    marginRight: Spacing.sm,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  label: {
    ...Typography.body,
    color: Colors.text.primary,
  },
  activeLabel: {
    color: Colors.text.inverse,
    fontWeight: '600',
  },
  countBadge: {
    marginLeft: Spacing.xs,
    backgroundColor: Colors.text.secondary,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: BorderRadius.round,
    minWidth: 20,
    alignItems: 'center',
  },
  activeCountBadge: {
    backgroundColor: Colors.text.inverse,
  },
  countText: {
    ...Typography.tiny,
    color: Colors.text.inverse,
  },
  activeCountText: {
    color: Colors.primary,
  },
});