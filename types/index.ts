export type ItemType = "book" | "movie" | "event";

export interface CulturalItem {
  id: string;
  type: ItemType;
  title: string;
  description: string;
  cover: string | null;
  year?: string;
  rating?: string | number;
  author?: string;
  venue?: string;
  date?: string;
  city?: string;
  categories?: string[];
  link?: string;
  aiScore?: number;
  aiReason?: string;
}

export interface UserProfile {
  interests: string[];
  avoid: string[];
  level: string;
  city: string;
  favoriteGenres?: string[];
}
