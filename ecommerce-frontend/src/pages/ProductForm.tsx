import React, { useEffect, useState } from 'react';
import { useForm, Controller} from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate, useParams } from 'react-router-dom';
import { useCreateProduct, useProduct, useUpdateProduct } from '../api/productApi';
import type {UpdateProductRequest } from '../api/types';
import {
  TextField,
  Button,
  Stack,
  Typography,
  Paper,
  Avatar,
  CircularProgress
} from '@mui/material';

const schema = yup.object({
  name: yup.string().required('Name is required'),
  sku: yup.string().required('SKU is required'),
  categoryId: yup.string().required('Category is required'),
  price: yup.number().required('Price is required').positive(),
  stockQuantity: yup.number().required('Stock is required').min(0),
  image: yup
    .mixed<File>()
    .nullable()
    .optional(),
}).required();

const DEFAULT_IMAGE = '/default-product.png';

const ProductForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const { data: product } = useProduct(id!);
  const createProductMutation = useCreateProduct();
  const updateProductMutation = useUpdateProduct();

  const { control, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      sku: '',
      categoryId: '',
      price: 0,
      stockQuantity: 0,
      image: undefined
    }
  } as const);

  const [preview, setPreview] = useState<string>(DEFAULT_IMAGE);

  useEffect(() => {
    if (product && isEditMode) {
      reset({
        name: product.name,
        sku: product.sku,
        categoryId: product.categoryId,
        price: product.price,
        stockQuantity: product.stockQuantity,
        image: undefined
      });
      setPreview(product.imageUrl || DEFAULT_IMAGE);
    }
  }, [product, isEditMode, reset]);

const onSubmit = async (data: UpdateProductRequest) => {
  try {
     if (isEditMode && id) {
          data.productId = id;
        await updateProductMutation.mutateAsync(data);
      } else {
        await createProductMutation.mutateAsync(data);
      }

    navigate('/');
  } catch (error) {
    console.error('Error creating/updating product:', error);
  }
};

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, onChange: any) => {
    const file = e.target.files?.[0];
    if (file) {
      onChange(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <Paper sx={{ p: 4, maxWidth: 500, mx: 'auto' }}>
      <Typography variant="h5" mb={2}>
        {isEditMode ? 'Edit Product' : 'Add Product'}
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          {/* Image preview */}
          <Controller
            name="image"
            control={control}
            render={({ field }) => (
              <Stack spacing={1} alignItems="center">
                <Avatar
                  src={preview}
                  variant="rounded"
                  sx={{ width: 120, height: 120 }}
                />
                <Button
                  variant="contained"
                  component="label"
                >
                  Upload Image
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, field.onChange)}
                  />
                </Button>
              </Stack>
            )}
          />

          {/* Name */}
          <Controller
            name="name"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Name"
                error={!!errors.name}
                helperText={errors.name?.message}
                fullWidth
              />
            )}
          />

          {/* SKU */}
          <Controller
            name="sku"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="SKU"
                error={!!errors.sku}
                helperText={errors.sku?.message}
                fullWidth
              />
            )}
          />

          {/* Category */}
          <Controller
            name="categoryId"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Category ID"
                error={!!errors.categoryId}
                helperText={errors.categoryId?.message}
                fullWidth
              />
            )}
          />

          {/* Price */}
          <Controller
            name="price"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                type="number"
                label="Price"
                error={!!errors.price}
                helperText={errors.price?.message}
                fullWidth
              />
            )}
          />

          {/* Stock */}
          <Controller
            name="stockQuantity"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                type="number"
                label="Stock Quantity"
                error={!!errors.stockQuantity}
                helperText={errors.stockQuantity?.message}
                fullWidth
              />
            )}
          />

          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting || createProductMutation.isPending}
            startIcon={createProductMutation.isPending ? <CircularProgress size={20} /> : null}
          >
            {isEditMode ? 'Update Product' : 'Create Product'}
          </Button>
        </Stack>
      </form>
    </Paper>
  );
};

export default ProductForm;