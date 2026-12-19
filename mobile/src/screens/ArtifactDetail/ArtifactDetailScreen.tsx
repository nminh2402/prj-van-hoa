import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  Linking,
  FlatList,
  TextInput,
  Alert,
} from 'react-native';
import { Header } from '../../components/common/Header';
import { CustomButton } from '../../components/common/CustomButton';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { artifactApi } from '../../api/artifactApi';
import { siteApi } from '../../api/siteApi';
import { API_BASE_URL, apiClient } from '../../api/client';
import { CulturalArtifact, HeritageSite, SiteReview } from '@prj-van-hoa/shared';
import { FestivalItem } from '../../navigation/types';
import { getImageSource } from '../../assets/heritageImages';

interface FaqItem {
  q: string;
  a: string;
}

function getSiteFaqs(site: HeritageSite): FaqItem[] {
  const name = site.name.toLowerCase();
  const baseFaqs: FaqItem[] = [
    {
      q: 'Trang phục khi vào tham quan có yêu cầu gì không?',
      a: name.includes('lăng') || name.includes('chùa') || name.includes('văn miếu') || name.includes('đền')
        ? 'Vì đây là không gian di tích linh thiêng, bạn nên mặc trang phục lịch sự, kín đáo (tránh quần đùi ngắn, áo sát nách).'
        : 'Bạn nên chọn trang phục thoải mái, giày thể thao hoặc dép đế thấp để thuận tiện di chuyển và chụp ảnh.',
    },
    {
      q: 'Người lớn tuổi hoặc trẻ em có phải đi bộ nhiều không?',
      a: `Khuôn viên ${site.name} khá bằng phẳng, có nhiều bóng cây và ghế đá nghỉ chân. Thời gian tham quan trung bình khoảng ${site.estimatedDuration || '60-90 phút'}, rất phù hợp cho cả gia đình.`,
    },
    {
      q: 'Khung giờ nào tham quan đẹp và đỡ đông nhất?',
      a: `Bạn nên đi vào buổi sáng sớm ngay khi mở cửa (${site.openingHours || '08:00'}) hoặc khoảng 15:30 - 16:30 chiều để tránh nắng gắt và dễ chụp ảnh đẹp.`,
    },
    {
      q: 'Có chỗ gửi xe và được chụp ảnh bên trong không?',
      a: name.includes('lăng')
        ? 'Có bãi gửi xe tại cổng đường Ông Ích Khiêm / Hoàng Hoa Thám. Khu vực quảng trường được chụp ảnh thoải mái, riêng bên trong Lăng không được mang máy ảnh, điện thoại.'
        : 'Khu vực cổng di tích đều có bãi giữ xe máy và ô tô cho khách. Bạn có thể chụp ảnh lưu niệm tại các khu vực tham quan ngoài trời và phòng trưng bày (không bật đèn flash).',
    },
  ];
  return baseFaqs;
}

