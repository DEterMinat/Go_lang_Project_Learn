import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  Dimensions,
  StatusBar,
  ActivityIndicator,
  Image,
  useWindowDimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { useProductStore } from '../../../core/store/useProductStore';
import { useCartStore } from '../../../core/store/useCartStore';
import { ShoppingBag, Plus, Star, Heart, Sparkles, Filter, Activity } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { ScaleButton } from '../../../core/components/ScaleButton';

// Memoized Product Card Component
const ProductCard = React.memo(({ item, onAddToCart, onPress, width }: { item: any, onAddToCart: (item: any) => void, onPress: (item: any) => void, width: number }) => (
  <TouchableOpacity 
    style={[styles.productCard, { width }]} 
    activeOpacity={0.9}
    onPress={() => onPress(item)}
  >
    <View style={[styles.imageContainer, { height: width * 0.85 }]}>
      {item.image ? (
        <Image 
          source={item.image} 
          style={styles.productImage} 
          resizeMode="cover"
        />
      ) : (
        <LinearGradient colors={AppColors.goldGradient} style={styles.imagePlaceholder}>
          <Sparkles size={28} color="rgba(255,255,255,0.6)" />
        </LinearGradient>
      )}
      
      {item.bestseller && (
        <LinearGradient
          colors={AppColors.goldGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.bestsellerBadge}
        >
          <Text style={styles.bestsellerText}>BEST</Text>
        </LinearGradient>
      )}
      
      {item.originalPrice && !item.bestseller && (
        <View style={styles.saleBadge}>
          <Text style={styles.saleText}>SALE</Text>
        </View>
      )}
      
      <TouchableOpacity style={styles.heartButton} activeOpacity={0.8}>
        <Heart size={14} color={AppColors.textMuted} />
      </TouchableOpacity>
    </View>
    
    <View style={styles.productInfo}>
      <Text style={styles.productTitle} numberOfLines={1}>{item.name}</Text>
      <Text style={styles.productDescription} numberOfLines={1}>{item.description}</Text>
      
      <View style={styles.ratingRow}>
        <Star size={10} color={AppColors.primary} fill={AppColors.primary} />
        <Text style={styles.ratingText}>4.8</Text>
        <Text style={styles.reviewsText}>(42)</Text>
      </View>
      
      <View style={styles.priceRow}>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>฿{item.price.toLocaleString()}</Text>
        </View>
        <ScaleButton 
          style={styles.addButton} 
          onPress={() => onAddToCart(item)}
        >
          <LinearGradient colors={AppColors.goldGradient} style={styles.addButtonGradient}>
            <Plus size={16} color="#FFFFFF" />
          </LinearGradient>
        </ScaleButton>
      </View>
    </View>
  </TouchableOpacity>
));

