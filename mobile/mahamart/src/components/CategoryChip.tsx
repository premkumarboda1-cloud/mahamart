import React from 'react';
import { Pressable, Text, StyleSheet, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing } from '../../src/theme';

type Props = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  iconName?: string;
};

export const CategoryChip: React.FC<Props> = ({ label, selected, onPress, iconName }) => {
  return (
    <Pressable onPress={onPress} style={[styles.base, selected && styles.selected]}>
      <View style={styles.content}>
        {iconName ? (
          <MaterialCommunityIcons
            name={iconName as any}
            size={16}
            color={selected ? '#fff' : colors.earthBrown}
            style={{ marginRight: spacing.xs }}
          />
        ) : null}
        <Text style={[styles.text, selected && styles.textSelected]}>{label}</Text>
      </View>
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
  content: {
    flexDirection: 'row',
    alignItems: 'center'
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