export const ArtifactDetailScreen = ({ route, navigation }: any) => {
  const {
    artifactId,
    artifact: initialArtifact,
    site: initialSite,
    festival: initialFestival,
    hideAudio,
  } = route.params || {};
  const [artifact, setArtifact] = useState<CulturalArtifact | null>(initialArtifact || null);
  const site: HeritageSite | null = initialSite || null;
  const festival: FestivalItem | null = initialFestival || null;
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [reviews, setReviews] = useState<SiteReview[]>(
    initialSite?.reviews || []
  );
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5.0);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [expandedFaqIdx, setExpandedFaqIdx] = useState<number | null>(0);
  const [customQuestion, setCustomQuestion] = useState('');
  const [qaHistory, setQaHistory] = useState<{ q: string; a: string }[]>([]);
  const [askingAi, setAskingAi] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAskQuestion = async () => {
    const q = customQuestion.trim();
    if (!q || !site || askingAi) return;
    setAskingAi(true);
    try {
      const res: any = await apiClient.post(
        '/ai/ask',
        {
          question: q,
          siteName: site.name,
          siteContext: `${site.description} ${site.architectureNote || ''}`,
        },
        { timeout: 25000 }
      );
      const answer = res?.data?.answer || 'Hiện chưa có câu trả lời phù hợp.';
      setQaHistory(prev => [{ q, a: answer }, ...prev]);
      setCustomQuestion('');
    } catch {
      Alert.alert('Lỗi kết nối', 'Không thể gửi câu hỏi lúc này, vui lòng thử lại.');
    } finally {
      setAskingAi(false);
    }
  };

  const handleAddReview = async () => {
    const comment = reviewComment.trim();
    if (!comment) {
      Alert.alert('Thiếu nội dung', 'Vui lòng nhập cảm nhận của bạn.');
      return;
    }
    if (submittingReview) return;

    const author = reviewAuthor.trim() || 'Khách tham quan';
    setSubmittingReview(true);
    try {
      if (site && !site.id.startsWith('site-')) {
        const res = await siteApi.addReview(site.id, {
          author,
          rating: reviewRating,
          comment,
        });
        if (res?.data?.reviews) {
          setReviews(res.data.reviews);
        }
      } else {
        const newReview: SiteReview = {
          id: `rev-${Date.now()}`,
          author,
          date: new Date().toISOString().slice(0, 10),
          rating: reviewRating,
          label: reviewRating >= 4.5 ? 'Hài lòng' : 'Tốt',
          comment,
        };
        setReviews(prev => [newReview, ...prev]);
      }
      setReviewAuthor('');
      setReviewComment('');
      setReviewRating(5.0);
      setShowReviewForm(false);
    } catch {
      // Fallback lưu tạm nếu mất kết nối
      const fallbackReview: SiteReview = {
        id: `rev-${Date.now()}`,
        author,
        date: new Date().toISOString().slice(0, 10),
        rating: reviewRating,
        label: reviewRating >= 4.5 ? 'Hài lòng' : 'Tốt',
        comment,
      };
      setReviews(prev => [fallbackReview, ...prev]);
      setReviewAuthor('');
      setReviewComment('');
      setReviewRating(5.0);
      setShowReviewForm(false);
    } finally {
      setSubmittingReview(false);
    }
  };

  const { isPlaying, currentTrack, play, togglePlay } = useAudioPlayer();

  useEffect(() => {
    if (!artifact && artifactId) {
      loadDetail(artifactId);
    }
  }, [artifactId]);

  useEffect(() => {
    if (site && !site.id.startsWith('site-')) {
      siteApi
        .getById(site.id)
        .then(res => {
          if (res?.data?.reviews) {
            setReviews(res.data.reviews);
          }
        })
        .catch(() => {});
    }
  }, [site]);

  const loadDetail = async (id: string) => {
    setLoading(true);
    try {
      const res = await artifactApi.getById(id);
      if (res?.data) {
        setArtifact(res.data);
      }
    } catch (e) {
      console.log('[ArtifactDetail] Lỗi tải chi tiết:', e);
    } finally {
      setLoading(false);
    }
  };

  const handlePlaySiteAudioGuide = () => {
    if (!site) return;
    const isThisSitePlaying =
      isPlaying && currentTrack?.title === site.name;
    if (isThisSitePlaying) {
      togglePlay();
      return;
    }
    const fallbackText = `${site.name}. ${site.description} ${site.architectureNote || ''}`;
    const url = `${API_BASE_URL}/audio/site?name=${encodeURIComponent(
      site.name
    )}&text=${encodeURIComponent(fallbackText)}`;
    play(site.name, url);
  };

  const handlePlayAudioGuide = () => {
    const trackTitle = artifact?.name || 'Trống Đồng Đông Sơn';
    if (isPlaying && currentTrack?.title === trackTitle) {
      togglePlay();
      return;
    }
    const narrationText = artifact
      ? `${artifact.name}. Niên đại ${artifact.epoch}. Xuất xứ ${artifact.originLocation}. ${artifact.description}`
      : 'Trống đồng Đông Sơn là hiện vật tiêu biểu cho nền văn minh nông nghiệp lúa nước rực rỡ của người Việt cổ.';
    const ttsUrl = `${API_BASE_URL}/audio/speak?text=${encodeURIComponent(
      narrationText
    )}`;
    play(trackTitle, ttsUrl);
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#8B1E1E" />
      </View>
    );
  }

  if (festival) {
    return (
      <View style={styles.container}>
        <Header
          title="Lễ Hội & Sự Kiện"
          onBack={() => navigation.goBack()}
        />

        <ScrollView contentContainerStyle={styles.scroll}>
          <Image source={getImageSource(festival.image)} style={styles.coverImage} />

          <View style={styles.body}>
            <Text style={styles.epochBadge}>{festival.date}</Text>
            <Text style={styles.title}>{festival.name}</Text>
            <Text style={styles.origin}>Địa điểm: {festival.location}</Text>

            <View style={styles.divider} />

            <Text style={styles.sectionHeading}>Giới thiệu lễ hội</Text>
            <Text style={styles.descText}>{festival.description}</Text>

            {festival.meaning && (
              <View style={{ marginTop: 12, backgroundColor: '#FAF7F2', padding: 12, borderRadius: 10, borderLeftWidth: 3, borderLeftColor: '#C8963E' }}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: '#8B1E1E', marginBottom: 4 }}>
                  Ý nghĩa văn hóa & truyền thống
                </Text>
                <Text style={{ fontSize: 13, lineHeight: 20, color: '#4A3B32' }}>
                  {festival.meaning}
                </Text>
              </View>
            )}

            {festival.schedule && festival.schedule.length > 0 && (
              <View style={{ marginTop: 16 }}>
                <Text style={styles.sectionHeading}>Lịch trình & Hoạt động nổi bật</Text>
                {festival.schedule.map((item, idx) => (
                  <View
                    key={idx}
                    style={{
                      flexDirection: 'row',
                      backgroundColor: '#FFFFFF',
                      padding: 12,
                      borderRadius: 10,
                      marginBottom: 8,
                      borderWidth: 1,
                      borderColor: '#EFE7DA',
                    }}
                  >
                    <Text style={{ fontSize: 13, marginRight: 8, color: '#8B1E1E', fontWeight: '800' }}>•</Text>
                    <Text style={{ flex: 1, fontSize: 13, lineHeight: 20, color: '#3B2C24' }}>
                      {item}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {festival.videos && festival.videos.length > 0 && (
              <View style={{ marginTop: 18 }}>
                <Text style={styles.sectionHeading}>Video tư liệu & Trải nghiệm</Text>

                {festival.videos.map(video => (
                  <TouchableOpacity
                    key={video.id}
                    activeOpacity={0.88}
                    onPress={() =>
                      Linking.openURL(`https://www.youtube.com/watch?v=${video.id}`).catch(() =>
                        Alert.alert('Không mở được video', 'Thiết bị chưa hỗ trợ mở liên kết YouTube lúc này.')
                      )
                    }
                    style={{
                      backgroundColor: '#FFFFFF',
                      borderRadius: 12,
                      marginBottom: 12,
                      overflow: 'hidden',
                      borderWidth: 1,
                      borderColor: '#EFE7DA',
                      elevation: 2,
                    }}
                  >
                    <View style={{ position: 'relative', height: 175, backgroundColor: '#1A1A1A' }}>
                      <Image
                        source={{ uri: `https://img.youtube.com/vi/${video.id}/hqdefault.jpg` }}
                        style={{ width: '100%', height: '100%' }}
                        resizeMode="cover"
                      />
                      <View
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          backgroundColor: 'rgba(0,0,0,0.28)',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <View
                          style={{
                            backgroundColor: 'rgba(139, 30, 30, 0.92)',
                            paddingHorizontal: 16,
                            paddingVertical: 9,
                            borderRadius: 24,
                            borderWidth: 1.5,
                            borderColor: '#FFF8E7',
                          }}
                        >
                          <Text style={{ color: '#FFF8E7', fontSize: 13, fontWeight: '800' }}>
                            ▶ Xem trên YouTube
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View style={{ padding: 12 }}>
                      <Text style={{ fontSize: 14, fontWeight: '700', color: '#2A1B16' }} numberOfLines={2}>
                        {video.title}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </ScrollView>
      </View>
    );
  }

  if (site) {
    const isAiSearchedSite = site.id.startsWith('ai-search-') || !site.coverImage;
    const photos = isAiSearchedSite
      ? []
      : site.gallery?.length
        ? site.gallery
        : [site.coverImage];
    const currentPhoto = photos[activePhotoIndex] || site.coverImage;

    return (
      <View style={styles.container}>
        <Header
          title="Khám Phá Di Tích"
          onBack={() => navigation.goBack()}
        />

        <ScrollView contentContainerStyle={styles.scroll}>
          {!isAiSearchedSite && (
            <View style={{ position: 'relative' }}>
              <Image source={getImageSource(currentPhoto)} style={styles.coverImage} />
              {photos.length > 1 && (
                <View style={{ position: 'absolute', right: 12, bottom: 28, backgroundColor: 'rgba(0,0,0,0.6)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 }}>
                  <Text style={{ color: '#FFF', fontSize: 12, fontWeight: '700' }}>
                    {activePhotoIndex + 1} / {photos.length}
                  </Text>
                </View>
              )}
            </View>
          )}

          <View style={[styles.body, isAiSearchedSite && styles.bodyNoImage]}>
            {photos.length > 1 && (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={{ flexGrow: 0, marginBottom: 14 }}
                contentContainerStyle={{ gap: 10, alignItems: 'center' }}
              >
                {photos.map((uri, idx) => (
                  <TouchableOpacity
                    key={idx}
                    onPress={() => setActivePhotoIndex(idx)}
                    activeOpacity={0.85}
                    style={{
                      width: 82,
                      height: 60,
                      borderRadius: 10,
                      overflow: 'hidden',
                      borderWidth: 2,
                      borderColor: activePhotoIndex === idx ? '#8B1E1E' : '#E5DDD0',
                      backgroundColor: '#EAE1D3',
                    }}
                  >
                    <Image
                      source={getImageSource(uri)}
                      style={{ width: '100%', height: '100%' }}
                      resizeMode="cover"
                    />
                  </TouchableOpacity>
                ))}
              </ScrollView>
            )}
            {site.category && (
              <Text style={styles.epochBadge}>
                {site.category}{site.region ? ` • ${site.region}` : ''}
              </Text>
            )}
            <Text style={styles.title}>{site.name}</Text>
            <Text style={styles.origin}>Địa chỉ: {site.address}</Text>

            {/* Nút Nghe Thuyết minh Di tích */}
            <View style={styles.audioSection}>
              <CustomButton
                title={
                  isPlaying && currentTrack?.title === site.name
                    ? 'Tạm dừng Thuyết minh Di tích'
                    : 'Nghe Thuyết minh Di tích'
                }
                variant="secondary"
                onPress={handlePlaySiteAudioGuide}
              />
            </View>

            <View style={styles.divider} />

            <Text style={{ fontSize: 16, fontWeight: '700', color: '#2A1B16', marginBottom: 6 }}>
              Giới thiệu & Giá trị Lịch sử
            </Text>
            <Text style={{ fontSize: 14, lineHeight: 22, color: '#4A3B32' }}>
              {site.description}
            </Text>

            {site.architectureNote && (
              <View style={{ marginTop: 12, backgroundColor: '#FAF7F2', padding: 12, borderRadius: 10, borderLeftWidth: 3, borderLeftColor: '#C8963E' }}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: '#8B1E1E', marginBottom: 4 }}>
                  Kiến trúc đặc sắc
                </Text>
                <Text style={{ fontSize: 13, lineHeight: 20, color: '#4A3B32' }}>
                  {site.architectureNote}
                </Text>
              </View>
            )}

            {site.interestingFacts && site.interestingFacts.length > 0 && (
              <View style={{ marginTop: 16 }}>
                <Text style={{ fontSize: 16, fontWeight: '700', color: '#2A1B16', marginBottom: 8 }}>
                  Những điều thú vị nổi bật
                </Text>
                {site.interestingFacts.map((fact, idx) => (
                  <View
                    key={idx}
                    style={{
                      flexDirection: 'row',
                      backgroundColor: '#FFFFFF',
                      padding: 12,
                      borderRadius: 10,
                      marginBottom: 8,
                      borderWidth: 1,
                      borderColor: '#EFE7DA',
                    }}
                  >
                    <Text style={{ fontSize: 14, marginRight: 8, color: '#8B1E1E', fontWeight: '700' }}>•</Text>
                    <Text style={{ flex: 1, fontSize: 13, lineHeight: 20, color: '#3B2C24' }}>
                      {fact}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            <View style={styles.divider} />
            <Text style={{ fontSize: 14, fontWeight: '700', color: '#2A1B16', marginBottom: 8 }}>
              Thông tin tham quan
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {site.openingHours && (
                <View style={{ backgroundColor: '#F3EFEA', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 }}>
                  <Text style={{ fontSize: 12, color: '#4A3B32', fontWeight: '600' }}>
                    Giờ mở cửa: {site.openingHours}
                  </Text>
                </View>
              )}
              {site.estimatedDuration && (
                <View style={{ backgroundColor: '#F3EFEA', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8 }}>
                  <Text style={{ fontSize: 12, color: '#4A3B32', fontWeight: '600' }}>
                    Thời lượng gợi ý: {site.estimatedDuration}
                  </Text>
                </View>
              )}
              {site.ticketPrice && (
                <View style={{ backgroundColor: '#FFF3E0', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, borderWidth: 1, borderColor: '#F3D19C' }}>
                  <Text style={{ fontSize: 12, fontWeight: '700', color: '#8B1E1E' }}>
                    Vé tham quan: {site.ticketPrice}
                  </Text>
                </View>
              )}
            </View>

            <View style={styles.divider} />

            {/* Đánh giá từ khách tham quan Việt Nam */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <Text style={{ fontSize: 16, fontWeight: '700', color: '#2A1B16' }}>
                Đánh giá từ du khách ({reviews.length})
              </Text>
              <TouchableOpacity onPress={() => setShowReviewForm(prev => !prev)}>
                <Text style={{ fontSize: 13, fontWeight: '700', color: '#8B1E1E' }}>
                  {showReviewForm ? 'Đóng' : '+ Viết đánh giá'}
                </Text>
              </TouchableOpacity>
            </View>

            {showReviewForm && (
              <View style={styles.reviewForm}>
                <TextInput
                  placeholder="Tên của bạn (vd: Minh Quân)"
                  placeholderTextColor="#9A8C82"
                  value={reviewAuthor}
                  onChangeText={setReviewAuthor}
                  style={styles.reviewInput}
                />
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <Text style={{ fontSize: 12, color: '#4A3B32', fontWeight: '600' }}>Điểm:</Text>
                  {[5.0, 4.5, 4.0, 3.0].map(score => (
                    <TouchableOpacity
                      key={score}
                      onPress={() => setReviewRating(score)}
                      style={[
                        styles.scoreChip,
                        reviewRating === score && styles.scoreChipActive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.scoreChipText,
                          reviewRating === score && styles.scoreChipTextActive,
                        ]}
                      >
                        {score.toFixed(1)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
                <TextInput
                  placeholder="Chia sẻ trải nghiệm thực tế của bạn tại đây..."
                  placeholderTextColor="#9A8C82"
                  value={reviewComment}
                  onChangeText={setReviewComment}
                  multiline
                  numberOfLines={3}
                  style={[styles.reviewInput, { height: 74, textAlignVertical: 'top' }]}
                />
                <TouchableOpacity
                  style={[styles.submitReviewBtn, submittingReview && { opacity: 0.6 }]}
                  onPress={handleAddReview}
                  disabled={submittingReview}
                >
                  <Text style={styles.submitReviewText}>
                    {submittingReview ? 'Đang lưu...' : 'Gửi đánh giá'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {reviews.length === 0 ? (
              <View style={{ backgroundColor: '#FFFFFF', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#EAE2D6', alignItems: 'center' }}>
                <Text style={{ fontSize: 13, color: '#7C6E65', textAlign: 'center' }}>
                  Chưa có đánh giá nào cho địa điểm này. Hãy bấm "+ Viết đánh giá" để chia sẻ cảm nhận đầu tiên!
                </Text>
              </View>
            ) : (
              <FlatList
                data={reviews}
                keyExtractor={item => item.id}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 12, paddingVertical: 4 }}
                renderItem={({ item }) => (
                  <View style={styles.reviewCard}>
                    <View style={styles.reviewHeader}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.reviewAuthor} numberOfLines={1}>
                          {item.author}
                        </Text>
                        <Text style={styles.reviewDate}>{item.date}</Text>
                      </View>
                      <View style={styles.reviewScoreRow}>
                        <Text style={styles.reviewLabel}>{item.label || 'Hài lòng'}</Text>
                        <View style={styles.reviewBadge}>
                          <Text style={styles.reviewBadgeText}>{item.rating.toFixed(1)}</Text>
                        </View>
                      </View>
                    </View>

                    <Text style={styles.reviewComment} numberOfLines={4}>
                      {item.comment}
                    </Text>

                    <View style={styles.reviewFooter}>
                      <Image
                        source={getImageSource(site.coverImage)}
                        style={styles.reviewSiteThumb}
                      />
                      <Text style={styles.reviewSiteName} numberOfLines={1}>
                        {site.name}
                      </Text>
                    </View>
                  </View>
                )}
              />
            )}

            <View style={styles.divider} />

            {/* Bạn muốn biết gì? (FAQ tương tác) */}
            <View style={styles.faqHeaderRow}>
              <View style={styles.faqAccentBar} />
              <Text style={styles.faqSectionTitle}>Bạn muốn biết gì?</Text>
            </View>

            <View style={styles.faqList}>
              {getSiteFaqs(site).map((item, idx) => {
                const isOpen = expandedFaqIdx === idx;
                return (
                  <View key={idx} style={styles.faqItemWrapper}>
                    <TouchableOpacity
                      style={[styles.faqPill, isOpen && styles.faqPillActive]}
                      activeOpacity={0.85}
                      onPress={() => setExpandedFaqIdx(isOpen ? null : idx)}
                    >
                      <Text style={styles.faqQuestionText}>{item.q}</Text>
                    </TouchableOpacity>
                    {isOpen && (
                      <View style={styles.faqAnswerBox}>
                        <Text style={styles.faqAnswerText}>{item.a}</Text>
                      </View>
                    )}
                  </View>
                );
              })}
            </View>

            {/* Đặt câu hỏi chuyên sâu */}
            <View style={styles.askBox}>
              <Text style={styles.askTitle}>Đặt câu hỏi chuyên sâu về {site.name}</Text>
              <View style={styles.askInputRow}>
                <TextInput
                  placeholder="Ví dụ: Kiến trúc nơi đây có gì đặc biệt?"
                  placeholderTextColor="#9A8C82"
                  value={customQuestion}
                  onChangeText={setCustomQuestion}
                  style={styles.askInput}
                />
                <TouchableOpacity
                  style={[styles.askBtn, askingAi && { opacity: 0.6 }]}
                  onPress={handleAskQuestion}
                  disabled={askingAi}
                >
                  <Text style={styles.askBtnText}>
                    {askingAi ? 'Đang tìm...' : 'Hỏi'}
                  </Text>
                </TouchableOpacity>
              </View>

              {qaHistory.map((qa, idx) => (
                <View key={idx} style={styles.qaAnswerCard}>
                  <Text style={styles.qaQuestion}>Hỏi: {qa.q}</Text>
                  <Text style={styles.qaAnswer}>{qa.a}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </View>
    );
  }

  const current = artifact || {
    id: 'demo',
    name: 'Trống Đồng Đông Sơn',
    category: 'Đồ đồng Văn hóa Đông Sơn',
    epoch: 'Thế kỷ VII TCN - Thế kỷ I SCN',
    originLocation: 'Lưu vực sông Hồng, Việt Nam',
    description:
      'Trống đồng Đông Sơn là hiện vật tiêu biểu cho nền văn minh nông nghiệp lúa nước rực rỡ của người Việt cổ. Mặt trống đúc nổi hình ngôi sao nhiều cánh ở trung tâm tượng trưng cho mặt trời, bao quanh là các vành hoa văn hình chim Lạc bay, cảnh giã gạo, múa vũ trang và thuyền chiến.',
    images: ['https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?auto=format&fit=crop&w=600&q=80'],
  };

  return (
    <View style={styles.container}>
      <Header
        title="Thông Tin Hiện Vật"
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.scroll}>
        <Image source={getImageSource(current.images[0])} style={styles.coverImage} />

        <View style={styles.body}>
          <Text style={styles.epochBadge}>{current.epoch}</Text>
          <Text style={styles.title}>{current.name}</Text>
          <Text style={styles.category}>{current.category}</Text>
          <Text style={styles.origin}>Xuất xứ: {current.originLocation}</Text>

          {/* Nút Thuyết minh Audio Guide */}
          {!hideAudio && (
            <View style={styles.audioSection}>
              <CustomButton
                title={
                  isPlaying && currentTrack?.title === current.name
                    ? 'Tạm dừng Thuyết minh'
                    : 'Nghe Thuyết minh Tự động'
                }
                variant="secondary"
                onPress={handlePlayAudioGuide}
              />
            </View>
          )}

          <View style={styles.divider} />

          <Text style={styles.sectionHeading}>Ý nghĩa Lịch sử & Hoa văn</Text>
          <Text style={styles.descText}>{current.description}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7F2',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scroll: {
    paddingBottom: 30,
  },
  coverImage: {
    width: '100%',
    height: 260,
    backgroundColor: '#EAE1D3',
  },
  body: {
    padding: 20,
    backgroundColor: '#FAF7F2',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: -20,
  },
  bodyNoImage: {
    marginTop: 0,
    borderTopLeftRadius: 0,
    borderTopRightRadius: 0,
  },
  epochBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#8B1E1E',
    color: '#FFF8E7',
    fontSize: 11,
    fontWeight: '700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#2A1B16',
    marginTop: 10,
  },
  category: {
    fontSize: 14,
    color: '#7C6E65',
    marginTop: 6,
    fontWeight: '600',
  },
  origin: {
    fontSize: 13,
    color: '#4A3B32',
    marginTop: 4,
  },
  audioSection: {
    marginTop: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#E8DCC4',
    marginVertical: 18,
  },
  sectionHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2A1B16',
    marginBottom: 8,
  },
  descText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#4A3B32',
  },
  reviewForm: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8DCC4',
  },
  reviewInput: {
    borderWidth: 1,
    borderColor: '#E5DDD0',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 13,
    color: '#2A1B16',
    backgroundColor: '#FAF7F2',
    marginBottom: 8,
  },
  scoreChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#D6C8B4',
    backgroundColor: '#FFFFFF',
  },
  scoreChipActive: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
  },
  scoreChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4A3B32',
  },
  scoreChipTextActive: {
    color: '#FFFFFF',
  },
  submitReviewBtn: {
    backgroundColor: '#8B1E1E',
    paddingVertical: 9,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitReviewText: {
    color: '#FFF8E7',
    fontSize: 13,
    fontWeight: '700',
  },
  reviewCard: {
    width: 265,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EAE2D6',
    elevation: 2,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  reviewAuthor: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2A1B16',
  },
  reviewDate: {
    fontSize: 11,
    color: '#8E827A',
    marginTop: 1,
  },
  reviewScoreRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  reviewLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4F46E5',
  },
  reviewBadge: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  reviewBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
  },
  reviewComment: {
    fontSize: 12.5,
    lineHeight: 19,
    color: '#3B2C24',
    minHeight: 76,
  },
  reviewFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F6F4F0',
    padding: 6,
    borderRadius: 8,
    marginTop: 10,
  },
  reviewSiteThumb: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: '#EAE1D3',
  },
  reviewSiteName: {
    flex: 1,
    marginLeft: 8,
    fontSize: 11,
    fontWeight: '600',
    color: '#4A3B32',
  },
  faqHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  faqAccentBar: {
    width: 4,
    height: 18,
    borderRadius: 2,
    backgroundColor: '#8B1E1E',
    marginRight: 8,
  },
  faqSectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#2A1B16',
  },
  faqList: {
    gap: 10,
  },
  faqItemWrapper: {},
  faqPill: {
    backgroundColor: '#EDF2F8',
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
  },
  faqPillActive: {
    backgroundColor: '#E2EBF6',
    borderBottomLeftRadius: 4,
    borderBottomRightRadius: 4,
  },
  faqQuestionText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1F2937',
    lineHeight: 19,
  },
  faqAnswerBox: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: '#E2EBF6',
  },
  faqAnswerText: {
    fontSize: 13,
    lineHeight: 20,
    color: '#4A3B32',
  },
  askBox: {
    marginTop: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E5DDD0',
  },
  askTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2A1B16',
    marginBottom: 8,
  },
  askInputRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  askInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5DDD0',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 13,
    color: '#2A1B16',
    backgroundColor: '#FAF7F2',
  },
  askBtn: {
    backgroundColor: '#8B1E1E',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
  },
  askBtnText: {
    color: '#FFF8E7',
    fontSize: 13,
    fontWeight: '700',
  },
  qaAnswerCard: {
    marginTop: 10,
    backgroundColor: '#FAF7F2',
    padding: 10,
    borderRadius: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#8B1E1E',
  },
  qaQuestion: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B1E1E',
    marginBottom: 4,
  },
  qaAnswer: {
    fontSize: 13,
    lineHeight: 20,
    color: '#3B2C24',
  },
});
