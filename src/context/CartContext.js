import React, { createContext, useContext, useReducer, useEffect, useState } from 'react';
import { checkPincodeServiceability } from '../services/catalogApi';

const CartContext = createContext();

const loadJson = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const loadCartFromStorage = () => {
  try {
    const savedCart = localStorage.getItem('ugaurCommerceCart') || localStorage.getItem('chaudharyMobileCart');
    if (savedCart) {
      const parsedCart = JSON.parse(savedCart);
      if (parsedCart && Array.isArray(parsedCart.items)) {
        return {
          items: parsedCart.items,
          lastUpdated: parsedCart.lastUpdated || new Date().toISOString(),
        };
      }
    }
    return { items: [], lastUpdated: new Date().toISOString() };
  } catch {
    return { items: [], lastUpdated: new Date().toISOString() };
  }
};

const saveCartToStorage = (cart) => {
  try {
    localStorage.setItem(
      'ugaurCommerceCart',
      JSON.stringify({ ...cart, lastUpdated: new Date().toISOString() })
    );
  } catch {
    // ignore quota errors
  }
};

const validateProduct = (product) =>
  product &&
  (typeof product._id === 'string' || typeof product._id === 'number') &&
  typeof product.name === 'string' &&
  typeof product.price === 'number' &&
  product.price > 0;

