import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { Header } from '../../components/common/Header';
import { HeritageSite } from '@prj-van-hoa/shared';
import { getImageSource } from '../../assets/heritageImages';
import {
  formatCurrencyVnd,
  ItineraryPlan,
  optimizeRouteByDistance,
  parseDurationMinutes,
  parseTicketAmount,
} from '../../data/itineraryUtils';

const REGION_OPTIONS = ['Tất cả', 'Hà Nội', 'Ninh Bình', 'Huế', 'Hội An'];
const DURATION_OPTIONS = [
  { id: 'half', label: 'Nửa ngày (2-3 điểm)', maxSites: 3 },
  { id: 'full', label: '1 ngày (4-5 điểm)', maxSites: 5 },
];

export const TripBuilderScreen = ({ route, navigation }: any) => {
  const allSites: HeritageSite[] = route.params?.sites || [];
  const [selectedRegion, setSelectedRegion] = useState<string>('Hà Nội');
  const [durationMode, setDurationMode] = useState<'half' | 'full'>('half');
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    allSites
      .filter(s => s.region === 'Hà Nội')
      .slice(0, 3)
      .map(s => s.id)
  );

  const visibleSites = useMemo(() => {
    if (selectedRegion === 'Tất cả') return allSites;
    return allSites.filter(s => s.region === selectedRegion);
  }, [allSites, selectedRegion]);

  const selectedSites = useMemo(
    () => allSites.filter(s => selectedIds.includes(s.id)),
    [allSites, selectedIds]
  );

  const toggleSite = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleAutoPick = (region: string, mode: 'half' | 'full') => {
    const maxSites = mode === 'half' ? 3 : 5;
    const pool =
      region === 'Tất cả'
        ? allSites
        : allSites.filter(s => s.region === region);
    setSelectedIds(pool.slice(0, maxSites).map(s => s.id));
  };

  const totalMinutes = useMemo(
    () =>
      selectedSites.reduce(
        (sum, s) => sum + parseDurationMinutes(s.estimatedDuration),
        0
      ),
    [selectedSites]
  );

  const totalCost = useMemo(
    () =>
      formatCurrencyVnd(
        selectedSites.reduce((sum, s) => sum + parseTicketAmount(s.ticketPrice), 0)
      ),
    [selectedSites]
  );

  const handleCreateItinerary = () => {
    if (selectedSites.length === 0) {
      Alert.alert('Chưa chọn điểm nào', 'Vui lòng chọn ít nhất 1 điểm di tích.');
      return;
    }

    const { orderedSites } = optimizeRouteByDistance(selectedSites);
    const plan: ItineraryPlan = {
      id: `custom-${Date.now()}`,
      title: `Lịch trình khám phá ${selectedRegion === 'Tất cả' ? 'Việt Nam' : selectedRegion}`,
      region: selectedRegion === 'Tất cả' ? 'Đa khu vực' : selectedRegion,
      durationLabel: `${Math.round((totalMinutes / 60) * 10) / 10} giờ • ${orderedSites.length} điểm`,
      startHour: 8,
      startMinute: 30,
      estimatedCost: totalCost,
      tag: 'Lịch trình tự tạo',
      lunchSuggestion:
        'Gợi ý nghỉ trưa vào khoảng 12:00 gần khu vực điểm dừng giữa hành trình và thưởng thức đặc sản địa phương.',
      sites: orderedSites,
    };

    navigation.replace('ItineraryDetail', { plan });
  };

  return (
    <View style={styles.container}>
      <Header
        title="Tự Tạo Lịch Trình"
        subtitle="Chọn điểm yêu thích, app tự sắp xếp đường đi gần nhất"
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Bước 1: Chọn khu vực */}
        <Text style={styles.stepTitle}>1. Chọn khu vực khám phá</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {REGION_OPTIONS.map(region => {
            const active = selectedRegion === region;
            return (
              <TouchableOpacity
                key={region}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => {
                  setSelectedRegion(region);
                  handleAutoPick(region, durationMode);
                }}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {region}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Bước 2: Chọn quỹ thời gian */}
        <Text style={styles.stepTitle}>2. Quỹ thời gian dự kiến</Text>
        <View style={styles.durationRow}>
          {DURATION_OPTIONS.map(opt => {
            const active = durationMode === opt.id;
            return (
              <TouchableOpacity
                key={opt.id}
                style={[styles.durationCard, active && styles.durationCardActive]}
                onPress={() => {
                  const mode = opt.id as 'half' | 'full';
                  setDurationMode(mode);
                  handleAutoPick(selectedRegion, mode);
                }}
              >
                <Text
                  style={[
                    styles.durationText,
                    active && styles.durationTextActive,
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Bước 3: Tick chọn điểm muốn đi */}
        <View style={styles.stepHeaderRow}>
          <Text style={styles.stepTitle}>3. Chọn điểm tham quan ({selectedIds.length})</Text>
          <TouchableOpacity onPress={() => handleAutoPick(selectedRegion, durationMode)}>
            <Text style={styles.autoPickText}>Gợi ý nhanh</Text>
          </TouchableOpacity>
        </View>

        {visibleSites.map(site => {
          const checked = selectedIds.includes(site.id);
          return (
            <TouchableOpacity
              key={site.id}
              style={[styles.siteRow, checked && styles.siteRowChecked]}
              activeOpacity={0.85}
              onPress={() => toggleSite(site.id)}
            >
              <Image
                source={getImageSource(site.coverImage)}
                style={styles.siteThumb}
              />
              <View style={styles.siteInfo}>
                <Text style={styles.siteName} numberOfLines={1}>
                  {site.name}
                </Text>
                <Text style={styles.siteMeta} numberOfLines={1}>
                  {site.category || 'Di tích'} • {site.estimatedDuration || '60 phút'} • {site.ticketPrice || 'Miễn phí'}
                </Text>
              </View>
              <View style={[styles.checkbox, checked && styles.checkboxChecked]}>
                <Text style={styles.checkboxMark}>{checked ? '✓' : ''}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Thanh tạo lịch trình cố định ở đáy */}
      <View style={styles.footerBar}>
        <View>
          <Text style={styles.footerSummary}>
            {selectedSites.length} điểm • ~{Math.round((totalMinutes / 60) * 10) / 10} giờ
          </Text>
          <Text style={styles.footerCost}>Dự kiến vé: {totalCost}</Text>
        </View>
        <TouchableOpacity
          style={styles.createBtn}
          activeOpacity={0.88}
          onPress={handleCreateItinerary}
        >
          <Text style={styles.createBtnText}>Tạo lộ trình tối ưu</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7F2',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 100,
  },
  stepTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2A1B16',
    marginTop: 12,
    marginBottom: 8,
  },
  stepHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  autoPickText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#8B1E1E',
  },
  chipRow: {
    gap: 8,
    paddingBottom: 4,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5DDD0',
  },
  chipActive: {
    backgroundColor: '#8B1E1E',
    borderColor: '#8B1E1E',
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A3B32',
  },
  chipTextActive: {
    color: '#FFF8E7',
  },
  durationRow: {
    flexDirection: 'row',
    gap: 10,
  },
  durationCard: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5DDD0',
    alignItems: 'center',
  },
  durationCardActive: {
    backgroundColor: '#FFF3E0',
    borderColor: '#8B1E1E',
  },
  durationText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4A3B32',
  },
  durationTextActive: {
    color: '#8B1E1E',
    fontWeight: '700',
  },
  siteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 10,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#EFE7DA',
  },
  siteRowChecked: {
    borderColor: '#8B1E1E',
    backgroundColor: '#FFFDF9',
  },
  siteThumb: {
    width: 56,
    height: 56,
    borderRadius: 8,
    backgroundColor: '#EAE1D3',
  },
  siteInfo: {
    flex: 1,
    marginLeft: 10,
  },
  siteName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2A1B16',
  },
  siteMeta: {
    fontSize: 12,
    color: '#7C6E65',
    marginTop: 3,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#C8B9A6',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  checkboxChecked: {
    backgroundColor: '#8B1E1E',
    borderColor: '#8B1E1E',
  },
  checkboxMark: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  footerBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E8DCC4',
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 8,
  },
  footerSummary: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2A1B16',
  },
  footerCost: {
    fontSize: 12,
    color: '#8B1E1E',
    fontWeight: '700',
    marginTop: 2,
  },
  createBtn: {
    backgroundColor: '#8B1E1E',
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 10,
  },
  createBtnText: {
    color: '#FFF8E7',
    fontSize: 13,
    fontWeight: '700',
  },
});

