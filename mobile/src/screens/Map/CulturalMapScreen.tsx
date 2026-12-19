import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  View,
  StyleSheet,
  Text,
  ActivityIndicator,
  TouchableOpacity,
  Image,
  Platform,
  PermissionsAndroid,
  Alert,
} from 'react-native';
import { WebView } from 'react-native-webview';
import { Header } from '../../components/common/Header';
import { PlaceSearchButton } from '../../components/common/PlaceSearchButton';
import { siteApi } from '../../api/siteApi';
import { GeoCoordinates, HeritageSite } from '@prj-van-hoa/shared';
import { getImageSource } from '../../assets/heritageImages';
import { useItinerary } from '../../contexts/ItineraryContext';

const DEFAULT_SITES: HeritageSite[] = [
  {
    id: 'site-01',
    name: 'Văn Miếu - Quốc Tử Giám',
    address: '58 Quốc Tử Giám, Đống Đa, Hà Nội',
    coordinates: { latitude: 21.0285, longitude: 105.8355 },
    description: 'Trường đại học đầu tiên của Việt Nam với 82 Bia Tiến sĩ được UNESCO vinh danh.',
    coverImage: 'local:van_mieu',
    gallery: ['local:van_mieu', 'local:van_mieu_2', 'local:van_mieu_3'],
    openingHours: '08:00 - 17:30',
    ticketPrice: '₫ 70,000',
    region: 'Hà Nội',
    category: 'Di tích lịch sử',
  },
  {
    id: 'site-02',
    name: 'Di tích Nhà tù Hỏa Lò',
    address: 'Số 1 Hỏa Lò, Trần Hưng Đạo, Hoàn Kiếm, Hà Nội',
    coordinates: { latitude: 21.0253, longitude: 105.8465 },
    description: 'Chứng tích lịch sử ghi dấu ý chí kiên cường của các chiến sĩ yêu nước Việt Nam.',
    coverImage: 'local:hoa_lo',
    gallery: ['local:hoa_lo', 'local:hoa_lo_2', 'local:hoa_lo_3'],
    openingHours: '08:00 - 17:00',
    ticketPrice: '₫ 50,000',
    region: 'Hà Nội',
    category: 'Di tích lịch sử',
  },
  {
    id: 'site-03',
    name: 'Bảo tàng Lịch sử Quốc gia Việt Nam',
    address: 'Số 1 Tràng Tiền, Hoàn Kiếm, Hà Nội',
    coordinates: { latitude: 21.0252, longitude: 105.8585 },
    description: 'Nơi lưu giữ hơn 200.000 hiện vật quý giá từ thời tiền sử đến cận đại.',
    coverImage: 'local:bao_tang_lich_su',
    gallery: ['local:bao_tang_lich_su', 'local:bao_tang_2', 'local:bao_tang_3'],
    openingHours: '08:00 - 17:00',
    ticketPrice: '₫ 40,000',
    region: 'Hà Nội',
    category: 'Bảo tàng',
  },
  {
    id: 'site-04',
    name: 'Chùa Trấn Quốc - Hồ Tây',
    address: 'Đường Thanh Niên, Tây Hồ, Hà Nội',
    coordinates: { latitude: 21.0478, longitude: 105.8369 },
    description: 'Ngôi chùa cổ nhất Thăng Long - Hà Nội với lịch sử hơn 1.500 năm.',
    coverImage: 'local:chua_tran_quoc',
    gallery: ['local:chua_tran_quoc', 'local:tran_quoc_2', 'local:tran_quoc_3'],
    openingHours: '07:30 - 18:00',
    ticketPrice: 'Miễn phí',
    region: 'Hà Nội',
    category: 'Kiến trúc tâm linh',
  },
  {
    id: 'site-05',
    name: 'Hoàng thành Thăng Long',
    address: '19C Hoàng Diệu, Ba Đình, Hà Nội',
    coordinates: { latitude: 21.0348, longitude: 105.8402 },
    description: 'Di sản Văn hóa Thế giới UNESCO gắn liền với lịch sử kinh thành Thăng Long.',
    coverImage: 'local:hoang_thanh',
    gallery: ['local:hoang_thanh', 'local:hoang_thanh_2', 'local:hoang_thanh_3'],
    openingHours: '08:00 - 17:00',
    ticketPrice: '₫ 100,000',
    region: 'Hà Nội',
    category: 'Di sản UNESCO',
  },
  {
    id: 'site-09',
    name: 'Lăng Chủ tịch Hồ Chí Minh',
    address: 'Số 2 Hùng Vương, Điện Biên, Ba Đình, Hà Nội',
    coordinates: { latitude: 21.0368, longitude: 105.8347 },
    description: 'Công trình lịch sử – văn hóa đặc biệt tại Quảng trường Ba Đình.',
    coverImage: 'local:lang_bac_1',
    gallery: ['local:lang_bac_1', 'local:lang_bac_2', 'local:lang_bac_3'],
    openingHours: '07:30 - 10:30',
    ticketPrice: 'Miễn phí',
    region: 'Hà Nội',
    category: 'Di tích lịch sử',
  },
  {
    id: 'site-10',
    name: 'Hồ Hoàn Kiếm & Đền Ngọc Sơn',
    address: 'Phố Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội',
    coordinates: { latitude: 21.0307, longitude: 105.8524 },
    description: 'Trái tim văn hóa Thủ đô với Cầu Thê Húc đỏ son và Tháp Rùa cổ kính.',
    coverImage: 'local:ho_guom_1',
    gallery: ['local:ho_guom_1', 'local:ho_guom_2', 'local:ho_guom_3'],
    openingHours: '08:00 - 18:00',
    ticketPrice: '₫ 30,000',
    region: 'Hà Nội',
    category: 'Danh thắng & Di tích',
  },
  {
    id: 'site-11',
    name: 'Làng Gốm Cổ Truyền Bát Tràng',
    address: 'Xã Bát Tràng, Huyện Gia Lâm, Hà Nội',
    coordinates: { latitude: 20.9776, longitude: 105.9136 },
    description: 'Làng nghề gốm sứ lâu đời bậc nhất Việt Nam bên bờ sông Hồng.',
    coverImage: 'local:bat_trang_1',
    gallery: ['local:bat_trang_1', 'local:bat_trang_2', 'local:bat_trang_3'],
    openingHours: '08:00 - 18:00',
    ticketPrice: 'Miễn phí',
    region: 'Hà Nội',
    category: 'Làng nghề truyền thống',
  },
];

