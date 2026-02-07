import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar,
  Alert,
  ActivityIndicator
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useCartStore } from '../../../core/store/useCartStore';
import { ArrowLeft, CreditCard, Smartphone, CheckCircle, ShieldCheck } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const PaymentScreen = () => {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const insets = useSafeAreaInsets();
  const { clearCart } = useCartStore();
  const { totalAmount } = route.params || { totalAmount: 0 };
  
  const [selectedMethod, setSelectedMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      navigation.replace('OrderSuccess');
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      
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
        <Text style={styles.headerTitle}>Payment</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalAmount}>฿{totalAmount.toLocaleString()}</Text>
        </View>

        <Text style={styles.sectionTitle}>Select Payment Method</Text>

        <TouchableOpacity 
          style={[styles.methodCard, selectedMethod === 'card' && styles.selectedMethod]}
          onPress={() => setSelectedMethod('card')}
          activeOpacity={0.9}
        >
          <View style={styles.methodIcon}>
            <CreditCard size={24} color={selectedMethod === 'card' ? '#FFFFFF' : AppColors.primary} />
            {selectedMethod === 'card' && <LinearGradient colors={AppColors.goldGradient} style={StyleSheet.absoluteFill} />}
          </View>
          <View style={styles.methodInfo}>
            <Text style={styles.methodTitle}>Credit / Debit Card</Text>
            <Text style={styles.methodDesc}>Visa, Mastercard, JCB</Text>
          </View>
          {selectedMethod === 'card' && <CheckCircle size={24} color={AppColors.success} />}
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.methodCard, selectedMethod === 'promptpay' && styles.selectedMethod]}
          onPress={() => setSelectedMethod('promptpay')}
          activeOpacity={0.9}
        >
          <View style={styles.methodIcon}>
            <Smartphone size={24} color={selectedMethod === 'promptpay' ? '#FFFFFF' : AppColors.primary} />
            {selectedMethod === 'promptpay' && <LinearGradient colors={AppColors.goldGradient} style={StyleSheet.absoluteFill} />}
          </View>
          <View style={styles.methodInfo}>
            <Text style={styles.methodTitle}>PromptPay / QR Code</Text>
            <Text style={styles.methodDesc}>Scan to pay instantly</Text>
          </View>
          {selectedMethod === 'promptpay' && <CheckCircle size={24} color={AppColors.success} />}
        </TouchableOpacity>

        <View style={styles.securityNote}>
          <ShieldCheck size={16} color={AppColors.success} />
          <Text style={styles.securityText}>All transactions are secure and encrypted.</Text>
        </View>
      </ScrollView>

      {/* Footer */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.md }]}>
        <TouchableOpacity 
          style={styles.payButton}
          activeOpacity={0.9}
          onPress={handlePayment}
          disabled={isProcessing}
        >
          <LinearGradient
            colors={AppColors.goldGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.payGradient}
          >
            {isProcessing ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.payText}>Pay Now</Text>
            )}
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
  content: {
    padding: Spacing.lg,
  },
  totalCard: {
    alignItems: 'center',
    padding: Spacing.xl,
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.xl,
    ...Shadows.md,
  },
  totalLabel: {
    ...AppTypography.body,
    color: AppColors.textSecondary,
    marginBottom: Spacing.sm,
  },
  totalAmount: {
    ...AppTypography.display,
    color: AppColors.primary,
    fontSize: 36,
  },
  sectionTitle: {
    ...AppTypography.h3,
    color: AppColors.textPrimary,
    marginBottom: Spacing.md,
    marginLeft: Spacing.xs,
  },
  methodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: AppColors.borderLight,
    ...Shadows.sm,
  },
  selectedMethod: {
    borderColor: AppColors.primary,
    backgroundColor: AppColors.primarySoft,
  },
  methodIcon: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: AppColors.surfaceElevated,
    marginRight: Spacing.md,
    overflow: 'hidden',
  },
  methodInfo: {
    flex: 1,
  },
  methodTitle: {
    ...AppTypography.h3,
    fontSize: 16,
    color: AppColors.textPrimary,
  },
  methodDesc: {
    ...AppTypography.bodySmall,
    color: AppColors.textSecondary,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.lg,
    gap: 6,
  },
  securityText: {
    ...AppTypography.bodySmall,
    color: AppColors.success,
    fontSize: 12,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    padding: Spacing.lg,
    borderTopWidth: 1,
    borderTopColor: AppColors.borderLight,
    ...Shadows.lg,
  },
  payButton: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.gold,
  },
  payGradient: {
    paddingVertical: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  payText: {
    ...AppTypography.button,
    color: '#FFFFFF',
    fontSize: 16,
  },
});
