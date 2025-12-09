export interface ProductDto {
  id: string;
  name: string;
  sku: string;
  categoryId: string;
  price: number;
  stockQuantity: number;
  imageUrl: string
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  pageIndex: number;
  pageSize: number;
  hasNext: boolean;
}

export interface CreateProductRequest {
  name: string;
  sku: string;
  categoryId: string;
  price: number;
  stockQuantity: number;
  image?: File | null | undefined;
}

export interface UpdateProductRequest {
  productId?: string;
  name: string;
  sku: string;
  categoryId: string;
  price: number;
  stockQuantity: number;
  image?: File | null | undefined;
}
