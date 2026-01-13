import { api } from './api';
import { NavigationItem, Category, Product, ProductDetail } from '../types/index';

export const fetchNavigation = async (): Promise<NavigationItem[]> => {
  const { data } = await api.get('/navigation');
  return data;
};

export const fetchCategories = async (slug: string): Promise<Category[]> => {
  const { data } = await api.get(`/categories/${slug}`);
  return data;
};

export const fetchProducts = async (category: string, page = 1) => {
  const { data } = await api.get('/products', {
    params: { category, page },
  });
  return data;
};

export const fetchProductDetail = async (id: string): Promise<ProductDetail> => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};