export const ShopScreen = () => {
  const navigation = useNavigation<any>();
  const { products, isLoading, fetchProducts } = useProductStore();
  const { addToCart, getTotalItems } = useCartStore();
  const cartItemCount = getTotalItems();
  
  // Responsive Layout Logic
  const { width } = useWindowDimensions();
  const isTablet = width > 600;
  const isDesktop = width > 1000;
  
  const numColumns = isDesktop ? 4 : (isTablet ? 3 : 2);
  const gap = Spacing.sm;
  const padding = Spacing.lg;
  
  // Calculate Card Width dynamically
  const availableWidth = width - (padding * 2) - (gap * (numColumns - 1));
  const cardWidth = availableWidth / numColumns;
  
  React.useEffect(() => {
    fetchProducts();
  }, []);

  const handleAddToCart = React.useCallback((item: any) => {
    addToCart(item);
  }, [addToCart]);

  const handleProductPress = React.useCallback((item: any) => {
    navigation.navigate('ProductDetail', { product: item });
  }, [navigation]);

  const renderProduct = React.useCallback(({ item }: { item: any }) => (
    <ProductCard 
      item={item} 
      onAddToCart={handleAddToCart} 
      onPress={handleProductPress}
      width={cardWidth} 
    />
  ), [handleAddToCart, handleProductPress, cardWidth]);

  const keyExtractor = React.useCallback((item: any) => item.id.toString(), []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      
      <LinearGradient colors={AppColors.heroGradient} style={styles.heroGradient} />
      
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Boutique</Text>
          <Text style={styles.headerSubtitle}>Premium skincare ✨</Text>
        </View>
        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.filterButton} activeOpacity={0.8}>
            <Filter size={18} color={AppColors.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.cartButton} 
            activeOpacity={0.8}
            onPress={() => navigation.navigate('Cart')}
          >
            <ShoppingBag size={20} color={AppColors.primary} />
            {cartItemCount > 0 && (
              <View style={styles.cartBadge}>
                <Text style={styles.cartBadgeText}>{cartItemCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {isLoading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={AppColors.primary} />
          <Text style={styles.loadingText}>Fetching boutique collection...</Text>
        </View>
      ) : (
        <FlatList
          key={`grid-${numColumns}`} // Force re-render on column change
          data={products}
          renderItem={renderProduct}
          keyExtractor={keyExtractor}
          numColumns={numColumns}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={[
            styles.columnWrapper, 
            { gap: gap } // Use gap for cleaner spacing
          ]} 
          showsVerticalScrollIndicator={false}
          initialNumToRender={6}
          maxToRenderPerBatch={4}
          windowSize={5}
          removeClippedSubviews={true}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.backgroundLight,
  },
  heroGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 150,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xxl + 16,
    paddingBottom: Spacing.sm,
  },
  headerTitle: {
    ...AppTypography.h1,
    color: AppColors.textPrimary,
    fontSize: 26,
  },
  headerSubtitle: {
    ...AppTypography.body,
    color: AppColors.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: AppColors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  cartButton: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: AppColors.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    ...Shadows.sm,
  },
  cartBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: AppColors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: AppColors.backgroundLight,
  },
  cartBadgeText: {
    ...AppTypography.badge,
    color: '#FFFFFF',
    fontSize: 9,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  loadingText: {
    ...AppTypography.bodySmall,
    color: AppColors.textSecondary,
    marginTop: Spacing.md,
  },
  listContent: {
    padding: Spacing.lg,
    paddingBottom: 100,
  },
  columnWrapper: {
    // Gap handled via gap prop in columnWrapperStyle
  },
  productCard: {
    // width handled dynamically
    backgroundColor: AppColors.backgroundLight,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: AppColors.borderLight,
    ...Shadows.sm,
  },
  imageContainer: {
    width: '100%',
    // height handled dynamically
    position: 'relative',
  },
  imagePlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bestsellerBadge: {
    position: 'absolute',
    top: Spacing.xs,
    left: Spacing.xs,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  bestsellerText: {
    ...AppTypography.badge,
    color: '#FFFFFF',
    fontSize: 8,
  },
  saleBadge: {
    position: 'absolute',
    top: Spacing.xs,
    left: Spacing.xs,
    backgroundColor: AppColors.error,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  saleText: {
    ...AppTypography.badge,
    color: '#FFFFFF',
    fontSize: 8,
  },
  heartButton: {
    position: 'absolute',
    top: Spacing.xs,
    right: Spacing.xs,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  productInfo: {
    padding: Spacing.sm,
  },
  productTitle: {
    ...AppTypography.labelMedium,
    color: AppColors.textPrimary,
    fontSize: 12,
    marginBottom: 1,
  },
  productDescription: {
    ...AppTypography.bodySmall,
    color: AppColors.textSecondary,
    fontSize: 10,
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginBottom: 6,
  },
  ratingText: {
    ...AppTypography.labelSmall,
    color: AppColors.primary,
    fontSize: 10,
  },
  reviewsText: {
    ...AppTypography.bodyTiny,
    color: AppColors.textMuted,
    fontSize: 9,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  price: {
    ...AppTypography.labelLarge,
    color: AppColors.primary,
    fontSize: 12,
  },
  originalPrice: {
    ...AppTypography.bodySmall,
    color: AppColors.textMuted,
    textDecorationLine: 'line-through',
    fontSize: 9,
  },
  addButton: {
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    ...Shadows.gold,
  },
  addButtonGradient: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
});