export const CulturalMapScreen = ({ route, navigation }: any) => {
  const routeSites: HeritageSite[] | undefined = route.params?.routeSites;
  const focusRegionParam: string | undefined = route.params?.focusRegion;
  const focusCenterParam: GeoCoordinates | undefined = route.params?.focusCenter;
  const { activePlan, mapFocus, clearMapFocus } = useItinerary();
  const prevActivePlanRef = useRef(activePlan);
  const webViewRef = useRef<any>(null);
  const [sites, setSites] = useState<HeritageSite[]>(DEFAULT_SITES);
  const [loading, setLoading] = useState(false);
  const [selectedSite, setSelectedSite] = useState<HeritageSite | null>(null);

  useEffect(() => {
    // Chỉ reset routeSites khi người dùng chủ động tắt activePlan (từ có -> không),
    // tránh xóa mất routeSites được truyền trực tiếp từ Gợi ý du lịch hoặc Tra cứu địa danh AI
    if (prevActivePlanRef.current && !activePlan && routeSites?.length) {
      navigation.setParams({
        routeSites: undefined,
        focusRegion: undefined,
        focusCenter: undefined,
      });
    }
    prevActivePlanRef.current = activePlan;
  }, [activePlan, routeSites, navigation]);

  const handleLocateMe = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
          {
            title: 'Quyền truy cập vị trí',
            message: 'Ứng dụng cần quyền vị trí để hiển thị bạn đang ở đâu trên bản đồ.',
            buttonPositive: 'Cho phép',
            buttonNegative: 'Từ chối',
          }
        );
        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          Alert.alert('Chưa cấp quyền', 'Vui lòng cấp quyền Vị trí để xem vị trí của bạn.');
          return;
        }
      } catch {
        return;
      }
    }
    webViewRef.current?.injectJavaScript('window.locateMe && window.locateMe(); true;');
  };

  const effectiveRouteSites = routeSites?.length
    ? routeSites
    : mapFocus?.sites?.length
      ? mapFocus.sites
      : undefined;
  const effectiveFocusRegion =
    focusRegionParam ||
    mapFocus?.regionName ||
    effectiveRouteSites?.[0]?.region ||
    '';
  const effectiveFocusCenter: GeoCoordinates | undefined =
    focusCenterParam ||
    (effectiveRouteSites?.length ? effectiveRouteSites[0].coordinates : undefined) ||
    mapFocus?.center;

  useEffect(() => {
    if (effectiveRouteSites?.length === 1) {
      setSelectedSite(effectiveRouteSites[0]);
    } else {
      setSelectedSite(null);
    }
  }, [effectiveRouteSites]);

  const displaySites = effectiveRouteSites?.length ? effectiveRouteSites : sites;
  const isRouteMode = !!effectiveRouteSites?.length || !!effectiveFocusCenter;

  useEffect(() => {
    loadHeritageSites();
  }, []);

  const loadHeritageSites = async () => {
    setLoading(true);
    try {
      const res = await siteApi.getAll();
      if (res?.data?.length) {
        const matchedLocalIds = new Set<string>();
        const enriched = res.data.map(site => {
          const n = site.name.toLowerCase();
          const local = DEFAULT_SITES.find(
            m => m.name.toLowerCase().includes(n) || n.includes(m.name.toLowerCase())
          );
          if (local) matchedLocalIds.add(local.id);
          return {
            ...local,
            ...site,
            coverImage: local ? local.coverImage : site.coverImage,
            gallery: local?.gallery || site.gallery,
          };
        });
        const merged = [
          ...enriched,
          ...DEFAULT_SITES.filter(m => !matchedLocalIds.has(m.id)),
        ];
        setSites(merged);
      }
    } catch (e) {
      console.log('[CulturalMap] Dùng dữ liệu di tích cục bộ:', e);
    } finally {
      setLoading(false);
    }
  };

  const initialCenter = useMemo<GeoCoordinates>(() => {
    if (effectiveFocusCenter) {
      return effectiveFocusCenter;
    }
    if (displaySites.length > 0) {
      return displaySites[0].coordinates;
    }
    return { latitude: 21.0338, longitude: 105.8431 };
  }, [effectiveFocusCenter, displaySites]);

  const initialZoom =
    isRouteMode && displaySites.length === 1 ? 15 : isRouteMode ? 13 : 14;

  const leafletHtml = useMemo(() => {
    const markersJson = JSON.stringify(
      displaySites.map((s, idx) => ({
        id: s.id,
        name: isRouteMode ? `${idx + 1}. ${s.name}` : s.name,
        lat: s.coordinates.latitude,
        lng: s.coordinates.longitude,
      }))
    );

    return `<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <style>
    html, body, #map { height: 100%; width: 100%; margin: 0; padding: 0; background: #FAF7F2; }
    .custom-pin {
      background: #8B1E1E;
      color: #FFF8E7;
      border: 1.5px solid #C8963E;
      border-radius: 12px;
      padding: 2px 7px;
      font-family: sans-serif;
      font-size: 10px;
      font-weight: 700;
      white-space: nowrap;
      box-shadow: 0 2px 5px rgba(0,0,0,0.3);
    }
  </style>
</head>
<body>
  <div id="map"></div>
  <script>
    var map = L.map('map').setView([${initialCenter.latitude}, ${initialCenter.longitude}], ${initialZoom});
    L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
      maxZoom: 19,
      subdomains: ['a', 'b', 'c'],
      attribution: '&copy; OpenStreetMap'
    }).addTo(map);

    var sites = ${markersJson};
    var latLngs = [];
    var escapeHtml = function(str) {
      return String(str).replace(/[&<>"']/g, function(ch) {
        return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch];
      });
    };
    sites.forEach(function(site) {
      latLngs.push([site.lat, site.lng]);
      var icon = L.divIcon({
        className: '',
        html: '<div class="custom-pin">' + escapeHtml(site.name) + '</div>',
        iconSize: [140, 24],
        iconAnchor: [70, 12]
      });
      var marker = L.marker([site.lat, site.lng], { icon: icon }).addTo(map);
      marker.on('click', function() {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'SELECT_SITE', id: site.id }));
      });
    });

    if (${isRouteMode ? 'true' : 'false'}) {
      if (latLngs.length === 1) {
        map.setView(latLngs[0], 15);
      } else if (latLngs.length > 1) {
        map.fitBounds(latLngs, { padding: [50, 50], maxZoom: 15 });
        var osrmCoords = sites.map(function(s) { return s.lng + ',' + s.lat; }).join(';');
        fetch('https://router.project-osrm.org/route/v1/driving/' + osrmCoords + '?overview=full&geometries=geojson')
          .then(function(r) { return r.json(); })
          .then(function(data) {
            if (data && data.routes && data.routes.length > 0) {
              L.geoJSON(data.routes[0].geometry, {
                style: { color: '#8B1E1E', weight: 4.5, opacity: 0.9 }
              }).addTo(map);
            } else {
              L.polyline(latLngs, { color: '#8B1E1E', weight: 3.5, dashArray: '6, 6' }).addTo(map);
            }
          })
          .catch(function() {
            L.polyline(latLngs, { color: '#8B1E1E', weight: 3.5, dashArray: '6, 6' }).addTo(map);
          });
      }
    }

    var myMarker = null;
    var myCircle = null;
    window.locateMe = function() {
      if (!navigator.geolocation) {
        window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'LOC_ERROR' }));
        return;
      }
      var onSuccess = function(pos) {
        var lat = pos.coords.latitude;
        var lng = pos.coords.longitude;
        var acc = pos.coords.accuracy || 50;
        if (myMarker) map.removeLayer(myMarker);
        if (myCircle) map.removeLayer(myCircle);
        myCircle = L.circle([lat, lng], {
          radius: Math.min(acc, 150),
          color: '#1D4ED8',
          fillColor: '#3B82F6',
          fillOpacity: 0.18,
          weight: 1
        }).addTo(map);
        myMarker = L.circleMarker([lat, lng], {
          radius: 8,
          color: '#FFFFFF',
          weight: 3,
          fillColor: '#2563EB',
          fillOpacity: 1
        }).addTo(map).bindPopup('Vị trí của bạn').openPopup();
        map.setView([lat, lng], 15);
      };

      navigator.geolocation.getCurrentPosition(
        onSuccess,
        function() {
          navigator.geolocation.getCurrentPosition(
            onSuccess,
            function() {
              window.ReactNativeWebView.postMessage(JSON.stringify({ type: 'LOC_ERROR' }));
            },
            { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 }
          );
        },
        { enableHighAccuracy: true, timeout: 4000, maximumAge: 60000 }
      );
    };
  </script>
</body>
</html>`;
  }, [displaySites, isRouteMode, initialCenter, initialZoom]);

  const mapKey = isRouteMode
    ? `focus-${effectiveFocusRegion}-${initialCenter.latitude.toFixed(4)}-${initialCenter.longitude.toFixed(4)}-${displaySites.map(s => s.id).join('-')}`
    : 'all-sites';

  return (
    <View style={styles.container}>
      <Header
        title="Bản Đồ Văn Hóa"
        subtitle={
          effectiveFocusRegion
            ? `Đang hiển thị khu vực ${effectiveFocusRegion}`
            : 'Chạm vào điểm di tích để xem chi tiết'
        }
      />

      <PlaceSearchButton onPress={() => navigation.navigate('TravelSearch')} />
      <View style={styles.mapWrapper}>
        <WebView
          key={mapKey}
          ref={webViewRef}
          originWhitelist={['*']}
          source={{ html: leafletHtml, baseUrl: 'https://localhost' }}
          style={styles.map}
          javaScriptEnabled
          domStorageEnabled
          geolocationEnabled
          mixedContentMode="compatibility"
          onError={() =>
            Alert.alert(
              'Không tải được bản đồ',
              'Vui lòng kiểm tra kết nối mạng trên điện thoại rồi thử lại.'
            )
          }
          onMessage={event => {
            try {
              const payload = JSON.parse(event.nativeEvent.data);
              if (payload.type === 'SELECT_SITE') {
                const found = displaySites.find(s => s.id === payload.id);
                if (found) setSelectedSite(found);
              } else if (payload.type === 'LOC_ERROR') {
                Alert.alert(
                  'Không lấy được vị trí',
                  'Vui lòng bật GPS (Vị trí) trên thiết bị và thử lại.'
                );
              }
            } catch {}
          }}
        />

        <TouchableOpacity
          style={[
            styles.myLocationBtn,
            selectedSite ? { bottom: 120 } : { bottom: 24 },
          ]}
          activeOpacity={0.85}
          onPress={handleLocateMe}
        >
          <Text style={styles.myLocationText}>Vị trí của tôi</Text>
        </TouchableOpacity>

        {isRouteMode && (
          <View style={styles.routeBanner}>
            <Text style={styles.routeBannerText} numberOfLines={1}>
              {effectiveFocusRegion
                ? `Đang xem tại ${effectiveFocusRegion} (${displaySites.length} điểm)`
                : `Đang xem lộ trình (${displaySites.length} điểm)`}
            </Text>
            <TouchableOpacity
              style={styles.resetRouteBtn}
              onPress={() => {
                setSelectedSite(null);
                clearMapFocus();
                navigation.setParams({
                  routeSites: undefined,
                  focusRegion: undefined,
                  focusCenter: undefined,
                });
              }}
            >
              <Text style={styles.resetRouteText}>Đặt lại bản đồ</Text>
            </TouchableOpacity>
          </View>
        )}

        {loading && (
          <View style={styles.loadingBox}>
            <ActivityIndicator color="#8B1E1E" />
            <Text style={styles.loadingText}>Đang tải điểm di tích...</Text>
          </View>
        )}

        {selectedSite && (
          <View style={styles.previewCard}>
            <TouchableOpacity
              style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
              activeOpacity={0.92}
              onPress={() => navigation.navigate('ArtifactDetail', { site: selectedSite })}
            >
              {!selectedSite.id.startsWith('ai-search-') && !!selectedSite.coverImage && (
                <Image
                  source={getImageSource(selectedSite.coverImage)}
                  style={styles.previewImage}
                />
              )}
              <View style={styles.previewBody}>
                <Text style={styles.previewCategory} numberOfLines={1}>
                  {selectedSite.category || 'Di tích'} • {selectedSite.openingHours || '08:00 - 17:00'}
                </Text>
                <Text style={styles.previewTitle} numberOfLines={1}>
                  {selectedSite.name}
                </Text>
                <Text style={styles.previewAddress} numberOfLines={1}>
                  {selectedSite.address}
                </Text>
                <Text style={styles.previewAction}>
                  {selectedSite.id.startsWith('ai-search-') || !selectedSite.coverImage
                    ? 'Xem chi tiết địa điểm →'
                    : 'Xem chi tiết & Thư viện ảnh →'}
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setSelectedSite(null)}
              style={{ padding: 6, alignSelf: 'flex-start' }}
            >
              <Text style={{ fontSize: 16, color: '#7C6E65', fontWeight: '700' }}>✕</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7F2',
  },
  mapWrapper: {
    flex: 1,
    marginTop: 12,
    position: 'relative',
  },
  map: {
    flex: 1,
  },
  loadingBox: {
    position: 'absolute',
    top: 16,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.92)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    elevation: 4,
  },
  routeBanner: {
    position: 'absolute',
    top: 12,
    left: 52,
    right: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8DCC4',
    elevation: 5,
  },
  routeBannerText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#2A1B16',
  },
  resetRouteBtn: {
    backgroundColor: '#8B1E1E',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
  },
  resetRouteText: {
    color: '#FFF8E7',
    fontSize: 11,
    fontWeight: '700',
  },
  myLocationBtn: {
    position: 'absolute',
    right: 14,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#D6C8B4',
    elevation: 6,
  },
  myLocationText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  loadingText: {
    marginLeft: 8,
    fontSize: 12,
    color: '#333',
    fontWeight: '600',
  },
  previewCard: {
    position: 'absolute',
    left: 14,
    right: 14,
    bottom: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E8DCC4',
    elevation: 6,
  },
  previewImage: {
    width: 78,
    height: 78,
    borderRadius: 10,
    backgroundColor: '#EAE1D3',
  },
  previewBody: {
    flex: 1,
    marginLeft: 12,
  },
  previewCategory: {
    fontSize: 11,
    color: '#8B1E1E',
    fontWeight: '700',
  },
  previewTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2A1B16',
    marginTop: 2,
  },
  previewAddress: {
    fontSize: 12,
    color: '#7C6E65',
    marginTop: 2,
  },
  previewAction: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B1E1E',
    marginTop: 5,
  },
});
