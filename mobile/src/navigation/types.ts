import { CulturalArtifact, GeoCoordinates, HeritageSite } from '@prj-van-hoa/shared';
import { ItineraryPlan } from '../data/itineraryUtils';

export interface FestivalVideo {
  id: string;
  title: string;
}

export interface FestivalItem {
  id: string;
  name: string;
  date: string;
  location: string;
  description: string;
  image: string;
  schedule?: string[];
  meaning?: string;
  videos?: FestivalVideo[];
}

export type RootStackParamList = {
  MainTabs: undefined;
  TravelSearch: undefined;
  ArtifactDetail: {
    artifactId?: string;
    artifact?: CulturalArtifact;
    detectedName?: string;
    site?: HeritageSite;
    festival?: FestivalItem;
    hideAudio?: boolean;
  };
  ItineraryDetail: {
    plan: ItineraryPlan;
  };
  TripBuilder: {
    sites: HeritageSite[];
  };
  SmartRecommend: {
    sites?: HeritageSite[];
    initialRegion?: string;
  } | undefined;
  PlaceSearchDetail: {
    initialQuery: string;
    sites?: HeritageSite[];
  };
};

export type BottomTabParamList = {
  HomeTab: undefined;
  MapTab:
    | {
        routeSites?: HeritageSite[];
        focusRegion?: string;
        focusCenter?: GeoCoordinates;
      }
    | undefined;
  ScannerTab: undefined;
  AudioTourTab: undefined;
};
