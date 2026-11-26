import React, { useRef, useState } from 'react';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SearchIcon } from '../../components/common/PlaceSearchButton';
import type { RootStackParamList } from '../../navigation/types';
import { findTravelPlaces, travelCategories, travelDestinations } from './travelPlaces';
import type { TravelCategory, TravelPlace } from './travelPlaces';

const covers: Record<string, ImageSourcePropType> = {
  hanoi: require('../../assets/travel/hanoi.jpg'),
  hue: require('../../assets/travel/hue.jpg'),
  hoian: require('../../assets/travel/hoian.jpg'),
};

const [featuredDestination] = travelDestinations;
const featuredPlace = { name: featuredDestination.name, destination: featuredDestination };

const DestinationCard = ({ place, onPress }: { place: TravelPlace; onPress?: () => void }) => {
  const { destination, recommendation, name } = place;
  const cardStyle = [styles.destinationCard, { backgroundColor: destination.color }];
  const content = (
    <>
      <Image source={covers[destination.id]} style={styles.coverImage} resizeMode="cover" />
      <View style={styles.coverOverlay} />
      <View style={styles.coverContent}>
        <Text style={styles.coverLabel}>{onPress ? 'Điểm đến nổi bật' : recommendation ? destination.name : 'Điểm đến'}</Text>
        <Text accessibilityRole="header" style={styles.coverTitle}>{name}</Text>
        <Text style={styles.coverDescription}>{recommendation?.description ?? destination.description}</Text>
        {onPress && <Text style={styles.coverAction}>Xem gợi ý</Text>}
      </View>
    </>
  );

  return onPress ? (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Xem gợi ý du lịch ở ${name}`}
      onPress={onPress}
      style={({ pressed }) => [cardStyle, pressed && styles.coverPressed]}
    >
      {content}
    </Pressable>
  ) : (
    <View style={cardStyle}>{content}</View>
  );
};

const FilterChip = ({ label, selected, onPress }: { label: string; selected?: boolean; onPress: () => void }) => (
  <Pressable
    accessibilityRole="button"
    accessibilityState={selected === undefined ? undefined : { selected }}
    onPress={onPress}
    style={({ pressed }) => [styles.chip, pressed && styles.chipPressed, selected && styles.chipSelected]}
  >
    <Text style={[styles.chipLabel, selected && styles.chipLabelSelected]}>{label}</Text>
  </Pressable>
);

export const TravelSearchScreen = ({ navigation }: NativeStackScreenProps<RootStackParamList, 'TravelSearch'>) => {
  const [query, setQuery] = useState('');
  const [chosenPlace, setChosenPlace] = useState<TravelPlace>();
  const [category, setCategory] = useState<TravelCategory | null>(null);
  const input = useRef<TextInput>(null);
  const { exactMatch, matches } = findTravelPlaces(query);
  const place = chosenPlace ?? exactMatch;
  const hasQuery = query.trim().length > 0;

  const changeQuery = (value: string) => {
    setQuery(value);
    setChosenPlace(undefined);
    setCategory(null);
  };

  const selectPlace = (value: TravelPlace) => {
    setQuery(value.name);
    setChosenPlace(value);
    setCategory(null);
    Keyboard.dismiss();
  };

  const recommendations = place?.destination.recommendations.filter(item => item !== place.recommendation) ?? [];
  const categories = (Object.keys(travelCategories) as TravelCategory[]).filter(key =>
    recommendations.some(item => item.category === key),
  );
  const visibleRecommendations = category ? recommendations.filter(item => item.category === category) : recommendations;

  const destinationChips = (
    <View style={styles.chips}>
      {travelDestinations.map(destination => (
        <FilterChip
          key={destination.id}
          label={destination.name}
          onPress={() => selectPlace({ name: destination.name, destination })}
        />
      ))}
    </View>
  );

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top', 'left', 'right']} style={styles.headerBackground}>
        <View style={styles.header}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Quay lại"
            onPress={navigation.goBack}
            style={({ pressed }) => [styles.backButton, pressed && styles.backPressed]}
          >
            <View style={styles.backChevron} />
          </Pressable>
          <Text accessibilityRole="header" style={styles.headerTitle}>Khám phá du lịch</Text>
        </View>
      </SafeAreaView>

      <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.screen}>
        <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
          >
            <Text accessibilityRole="header" style={styles.title}>Bạn muốn đi đâu?</Text>
            <Text style={styles.subtitle}>Tìm điểm tham quan, món ngon và trải nghiệm.</Text>
            <View style={styles.searchField}>
              <SearchIcon />
              <TextInput
                ref={input}
                accessibilityLabel="Tìm địa điểm du lịch"
                placeholder="Nhập tên thành phố hoặc địa điểm"
                placeholderTextColor="#73645A"
                style={styles.input}
                value={query}
                onChangeText={changeQuery}
                onSubmitEditing={() => {
                  const result = place ?? matches[0];
                  if (result) selectPlace(result);
                }}
                returnKeyType="search"
                autoCorrect={false}
              />
              {query.length > 0 && (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Xóa nội dung tìm kiếm"
                  onPress={() => {
                    changeQuery('');
                    input.current?.focus();
                  }}
                  style={styles.clearButton}
                >
                  <Text style={styles.clearIcon}>×</Text>
                </Pressable>
              )}
            </View>

            {place ? (
              <View style={styles.section}>
                <DestinationCard place={place} />
                <View style={styles.sectionHeading}>
                  <Text accessibilityRole="header" style={styles.sectionTitle}>Gợi ý ở {place.destination.name}</Text>
                  <Text style={styles.sampleLabel}>Dữ liệu mẫu</Text>
                </View>
                <View style={styles.chips}>
                  <FilterChip label="Tất cả" selected={category === null} onPress={() => setCategory(null)} />
                  {categories.map(key => (
                    <FilterChip
                      key={key}
                      label={travelCategories[key].label}
                      selected={category === key}
                      onPress={() => setCategory(key)}
                    />
                  ))}
                </View>
                <View style={styles.results}>
                  {visibleRecommendations.map(item => {
                    const info = travelCategories[item.category];
                    return (
                      <View key={item.name} style={styles.resultCard}>
                        <View style={[styles.iconTile, { backgroundColor: info.backgroundColor }]}>
                          <Text importantForAccessibility="no" accessibilityElementsHidden style={styles.resultIcon}>{info.icon}</Text>
                        </View>
                        <View style={styles.resultCopy}>
                          <Text style={styles.resultCategory}>{info.label}</Text>
                          <Text style={styles.resultTitle}>{item.name}</Text>
                          <Text style={styles.resultDescription}>{item.description}</Text>
                        </View>
                      </View>
                    );
                  })}
                </View>
              </View>
            ) : hasQuery ? (
              <View style={styles.section}>
                {matches.length > 0 ? (
                  <>
                    <Text accessibilityRole="header" style={styles.sectionTitle}>Địa điểm phù hợp</Text>
                    <View style={styles.results}>
                      {matches.map(match => (
                        <Pressable
                          key={`${match.destination.id}:${match.name}`}
                          accessibilityRole="button"
                          onPress={() => selectPlace(match)}
                          style={({ pressed }) => [styles.match, pressed && styles.chipPressed]}
                        >
                          <Text style={styles.resultTitle}>{match.name}</Text>
                          {match.recommendation && <Text style={styles.resultDescription}>{match.destination.name}</Text>}
                        </Pressable>
                      ))}
                    </View>
                  </>
                ) : (
                  <View style={styles.emptyCard}>
                    <Text accessibilityRole="header" style={styles.sectionTitle}>Chưa có gợi ý cho địa điểm này</Text>
                    <Text style={styles.resultDescription}>Thử một địa điểm có trong dữ liệu mẫu.</Text>
                    {destinationChips}
                  </View>
                )}
              </View>
            ) : (
              <View style={styles.section}>
                <Text accessibilityRole="header" style={styles.sectionTitle}>Tìm nhanh</Text>
                {destinationChips}
                <View style={styles.featured}>
                  <DestinationCard place={featuredPlace} onPress={() => selectPlace(featuredPlace)} />
                </View>
              </View>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const serif = Platform.select({ android: 'serif', ios: 'Georgia' });

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FAF7F2' },
  headerBackground: { backgroundColor: '#8B1E1E' },
  header: { minHeight: 58, paddingHorizontal: 16, flexDirection: 'row', alignItems: 'center', gap: 12 },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#A13936',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backPressed: { backgroundColor: '#B34D45' },
  backChevron: {
    width: 10,
    height: 10,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#FFF8E7',
    transform: [{ rotate: '45deg' }],
  },
  headerTitle: { color: '#FFF8E7', fontSize: 17, fontWeight: '700', flexShrink: 1 },
  content: { width: '100%', maxWidth: 560, alignSelf: 'center', padding: 18, paddingBottom: 28 },
  title: { color: '#33261D', fontFamily: serif, fontSize: 34, fontWeight: '700' },
  subtitle: { color: '#65554B', fontSize: 15, lineHeight: 22, marginTop: 4 },
  searchField: {
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 16,
    paddingLeft: 14,
    paddingRight: 6,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DDCCB4',
    backgroundColor: '#FFFFFF',
  },
  input: { flex: 1, minHeight: 52, color: '#33261D', fontSize: 16, paddingVertical: 10, paddingHorizontal: 0 },
  clearButton: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  clearIcon: { fontSize: 25, color: '#65554B', lineHeight: 28 },
  section: { marginTop: 22, gap: 10 },
  sectionHeading: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 6, marginTop: 10 },
  sectionTitle: { color: '#33261D', fontSize: 19, fontWeight: '700', flexShrink: 1 },
  sampleLabel: { color: '#73645A', fontSize: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    minHeight: 44,
    paddingVertical: 8,
    paddingHorizontal: 11,
    justifyContent: 'center',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#E6D9C6',
    backgroundColor: '#FFFFFF',
  },
  chipPressed: { backgroundColor: '#F4EDE3' },
  chipSelected: { backgroundColor: '#8B1E1E', borderColor: '#8B1E1E' },
  chipLabel: { fontSize: 14, fontWeight: '600', color: '#594236' },
  chipLabelSelected: { color: '#FFFFFF' },
  featured: { marginTop: 6 },
  destinationCard: { minHeight: 174, justifyContent: 'flex-end', overflow: 'hidden', borderRadius: 18 },
  coverImage: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  coverOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(19, 14, 11, 0.57)' },
  coverContent: { padding: 18, gap: 4 },
  coverLabel: { color: '#FFE1A8', fontSize: 13, fontWeight: '700' },
  coverTitle: { color: '#FFFFFF', fontFamily: serif, fontWeight: '700', fontSize: 34 },
  coverDescription: { color: '#FFF7E8', fontSize: 15, lineHeight: 21, maxWidth: 360 },
  coverAction: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', marginTop: 7, textDecorationLine: 'underline' },
  coverPressed: { opacity: 0.86 },
  results: { gap: 8 },
  resultCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EDE1D2',
    backgroundColor: '#FFFFFF',
    padding: 12,
  },
  iconTile: { width: 44, height: 44, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  resultIcon: { fontSize: 21 },
  resultCopy: { flex: 1, gap: 3 },
  resultCategory: { color: '#8B1E1E', fontSize: 12, fontWeight: '700' },
  resultTitle: { color: '#33261D', fontSize: 16, fontWeight: '700' },
  resultDescription: { color: '#65554B', fontSize: 14, lineHeight: 20 },
  match: { minHeight: 52, padding: 12, gap: 3, borderRadius: 12, backgroundColor: '#FFFFFF', borderColor: '#EDE1D2', borderWidth: 1 },
  emptyCard: { gap: 8, padding: 16, borderRadius: 14, backgroundColor: '#F3EBDF' },
});
