export interface NavigationItem {
  id: string;
  title: string;
  slug: string;
}

export interface Category {
  id: string;
  title: string;
  slug: string;
  parentId?: string;
  productCount?: number;
}

export interface Product {
  id: string;
  title: string;
  author?: string;
  price: number;
  currency: string;
  imageUrl: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  createdAt: string;
}

export interface ProductDetail extends Product {
  description: string;
  ratingsAvg?: number;
  reviewsCount?: number;
  reviews?: Review[];
  metadata?: {
    isbn?: string;
    publisher?: string;
    publicationDate?: string;
    [key: string]: any;
  };
  relatedProducts?: Product[];
}
