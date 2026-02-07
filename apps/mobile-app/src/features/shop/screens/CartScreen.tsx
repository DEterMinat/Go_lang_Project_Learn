import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  StatusBar,
  Dimensions,
  Image,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { useCartStore } from '../../../core/store/useCartStore';
import { useNavigation } from '@react-navigation/native';
import { 
  ArrowLeft, 
  Trash2, 
  Minus, 
  Plus, 
  ShoppingBag,
  CreditCard,
  Sparkles
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

export const CartScreen = () => {
  const navigation = useNavigation();
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCartStore();
  const totalPrice = getTotalPrice();

  const handleCheckout = () => {
    (navigation as any).navigate('Checkout');
  };

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.cartItem}>
      {/* Image Placeholder */}
      <LinearGradient
        colors={AppColors.goldGradient}
        style={styles.itemImage}
      >
        <Sparkles size={20} color="rgba(255,255,255,0.6)" />
      </LinearGradient>

      <View style={styles.itemInfo}>
        <Text style={styles.itemTitle} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.itemPrice}>฿{item.price.toLocaleString()}</Text>
        
        <View style={styles.controlsRow}>
          <View style={styles.quantityControls}>
            <TouchableOpacity 
              style={styles.controlButton} 
              onPress={() => updateQuantity(item.id, item.quantity - 1)}
            >
              <Minus size={14} color={AppColors.textSecondary} />
            </TouchableOpacity>
            
            <Text style={styles.quantityText}>{item.quantity}</Text>
            
            <TouchableOpacity 
              style={styles.controlButton}
              onPress={() => updateQuantity(item.id, item.quantity + 1)}
            >
              <Plus size={14} color={AppColors.textSecondary} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={styles.removeButton}
            onPress={() => removeFromCart(item.id)}
          >
            <Trash2 size={18} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size={24} color={AppColors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Cart</Text>
        <TouchableOpacity style={styles.headerAction} onPress={clearCart}>
          <Text style={styles.clearText}>Clear</Text>
        </TouchableOpacity>
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Image 
            source={require('../../../../assets/empty_cart.png')}
            style={styles.emptyImage}
            resizeMode="contain"
          />
          <Text style={styles.emptyTitle}>Your cart is empty</Text>
          <Text style={styles.emptySubtitle}>Start adding some premium items!</Text>
          <TouchableOpacity 
            style={styles.shopNowButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.shopNowText}>Shop Now</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />

          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalAmount}>฿{totalPrice.toLocaleString()}</Text>
            </View>
            
            <TouchableOpacity 
              style={styles.checkoutButton} 
              activeOpacity={0.9}
              onPress={handleCheckout}
            >
              <LinearGradient
                colors={AppColors.goldGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.checkoutGradient}
              >
                <Text style={styles.checkoutText}>CHECKOUT</Text>
                <CreditCard size={20} color="#FFFFFF" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.backgroundLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: 50, // Safe Area padding roughly
    paddingBottom: Spacing.lg,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: AppColors.borderLight,
  },
  backButton: {
    padding: Spacing.xs,
  },
  headerTitle: {
    ...AppTypography.h3,
    color: AppColors.textPrimary,
  },
  headerAction: {
    padding: Spacing.xs,
  },
  clearText: {
    ...AppTypography.bodySmall,
    color: '#EF4444',
  },
  listContent: {
    padding: Spacing.lg,
    paddingBottom: 100,
  },
  cartItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemInfo: {
    flex: 1,
    marginLeft: Spacing.md,
    justifyContent: 'space-between',
  },
  itemTitle: {
    ...AppTypography.bodyMedium,
    color: AppColors.textPrimary,
    fontWeight: '600',
  },
  itemPrice: {
    ...AppTypography.body,
    color: AppColors.primary,
    fontWeight: '700',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.surfaceElevated,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: AppColors.borderLight,
  },
  controlButton: {
    padding: 8,
  },
  quantityText: {
    ...AppTypography.bodySmall,
    fontWeight: '600',
    minWidth: 20,
    textAlign: 'center',
  },
  removeButton: {
    padding: 8,
    backgroundColor: 'rgba(239, 68, 68, 0.1)',
    borderRadius: BorderRadius.md,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
    borderTopWidth: 1,
    borderTopColor: AppColors.borderLight,
    ...Shadows.lg,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  totalLabel: {
    ...AppTypography.h3,
    color: AppColors.textSecondary,
  },
  totalAmount: {
    ...AppTypography.h2,
    color: AppColors.primary,
  },
  checkoutButton: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  checkoutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  checkoutText: {
    ...AppTypography.button,
    color: '#FFFFFF',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  emptyImage: {
    width: 200,
    height: 200,
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    ...AppTypography.h2,
    color: AppColors.textPrimary,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    ...AppTypography.body,
    color: AppColors.textSecondary,
    marginBottom: Spacing.xl,
  },
  shopNowButton: {
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    backgroundColor: AppColors.primary,
    borderRadius: BorderRadius.full,
  },
  shopNowText: {
    ...AppTypography.button,
    color: '#FFFFFF',
  },
});
