import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useProduct, useUpdatePrice, useUpdateStock } from '../api/productApi';
import Input from '../components/Input';
import { Box, Typography, Paper, Divider, Button } from '@mui/material';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: product, isLoading, isError, error } = useProduct(id!);

  const updatePriceMutation = useUpdatePrice(id!);
  const updateStockMutation = useUpdateStock(id!);

  const [newPrice, setNewPrice] = useState<number>(0);
  const [newStock, setNewStock] = useState<number>(0);

  useEffect(() => {
    if (product) {
      setNewPrice(product.price);
      setNewStock(product.stockQuantity);
    }
  }, [product]);

  if (isLoading) return <Typography p={2}>Loading...</Typography>;
  if (isError) return <Typography p={2} color="error">{`Error: ${error?.message}`}</Typography>;
  if (!product) return <Typography p={2} color="text.secondary">Product not found</Typography>;

  const handlePriceUpdate = () => updatePriceMutation.mutate(newPrice);
  const handleStockUpdate = () => updateStockMutation.mutate(newStock);

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 500, mx: 'auto' }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        {product.name}
      </Typography>

      <Typography mb={1}>SKU: {product.sku}</Typography>
      <Typography mb={1}>Category ID: {product.categoryId}</Typography>
      <Typography mb={1}>Price: ${product.price.toFixed(2)}</Typography>
      <Typography mb={2}>Stock: {product.stockQuantity}</Typography>

      <Divider sx={{ my: 2 }} />

      <Box mb={3}>
        <Input
          type="number"
          label="Update Price"
          value={newPrice}
          onChange={(e) => setNewPrice(parseFloat(e.target.value))}
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handlePriceUpdate}
          loading={updatePriceMutation.isPending}
        >
          Update Price
        </Button>
      </Box>

      <Box mb={1}>
        <Input
          type="number"
          label="Update Stock"
          value={newStock}
          onChange={(e) => setNewStock(parseInt(e.target.value))}
        />
        <Button
          variant="contained"
          color="success"
          onClick={handleStockUpdate}
          loading={updateStockMutation.isPending}
        >
          Update Stock
        </Button>
      </Box>

      {(updatePriceMutation.isError || updateStockMutation.isError) && (
        <Typography mt={2} color="error">
          Error updating: {updatePriceMutation.error?.message || updateStockMutation.error?.message}
        </Typography>
      )}
    </Paper>
  );
};

export default ProductDetail;
