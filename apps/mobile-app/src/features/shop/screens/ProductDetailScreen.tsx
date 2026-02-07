import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar,
  Image,
  Dimensions,
  Platform
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { ArrowLeft, Star, Heart, Minus, Plus, ShoppingBag, ShieldCheck, Truck } from 'lucide-react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useCartStore } from '../../../core/store/useCartStore';
import { ScaleButton } from '../../../core/components/ScaleButton';

const { width } = Dimensions.get('window');

export const ProductDetailScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const { product } = route.params || {};
  const { addToCart } = useCartStore();
  
  const [quantity, setQuantity] = React.useState(1);
  const [isWishlist, setIsWishlist] = React.useState(false);

  if (!product) {
    return (
      <View style={styles.errorContainer}>
        <Text>Product not found</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={{ color: AppColors.primary }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const handleAddToCart = () => {
    // Add multiple times equal to quantity
    for(let i=0; i<quantity; i++) {
        addToCart(product);
    }
    navigation.navigate('Cart');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Hero Image Section */}
        <View style={styles.imageContainer}>
          {product.image ? (
            <Image 
              source={product.image} 
              style={styles.image} 
              resizeMode="cover" 
            />
          ) : (
            <LinearGradient colors={AppColors.heroGradient} style={styles.imagePlaceholder}>
               <ShoppingBag size={48} color={AppColors.primary} />
            </LinearGradient>
          )}
          
          {/* Header Actions */}
          <View style={styles.headerActions}>
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => navigation.goBack()}
            >
              <ArrowLeft size={24} color={AppColors.textPrimary} />
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.iconButton}
              onPress={() => setIsWishlist(!isWishlist)}
            >
              <Heart 
                size={24} 
                color={isWishlist ? AppColors.error : AppColors.textPrimary} 
                fill={isWishlist ? AppColors.error : 'transparent'} 
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Content Section */}
        <View style={styles.contentContainer}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{product.name}</Text>
            <View style={styles.ratingContainer}>
              <Star size={16} color={AppColors.primary} fill={AppColors.primary} />
              <Text style={styles.ratingText}>4.8 (42)</Text>
            </View>
          </View>
          
          <Text style={styles.price}>฿{product.price.toLocaleString()}</Text>
          
          <Text style={styles.description}>{product.description}</Text>

          {/* Benefits / Features - Mocked for now */}
          <View style={styles.featuresContainer}>
            <View style={styles.featureItem}>
               <ShieldCheck size={20} color={AppColors.primary} />
               <Text style={styles.featureText}>Authentic</Text>
            </View>
            <View style={styles.featureItem}>
               <Truck size={20} color={AppColors.primary} />
               <Text style={styles.featureText}>Free Shipping</Text>
            </View>
          </View>

          {/* Quantity Selector */}
          <View style={styles.quantitySection}>
            <Text style={styles.sectionLabel}>Quantity</Text>
            <View style={styles.quantityControl}>
               <TouchableOpacity 
                 style={styles.quantityButton}
                 onPress={() => quantity > 1 && setQuantity(q => q - 1)}
               >
                 <Minus size={18} color={AppColors.textPrimary} />
               </TouchableOpacity>
               <Text style={styles.quantityText}>{quantity}</Text>
               <TouchableOpacity 
                 style={styles.quantityButton}
                 onPress={() => setQuantity(q => q + 1)}
               >
                 <Plus size={18} color={AppColors.textPrimary} />
               </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Total Price</Text>
          <Text style={styles.totalPrice}>฿{(product.price * quantity).toLocaleString()}</Text>
        </View>
        <ScaleButton 
          style={styles.addToCartButton}
          onPress={handleAddToCart}
        >
          <LinearGradient
            colors={AppColors.goldGradient}
            style={styles.addToCartGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <ShoppingBag size={20} color="#FFFFFF" />
            <Text style={styles.addToCartText}>Add to Cart</Text>
          </LinearGradient>
        </ScaleButton>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.backgroundLight,
  },
  errorContainer: {
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center'
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 120, // Space for bottom bar
  },
  imageContainer: {
    width: width,
    height: width * 1.1,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerActions: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 44 : 32,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  contentContainer: {
    padding: Spacing.lg,
    backgroundColor: AppColors.backgroundLight,
    borderTopLeftRadius: BorderRadius.xl,
    borderTopRightRadius: BorderRadius.xl,
    marginTop: -24,
    ...Shadows.md,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.xs,
  },
  title: {
    ...AppTypography.h2,
    color: AppColors.textPrimary,
    flex: 1,
    marginRight: Spacing.md,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    gap: 4,
  },
  ratingText: {
    ...AppTypography.labelSmall,
    color: AppColors.primary,
  },
  price: {
    ...AppTypography.h3,
    color: AppColors.primary,
    marginBottom: Spacing.md,
  },
  description: {
    ...AppTypography.body,
    color: AppColors.textSecondary,
    marginBottom: Spacing.xl,
    lineHeight: 22,
  },
  featuresContainer: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing.xl,
    paddingVertical: Spacing.md,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: AppColors.borderLight,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  featureText: {
    ...AppTypography.labelSmall,
    color: AppColors.textPrimary,
  },
  quantitySection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
  sectionLabel: {
    ...AppTypography.labelMedium,
    color: AppColors.textPrimary,
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.surfaceElevated,
    borderRadius: BorderRadius.full,
    padding: 4,
  },
  quantityButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
  },
  quantityText: {
    ...AppTypography.h3,
    color: AppColors.textPrimary,
    width: 40,
    textAlign: 'center',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    paddingBottom: Platform.OS === 'ios' ? 34 : Spacing.md,
    borderTopWidth: 1,
    borderTopColor: AppColors.borderLight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...Shadows.lg,
    elevation: 20,
  },
  totalContainer: {
    justifyContent: 'center',
  },
  totalLabel: {
    ...AppTypography.bodyTiny,
    color: AppColors.textSecondary,
  },
  totalPrice: {
    ...AppTypography.h3,
    color: AppColors.primary,
  },
  addToCartButton: {
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    width: '55%',
  },
  addToCartGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    gap: 8,
  },
  addToCartText: {
    ...AppTypography.h3,
    color: '#FFFFFF',
    fontSize: 16,
  },
});
