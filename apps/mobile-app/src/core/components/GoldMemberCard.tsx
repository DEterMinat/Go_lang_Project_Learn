import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../theme/colors';
import { AppTypography } from '../theme/typography';
import { Crown, Sparkles, Star } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface GoldMemberCardProps {
  name?: string;
  points?: number;
  tier?: 'Gold' | 'Platinum' | 'Diamond';
}

const getTierConfig = (tier: string) => {
  switch (tier) {
    case 'Diamond':
      return {
        gradient: ['#E8E8E8', '#C0C0C0', '#A8A8A8'] as const,
        textColor: '#666666',
        icon: Star,
      };
    case 'Platinum':
      return {
        gradient: ['#E5E4E2', '#BCC6CC', '#A9A9A9'] as const,
        textColor: '#555555',
        icon: Crown,
      };
    default: // Gold
      return {
        gradient: AppColors.goldGradient,
        textColor: '#FFFFFF',
        icon: Crown,
      };
  }
};

export const GoldMemberCard: React.FC<GoldMemberCardProps> = ({
  name = 'Khun Tanaka',
  points = 24850,
  tier = 'Gold',
}) => {
  const tierConfig = getTierConfig(tier);
  const TierIcon = tierConfig.icon;

  return (
    <View style={styles.container}>
      {/* Main Card with Gold Gradient */}
      <LinearGradient
        colors={tierConfig.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.card}
      >
        {/* Shimmer Effect Overlay */}
        <View style={styles.shimmerOverlay} />
        
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.brandContainer}>
            <View style={styles.logoContainer}>
              <Sparkles size={14} color="#FFFFFF" />
            </View>
            <Text style={styles.brandText}>LUXE AURA</Text>
          </View>
          
          {/* Tier Badge */}
          <View style={styles.tierBadge}>
            <TierIcon size={10} color={tierConfig.textColor} />
            <Text style={[styles.tierText, { color: tierConfig.textColor }]}>
              {tier.toUpperCase()}
            </Text>
          </View>
        </View>
        
        {/* Member Info */}
        <View style={styles.memberSection}>
          <Text style={styles.memberName}>{name}</Text>
          <View style={styles.memberLabelContainer}>
            <View style={styles.dot} />
            <Text style={styles.memberLabel}>Premium Member</Text>
          </View>
        </View>
        
        {/* Points Section */}
        <View style={styles.pointsSection}>
          <Text style={styles.pointsLabel}>REWARD POINTS</Text>
          <View style={styles.pointsRow}>
            <Text style={styles.pointsValue}>{points.toLocaleString()}</Text>
            <View style={styles.pointsBadge}>
              <Sparkles size={10} color="#FFFFFF" />
            </View>
          </View>
        </View>
        
        {/* Decorative Elements */}
        <View style={styles.decorContainer}>
          <View style={[styles.decorCircle, styles.decorCircle1]} />
          <View style={[styles.decorCircle, styles.decorCircle2]} />
        </View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: Spacing.lg,
    borderRadius: BorderRadius.xl,
    ...Shadows.gold,
  },
  card: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    minHeight: 160,
    overflow: 'hidden',
  },
  shimmerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 1,
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoContainer: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.xs,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandText: {
    ...AppTypography.overline,
    color: 'rgba(255, 255, 255, 0.9)',
    letterSpacing: 2,
    fontSize: 10,
  },
  tierBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    backgroundColor: 'rgba(255, 255, 255, 0.25)',
  },
  tierText: {
    ...AppTypography.badge,
    color: '#FFFFFF',
    fontSize: 9,
  },
  memberSection: {
    marginTop: Spacing.lg,
    zIndex: 1,
  },
  memberName: {
    ...AppTypography.h2,
    color: '#FFFFFF',
    fontSize: 22,
    marginBottom: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.15)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  memberLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#FFFFFF',
  },
  memberLabel: {
    ...AppTypography.bodySmall,
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: 12,
  },
  pointsSection: {
    marginTop: 'auto',
    paddingTop: Spacing.md,
    zIndex: 1,
  },
  pointsLabel: {
    ...AppTypography.overline,
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 9,
    marginBottom: 4,
  },
  pointsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pointsValue: {
    ...AppTypography.h1,
    color: '#FFFFFF',
    fontSize: 26,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  pointsBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  decorContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    overflow: 'hidden',
    borderRadius: BorderRadius.xl,
  },
  decorCircle: {
    position: 'absolute',
    borderRadius: 9999,
  },
  decorCircle1: {
    width: 140,
    height: 140,
    right: -40,
    top: -40,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  decorCircle2: {
    width: 100,
    height: 100,
    left: -30,
    bottom: -30,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
});
