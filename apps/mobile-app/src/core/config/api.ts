import { Platform } from 'react-native';

/**
 * API Configuration
 * 
 * In a development environment with Android Emulator, '10.0.2.2' is used 
 * to access the host machine's localhost. For iOS and Web, 'localhost' is used.
 * Since we added Nginx Gateway, we point to the root /api path.
 */

const getBaseUrl = () => {
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2/api';
  }
  return 'http://localhost/api';
};

export const API_CONFIG = {
  BASE_URL: getBaseUrl(),
  TIMEOUT: 10000,
  ENDPOINTS: {
    LOGIN: '/login',
    BOOKING: '/booking',
    SHOP: '/shop',
    PROFILE: '/profile',
    AI_CHAT: '/ai-chat',
  }
};
