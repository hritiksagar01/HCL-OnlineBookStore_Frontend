export interface Order {
  id: number;
  userId: number;
  totalAmount: number;
  status: string;
  orderDate: string;
  items: OrderItem[];
}

export interface OrderItem {
  id: number;
  orderId: number;
  bookId: number;
  bookTitle: string;
  quantity: number;
  price: number;
}
