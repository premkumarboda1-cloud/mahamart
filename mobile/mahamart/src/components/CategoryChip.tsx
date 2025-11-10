import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { colors, spacing, radii } from '../../src/theme';

type Props = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
};

export const CategoryChip: React.FC<Props> = ({ label, selected, onPress }) => {
  return (
    <Pressable onPress={onPress} style={[styles.base, selected && styles.selected]}> 
      <Text style={[styles.text, selected && styles.textSelected]}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.chipBg,
    borderRadius: 999,
    marginRight: spacing.sm,
    borderWidth: 1,
    borderColor: colors.goldenWheat
  },
  selected: {
    backgroundColor: colors.leafGreen,
    borderColor: colors.leafGreen
  },
  text: {
    color: colors.earthBrown,
    fontWeight: '600'
  },
  textSelected: {
    color: '#fff'
  }
});

export default CategoryChip;





