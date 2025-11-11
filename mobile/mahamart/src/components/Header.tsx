import React from 'react';
import { View, Text, Image, TextInput, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radii } from '../../src/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAppState } from '../store/AppState';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type HeaderProps = {
  logoSource?: any; // optional local require
};

export const Header: React.FC<HeaderProps> = ({ logoSource }) => {
  const navigation = useNavigation<any>();
  const { user, cart } = useAppState();
  const tabNavigation = navigation.getParent?.() ?? navigation;
  const rootNavigation = tabNavigation.getParent?.() ?? navigation;
  const insets = useSafeAreaInsets();
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartBadge = totalItems > 0 ? (totalItems > 9 ? '9+' : `${totalItems}`) : null;
  return (
    <LinearGradient
      colors={[colors.backgroundCream, '#FFFFFF']}
      start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
      style={[styles.container, { paddingTop: insets.top + spacing.md }]}
    >
      <View style={styles.topRow}>
        {logoSource ? (
          <Image source={logoSource} style={styles.logo} resizeMode="cover" />
        ) : (
          <Text style={styles.brand}><Text style={{ color: colors.leafGreen }}>Maha</Text> <Text style={{ color: colors.earthBrown }}>Mart</Text></Text>
        )}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {user ? (
            <Pressable
              onPress={() => rootNavigation.navigate('Profile' as never)}
              style={{ flexDirection: 'row', alignItems: 'center', marginRight: spacing.md }}
            >
              <MaterialCommunityIcons name="account-circle-outline" size={26} color={colors.leafGreen} />
              <Text style={{ marginLeft: 6, color: colors.deepForest, fontWeight: '700' }}>{user.firstName}</Text>
            </Pressable>
          ) : (
            <Pressable onPress={() => rootNavigation.navigate('Signup' as never)} style={{ marginRight: spacing.md }}>
              <MaterialCommunityIcons name="account-plus-outline" size={26} color={colors.leafGreen} />
            </Pressable>
          )}
          <Pressable onPress={() => tabNavigation.navigate('Cart' as never)} style={styles.cartIcon}>
            <MaterialCommunityIcons name="cart-outline" size={26} color={colors.leafGreen} />
            {cartBadge && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cartBadge}</Text>
              </View>
            )}
          </Pressable>
        </View>
      </View>

      <View style={styles.searchBar}>
        <MaterialCommunityIcons name="magnify" color={colors.textMuted} size={20} />
        <TextInput
          placeholder="Search fresh produce, staples, dairy..."
          placeholderTextColor={colors.textMuted}
          style={styles.input}
        />
        <MaterialCommunityIcons name="tune" color={colors.leafGreen} size={22} />
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing.lg,
    paddingBottom: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderBottomLeftRadius: radii.lg,
    borderBottomRightRadius: radii.lg
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md
  },
  brand: {
    fontSize: 22,
    fontWeight: '800'
  },
  logo: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1.5,
    borderColor: colors.leafGreen,
    overflow: 'hidden'
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.cardBg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.divider
  },
  input: {
    flex: 1,
    marginHorizontal: spacing.sm
  },
  cartIcon: {
    position: 'relative'
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -8,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.goldenWheat,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4
  },
  badgeText: {
    color: colors.deepForest,
    fontSize: 11,
    fontWeight: '800'
  }
});

export default Header;




