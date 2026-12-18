import { GeoCoordinates } from './site';

export type BudgetLevel = 'Tiết kiệm' | 'Trung bình' | 'Thoải mái';
export type CompanionType = 'Đi một mình' | 'Cặp đôi' | 'Nhóm bạn' | 'Gia đình';
export type TripDurationType = 'Nửa ngày' | '1 ngày' | '2 ngày 1 đêm';
export type MealSlotType = 'Sáng' | 'Trưa' | 'Chiều / Ăn vặt' | 'Tối' | 'Cà phê';

export interface TravelRecommendationRequest {
  region: string;
  interests: string[];
  foodPreferences: string[];
  budget: BudgetLevel;
  companion: CompanionType;
  duration: TripDurationType;
  note?: string;
}

export interface RecommendedTravelPlace {
  id: string;
  name: string;
  region: string;
  category: string;
  address: string;
  estimatedCost: string;
  bestTime: string;
  estimatedDuration: string;
  reason: string;
  highlights: string[];
  coordinates?: GeoCoordinates;
}

export interface RecommendedFoodPlace {
  id: string;
  name: string;
  region: string;
  dishSpecialty: string;
  mealType: MealSlotType;
  address: string;
  priceRange: string;
  openingHours: string;
  reason: string;
  tags: string[];
  coordinates?: GeoCoordinates;
}

export interface RecommendationTimelineItem {
  time: string;
  type: 'travel' | 'food';
  title: string;
  activity: string;
  estimatedCost: string;
}

export interface TravelRecommendationResponse {
  source: 'ai' | 'smart-fallback';
  summary: string;
  estimatedTotalBudget: string;
  travelPlaces: RecommendedTravelPlace[];
  foodPlaces: RecommendedFoodPlace[];
  suggestedTimeline: RecommendationTimelineItem[];
  tips: string[];
}

export interface RecommendationChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  didUpdatePlan?: boolean;
}

export interface RefineRecommendationRequest {
  originalRequest: TravelRecommendationRequest;
  currentRecommendation: TravelRecommendationResponse;
  userMessage: string;
  chatHistory?: Array<{
    role: 'user' | 'assistant';
    content: string;
  }>;
}

export interface RefineRecommendationResponse {
  source: 'ai' | 'smart-fallback';
  reply: string;
  didUpdatePlan: boolean;
  updatedRecommendation: TravelRecommendationResponse;
}

export interface PlaceSearchFoodSpot {
  name: string;
  dish: string;
  priceRange: string;
}

export interface AiPlaceSearchResult {
  source: 'ai' | 'smart-fallback';
  query: string;
  name: string;
  location: string;
  region: string;
  category: string;
  summary: string;
  historyAndCulture: string;
  bestTimeToVisit: string;
  openingHours: string;
  ticketPrice: string;
  estimatedDuration: string;
  highlights: string[];
  mustTryFoods: PlaceSearchFoodSpot[];
  travelTips: string[];
  coordinates?: GeoCoordinates;
}
