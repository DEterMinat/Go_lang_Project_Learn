import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar,
  Dimensions,
  Platform,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { useServiceStore } from '../../../core/store/useServiceStore';
import { useBookingStore } from '../../../core/store/useBookingStore';
import { 
  Clock, 
  ChevronRight, 
  Sparkles,
  MapPin,
} from 'lucide-react-native';
import { ScaleButton } from '../../../core/components/ScaleButton';

const { width } = Dimensions.get('window');

const DATES = [
  { id: '1', day: 'Mon', date: '12' },
  { id: '2', day: 'Tue', date: '13' },
  { id: '3', day: 'Wed', date: '14' },
  { id: '4', day: 'Thu', date: '15' },
  { id: '5', day: 'Fri', date: '16' },
  { id: '6', day: 'Sat', date: '17' },
];

export const BookingScreen = ({ route }: any) => {
  const insets = useSafeAreaInsets();
  const { services, fetchServices, isLoading: isServicesLoading } = useServiceStore();
  const { slots, fetchSlots, bookAppointment, isLoading: isBookingLoading } = useBookingStore();
  
  const [selectedDate, setSelectedDate] = React.useState('12');
  const [selectedSlot, setSelectedSlot] = React.useState<string | null>(null);
  const [selectedServiceId, setSelectedServiceId] = React.useState<number | null>(null);

  React.useEffect(() => {
    fetchServices();
  }, []);

  React.useEffect(() => {
    if (route.params?.serviceId) {
      setSelectedServiceId(route.params.serviceId);
    } else if (services.length > 0 && !selectedServiceId) {
      setSelectedServiceId(services[0].id);
    }
  }, [route.params?.serviceId, services]);

  React.useEffect(() => {
    if (selectedServiceId) {
      fetchSlots(selectedDate, selectedServiceId);
      setSelectedSlot(null);
    }
  }, [selectedDate, selectedServiceId]);

  const handleBooking = async () => {
    if (!selectedServiceId || !selectedSlot) return;

    try {
      await bookAppointment(selectedServiceId, selectedDate, selectedSlot);
      Alert.alert(
        "Booking Confirmed",
        "Your appointment has been successfully booked!",
        [{ text: "OK" }]
      );
    } catch (error) {
      Alert.alert("Error", "Failed to book appointment. Please try again.");
    }
  };

  const selectedService = services.find(s => s.id === selectedServiceId) || services[0];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      
      {/* Light Background */}
      <LinearGradient
        colors={AppColors.heroGradient}
        style={styles.heroGradient}
      />

      <ScrollView 
        contentContainerStyle={[styles.scrollContent, { paddingTop: insets.top + Spacing.lg }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Book Appointment</Text>
          <Text style={styles.headerSubtitle}>Choose your perfect time</Text>
        </View>

        {/* Selected Service Card */}
        {selectedService && (
          <View style={styles.serviceCard}>
            {selectedService.image ? (
              <Image
                source={selectedService.image}
                style={styles.serviceImage}
                resizeMode="cover"
              />
            ) : (
              <LinearGradient
                colors={AppColors.goldGradient}
                style={styles.serviceImagePlaceholder}
              >
                <Sparkles size={32} color="rgba(255,255,255,0.6)" />
              </LinearGradient>
            )}
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceName}>{selectedService.name}</Text>
              <Text style={styles.servicePrice}>฿{selectedService.price.toLocaleString()}</Text>
              <View style={styles.serviceMeta}>
                <Clock size={14} color={AppColors.textSecondary} />
                <Text style={styles.serviceDuration}>{selectedService.duration} min</Text>
              </View>
            </View>
          </View>
        )}

        {/* Date Selection */}
        <Text style={styles.sectionTitle}>Select Date</Text>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.datesScroll}
        >
          {DATES.map((item) => (
            <TouchableOpacity 
              key={item.id} 
              style={[
                styles.dateCard,
                selectedDate === item.date && styles.dateCardActive
              ]}
              onPress={() => setSelectedDate(item.date)}
            >
              {selectedDate === item.date && (
                <LinearGradient
                  colors={AppColors.goldGradient}
                  style={StyleSheet.absoluteFill}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                />
              )}
              <Text style={[
                styles.dayText,
                selectedDate === item.date && styles.textLight
              ]}>{item.day}</Text>
              <Text style={[
                styles.dateText,
                selectedDate === item.date && styles.textLight
              ]}>{item.date}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Time Selection */}
        <Text style={styles.sectionTitle}>Available Slots</Text>
        {isBookingLoading ? (
           <View style={styles.loadingContainer}>
             <ActivityIndicator size="large" color={AppColors.primary} />
           </View>
        ) : (
          <View style={styles.slotsGrid}>
            {slots.map((slot) => (
              <TouchableOpacity
                key={slot.id}
                style={[
                  styles.slotCard,
                  selectedSlot === slot.time && styles.slotCardActive,
                  !slot.available && styles.slotCardDisabled
                ]}
                disabled={!slot.available}
                onPress={() => setSelectedSlot(slot.time)}
              >
                {selectedSlot === slot.time ? (
                  <LinearGradient
                    colors={AppColors.goldGradient}
                    style={StyleSheet.absoluteFill}
                  />
                ) : null}
                <Text style={[
                  styles.slotText,
                  selectedSlot === slot.time && styles.textLight,
                  !slot.available && styles.textDisabled
                ]}>{slot.time}</Text>
              </TouchableOpacity>
            ))}
          </View>
         )}

        {/* Location Info */}
        <View style={styles.locationCard}>
          <View style={styles.locationHeader}>
            <MapPin size={20} color={AppColors.primary} />
            <Text style={styles.locationTitle}>Luxe Aura Spa</Text>
          </View>
          <Text style={styles.locationAddress}>123 Thong Lo, Sukhumvit 55, Broadway Tower, Floor 8</Text>
        </View>

      </ScrollView>

      {/* Book Button */}
      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.md }]}>
        <View style={styles.priceTotal}>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalPrice}>
            ฿{selectedService ? selectedService.price.toLocaleString() : '0'}
          </Text>
        </View>
        
        <ScaleButton 
          style={[styles.confirmButton, !selectedSlot && styles.confirmButtonDisabled]} 
          disabled={!selectedSlot || isBookingLoading}
          onPress={handleBooking}
        >
          <LinearGradient
            colors={AppColors.goldGradient}
            style={styles.confirmGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.confirmText}>
              {isBookingLoading ? 'Booking...' : 'Confirm Booking'}
            </Text>
            <ChevronRight size={20} color="#FFFFFF" />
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
  heroGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 150,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xxl + 16,
    paddingBottom: Spacing.md,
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
  scrollContent: {
    paddingBottom: 100,
  },
  sectionTitle: {
    ...AppTypography.h3,
    color: AppColors.textPrimary,
    marginLeft: Spacing.lg,
    marginTop: Spacing.lg,
    marginBottom: Spacing.md,
  },
  // Service Card
  serviceCard: {
    flexDirection: 'row',
    marginHorizontal: Spacing.lg,
    padding: Spacing.md,
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    ...Shadows.sm,
  },
  serviceImagePlaceholder: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  serviceInfo: {
    marginLeft: Spacing.md,
    flex: 1,
  },
  serviceName: {
    ...AppTypography.h3,
    fontSize: 16,
    color: AppColors.textPrimary,
    marginBottom: 4,
  },
  servicePrice: {
    ...AppTypography.body,
    fontWeight: '700',
    color: AppColors.primary,
    marginBottom: 4,
  },
  serviceMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceDuration: {
    ...AppTypography.bodyTiny,
    color: AppColors.textSecondary,
    marginLeft: 4,
  },
  // Dates
  datesScroll: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.lg,
  },
  dateCard: {
    width: 60,
    height: 80,
    borderRadius: BorderRadius.lg,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
    ...Shadows.sm,
    overflow: 'hidden',
  },
  dateCardActive: {
    ...Shadows.gold,
  },
  dayText: {
    ...AppTypography.bodyTiny,
    color: AppColors.textSecondary,
    marginBottom: 4,
  },
  dateText: {
    ...AppTypography.h3,
    color: AppColors.textPrimary,
  },
  textLight: {
    color: '#FFFFFF',
  },
  // Slots
  loadingContainer: {
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    marginBottom: Spacing.xl,
  },
  slotCard: {
    width: (width - Spacing.lg * 2 - Spacing.md * 3) / 4,
    paddingVertical: Spacing.sm,
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.sm,
    overflow: 'hidden',
  },
  slotCardActive: {
    ...Shadows.gold,
  },
  slotCardDisabled: {
    backgroundColor: AppColors.surfaceElevated,
    opacity: 0.5,
  },
  slotText: {
    ...AppTypography.bodySmall,
    color: AppColors.textPrimary,
  },
  textDisabled: {
    color: AppColors.textMuted,
  },
  // Location
  locationCard: {
    marginHorizontal: Spacing.lg,
    padding: Spacing.md,
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.md,
    ...Shadows.sm,
  },
  locationHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  locationTitle: {
    ...AppTypography.h3,
    color: AppColors.textPrimary,
    marginLeft: Spacing.sm,
  },
  locationAddress: {
    ...AppTypography.bodySmall,
    color: AppColors.textSecondary,
    marginLeft: 28, // align with text
  },
  // Footer
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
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
  totalLabel: {
    ...AppTypography.bodySmall,
    color: AppColors.textSecondary,
  },
  totalPrice: {
    ...AppTypography.h2,
    color: AppColors.primary,
  },
  confirmButton: {
    flex: 1.5,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.gold,
    marginLeft: Spacing.md,
  },
  confirmButtonDisabled: {
    opacity: 0.6,
  },
  confirmGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  confirmText: {
    ...AppTypography.button,
    color: '#FFFFFF',
  },
  serviceImage: {
    width: 60,
    height: 60,
    borderRadius: BorderRadius.md,
  },
});
