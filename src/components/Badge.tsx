import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Typography, BorderRadius, Spacing } from '../constants/theme';

interface BadgeProps {
  label: string;
  type?: 'default' | 'category' | 'color' | 'style';
  color?: string;
}

export const Badge: React.FC<BadgeProps> = ({ label, type = 'default', color }) => {
  const getBackgroundColor = () => {
    switch (type) {
      case 'category':
        return Colors.primary;
      case 'color':
        return color || Colors.surface;
      case 'style':
        return Colors.accent;
      default:
        return Colors.surface;
    }
  };

  const getTextColor = () => {
    switch (type) {
      case 'category':
      case 'style':
        return Colors.text.inverse;
      case 'color':
        return color && isLightColor(color) ? Colors.text.primary : Colors.text.inverse;
      default:
        return Colors.text.primary;
    }
  };

  const isLightColor = (hexColor: string): boolean => {
    const hex = hexColor.replace('#', '');
    const r = parseInt(hex.substr(0, 2), 16);
    const g = parseInt(hex.substr(2, 2), 16);
    const b = parseInt(hex.substr(4, 2), 16);
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 155;
  };

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: getBackgroundColor(),
          borderColor: type === 'color' && color ? Colors.border : 'transparent',
          borderWidth: type === 'color' ? 1 : 0,
        },
      ]}
    >
      <Text style={[styles.text, { color: getTextColor() }]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.small,
    marginRight: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  text: {
    ...Typography.tiny,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});