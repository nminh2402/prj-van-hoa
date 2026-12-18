import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Linking,
  Image,
} from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { Camera, useCameraDevice } from 'react-native-vision-camera';
import { Header } from '../../components/common/Header';
import { CameraOverlay } from '../../components/camera/CameraOverlay';
import { useCameraPermission } from '../../hooks/useCameraPermission';
import { aiApi } from '../../api/aiApi';
import { DetectionResult } from '@prj-van-hoa/shared';

export const ScannerScreen = ({ navigation }: any) => {
  const { hasPermission, requestPermission } = useCameraPermission();
  const isFocused = useIsFocused();
  const device = useCameraDevice('back');
  const cameraRef = useRef<Camera>(null);

  const [isScanning, setIsScanning] = useState(false);
  const [detections, setDetections] = useState<DetectionResult[]>([]);
  const [scanResult, setScanResult] = useState<{
    photoUri: string;
    detection: DetectionResult & { summary?: string };
  } | null>(null);

  const handleCaptureAndDetect = async () => {
    if (!cameraRef.current) return;

    let capturedPhotoUri = '';
    try {
      setIsScanning(true);
      setScanResult(null);
      const photo = await cameraRef.current.takePhoto({
        enableShutterSound: false,
      });

      capturedPhotoUri = `file://${photo.path}`;
      // Gọi API xử lý nhận diện ảnh
      const result: any = await aiApi.detectArtifact(capturedPhotoUri);
      const detectedList: any[] =
        result?.data?.detections || result?.detections || [];

      if (detectedList.length > 0) {
        setDetections(detectedList);
        setScanResult({
          photoUri: capturedPhotoUri,
          detection: detectedList[0],
        });
      } else {
        Alert.alert('Chưa nhận diện được', 'Không tìm thấy đối tượng phù hợp. Hãy thử đổi góc chụp và đủ ánh sáng.');
      }
    } catch (error: any) {
      console.log('[Scanner] Lỗi quét camera:', error);
      Alert.alert('Thông báo', 'Không thể kết nối đến máy chủ nhận diện AI. Đang hiển thị kết quả giả lập mẫu.');
      const fallbackDetection = {
        label: 'TRONG_DONG_DONG_SON',
        displayName: 'Trống Đồng Đông Sơn',
        confidence: 0.94,
        bbox: { x: 50, y: 100, width: 300, height: 300 },
        summary: 'Bảo vật tiêu biểu cho văn minh lúa nước Đông Sơn với họa tiết mặt trời và chim Lạc đặc trưng.',
      };
      setDetections([fallbackDetection]);
      if (capturedPhotoUri) {
        setScanResult({
          photoUri: capturedPhotoUri,
          detection: fallbackDetection,
        });
      }
    } finally {
      setIsScanning(false);
    }
  };

  if (hasPermission === null) {
    return (
      <View style={styles.container}>
        <Header
          title="Tra Cứu Hiện Vật"
          subtitle="Chụp ảnh hiện vật để xem thông tin chi tiết"
        />
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#8B1E1E" />
          <Text style={[styles.errorText, { marginTop: 12 }]}>
            Đang kiểm tra quyền truy cập Camera...
          </Text>
        </View>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Header
          title="Tra Cứu Hiện Vật"
          subtitle="Chụp ảnh hiện vật để xem thông tin chi tiết"
        />
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>
            Ứng dụng cần quyền truy cập Camera để chụp và tra cứu hiện vật.
          </Text>
          <TouchableOpacity
            style={{
              marginTop: 16,
              backgroundColor: '#8B1E1E',
              paddingHorizontal: 18,
              paddingVertical: 10,
              borderRadius: 10,
            }}
            onPress={requestPermission}
          >
            <Text style={{ color: '#FFF8E7', fontWeight: '700', fontSize: 13 }}>
              Cấp quyền Camera
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{ marginTop: 10, padding: 8 }}
            onPress={() => Linking.openSettings()}
          >
            <Text style={{ color: '#1D4ED8', fontWeight: '600', fontSize: 12 }}>
              Mở Cài đặt ứng dụng
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title="Tra Cứu Hiện Vật"
        subtitle="Chụp ảnh hiện vật để xem thông tin chi tiết"
      />

      <View style={styles.cameraBox}>
        {hasPermission === true && device ? (
          <Camera
            ref={cameraRef}
            style={StyleSheet.absoluteFill}
            device={device}
            isActive={isFocused}
            photo={true}
            photoQualityBalance="speed"
          />
        ) : (
          <View style={styles.noCameraView}>
            <Text style={styles.noCameraText}>Không tìm thấy Camera trên thiết bị</Text>
          </View>
        )}

        <CameraOverlay detections={detections} isScanning={isScanning} />

        {/* Thẻ kết quả nhận diện tùy biến */}
        {scanResult && (
          <View style={styles.resultCard}>
            <View style={styles.resultHeader}>
              <Image
                source={{ uri: scanResult.photoUri }}
                style={styles.resultThumb}
              />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <View style={styles.resultBadge}>
                  <Text style={styles.resultBadgeText}>
                    Độ tin cậy {(scanResult.detection.confidence * 100).toFixed(0)}%
                  </Text>
                </View>
                <Text style={styles.resultTitle} numberOfLines={2}>
                  {scanResult.detection.displayName}
                </Text>
              </View>
            </View>

            {scanResult.detection.summary && (
              <Text style={styles.resultSummary} numberOfLines={3}>
                {scanResult.detection.summary}
              </Text>
            )}

            <View style={styles.resultActions}>
              <TouchableOpacity
                style={styles.retryBtn}
                onPress={() => {
                  setScanResult(null);
                  setDetections([]);
                }}
              >
                <Text style={styles.retryBtnText}>Chụp lại</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.detailBtn}
                onPress={() => {
                  const d = scanResult.detection;
                  const uri = scanResult.photoUri;
                  setScanResult(null);
                  if (d.artifactId) {
                    navigation.navigate('ArtifactDetail', {
                      artifactId: d.artifactId,
                      detectedName: d.displayName,
                      hideAudio: true,
                    });
                  } else {
                    navigation.navigate('ArtifactDetail', {
                      hideAudio: true,
                      artifact: {
                        id: `scan-${Date.now()}`,
                        name: d.displayName,
                        code: d.label || 'SCANNED_ITEM',
                        category: 'Tra cứu qua ảnh',
                        epoch: 'Tư liệu văn hóa',
                        originLocation: 'Việt Nam',
                        description:
                          d.summary ||
                          'Đối tượng được nhận diện trực tiếp từ camera.',
                        images: [uri],
                      },
                    });
                  }
                }}
              >
                <Text style={styles.detailBtnText}>Xem chi tiết →</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Nút chụp ảnh quét */}
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.captureButton, isScanning && styles.captureButtonDisabled]}
            onPress={handleCaptureAndDetect}
            disabled={isScanning}
          >
            {isScanning ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <View style={styles.innerCaptureCircle} />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  cameraBox: {
    flex: 1,
    position: 'relative',
    justifyContent: 'flex-end',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FAF7F2',
  },
  errorText: {
    color: '#8B1E1E',
    fontSize: 16,
    textAlign: 'center',
    fontWeight: '600',
  },
  noCameraView: {
    flex: 1,
    backgroundColor: '#1E1B18',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noCameraIcon: {
    fontSize: 50,
  },
  noCameraText: {
    color: '#E0C9A6',
    marginTop: 12,
    fontSize: 14,
  },
  actionRow: {
    alignItems: 'center',
    paddingBottom: 40,
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingTop: 16,
  },
  captureButton: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 4,
    borderColor: '#C8963E',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  captureButtonDisabled: {
    opacity: 0.6,
  },
  innerCaptureCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FFF8E7',
  },
  resultCard: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 112,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    borderWidth: 1.5,
    borderColor: '#C8963E',
    elevation: 10,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resultThumb: {
    width: 60,
    height: 60,
    borderRadius: 10,
    backgroundColor: '#EAE1D3',
  },
  resultBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginBottom: 4,
  },
  resultBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#2E7D32',
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2A1B16',
  },
  resultSummary: {
    fontSize: 12.5,
    lineHeight: 18,
    color: '#4A3B32',
    marginTop: 10,
  },
  resultActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 12,
  },
  retryBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D6C8B4',
    alignItems: 'center',
    backgroundColor: '#FAF7F2',
  },
  retryBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#4A3B32',
  },
  detailBtn: {
    flex: 1.4,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#8B1E1E',
    alignItems: 'center',
  },
  detailBtnText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFF8E7',
  },
});
