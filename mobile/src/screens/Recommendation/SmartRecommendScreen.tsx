import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  BudgetLevel,
  CompanionType,
  HeritageSite,
  RecommendationChatMessage,
  RecommendedFoodPlace,
  RecommendedTravelPlace,
  TravelRecommendationRequest,
  TravelRecommendationResponse,
  TripDurationType,
} from '@prj-van-hoa/shared';
import { Header } from '../../components/common/Header';
import { aiApi } from '../../api/aiApi';
import { useItinerary } from '../../contexts/ItineraryContext';
import { getRegionDefaultCoordinates } from '../../utils/geoUtils';

const REGIONS = [
  'Hà Nội',
  'Ninh Bình',
  'Huế',
  'Hội An',
  'Đà Nẵng',
  'TP.HCM',
  'Đà Lạt',
  'Tất cả',
];

const INTEREST_OPTIONS = [
  'Văn hóa - Lịch sử',
  'Chụp ảnh check-in',
  'Thiên nhiên thư giãn',
  'Khám phá phố cổ',
  'Trải nghiệm bản địa',
  'Gia đình có trẻ nhỏ',
];

const FOOD_OPTIONS = [
  'Đặc sản địa phương',
  'Ẩm thực đường phố',
  'Nhà hàng truyền thống',
  'Cà phê không gian cổ',
  'Đồ chay thanh đạm',
];

const BUDGET_OPTIONS: BudgetLevel[] = ['Tiết kiệm', 'Trung bình', 'Thoải mái'];
const COMPANION_OPTIONS: CompanionType[] = [
  'Đi một mình',
  'Cặp đôi',
  'Nhóm bạn',
  'Gia đình',
];
const DURATION_OPTIONS: TripDurationType[] = ['Nửa ngày', '1 ngày', '2 ngày 1 đêm'];

interface QuickPreset {
  id: string;
  label: string;
  payload: TravelRecommendationRequest;
}

const QUICK_PRESETS: QuickPreset[] = [
  {
    id: 'preset-hn',
    label: 'Hà Nội phố cổ & cà phê trứng',
    payload: {
      region: 'Hà Nội',
      interests: ['Văn hóa - Lịch sử', 'Khám phá phố cổ'],
      foodPreferences: ['Đặc sản địa phương', 'Cà phê không gian cổ'],
      budget: 'Trung bình',
      companion: 'Nhóm bạn',
      duration: '1 ngày',
      note: 'Muốn đi bộ quanh Hồ Gươm, ăn bún chả và uống cà phê trứng',
    },
  },
  {
    id: 'preset-hue',
    label: 'Huế mộng mơ & đặc sản cố đô',
    payload: {
      region: 'Huế',
      interests: ['Văn hóa - Lịch sử', 'Chụp ảnh check-in'],
      foodPreferences: ['Đặc sản địa phương', 'Cà phê không gian cổ'],
      budget: 'Tiết kiệm',
      companion: 'Cặp đôi',
      duration: '1 ngày',
      note: 'Thích chụp ảnh cổ kính, ăn bún bò Huế và uống cà phê muối',
    },
  },
  {
    id: 'preset-ha',
    label: 'Hội An đèn lồng cho gia đình',
    payload: {
      region: 'Hội An',
      interests: ['Khám phá phố cổ', 'Trải nghiệm bản địa', 'Gia đình có trẻ nhỏ'],
      foodPreferences: ['Đặc sản địa phương', 'Nhà hàng truyền thống'],
      budget: 'Trung bình',
      companion: 'Gia đình',
      duration: '1 ngày',
      note: 'Lịch trình nhẹ nhàng cho cả nhà, có ăn cơm gà và dạo phố đèn lồng',
    },
  },
  {
    id: 'preset-nb',
    label: 'Ninh Bình thiên nhiên & dê núi',
    payload: {
      region: 'Ninh Bình',
      interests: ['Thiên nhiên thư giãn', 'Chụp ảnh check-in'],
      foodPreferences: ['Đặc sản địa phương', 'Nhà hàng truyền thống'],
      budget: 'Trung bình',
      companion: 'Nhóm bạn',
      duration: '1 ngày',
      note: 'Đi thuyền Tràng An, ngắm cảnh và thưởng thức thịt dê cơm cháy',
    },
  },
];

type ResultTab = 'travel' | 'food' | 'timeline';

const QUICK_FOLLOWUP_SUGGESTIONS = [
  'Đổi bữa trưa sang đồ chay',
  'Thêm 1 quán cà phê view đẹp',
  'Bớt 1 điểm cho đỡ mệt',
  'Giảm chi phí tiết kiệm hơn',
  'Đi muộn hơn 1 tiếng',
  'Lịch trình này đi bộ có mệt không?',
];

function getDefaultCoverByRegion(region: string): string {
  const lower = region.toLowerCase();
  if (lower.includes('ninh bình')) return 'local:trang_an';
  if (lower.includes('huế')) return 'local:dai_noi_hue';
  if (lower.includes('hội an')) return 'local:hoi_an';
  return 'local:hanoi_hoankiem';
}

