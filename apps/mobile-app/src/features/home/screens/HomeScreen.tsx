import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity,
  StatusBar,
  Dimensions,
  ActivityIndicator,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { GoldMemberCard } from '../../../core/components/GoldMemberCard';
import { useServiceStore } from '../../../core/store/useServiceStore';
import { 
  Bell, 
  Calendar, 
  Gift, 
  Sparkles, 
  Zap,
  Star,
  Clock,
  ChevronRight,
  ShoppingBag,
  MessageCircle,
  Activity, 
  Search,
  MapPin
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { ScaleButton } from '../../../core/components/ScaleButton';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.42;

const QUICK_ACTIONS = [
  { id: '1', icon: Calendar, label: 'Book' },
  { id: '2', image: require('../../../../assets/reward_icon_gold.png'), label: 'Rewards' },
  { id: '3', icon: ShoppingBag, label: 'Shop' },
  { id: '4', icon: MessageCircle, label: 'AI Chat' },
];

// Memoized Quick Action
const QuickActionItem = React.memo(({ action, onPress }: { action: any, onPress: (label: string) => void }) => {
  const IconComponent = action.icon;
  return (
    <TouchableOpacity
      style={styles.actionCard}
      activeOpacity={0.8}
      onPress={() => onPress(action.label)}
    >
      <LinearGradient
        colors={AppColors.goldGradient}
        style={styles.actionIconContainer}
      >
        {action.image ? (
          <Image 
            source={action.image} 
            style={{ width: 24, height: 24 }} 
            resizeMode="contain" 
          />
        ) : (
          <IconComponent size={22} color="#FFFFFF" />
        )}
      </LinearGradient>
      <Text style={styles.actionLabel}>{action.label}</Text>
    </TouchableOpacity>
  );
});

// Memoized Treatment Card
const TreatmentCard = React.memo(({ treatment, onPress }: { treatment: any, onPress: (id: string) => void }) => (
  <TouchableOpacity 
    style={styles.treatmentCard} 
    activeOpacity={0.9}
    onPress={() => onPress(treatment.id)}
  >
    {treatment.image ? (
      <Image
        source={treatment.image}
        style={styles.treatmentImage}
        resizeMode="cover"
      />
    ) : (
      <LinearGradient colors={AppColors.goldGradient} style={styles.treatmentImagePlaceholder}>
        <Sparkles size={28} color="rgba(255,255,255,0.6)" />
      </LinearGradient>
    )}
    
    {treatment.category && (
      <View style={styles.treatmentTag}>
        <Text style={styles.treatmentTagText}>{treatment.category.toUpperCase()}</Text>
      </View>
    )}
    
    <View style={styles.treatmentInfo}>
      <Text style={styles.treatmentTitle} numberOfLines={1}>{treatment.name}</Text>
      <Text style={styles.treatmentDescription} numberOfLines={1}>{treatment.description}</Text>
      
      <View style={styles.treatmentMeta}>
        <View style={styles.ratingContainer}>
          <Star size={12} color={AppColors.primary} fill={AppColors.primary} />
          <Text style={styles.ratingText}>4.9</Text>
        </View>
        <Text style={styles.durationText}>{treatment.duration} min</Text>
      </View>
      
      <View style={styles.treatmentFooter}>
        <Text style={styles.treatmentPrice}>฿{treatment.price.toLocaleString()}</Text>
        <ScaleButton 
          style={styles.bookButton} 
          onPress={() => onPress(treatment.id)}
        >
          <LinearGradient colors={AppColors.goldGradient} style={styles.bookButtonGradient}>
            <Text style={styles.bookButtonText}>Book</Text>
          </LinearGradient>
        </ScaleButton>
      </View>
    </View>
  </TouchableOpacity>
));

export const HomeScreen = (props: any) => {
  const navigation = useNavigation<any>();
  const { services, isLoading, fetchServices } = useServiceStore();

  React.useEffect(() => {
    fetchServices();
  }, []);

  const handleActionPress = React.useCallback((label: string) => {
    if (label === 'AI Chat') navigation.navigate('AiChat');
    else if (label === 'Book') navigation.navigate('BookingTab');
    else if (label === 'Shop') navigation.navigate('ShopTab');
    else if (label === 'Rewards') navigation.navigate('Rewards');
  }, [navigation]);

  const handleTreatmentPress = React.useCallback((id: string) => {
    navigation.navigate('BookingTab', { serviceId: id });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      
      <LinearGradient colors={AppColors.heroGradient} style={styles.heroGradient} />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text style={styles.greeting}>Welcome back,</Text>
            <Text style={styles.name}>Khun Tanaka ✨</Text>
          </View>
          <TouchableOpacity 
            style={styles.notificationButton}
            onPress={() => navigation.navigate('Notifications')}
          >
            <Bell size={22} color={AppColors.primary} />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        <View style={styles.cardSection}>
          <GoldMemberCard />
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <Zap size={16} color={AppColors.primary} />
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.actionsScroll}
          >
            {QUICK_ACTIONS.map((action) => (
              <QuickActionItem 
                key={action.id} 
                action={action} 
                onPress={handleActionPress} 
              />
            ))}
          </ScrollView>
        </View>

        {/* Keeping Upcoming Appointment logic inline as it's single instance */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Upcoming</Text>
            <TouchableOpacity onPress={() => navigation.navigate('MyAppointments')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.appointmentCard}>
            <View style={styles.appointmentLeft}>
              <View style={styles.dateContainer}>
                <Text style={styles.dateDay}>15</Text>
                <Text style={styles.dateMonth}>FEB</Text>
              </View>
            </View>
            <View style={styles.appointmentInfo}>
              <Text style={styles.appointmentTitle}>Thermage FLX</Text>
              <View style={styles.appointmentDetails}>
                <Clock size={14} color={AppColors.textSecondary} />
                <Text style={styles.appointmentTime}>10:00 - 11:00</Text>
              </View>
            </View>
            <View style={styles.confirmedBadge}>
              <Text style={styles.confirmedText}>CONFIRMED</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured</Text>
            <TouchableOpacity 
              style={styles.seeAllButton}
              onPress={() => navigation.navigate('BookingTab')}
            >
              <Text style={styles.seeAllText}>View All</Text>
              <ChevronRight size={16} color={AppColors.primary} />
            </TouchableOpacity>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.treatmentsScroll}
            decelerationRate="fast"
            snapToInterval={CARD_WIDTH + Spacing.md}
          >
            {isLoading && (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={AppColors.primary} />
              </View>
            )}
            
            {!isLoading && services.map((treatment) => (
              <TreatmentCard key={treatment.id} treatment={treatment} onPress={handleTreatmentPress} />
            ))}
          </ScrollView>
        </View>

        <View style={styles.section}>
          <LinearGradient
            colors={AppColors.goldGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.offerBanner}
          >
            <View style={styles.offerContent}>
              <Text style={styles.offerTitle}>Special Offer</Text>
              <Text style={styles.offerSubtitle}>Get 20% off first treatment</Text>
            </View>
            <TouchableOpacity style={styles.offerButton}>
              <Text style={styles.offerButtonText}>Claim</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </ScrollView>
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
    height: 300,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xxl + 16,
    paddingBottom: Spacing.sm,
  },
  headerLeft: {
    flex: 1,
  },
  greeting: {
    ...AppTypography.body,
    color: AppColors.textSecondary,
  },
  name: {
    ...AppTypography.h2,
    color: AppColors.textPrimary,
    marginTop: 2,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    backgroundColor: AppColors.backgroundLight,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
  notificationDot: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: AppColors.primary,
    borderWidth: 2,
    borderColor: AppColors.backgroundLight,
  },
  loadingContainer: {
    padding: Spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
    width: width - Spacing.lg * 2,
  },
  cardSection: {
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    ...AppTypography.h3,
    color: AppColors.textPrimary,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    ...AppTypography.labelMedium,
    color: AppColors.primary,
  },
  actionsScroll: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  actionCard: {
    alignItems: 'center',
    backgroundColor: AppColors.backgroundLight,
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    marginRight: Spacing.sm,
    minWidth: 70,
    ...Shadows.sm,
  },
  actionIconContainer: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  actionLabel: {
    ...AppTypography.labelSmall,
    color: AppColors.textPrimary,
    fontSize: 11,
  },
  appointmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.lg,
    padding: Spacing.md,
    backgroundColor: AppColors.backgroundLight,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: AppColors.borderGold,
    ...Shadows.sm,
  },
  appointmentLeft: {
    marginRight: Spacing.md,
  },
  dateContainer: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius.md,
    backgroundColor: AppColors.primarySoft,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dateDay: {
    ...AppTypography.h3,
    color: AppColors.primary,
    fontSize: 18,
  },
  dateMonth: {
    ...AppTypography.badge,
    color: AppColors.primary,
    fontSize: 9,
    marginTop: -2,
  },
  appointmentInfo: {
    flex: 1,
  },
  appointmentTitle: {
    ...AppTypography.labelLarge,
    color: AppColors.textPrimary,
    fontSize: 14,
    marginBottom: 2,
  },
  appointmentDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  appointmentTime: {
    ...AppTypography.bodySmall,
    color: AppColors.textSecondary,
    fontSize: 12,
  },
  confirmedBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
    backgroundColor: 'rgba(46, 139, 87, 0.1)',
  },
  confirmedText: {
    ...AppTypography.badge,
    color: AppColors.success,
    fontSize: 9,
  },
  treatmentsScroll: {
    paddingHorizontal: Spacing.lg,
  },
  treatmentCard: {
    width: CARD_WIDTH,
    backgroundColor: AppColors.backgroundLight,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginRight: Spacing.md,
    ...Shadows.md,
  },
  treatmentImage: {
    width: '100%',
    height: 90,
  },
  treatmentImagePlaceholder: {
    width: '100%',
    height: 90,
    justifyContent: 'center',
    alignItems: 'center',
  },
  treatmentTag: {
    position: 'absolute',
    top: Spacing.xs,
    left: Spacing.xs,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  treatmentTagText: {
    ...AppTypography.badge,
    color: '#FFFFFF',
    fontSize: 8,
  },
  treatmentInfo: {
    padding: Spacing.sm,
  },
  treatmentTitle: {
    ...AppTypography.labelMedium,
    color: AppColors.textPrimary,
    fontSize: 13,
    marginBottom: 2,
  },
  treatmentDescription: {
    ...AppTypography.bodySmall,
    color: AppColors.textSecondary,
    fontSize: 11,
    marginBottom: 6,
  },
  treatmentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: 6,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    ...AppTypography.labelSmall,
    color: AppColors.primary,
    fontSize: 11,
  },
  durationText: {
    ...AppTypography.bodySmall,
    color: AppColors.textMuted,
    fontSize: 10,
  },
  treatmentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: AppColors.borderLight,
  },
  treatmentPrice: {
    ...AppTypography.labelLarge,
    color: AppColors.primary,
    fontSize: 13,
  },
  bookButton: {
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  bookButtonGradient: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
  },
  bookButtonText: {
    ...AppTypography.labelSmall,
    color: '#FFFFFF',
    fontSize: 11,
  },
  offerBanner: {
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  offerContent: {
    flex: 1,
  },
  offerTitle: {
    ...AppTypography.labelLarge,
    color: '#FFFFFF',
    fontSize: 14,
    marginBottom: 2,
  },
  offerSubtitle: {
    ...AppTypography.bodySmall,
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 11,
  },
  offerButton: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
  },
  offerButtonText: {
    ...AppTypography.labelMedium,
    color: AppColors.primary,
    fontSize: 12,
  },
});
