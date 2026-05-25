export interface Destination {
  id: number;
  name: string;
  description: string;
  image: string;
  tags: string[];
  youtubeVideoId: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;
  isAdmin?: boolean;
}

export interface TripPlan {
  id: string;
  destination: string;
  startDate: string;
  endDate: string;
  createdAt: string;
}
