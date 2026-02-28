export interface Review {
  id: number;
  userId: number;
  bookId: number;
  rating: number;
  comment: string;
  username: string;
  createdAt: string;
}

export interface ReviewDto {
  bookId: number;
  rating: number;
  comment: string;
}
