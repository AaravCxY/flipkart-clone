import { useContext } from 'react';
import CartContext from '../context/CartContext';

/**
 * useCart — consumes CartContext and exposes cart-specific state and actions.
 * @returns {{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}
 */
export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return {
    cartItems: context.cartItems,
    addToCart: context.addToCart,
    removeFromCart: context.removeFromCart,
    updateQuantity: context.updateQuantity,
    clearCart: context.clearCart,
    cartTotal: context.cartTotal,
    cartCount: context.cartCount,
  };
}

export default useCart;
