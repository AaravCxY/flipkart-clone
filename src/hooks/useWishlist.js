import { useContext, useCallback, useMemo } from 'react';
import CartContext from '../context/CartContext';

/**
 * useWishlist — consumes CartContext and exposes wishlist-specific state and actions.
 * @returns {{ wishlistItems, addToWishlist, removeFromWishlist, isWishlisted }}
 */
export function useWishlist() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useWishlist must be used within a CartProvider');
  }

  const wishlistIds = useMemo(
    () => new Set(context.wishlistItems.map((item) => item.id)),
    [context.wishlistItems]
  );

  const isWishlisted = useCallback(
    (id) => wishlistIds.has(id),
    [wishlistIds]
  );

  return {
    wishlistItems: context.wishlistItems,
    addToWishlist: context.addToWishlist,
    removeFromWishlist: context.removeFromWishlist,
    isWishlisted,
  };
}

export default useWishlist;
