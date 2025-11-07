import React from 'react';
import { View, Text, Image, TextInput, StyleSheet, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, radii } from '../../src/theme';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useAppState } from '../store/AppState';

type HeaderProps = {
  logoSource?: any; // optional local require
};

export const Header: React.FC<HeaderProps> = ({ logoSource }) => {
  const navigation = useNavigation<any>();
  const { user } = useAppState();
  return (
    <LinearGradient
      colors={[colors.backgroundCream, '#FFFFFF']}
      start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
      style={styles.container}
    >
      <View style={styles.topRow}>
        {logoSource ? (
          <Image source={logoSource} style={styles.logo} resizeMode="contain" />
        ) : (
          <Text style={styles.brand}><Text style={{ color: colors.leafGreen }}>Maha</Text> <Text style={{ color: colors.earthBrown }}>Mart</Text></Text>
        )}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          {user ? (
            <Pressable onPress={() => navigation.navigate('Profile' as never)} style={{ flexDirection: 'row', alignItems: 'center', marginRight: spacing.md }}>
              <MaterialCommunityIcons name="account-circle-outline" size={26} color={colors.leafGreen} />
              <Text style={{ marginLeft: 6, color: colors.deepForest, fontWeight: '700' }}>{user.firstName}</Text>
            </Pressable>
          ) : (
            <Pressable onPress={() => navigation.navigate('Signup')} style={{ marginRight: spacing.md }}>
              <MaterialCommunityIcons name="account-plus-outline" size={26} color={colors.leafGreen} />
            </Pressable>
          )}
          <Pressable onPress={() => navigation.navigate('Cart' as never)}>
            <MaterialCommunityIcons name="cart-outline" size={26} color={colors.leafGreen} />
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
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.xl,
    borderBottomLeftRadius: radii.xl,
    borderBottomRightRadius: radii.xl
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md
  },
  brand: {
    fontSize: 26,
    fontWeight: '800'
  },
  logo: {
    width: 120,
    height: 60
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
  }
});

export default Header;




