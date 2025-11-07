import React from 'react';
import { View, Text, Image, StyleSheet, Pressable, TouchableOpacity } from 'react-native';
import { colors, spacing, radii, shadows } from '../../src/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';

type Props = {
  name: string;
  price: string;
  image?: any;
  imageUrl?: string;
  quantity?: number;
  onAdd?: () => void;
  onIncrease?: () => void;
  onDecrease?: () => void;
  onPress?: () => void;
  cardWidth?: number;
  imageHeight?: number;
  containerStyle?: any;
};

export const ProductCard: React.FC<Props> = ({ name, price, image, imageUrl, quantity = 0, onAdd, onIncrease, onDecrease, onPress, cardWidth, imageHeight, containerStyle }) => {
  return (
    <TouchableOpacity activeOpacity={0.9} onPress={onPress} style={[styles.card, shadows.card, cardWidth ? { width: cardWidth } : null, containerStyle]}> 
      {imageUrl ? (
        <Image source={{ uri: imageUrl }} style={[styles.image, imageHeight ? { height: imageHeight } : null]} resizeMode="cover" />
      ) : (
        <Image source={image || require('../../assets/icon.png')} style={[styles.image, imageHeight ? { height: imageHeight } : null]} resizeMode="cover" />
      )}
      <View style={styles.content}>
        <Text numberOfLines={2} style={styles.name}>{name}</Text>
        <View style={styles.row}>
          <Text style={styles.price}>{price}</Text>
          {quantity > 0 ? (
            <View style={styles.qtyRow}>
              <Pressable onPress={onDecrease} style={styles.qtyBtn}><Text style={{ color: '#fff' }}>-</Text></Pressable>
              <Text style={styles.qtyText}>{quantity}</Text>
              <Pressable onPress={onIncrease} style={styles.qtyBtn}><Text style={{ color: '#fff' }}>+</Text></Pressable>
            </View>
          ) : (
            <Pressable onPress={onAdd} style={styles.addBtn}>
              <MaterialCommunityIcons name="plus" color="#fff" size={18} />
            </Pressable>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.cardBg,
    borderRadius: radii.lg,
    overflow: 'hidden',
    marginRight: spacing.md,
    width: 160
  },
  image: {
    width: '100%',
    height: 110,
    backgroundColor: colors.backgroundCream
  },
  content: {
    padding: spacing.md
  },
  name: {
    color: colors.deepForest,
    fontWeight: '700',
    marginBottom: spacing.sm
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  price: {
    color: colors.leafGreen,
    fontWeight: '800'
  },
  addBtn: {
    backgroundColor: colors.leafGreen,
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999
  }
  ,
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  qtyBtn: {
    backgroundColor: colors.leafGreen,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999
  },
  qtyText: {
    marginHorizontal: spacing.sm,
    color: colors.deepForest,
    fontWeight: '700'
  }
});

export default ProductCard;




