import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  StatusBar,
  Dimensions
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft, Calendar, Clock, MapPin, XCircle } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const MyAppointmentsScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState('upcoming');

  // Mock Data
  const appointments = [
    {
      id: '1',
      service: 'Thermage FLX',
      date: '15 Feb 2026',
      time: '10:00 - 11:00',
      status: 'upcoming',
      location: 'Luxe Aura Spa, Thong Lo'
    },
    {
      id: '2',
      service: 'Ultimate Glow Facial',
      date: '10 Jan 2026',
      time: '14:00 - 15:00',
      status: 'completed',
      location: 'Luxe Aura Spa, Thong Lo'
    }
  ];

  const filteredAppointments = appointments.filter(a => 
    activeTab === 'upcoming' ? a.status === 'upcoming' : a.status === 'completed'
  );

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.serviceName}>{item.service}</Text>
        <View style={[
          styles.statusBadge, 
          { backgroundColor: item.status === 'upcoming' ? 'rgba(234, 179, 8, 0.1)' : 'rgba(34, 197, 94, 0.1)' }
        ]}>
          <Text style={[
            styles.statusText,
            { color: item.status === 'upcoming' ? AppColors.accent : AppColors.success }
          ]}>{item.status.toUpperCase()}</Text>
        </View>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.infoRow}>
        <Calendar size={16} color={AppColors.textSecondary} />
        <Text style={styles.infoText}>{item.date}</Text>
      </View>
      <View style={styles.infoRow}>
        <Clock size={16} color={AppColors.textSecondary} />
        <Text style={styles.infoText}>{item.time}</Text>
      </View>
      <View style={styles.infoRow}>
        <MapPin size={16} color={AppColors.textSecondary} />
        <Text style={styles.infoText}>{item.location}</Text>
      </View>

      {item.status === 'upcoming' && (
        <TouchableOpacity style={styles.cancelButton}>
          <XCircle size={16} color={AppColors.textMuted} />
          <Text style={styles.cancelText}>Cancel Booking</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      <LinearGradient colors={AppColors.heroGradient} style={styles.heroGradient} />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color={AppColors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Appointments</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text style={[styles.tabText, activeTab === 'upcoming' && styles.activeTabText]}>Upcoming</Text>
          {activeTab === 'upcoming' && <LinearGradient colors={AppColors.goldGradient} style={styles.activeIndicator} />}
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'past' && styles.activeTab]}
          onPress={() => setActiveTab('past')}
        >
          <Text style={[styles.tabText, activeTab === 'past' && styles.activeTabText]}>Past</Text>
          {activeTab === 'past' && <LinearGradient colors={AppColors.goldGradient} style={styles.activeIndicator} />}
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredAppointments}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No appointments found</Text>
          </View>
        }
      />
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
    top: 0, left: 0, right: 0, height: 200,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  backButton: {
    width: 40, height: 40,
    justifyContent: 'center', alignItems: 'center',
    backgroundColor: '#FFFFFF', borderRadius: 20,
    ...Shadows.sm,
  },
  headerTitle: { ...AppTypography.h3, color: AppColors.textPrimary },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.borderLight,
  },
  tab: {
    paddingVertical: Spacing.md,
    marginRight: Spacing.xl,
    position: 'relative',
  },
  activeTab: {},
  tabText: { ...AppTypography.labelMedium, color: AppColors.textSecondary },
  activeTabText: { color: AppColors.primary },
  activeIndicator: {
    position: 'absolute', bottom: 0, left: 0, right: 0, height: 3, borderRadius: 1.5,
  },
  listContent: { padding: Spacing.lg },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  cardHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start',
  },
  serviceName: { ...AppTypography.h3, fontSize: 16, color: AppColors.textPrimary },
  statusBadge: {
    paddingHorizontal: 8, paddingVertical: 4, borderRadius: BorderRadius.sm,
  },
  statusText: { ...AppTypography.badge, fontSize: 10 },
  divider: { height: 1, backgroundColor: AppColors.borderLight, marginVertical: Spacing.md },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, gap: 8 },
  infoText: { ...AppTypography.bodySmall, color: AppColors.textSecondary },
  cancelButton: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    marginTop: Spacing.sm, paddingVertical: 8, gap: 6,
    borderWidth: 1, borderColor: AppColors.borderLight, borderRadius: BorderRadius.md,
  },
  cancelText: { ...AppTypography.labelSmall, color: AppColors.textMuted },
  emptyContainer: { alignItems: 'center', marginTop: Spacing.xxl },
  emptyText: { ...AppTypography.body, color: AppColors.textMuted },
});
