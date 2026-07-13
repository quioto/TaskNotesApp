import React from 'react';
import { Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

import { NoteSortMode } from '../types';
import { useTheme } from '../context/ThemeContext';

interface SortSelectorProps {
  selectedSortMode: NoteSortMode;
  onSelectSortMode: (mode: NoteSortMode) => void;
}

const sortOptions: { mode: NoteSortMode; label: string }[] = [
  { mode: NoteSortMode.NEWEST, label: 'Mais recente' },
  { mode: NoteSortMode.OLDEST, label: 'Mais antiga' },
  { mode: NoteSortMode.TITLE, label: 'Título A-Z' },
];

export function SortSelector({
  selectedSortMode,
  onSelectSortMode,
}: SortSelectorProps) {
  const { colors } = useTheme();

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.content}>
      {sortOptions.map(({ mode, label }) => {
        const isSelected = mode === selectedSortMode;

        return (
          <TouchableOpacity
            key={mode}
            style={[
              styles.chip,
              {
                backgroundColor: isSelected ? colors.accent : 'transparent',
                borderColor: colors.accent,
              },
            ]}
            onPress={() => onSelectSortMode(mode)}>
            <Text
              style={[
                styles.chipText,
                { color: isSelected ? '#FFFFFF' : colors.accent },
              ]}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    maxHeight: 50,
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    gap: 8,
  },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    marginRight: 8,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
