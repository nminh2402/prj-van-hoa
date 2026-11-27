import React, { useMemo, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Header } from '../../components/common/Header';
import { getImageSource } from '../../assets/heritageImages';
import { useItinerary } from '../../contexts/ItineraryContext';
import {
  buildTimelineStops,
  calculateDistanceKm,
  formatCurrencyVnd,
  ItineraryPlan,
  parseTicketAmount,
} from '../../data/itineraryUtils';

export const ItineraryDetailScreen = ({ route, navigation }: any) => {
  const plan: ItineraryPlan = route.params?.plan;
  const { activePlan, visitedIds, startPlan, toggleVisited } = useItinerary();

  useEffect(() => {
    if (plan && activePlan?.id !== plan.id) {
      startPlan(plan);
    }
  }, [plan, activePlan?.id, startPlan]);

  const stops = useMemo(
    () => buildTimelineStops(plan?.sites || [], plan?.startHour ?? 8, plan?.startMinute ?? 30),
    [plan]
  );

  const totalTicketCost = useMemo(() => {
    const sum = (plan?.sites || []).reduce(
      (acc, s) => acc + parseTicketAmount(s.ticketPrice),
      0
    );
    return formatCurrencyVnd(sum);
  }, [plan]);

  const totalDistanceKm = useMemo(() => {
    const list = plan?.sites || [];
    let d = 0;
    for (let i = 1; i < list.length; i++) {
      d += calculateDistanceKm(list[i - 1].coordinates, list[i].coordinates);
    }
    return Math.round(d * 10) / 10;
  }, [plan]);

  const visitedCount = (plan?.sites || []).filter(s => visitedIds[s.id]).length;

  if (!plan) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Header
        title="Chi Tiết Lịch Trình"
        subtitle={plan.region}
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Thẻ tóm tắt hành trình */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryTop}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{plan.tag}</Text>
            </View>
            <Text style={styles.progressText}>
              Đã đi {visitedCount}/{stops.length} điểm
            </Text>
          </View>

          <Text style={styles.planTitle}>{plan.title}</Text>

          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Số điểm</Text>
              <Text style={styles.statValue}>{stops.length} điểm</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Quãng đường</Text>
              <Text style={styles.statValue}>{totalDistanceKm} km</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statLabel}>Dự kiến vé</Text>
              <Text style={styles.statValue}>{totalTicketCost}</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.mapButton}
            activeOpacity={0.88}
            onPress={() =>
              navigation.navigate('MainTabs', {
                screen: 'MapTab',
                params: { routeSites: plan.sites },
              })
            }
          >
            <Text style={styles.mapButtonText}>
              Xem tuyến đường 1 → {stops.length} trên Bản đồ
            </Text>
          </TouchableOpacity>
        </View>

        {/* Timeline từng điểm */}
        <Text style={styles.sectionHeading}>Lộ trình theo khung giờ</Text>

        {stops.map((stop, idx) => {
          const isVisited = !!visitedIds[stop.site.id];
          return (
            <View key={stop.site.id} style={styles.timelineItem}>
              <View style={styles.timelineLeft}>
                <View style={[styles.stepCircle, isVisited && styles.stepCircleDone]}>
                  <Text style={styles.stepNumber}>
                    {isVisited ? '✓' : stop.index}
                  </Text>
                </View>
                {idx < stops.length - 1 && <View style={styles.verticalLine} />}
              </View>

              <View style={styles.stopCard}>
                <View style={styles.stopTopRow}>
                  <Text style={styles.timeRange}>{stop.timeRange}</Text>
                  {stop.distanceFromPrevKm !== null && (
                    <Text style={styles.distanceText}>
                      Cách điểm trước {stop.distanceFromPrevKm} km
                    </Text>
                  )}
                </View>

                <TouchableOpacity
                  style={styles.stopMain}
                  activeOpacity={0.85}
                  onPress={() =>
                    navigation.navigate('ArtifactDetail', { site: stop.site })
                  }
                >
                  <Image
                    source={getImageSource(stop.site.coverImage)}
                    style={styles.stopImage}
                  />
                  <View style={styles.stopInfo}>
                    <Text style={styles.stopName} numberOfLines={2}>
                      {stop.site.name}
                    </Text>
                    <Text style={styles.stopAddress} numberOfLines={1}>
                      {stop.site.address}
                    </Text>
                    <Text style={styles.stopMeta}>
                      {stop.durationMinutes} phút • {stop.site.ticketPrice || 'Miễn phí'}
                    </Text>
                  </View>
                </TouchableOpacity>

                <View style={styles.stopActions}>
                  <TouchableOpacity
                    style={[
                      styles.checkBtn,
                      isVisited && styles.checkBtnDone,
                    ]}
                    onPress={() => toggleVisited(stop.site.id)}
                  >
                    <Text
                      style={[
                        styles.checkBtnText,
                        isVisited && styles.checkBtnTextDone,
                      ]}
                    >
                      {isVisited ? 'Đã tham quan' : 'Đánh dấu đã đến'}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('ArtifactDetail', { site: stop.site })
                    }
                  >
                    <Text style={styles.detailLink}>Xem giới thiệu →</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          );
        })}

        {plan.lunchSuggestion && (
          <View style={styles.tipBox}>
            <Text style={styles.tipTitle}>Gợi ý nghỉ ngơi & ẩm thực</Text>
            <Text style={styles.tipText}>{plan.lunchSuggestion}</Text>
          </View>
        )}
      </ScrollView>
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
    paddingBottom: 32,
  },
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E8DCC4',
    elevation: 3,
  },
  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#B45309',
  },
  progressText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B1E1E',
  },
  planTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#2A1B16',
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#FAF7F2',
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EFE7DA',
  },
  statLabel: {
    fontSize: 11,
    color: '#7C6E65',
  },
  statValue: {
    fontSize: 14,
    fontWeight: '800',
    color: '#2A1B16',
    marginTop: 2,
  },
  mapButton: {
    marginTop: 14,
    backgroundColor: '#8B1E1E',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  mapButtonText: {
    color: '#FFF8E7',
    fontSize: 14,
    fontWeight: '700',
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2A1B16',
    marginTop: 20,
    marginBottom: 12,
  },
  timelineItem: {
    flexDirection: 'row',
  },
  timelineLeft: {
    width: 34,
    alignItems: 'center',
  },
  stepCircle: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#8B1E1E',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleDone: {
    backgroundColor: '#2E7D32',
  },
  stepNumber: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },
  verticalLine: {
    width: 2,
    flex: 1,
    backgroundColor: '#DEC9A4',
    marginVertical: 4,
  },
  stopCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#EFE7DA',
    elevation: 2,
  },
  stopTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  timeRange: {
    fontSize: 12,
    fontWeight: '800',
    color: '#8B1E1E',
  },
  distanceText: {
    fontSize: 11,
    color: '#7C6E65',
  },
  stopMain: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stopImage: {
    width: 68,
    height: 68,
    borderRadius: 10,
    backgroundColor: '#EAE1D3',
  },
  stopInfo: {
    flex: 1,
    marginLeft: 10,
  },
  stopName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2A1B16',
  },
  stopAddress: {
    fontSize: 11,
    color: '#7C6E65',
    marginTop: 2,
  },
  stopMeta: {
    fontSize: 12,
    fontWeight: '600',
    color: '#4A3B32',
    marginTop: 4,
  },
  stopActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#F3ECE2',
  },
  checkBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C8963E',
    backgroundColor: '#FFFDF8',
  },
  checkBtnDone: {
    backgroundColor: '#E8F5E9',
    borderColor: '#2E7D32',
  },
  checkBtnText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8B5A00',
  },
  checkBtnTextDone: {
    color: '#2E7D32',
  },
  detailLink: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B1E1E',
  },
  tipBox: {
    marginTop: 8,
    backgroundColor: '#FFF8EC',
    borderRadius: 12,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#C8963E',
  },
  tipTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#8B1E1E',
    marginBottom: 4,
  },
  tipText: {
    fontSize: 12,
    color: '#4A3B32',
    lineHeight: 18,
  },
});

