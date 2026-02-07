import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TextInput, 
  TouchableOpacity, 
  FlatList,
  StatusBar,
  Keyboard
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { AppColors, Spacing, BorderRadius, Shadows } from '../../../core/theme/colors';
import { AppTypography } from '../../../core/theme/typography';
import { useNavigation } from '@react-navigation/native';
import { Search, X, ArrowLeft, ArrowRight, Star } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const SearchScreen = () => {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');

  // Mock Data
  const allItems = [
    { id: '1', type: 'service', name: 'Thermage FLX', price: 45000, rating: 4.8 },
    { id: '2', type: 'service', name: 'Ultraformer III', price: 25000, rating: 4.7 },
    { id: '3', type: 'product', name: 'La Mer Cream', price: 12500, rating: 4.9 },
    { id: '4', type: 'product', name: 'SK-II Essence', price: 8800, rating: 4.8 },
    { id: '5', type: 'service', name: 'Deep Tissue Massage', price: 2500, rating: 4.6 },
  ];

  const results = query 
    ? allItems.filter(item => item.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.resultCard}
      onPress={() => {
        if (item.type === 'service') navigation.navigate('BookingTab'); // Or detail
        else navigation.navigate('ShopTab'); // Or detail
      }}
    >
      <View style={styles.resultInfo}>
        <View style={[styles.typeBadge, { 
          backgroundColor: item.type === 'service' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(236, 72, 153, 0.1)' 
        }]}>
          <Text style={[styles.typeText, { 
            color: item.type === 'service' ? '#3B82F6' : '#EC4899' 
          }]}>{item.type.toUpperCase()}</Text>
        </View>
        <Text style={styles.itemName}>{item.name}</Text>
        <Text style={styles.itemPrice}>฿{item.price.toLocaleString()}</Text>
      </View>
      <ArrowRight size={20} color={AppColors.textMuted} />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={AppColors.backgroundLight} />
      
      {/* Header & Search Bar */}
      <View style={[styles.header, { paddingTop: insets.top + Spacing.sm }]}>
        <View style={styles.searchContainer}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: Spacing.sm }}>
            <ArrowLeft size={24} color={AppColors.textPrimary} />
          </TouchableOpacity>
          
          <View style={styles.searchBar}>
            <Search size={20} color={AppColors.textMuted} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search services or products..."
              value={query}
              onChangeText={setQuery}
              autoFocus
              placeholderTextColor={AppColors.textMuted}
            />
            {query.length > 0 && (
              <TouchableOpacity onPress={() => setQuery('')}>
                <X size={18} color={AppColors.textMuted} />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {query.length === 0 ? (
          <View style={styles.recentSearches}>
            <Text style={styles.sectionTitle}>Popular Searches</Text>
            <View style={styles.tags}>
              {['Botox', 'Filler', 'Facial', 'Serum'].map((tag) => (
                <TouchableOpacity 
                  key={tag} 
                  style={styles.tag}
                  onPress={() => setQuery(tag)}
                >
                  <Search size={14} color={AppColors.textSecondary} />
                  <Text style={styles.tagText}>{tag}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ) : (
          <FlatList
            data={results}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 40 }}
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Search size={48} color={AppColors.textMuted} />
                <Text style={styles.emptyText}>No results found for "{query}"</Text>
              </View>
            }
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: AppColors.backgroundLight,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: AppColors.borderLight,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5', // Using a direct color or surfaceElevated if preferred
    paddingHorizontal: Spacing.md,
    height: 48,
    borderRadius: BorderRadius.full,
    gap: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...AppTypography.body,
    color: AppColors.textPrimary,
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
  },
  sectionTitle: {
    ...AppTypography.labelLarge,
    color: AppColors.textSecondary,
    marginBottom: Spacing.md,
  },
  recentSearches: {},
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: AppColors.borderLight,
    gap: 6,
  },
  tagText: {
    ...AppTypography.bodySmall,
    color: AppColors.textSecondary,
  },
  resultCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
    ...Shadows.sm,
  },
  resultInfo: {
    gap: 4,
  },
  typeBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
    marginBottom: 4,
  },
  typeText: {
    ...AppTypography.badge,
    fontSize: 10,
  },
  itemName: {
    ...AppTypography.bodyMedium,
    color: AppColors.textPrimary,
  },
  itemPrice: {
    ...AppTypography.bodySmall,
    color: AppColors.primary,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
    gap: Spacing.md,
  },
  emptyText: {
    ...AppTypography.body,
    color: AppColors.textMuted,
  },
});
