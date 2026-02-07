import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Alert
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { useNavigation } from '@react-navigation/native';
import { useCartStore } from '../../../core/store/useCartStore';
import { ArrowLeft, MapPin, CreditCard, ChevronRight, Package, User } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const CheckoutScreen = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { items, getTotalPrice } = useCartStore();
  const totalPrice = getTotalPrice();
  
  const [address, setAddress] = useState({
    name: 'Khun Tanaka',
    phone: '0812345678',
    street: '123 Sukhumvit Road',
    city: 'Bangkok',
    postalCode: '10110',
  });

  const handleProceedToPayment = () => {
    if (!address.name.trim() || !address.phone.trim() || !address.street.trim() || !address.city.trim() || !address.postalCode.trim()) {
      Alert.alert('Missing Information', 'Please fill in all address details, including City and Postal Code.');
      return;
    }
    navigation.navigate('Payment', { address, totalAmount: totalPrice });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      
      {/* Light Background */}
      <LinearGradient
        colors={AppColors.heroGradient}
        style={styles.heroGradient}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size={24} color={AppColors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Order Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Order Summary</Text>
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Items ({items.reduce((acc, i) => acc + i.quantity, 0)})</Text>
              <Text style={styles.summaryValue}>฿{totalPrice.toLocaleString()}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shipping</Text>
              <Text style={[styles.summaryValue, { color: AppColors.success }]}>Free</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>฿{totalPrice.toLocaleString()}</Text>
            </View>
          </View>
        </View>

        {/* Shipping Address */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shipping Address</Text>
          <View style={styles.formCard}>
            <View style={styles.inputGroup}>
              <View style={styles.inputIcon}>
                <User size={18} color={AppColors.primary} />
              </View>
              <TextInput
                style={styles.input}
                placeholder="Full Name"
                value={address.name}
                onChangeText={(text) => setAddress({...address, name: text})}
                placeholderTextColor={AppColors.textMuted}
              />
            </View>
            <View style={styles.divider} />
            
            <View style={styles.inputGroup}>
              <View style={styles.inputIcon}>
                <Package size={18} color={AppColors.primary} />
              </View>
              <TextInput
                style={styles.input}
                placeholder="Phone Number"
                value={address.phone}
                onChangeText={(text) => setAddress({...address, phone: text})}
                keyboardType="phone-pad"
                placeholderTextColor={AppColors.textMuted}
              />
            </View>
            <View style={styles.divider} />

            <View style={styles.inputGroup}>
              <View style={styles.inputIcon}>
                <MapPin size={18} color={AppColors.primary} />
              </View>
              <TextInput
                style={[styles.input, { height: 80 }]}
                placeholder="Address (Street, Building, Floor)"
                value={address.street}
                onChangeText={(text) => setAddress({...address, street: text})}
                multiline
                placeholderTextColor={AppColors.textMuted}
              />
            </View>
          </View>
        </View>

      </ScrollView>

      {/* Footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.md }]}>
        <View style={styles.priceTotal}>
          <Text style={styles.footerLabel}>Total to Pay</Text>
          <Text style={styles.footerPrice}>฿{totalPrice.toLocaleString()}</Text>
        </View>
        <TouchableOpacity 
          style={styles.payButton}
          activeOpacity={0.9}
          onPress={handleProceedToPayment}
        >
          <LinearGradient
            colors={AppColors.goldGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.payGradient}
          >
            <Text style={styles.payText}>Payment Method</Text>
            <ChevronRight size={20} color="#FFFFFF" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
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
    height: 200,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.full,
    ...Shadows.sm,
  },
  headerTitle: {
    ...AppTypography.h3,
    color: AppColors.textPrimary,
  },
  scrollContent: {
    padding: Spacing.lg,
    paddingBottom: 120,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...AppTypography.h3,
    color: AppColors.textPrimary,
    marginBottom: Spacing.md,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...Shadows.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  summaryLabel: {
    ...AppTypography.body,
    color: AppColors.textSecondary,
  },
  summaryValue: {
    ...AppTypography.bodyMedium,
    color: AppColors.textPrimary,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: AppColors.borderLight,
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
  },
  totalLabel: {
    ...AppTypography.h3,
    color: AppColors.textPrimary,
  },
  totalValue: {
    ...AppTypography.h2,
    color: AppColors.primary,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    ...Shadows.sm,
  },
  inputGroup: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  inputIcon: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
    backgroundColor: AppColors.primarySoft,
    borderRadius: BorderRadius.md,
  },
  input: {
    flex: 1,
    ...AppTypography.body,
    color: AppColors.textPrimary,
    paddingVertical: Spacing.sm,
    minHeight: 40,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: AppColors.borderLight,
    ...Shadows.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceTotal: {
    flex: 1,
  },
  footerLabel: {
    ...AppTypography.bodySmall,
    color: AppColors.textSecondary,
  },
  footerPrice: {
    ...AppTypography.h2,
    color: AppColors.primary,
  },
  payButton: {
    flex: 1.5,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginLeft: Spacing.md,
    ...Shadows.gold,
  },
  payGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  payText: {
    ...AppTypography.button,
    color: '#FFFFFF',
  },
});
