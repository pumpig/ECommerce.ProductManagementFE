import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useProducts, useDeleteProduct } from '../api/productApi';
import type { ProductDto } from '../api/types';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper,
  Button, TextField, Stack, Typography, CircularProgress, IconButton, Avatar
} from '@mui/material';
import { Delete, Edit, Visibility } from '@mui/icons-material';
import { debounce } from 'lodash';

const DEFAULT_IMAGE = '/default-product.png'; 

const ProductList: React.FC = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const pageSize = 10;

  const [debouncedSearch, setDebouncedSearch] = useState('');
  const debouncedChange = useMemo(
    () => debounce((value: string) => setDebouncedSearch(value), 500),
    []
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    debouncedChange(e.target.value);
  };

  const { data, isLoading, isError, error } = useProducts(page, pageSize, debouncedSearch);
  const deleteMutation = useDeleteProduct();

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <CircularProgress />;

  if (isError) return <Typography color="error">Error: {error?.message}</Typography>;

  return (
    <Paper className="p-4">
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h5">Products</Typography>
        <TextField
          label="Search by name"
          value={search}
          onChange={handleSearchChange}
          variant="outlined"
          size="small"
        />
      </Stack>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Image</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>SKU</TableCell>
              <TableCell>Category ID</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Stock</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.items.map((product: ProductDto) => (
              <TableRow key={product.id}>
                <TableCell>
                  <Avatar
                    src={product.imageUrl || DEFAULT_IMAGE}
                    alt={product.name}
                    variant="rounded"
                    sx={{ width: 56, height: 56 }}
                  />
                </TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.sku}</TableCell>
                <TableCell>{product.categoryId}</TableCell>
                <TableCell>${product.price.toFixed(2)}</TableCell>
                <TableCell>{product.stockQuantity}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    <IconButton
                      component={Link}
                      to={`/products/${product.id}`}
                      color="primary"
                      size="small"
                    >
                      <Visibility />
                    </IconButton>
                    <IconButton
                      component={Link}
                      to={`/edit/${product.id}`}
                      color="success"
                      size="small"
                    >
                      <Edit />
                    </IconButton>
                    <IconButton
                      onClick={() => handleDelete(product.id)}
                      color="error"
                      size="small"
                      disabled={deleteMutation.isPending}
                    >
                      {deleteMutation.isPending ? <CircularProgress size={18} /> : <Delete />}
                    </IconButton>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Stack direction="row" justifyContent="space-between" alignItems="center" mt={2}>
        <Button
          variant="contained"
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
        >
          Previous
        </Button>
        <Typography>
          Page {page} of {Math.ceil((data?.totalCount || 0) / pageSize)}
        </Typography>
        <Button
          variant="contained"
          onClick={() => setPage((prev) => (data?.hasNext ? prev + 1 : prev))}
          disabled={!data?.hasNext}
        >
          Next
        </Button>
      </Stack>

      {deleteMutation.isError && (
        <Typography color="error" mt={2}>
          Error deleting product: {deleteMutation.error?.message}
        </Typography>
      )}
    </Paper>
  );
};

export default ProductList;
