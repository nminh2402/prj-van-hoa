import React, { createContext, useContext, useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { GeoCoordinates, HeritageSite } from '@prj-van-hoa/shared';
import { ItineraryPlan } from '../data/itineraryUtils';

export interface MapFocusState {
  regionName: string;
  sites: HeritageSite[];
  center?: GeoCoordinates;
}

interface ItineraryContextValue {
  activePlan: ItineraryPlan | null;
  visitedIds: Record<string, boolean>;
  mapFocus: MapFocusState | null;
  startPlan: (plan: ItineraryPlan) => void;
  toggleVisited: (siteId: string) => void;
  clearPlan: () => void;
  setMapFocus: (focus: MapFocusState | null) => void;
  clearMapFocus: () => void;
}

const ItineraryContext = createContext<ItineraryContextValue | null>(null);

export const ItineraryProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [activePlan, setActivePlan] = useState<ItineraryPlan | null>(null);
  const [visitedIds, setVisitedIds] = useState<Record<string, boolean>>({});
  const [mapFocus, setMapFocusState] = useState<MapFocusState | null>(null);

  const startPlan = useCallback((plan: ItineraryPlan) => {
    setActivePlan(prev => {
      if (prev?.id !== plan.id) {
        setVisitedIds({});
      }
      return plan;
    });
  }, []);

  const toggleVisited = useCallback((siteId: string) => {
    setVisitedIds(prev => ({ ...prev, [siteId]: !prev[siteId] }));
  }, []);

  const clearPlan = useCallback(() => {
    setActivePlan(null);
    setVisitedIds({});
  }, []);

  const setMapFocus = useCallback((focus: MapFocusState | null) => {
    setMapFocusState(focus);
  }, []);

  const clearMapFocus = useCallback(() => {
    setMapFocusState(null);
  }, []);

  return (
    <ItineraryContext.Provider
      value={{
        activePlan,
        visitedIds,
        mapFocus,
        startPlan,
        toggleVisited,
        clearPlan,
        setMapFocus,
        clearMapFocus,
      }}
    >
      {children}
    </ItineraryContext.Provider>
  );
};

export const useItinerary = () => {
  const ctx = useContext(ItineraryContext);
  if (!ctx) {
    throw new Error('useItinerary must be used within ItineraryProvider');
  }
  return ctx;
};

export const ActiveItineraryWidget: React.FC<{
  onPress: (plan: ItineraryPlan) => void;
  onClear?: () => void;
}> = ({ onPress, onClear }) => {
  const { activePlan, visitedIds, clearPlan } = useItinerary();

  if (!activePlan) return null;

  const total = activePlan.sites.length;
  const done = activePlan.sites.filter(s => visitedIds[s.id]).length;

  return (
    <View style={styles.widget}>
      <TouchableOpacity
        style={styles.left}
        activeOpacity={0.88}
        onPress={() => onPress(activePlan)}
      >
        <View style={styles.dot} />
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>
            Đang theo lịch trình ({done}/{total} điểm)
          </Text>
          <Text style={styles.title} numberOfLines={1}>
            {activePlan.title}
          </Text>
        </View>
        <Text style={styles.openText}>Mở</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => {
          clearPlan();
          onClear?.();
        }}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        style={styles.closeBtn}
      >
        <Text style={styles.closeText}>✕</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  widget: {
    backgroundColor: '#FFF8EC',
    borderTopWidth: 1.5,
    borderTopColor: '#C8963E',
    paddingHorizontal: 14,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 6,
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#8B1E1E',
    marginRight: 10,
  },
  label: {
    fontSize: 10,
    fontWeight: '700',
    color: '#8B1E1E',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2A1B16',
  },
  openText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#8B1E1E',
    marginHorizontal: 10,
  },
  closeBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(139, 30, 30, 0.08)',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  closeText: {
    fontSize: 14,
    color: '#7C6E65',
    fontWeight: '800',
  },
});

