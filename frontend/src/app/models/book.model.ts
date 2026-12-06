export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string;
  category: string;
  totalQuantity: number;
  availableQuantity: number;
  description?: string;
  publisher?: string;
  publicationYear?: number;
  createdAt?: string;
  updatedAt?: string;
}
