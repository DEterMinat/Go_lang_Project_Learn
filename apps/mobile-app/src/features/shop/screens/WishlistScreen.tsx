import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  Image,
  StatusBar 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft, Heart, ShoppingBag } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const WishlistScreen = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  const wishlist = [
    { id: '1', name: 'La Mer Cream', price: 12500, image: 'https://placehold.co/100x100' },
    { id: '2', name: 'SK-II Essence', price: 8800, image: 'https://placehold.co/100x100' },
  ];

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.details}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>฿{item.price.toLocaleString()}</Text>
        <TouchableOpacity style={styles.addToCartButton}>
          <ShoppingBag size={14} color="#FFFFFF" />
          <Text style={styles.addToCartText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.removeButton}>
        <Heart size={20} color={AppColors.accent} fill={AppColors.accent} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      <LinearGradient colors={AppColors.heroGradient} style={styles.heroGradient} />

      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color={AppColors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Wishlist</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={wishlist}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Image 
              source={require('../../../../assets/empty_wishlist.png')}
              style={styles.emptyImage}
              resizeMode="contain"
            />
            <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
            <Text style={styles.emptySubtitle}>Save your favorite items here!</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: AppColors.backgroundLight },
  heroGradient: { position: 'absolute', top: 0, left: 0, right: 0, height: 200 },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg, paddingBottom: Spacing.md,
  },
  backButton: {
    width: 40, height: 40, justifyContent: 'center', alignItems: 'center',
    backgroundColor: '#FFFFFF', borderRadius: 20, ...Shadows.sm,
  },
  headerTitle: { ...AppTypography.h3, color: AppColors.textPrimary },
  listContent: { padding: Spacing.lg },
  card: {
    flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: BorderRadius.lg,
    padding: Spacing.md, marginBottom: Spacing.md, ...Shadows.sm,
    alignItems: 'center',
  },
  image: { width: 80, height: 80, borderRadius: BorderRadius.md, backgroundColor: AppColors.surfaceElevated },
  details: { flex: 1, marginLeft: Spacing.md, gap: 4 },
  name: { ...AppTypography.h3, fontSize: 16, color: AppColors.textPrimary },
  price: { ...AppTypography.bodyMedium, color: AppColors.primary },
  addToCartButton: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: AppColors.primary,
    paddingHorizontal: 12, paddingVertical: 6, borderRadius: BorderRadius.full,
    alignSelf: 'flex-start', marginTop: 4, gap: 4,
  },
  addToCartText: { ...AppTypography.labelSmall, color: '#FFFFFF' },
  removeButton: { padding: Spacing.sm },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 100 },
  emptyImage: { width: 150, height: 150, marginBottom: Spacing.lg },
  emptyTitle: { ...AppTypography.h3, color: AppColors.textPrimary, marginBottom: 8 },
  emptySubtitle: { ...AppTypography.body, color: AppColors.textSecondary },
});
