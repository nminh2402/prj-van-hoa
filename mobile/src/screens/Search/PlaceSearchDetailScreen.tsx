import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { AiPlaceSearchResult, HeritageSite } from '@prj-van-hoa/shared';
import { Header } from '../../components/common/Header';
import { aiApi } from '../../api/aiApi';
import { useItinerary } from '../../contexts/ItineraryContext';
import { getRegionDefaultCoordinates } from '../../utils/geoUtils';

const QUICK_ASK_PLACE = [
  'Di chuyển tới đây thế nào thuận tiện nhất?',
  'Cần lưu ý trang phục hay quy định gì không?',
  'Gợi ý góc chụp ảnh đẹp nhất ở đây?',
];

export const PlaceSearchDetailScreen = ({ route, navigation }: any) => {
  const initialQuery: string = route.params?.initialQuery || '';
  const existingSites: HeritageSite[] = route.params?.sites || [];
  const { setMapFocus } = useItinerary();

  const scrollRef = useRef<ScrollView>(null);

  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [loading, setLoading] = useState<boolean>(false);
  const [place, setPlace] = useState<AiPlaceSearchResult | null>(null);

  const [question, setQuestion] = useState<string>('');
  const [asking, setAsking] = useState<boolean>(false);
  const [qaList, setQaList] = useState<Array<{ q: string; a: string }>>([]);

  const buildMappedSite = (data: AiPlaceSearchResult): HeritageSite | null => {
    const coords =
      data.coordinates ||
      getRegionDefaultCoordinates(data.name) ||
      getRegionDefaultCoordinates(data.region) ||
      getRegionDefaultCoordinates(data.location);
    if (!coords) return null;
    return {
      id: `ai-search-${data.name}`,
      name: data.name,
      address: data.location,
      coordinates: coords,
      description: data.summary,
      coverImage: 'local:hanoi_hoankiem',
      openingHours: data.openingHours,
      ticketPrice: data.ticketPrice,
      region: data.region,
      category: data.category,
      estimatedDuration: data.estimatedDuration,
    };
  };

  const runSearch = async (targetQuery: string) => {
    const clean = targetQuery.trim();
    if (!clean) {
      Alert.alert('Chưa nhập địa danh', 'Vui lòng nhập tên địa danh bạn muốn tra cứu.');
      return;
    }

    setLoading(true);
    setQaList([]);
    setQuestion('');
    try {
      const data = await aiApi.searchPlace(clean);
      setPlace(data);
      const mapped = buildMappedSite(data);
      if (mapped) {
        setMapFocus({
          regionName: data.name,
          sites: [mapped],
          center: mapped.coordinates,
        });
      }
      setTimeout(() => {
        scrollRef.current?.scrollTo({ y: 0, animated: true });
      }, 100);
    } catch (err: any) {
      Alert.alert('Lỗi tra cứu', err?.message || 'Không thể tìm thấy thông tin lúc này.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialQuery.trim()) {
      runSearch(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  const handleOpenOnMap = () => {
    if (!place) return;
    const mappedSite = buildMappedSite(place);
    if (!mappedSite) {
      Alert.alert('Địa chỉ địa danh', `${place.name}\n📍 ${place.location}`);
      return;
    }

    setMapFocus({
      regionName: place.name,
      sites: [mappedSite],
      center: mappedSite.coordinates,
    });

    navigation.navigate('MainTabs', {
      screen: 'MapTab',
      params: {
        routeSites: [mappedSite],
        focusRegion: place.name,
        focusCenter: mappedSite.coordinates,
      },
    });
  };

  const handlePlanTripHere = () => {
    if (!place) return;
    navigation.navigate('SmartRecommend', {
      sites: existingSites,
      initialRegion: place.region || place.name,
    });
  };

  const handleAskFollowUp = async (customQ?: string) => {
    if (!place || asking) return;
    const cleanQ = (customQ ?? question).trim();
    if (!cleanQ) return;

    setAsking(true);
    setQuestion('');
    try {
      const context = `${place.location}. ${place.summary} ${place.historyAndCulture}`;
      const answer = await aiApi.askAboutPlace(cleanQ, place.name, context);
      setQaList(prev => [...prev, { q: cleanQ, a: answer }]);
      setTimeout(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
      }, 120);
    } finally {
      setAsking(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header
        title="Tra Cứu Địa Danh AI"
        subtitle="Tìm thông tin chi tiết mọi điểm đến du lịch & văn hóa"
        onBack={() => navigation.goBack()}
      />

      {/* Thanh tìm kiếm tiếp ngay trên đầu */}
      <View style={styles.searchBarWrapper}>
        <View style={styles.searchInputBox}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Nhập bất kỳ địa danh nào (VD: Vịnh Hạ Long, Sa Pa...)"
            placeholderTextColor="#9A8C82"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
            onSubmitEditing={() => runSearch(searchQuery)}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              style={styles.clearBtn}
            >
              <Text style={styles.clearBtnText}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity
          style={[styles.searchBtn, loading && styles.searchBtnDisabled]}
          disabled={loading}
          onPress={() => runSearch(searchQuery)}
        >
          <Text style={styles.searchBtnText}>Tìm AI</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {loading && (
          <View style={styles.loadingCard}>
            <ActivityIndicator size="large" color="#8B1E1E" />
            <Text style={styles.loadingTitle}>
              AI đang tra cứu thông tin "{searchQuery}"...
            </Text>
            <Text style={styles.loadingSub}>
              Đang tổng hợp lịch sử, giá vé, thời điểm đẹp và đặc sản xung quanh.
            </Text>
          </View>
        )}

        {!loading && place && (
          <View style={styles.contentWrap}>
            {/* Hero Card */}
            <View style={styles.heroCard}>
              <View style={styles.heroTopRow}>
                <View style={styles.sourceBadge}>
                  <Text style={styles.sourceBadgeText}>
                    {place.source === 'ai'
                      ? '✨ Tra cứu bởi Trợ lý AI'
                      : '🧭 Dữ liệu thông minh'}
                  </Text>
                </View>
                <Text style={styles.categoryLabel} numberOfLines={1}>
                  {place.category}
                </Text>
              </View>

              <Text style={styles.placeTitle}>{place.name}</Text>
              <Text style={styles.placeLocation}>📍 {place.location}</Text>

              {/* 3 ô thông tin nhanh */}
              <View style={styles.quickInfoGrid}>
                <View style={styles.quickInfoBox}>
                  <Text style={styles.quickInfoLabel}>GIỜ MỞ CỬA</Text>
                  <Text style={styles.quickInfoVal}>{place.openingHours}</Text>
                </View>
                <View style={styles.quickInfoBox}>
                  <Text style={styles.quickInfoLabel}>GIÁ VÉ THAM KHẢO</Text>
                  <Text style={styles.quickInfoVal}>{place.ticketPrice}</Text>
                </View>
                <View style={styles.quickInfoBox}>
                  <Text style={styles.quickInfoLabel}>THỜI LƯỢNG</Text>
                  <Text style={styles.quickInfoVal}>{place.estimatedDuration}</Text>
                </View>
              </View>

              {/* Nút hành động nhanh */}
              <View style={styles.actionRow}>
                <TouchableOpacity
                  style={styles.mapBtn}
                  activeOpacity={0.85}
                  onPress={handleOpenOnMap}
                >
                  <Text style={styles.mapBtnText}>🗺️ Xem trên bản đồ</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.planBtn}
                  activeOpacity={0.85}
                  onPress={handlePlanTripHere}
                >
                  <Text style={styles.planBtnText}>✨ Lập lịch trình tại đây</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Tổng quan */}
            <View style={styles.infoCard}>
              <Text style={styles.cardHeading}>📖 Tổng quan địa danh</Text>
              <Text style={styles.bodyText}>{place.summary}</Text>

              <View style={styles.bestTimeBox}>
                <Text style={styles.bestTimeLabel}>🌤️ Thời điểm đẹp nhất</Text>
                <Text style={styles.bestTimeText}>{place.bestTimeToVisit}</Text>
              </View>
            </View>

            {/* Lịch sử & Văn hóa */}
            <View style={styles.infoCard}>
              <Text style={styles.cardHeading}>🏛️ Lịch sử & Giá trị văn hóa</Text>
              <Text style={styles.bodyText}>{place.historyAndCulture}</Text>
            </View>

            {/* Điểm nổi bật */}
            {place.highlights.length > 0 && (
              <View style={styles.infoCard}>
                <Text style={styles.cardHeading}>⭐ Điểm nổi bật không nên bỏ lỡ</Text>
                <View style={styles.bulletList}>
                  {place.highlights.map((item, idx) => (
                    <View key={idx} style={styles.bulletRow}>
                      <View style={styles.bulletDot} />
                      <Text style={styles.bulletText}>{item}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Đặc sản & Ăn uống quanh đây */}
            {place.mustTryFoods.length > 0 && (
              <View style={styles.infoCard}>
                <Text style={styles.cardHeading}>🍜 Đặc sản & Ăn uống quanh đây</Text>
                <View style={styles.foodList}>
                  {place.mustTryFoods.map((food, idx) => (
                    <View key={idx} style={styles.foodItem}>
                      <View style={styles.foodTopRow}>
                        <Text style={styles.foodName}>{food.name}</Text>
                        <Text style={styles.foodPrice}>{food.priceRange}</Text>
                      </View>
                      <Text style={styles.foodDish}>{food.dish}</Text>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Kinh nghiệm tham quan */}
            {place.travelTips.length > 0 && (
              <View style={styles.tipsCard}>
                <Text style={styles.tipsHeading}>💡 Kinh nghiệm thực tế</Text>
                {place.travelTips.map((tip, idx) => (
                  <Text key={idx} style={styles.tipItem}>
                    • {tip}
                  </Text>
                ))}
              </View>
            )}

            {/* Hỏi thêm AI về địa danh này */}
            <View style={styles.qaCard}>
              <Text style={styles.cardHeading}>
                💬 Hỏi thêm AI về {place.name}
              </Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.quickAskRow}
              >
                {QUICK_ASK_PLACE.map((qText, i) => (
                  <TouchableOpacity
                    key={i}
                    style={styles.quickAskChip}
                    disabled={asking}
                    onPress={() => handleAskFollowUp(qText)}
                  >
                    <Text style={styles.quickAskText}>{qText}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {qaList.length > 0 && (
                <View style={styles.qaHistory}>
                  {qaList.map((item, idx) => (
                    <View key={idx} style={styles.qaPair}>
                      <View style={styles.userBubble}>
                        <Text style={styles.userBubbleText}>{item.q}</Text>
                      </View>
                      <View style={styles.aiBubble}>
                        <Text style={styles.aiBubbleText}>{item.a}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              )}

              {asking && (
                <View style={styles.askingRow}>
                  <ActivityIndicator size="small" color="#8B1E1E" />
                  <Text style={styles.askingText}>AI đang trả lời câu hỏi của bạn...</Text>
                </View>
              )}

              <View style={styles.qaInputRow}>
                <TextInput
                  style={styles.qaInput}
                  placeholder={`Hỏi bất kỳ điều gì về ${place.name}...`}
                  placeholderTextColor="#9A8C82"
                  value={question}
                  onChangeText={setQuestion}
                  editable={!asking}
                  onSubmitEditing={() => handleAskFollowUp()}
                />
                <TouchableOpacity
                  style={[
                    styles.qaSendBtn,
                    (!question.trim() || asking) && styles.qaSendDisabled,
                  ]}
                  disabled={!question.trim() || asking}
                  onPress={() => handleAskFollowUp()}
                >
                  <Text style={styles.qaSendText}>Hỏi</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7F2',
  },
  searchBarWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EFE7DA',
    gap: 8,
  },
  searchInputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAF7F2',
    borderWidth: 1,
    borderColor: '#E5DAC8',
    borderRadius: 12,
    paddingHorizontal: 10,
    height: 42,
  },
  searchIcon: {
    fontSize: 15,
    marginRight: 6,
  },
  searchInput: {
    flex: 1,
    fontSize: 13.5,
    color: '#2A1B16',
    paddingVertical: 0,
  },
  clearBtn: {
    padding: 4,
  },
  clearBtnText: {
    fontSize: 13,
    color: '#8E827A',
    fontWeight: '700',
  },
  searchBtn: {
    backgroundColor: '#8B1E1E',
    height: 42,
    paddingHorizontal: 14,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchBtnDisabled: {
    opacity: 0.6,
  },
  searchBtnText: {
    color: '#FFF8E7',
    fontWeight: '700',
    fontSize: 13,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  loadingCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFE7DA',
    marginTop: 12,
  },
  loadingTitle: {
    marginTop: 14,
    fontSize: 15,
    fontWeight: '700',
    color: '#2A1B16',
    textAlign: 'center',
  },
  loadingSub: {
    marginTop: 6,
    fontSize: 12.5,
    color: '#6E5E53',
    textAlign: 'center',
  },
  contentWrap: {
    gap: 14,
  },
  heroCard: {
    backgroundColor: '#8B1E1E',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#C8963E',
  },
  heroTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 8,
  },
  sourceBadge: {
    backgroundColor: 'rgba(255, 248, 231, 0.18)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(200, 150, 62, 0.7)',
  },
  sourceBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFE7B3',
  },
  categoryLabel: {
    flex: 1,
    textAlign: 'right',
    fontSize: 11.5,
    fontWeight: '600',
    color: '#F5E6D3',
  },
  placeTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  placeLocation: {
    fontSize: 13,
    color: '#F5E6D3',
    marginTop: 4,
  },
  quickInfoGrid: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  quickInfoBox: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    borderRadius: 10,
    padding: 9,
  },
  quickInfoLabel: {
    fontSize: 9.5,
    fontWeight: '700',
    color: '#FFE7B3',
    letterSpacing: 0.4,
  },
  quickInfoVal: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    marginTop: 3,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  mapBtn: {
    flex: 1,
    backgroundColor: 'rgba(255, 248, 231, 0.18)',
    borderWidth: 1,
    borderColor: '#E6C98F',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  mapBtnText: {
    color: '#FFF8E7',
    fontWeight: '700',
    fontSize: 12.5,
  },
  planBtn: {
    flex: 1,
    backgroundColor: '#C8963E',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  planBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12.5,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: '#EFE7DA',
  },
  cardHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2A1B16',
    marginBottom: 8,
  },
  bodyText: {
    fontSize: 13.5,
    lineHeight: 21,
    color: '#3D2E26',
  },
  bestTimeBox: {
    marginTop: 12,
    backgroundColor: '#FAF7F2',
    borderLeftWidth: 3,
    borderLeftColor: '#C8963E',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 6,
  },
  bestTimeLabel: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#A57528',
  },
  bestTimeText: {
    fontSize: 13,
    color: '#2A1B16',
    marginTop: 2,
  },
  bulletList: {
    gap: 8,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  bulletDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#8B1E1E',
    marginTop: 6,
  },
  bulletText: {
    flex: 1,
    fontSize: 13.5,
    lineHeight: 20,
    color: '#3D2E26',
  },
  foodList: {
    gap: 10,
  },
  foodItem: {
    backgroundColor: '#FAF7F2',
    borderRadius: 12,
    padding: 11,
    borderWidth: 1,
    borderColor: '#EFE7DA',
  },
  foodTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  foodName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '700',
    color: '#2A1B16',
  },
  foodPrice: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#8B1E1E',
    backgroundColor: '#FDF0EE',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  foodDish: {
    fontSize: 12.5,
    color: '#5C4B41',
    marginTop: 4,
    lineHeight: 18,
  },
  tipsCard: {
    backgroundColor: '#FFF9EC',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EAD6AC',
  },
  tipsHeading: {
    fontSize: 14,
    fontWeight: '700',
    color: '#7A4F0B',
    marginBottom: 6,
  },
  tipItem: {
    fontSize: 13,
    lineHeight: 20,
    color: '#4A3A30',
    marginBottom: 4,
  },
  qaCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E8DCC4',
  },
  quickAskRow: {
    gap: 8,
    paddingVertical: 6,
  },
  quickAskChip: {
    backgroundColor: '#FFF7E8',
    borderWidth: 1,
    borderColor: '#E6C98F',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 18,
  },
  quickAskText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7A4F0B',
  },
  qaHistory: {
    gap: 10,
    marginTop: 10,
  },
  qaPair: {
    gap: 6,
  },
  userBubble: {
    alignSelf: 'flex-end',
    maxWidth: '88%',
    backgroundColor: '#8B1E1E',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  userBubbleText: {
    fontSize: 13,
    color: '#FFFFFF',
  },
  aiBubble: {
    alignSelf: 'flex-start',
    maxWidth: '92%',
    backgroundColor: '#FAF7F2',
    borderWidth: 1,
    borderColor: '#EFE7DA',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  aiBubbleText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#2A1B16',
  },
  askingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 10,
  },
  askingText: {
    fontSize: 12.5,
    color: '#6E5E53',
  },
  qaInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  qaInput: {
    flex: 1,
    backgroundColor: '#FAF7F2',
    borderWidth: 1,
    borderColor: '#E5DAC8',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 42,
    fontSize: 13.5,
    color: '#2A1B16',
  },
  qaSendBtn: {
    backgroundColor: '#8B1E1E',
    height: 42,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qaSendDisabled: {
    opacity: 0.45,
  },
  qaSendText: {
    color: '#FFF8E7',
    fontWeight: '700',
    fontSize: 13.5,
  },
});
