import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Accessibility } from '../constants/theme';

interface FilterOption {
  id: string;
  label: string;
  value: string;
}

interface FilterDropdownProps {
  title: string;
  options: FilterOption[];
  selectedValue?: string;
  onSelect: (value: string) => void;
  placeholder?: string;
}

export const FilterDropdown: React.FC<FilterDropdownProps> = ({
  title,
  options,
  selectedValue,
  onSelect,
  placeholder = 'Select...',
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const selectedOption = options.find(opt => opt.value === selectedValue);

  const handleSelect = (value: string) => {
    onSelect(value);
    setIsVisible(false);
  };

  const handleClear = () => {
    onSelect('');
    setIsVisible(false);
  };

  const renderOption = ({ item }: { item: FilterOption }) => (
    <TouchableOpacity
      style={[
        styles.option,
        selectedValue === item.value && styles.selectedOption,
      ]}
      onPress={() => handleSelect(item.value)}
      accessible={true}
      accessibilityRole="button"
      accessibilityLabel={item.label}
      accessibilityState={{ selected: selectedValue === item.value }}
      hitSlop={Accessibility.hitSlop}
    >
      <Text
        style={[
          styles.optionText,
          selectedValue === item.value && styles.selectedOptionText,
        ]}
      >
        {item.label}
      </Text>
      {selectedValue === item.value && (
        <Ionicons name="checkmark" size={20} color={Colors.primary} />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.dropdown}
        onPress={() => setIsVisible(true)}
        accessible={true}
        accessibilityRole="button"
        accessibilityLabel={`${title} filter. Currently selected: ${selectedOption?.label || 'None'}`}
        accessibilityHint="Tap to open filter options"
        hitSlop={Accessibility.hitSlop}
      >
        <Text style={[styles.dropdownText, !selectedOption && styles.placeholderText]}>
          {selectedOption?.label || placeholder}
        </Text>
        <Ionicons 
          name="chevron-down" 
          size={16} 
          color={Colors.text.secondary} 
        />
      </TouchableOpacity>

      <Modal
        visible={isVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsVisible(false)}
      >
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={() => setIsVisible(false)}
        >
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{title}</Text>
              <TouchableOpacity 
                onPress={() => setIsVisible(false)}
                accessible={true}
                accessibilityRole="button"
                accessibilityLabel="Close filter modal"
                hitSlop={Accessibility.hitSlop}
              >
                <Ionicons name="close" size={24} color={Colors.text.primary} />
              </TouchableOpacity>
            </View>
            {selectedValue && (
              <TouchableOpacity
                style={styles.clearOption}
                onPress={handleClear}
                accessible={true}
                accessibilityRole="button"
                accessibilityLabel="Clear selection"
                accessibilityHint="Removes the current filter selection"
                hitSlop={Accessibility.hitSlop}
              >
                <Text style={styles.clearOptionText}>Clear Selection</Text>
                <Ionicons name="close-circle-outline" size={20} color={Colors.error} />
              </TouchableOpacity>
            )}
            <FlatList
              data={options}
              renderItem={renderOption}
              keyExtractor={(item) => item.id}
              style={styles.optionsList}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginRight: Spacing.sm,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: 'white',
    borderRadius: 25,
    borderColor: Colors.border,
    borderWidth: 0.5,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    minHeight: Accessibility.minTouchTarget,
    gap: 6,
  },
  dropdownText: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  placeholderText: {
    color: '#000',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.medium,
    width: '80%',
    maxHeight: '60%',
    overflow: 'hidden',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  modalTitle: {
    ...Typography.subtitle,
    fontWeight: '700',
    color: Colors.text.primary,
  },
  optionsList: {
    maxHeight: 300,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    minHeight: Accessibility.minTouchTarget,
  },
  selectedOption: {
    backgroundColor: Colors.surface,
  },
  optionText: {
    ...Typography.body,
    color: Colors.text.primary,
    flex: 1,
  },
  selectedOptionText: {
    color: Colors.primary,
    fontWeight: '600',
  },
  clearOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 2,
    borderBottomColor: Colors.border,
    backgroundColor: '#FFF5F5',
  },
  clearOptionText: {
    ...Typography.body,
    color: Colors.error,
    fontWeight: '600',
  },
});