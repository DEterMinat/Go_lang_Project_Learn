import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  TextInput,
  StatusBar,
  Alert,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../../core/store/useAuthStore';
import { ArrowLeft, User, Mail, Phone, Camera } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

export const EditProfileScreen = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { user } = useAuthStore();
  
  const [form, setForm] = useState({
    name: user?.name || 'Khun Tanaka',
    email: user?.email || 'tanaka@luxe.com',
    phone: '0812345678',
  });

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSave = () => {
    if (!form.name.trim()) {
      Alert.alert("Error", "Please enter your name.");
      return;
    }
    if (!validateEmail(form.email)) {
      Alert.alert("Error", "Please enter a valid email address.");
      return;
    }
    if (form.phone.length < 9) {
      Alert.alert("Error", "Please enter a valid phone number.");
      return;
    }

    // Prepare update payload (simulated)
    // updateUser(form); 
    Alert.alert("Success", "Profile updated successfully!");
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      <LinearGradient colors={AppColors.heroGradient} style={styles.heroGradient} />

      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <ArrowLeft size={24} color={AppColors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text style={styles.saveText}>Save</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.avatarSection}>
          <LinearGradient colors={AppColors.goldGradient} style={styles.avatar}>
            <User size={40} color="#FFFFFF" />
          </LinearGradient>
          <TouchableOpacity style={styles.cameraButton}>
            <Camera size={16} color={AppColors.textPrimary} />
          </TouchableOpacity>
        </View>

        <View style={styles.formCard}>
          <Text style={styles.label}>Full Name</Text>
          <View style={styles.inputContainer}>
            <User size={20} color={AppColors.textMuted} />
            <TextInput
              style={styles.input}
              value={form.name}
              onChangeText={text => setForm({...form, name: text})}
            />
          </View>
          
          <View style={styles.divider} />
          
          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputContainer}>
            <Mail size={20} color={AppColors.textMuted} />
            <TextInput
              style={styles.input}
              value={form.email}
              onChangeText={text => setForm({...form, email: text})}
              keyboardType="email-address"
            />
          </View>
          
          <View style={styles.divider} />

          <Text style={styles.label}>Phone Number</Text>
          <View style={styles.inputContainer}>
            <Phone size={20} color={AppColors.textMuted} />
            <TextInput
              style={styles.input}
              value={form.phone}
              onChangeText={text => setForm({...form, phone: text})}
              keyboardType="phone-pad"
            />
          </View>
        </View>
      </ScrollView>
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
  saveText: { ...AppTypography.labelLarge, color: AppColors.primary },
  content: { padding: Spacing.lg },
  avatarSection: { alignItems: 'center', marginVertical: Spacing.xl },
  avatar: { width: 100, height: 100, borderRadius: 50, justifyContent: 'center', alignItems: 'center', ...Shadows.md },
  cameraButton: {
    position: 'absolute', bottom: 0, right: width / 2 - 50,
    backgroundColor: '#FFFFFF', width: 32, height: 32, borderRadius: 16,
    justifyContent: 'center', alignItems: 'center', ...Shadows.sm,
    transform: [{ translateX: 30 }],
  },
  formCard: {
    backgroundColor: '#FFFFFF', borderRadius: BorderRadius.lg, padding: Spacing.lg, ...Shadows.sm,
  },
  label: { ...AppTypography.labelSmall, color: AppColors.textSecondary, marginBottom: Spacing.xs },
  inputContainer: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, marginBottom: Spacing.sm },
  input: { flex: 1, ...AppTypography.body, color: AppColors.textPrimary, paddingVertical: 8 },
  divider: { height: 1, backgroundColor: AppColors.borderLight, marginVertical: Spacing.md },
});

