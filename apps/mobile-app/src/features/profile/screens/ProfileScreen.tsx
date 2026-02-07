import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar,
  Dimensions,
  Alert,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { GoldMemberCard } from '../../../core/components/GoldMemberCard';
import { useAuthStore } from '../../../core/store/useAuthStore';
import { useNavigation } from '@react-navigation/native';
import { 
  User, 
  Settings, 
  CreditCard,
  Package, 
  Bell, 
  Shield, 
  LogOut, 
  ChevronRight, 
  Sparkles,
  Heart,
  Calendar,
} from 'lucide-react-native';

const { width } = Dimensions.get('window');

export const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Logout", 
          style: "destructive",
            onPress: async () => {
              await logout();
              // No need to navigate manually, RootNavigator handles it based on isLoggedIn state
            }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      
      {/* Light Background */}
      <LinearGradient
        colors={AppColors.heroGradient}
        style={styles.heroGradient}
      />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header / Profile Info */}
        <View style={styles.header}>
          <View style={styles.profileImageContainer}>
            <Image
              source={require('../../../assets/default_avatar.png')}
              style={styles.profileImage}
              resizeMode="cover"
            />
            <TouchableOpacity style={styles.editButton}>
              <Settings size={14} color={AppColors.textPrimary} />
            </TouchableOpacity>
          </View>
          
          <View style={styles.profileTextContainer}>
            <Text style={styles.profileName}>{user?.name || 'Khun Tanaka'}</Text>
            <Text style={styles.profileEmail}>{user?.email || 'tanaka@luxe.com'}</Text>
          </View>

          <LinearGradient
            colors={AppColors.goldGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.tierBadge}
          >
            <Sparkles size={10} color="#FFFFFF" />
            <Text style={styles.tierText}>GOLD MEMBER</Text>
          </LinearGradient>
        </View>

        {/* Member Card */}
        <View style={styles.cardSection}>
          <GoldMemberCard name={user?.name} />
        </View>

        {/* Menu Section */}
        <View style={styles.menuSection}>
          <Text style={styles.menuTitle}>Account</Text>
          
          <View style={styles.menuCard}>
            {/* Personal Info / Edit */}
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => navigation.navigate('EditProfile')}
            >
              <View style={styles.menuItemLeft}>
                <View style={[styles.menuIconContainer, { backgroundColor: AppColors.primarySoft }]}>
                  <User size={20} color={AppColors.primary} />
                </View>
                <Text style={styles.menuItemText}>Personal Information</Text>
              </View>
              <ChevronRight size={18} color={AppColors.textMuted} />
            </TouchableOpacity>
            
             {/* My Appointments */}
             <TouchableOpacity 
               style={styles.menuItem}
               onPress={() => navigation.navigate('MyAppointments')}
             >
              <View style={styles.menuItemLeft}>
                <View style={[styles.menuIconContainer, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
                  <Calendar size={20} color="#3B82F6" />
                </View>
                <Text style={styles.menuItemText}>My Appointments</Text>
              </View>
              <ChevronRight size={18} color={AppColors.textMuted} />
            </TouchableOpacity>

            {/* Order History */}
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => navigation.navigate('OrderHistory')}
            >
              <View style={styles.menuItemLeft}>
                <View style={[styles.menuIconContainer, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
                  <Package size={20} color="#10B981" />
                </View>
                <Text style={styles.menuItemText}>Order History</Text>
              </View>
              <ChevronRight size={18} color={AppColors.textMuted} />
            </TouchableOpacity>
            
            {/* Wishlist */}
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => navigation.navigate('Wishlist')}
            >
              <View style={styles.menuItemLeft}>
                <View style={[styles.menuIconContainer, { backgroundColor: 'rgba(236, 72, 153, 0.1)' }]}>
                  <Heart size={20} color="#EC4899" />
                </View>
                <Text style={styles.menuItemText}>Wishlist</Text>
              </View>
              <ChevronRight size={18} color={AppColors.textMuted} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.menuSection}>
          <Text style={styles.menuTitle}>Settings</Text>
          
          <View style={styles.menuCard}>
            {/* Notifications */}
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => navigation.navigate('Notifications')}
            >
              <View style={styles.menuItemLeft}>
                <View style={[styles.menuIconContainer, { backgroundColor: 'rgba(245, 158, 11, 0.1)' }]}>
                  <Bell size={20} color="#F59E0B" />
                </View>
                <Text style={styles.menuItemText}>Notifications</Text>
              </View>
              <ChevronRight size={18} color={AppColors.textMuted} />
            </TouchableOpacity>
            
            {/* Privacy & Security */}
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => navigation.navigate('PrivacySecurity')}
            >
              <View style={styles.menuItemLeft}>
                <View style={[styles.menuIconContainer, { backgroundColor: 'rgba(99, 102, 241, 0.1)' }]}>
                  <Shield size={20} color="#6366F1" />
                </View>
                <Text style={styles.menuItemText}>Privacy & Security</Text>
              </View>
              <ChevronRight size={18} color={AppColors.textMuted} />
            </TouchableOpacity>

            {/* Logout */}
            <TouchableOpacity style={styles.menuItem} onPress={handleLogout}>
              <View style={styles.menuItemLeft}>
                <View style={[styles.menuIconContainer, { backgroundColor: 'rgba(239, 68, 68, 0.1)' }]}>
                  <LogOut size={20} color="#EF4444" />
                </View>
                <Text style={[styles.menuItemText, { color: '#EF4444' }]}>Logout</Text>
              </View>
              <ChevronRight size={18} color="#EF4444" />
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.footer}>
          <Text style={styles.versionText}>Version 1.0.0 (Build 240)</Text>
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
    alignItems: 'center',
    paddingTop: Spacing.xxl + 20,
    paddingBottom: Spacing.xl,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: Spacing.md,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    ...Shadows.md,
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: AppColors.borderLight,
    ...Shadows.sm,
  },
  profileTextContainer: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  profileName: {
    ...AppTypography.h2,
    color: AppColors.textPrimary,
    marginBottom: 2,
  },
  profileEmail: {
    ...AppTypography.bodySmall,
    color: AppColors.textSecondary,
  },
  tierBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
  },
  tierText: {
    ...AppTypography.badge,
    color: '#FFFFFF',
    fontSize: 10,
  },
  cardSection: {
    marginBottom: Spacing.xl,
  },
  menuSection: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  menuTitle: {
    ...AppTypography.labelLarge,
    color: AppColors.textPrimary,
    marginBottom: Spacing.sm,
    marginLeft: Spacing.xs,
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.lg,
    padding: Spacing.sm,
    ...Shadows.sm,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  menuIconContainer: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuItemText: {
    ...AppTypography.bodyMedium,
    color: AppColors.textPrimary,
  },
  footer: {
    alignItems: 'center',
    marginTop: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  versionText: {
    ...AppTypography.bodyTiny,
    color: AppColors.textMuted,
  },
});
