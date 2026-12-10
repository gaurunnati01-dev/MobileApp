import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

// Load cart from localStorage
const loadCartFromStorage = () => {
  try {
    const savedCart = localStorage.getItem('ugaurCommerceCart') || localStorage.getItem('chaudharyMobileCart');
    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);
      // Validate the structure
      if (parsedCart && Array.isArray(parsedCart.items)) {
        return {
          items: parsedCart.items,
          lastUpdated: parsedCart.lastUpdated || new Date().toISOString()
        };
      }
    }
    return { items: [], lastUpdated: new Date().toISOString() };
  } catch (error) {
    console.error('Error loading cart from storage:', error);
    return { items: [], lastUpdated: new Date().toISOString() };
  }
};

// Save cart to localStorage
const saveCartToStorage = (cart) => {
  try {
    const cartToSave = {
      ...cart,
      lastUpdated: new Date().toISOString()
    };
    localStorage.setItem('ugaurCommerceCart', JSON.stringify(cartToSave));
  } catch (error) {
    console.error('Error saving cart to storage:', error);
  }
};

// Validate product structure
const validateProduct = (product) => {
  return product && 
         typeof product._id === 'string' && 
         typeof product.name === 'string' &&
         typeof product.price === 'number' &&
         product.price > 0;
};

const cartReducer = (state, action) => {
  let newState;
  
  switch (action.type) {
    case 'ADD_TO_CART':
      if (!validateProduct(action.payload)) {
        console.error('Invalid product data:', action.payload);
        return state;
      }

      const existingItem = state.items.find(item => item._id === action.payload._id);
      if (existingItem) {
        newState = {
          ...state,
          items: state.items.map(item =>
            item._id === action.payload._id
              ? { 
                  ...item, 
                  quantity: item.quantity + (action.payload.quantity || 1),
                  lastUpdated: new Date().toISOString()
                }
              : item
          ),
        };
      } else {
        newState = {
          ...state,
          items: [...state.items, { 
            ...action.payload, 
            quantity: action.payload.quantity || 1,
            addedAt: new Date().toISOString(),
            lastUpdated: new Date().toISOString()
          }],
        };
      }
      break;

    case 'REMOVE_FROM_CART':
      newState = {
        ...state,
        items: state.items.filter(item => item._id !== action.payload),
      };
      break;

    case 'UPDATE_QUANTITY':
      if (typeof action.payload.quantity !== 'number' || action.payload.quantity < 0) {
        console.error('Invalid quantity:', action.payload.quantity);
        return state;
      }

      newState = {
        ...state,
        items: state.items.map(item =>
          item._id === action.payload.id
            ? { 
                ...item, 
                quantity: Math.max(0, action.payload.quantity),
                lastUpdated: new Date().toISOString()
              }
            : item
        ).filter(item => item.quantity > 0), // Remove items with 0 quantity
      };
      break;

    case 'CLEAR_CART':
      newState = {
        ...state,
        items: [],
      };
      break;

    case 'LOAD_CART':
      newState = {
        ...state,
        items: action.payload.items || [],
        lastUpdated: action.payload.lastUpdated || new Date().toISOString()
      };
      break;

    case 'RESTORE_CART':
      // For restoring from backup or previous state
      newState = {
        items: action.payload.items || [],
        lastUpdated: action.payload.lastUpdated || new Date().toISOString()
      };
      break;

    case 'MERGE_CART':
      // Merge existing cart with new items (useful for guest to user cart merge)
      const mergedItems = [...state.items];
      action.payload.items.forEach(newItem => {
        const existingIndex = mergedItems.findIndex(item => item._id === newItem._id);
        if (existingIndex >= 0) {
          mergedItems[existingIndex] = {
            ...mergedItems[existingIndex],
            quantity: mergedItems[existingIndex].quantity + newItem.quantity,
            lastUpdated: new Date().toISOString()
          };
        } else {
          mergedItems.push({
            ...newItem,
            addedAt: newItem.addedAt || new Date().toISOString(),
            lastUpdated: new Date().toISOString()
          });
        }
      });
      newState = {
        ...state,
        items: mergedItems
      };
      break;

    default:
      return state;
  }

  // Save to localStorage after every update
  saveCartToStorage(newState);
  return newState;
};

