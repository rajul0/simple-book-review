import { Review } from './review.model';

export interface Book {
  id: string;
  name: string;
  image?: string;
  year: number;
  reviews: Review[];
}
