import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from './axiosClient';
import type { PagedResult, ProductDto, UpdateProductRequest } from './types';

// --------------------
// GET paged products
// --------------------
export const useProducts = (page = 1, pageSize = 20, search = '') => {
  return useQuery<PagedResult<ProductDto>, Error>({
    queryKey: ['products', page, pageSize, search],
    queryFn: async () => {
      const { data } = await api.get<PagedResult<ProductDto>>(
        `/products?pageIndex=${page}&pageSize=${pageSize}&search=${encodeURIComponent(search)}`
      );
      return data;
    },
  });
};

// --------------------
// GET product by ID
// --------------------
export const useProduct = (id: string) => {
  return useQuery<ProductDto, Error>({
    queryKey: ['product', id],
    queryFn: async () => {
      const { data } = await api.get<ProductDto>(`/products/${id}`);
      return data;
    },
    enabled: !!id, // only run if id is not empty
  });
};

// --------------------
// CREATE product
// --------------------
export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation<ProductDto, Error, UpdateProductRequest>({
    mutationFn: async (product) => {
      const formData = new FormData();
      formData.append('name', product.name);
      formData.append('sku', product.sku);
      formData.append('categoryId', product.categoryId);
      formData.append('price', product.price.toString());
      formData.append('stockQuantity', product.stockQuantity.toString());

      if (product.image) {
        formData.append('image', product.image);
      }

      const { data } = await api.post<ProductDto>('/products', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
  });
};

export const useUpdateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation<ProductDto, Error, UpdateProductRequest>({
    mutationFn: async (product) => {
      const formData = new FormData();
      
      if (product.productId) {
        formData.append('productId', product.productId);
      }
      
      formData.append('name', product.name);
      formData.append('sku', product.sku);
      formData.append('categoryId', product.categoryId);
      formData.append('price', product.price.toString());
      formData.append('stockQuantity', product.stockQuantity.toString());

      if (product.image) {
        formData.append('image', product.image);
      }

      const { data } = await api.put<ProductDto>('/products', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      return data;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['products'] }),
  });
};

// --------------------
// UPDATE product price
// --------------------
export const useUpdatePrice = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation<ProductDto, Error, number>({
    mutationFn: async (price: number) => {
      const { data } = await api.patch<ProductDto>(`/products/${id}/price`, { price });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product', id] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
};

// --------------------
// UPDATE product stock
// --------------------
export const useUpdateStock = (id: string) => {
  const queryClient = useQueryClient();

  return useMutation<ProductDto, Error, number>({
    mutationFn: async (quantity: number) => {
      const { data } = await api.patch<ProductDto>(`/products/${id}/stock`, { quantity });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product', id] });
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
};

// --------------------
// Delete product
// --------------------
export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: async (id: string) => {
      await api.delete(`/products/${id}`);
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      queryClient.invalidateQueries({ queryKey: ['product', id] });
    },
  });
};