export const SmartRecommendScreen = ({ route, navigation }: any) => {
  const existingSites: HeritageSite[] = route.params?.sites || [];
  const { setMapFocus, savedRecommendation, saveRecommendation } = useItinerary();
  const initialRegion: string =
    route.params?.initialRegion || savedRecommendation?.lastRequest?.region || 'Hà Nội';

  const scrollRef = useRef<ScrollView>(null);

  const restored = savedRecommendation;
  const [region, setRegion] = useState<string>(
    restored?.lastRequest?.region || initialRegion || 'Hà Nội'
  );
  const regionOptions = REGIONS.includes(region)
    ? REGIONS
    : [region, ...REGIONS];
  const [interests, setInterests] = useState<string[]>(
    restored?.lastRequest?.interests || [
      'Văn hóa - Lịch sử',
      'Khám phá phố cổ',
    ]
  );
  const [foodPreferences, setFoodPreferences] = useState<string[]>(
    restored?.lastRequest?.foodPreferences || ['Đặc sản địa phương']
  );
  const [budget, setBudget] = useState<BudgetLevel>(
    restored?.lastRequest?.budget || 'Trung bình'
  );
  const [companion, setCompanion] = useState<CompanionType>(
    restored?.lastRequest?.companion || 'Nhóm bạn'
  );
  const [duration, setDuration] = useState<TripDurationType>(
    restored?.lastRequest?.duration || '1 ngày'
  );
  const [note, setNote] = useState<string>(restored?.lastRequest?.note || '');

  const [loading, setLoading] = useState<boolean>(false);
  const [formExpanded, setFormExpanded] = useState<boolean>(!restored?.result);
  const [activeTab, setActiveTab] = useState<ResultTab>(
    restored?.activeTab || 'travel'
  );
  const [result, setResult] = useState<TravelRecommendationResponse | null>(
    restored?.result || null
  );

  const [lastRequest, setLastRequest] = useState<TravelRecommendationRequest | null>(
    restored?.lastRequest || null
  );
  const [planHistory, setPlanHistory] = useState<TravelRecommendationResponse[]>(
    restored?.planHistory || []
  );
  const [chatMessages, setChatMessages] = useState<RecommendationChatMessage[]>(
    restored?.chatMessages || []
  );
  const [followUpInput, setFollowUpInput] = useState<string>('');
  const [refining, setRefining] = useState<boolean>(false);
  const chatSectionYRef = useRef<number>(0);

  useEffect(() => {
    if (result && lastRequest) {
      saveRecommendation({
        result,
        lastRequest,
        chatMessages,
        planHistory,
        activeTab,
        existingSites: existingSites.length
          ? existingSites
          : restored?.existingSites || [],
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, lastRequest, chatMessages, planHistory, activeTab]);

  const toggleMultiItem = (
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) => {
    if (list.includes(value)) {
      setter(list.filter(item => item !== value));
    } else {
      setter([...list, value]);
    }
  };

  const runRecommend = async (payload: TravelRecommendationRequest) => {
    setLoading(true);
    try {
      const data = await aiApi.getRecommendations(payload);
      setLastRequest(payload);
      setResult(data);
      syncMapWithRecommendation(data, payload.region);
      setPlanHistory([]);
      setChatMessages([
        {
          id: `welcome-${Date.now()}`,
          role: 'assistant',
          content:
            'Mình đã chuẩn bị xong gợi ý du lịch, quán ăn và lịch trình phía trên. Bạn có muốn hỏi thêm thông tin hoặc yêu cầu mình chỉnh sửa (đổi quán, thêm cà phê, bớt điểm, đổi giờ...) không?',
        },
      ]);
      setFollowUpInput('');
      setActiveTab('travel');
      setFormExpanded(false);
      setTimeout(() => {
        scrollRef.current?.scrollTo({ y: 0, animated: true });
      }, 120);
    } catch (error: any) {
      Alert.alert(
        'Không thể tạo gợi ý',
        error?.message || 'Vui lòng thử lại sau ít phút.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSendFollowUp = async (customText?: string) => {
    if (!result || refining) return;
    const text = (customText ?? followUpInput).trim();
    if (!text) return;

    const userMsg: RecommendationChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
    };

    const nextHistory = [...chatMessages, userMsg];
    setChatMessages(nextHistory);
    setFollowUpInput('');
    setRefining(true);

    setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 100);

    try {
      const originalReq: TravelRecommendationRequest = lastRequest || {
        region,
        interests,
        foodPreferences,
        budget,
        companion,
        duration,
        note: note.trim(),
      };

      const refined = await aiApi.refineRecommendation({
        originalRequest: originalReq,
        currentRecommendation: result,
        userMessage: text,
        chatHistory: nextHistory.slice(-6).map(m => ({
          role: m.role,
          content: m.content,
        })),
      });

      if (refined.didUpdatePlan) {
        setPlanHistory(prev => [...prev, result]);
        setResult(refined.updatedRecommendation);
        syncMapWithRecommendation(
          refined.updatedRecommendation,
          originalReq.region
        );
      }

      setChatMessages(prev => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          content: refined.reply,
          didUpdatePlan: refined.didUpdatePlan,
        },
      ]);

      setTimeout(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
      }, 120);
    } catch (error: any) {
      setChatMessages(prev => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          content:
            error?.message ||
            'Xin lỗi, hiện chưa thể xử lý yêu cầu này. Bạn thử nhắn lại nhé!',
        },
      ]);
    } finally {
      setRefining(false);
    }
  };

  const handleUndoPlan = () => {
    if (planHistory.length === 0) return;
    const previousPlan = planHistory[planHistory.length - 1];
    setPlanHistory(prev => prev.slice(0, -1));
    setResult(previousPlan);
    syncMapWithRecommendation(previousPlan, lastRequest?.region || region);
    setChatMessages(prev => [
      ...prev,
      {
        id: `undo-${Date.now()}`,
        role: 'assistant',
        content: 'Đã hoàn tác về phiên bản lịch trình trước đó cho bạn.',
      },
    ]);
  };

  const scrollToChatSection = () => {
    if (chatSectionYRef.current > 0) {
      scrollRef.current?.scrollTo({
        y: Math.max(0, chatSectionYRef.current - 12),
        animated: true,
      });
    } else {
      scrollRef.current?.scrollToEnd({ animated: true });
    }
  };

  const handleSubmit = () => {
    runRecommend({
      region,
      interests,
      foodPreferences,
      budget,
      companion,
      duration,
      note: note.trim(),
    });
  };

  const handleApplyPreset = (preset: QuickPreset) => {
    setRegion(preset.payload.region);
    setInterests(preset.payload.interests);
    setFoodPreferences(preset.payload.foodPreferences);
    setBudget(preset.payload.budget);
    setCompanion(preset.payload.companion);
    setDuration(preset.payload.duration);
    setNote(preset.payload.note || '');
    runRecommend(preset.payload);
  };

  const toMapSite = (
    item: RecommendedTravelPlace | RecommendedFoodPlace,
    kind: 'travel' | 'food',
    fallbackIndex = 0,
    targetRegion?: string
  ): HeritageSite | null => {
    const fallbackRegion = item.region || targetRegion || region;
    const baseFallback =
      getRegionDefaultCoordinates(fallbackRegion) ||
      getRegionDefaultCoordinates(item.address);
    const resolvedCoords =
      item.coordinates ||
      (baseFallback
        ? {
            latitude: baseFallback.latitude + fallbackIndex * 0.003,
            longitude: baseFallback.longitude + (fallbackIndex % 2 === 0 ? 1 : -1) * fallbackIndex * 0.0025,
          }
        : undefined);

    if (!resolvedCoords) return null;

    if (kind === 'travel') {
      const t = item as RecommendedTravelPlace;
      return {
        id: t.id,
        name: t.name,
        address: t.address,
        coordinates: resolvedCoords,
        description: t.reason,
        coverImage: getDefaultCoverByRegion(t.region),
        openingHours: t.bestTime,
        ticketPrice: t.estimatedCost,
        region: t.region || fallbackRegion,
        category: t.category,
        estimatedDuration: t.estimatedDuration,
      };
    }
    const f = item as RecommendedFoodPlace;
    return {
      id: f.id,
      name: `${f.name} (${f.mealType})`,
      address: f.address,
      coordinates: resolvedCoords,
      description: `${f.dishSpecialty}. ${f.reason}`,
      coverImage: getDefaultCoverByRegion(f.region),
      openingHours: f.openingHours,
      ticketPrice: f.priceRange,
      region: f.region || fallbackRegion,
      category: `Ẩm thực • ${f.mealType}`,
    };
  };

  const buildCombinedMapData = (
    rec: TravelRecommendationResponse,
    targetRegion: string
  ) => {
    const travelSites = rec.travelPlaces
      .map((t, idx) => toMapSite(t, 'travel', idx, targetRegion))
      .filter((s): s is HeritageSite => !!s);
    const foodSites = rec.foodPlaces
      .map((f, idx) =>
        toMapSite(f, 'food', idx + rec.travelPlaces.length, targetRegion)
      )
      .filter((s): s is HeritageSite => !!s);

    const combined = [...travelSites, ...foodSites];
    const resolvedRegionName =
      targetRegion === 'Tất cả'
        ? combined[0]?.region || 'Việt Nam'
        : targetRegion;
    const center =
      combined[0]?.coordinates ||
      getRegionDefaultCoordinates(resolvedRegionName);

    return { combined, resolvedRegionName, center };
  };

  const syncMapWithRecommendation = (
    rec: TravelRecommendationResponse,
    targetRegion: string
  ) => {
    const { combined, resolvedRegionName, center } = buildCombinedMapData(
      rec,
      targetRegion
    );
    if (combined.length > 0 || center) {
      setMapFocus({
        regionName: resolvedRegionName,
        sites: combined,
        center,
      });
    }
  };

  const handleOpenSingleOnMap = (
    item: RecommendedTravelPlace | RecommendedFoodPlace,
    kind: 'travel' | 'food'
  ) => {
    const targetRegion = item.region || lastRequest?.region || region;
    const mapped = toMapSite(item, kind, 0, targetRegion);
    if (!mapped) {
      Alert.alert(
        'Địa chỉ gợi ý',
        `${item.name}\n📍 ${item.address}`
      );
      return;
    }

    setMapFocus({
      regionName: item.region || item.name,
      sites: [mapped],
      center: mapped.coordinates,
    });

    navigation.navigate('MainTabs', {
      screen: 'MapTab',
      params: {
        routeSites: [mapped],
        focusRegion: item.region || item.name,
        focusCenter: mapped.coordinates,
      },
    });
  };

  const handleOpenAllOnMap = () => {
    if (!result) return;
    const targetRegion = lastRequest?.region || region;
    const { combined, resolvedRegionName, center } = buildCombinedMapData(
      result,
      targetRegion
    );
    if (combined.length === 0 && !center) {
      Alert.alert('Chưa có tọa độ bản đồ', 'Các điểm gợi ý này chưa có tọa độ GPS.');
      return;
    }

    setMapFocus({
      regionName: resolvedRegionName,
      sites: combined,
      center,
    });

    navigation.navigate('MainTabs', {
      screen: 'MapTab',
      params: {
        routeSites: combined,
        focusRegion: resolvedRegionName,
        focusCenter: center,
      },
    });
  };

  const getMealBadgeStyle = (mealType: RecommendedFoodPlace['mealType']) => {
    switch (mealType) {
      case 'Sáng':
        return { bg: '#FFF4E0', text: '#A86200' };
      case 'Trưa':
        return { bg: '#FDF0EE', text: '#8B1E1E' };
      case 'Cà phê':
        return { bg: '#F2EBE3', text: '#5D3A1A' };
      case 'Tối':
        return { bg: '#EDEAF8', text: '#42327A' };
      default:
        return { bg: '#E9F6EE', text: '#1E6B3A' };
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Header
        title="Gợi Ý Du Lịch & Ẩm Thực"
        subtitle="Tự động đề xuất điểm đi chơi và quán ngon theo nhu cầu"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Thanh tóm tắt nhu cầu khi form đang thu gọn */}
        {result && !formExpanded && (
          <View style={styles.collapsedBar}>
            <View style={{ flex: 1 }}>
              <Text style={styles.collapsedTitle}>
                {region} • {duration} • {companion}
              </Text>
              <Text style={styles.collapsedSub} numberOfLines={1}>
                Ngân sách: {budget}
                {note ? ` • "${note}"` : ''}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.editFilterBtn}
              onPress={() => setFormExpanded(true)}
            >
              <Text style={styles.editFilterText}>Đổi nhu cầu</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Form chọn nhu cầu */}
        {formExpanded && (
          <View style={styles.formCard}>
            <Text style={styles.sectionLabel}>Gợi ý nhanh 1 chạm</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.presetRow}
            >
              {QUICK_PRESETS.map(preset => (
                <TouchableOpacity
                  key={preset.id}
                  style={styles.presetChip}
                  activeOpacity={0.85}
                  onPress={() => handleApplyPreset(preset)}
                >
                  <Text style={styles.presetChipText}>✨ {preset.label}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* 1. Khu vực */}
            <Text style={styles.fieldTitle}>1. Bạn muốn đi khu vực nào?</Text>
            <View style={styles.chipWrap}>
              {regionOptions.map(item => {
                const active = region === item;
                return (
                  <TouchableOpacity
                    key={item}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => setRegion(item)}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* 2. Sở thích du lịch */}
            <Text style={styles.fieldTitle}>2. Nhu cầu & Sở thích du lịch</Text>
            <View style={styles.chipWrap}>
              {INTEREST_OPTIONS.map(item => {
                const active = interests.includes(item);
                return (
                  <TouchableOpacity
                    key={item}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => toggleMultiItem(interests, setInterests, item)}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>
                      {active ? '✓ ' : ''}
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* 3. Gu ăn uống */}
            <Text style={styles.fieldTitle}>3. Gu ăn uống & Cà phê</Text>
            <View style={styles.chipWrap}>
              {FOOD_OPTIONS.map(item => {
                const active = foodPreferences.includes(item);
                return (
                  <TouchableOpacity
                    key={item}
                    style={[styles.chip, active && styles.chipFoodActive]}
                    onPress={() =>
                      toggleMultiItem(foodPreferences, setFoodPreferences, item)
                    }
                  >
                    <Text
                      style={[
                        styles.chipText,
                        active && styles.chipFoodTextActive,
                      ]}
                    >
                      {active ? '✓ ' : ''}
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* 4. Ngân sách */}
            <Text style={styles.fieldTitle}>4. Mức ngân sách dự kiến</Text>
            <View style={styles.segmentRow}>
              {BUDGET_OPTIONS.map(item => {
                const active = budget === item;
                return (
                  <TouchableOpacity
                    key={item}
                    style={[styles.segmentBtn, active && styles.segmentBtnActive]}
                    onPress={() => setBudget(item)}
                  >
                    <Text
                      style={[
                        styles.segmentText,
                        active && styles.segmentTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* 5. Đi cùng ai */}
            <Text style={styles.fieldTitle}>5. Bạn đi cùng ai?</Text>
            <View style={styles.chipWrap}>
              {COMPANION_OPTIONS.map(item => {
                const active = companion === item;
                return (
                  <TouchableOpacity
                    key={item}
                    style={[styles.chip, active && styles.chipActive]}
                    onPress={() => setCompanion(item)}
                  >
                    <Text style={[styles.chipText, active && styles.chipTextActive]}>
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* 6. Thời lượng */}
            <Text style={styles.fieldTitle}>6. Thời lượng chuyến đi</Text>
            <View style={styles.segmentRow}>
              {DURATION_OPTIONS.map(item => {
                const active = duration === item;
                return (
                  <TouchableOpacity
                    key={item}
                    style={[styles.segmentBtn, active && styles.segmentBtnActive]}
                    onPress={() => setDuration(item)}
                  >
                    <Text
                      style={[
                        styles.segmentText,
                        active && styles.segmentTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* 7. Nhu cầu chi tiết */}
            <Text style={styles.fieldTitle}>
              7. Mong muốn thêm của bạn (tuỳ chọn)
            </Text>
            <TextInput
              style={styles.noteInput}
              placeholder="VD: Thích chỗ yên tĩnh nhiều cây, ăn phở hoặc đồ chay, tránh nắng..."
              placeholderTextColor="#9A8C82"
              value={note}
              onChangeText={setNote}
              multiline
              numberOfLines={3}
              textAlignVertical="top"
            />

            <TouchableOpacity
              style={[styles.submitBtn, loading && styles.submitBtnDisabled]}
              activeOpacity={0.9}
              onPress={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <View style={styles.loadingRow}>
                  <ActivityIndicator color="#FFF8E7" size="small" />
                  <Text style={styles.submitBtnText}>
                    Đang phân tích & tìm điểm phù hợp...
                  </Text>
                </View>
              ) : (
                <Text style={styles.submitBtnText}>
                  ✨ Tự động gợi ý du lịch & ăn uống
                </Text>
              )}
            </TouchableOpacity>
          </View>
        )}

        {/* Loading khi bấm preset lúc form đang thu gọn */}
        {loading && !formExpanded && (
          <View style={styles.loadingBox}>
            <ActivityIndicator color="#8B1E1E" size="large" />
            <Text style={styles.loadingText}>
              Đang tổng hợp điểm tham quan & quán ăn ngon nhất cho bạn...
            </Text>
          </View>
        )}

        {/* Kết quả gợi ý */}
        {result && !loading && (
          <View style={styles.resultSection}>
            {/* Summary Banner */}
            <View style={styles.summaryCard}>
              <View style={styles.summaryTopRow}>
                <View style={styles.sourceBadge}>
                  <Text style={styles.sourceBadgeText}>
                    {result.source === 'ai'
                      ? '✨ Gợi ý bởi Trợ lý AI'
                      : '🧭 Gợi ý thông minh'}
                  </Text>
                </View>
                <Text style={styles.budgetLabel}>{result.estimatedTotalBudget}</Text>
              </View>
              <Text style={styles.summaryText}>{result.summary}</Text>

              <View style={styles.summaryActionsRow}>
                <TouchableOpacity
                  style={styles.mapAllBtn}
                  activeOpacity={0.85}
                  onPress={handleOpenAllOnMap}
                >
                  <Text style={styles.mapAllBtnText}>🗺️ Xem bản đồ</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.chatJumpBtn}
                  activeOpacity={0.85}
                  onPress={scrollToChatSection}
                >
                  <Text style={styles.chatJumpBtnText}>💬 Hỏi / Chỉnh sửa</Text>
                </TouchableOpacity>
              </View>

              {planHistory.length > 0 && (
                <TouchableOpacity
                  style={styles.undoBarBtn}
                  activeOpacity={0.8}
                  onPress={handleUndoPlan}
                >
                  <Text style={styles.undoBarText}>
                    ↺ Hoàn tác chỉnh sửa gần nhất ({planHistory.length})
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            {/* 3 Tabs kết quả */}
            <View style={styles.tabRow}>
              <TouchableOpacity
                style={[styles.tabBtn, activeTab === 'travel' && styles.tabBtnActive]}
                onPress={() => setActiveTab('travel')}
              >
                <Text
                  style={[
                    styles.tabBtnText,
                    activeTab === 'travel' && styles.tabBtnTextActive,
                  ]}
                >
                  Du lịch ({result.travelPlaces.length})
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.tabBtn, activeTab === 'food' && styles.tabBtnActive]}
                onPress={() => setActiveTab('food')}
              >
                <Text
                  style={[
                    styles.tabBtnText,
                    activeTab === 'food' && styles.tabBtnTextActive,
                  ]}
                >
                  Ăn uống ({result.foodPlaces.length})
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.tabBtn,
                  activeTab === 'timeline' && styles.tabBtnActive,
                ]}
                onPress={() => setActiveTab('timeline')}
              >
                <Text
                  style={[
                    styles.tabBtnText,
                    activeTab === 'timeline' && styles.tabBtnTextActive,
                  ]}
                >
                  Lịch trình ({result.suggestedTimeline.length})
                </Text>
              </TouchableOpacity>
            </View>

            {/* Tab 1: Địa điểm du lịch */}
            {activeTab === 'travel' && (
              <View style={styles.cardList}>
                {result.travelPlaces.map((place, index) => (
                  <View key={place.id || `t-${index}`} style={styles.placeCard}>
                    <View style={styles.placeHeaderRow}>
                      <View style={styles.indexCircle}>
                        <Text style={styles.indexCircleText}>{index + 1}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.placeCategory}>
                          {place.category} • {place.region}
                        </Text>
                        <Text style={styles.placeName}>{place.name}</Text>
                      </View>
                      <Text style={styles.costPill}>{place.estimatedCost}</Text>
                    </View>

                    <Text style={styles.addressText}>📍 {place.address}</Text>
                    <Text style={styles.metaText}>
                      🕒 Đẹp nhất: {place.bestTime} • ⏳ {place.estimatedDuration}
                    </Text>

                    <View style={styles.reasonBox}>
                      <Text style={styles.reasonLabel}>Vì sao phù hợp với bạn</Text>
                      <Text style={styles.reasonText}>{place.reason}</Text>
                    </View>

                    {place.highlights.length > 0 && (
                      <View style={styles.tagRow}>
                        {place.highlights.map((tag, i) => (
                          <View key={i} style={styles.highlightChip}>
                            <Text style={styles.highlightChipText}>{tag}</Text>
                          </View>
                        ))}
                      </View>
                    )}

                    <TouchableOpacity
                      style={styles.cardActionBtn}
                      onPress={() => handleOpenSingleOnMap(place, 'travel')}
                    >
                      <Text style={styles.cardActionText}>
                        Xem chi tiết / Vị trí trên bản đồ →
                      </Text>
                    </TouchableOpacity>
                  </View>
                ))}
              </View>
            )}

            {/* Tab 2: Ăn uống & Cà phê */}
            {activeTab === 'food' && (
              <View style={styles.cardList}>
                {result.foodPlaces.map((food, index) => {
                  const mealStyle = getMealBadgeStyle(food.mealType);
                  return (
                    <View key={food.id || `f-${index}`} style={styles.placeCard}>
                      <View style={styles.placeHeaderRow}>
                        <View
                          style={[
                            styles.mealBadge,
                            { backgroundColor: mealStyle.bg },
                          ]}
                        >
                          <Text
                            style={[
                              styles.mealBadgeText,
                              { color: mealStyle.text },
                            ]}
                          >
                            {food.mealType}
                          </Text>
                        </View>
                        <Text style={styles.costPill}>{food.priceRange}</Text>
                      </View>

                      <Text style={styles.placeName}>{food.name}</Text>
                      <Text style={styles.dishText}>
                        🍜 Món nên thử: {food.dishSpecialty}
                      </Text>
                      <Text style={styles.addressText}>📍 {food.address}</Text>
                      <Text style={styles.metaText}>
                        🕒 Giờ mở cửa: {food.openingHours}
                      </Text>

                      <View style={styles.reasonBox}>
                        <Text style={styles.reasonLabel}>Gợi ý cho khẩu vị của bạn</Text>
                        <Text style={styles.reasonText}>{food.reason}</Text>
                      </View>

                      {food.tags.length > 0 && (
                        <View style={styles.tagRow}>
                          {food.tags.map((tag, i) => (
                            <View key={i} style={styles.foodTagChip}>
                              <Text style={styles.foodTagText}>{tag}</Text>
                            </View>
                          ))}
                        </View>
                      )}

                      <TouchableOpacity
                        style={styles.cardActionBtn}
                        onPress={() => handleOpenSingleOnMap(food, 'food')}
                      >
                        <Text style={styles.cardActionText}>
                          Xem vị trí quán trên bản đồ →
                        </Text>
                      </TouchableOpacity>
                    </View>
                  );
                })}
              </View>
            )}

            {/* Tab 3: Lịch trình kết hợp & Mẹo */}
            {activeTab === 'timeline' && (
              <View style={styles.cardList}>
                <View style={styles.timelineCard}>
                  <Text style={styles.timelineHeading}>
                    Lịch trình kết hợp Tham quan & Ăn uống
                  </Text>
                  {result.suggestedTimeline.map((step, idx) => {
                    const isFood = step.type === 'food';
                    return (
                      <View key={idx} style={styles.timelineRow}>
                        <View style={styles.timelineTimeCol}>
                          <Text style={styles.timelineTime}>{step.time}</Text>
                          <View
                            style={[
                              styles.timelineDot,
                              isFood
                                ? styles.timelineDotFood
                                : styles.timelineDotTravel,
                            ]}
                          />
                          {idx < result.suggestedTimeline.length - 1 && (
                            <View style={styles.timelineLine} />
                          )}
                        </View>
                        <View style={styles.timelineBody}>
                          <View style={styles.timelineTitleRow}>
                            <Text style={styles.timelineTypeTag}>
                              {isFood ? '🍜 Ăn uống' : '🏛️ Tham quan'}
                            </Text>
                            <Text style={styles.timelineCost}>
                              {step.estimatedCost}
                            </Text>
                          </View>
                          <Text style={styles.timelineTitle}>{step.title}</Text>
                          <Text style={styles.timelineActivity}>
                            {step.activity}
                          </Text>
                        </View>
                      </View>
                    );
                  })}
                </View>

                {result.tips.length > 0 && (
                  <View style={styles.tipsCard}>
                    <Text style={styles.tipsHeading}>💡 Mẹo hữu ích cho chuyến đi</Text>
                    {result.tips.map((tip, i) => (
                      <Text key={i} style={styles.tipItem}>
                        • {tip}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            )}

            {/* Khung hỏi đáp & chỉnh sửa lịch trình trực tiếp */}
            <View
              style={styles.chatCard}
              onLayout={e => {
                chatSectionYRef.current = e.nativeEvent.layout.y;
              }}
            >
              <View style={styles.chatHeaderRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.chatTitle}>
                    💬 Hỏi thêm & Chỉnh sửa lịch trình
                  </Text>
                  <Text style={styles.chatSubtitle}>
                    Hỏi kinh nghiệm hoặc yêu cầu đổi quán ăn, thêm/bớt điểm, đổi giờ đi — lịch trình sẽ tự động cập nhật.
                  </Text>
                </View>
                {planHistory.length > 0 && (
                  <TouchableOpacity
                    style={styles.chatUndoChip}
                    onPress={handleUndoPlan}
                  >
                    <Text style={styles.chatUndoText}>↺ Hoàn tác</Text>
                  </TouchableOpacity>
                )}
              </View>

              {/* Gợi ý nhanh để bấm sửa / hỏi 1 chạm */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.quickAskRow}
              >
                {QUICK_FOLLOWUP_SUGGESTIONS.map((suggestion, idx) => (
                  <TouchableOpacity
                    key={idx}
                    style={styles.quickAskChip}
                    disabled={refining}
                    onPress={() => handleSendFollowUp(suggestion)}
                  >
                    <Text style={styles.quickAskText}>{suggestion}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>

              {/* Lịch sử hội thoại */}
              <View style={styles.chatList}>
                {chatMessages.map(msg => {
                  const isUser = msg.role === 'user';
                  return (
                    <View
                      key={msg.id}
                      style={[
                        styles.chatBubble,
                        isUser ? styles.chatBubbleUser : styles.chatBubbleAssistant,
                      ]}
                    >
                      {msg.didUpdatePlan && (
                        <View style={styles.updatedBadge}>
                          <Text style={styles.updatedBadgeText}>
                            ✓ Đã cập nhật lịch trình
                          </Text>
                        </View>
                      )}
                      <Text
                        style={[
                          styles.chatBubbleText,
                          isUser && styles.chatBubbleTextUser,
                        ]}
                      >
                        {msg.content}
                      </Text>
                      {msg.didUpdatePlan && (
                        <TouchableOpacity
                          style={styles.viewUpdatedBtn}
                          onPress={() => {
                            setActiveTab('timeline');
                            scrollRef.current?.scrollTo({ y: 0, animated: true });
                          }}
                        >
                          <Text style={styles.viewUpdatedBtnText}>
                            Xem lịch trình mới ↑
                          </Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  );
                })}

                {refining && (
                  <View style={[styles.chatBubble, styles.chatBubbleAssistant]}>
                    <View style={styles.refiningRow}>
                      <ActivityIndicator size="small" color="#8B1E1E" />
                      <Text style={styles.refiningText}>
                        Đang xem xét và cập nhật lịch trình...
                      </Text>
                    </View>
                  </View>
                )}
              </View>

              {/* Ô nhập câu hỏi / yêu cầu chỉnh sửa */}
              <View style={styles.chatInputRow}>
                <TextInput
                  style={styles.chatInput}
                  placeholder="VD: Đổi bữa trưa sang đồ chay, bỏ điểm 2..."
                  placeholderTextColor="#9A8C82"
                  value={followUpInput}
                  onChangeText={setFollowUpInput}
                  editable={!refining}
                  multiline
                  maxLength={300}
                />
                <TouchableOpacity
                  style={[
                    styles.chatSendBtn,
                    (!followUpInput.trim() || refining) &&
                      styles.chatSendBtnDisabled,
                  ]}
                  disabled={!followUpInput.trim() || refining}
                  onPress={() => handleSendFollowUp()}
                >
                  <Text style={styles.chatSendText}>Gửi</Text>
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
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  collapsedBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E8DCC4',
    marginBottom: 14,
    gap: 10,
  },
  collapsedTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2A1B16',
  },
  collapsedSub: {
    fontSize: 12,
    color: '#6E5E53',
    marginTop: 2,
  },
  editFilterBtn: {
    backgroundColor: '#FDF0EE',
    borderWidth: 1,
    borderColor: '#8B1E1E',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 10,
  },
  editFilterText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B1E1E',
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EFE7DA',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    marginBottom: 16,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#A57528',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 8,
  },
  presetRow: {
    gap: 8,
    paddingBottom: 8,
  },
  presetChip: {
    backgroundColor: '#FFF7E8',
    borderWidth: 1,
    borderColor: '#E6C98F',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  presetChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#7A4F0B',
  },
  fieldTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2A1B16',
    marginTop: 14,
    marginBottom: 8,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#F7F3EC',
    borderWidth: 1,
    borderColor: '#E5DAC8',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  chipActive: {
    backgroundColor: '#8B1E1E',
    borderColor: '#8B1E1E',
  },
  chipFoodActive: {
    backgroundColor: '#C8963E',
    borderColor: '#C8963E',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A3A30',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },
  chipFoodTextActive: {
    color: '#FFFFFF',
  },
  segmentRow: {
    flexDirection: 'row',
    gap: 8,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5DAC8',
    backgroundColor: '#F7F3EC',
    alignItems: 'center',
  },
  segmentBtnActive: {
    backgroundColor: '#FDF0EE',
    borderColor: '#8B1E1E',
  },
  segmentText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A3A30',
  },
  segmentTextActive: {
    color: '#8B1E1E',
    fontWeight: '700',
  },
  noteInput: {
    backgroundColor: '#FAF7F2',
    borderWidth: 1,
    borderColor: '#E5DAC8',
    borderRadius: 12,
    padding: 12,
    fontSize: 13.5,
    color: '#2A1B16',
    minHeight: 74,
  },
  submitBtn: {
    marginTop: 18,
    backgroundColor: '#8B1E1E',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  submitBtnDisabled: {
    opacity: 0.75,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  submitBtnText: {
    color: '#FFF8E7',
    fontSize: 15,
    fontWeight: '700',
  },
  loadingBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFE7DA',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#5C4B41',
    textAlign: 'center',
  },
  resultSection: {
    gap: 14,
  },
  summaryCard: {
    backgroundColor: '#8B1E1E',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#C8963E',
  },
  summaryTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    flexWrap: 'wrap',
    gap: 8,
  },
  sourceBadge: {
    backgroundColor: 'rgba(255, 248, 231, 0.18)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(200, 150, 62, 0.65)',
  },
  sourceBadgeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#FFE7B3',
  },
  budgetLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  summaryText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#FFF8E7',
  },
  summaryActionsRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  mapAllBtn: {
    flex: 1,
    backgroundColor: '#C8963E',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  mapAllBtnText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  chatJumpBtn: {
    flex: 1,
    backgroundColor: 'rgba(255, 248, 231, 0.18)',
    borderWidth: 1,
    borderColor: '#E6C98F',
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
  },
  chatJumpBtnText: {
    color: '#FFF8E7',
    fontWeight: '700',
    fontSize: 13,
  },
  undoBarBtn: {
    marginTop: 8,
    paddingVertical: 6,
    alignItems: 'center',
  },
  undoBarText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFE7B3',
    textDecorationLine: 'underline',
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#EFE7DA',
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 9,
    alignItems: 'center',
  },
  tabBtnActive: {
    backgroundColor: '#FFFFFF',
    elevation: 1,
  },
  tabBtnText: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#6E5E53',
  },
  tabBtnTextActive: {
    color: '#8B1E1E',
    fontWeight: '700',
  },
  cardList: {
    gap: 12,
  },
  placeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: '#EFE7DA',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  placeHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 8,
  },
  indexCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#8B1E1E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  indexCircleText: {
    color: '#FFF8E7',
    fontWeight: '700',
    fontSize: 13,
  },
  placeCategory: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#A57528',
  },
  placeName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2A1B16',
    marginTop: 1,
  },
  costPill: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B1E1E',
    backgroundColor: '#FDF0EE',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  mealBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  mealBadgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  dishText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#6E2C1B',
    marginTop: 6,
    lineHeight: 19,
  },
  addressText: {
    fontSize: 12.5,
    color: '#5A4A40',
    marginTop: 6,
  },
  metaText: {
    fontSize: 12.5,
    color: '#7A6A5F',
    marginTop: 3,
  },
  reasonBox: {
    marginTop: 10,
    backgroundColor: '#FAF7F2',
    borderLeftWidth: 3,
    borderLeftColor: '#C8963E',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 6,
  },
  reasonLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#A57528',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  reasonText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#3A2B23',
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 10,
  },
  highlightChip: {
    backgroundColor: '#FDF0EE',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
  },
  highlightChipText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#8B1E1E',
  },
  foodTagChip: {
    backgroundColor: '#FFF7E8',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
  },
  foodTagText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#8A5B0E',
  },
  cardActionBtn: {
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F2EAE0',
    alignItems: 'flex-end',
  },
  cardActionText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#8B1E1E',
  },
  timelineCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#EFE7DA',
  },
  timelineHeading: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2A1B16',
    marginBottom: 14,
  },
  timelineRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  timelineTimeCol: {
    width: 52,
    alignItems: 'center',
  },
  timelineTime: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#8B1E1E',
    marginBottom: 4,
  },
  timelineDot: {
    width: 11,
    height: 11,
    borderRadius: 6,
  },
  timelineDotTravel: {
    backgroundColor: '#8B1E1E',
  },
  timelineDotFood: {
    backgroundColor: '#C8963E',
  },
  timelineLine: {
    width: 2,
    flex: 1,
    minHeight: 36,
    backgroundColor: '#E8DCC4',
    marginTop: 4,
  },
  timelineBody: {
    flex: 1,
    backgroundColor: '#FAF7F2',
    borderRadius: 12,
    padding: 11,
    borderWidth: 1,
    borderColor: '#EFE7DA',
  },
  timelineTitleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 3,
  },
  timelineTypeTag: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#7A5418',
  },
  timelineCost: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#8B1E1E',
  },
  timelineTitle: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#2A1B16',
  },
  timelineActivity: {
    fontSize: 12.5,
    color: '#5C4B41',
    marginTop: 3,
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
    marginBottom: 8,
  },
  tipItem: {
    fontSize: 13,
    lineHeight: 20,
    color: '#4A3A30',
    marginBottom: 4,
  },
  chatCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 15,
    borderWidth: 1,
    borderColor: '#E8DCC4',
    marginTop: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  chatHeaderRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  chatTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2A1B16',
  },
  chatSubtitle: {
    fontSize: 12,
    color: '#6E5E53',
    marginTop: 3,
    lineHeight: 17,
  },
  chatUndoChip: {
    backgroundColor: '#FDF0EE',
    borderWidth: 1,
    borderColor: '#8B1E1E',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
  },
  chatUndoText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#8B1E1E',
  },
  quickAskRow: {
    gap: 8,
    paddingVertical: 10,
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
  chatList: {
    gap: 8,
    marginTop: 4,
    marginBottom: 12,
  },
  chatBubble: {
    maxWidth: '90%',
    borderRadius: 13,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  chatBubbleUser: {
    alignSelf: 'flex-end',
    backgroundColor: '#8B1E1E',
  },
  chatBubbleAssistant: {
    alignSelf: 'flex-start',
    backgroundColor: '#FAF7F2',
    borderWidth: 1,
    borderColor: '#EFE7DA',
  },
  chatBubbleText: {
    fontSize: 13,
    lineHeight: 19,
    color: '#2A1B16',
  },
  chatBubbleTextUser: {
    color: '#FFFFFF',
  },
  updatedBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#E7F6EC',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    marginBottom: 5,
  },
  updatedBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#1E6B3A',
  },
  viewUpdatedBtn: {
    marginTop: 7,
    alignSelf: 'flex-start',
    backgroundColor: '#FDF0EE',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  viewUpdatedBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B1E1E',
  },
  refiningRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  refiningText: {
    fontSize: 12.5,
    color: '#6E5E53',
  },
  chatInputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  chatInput: {
    flex: 1,
    backgroundColor: '#FAF7F2',
    borderWidth: 1,
    borderColor: '#E5DAC8',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 13.5,
    color: '#2A1B16',
    maxHeight: 90,
  },
  chatSendBtn: {
    backgroundColor: '#8B1E1E',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 11,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chatSendBtnDisabled: {
    opacity: 0.45,
  },
  chatSendText: {
    color: '#FFF8E7',
    fontWeight: '700',
    fontSize: 13.5,
  },
});
