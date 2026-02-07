import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TouchableOpacity, 
  StatusBar,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeft, Bell, Calendar, Tag, Info } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const NotificationsScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const notifications = [
    {
      id: '1',
      type: 'appointment',
      title: 'Appointment Reminder',
      message: 'You have a booking for Thermage FLX tomorrow at 10:00 AM.',
      time: '2 hours ago',
      read: false,
    },
    {
      id: '2',
      type: 'promo',
      title: 'Special Offer',
      message: 'Get 20% off on all facial treatments this week!',
      time: '1 day ago',
      read: true,
    },
    {
      id: '3',
      type: 'system',
      title: 'Security Alert',
      message: 'New login detected from a new device.',
      time: '2 days ago',
      read: true,
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'appointment': return <Calendar size={20} color={AppColors.primary} />;
      case 'promo': return <Tag size={20} color={AppColors.accent} />;
      default: return <Info size={20} color={AppColors.textSecondary} />;
    }
  };

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={[styles.card, !item.read && styles.unreadCard]}>
      <View style={styles.iconContainer}>
        {getIcon(item.type)}
      </View>
      <View style={styles.content}>
        <View style={styles.row}>
          <Text style={styles.title}>{item.title}</Text>
          {!item.read && <View style={styles.dot} />}
        </View>
        <Text style={styles.message}>{item.message}</Text>
        <Text style={styles.time}>{item.time}</Text>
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
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity>
          <Text style={styles.readAllText}>Read All</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notifications}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Image 
              source={require('../../../../assets/empty_notifications.png')}
              style={styles.emptyImage}
              resizeMode="contain"
            />
            <Text style={styles.emptyTitle}>No notifications yet</Text>
            <Text style={styles.emptySubtitle}>We'll let you know when something important happens.</Text>
          </View>
        )}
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
  readAllText: { ...AppTypography.labelSmall, color: AppColors.primary },
  listContent: { padding: Spacing.lg },
  card: {
    flexDirection: 'row', backgroundColor: '#FFFFFF', borderRadius: BorderRadius.lg,
    padding: Spacing.md, marginBottom: Spacing.md, ...Shadows.sm,
  },
  unreadCard: { backgroundColor: '#FFFEF7', borderColor: AppColors.primarySoft, borderWidth: 1 },
  iconContainer: {
    width: 40, height: 40, borderRadius: 20, backgroundColor: AppColors.surfaceElevated,
    justifyContent: 'center', alignItems: 'center', marginRight: Spacing.md,
  },
  content: { flex: 1 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  title: { ...AppTypography.labelMedium, color: AppColors.textPrimary },
  message: { ...AppTypography.bodySmall, color: AppColors.textSecondary, marginBottom: 8 },
  time: { ...AppTypography.caption, color: AppColors.textMuted },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: AppColors.primary },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 100 },
  emptyImage: { width: 150, height: 150, marginBottom: Spacing.lg },
  emptyTitle: { ...AppTypography.h3, color: AppColors.textPrimary, marginBottom: 8 },
  emptySubtitle: { ...AppTypography.body, color: AppColors.textSecondary, textAlign: 'center', paddingHorizontal: Spacing.xl },
});