const initialState = {
  items: [],
  lastUpdated: new Date().toISOString()
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Load cart from localStorage on component mount
  useEffect(() => {
    const savedCart = loadCartFromStorage();
    dispatch({ type: 'LOAD_CART', payload: savedCart });
  }, []);

  // Optional: Auto-save cart when leaving the page
  useEffect(() => {
    const handleBeforeUnload = () => {
      saveCartToStorage(state);
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [state]);

  const addToCart = (product, quantity = 1) => {
    if (quantity < 1) {
      console.error('Quantity must be at least 1');
      return;
    }
    
    dispatch({ 
      type: 'ADD_TO_CART', 
      payload: { ...product, quantity } 
    });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 0) {
      console.error('Quantity cannot be negative');
      return;
    }
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const restoreCart = (cartData) => {
    dispatch({ type: 'RESTORE_CART', payload: cartData });
  };

  const mergeCart = (cartData) => {
    dispatch({ type: 'MERGE_CART', payload: cartData });
  };

  const getCartTotal = () => {
    return state.items.reduce((total, item) => {
      const itemTotal = (item.price * item.quantity);
      return total + (isNaN(itemTotal) ? 0 : itemTotal);
    }, 0);
  };

  const getCartItemsCount = () => {
    return state.items.reduce((count, item) => {
      return count + (item.quantity || 0);
    }, 0);
  };

  const getCartItems = () => {
    return state.items;
  };

  const getItemQuantity = (productId) => {
    const item = state.items.find(item => item._id === productId);
    return item ? item.quantity : 0;
  };

  const isInCart = (productId) => {
    return state.items.some(item => item._id === productId);
  };

  const getCartSummary = () => {
    const totalItems = getCartItemsCount();
    const subtotal = getCartTotal();
    const shipping = subtotal > 999 ? 0 : 50;
    const tax = subtotal * 0.18;
    const total = subtotal + shipping + tax;

    return {
      totalItems,
      subtotal,
      shipping,
      tax,
      total,
      itemCount: state.items.length,
      lastUpdated: state.lastUpdated
    };
  };

  const exportCart = () => {
    return {
      items: state.items,
      lastUpdated: state.lastUpdated,
      summary: getCartSummary()
    };
  };

  const getSavings = () => {
    return state.items.reduce((savings, item) => {
      if (item.originalPrice && item.originalPrice > item.price) {
        return savings + ((item.originalPrice - item.price) * item.quantity);
      }
      return savings;
    }, 0);
  };

  return (
    <CartContext.Provider value={{
      // State
      cartItems: state.items,
      cartLastUpdated: state.lastUpdated,
      
      // Basic Actions
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      
      // Advanced Actions
      restoreCart,
      mergeCart,
      exportCart,
      
      // Getters
      getCartTotal,
      getCartItemsCount,
      getCartItems,
      getItemQuantity,
      isInCart,
      getCartSummary,
      getSavings,
      
      // Utility
      isEmpty: state.items.length === 0,
      itemCount: state.items.length,
      totalQuantity: getCartItemsCount(),
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

// Custom hook for cart operations on specific products
export const useCartItem = (productId) => {
  const { 
    cartItems, 
    addToCart, 
    removeFromCart, 
    updateQuantity, 
    getItemQuantity,
    isInCart 
  } = useCart();

  const item = cartItems.find(item => item._id === productId);
  const quantity = getItemQuantity(productId);
  const inCart = isInCart(productId);

  const increment = (amount = 1) => {
    if (inCart) {
      updateQuantity(productId, quantity + amount);
    } else {
      console.warn('Item not in cart. Use addToCart instead.');
    }
  };

  const decrement = (amount = 1) => {
    if (inCart) {
      updateQuantity(productId, Math.max(0, quantity - amount));
    }
  };

  const remove = () => {
    removeFromCart(productId);
  };

  const add = (qty = 1) => {
    if (!item) {
      console.warn('Product data required for addToCart');
      return;
    }
    addToCart(item, qty);
  };

  return {
    item,
    quantity,
    inCart,
    increment,
    decrement,
    remove,
    add,
    setQuantity: (qty) => updateQuantity(productId, qty)
  };
};