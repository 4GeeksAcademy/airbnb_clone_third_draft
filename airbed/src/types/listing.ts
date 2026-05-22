export interface Listing {
  id: string;
  title: string;
  type: 'entire_home' | 'private_room' | 'shared_room';
  city: string;
  state: string;
  guests: number;
  bedrooms: number;
  beds: number;
  baths: number;
  pricePerNight: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  host: {
    name: string;
    isSuperhost: boolean;
    yearsHosting: number;
    avatarUrl: string;
  };
  amenities: string[];
  isFeatured?: boolean;
  isRareFind?: boolean;
}
