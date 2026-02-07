import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  StatusBar 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft, Package, ChevronRight, Clock } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const OrderHistoryScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const orders = [
    {
      id: 'ORD-2026-889',
      date: 'Today, 10:30 AM',
      total: 3500,
      status: 'Processing',
      items: 2,
    },
    {
      id: 'ORD-2025-124',
      date: '12 Dec 2025',
      total: 8900,
      status: 'Delivered',
      items: 4,
    }
  ];

  const renderOrder = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.9}>
      <View style={styles.cardHeader}>
        <View style={styles.orderIdRow}>
          <Package size={20} color={AppColors.primary} />
          <Text style={styles.orderId}>{item.id}</Text>
        </View>
        <Text style={styles.orderTotal}>฿{item.total.toLocaleString()}</Text>
      </View>
      
      <View style={styles.divider} />
      
      <View style={styles.cardFooter}>
        <View style={styles.details}>
          <Text style={styles.orderDate}>{item.date}</Text>
          <Text style={styles.itemCount}>{item.items} items</Text>
        </View>
        
        <View style={[
          styles.statusBadge,
          { backgroundColor: item.status === 'Delivered' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(59, 130, 246, 0.1)' }
        ]}>
          <Text style={[
            styles.statusText,
            { color: item.status === 'Delivered' ? AppColors.success : '#3B82F6' }
          ]}>{item.status}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      <LinearGradient colors={AppColors.heroGradient} style={styles.heroGradient} />

      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color={AppColors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order History</Text>
        <View style={{ width: 40 }} />
      </View>

      <FlatList
        data={orders}
        renderItem={renderOrder}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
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
    backgroundColor: '#FFFFFF', borderRadius: BorderRadius.lg, padding: Spacing.md,
    marginBottom: Spacing.md, ...Shadows.sm,
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderIdRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  orderId: { ...AppTypography.labelMedium, color: AppColors.textPrimary },
  orderTotal: { ...AppTypography.h3, color: AppColors.primary, fontSize: 16 },
  divider: { height: 1, backgroundColor: AppColors.borderLight, marginVertical: Spacing.md },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  details: {},
  orderDate: { ...AppTypography.bodySmall, color: AppColors.textSecondary, marginBottom: 2 },
  itemCount: { ...AppTypography.bodyTiny, color: AppColors.textMuted },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: BorderRadius.sm },
  statusText: { ...AppTypography.badge },
});
