import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, StatusBar, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { ArrowLeft, Lock, Trash2, Shield, Eye, EyeOff, Smartphone } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { ScaleButton } from '../../../core/components/ScaleButton';

export const PrivacySecurityScreen = () => {
  const navigation = useNavigation();
  const [faceIdEnabled, setFaceIdEnabled] = useState(true);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "Are you sure? This action cannot be undone and you will lose all your data.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Delete", style: "destructive", onPress: () => console.log('Delete account') }
      ]
    );
  };

  const handleChangePassword = () => {
    Alert.alert("Change Password", "A reset link has been sent to your email.");
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size={24} color={AppColors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy & Security</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionHeader}>Security</Text>
        
        <View style={styles.card}>
          <TouchableOpacity style={styles.row} onPress={handleChangePassword}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: AppColors.primarySoft }]}>
                <Lock size={20} color={AppColors.primary} />
              </View>
              <Text style={styles.rowLabel}>Change Password</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Last changed 30d ago</Text>
            </View>
          </TouchableOpacity>

          <View style={styles.divider} />

          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: 'rgba(59, 130, 246, 0.1)' }]}>
                <Smartphone size={20} color="#3B82F6" />
              </View>
              <Text style={styles.rowLabel}>Biometric Login</Text>
            </View>
            <Switch 
              value={faceIdEnabled} 
              onValueChange={setFaceIdEnabled}
              trackColor={{ false: '#E0E0E0', true: AppColors.primary }}
              thumbColor="#FFFFFF"
              ios_backgroundColor="#E0E0E0"
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
             <View style={styles.rowLeft}>
              <View style={[styles.iconContainer, { backgroundColor: 'rgba(16, 185, 129, 0.1)' }]}>
                <Shield size={20} color="#10B981" />
              </View>
              <Text style={styles.rowLabel}>2-Factor Auth</Text>
            </View>
            <Switch 
              value={twoFactorEnabled} 
              onValueChange={setTwoFactorEnabled}
              trackColor={{ false: '#E0E0E0', true: AppColors.primary }}
              thumbColor="#FFFFFF"
              ios_backgroundColor="#E0E0E0"
            />
          </View>
        </View>

        <Text style={styles.sectionHeader}>Data & Privacy</Text>
        <View style={styles.card}>
           <TouchableOpacity style={styles.row}>
            <Text style={styles.rowLabelSimple}>Privacy Policy</Text>
            <ArrowLeft size={16} color={AppColors.textMuted} style={{ transform: [{ rotate: '180deg' }]}} />
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.row}>
            <Text style={styles.rowLabelSimple}>Terms of Service</Text>
             <ArrowLeft size={16} color={AppColors.textMuted} style={{ transform: [{ rotate: '180deg' }]}} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity 
          style={styles.deleteButton}
          onPress={handleDeleteAccount}
        >
          <Trash2 size={20} color={AppColors.error} />
          <Text style={styles.deleteText}>Delete Account</Text>
        </TouchableOpacity>

        <Text style={styles.disclaimer}>
          Deleting your account will remove all your data permanently.
        </Text>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.backgroundLight,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xxl + 10,
    paddingBottom: Spacing.md,
    backgroundColor: AppColors.backgroundLight,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: BorderRadius.full,
    backgroundColor: AppColors.surfaceElevated,
  },
  headerTitle: {
    ...AppTypography.h3,
    color: AppColors.textPrimary,
  },
  content: {
    padding: Spacing.lg,
  },
  sectionHeader: {
    ...AppTypography.labelMedium,
    color: AppColors.textSecondary,
    marginBottom: Spacing.sm,
    marginTop: Spacing.md,
    marginLeft: Spacing.xs,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: BorderRadius.lg,
    padding: Spacing.sm,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.md,
  },
  rowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rowLabel: {
    ...AppTypography.bodyMedium,
    color: AppColors.textPrimary,
  },
  rowLabelSimple: {
    ...AppTypography.body,
    color: AppColors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: AppColors.borderLight,
    marginLeft: Spacing.xl + 32, // Align with text
  },
  badge: {
    backgroundColor: AppColors.surfaceElevated,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.sm,
  },
  badgeText: {
    ...AppTypography.bodyTiny,
    color: AppColors.textSecondary,
    fontSize: 10,
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginTop: Spacing.xl,
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.1)',
  },
  deleteText: {
    ...AppTypography.labelMedium,
    color: AppColors.error,
  },
  disclaimer: {
    ...AppTypography.bodyTiny,
    color: AppColors.textMuted,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
});
