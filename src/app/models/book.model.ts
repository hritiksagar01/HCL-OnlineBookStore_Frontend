export interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  description: string;
  coverImageUrl: string;
  category: string;
  stock: number;
  averageRating?: number;
}

export interface BookDto {
  title: string;
  author: string;
  price: number;
  description: string;
  coverImageUrl: string;
  category: string;
  stock: number;
}
