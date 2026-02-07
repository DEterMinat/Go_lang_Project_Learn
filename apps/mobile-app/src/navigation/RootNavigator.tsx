import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View, StyleSheet, Dimensions, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Home, Calendar, ShoppingBag, User } from 'lucide-react-native';
import { HomeScreen } from '../features/home/screens/HomeScreen';
import { LoginScreen } from '../features/auth/screens/LoginScreen';
import { BookingScreen } from '../features/booking/screens/BookingScreen';
import { ShopScreen } from '../features/shop/screens/ShopScreen';
import { ProfileScreen } from '../features/profile/screens/ProfileScreen';
import { AiChatScreen } from '../features/ai_chat/screens/AiChatScreen';
import { AppColors, BorderRadius, Spacing } from '../core/theme/colors';
import { useAuthStore } from '../core/store/useAuthStore';
import { CartScreen } from '../features/shop/screens/CartScreen';
import { CheckoutScreen } from '../features/shop/screens/CheckoutScreen';
import { PaymentScreen } from '../features/shop/screens/PaymentScreen';
import { OrderSuccessScreen } from '../features/checkout/screens/OrderSuccessScreen';
import { MyAppointmentsScreen } from '../features/profile/screens/MyAppointmentsScreen';
import { OrderHistoryScreen } from '../features/profile/screens/OrderHistoryScreen';
import { EditProfileScreen } from '../features/profile/screens/EditProfileScreen';
import { SearchScreen } from '../features/search/screens/SearchScreen';
import { WishlistScreen } from '../features/shop/screens/WishlistScreen';
import { NotificationsScreen } from '../features/notifications/screens/NotificationsScreen';
import { RewardScreen } from '../features/rewards/screens/RewardScreen';
import { ProductDetailScreen } from '../features/shop/screens/ProductDetailScreen';
import { PrivacySecurityScreen } from '../features/profile/screens/PrivacySecurityScreen';

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  activeTabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inactiveTabIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIndicator: {
    position: 'absolute',
    top: -10,
    width: 20,
    height: 3,
    borderRadius: 1.5,
  },
});



const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

interface TabIconProps {
  focused: boolean;
  children: React.ReactNode;
}

const TabIcon: React.FC<TabIconProps> = ({ focused, children }) => {
  if (focused) {
    return (
      <View style={styles.activeTabIcon}>
        <LinearGradient
          colors={AppColors.goldGradient}
          style={styles.activeIndicator}
        />
        {children}
      </View>
    );
  }
  return <View style={styles.inactiveTabIcon}>{children}</View>;
};

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: AppColors.primary,
        tabBarInactiveTintColor: AppColors.textMuted,
        tabBarStyle: {
          position: 'absolute',
          bottom: Platform.OS === 'ios' ? 20 : 12,
          left: 16,
          right: 16,
          borderRadius: BorderRadius.xl,
          height: 60,
          paddingBottom: 0,
          paddingTop: 0,
          backgroundColor: AppColors.backgroundLight,
          borderTopWidth: 0,
          elevation: 8,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.08,
          shadowRadius: 12,
          borderWidth: 1,
          borderColor: AppColors.borderLight,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '500',
          marginTop: 2,
          marginBottom: Platform.OS === 'ios' ? 0 : 6,
        },
        tabBarItemStyle: {
          paddingVertical: 6,
        },
        tabBarIconStyle: {
          marginTop: 4,
        },
      }}
    >
      <Tab.Screen 
        name="HomeTab" 
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused}>
              <Home color={color} size={22} />
            </TabIcon>
          ),
        }}
      />
      <Tab.Screen 
        name="BookingTab" 
        component={BookingScreen}
        options={{
          tabBarLabel: 'Booking',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused}>
              <Calendar color={color} size={22} />
            </TabIcon>
          ),
        }}
      />
      <Tab.Screen 
        name="ShopTab" 
        component={ShopScreen}
        options={{
          tabBarLabel: 'Shop',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused}>
              <ShoppingBag color={color} size={22} />
            </TabIcon>
          ),
        }}
      />
      <Tab.Screen 
        name="ProfileTab" 
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused}>
              <User color={color} size={22} />
            </TabIcon>
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export const RootNavigator = () => {
  const { isLoggedIn } = useAuthStore();

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        animationDuration: 400,
        gestureEnabled: true,
        gestureDirection: 'horizontal',
        fullScreenGestureEnabled: true,
      }}
      initialRouteName="Login"
    >
      {!isLoggedIn ? (
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ animation: 'fade' }}
        />
      ) : (
        <>
          <Stack.Screen 
            name="Main" 
            component={MainTabs} 
            options={{ animation: 'fade' }} 
          />
          <Stack.Screen 
            name="Cart" 
            component={CartScreen} 
            options={{ 
              animation: 'slide_from_bottom',
              presentation: 'modal',
              gestureDirection: 'vertical',
            }}
          />
          <Stack.Screen 
            name="AiChat" 
            component={AiChatScreen}
            options={{ 
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen 
            name="Checkout" 
            component={CheckoutScreen}
            options={{ animation: 'slide_from_right' }}
          />
          <Stack.Screen 
            name="Payment" 
            component={PaymentScreen}
            options={{ animation: 'slide_from_right' }}
          />
          <Stack.Screen 
            name="OrderSuccess" 
            component={OrderSuccessScreen}
            options={{ 
              animation: 'fade',
              gestureEnabled: false
            }}
          />
          <Stack.Screen 
            name="MyAppointments" 
            component={MyAppointmentsScreen}
            options={{ animation: 'slide_from_right' }}
          />
          <Stack.Screen 
            name="OrderHistory" 
            component={OrderHistoryScreen}
            options={{ animation: 'slide_from_right' }}
          />
          <Stack.Screen 
            name="EditProfile" 
            component={EditProfileScreen}
            options={{ animation: 'slide_from_right' }}
          />
          <Stack.Screen 
            name="Search" 
            component={SearchScreen}
            options={{ 
              animation: 'fade_from_bottom',
              presentation: 'transparentModal', // Or contained modal
            }}
          />
          <Stack.Screen 
            name="Wishlist" 
            component={WishlistScreen}
            options={{ animation: 'slide_from_right' }}
          />
          <Stack.Screen 
            name="Notifications" 
            component={NotificationsScreen}
            options={{ animation: 'slide_from_right' }}
          />
          <Stack.Screen 
            name="Rewards" 
            component={RewardScreen}
            options={{ animation: 'slide_from_right' }}
          />
          <Stack.Screen 
            name="ProductDetail" 
            component={ProductDetailScreen}
            options={{ 
              animation: 'slide_from_right',
              gestureEnabled: true 
            }}
          />
          <Stack.Screen 
            name="PrivacySecurity" 
            component={PrivacySecurityScreen}
            options={{ animation: 'slide_from_right' }}
          />
        </>
      )}
    </Stack.Navigator>
  );
};


