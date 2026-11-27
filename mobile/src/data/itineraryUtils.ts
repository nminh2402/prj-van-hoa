import { GeoCoordinates, HeritageSite } from '@prj-van-hoa/shared';

export interface ItineraryPlan {
  id: string;
  title: string;
  region: string;
  durationLabel: string;
  startHour: number;
  startMinute: number;
  estimatedCost: string;
  tag: string;
  lunchSuggestion?: string;
  sites: HeritageSite[];
}

export interface TimelineStop {
  site: HeritageSite;
  index: number;
  timeRange: string;
  durationMinutes: number;
  distanceFromPrevKm: number | null;
}

export function calculateDistanceKm(a: GeoCoordinates, b: GeoCoordinates): number {
  const R = 6371;
  const dLat = ((b.latitude - a.latitude) * Math.PI) / 180;
  const dLon = ((b.longitude - a.longitude) * Math.PI) / 180;
  const lat1 = (a.latitude * Math.PI) / 180;
  const lat2 = (b.latitude * Math.PI) / 180;

  const sinDLat = Math.sin(dLat / 2);
  const sinDLon = Math.sin(dLon / 2);
  const h =
    sinDLat * sinDLat + Math.cos(lat1) * Math.cos(lat2) * sinDLon * sinDLon;
  return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

export function optimizeRouteByDistance(sites: HeritageSite[]): {
  orderedSites: HeritageSite[];
  totalDistanceKm: number;
} {
  if (sites.length <= 1) {
    return { orderedSites: sites, totalDistanceKm: 0 };
  }

  const remaining = [...sites];
  const ordered: HeritageSite[] = [remaining.shift()!];
  let totalDistanceKm = 0;

  while (remaining.length > 0) {
    const current = ordered[ordered.length - 1];
    let bestIdx = 0;
    let bestDist = Infinity;

    for (let i = 0; i < remaining.length; i++) {
      const dist = calculateDistanceKm(current.coordinates, remaining[i].coordinates);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }

    totalDistanceKm += bestDist;
    ordered.push(remaining.splice(bestIdx, 1)[0]);
  }

  return {
    orderedSites: ordered,
    totalDistanceKm: Math.round(totalDistanceKm * 10) / 10,
  };
}

export function parseDurationMinutes(duration?: string): number {
  if (!duration) return 60;
  const lower = duration.toLowerCase();
  const num = parseFloat(lower.replace(/[^0-9.]/g, '')) || 1;
  if (lower.includes('giờ')) return Math.round(num * 60);
  return Math.round(num);
}

export function parseTicketAmount(price?: string): number {
  if (!price || price.toLowerCase().includes('miễn phí')) return 0;
  const digits = price.replace(/[^0-9]/g, '');
  return digits ? parseInt(digits, 10) : 0;
}

export function formatCurrencyVnd(amount: number): string {
  if (amount <= 0) return 'Miễn phí';
  return `₫ ${amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
}

function formatTime(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60) % 24;
  const m = totalMinutes % 60;
  return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
}

export function buildTimelineStops(
  sites: HeritageSite[],
  startHour = 8,
  startMinute = 30
): TimelineStop[] {
  let cursorMinutes = startHour * 60 + startMinute;

  return sites.map((site, idx) => {
    const durationMinutes = parseDurationMinutes(site.estimatedDuration);
    const distanceFromPrevKm =
      idx === 0
        ? null
        : Math.round(
            calculateDistanceKm(sites[idx - 1].coordinates, site.coordinates) * 10
          ) / 10;

    if (idx > 0) {
      cursorMinutes += 15; // 15 phút di chuyển giữa các điểm
    }

    const startStr = formatTime(cursorMinutes);
    cursorMinutes += durationMinutes;
    const endStr = formatTime(cursorMinutes);

    return {
      site,
      index: idx + 1,
      timeRange: `${startStr} - ${endStr}`,
      durationMinutes,
      distanceFromPrevKm,
    };
  });
}

