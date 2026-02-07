import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  TextInput, 
  StatusBar,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../../core/store/useAuthStore';
import { Sparkles, Mail, Lock, ArrowRight, Eye, EyeOff, Loader2 } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

export const LoginScreen = () => {
  const navigation = useNavigation<any>();
  const { login, isLoading, error: authError } = useAuthStore();
  
  const [email, setEmail] = React.useState('admin@admin.com');
  const [password, setPassword] = React.useState('password');
  const [showPassword, setShowPassword] = React.useState(false);
  const [focusedInput, setFocusedInput] = React.useState<string | null>(null);
  const [localError, setLocalError] = React.useState<string | null>(null);

  const handleLogin = async () => {
    setLocalError(null);
    if (!email || !password) {
      setLocalError('Please enter both email and password');
      return;
    }

    try {
      await login(email, password);
      navigation.replace('Main');
    } catch (err: any) {
      // Error is already handled by store, but we can catch it here if needed
      console.log('Login error:', err);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      
      {/* Light Background */}
      <View style={StyleSheet.absoluteFill}>
        <Image 
          source={require('../../../assets/login_background.png')}
          style={{ width: '100%', height: '100%' }}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.8)']}
          style={StyleSheet.absoluteFill}
        />
      </View>
      
      <KeyboardAvoidingView 
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Logo Section */}
        <View style={styles.logoSection}>
          <View style={styles.logoOuter}>
            <LinearGradient
              colors={AppColors.goldGradient}
              style={styles.logoGradient}
            >
              <Sparkles size={36} color="#FFFFFF" />
            </LinearGradient>
          </View>
          <Text style={styles.brandName}>LUXE AURA</Text>
          <Text style={styles.tagline}>Premium Beauty Experience</Text>
        </View>

        {/* Form Card */}
        <View style={styles.formCard}>
          <Text style={styles.welcomeText}>Welcome Back</Text>
          <Text style={styles.subtitleText}>Sign in to continue your journey</Text>
          
          {/* Error Message */}
          {(authError || localError) && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{authError || localError}</Text>
            </View>
          )}

          {/* Email Input */}
          <View style={[
            styles.inputContainer,
            focusedInput === 'email' && styles.inputFocused
          ]}>
            <View style={styles.inputIconContainer}>
              <Mail size={20} color={focusedInput === 'email' ? AppColors.primary : AppColors.textSecondary} />
            </View>
            <TextInput
              placeholder="Email Address"
              placeholderTextColor={AppColors.textMuted}
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              onFocus={() => setFocusedInput('email')}
              onBlur={() => setFocusedInput(null)}
            />
          </View>
          
          {/* Password Input */}
          <View style={[
            styles.inputContainer,
            focusedInput === 'password' && styles.inputFocused
          ]}>
            <View style={styles.inputIconContainer}>
              <Lock size={20} color={focusedInput === 'password' ? AppColors.primary : AppColors.textSecondary} />
            </View>
            <TextInput
              placeholder="Password"
              placeholderTextColor={AppColors.textMuted}
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              onFocus={() => setFocusedInput('password')}
              onBlur={() => setFocusedInput(null)}
            />
            <TouchableOpacity 
              style={styles.eyeButton}
              onPress={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff size={20} color={AppColors.textSecondary} />
              ) : (
                <Eye size={20} color={AppColors.textSecondary} />
              )}
            </TouchableOpacity>
          </View>
          
          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotButton}>
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </TouchableOpacity>
          
          {/* Sign In Button */}
          <TouchableOpacity 
            style={[styles.signInButton, isLoading && styles.signInDisabled]}
            onPress={handleLogin}
            disabled={isLoading}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={AppColors.goldGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.signInGradient}
            >
              {isLoading ? (
                <Text style={styles.signInText}>SIGNING IN...</Text>
              ) : (
                <>
                  <Text style={styles.signInText}>SIGN IN</Text>
                  <View style={styles.arrowContainer}>
                    <ArrowRight size={20} color="#FFFFFF" />
                  </View>
                </>
              )}
            </LinearGradient>
          </TouchableOpacity>
          
          {/* Divider */}
          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>or continue with</Text>
            <View style={styles.dividerLine} />
          </View>
          
          {/* Social Buttons */}
          <View style={styles.socialRow}>
            <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
              <Text style={styles.socialIcon}>G</Text>
              <Text style={styles.socialButtonText}>Google</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.socialButton} activeOpacity={0.8}>
              <Text style={styles.socialIcon}></Text>
              <Text style={styles.socialButtonText}>Apple</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity>
            <Text style={styles.signUpText}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.backgroundLight,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  logoSection: {
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  logoOuter: {
    padding: 4,
    borderRadius: BorderRadius.xxl,
    backgroundColor: AppColors.primarySoft,
    marginBottom: Spacing.lg,
    ...Shadows.gold,
  },
  logoGradient: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  brandName: {
    ...AppTypography.displaySmall,
    color: AppColors.primary,
    letterSpacing: 6,
    marginBottom: Spacing.xs,
  },
  tagline: {
    ...AppTypography.bodySmall,
    color: AppColors.textSecondary,
    letterSpacing: 2,
  },
  formCard: {
    backgroundColor: AppColors.backgroundLight,
    borderRadius: BorderRadius.xxl,
    padding: Spacing.lg,
    ...Shadows.lg,
  },
  welcomeText: {
    ...AppTypography.h2,
    color: AppColors.textPrimary,
    marginBottom: Spacing.xs,
  },
  subtitleText: {
    ...AppTypography.body,
    color: AppColors.textSecondary,
    marginBottom: Spacing.xl,
  },
  errorContainer: {
    backgroundColor: 'rgba(205, 92, 92, 0.1)',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(205, 92, 92, 0.3)',
  },
  errorText: {
    ...AppTypography.bodySmall,
    color: AppColors.error,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: AppColors.surfaceElevated,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: AppColors.borderLight,
  },
  inputFocused: {
    borderColor: AppColors.primary,
    backgroundColor: AppColors.primarySoft,
  },
  inputIconContainer: {
    paddingLeft: Spacing.md,
    paddingRight: Spacing.sm,
  },
  input: {
    flex: 1,
    paddingVertical: Spacing.md,
    paddingRight: Spacing.md,
    ...AppTypography.body,
    color: AppColors.textPrimary,
  },
  eyeButton: {
    padding: Spacing.md,
  },
  forgotButton: {
    alignSelf: 'flex-end',
    marginBottom: Spacing.lg,
  },
  forgotText: {
    ...AppTypography.labelMedium,
    color: AppColors.primary,
  },
  signInButton: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
    ...Shadows.gold,
  },
  signInDisabled: {
    opacity: 0.6,
  },
  signInGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md + 2,
    gap: Spacing.sm,
  },
  signInText: {
    ...AppTypography.buttonMedium,
    color: '#FFFFFF',
  },
  arrowContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: AppColors.borderLight,
  },
  dividerText: {
    ...AppTypography.bodySmall,
    color: AppColors.textMuted,
    marginHorizontal: Spacing.md,
  },
  socialRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.lg,
    backgroundColor: AppColors.surfaceElevated,
    borderWidth: 1,
    borderColor: AppColors.borderLight,
    gap: Spacing.sm,
  },
  socialIcon: {
    fontSize: 18,
    fontWeight: '700',
    color: AppColors.textPrimary,
  },
  socialButtonText: {
    ...AppTypography.labelMedium,
    color: AppColors.textPrimary,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.xl,
  },
  footerText: {
    ...AppTypography.body,
    color: AppColors.textSecondary,
  },
  signUpText: {
    ...AppTypography.labelLarge,
    color: AppColors.primary,
  },
});
