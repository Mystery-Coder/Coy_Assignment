export interface Profile {
  id: number;
  name: string;
  age: number;
  photo: string;
  bio: string;
  city: string;
  college: string | null;
  interests: string[]; // actual array — no longer JSON-encoded string
}

export type SwipeDirection = "like" | "pass";

export interface SwipeResponse {
  matched: boolean;
  matchedProfile: Profile | null;
}

export interface FeedResponse {
  profiles: Profile[];
}

export interface MatchesResponse {
  matches: Profile[];
}
