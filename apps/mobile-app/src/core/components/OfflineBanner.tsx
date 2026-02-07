import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated } from 'react-native';
import { WifiOff } from 'lucide-react-native';
// Note: In a real environment, you would run: npm install @react-native-community/netinfo
// import NetInfo from '@react-native-community/netinfo';
import { AppColors } from '../theme/colors';
import { AppTypography } from '../theme/typography';
import { Spacing } from '../theme/colors';

// Mocking NetInfo for now since we can't easily install native modules in this environment without restart
// In production code, uncomment real import and remove this mock
const useNetInfo = () => {
  const [isConnected, setIsConnected] = useState(true);

  useEffect(() => {
    // Simulate connection check or listener
    return () => {};
  }, []);

  return { isConnected };
};

export const OfflineBanner = () => {
  const { isConnected } = useNetInfo();
  const [slideAnim] = useState(new Animated.Value(-50));

  useEffect(() => {
    if (!isConnected) {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: -50,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }
  }, [isConnected]);

  if (isConnected) return null;

  return (
    <Animated.View style={[styles.container, { transform: [{ translateY: slideAnim }] }]}>
      <WifiOff size={16} color="#FFFFFF" />
      <Text style={styles.text}>No Internet Connection</Text>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: AppColors.error,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
    zIndex: 9999,
  },
  text: {
    ...AppTypography.bodySmall,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
