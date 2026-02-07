import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { ArrowLeft, Gift, Clock, ChevronRight, Award } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { ScaleButton } from '../../../core/components/ScaleButton';

const REWARDS_DATA = [
  { id: '1', title: 'Free Consultation', points: 500, image: null },
  { id: '2', title: '10% Off Product', points: 1000, image: null },
  { id: '3', title: 'HydraFacial 30min', points: 2500, image: null },
  { id: '4', title: 'Luxury Spa Set', points: 5000, image: null },
];

export const RewardScreen = () => {
  const navigation = useNavigation();
  const currentPoints = 1250; // Mock points

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      <LinearGradient colors={AppColors.heroGradient} style={styles.heroGradient} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <ArrowLeft size={22} color={AppColors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Rewards</Text>
        <TouchableOpacity style={styles.historyButton}>
          <Clock size={20} color={AppColors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Points Card */}
        <LinearGradient
          colors={AppColors.goldGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.pointsCard}
        >
          <View>
            <Text style={styles.pointsLabel}>Available Points</Text>
            <Text style={styles.pointsValue}>{currentPoints.toLocaleString()}</Text>
          </View>
          <View style={styles.pointsIconContainer}>
            <Award size={32} color="#FFFFFF" />
          </View>
          <View style={styles.tierContainer}>
             <Text style={styles.tierText}>Gold Member</Text>
          </View>
        </LinearGradient>

        {/* Progress Bar */}
        <View style={styles.progressSection}>
          <View style={styles.progressInfo}>
            <Text style={styles.progressText}>750 points to Platinum</Text>
            <Text style={styles.progressPercentage}>62%</Text>
          </View>
          <View style={styles.progressBarBackground}>
              <LinearGradient
                colors={AppColors.goldGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.progressBarFill, { width: '62%' }]}
              />
          </View>
        </View>

        {/* Rewards List */}
        <Text style={styles.sectionTitle}>Redeem Rewards</Text>
        <View style={styles.rewardsList}>
          {REWARDS_DATA.map((reward) => (
            <ScaleButton key={reward.id} style={styles.rewardCard}>
               <LinearGradient
                  colors={['#FFFFFF', '#FDFDFD']}
                  style={styles.rewardContent}
               >
                  <View style={styles.rewardIconContainer}>
                    <Gift size={24} color={AppColors.primary} />
                  </View>
                  <View style={styles.rewardInfo}>
                    <Text style={styles.rewardTitle}>{reward.title}</Text>
                    <Text style={styles.rewardPoints}>{reward.points.toLocaleString()} pts</Text>
                  </View>
                  <ChevronRight size={20} color={AppColors.textMuted} />
               </LinearGradient>
               {currentPoints >= reward.points ? (
                 <View style={styles.redeemOverlay}>
                    <Text style={styles.redeemText}>Redeem</Text>
                 </View>
               ) : (
                  <View style={styles.lockOverlay}>
                    {/* Locked state */}
                  </View>
               )}
            </ScaleButton>
          ))}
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
    top: 0, left: 0, right: 0, height: 300,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xxl + 10,
    paddingBottom: Spacing.md,
  },
  backButton: {
    width: 40, height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(255,255,255,0.8)',
    justifyContent: 'center', alignItems: 'center',
    ...Shadows.sm,
  },
  historyButton: {
    width: 40, height: 40,
    borderRadius: BorderRadius.md,
    backgroundColor: 'rgba(255,255,255,0.8)',
    justifyContent: 'center', alignItems: 'center',
  },
  headerTitle: {
    ...AppTypography.h3,
    color: AppColors.textPrimary,
  },
  scrollView: { flex: 1 },
  scrollContent: { padding: Spacing.lg },
  pointsCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.xl,
    marginBottom: Spacing.lg,
    position: 'relative',
    overflow: 'hidden',
    ...Shadows.gold,
  },
  pointsLabel: {
    ...AppTypography.labelMedium,
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 4,
  },
  pointsValue: {
    fontFamily: 'Outfit-Bold',
    fontSize: 42,
    color: '#FFFFFF',
    marginBottom: Spacing.sm,
  },
  pointsIconContainer: {
    position: 'absolute',
    top: Spacing.lg,
    right: Spacing.lg,
    opacity: 0.8,
  },
  tierContainer: {
    backgroundColor: 'rgba(0,0,0,0.15)',
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  tierText: {
    ...AppTypography.labelSmall,
    color: '#FFFFFF',
  },
  progressSection: {
    marginBottom: Spacing.xl,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  progressText: {
    ...AppTypography.bodySmall,
    color: AppColors.textSecondary,
  },
  progressPercentage: {
    ...AppTypography.labelSmall,
    color: AppColors.primary,
  },
  progressBarBackground: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  sectionTitle: {
    ...AppTypography.h3,
    color: AppColors.textPrimary,
    marginBottom: Spacing.md,
  },
  rewardsList: {
    gap: Spacing.md,
  },
  rewardCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.lg,
    ...Shadows.sm,
    overflow: 'hidden',
  },
  rewardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
  },
  rewardIconContainer: {
    width: 48, height: 48,
    borderRadius: BorderRadius.md,
    backgroundColor: AppColors.primarySoft,
    justifyContent: 'center', alignItems: 'center',
    marginRight: Spacing.md,
  },
  rewardInfo: { flex: 1 },
  rewardTitle: {
    ...AppTypography.labelMedium,
    color: AppColors.textPrimary,
    marginBottom: 2,
  },
  rewardPoints: {
    ...AppTypography.bodySmall,
    color: AppColors.primary,
    fontWeight: '600',
  },
  redeemOverlay: {
    position: 'absolute',
    right: Spacing.md,
    bottom: Spacing.md, // Simplified positioning
    // Actual implementation would be better as a button
    display: 'none', // Placeholder logic 
  },
  redeemText: {},
  lockOverlay: {},
});
