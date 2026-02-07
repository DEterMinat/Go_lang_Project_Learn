import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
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
import { Sparkles, Send, ArrowLeft, Mic, MoreVertical } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import apiClient from '../../../core/services/apiClient';
import { API_CONFIG } from '../../../core/config/api';

const { width } = Dimensions.get('window');

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    text: "Hello! ✨ I'm Aura, your personal beauty advisor. How can I help you today?",
    isUser: false,
    timestamp: new Date(),
  },
];

const QUICK_SUGGESTIONS = [
  'Recommend skincare',
  'Book appointment',
  'Check rewards',
  'Treatment info',
];

export const AiChatScreen = () => {
  const navigation = useNavigation();
  const scrollViewRef = useRef<ScrollView>(null);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      // Real API Call
      const response = await apiClient.post(API_CONFIG.ENDPOINTS.AI_CHAT, { message: inputText });
      const aiText = response.data.message;
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiText,
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('AI Chat Error:', error);
      
      // Fallback to mock if API fails (optional, good for demo) or show error
      // For now, let's show an error message to be realistic about "Real Integration"
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm having trouble connecting to the server. Please check your internet connection and try again. 😓",
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const mockAiResponse = (query: string): Promise<string> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const responses = [
          "Based on your skin type, I'd recommend our Vitamin C Serum for brightening. It's one of our bestsellers! ✨",
          "For anti-aging concerns, Thermage FLX is our most popular treatment. Would you like me to check availability? 💫",
          "Great choice! Our Gold Collagen Mask treatment is perfect for special occasions. It uses 24K gold particles for that luxurious glow. 👑",
          "I'd suggest starting with a consultation. Our experts can create a personalized treatment plan just for you. 💎",
        ];
        resolve(responses[Math.floor(Math.random() * responses.length)]);
      }, 1500);
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      
      {/* Light Background */}
      <LinearGradient
        colors={AppColors.heroGradient}
        style={StyleSheet.absoluteFill}
      />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.goBack()}
          activeOpacity={0.8}
        >
          <ArrowLeft size={22} color={AppColors.textPrimary} />
        </TouchableOpacity>
        
        <View style={styles.headerInfo}>
          <View style={styles.avatarContainer}>
            <Image
              source={require('../../../assets/ai_avatar.png')}
              style={styles.avatar}
              resizeMode="cover"
            />
            <View style={styles.onlineIndicator} />
          </View>
          <View style={styles.headerText}>
            <Text style={styles.headerTitle}>Aura AI</Text>
            <Text style={styles.headerSubtitle}>
              {isTyping ? 'Typing...' : 'Always here to help ✨'}
            </Text>
          </View>
        </View>
        
        <TouchableOpacity style={styles.moreButton} activeOpacity={0.8}>
          <MoreVertical size={22} color={AppColors.textPrimary} />
        </TouchableOpacity>
      </View>

      {/* Messages */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
        onContentSizeChange={() => scrollViewRef.current?.scrollToEnd()}
        showsVerticalScrollIndicator={false}
      >
        {/* Date Indicator */}
        <View style={styles.dateIndicator}>
          <Text style={styles.dateText}>Today</Text>
        </View>
        
        {messages.map((message) => (
          <View
            key={message.id}
            style={[
              styles.messageRow,
              message.isUser && styles.messageRowUser,
            ]}
          >
            {!message.isUser && (
              <LinearGradient
                colors={AppColors.goldGradient}
                style={styles.messageAvatar}
              >
                <Sparkles size={12} color="#FFFFFF" />
              </LinearGradient>
            )}
            <View
              style={[
                styles.messageBubble,
                message.isUser ? styles.userBubble : styles.aiBubble,
              ]}
            >
              {message.isUser ? (
                <LinearGradient
                  colors={AppColors.goldGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.userBubbleGradient}
                >
                  <Text style={styles.userText}>{message.text}</Text>
                </LinearGradient>
              ) : (
                <Text style={styles.aiText}>{message.text}</Text>
              )}
            </View>
          </View>
        ))}
        
        {/* Typing Indicator */}
        {isTyping && (
          <View style={styles.messageRow}>
            <LinearGradient
              colors={AppColors.goldGradient}
              style={styles.messageAvatar}
            >
              <Sparkles size={12} color="#FFFFFF" />
            </LinearGradient>
            <View style={[styles.messageBubble, styles.aiBubble]}>
              <View style={styles.typingIndicator}>
                <View style={[styles.typingDot, styles.typingDot1]} />
                <View style={[styles.typingDot, styles.typingDot2]} />
                <View style={[styles.typingDot, styles.typingDot3]} />
              </View>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Quick Suggestions */}
      {messages.length < 3 && (
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.suggestionsContainer}
        >
          {QUICK_SUGGESTIONS.map((suggestion, index) => (
            <TouchableOpacity 
              key={index}
              style={styles.suggestionChip}
              onPress={() => {
                setInputText(suggestion);
              }}
              activeOpacity={0.8}
            >
              <Text style={styles.suggestionText}>{suggestion}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* Input Area */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={100}
      >
        <View style={styles.inputContainer}>
          <TouchableOpacity style={styles.micButton} activeOpacity={0.8}>
            <Mic size={20} color={AppColors.textSecondary} />
          </TouchableOpacity>
          
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="Ask me anything..."
              placeholderTextColor={AppColors.textMuted}
              value={inputText}
              onChangeText={setInputText}
              onSubmitEditing={sendMessage}
              multiline
              maxLength={500}
            />
          </View>
          
          <TouchableOpacity 
            style={styles.sendButton}
            onPress={sendMessage}
            disabled={!inputText.trim()}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={inputText.trim() ? AppColors.goldGradient : ['#E0E0E0', '#D0D0D0']}
              style={styles.sendButtonGradient}
            >
              <Send size={20} color={inputText.trim() ? '#FFFFFF' : '#999'} />
            </LinearGradient>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xxl + 10,
    paddingBottom: Spacing.md,
    backgroundColor: AppColors.backgroundLight,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.borderLight,
    ...Shadows.sm,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    backgroundColor: AppColors.surfaceElevated,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: Spacing.md,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: Spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  onlineIndicator: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: AppColors.success,
    borderWidth: 2,
    borderColor: AppColors.backgroundLight,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    ...AppTypography.labelLarge,
    color: AppColors.textPrimary,
  },
  headerSubtitle: {
    ...AppTypography.bodySmall,
    color: AppColors.textSecondary,
    marginTop: 2,
  },
  moreButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  dateIndicator: {
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  dateText: {
    ...AppTypography.bodySmall,
    color: AppColors.textMuted,
    backgroundColor: AppColors.surfaceElevated,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
    alignItems: 'flex-end',
  },
  messageRowUser: {
    justifyContent: 'flex-end',
  },
  messageAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  messageBubble: {
    maxWidth: '75%',
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
  },
  userBubble: {
    borderBottomRightRadius: 6,
    ...Shadows.gold,
  },
  userBubbleGradient: {
    padding: Spacing.md,
  },
  aiBubble: {
    backgroundColor: AppColors.backgroundLight,
    borderBottomLeftRadius: 6,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: AppColors.borderLight,
    ...Shadows.sm,
  },
  userText: {
    ...AppTypography.body,
    color: '#FFFFFF',
  },
  aiText: {
    ...AppTypography.body,
    color: AppColors.textPrimary,
    lineHeight: 22,
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: AppColors.primary,
  },
  typingDot1: {
    opacity: 0.4,
  },
  typingDot2: {
    opacity: 0.6,
  },
  typingDot3: {
    opacity: 0.8,
  },
  suggestionsContainer: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    gap: Spacing.sm,
  },
  suggestionChip: {
    marginRight: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: AppColors.borderGold,
    borderRadius: BorderRadius.full,
    backgroundColor: AppColors.primarySoft,
  },
  suggestionText: {
    ...AppTypography.labelMedium,
    color: AppColors.primary,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    paddingBottom: Spacing.lg,
    backgroundColor: AppColors.backgroundLight,
    borderTopWidth: 1,
    borderTopColor: AppColors.borderLight,
  },
  micButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.lg,
    backgroundColor: AppColors.surfaceElevated,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: AppColors.surfaceElevated,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: AppColors.borderLight,
    marginRight: Spacing.sm,
    maxHeight: 120,
  },
  input: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    ...AppTypography.body,
    color: AppColors.textPrimary,
    maxHeight: 100,
  },
  sendButton: {
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    ...Shadows.gold,
  },
  sendButtonGradient: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
