import { createContext, useContext, useReducer, useCallback, useMemo, useEffect } from 'react';
import { toast } from 'react-toastify';

const CartContext = createContext();

/* ── localStorage helpers ── */
const STORAGE_KEY = 'flipkart_cart';

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        cartItems: Array.isArray(parsed.cartItems) ? parsed.cartItems : [],
        wishlistItems: Array.isArray(parsed.wishlistItems) ? parsed.wishlistItems : [],
      };
    }
  } catch {
    /* corrupted data — start fresh */
  }
  return { cartItems: [], wishlistItems: [] };
}

function saveToStorage(state) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ cartItems: state.cartItems, wishlistItems: state.wishlistItems })
    );
  } catch {
    /* storage full or unavailable */
  }
}

/* ── Reducer ── */
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const exists = state.cartItems.find((item) => item.id === action.payload.id);
      if (exists) {
        return {
          ...state,
          cartItems: state.cartItems.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        cartItems: [...state.cartItems, { ...action.payload, quantity: 1 }],
      };
    }

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cartItems: state.cartItems.filter((item) => item.id !== action.payload),
      };

    case 'UPDATE_QUANTITY':
      if (action.payload.quantity < 1) {
        return {
          ...state,
          cartItems: state.cartItems.filter(
            (item) => item.id !== action.payload.id
          ),
        };
      }
      return {
        ...state,
        cartItems: state.cartItems.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };

    case 'ADD_TO_WISHLIST': {
      const exists = state.wishlistItems.find(
        (item) => item.id === action.payload.id
      );
      if (exists) {
        return state;
      }
      return {
        ...state,
        wishlistItems: [...state.wishlistItems, action.payload],
      };
    }

    case 'REMOVE_FROM_WISHLIST':
      return {
        ...state,
        wishlistItems: state.wishlistItems.filter(
          (item) => item.id !== action.payload
        ),
      };

    case 'CLEAR_CART':
      return { ...state, cartItems: [] };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, null, loadFromStorage);

  /* ── Persist to localStorage on every state change ── */
  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  const addToCart = useCallback((product) => {
    const exists = state.cartItems.find((item) => item.id === product.id);
    dispatch({ type: 'ADD_TO_CART', payload: product });
    if (exists) {
      toast.info('Item already in cart — quantity increased!');
    } else {
      toast.success('Added to cart!');
    }
  }, [state.cartItems]);

  const removeFromCart = useCallback((id) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: id });
    toast.info('Removed from cart');
  }, []);

  const updateQuantity = useCallback((id, quantity) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantity } });
    if (quantity < 1) {
      toast.info('Removed from cart');
    }
  }, []);

  const addToWishlist = useCallback((product) => {
    const exists = state.wishlistItems.find((item) => item.id === product.id);
    dispatch({ type: 'ADD_TO_WISHLIST', payload: product });
    if (exists) {
      toast.info('Already in wishlist!');
    } else {
      toast.success('Added to wishlist ❤️');
    }
  }, [state.wishlistItems]);

  const removeFromWishlist = useCallback((id) => {
    dispatch({ type: 'REMOVE_FROM_WISHLIST', payload: id });
    toast.info('Removed from wishlist');
  }, []);

  const clearCart = useCallback(
    () => dispatch({ type: 'CLEAR_CART' }),
    []
  );

  const cartTotal = useMemo(
    () => state.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [state.cartItems]
  );

  const cartCount = useMemo(
    () => state.cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [state.cartItems]
  );

  const contextValue = useMemo(
    () => ({
      cartItems: state.cartItems,
      wishlistItems: state.wishlistItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      addToWishlist,
      removeFromWishlist,
      clearCart,
      cartTotal,
      cartCount,
    }),
    [state.cartItems, state.wishlistItems, addToCart, removeFromCart, updateQuantity, addToWishlist, removeFromWishlist, clearCart, cartTotal, cartCount]
  );

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export default CartContext;
