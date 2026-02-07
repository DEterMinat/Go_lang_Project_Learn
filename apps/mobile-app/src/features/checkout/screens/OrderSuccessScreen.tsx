import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  StatusBar,
  Dimensions,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { useNavigation } from '@react-navigation/native';
import { Check, ShoppingBag, ArrowRight } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export const OrderSuccessScreen = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={AppColors.primary} />
      
      <LinearGradient
        colors={AppColors.auroraGradient}
        style={styles.background}
      />

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Image
            source={require('../../../../assets/success.png')}
            style={styles.successImage}
            resizeMode="contain"
          />
        </View>

        <Text style={styles.title}>Order Placed!</Text>
        <Text style={styles.subtitle}>
          Thank you for your purchase.{"\n"}
          Your order #ORD-2026-889 is being processed.
        </Text>

        <View style={styles.divider} />

        <TouchableOpacity 
          style={styles.secondaryButton}
          activeOpacity={0.9}
          onPress={() => navigation.navigate('ShopTab')}
        >
          <ShoppingBag size={20} color="#FFFFFF" />
          <Text style={styles.secondaryButtonText}>Continue Shopping</Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.lg }]}>
        <TouchableOpacity 
          style={styles.homeButton}
          activeOpacity={0.9}
          onPress={() => navigation.reset({
            index: 0,
            routes: [{ name: 'Main' }],
          })}
        >
          <Text style={styles.homeButtonText}>Back to Home</Text>
          <ArrowRight size={20} color={AppColors.primary} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.primary,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xxl,
    position: 'relative',
  },
  successImage: {
    width: 200,
    height: 200,
  },
  title: {
    ...AppTypography.display,
    color: '#FFFFFF',
    fontSize: 32,
    marginBottom: Spacing.md,
    textAlign: 'center',
  },
  subtitle: {
    ...AppTypography.body,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: Spacing.xxl,
  },
  divider: {
    width: 60,
    height: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    marginBottom: Spacing.xxl,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
  },
  secondaryButtonText: {
    ...AppTypography.button,
    color: '#FFFFFF',
  },
  footer: {
    paddingHorizontal: Spacing.xl,
  },
  homeButton: {
    backgroundColor: '#FFFFFF',
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    ...Shadows.lg,
  },
  homeButtonText: {
    ...AppTypography.h3,
    color: AppColors.primary,
  },
});
