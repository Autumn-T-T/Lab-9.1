// src/components/ProductDisplay/ProductDisplay.tsx
import React from 'react';
import type { ProductDisplayProps } from '../../types';

export const ProductDisplay: React.FC<ProductDisplayProps> = ({
  product,
  showDescription = false,
  showStockStatus = false,
  onAddToCart,
  children,
}) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      borderRadius: '6px',
      padding: '12px',
      maxWidth: '300px'
    }}>
      {product.imageUrl && <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '4px', marginBottom: '8px' }} />}
      <h2 style={{ margin: '4px 0' }}>{product.name}</h2>
      <div style={{ fontWeight: 'bold', marginBottom: '4px' }}>${product.price.toFixed(2)}</div>
      {showDescription && <div style={{ fontSize: '0.85rem', color: '#555', marginBottom: '4px' }}>{product.description}</div>}
      {showStockStatus && (
        <div style={{ fontSize: '0.85rem', color: product.inStock ? 'green' : 'red', marginBottom: '4px' }}>
          {product.inStock ? 'In Stock' : 'Out of Stock'}
        </div>
      )}
      {children && <div style={{ marginBottom: '4px', fontSize: '0.85rem', color: '#555' }}>{children}</div>}
      {onAddToCart && product.inStock && (
        <button
          onClick={() => onAddToCart(product.id)}
          style={{
            padding: '6px 12px',
            cursor: 'pointer',
            border: 'none',
            backgroundColor: 'green',
            color: '#fff',
            borderRadius: '4px',
          }}
        >
          Add to Cart
        </button>
      )}
    </div>
  );
};