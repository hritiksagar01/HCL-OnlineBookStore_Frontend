export interface CartItem {
  id: number;
  userId: number;
  bookId: number;
  bookTitle: string;
  bookPrice: number;
  bookCoverImageUrl: string;
  quantity: number;
}

export interface CartItemDto {
  bookId: number;
  quantity: number;
}