const cartReducer = (state, action) => {
  let newState;
  switch (action.type) {
    case 'ADD_TO_CART': {
      if (!validateProduct(action.payload)) return state;
      const pid = String(action.payload._id);
      const existingItem = state.items.find((item) => String(item._id) === pid);
      if (existingItem) {
        newState = {
          ...state,
          items: state.items.map((item) =>
            String(item._id) === pid
              ? { ...item, quantity: item.quantity + (action.payload.quantity || 1) }
              : item
          ),
        };
      } else {
        newState = {
          ...state,
          items: [
            ...state.items,
            {
              ...action.payload,
              _id: pid,
              quantity: action.payload.quantity || 1,
              addedAt: new Date().toISOString(),
            },
          ],
        };
      }
      break;
    }

    case 'REMOVE_FROM_CART':
      newState = {
        ...state,
        items: state.items.filter((item) => String(item._id) !== String(action.payload)),
      };
      break;

    case 'UPDATE_QUANTITY':
      newState = {
        ...state,
        items: state.items
          .map((item) =>
            String(item._id) === String(action.payload.id)
              ? { ...item, quantity: Math.max(0, action.payload.quantity) }
              : item
          )
          .filter((item) => item.quantity > 0),
      };
      break;

    case 'CLEAR_CART':
      newState = { ...state, items: [] };
      break;

    case 'LOAD_CART':
      newState = {
        items: action.payload.items || [],
        lastUpdated: action.payload.lastUpdated || new Date().toISOString(),
      };
      break;

    default:
      return state;
  }

  saveCartToStorage(newState);
  return newState;
};

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    lastUpdated: new Date().toISOString(),
  });

  const [wishlist, setWishlist] = useState(() => loadJson('ugaurWishlist', []));
  const [savedForLater, setSavedForLater] = useState(() => loadJson('ugaurSavedForLater', []));
  const [recentlyViewed, setRecentlyViewed] = useState(() => loadJson('ugaurRecentlyViewed', []));
  const [orders, setOrders] = useState(() => loadJson('ugaurOrders', []));
  const [deliveryInfo, setDeliveryInfo] = useState(() =>
    loadJson('ugaurDeliveryInfo', checkPincodeServiceability('560001'))
  );
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });

  const showToast = (message, severity = 'success') => {
    setToast({ open: true, message, severity });
  };

  const dismissToast = () => {
    setToast((prev) => ({ ...prev, open: false }));
  };

  useEffect(() => {
    dispatch({ type: 'LOAD_CART', payload: loadCartFromStorage() });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('ugaurWishlist', JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('ugaurSavedForLater', JSON.stringify(savedForLater));
    } catch {}
  }, [savedForLater]);

  useEffect(() => {
    try {
      localStorage.setItem('ugaurRecentlyViewed', JSON.stringify(recentlyViewed));
    } catch {}
  }, [recentlyViewed]);

  useEffect(() => {
    try {
      localStorage.setItem('ugaurOrders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('ugaurDeliveryInfo', JSON.stringify(deliveryInfo));
    } catch {}
  }, [deliveryInfo]);

  const addToCart = (product, quantity = 1) => {
    if (quantity < 1) return;
    dispatch({ type: 'ADD_TO_CART', payload: { ...product, quantity } });
    showToast(`Added "${product.name?.slice(0, 32) || 'Item'}" to Cart`);
  };

  const removeFromCart = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity < 0) return;
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id: productId, quantity } });
  };

  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const toggleWishlist = (product) => {
    const pid = String(product._id || product.id);
    setWishlist((prev) => {
      const exists = prev.some((item) => String(item._id) === pid);
      showToast(exists ? 'Removed from Wishlist' : 'Saved to Wishlist', exists ? 'info' : 'success');
      return exists ? prev.filter((item) => String(item._id) !== pid) : [{ ...product, _id: pid }, ...prev];
    });
  };

  const isWishlisted = (productId) => wishlist.some((item) => String(item._id) === String(productId));

  const moveToSavedForLater = (product) => {
    const pid = String(product._id || product.id);
    setSavedForLater((prev) => {
      if (prev.some((i) => String(i._id) === pid)) return prev;
      return [{ ...product, _id: pid }, ...prev];
    });
    removeFromCart(pid);
    showToast('Moved to Saved for Later', 'info');
  };

  const moveToCartFromSaved = (product) => {
    addToCart(product, 1);
    setSavedForLater((prev) => prev.filter((i) => String(i._id) !== String(product._id)));
  };

  const removeFromSaved = (productId) => {
    setSavedForLater((prev) => prev.filter((i) => String(i._id) !== String(productId)));
  };

  const trackViewed = (product) => {
    if (!product) return;
    const pid = String(product._id || product.id);
    setRecentlyViewed((prev) => {
      const rest = prev.filter((p) => String(p._id) !== pid);
      return [{ ...product, _id: pid }, ...rest].slice(0, 8);
    });
  };

  const TRACKING_STAGES = [
    'Confirmed · Preparing Dispatch',
    'Packed at Fulfillment Hub',
    'Out for Express Delivery',
    'Delivered',
  ];

  const placeOrder = (orderDetails) => {
    const isCod = orderDetails.paymentMethod === 'cod';
    const order = {
      orderId: `UG-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      status: TRACKING_STAGES[0],
      trackingStage: 0,
      trackingHistory: [
        {
          stage: TRACKING_STAGES[0],
          at: new Date().toISOString(),
          note: isCod
            ? 'Cash on Delivery confirmed — verification OTP sent.'
            : `Payment captured via ${orderDetails.gateway || 'U-GAUR Pay'} (${orderDetails.transactionId || 'TXN'})`,
        },
      ],
      paymentStatus: isCod ? 'PAY_ON_DELIVERY' : orderDetails.paymentStatus || 'CAPTURED',
      ...orderDetails,
    };
    setOrders((prev) => [order, ...prev]);
    clearCart();
    showToast(`Order ${order.orderId} confirmed!`);
    return order;
  };

  const advanceOrderStage = (orderId) => {
    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.orderId !== orderId) return ord;
        const current = Number(ord.trackingStage ?? 0);
        if (current >= TRACKING_STAGES.length - 1) return ord;
        const nextStage = current + 1;
        return {
          ...ord,
          trackingStage: nextStage,
          status: TRACKING_STAGES[nextStage],
          trackingHistory: [
            ...(ord.trackingHistory || []),
            {
              stage: TRACKING_STAGES[nextStage],
              at: new Date().toISOString(),
              note: `Updated milestone: ${TRACKING_STAGES[nextStage]}`,
            },
          ],
        };
      })
    );
    showToast('Order tracking milestone updated', 'info');
  };

  const reorderItems = (items = []) => {
    items.forEach((item) => {
      dispatch({ type: 'ADD_TO_CART', payload: { ...item, quantity: item.quantity || 1 } });
    });
    showToast(`Added ${items.length} item(s) back to Cart`);
  };

  const getCartTotal = () =>
    state.items.reduce((total, item) => total + (Number(item.price) * (item.quantity || 1) || 0), 0);

  const getCartItemsCount = () =>
    state.items.reduce((count, item) => count + (item.quantity || 0), 0);

  const getSavings = () =>
    state.items.reduce((savings, item) => {
      const orig = item.mrp || item.originalPrice || item.price;
      return orig > item.price ? savings + (orig - item.price) * item.quantity : savings;
    }, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems: state.items,
        cartLastUpdated: state.lastUpdated,
        wishlist,
        savedForLater,
        recentlyViewed,
        orders,
        deliveryInfo,
        setDeliveryInfo,
        toast,
        showToast,
        dismissToast,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isWishlisted,
        moveToSavedForLater,
        moveToCartFromSaved,
        removeFromSaved,
        trackViewed,
        placeOrder,
        advanceOrderStage,
        reorderItems,
        getCartTotal,
        getCartItemsCount,
        getCartItems: () => state.items,
        getItemQuantity: (id) => state.items.find((i) => String(i._id) === String(id))?.quantity || 0,
        isInCart: (id) => state.items.some((i) => String(i._id) === String(id)),
        getSavings,
        isEmpty: state.items.length === 0,
        itemCount: state.items.length,
        totalQuantity: getCartItemsCount(),
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
};
