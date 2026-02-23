// src/App.tsx
import { useState } from 'react';
import { AlertBox } from './components/AlertBox/AlertBox';
import { UserProfileCard } from './components/UserProfileCard/UserProfileCard';
import { ProductDisplay } from './components/ProductDisplay/ProductDisplay';

const user = {
  id: '1',
  name: 'John Doe',
  email: 'john.doe@example.com',
  role: 'Software Engineer',
  avatarUrl: 'https://i.pravatar.cc/150?img=3',
};

const product = {
  id: '101',
  name: 'Wireless Headphones',
  price: 199.99,
  description: 'High-quality wireless headphones with noise cancellation.',
  imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Wireless_Headphones.jpg', // fixed image
  inStock: true,
};

function App() {
  const [showAlert, setShowAlert] = useState(false);

const handleAddToCart = (productId: string) => {
  console.log(`Added product ${productId} to cart`);
  setShowAlert(true);
};
  return (
    <div style={{
      display: 'flex',
      gap: '20px',
      flexWrap: 'wrap',
      padding: '20px'
    }}>
      {showAlert && (
        <AlertBox
          type="success"
          message="Product added to cart!"
          onClose={() => setShowAlert(false)}
        >
          You can continue shopping or view your cart.
        </AlertBox>
      )}

      <UserProfileCard
        user={user}
        showEmail
        showRole
        onEdit={(id) => alert(`Editing user ${id}`)}
      >
        Last login: 2 hours ago
      </UserProfileCard>

      <ProductDisplay
        product={product}
        showDescription
        showStockStatus
        onAddToCart={handleAddToCart}
      >
        Free shipping available
      </ProductDisplay>
    </div>
  );
}

export default App;